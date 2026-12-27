/**
 * Colocación automática de rótulos (núcleo puro, sin DOM).
 *
 * Cada rótulo tiene un ancla (el punto, la recta o la figura que nombra) y una
 * caja medida. Se generan posiciones candidatas alrededor del ancla, en anillos
 * cada vez más lejanos, y se elige la de menor coste:
 *
 * - cortar trazos (rectas, curvas, ejes) y tapar textos, puntos y otros rótulos;
 * - salirse del área visible (casi prohibido);
 * - quedar dentro de una región sombreada (penalización suave);
 * - alejarse del ancla o de la posición que pidió el autor;
 * - saltar respecto a la posición anterior (histéresis: un rótulo solo se mueve
 *   si el sitio nuevo es claramente mejor).
 *
 * Las posiciones se guardan como desplazamiento del centro de la caja respecto
 * al ancla, así que un rótulo sigue a su punto cuando este se arrastra.
 */

import {
  centerRect,
  clippedLength,
  dist,
  inflate,
  nearestOnRect,
  overflow,
  overlapArea,
  pointInPolygon,
  rectsOverlap,
  type Rect,
  type Vec,
} from "./geometry";

export type Dir = "n" | "ne" | "e" | "se" | "s" | "sw" | "w" | "nw";

const S = Math.SQRT1_2;
export const DIRS: Record<Dir, Vec> = {
  n: { x: 0, y: -1 },
  ne: { x: S, y: -S },
  e: { x: 1, y: 0 },
  se: { x: S, y: S },
  s: { x: 0, y: 1 },
  sw: { x: -S, y: S },
  w: { x: -1, y: 0 },
  nw: { x: -S, y: -S },
};

/** Trazo visible (recta, curva, eje, contorno) como polilínea. */
export type Stroke = { pts: Vec[]; bbox: Rect; weight: number };
/** Caja que no debe taparse: textos, puntos, marcas, imágenes. */
export type Box = { rect: Rect; kind: "text" | "solid" | "image"; weight: number };
/** Región sombreada (relleno translúcido de un área). */
export type Shade = { poly: Vec[]; bbox: Rect; weight: number };

export type Scene = {
  /** Área en la que el rótulo se ve entero (viewBox recortado por el clip). */
  bounds: Rect;
  strokes: Stroke[];
  boxes: Box[];
  shades: Shade[];
};

export type LeaderMode = "auto" | "never" | "always";

export type LabelSpec = {
  key: string;
  anchor: Vec;
  /** Otros puntos del mismo elemento junto a los que también puede ir (p. ej. a lo largo de una curva). */
  along?: Vec[];
  w: number;
  h: number;
  /** Centro de la caja que pidió el autor, relativo al ancla. */
  preferred?: Vec;
  /** Separación mínima entre el ancla y la caja. */
  gap?: number;
  priority?: number;
  /** Desplazamiento fijado a mano en el modo de edición. */
  pinned?: Vec | null;
  leader?: LeaderMode;
};

export type Placement = {
  key: string;
  /** Centro de la caja. */
  center: Vec;
  rect: Rect;
  /** Ancla usada (la principal o uno de los puntos de `along`). */
  anchor: Vec;
  /** `center − ancla principal`. */
  offset: Vec;
  leader: boolean;
  cost: number;
  pinned: boolean;
};

export type PlaceOptions = {
  /** Desplazamientos anteriores por clave, para no hacer saltar los rótulos. */
  previous?: ReadonlyMap<string, Vec>;
};

const RINGS = [0, 5, 12, 22, 36, 54, 78];
const ALONG_RINGS = 4;
const PAD = 2.5;
const STICKY = 10;
const LEADER_SLACK = 16;
/** Por debajo de este coste un sitio está libre: como mucho cruza la cuadrícula. */
const CLEAR = 8;

/** `chosen`: es el sitio que escribió el autor; si no estorba, su distancia al ancla no se penaliza. */
type Candidate = { center: Vec; anchor: Vec; ang: number; bonus: number; extra: number; chosen?: boolean };

const angleBetween = (a: Vec, b: Vec) => {
  const la = Math.hypot(a.x, a.y),
    lb = Math.hypot(b.x, b.y);
  if (la < 1e-9 || lb < 1e-9) return 0;
  return Math.acos(Math.max(-1, Math.min(1, (a.x * b.x + a.y * b.y) / (la * lb))));
};

function candidates(spec: LabelSpec, previous: Vec | undefined): Candidate[] {
  const gap = spec.gap ?? 6;
  const pref = spec.preferred ?? { x: DIRS.ne.x, y: DIRS.ne.y };
  const out: Candidate[] = [];
  const ring = (anchor: Vec, rings: number, extra: number) => {
    for (const u of Object.values(DIRS)) {
      const support = (Math.abs(u.x) * spec.w) / 2 + (Math.abs(u.y) * spec.h) / 2;
      for (let i = 0; i < rings; i++) {
        const r = gap + RINGS[i] + support;
        out.push({
          center: { x: anchor.x + u.x * r, y: anchor.y + u.y * r },
          anchor,
          ang: angleBetween(u, pref),
          bonus: 0,
          extra,
        });
      }
    }
  };
  if (spec.preferred) {
    out.push({
      center: { x: spec.anchor.x + pref.x, y: spec.anchor.y + pref.y },
      anchor: spec.anchor,
      ang: 0,
      bonus: 3,
      extra: 0,
      chosen: true,
    });
  }
  if (previous) {
    out.push({
      center: { x: spec.anchor.x + previous.x, y: spec.anchor.y + previous.y },
      anchor: spec.anchor,
      ang: angleBetween(previous, pref),
      bonus: STICKY,
      extra: 0,
    });
  }
  ring(spec.anchor, RINGS.length, 0);
  for (const p of spec.along ?? []) ring(p, ALONG_RINGS, 2);
  return out;
}

function scoreRect(
  r: Rect,
  scene: Scene,
  placed: readonly Placement[],
): number {
  const box = inflate(r, PAD);
  let cost = 0;
  const out = overflow(r, scene.bounds);
  if (out > 0) cost += 2000 + out * 30;
  for (const s of scene.strokes) {
    if (!rectsOverlap(box, inflate(s.bbox, 0.5))) continue;
    let len = 0;
    for (let i = 1; i < s.pts.length; i++) len += clippedLength(s.pts[i - 1], s.pts[i], box);
    if (len > 0) cost += (10 + len * 0.5) * s.weight;
  }
  for (const b of scene.boxes) {
    const a = overlapArea(box, b.rect);
    if (a > 0) cost += (b.kind === "text" ? 60 + a * 0.5 : b.kind === "image" ? 20 + a * 0.15 : 40 + a * 0.4) * b.weight;
  }
  if (scene.shades.length) {
    const samples: Vec[] = [];
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++) samples.push({ x: r.x + ((i + 0.5) * r.w) / 3, y: r.y + ((j + 0.5) * r.h) / 3 });
    for (const s of scene.shades) {
      if (!rectsOverlap(r, s.bbox)) continue;
      const inside = samples.filter((p) => pointInPolygon(p, s.poly)).length;
      if (inside) cost += (inside / samples.length) * 25 * s.weight;
    }
  }
  for (const p of placed) {
    const a = overlapArea(box, p.rect);
    if (a > 0) cost += 80 + a * 0.6;
  }
  return cost;
}

function leaderNeeded(spec: LabelSpec, anchor: Vec, r: Rect) {
  if (spec.leader === "always") return true;
  if (spec.leader === "never") return false;
  return dist(anchor, nearestOnRect(anchor, r)) > (spec.gap ?? 6) + LEADER_SLACK;
}

function leaderCost(anchor: Vec, r: Rect, scene: Scene, placed: readonly Placement[]) {
  const end = nearestOnRect(anchor, r);
  let cost = 0;
  for (const s of scene.strokes) {
    for (let i = 1; i < s.pts.length; i++) {
      if (segmentsCross(anchor, end, s.pts[i - 1], s.pts[i])) {
        cost += 4 * s.weight;
        break;
      }
    }
  }
  for (const p of placed) {
    if (clippedLength(anchor, end, p.rect) > 0) cost += 30;
  }
  return cost;
}

function segmentsCross(a: Vec, b: Vec, c: Vec, d: Vec) {
  const o = (p: Vec, q: Vec, r: Vec) => Math.sign((q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x));
  return o(a, b, c) !== o(a, b, d) && o(c, d, a) !== o(c, d, b);
}

function evaluate(
  spec: LabelSpec,
  c: Candidate,
  scene: Scene,
  placed: readonly Placement[],
  previous: Vec | undefined,
): Placement {
  const r = centerRect(c.center, spec.w, spec.h);
  const gap = spec.gap ?? 6;
  let cost = scoreRect(r, scene, placed);
  // Distancia al ancla usada; un ancla de `along` cuesta un poco más que la principal.
  if (!c.chosen || cost >= CLEAR) cost += Math.max(0, dist(c.anchor, nearestOnRect(c.anchor, r)) - gap) * 0.55;
  cost += (c.ang / Math.PI) * 6 + c.extra - c.bonus;
  const offset = { x: c.center.x - spec.anchor.x, y: c.center.y - spec.anchor.y };
  if (previous) cost += Math.min(8, dist(offset, previous) * 0.08);
  const leader = leaderNeeded(spec, c.anchor, r);
  if (leader) cost += leaderCost(c.anchor, r, scene, placed);
  return { key: spec.key, center: c.center, rect: r, anchor: c.anchor, offset, leader, cost, pinned: false };
}

function best(spec: LabelSpec, scene: Scene, placed: readonly Placement[], previous: Vec | undefined) {
  let winner: Placement | null = null;
  for (const c of candidates(spec, previous)) {
    const p = evaluate(spec, c, scene, placed, previous);
    if (!winner || p.cost < winner.cost) winner = p;
  }
  return winner!;
}

function pinnedPlacement(spec: LabelSpec, pin: Vec): Placement {
  const center = { x: spec.anchor.x + pin.x, y: spec.anchor.y + pin.y };
  const r = centerRect(center, spec.w, spec.h);
  return {
    key: spec.key,
    center,
    rect: r,
    anchor: spec.anchor,
    offset: pin,
    leader: leaderNeeded(spec, spec.anchor, r),
    cost: 0,
    pinned: true,
  };
}

/** Coloca todos los rótulos de una escena. Devuelve las posiciones en el mismo orden que `specs`. */
export function placeLabels(specs: readonly LabelSpec[], scene: Scene, opts: PlaceOptions = {}): Placement[] {
  const previous = opts.previous ?? new Map<string, Vec>();
  const result = new Map<number, Placement>();
  const order = specs
    .map((s, i) => ({ s, i }))
    .sort(
      (a, b) =>
        Number(!!b.s.pinned) - Number(!!a.s.pinned) ||
        (b.s.priority ?? 0) - (a.s.priority ?? 0) ||
        a.i - b.i,
    );
  const placed: Placement[] = [];
  for (const { s, i } of order) {
    const p = s.pinned ? pinnedPlacement(s, s.pinned) : best(s, scene, placed, previous.get(s.key));
    result.set(i, p);
    placed.push(p);
  }
  // Una pasada de mejora: cada rótulo libre se recoloca sabiendo dónde quedaron todos los demás.
  if (specs.length > 1) {
    for (const { s, i } of order) {
      if (s.pinned) continue;
      const others = [...result.entries()].filter(([j]) => j !== i).map(([, p]) => p);
      // La posición actual entra con la bonificación de histéresis: solo cambia si hay un sitio claramente mejor.
      result.set(i, best(s, scene, others, result.get(i)!.offset));
    }
  }
  return specs.map((_, i) => result.get(i)!);
}

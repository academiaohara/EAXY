/**
 * Expresión Gráfica: la pieza como datos y sus vistas CALCULADAS. Sin React.
 *
 * Una pieza es una lista ordenada de sólidos que se suman o se restan. Para saber qué se dibuja en un punto del papel se
 * lanza una recta (rayo) en la dirección de la vista y se apuntan las superficies que atraviesa: a los dos lados de una línea
 * del dibujo, esa lista cambia. Si cambia la primera superficie, la línea es vista; si cambia otra más profunda, es oculta; si
 * no cambia nada (caras a paño, superficies tangentes), no hay línea. Así salen las vistas, los cortes, las zonas que se rayan
 * y la pieza en 3D con la misma cuenta, y ninguna arista depende de quien escribe la lección.
 *
 * Ejes de la pieza en milímetros: x hacia la derecha, y hacia el fondo y z hacia arriba.
 */

export type V2 = readonly [number, number];
export type V3 = readonly [number, number, number];
export type Eje = "x" | "y" | "z";
type K = 0 | 1 | 2;

export type Solido =
  | { t: "prisma"; k: K; pts: readonly V2[]; lo: number; hi: number }
  | { t: "cono"; k: K; c: V2; lo: number; hi: number; r0: number; r1: number }
  | { t: "esfera"; c: V3; r: number };

export type Op = {
  s: 1 | -1;
  p: Solido;
  /** Nervio, brazo o radio: no se raya cuando el plano lo corta a lo largo. */
  nervio?: boolean;
  /** Sin línea de eje (redondeos de esquina). */
  sinEje?: boolean;
  /** Sin cruz de ejes en la vista en que se ve como circunferencia (taladros en círculo). */
  sinCruz?: boolean;
  corte?: boolean;
};
type Rosca = { k: K; c: V2; lo: number; hi: number; r: number; hembra: boolean; /** Finales de la rosca útil: raya gruesa hasta el diámetro mayor (`R` = su radio). */ fin: { en: readonly number[]; R: number } };
type EjeExtra = { t: "seg"; a: V3; b: V3; solo?: K } | { t: "circ"; k: K; c: V2; r: number; z: number };

export type Pieza = {
  nombre: string;
  ops: readonly Op[];
  roscas: readonly Rosca[];
  ejes: readonly EjeExtra[];
  /** Eje, tornillo, chaveta o bola: en un corte se dibuja entera, sin rayar. */
  entera: boolean;
};
/** Una pieza o un conjunto de piezas montadas. */
export type Modelo = Pieza | readonly Pieza[];
export const piezasDe = (m: Modelo): readonly Pieza[] => (Array.isArray(m) ? (m as readonly Pieza[]) : [m as Pieza]);

const KS: Record<Eje, K> = { x: 0, y: 1, z: 2 };
/** Las otras dos coordenadas, siempre en orden: eje x → (y, z); eje y → (x, z); eje z → (x, y). */
const OTROS = [[1, 2], [0, 2], [0, 1]] as const;

// ── Sólidos ─────────────────────────────────────────────────────────────

export const caja = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): Solido => ({
  t: "prisma", k: 2, pts: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], lo: z0, hi: z1,
});
/** Perfil cerrado (también cóncavo) extruido a lo largo de `eje`. Puntos: eje x → (y, z); eje y → (x, z); eje z → (x, y). */
export const prisma = (eje: Eje, pts: readonly V2[], desde: number, hasta: number): Solido => ({
  t: "prisma", k: KS[eje], pts, lo: Math.min(desde, hasta), hi: Math.max(desde, hasta),
});
export const cilindro = (eje: Eje, centro: V2, d: number, desde: number, hasta: number): Solido => cono(eje, centro, d, d, desde, hasta);
/** Tronco de cono con diámetro `d0` en `desde` y `d1` en `hasta`. */
export const cono = (eje: Eje, centro: V2, d0: number, d1: number, desde: number, hasta: number): Solido =>
  desde <= hasta
    ? { t: "cono", k: KS[eje], c: centro, lo: desde, hi: hasta, r0: d0 / 2, r1: d1 / 2 }
    : { t: "cono", k: KS[eje], c: centro, lo: hasta, hi: desde, r0: d1 / 2, r1: d0 / 2 };
export const esfera = (centro: V3, d: number): Solido => ({ t: "esfera", c: centro, r: d / 2 });

// ── Operaciones: suman, restan o añaden datos ───────────────────────────

type Parte = Op | { rosca: Rosca } | { eje: EjeExtra } | readonly Parte[];
export type Partes = Parte;

export const mas = (p: Solido, extra: Partial<Op> = {}): Op => ({ s: 1, p, ...extra });
export const menos = (p: Solido, extra: Partial<Op> = {}): Op => ({ s: -1, p, ...extra });
/** Nervio: se suma, pero no se raya si el plano de corte lo recorre a lo largo. */
export const nervio = (p: Solido): Op => ({ s: 1, p, nervio: true, sinEje: true });

/** Taladro pasante o de fondo plano. */
export const taladro = (eje: Eje, centro: V2, d: number, desde: number, hasta: number): Op => menos(cilindro(eje, centro, d, desde, hasta));
/** Taladro ciego hecho con broca: fondo cónico de 120°. `boca` y `fondo` son las cotas de la parte cilíndrica. */
export function taladroCiego(eje: Eje, centro: V2, d: number, boca: number, fondo: number): Parte {
  const punta = (d / 2) * Math.tan(Math.PI / 6) * Math.sign(fondo - boca);
  return [menos(cilindro(eje, centro, d, boca, fondo)), menos(cono(eje, centro, d, 0, fondo, fondo + punta))];
}
/** Agujero escalonado: tramos seguidos `[diámetro, hasta]` desde `desde`. */
export function escalonado(eje: Eje, centro: V2, desde: number, tramos: readonly V2[]): Parte {
  let de = desde;
  return tramos.map(([d, hasta]) => {
    const op = menos(cilindro(eje, centro, d, de, hasta));
    de = hasta;
    return op;
  });
}
/** Diámetro del taladro previo de una rosca métrica, aproximado como se dibuja: 0,8·d para el dibujo. */
const interior = (d: number) => 0.82 * d;
/** Agujero roscado M`d`: `rosca` = hasta dónde llega el roscado; `fondo` = hasta dónde llega el taladro (punta de broca si `ciego`). */
export function roscado(eje: Eje, centro: V2, d: number, boca: number, rosca: number, fondo = rosca, ciego = false): Parte {
  const di = interior(d);
  return [
    ciego ? taladroCiego(eje, centro, di, boca, fondo) : taladro(eje, centro, di, boca, fondo),
    { rosca: { k: KS[eje], c: centro, lo: Math.min(boca, rosca), hi: Math.max(boca, rosca), r: d / 2, hembra: true, fin: { en: fondo === rosca ? [] : [rosca], R: d / 2 } } },
  ];
}
/** Rosca exterior M`d`: añade el cilindro y su línea fina. */
export const roscaExterior = (eje: Eje, centro: V2, d: number, desde: number, hasta: number): Parte => [
  mas(cilindro(eje, centro, d, desde, hasta)),
  { rosca: { k: KS[eje], c: centro, lo: Math.min(desde, hasta), hi: Math.max(desde, hasta), r: interior(d) / 2, hembra: false, fin: { en: [desde, hasta], R: d / 2 } } },
];
/** Ranura de extremos redondos (colisa o chavetero) de ancho `ancho`; `de` y `a` son los centros de los extremos. */
export function colisa(eje: Eje, de: V2, a: V2, ancho: number, desde: number, hasta: number): Parte {
  const l = Math.hypot(a[0] - de[0], a[1] - de[1]);
  const [nx, ny] = [(-(a[1] - de[1]) / l) * (ancho / 2), ((a[0] - de[0]) / l) * (ancho / 2)];
  return [
    menos(prisma(eje, [[de[0] + nx, de[1] + ny], [a[0] + nx, a[1] + ny], [a[0] - nx, a[1] - ny], [de[0] - nx, de[1] - ny]], desde, hasta)),
    menos(cilindro(eje, de, ancho, desde, hasta)),
    menos(cilindro(eje, a, ancho, desde, hasta)),
  ];
}
/** Placa rectangular con las cuatro esquinas de radio `r`, extruida a lo largo de `eje`. */
export function placaRedondeada(eje: Eje, a: V2, b: V2, r: number, desde: number, hasta: number): Parte {
  const rect = (p: V2, s: V2) => mas(prisma(eje, [[p[0], p[1]], [s[0], p[1]], [s[0], s[1]], [p[0], s[1]]], desde, hasta));
  return [
    rect([a[0] + r, a[1]], [b[0] - r, b[1]]),
    rect([a[0], a[1] + r], [b[0], b[1] - r]),
    ...([[a[0] + r, a[1] + r], [b[0] - r, a[1] + r], [b[0] - r, b[1] - r], [a[0] + r, b[1] - r]] as V2[]).map((c) =>
      mas(cilindro(eje, c, 2 * r, desde, hasta), { sinEje: true })),
  ];
}
/** Brida ovalada de eje z: círculo central de radio `R`, extremos de radio `r` a ±`l` sobre x, unidos por tangentes. */
export function bridaOvalada(centro: V2, l: number, R: number, r: number, z0: number, z1: number): Parte {
  const [cx, cy] = centro;
  const cos = (R - r) / l;
  const sen = Math.sqrt(1 - cos * cos);
  const pts: V2[] = [
    [cx + l + r * cos, cy + r * sen], [cx + R * cos, cy + R * sen], [cx - R * cos, cy + R * sen], [cx - l - r * cos, cy + r * sen],
    [cx - l - r * cos, cy - r * sen], [cx - R * cos, cy - R * sen], [cx + R * cos, cy - R * sen], [cx + l + r * cos, cy - r * sen],
  ];
  return [
    mas(prisma("z", pts, z0, z1)),
    mas(cilindro("z", [cx, cy], 2 * R, z0, z1)),
    mas(cilindro("z", [cx - l, cy], 2 * r, z0, z1)),
    mas(cilindro("z", [cx + l, cy], 2 * r, z0, z1)),
  ];
}
/** `n` taladros de diámetro `d` con centros en la circunferencia de diámetro `D`, el primero a `giro` grados. */
export function taladrosEnCirculo(eje: Eje, centro: V2, o: { n: number; D: number; d: number; desde: number; hasta: number; giro?: number }): Parte {
  const k = KS[eje];
  const [i, j] = OTROS[k];
  const en = (rad: number, a: number): V3 => {
    const p: [number, number, number] = [0, 0, 0];
    p[k] = o.desde;
    p[i] = limpio(centro[0] + rad * Math.cos(a));
    p[j] = limpio(centro[1] + rad * Math.sin(a));
    return p;
  };
  return [
    ...Array.from({ length: o.n }, (_, q): Parte => {
      const a = ((o.giro ?? 0) * Math.PI) / 180 + (2 * Math.PI * q) / o.n;
      const c = en(o.D / 2, a);
      return [
        menos(cilindro(eje, [c[i], c[j]], o.d, o.desde, o.hasta), { sinCruz: true }),
        { eje: { t: "seg", a: en(o.D / 2 - o.d / 2 - 3, a), b: en(o.D / 2 + o.d / 2 + 3, a), solo: k } },
      ];
    }),
    { eje: { t: "circ", k, c: centro, r: o.D / 2, z: o.desde } },
  ];
}
/**
 * Pieza de revolución. `exterior` e `interior`: puntos [posición en el eje, DIÁMETRO] del perfil, de un extremo a otro. Dos puntos
 * con la misma posición son un escalón; con diámetros distintos y posiciones distintas, un cono o chaflán.
 */
export function revolucion(o: { eje?: Eje; centro?: V2; exterior: readonly V2[]; interior?: readonly V2[] }): Parte {
  const eje = o.eje ?? "x";
  const c = o.centro ?? [0, 0];
  const pila = (pts: readonly V2[], f: (p: Solido) => Op) =>
    pts.slice(1).flatMap((b, q) => {
      const a = pts[q]!;
      return Math.abs(a[0] - b[0]) < 1e-9 ? [] : [f(cono(eje, c, a[1], b[1], a[0], b[0]))];
    });
  return [...pila(o.exterior, (p) => mas(p)), ...pila(o.interior ?? [], (p) => menos(p))];
}

/** Monta la pieza. El orden importa: cada resta quita de lo sumado ANTES. */
export function pieza(nombre: string, partes: readonly Parte[], o: { entera?: boolean } = {}): Pieza {
  const ops: Op[] = [];
  const roscas: Rosca[] = [];
  const ejes: EjeExtra[] = [];
  const meter = (p: Parte): void => {
    if (Array.isArray(p)) return (p as readonly Parte[]).forEach(meter);
    const q = p as Op | { rosca: Rosca } | { eje: EjeExtra };
    if ("rosca" in q) roscas.push(q.rosca);
    else if ("eje" in q) ejes.push(q.eje);
    else ops.push(q);
  };
  partes.forEach(meter);
  return { nombre, ops, roscas, ejes, entera: o.entera === true };
}
/** Gira una pieza de revolución alrededor de su eje (solo se mueven los taladros paralelos al eje): sirve para el corte girado. */
export function girada(p: Pieza, eje: Eje, centro: V2, grados: number): Pieza {
  const k = KS[eje];
  const a = (grados * Math.PI) / 180;
  const gira = (c: V2): V2 => {
    const [x, y] = [c[0] - centro[0], c[1] - centro[1]];
    return [limpio(centro[0] + x * Math.cos(a) - y * Math.sin(a)), limpio(centro[1] + x * Math.sin(a) + y * Math.cos(a))];
  };
  return { ...p, ops: p.ops.map((o) => (o.p.t === "cono" && o.p.k === k ? { ...o, p: { ...o.p, c: gira(o.p.c) } } : o)) };
}

// ── Cámaras y vistas ────────────────────────────────────────────────────

export type NombreVista = "alzado" | "planta" | "perfil" | "perfilDerecho" | "posterior" | "inferior";
/** `r` = derecha del papel, `up` = arriba, `f` = hacia dónde se mira. La profundidad crece al alejarse. */
export type Camara = { r: V3; up: V3; f: V3 };
export const CAMARAS: Record<NombreVista, Camara> = {
  alzado: { r: [1, 0, 0], up: [0, 0, 1], f: [0, 1, 0] },
  planta: { r: [1, 0, 0], up: [0, 1, 0], f: [0, 0, -1] },
  /** Vista desde la izquierda; en primer diedro va a la derecha del alzado. u = −y. */
  perfil: { r: [0, -1, 0], up: [0, 0, 1], f: [1, 0, 0] },
  perfilDerecho: { r: [0, 1, 0], up: [0, 0, 1], f: [-1, 0, 0] },
  posterior: { r: [-1, 0, 0], up: [0, 0, 1], f: [0, -1, 0] },
  inferior: { r: [1, 0, 0], up: [0, -1, 0], f: [0, 0, 1] },
};
/** Cámara girada `az` grados (0 = de frente, 45 = desde la izquierda) y levantada `el` grados. */
export function camara(az: number, el: number): Camara {
  const [a, e] = [(az * Math.PI) / 180, (el * Math.PI) / 180];
  const f: V3 = [Math.sin(a) * Math.cos(e), Math.cos(a) * Math.cos(e), -Math.sin(e)];
  const r: V3 = [Math.cos(a), -Math.sin(a), 0];
  return { r, f, up: cruz(r, f) };
}

/**
 * Corte de una vista. Cada zona dice a qué coordenada está el plano (`en`: y en el alzado, z en la planta, x en el perfil) y, si no
 * es total, qué parte del papel ocupa (`u`, `v` o un contorno `poli`, en las coordenadas de la vista).
 */
export type ZonaCorte = { en: number; u?: V2; v?: V2; poli?: readonly V2[]; pieza?: Pieza };
export type Corte = { vista: NombreVista; zonas: readonly ZonaCorte[]; letra?: string; traza?: readonly V2[] };
export const corteTotal = (vista: NombreVista, en: number, letra = "A"): Corte => ({ vista, zonas: [{ en }], letra });
/** Medio corte: se corta solo un lado (`+`: u mayor que `eje`). */
export const medioCorte = (vista: NombreVista, en: number, eje = 0, lado: "+" | "-" = "+"): Corte => ({
  vista, zonas: [{ en, u: lado === "+" ? [eje, 1e4] : [-1e4, eje] }],
});
/** Corte por planos paralelos: `[hasta qué u, coordenada del plano]`, de izquierda a derecha; el último llega al final. */
export function cortePlanos(vista: NombreVista, tramos: readonly { en: number; hasta?: number }[], letra = "A"): Corte {
  let de = -1e4;
  return {
    vista, letra,
    zonas: tramos.map(({ en, hasta = 1e4 }) => {
      const z: ZonaCorte = { en, u: [de, hasta] };
      de = hasta;
      return z;
    }),
  };
}
/** Corte parcial: solo dentro del contorno `poli` (coordenadas de la vista); el borde sale como línea de rotura. */
export const corteParcial = (vista: NombreVista, en: number, poli: readonly V2[]): Corte => ({ vista, zonas: [{ en, poli }] });

/**
 * Corte por dos planos que se cortan en el eje, para piezas de revolución de eje x: la mitad de abajo se gira `grados` hasta el plano del
 * dibujo. Hay que girar lo justo para que un taladro caiga abajo (a −90° en el perfil). La traza sale sola en `perfil`.
 */
export function corteGirado(p: Pieza, grados: number, letra = "A"): Corte {
  const [, hi] = limites(p);
  const R = hi[2] * 1.14;
  const a = ((-90 - grados) * Math.PI) / 180;
  return {
    vista: "alzado", letra, zonas: [{ en: 0, v: [0, 1e4] }, { en: 0, v: [-1e4, 0], pieza: girada(p, "x", [0, 0], grados) }],
    traza: [[0, limpio(R)], [0, 0], [limpio(-R * Math.cos(a)), limpio(R * Math.sin(a))]],
  };
}

// ── Números ─────────────────────────────────────────────────────────────

const limpio = (v: number) => Math.round(v * 1e6) / 1e6 + 0;
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
function cruz(a: V3, b: V3): V3 {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}
const mide = (a: V3) => Math.sqrt(dot(a, a));
const signoEje = (f: V3): 1 | -1 => (f[0] + f[1] + f[2] > 0 ? 1 : -1);
const radio = (p: Extract<Solido, { t: "cono" }>, z: number) => p.r0 + ((p.r1 - p.r0) * (z - p.lo)) / (p.hi - p.lo);
const punto = (k: K, i: number, j: number, z: number): V3 => {
  const p: [number, number, number] = [0, 0, 0];
  p[OTROS[k][0]] = i;
  p[OTROS[k][1]] = j;
  p[k] = z;
  return p;
};
function dentroPoli(pts: readonly V2[], x: number, y: number) {
  let dentro = false;
  for (let q = 0, w = pts.length - 1; q < pts.length; w = q++) {
    const [ax, ay] = pts[q]!;
    const [bx, by] = pts[w]!;
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) dentro = !dentro;
  }
  return dentro;
}

// ── Rayos: qué superficies atraviesa una recta ──────────────────────────

type Int = { a: number; b: number; na: V3; nb: V3; ia: number; ib: number; ca?: boolean; cb?: boolean };
/** Una superficie atravesada: profundidad, normal, si es del corte, de qué pieza y de qué cara. */
export type Cruce = { d: number; n: V3; corte: boolean; pz: number; id: number };
const NADA: Int[] = [];
const TOL = 1e-7;
const neg = (n: V3): V3 => [-n[0], -n[1], -n[2]];

function tramosDe(p: Solido, o: V3, f: V3, base: number): Int[] {
  if (p.t === "esfera") {
    const w: V3 = [o[0] - p.c[0], o[1] - p.c[1], o[2] - p.c[2]];
    const b = dot(w, f);
    const D = b * b - dot(w, w) + p.r * p.r;
    if (D <= 0) return NADA;
    const s = Math.sqrt(D);
    const nor = (t: number): V3 => [(w[0] + t * f[0]) / p.r, (w[1] + t * f[1]) / p.r, (w[2] + t * f[2]) / p.r];
    return [{ a: -b - s, b: -b + s, na: nor(-b - s), nb: nor(-b + s), ia: base, ib: base }];
  }
  const [i, j] = OTROS[p.k];
  const [oi, oj, ok, fi, fj, fk] = [o[i], o[j], o[p.k], f[i], f[j], f[p.k]];
  let [t0, t1] = [-1e9, 1e9];
  if (Math.abs(fk) < 1e-9) {
    if (ok <= p.lo || ok >= p.hi) return NADA;
  } else {
    t0 = (p.lo - ok) / fk;
    t1 = (p.hi - ok) / fk;
    if (t0 > t1) [t0, t1] = [t1, t0];
  }
  const tapa = punto(p.k, 0, 0, fk > 0 ? -1 : 1);
  const n0 = tapa;
  const n1 = neg(tapa);
  const [i0, i1] = fk > 0 ? [base, base + 1] : [base + 1, base];
  const plano = Math.abs(fi) + Math.abs(fj) < 1e-9;
  if (p.t === "prisma") {
    if (plano) return dentroPoli(p.pts, oi, oj) ? [{ a: t0, b: t1, na: n0, nb: n1, ia: i0, ib: i1 }] : NADA;
    const cr: { t: number; n: V3; id: number }[] = [];
    for (let q = 0; q < p.pts.length; q += 1) {
      const [ax, ay] = p.pts[q]!;
      const [bx, by] = p.pts[(q + 1) % p.pts.length]!;
      const [ex, ey] = [bx - ax, by - ay];
      const det = fi * ey - fj * ex;
      if (Math.abs(det) < 1e-12) continue;
      const s = (fi * (oj - ay) - fj * (oi - ax)) / det;
      if (s < 0 || s >= 1) continue;
      const l = Math.sqrt(ex * ex + ey * ey);
      cr.push({ t: (ex * (oj - ay) - ey * (oi - ax)) / det, n: punto(p.k, ey / l, -ex / l, 0), id: base + 2 + q });
    }
    cr.sort((x, y) => x.t - y.t);
    const out: Int[] = [];
    for (let q = 0; q + 1 < cr.length; q += 2) {
      const [x, y] = [cr[q]!, cr[q + 1]!];
      const [a, b] = [Math.max(x.t, t0), Math.min(y.t, t1)];
      if (b - a <= TOL) continue;
      const contra = (n: V3, dir: 1 | -1) => (dot(n, f) * dir > 0 ? n : neg(n));
      out.push({
        a, b,
        na: x.t >= t0 ? contra(x.n, -1) : n0, nb: y.t <= t1 ? contra(y.n, 1) : n1,
        ia: x.t >= t0 ? x.id : i0, ib: y.t <= t1 ? y.id : i1,
      });
    }
    return out;
  }
  const [wi, wj] = [oi - p.c[0], oj - p.c[1]];
  const s = (p.r1 - p.r0) / (p.hi - p.lo);
  const R = p.r0 + s * (ok - p.lo);
  const [A, B, C] = [fi * fi + fj * fj - s * s * fk * fk, wi * fi + wj * fj - s * fk * R, wi * wi + wj * wj - R * R];
  const cortes = [t0];
  if (Math.abs(A) > 1e-12) {
    const D = B * B - A * C;
    if (D > 0) {
      const q = Math.sqrt(D);
      cortes.push(...[(-B - q) / A, (-B + q) / A].sort((x, y) => x - y).filter((t) => t > t0 + TOL && t < t1 - TOL));
    }
  } else if (Math.abs(B) > 1e-12) {
    const t = -C / (2 * B);
    if (t > t0 + TOL && t < t1 - TOL) cortes.push(t);
  }
  cortes.push(t1);
  const out: Int[] = [];
  const nor = (t: number): V3 => {
    const [x, y] = [wi + t * fi, wj + t * fj];
    const l = Math.sqrt(x * x + y * y) || 1;
    const m = Math.sqrt(1 + s * s);
    return punto(p.k, x / l / m, y / l / m, -s / m);
  };
  for (let q = 0; q + 1 < cortes.length; q += 1) {
    const [a, b] = [cortes[q]!, cortes[q + 1]!];
    const m = (a + b) / 2;
    const [x, y, z] = [wi + m * fi, wj + m * fj, R + s * m * fk];
    if (b - a <= TOL || z < 0 || x * x + y * y >= z * z) continue;
    const [ini, fin] = [q === 0, q + 2 === cortes.length];
    out.push({ a, b, na: ini ? n0 : nor(a), nb: fin ? n1 : nor(b), ia: ini ? i0 : base + 2, ib: fin ? i1 : base + 2 });
  }
  return out;
}

function unir(A: Int[], B: Int[]): Int[] {
  if (!A.length) return B;
  if (!B.length) return A;
  const todo = [...A, ...B].sort((x, y) => x.a - y.a || y.b - x.b);
  const out: Int[] = [{ ...todo[0]! }];
  for (const t of todo.slice(1)) {
    const u = out[out.length - 1]!;
    if (t.a > u.b + TOL) out.push({ ...t });
    else if (t.b > u.b + TOL) Object.assign(u, { b: t.b, nb: t.nb, ib: t.ib, cb: t.cb });
  }
  return out;
}
function quitar(A: Int[], B: Int[], corte = false): Int[] {
  let res = A;
  for (const b of B)
    res = res.flatMap((a) => {
      if (b.b <= a.a + TOL || b.a >= a.b - TOL) return [a];
      const out: Int[] = [];
      if (b.a > a.a + TOL) out.push({ ...a, b: b.a, nb: neg(b.na), ib: b.ia, cb: corte });
      if (b.b < a.b - TOL) out.push({ ...a, a: b.b, na: neg(b.nb), ia: b.ib, ca: corte });
      return out;
    });
  return res;
}
const CARAS = 64;
function solido(p: Pieza, o: V3, f: V3, sinNervios = false): Int[] {
  let res: Int[] = NADA;
  p.ops.forEach((op, q) => {
    if (sinNervios && op.nervio) return;
    const t = tramosDe(op.p, o, f, q * CARAS);
    if (t.length) res = op.s === 1 ? unir(res, t) : quitar(res, t, op.corte);
  });
  return res;
}

const zonaEn = (corte: Corte | undefined, u: number, v: number) =>
  corte?.zonas.find((z) => (!z.u || (u >= z.u[0] && u <= z.u[1])) && (!z.v || (v >= z.v[0] && v <= z.v[1])) && (!z.poli || dentroPoli(z.poli, u, v)));

/** Superficies que atraviesa la recta que sale del punto (u, v) del papel, de la más cercana a la más lejana. */
export function rayo(m: Modelo, cam: Camara, u: number, v: number, corte?: Corte): Cruce[] {
  const o: V3 = [u * cam.r[0] + v * cam.up[0], u * cam.r[1] + v * cam.up[1], u * cam.r[2] + v * cam.up[2]];
  const zona = zonaEn(corte, u, v);
  const out: Cruce[] = [];
  piezasDe(m).forEach((original, pz) => {
    const p = zona?.pieza ?? original;
    let ints = solido(p, o, cam.f);
    if (zona && ints.length) {
      const d = zona.en * signoEje(cam.f);
      const dentro = (l: Int[]) => l.some((t) => t.a < d - TOL && t.b > d + TOL);
      const recorta = (l: Int[]) => l.flatMap((t) => (t.b <= d + TOL ? [] : t.a < d - TOL ? [{ ...t, a: d, na: neg(cam.f), ia: -1, ca: true }] : [t]));
      const conNervios = p.ops.some((q) => q.nervio);
      const base = conNervios ? solido(p, o, cam.f, true) : ints;
      if (p.entera && alcance(p, cam.f)[0] < d && alcance(p, cam.f)[1] > d) {
        /* Entera: se ve sin cortar. */
      } else if (conNervios && !dentro(base) && dentro(ints)) ints = unir(recorta(base), quitar(ints, base));
      else ints = recorta(ints);
    }
    for (const t of ints)
      out.push({ d: t.a, n: t.na, corte: t.ca === true, pz, id: t.ia }, { d: t.b, n: t.nb, corte: t.cb === true, pz, id: t.ib });
  });
  return piezasDe(m).length > 1 ? out.sort((a, b) => a.d - b.d) : out;
}
const alcances = new WeakMap<Pieza, Map<string, V2>>();
function alcance(p: Pieza, f: V3): V2 {
  const mapa = alcances.get(p) ?? new Map<string, V2>();
  alcances.set(p, mapa);
  const clave = f.join();
  const ya = mapa.get(clave);
  if (ya) return ya;
  const [lo, hi] = limites(p);
  const [a, b] = [dot(lo, f), dot(hi, f)];
  const r: V2 = [Math.min(a, b), Math.max(a, b)];
  mapa.set(clave, r);
  return r;
}

/** Primera superficie que cambia entre dos rayos vecinos separados (du, dv); −1 si son iguales. */
function cambia(A: Cruce[], B: Cruce[], cam: Camara, du: number, dv: number): number {
  const largo = Math.max(A.length, B.length);
  for (let q = 0; q < largo; q += 1) {
    const [a, b] = [A[q], B[q]];
    if (!a || !b || a.pz !== b.pz) return q;
    if (a.corte && b.corte) continue;
    if (a.corte !== b.corte || dot(a.n, b.n) < 0.9995) return q;
    const nf = dot(a.n, cam.f);
    if (Math.abs(nf) < 1e-6) continue;
    const espera = -(dot(a.n, cam.r) * du + dot(a.n, cam.up) * dv) / nf;
    if (Math.abs(b.d - a.d - espera) > 0.02 + 0.2 * Math.abs(espera)) return q;
  }
  return -1;
}

export function limites(m: Modelo): readonly [V3, V3] {
  const lo: [number, number, number] = [1e9, 1e9, 1e9];
  const hi: [number, number, number] = [-1e9, -1e9, -1e9];
  for (const p of piezasDe(m))
    for (const { s, p: q } of p.ops) {
      if (s < 0) continue;
      const [a, b] = cajaDe(q);
      for (const k of [0, 1, 2] as const) {
        lo[k] = Math.min(lo[k], a[k]);
        hi[k] = Math.max(hi[k], b[k]);
      }
    }
  return [lo, hi];
}
function cajaDe(p: Solido): readonly [V3, V3] {
  if (p.t === "esfera") return [[p.c[0] - p.r, p.c[1] - p.r, p.c[2] - p.r], [p.c[0] + p.r, p.c[1] + p.r, p.c[2] + p.r]];
  if (p.t === "cono") {
    const r = Math.max(p.r0, p.r1);
    return [punto(p.k, p.c[0] - r, p.c[1] - r, p.lo), punto(p.k, p.c[0] + r, p.c[1] + r, p.hi)];
  }
  const [xs, ys] = [p.pts.map((q) => q[0]), p.pts.map((q) => q[1])];
  return [punto(p.k, Math.min(...xs), Math.min(...ys), p.lo), punto(p.k, Math.max(...xs), Math.max(...ys), p.hi)];
}

// ── Curvas candidatas en el espacio ─────────────────────────────────────

type Cand =
  | { t: "seg"; a: V3; b: V3 }
  | { t: "circ"; k: K; c: V2; z: number; r: number }
  /** Curva alabeada muestreada: los puntos impares son los medios de cada trozo. `ks` = ejes de los cilindros en que se apoya. */
  | { t: "poli"; pts: V3[]; ks: K[] };
type Plano = { n: V3; p: V3; lo: V3; hi: V3 };
const INF: V3 = [1e4, 1e4, 1e4];

function planosDe(p: Solido): Plano[] {
  if (p.t === "esfera") return [];
  const [lo, hi] = cajaDe(p);
  const tapas: Plano[] = [p.lo, p.hi].map((z) => {
    const [a, b] = [[...lo] as [number, number, number], [...hi] as [number, number, number]];
    a[p.k] = z;
    b[p.k] = z;
    return { n: punto(p.k, 0, 0, 1), p: punto(p.k, 0, 0, z), lo: a, hi: b };
  });
  if (p.t === "cono") return tapas;
  return [
    ...tapas,
    ...p.pts.map((a, q): Plano => {
      const b = p.pts[(q + 1) % p.pts.length]!;
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      return {
        n: punto(p.k, (b[1] - a[1]) / l, -(b[0] - a[0]) / l, 0), p: punto(p.k, a[0], a[1], p.lo),
        lo: punto(p.k, Math.min(a[0], b[0]), Math.min(a[1], b[1]), p.lo), hi: punto(p.k, Math.max(a[0], b[0]), Math.max(a[1], b[1]), p.hi),
      };
    }),
  ];
}
function planoPlano(A: Plano, B: Plano): Cand[] {
  const d = cruz(A.n, B.n);
  const l = mide(d);
  if (l < 1e-6) return [];
  const [ha, hb] = [dot(A.n, A.p), dot(B.n, B.p)];
  const [u, w] = [cruz(B.n, d), cruz(d, A.n)];
  const p0 = [0, 1, 2].map((q) => (ha * u[q]! + hb * w[q]!) / (l * l)) as unknown as V3;
  let [t0, t1] = [-1e5, 1e5];
  for (const q of [0, 1, 2] as const) {
    const [lo, hi] = [Math.max(A.lo[q], B.lo[q]) - 1e-6, Math.min(A.hi[q], B.hi[q]) + 1e-6];
    if (hi < lo) return [];
    const v = d[q] / l;
    if (Math.abs(v) < 1e-9) {
      if (p0[q] < lo || p0[q] > hi) return [];
      continue;
    }
    const [a, b] = [(lo - p0[q]) / v, (hi - p0[q]) / v];
    t0 = Math.max(t0, Math.min(a, b));
    t1 = Math.min(t1, Math.max(a, b));
  }
  if (t1 - t0 < 1e-3) return [];
  const en = (t: number) => [0, 1, 2].map((q) => limpio(p0[q]! + (d[q]! / l) * t)) as unknown as V3;
  return [{ t: "seg", a: en(t0), b: en(t1) }];
}
const MUESTRAS = 180;
type Cono = Extract<Solido, { t: "cono" }>;
/** Recorre las generatrices de `p` y junta los puntos en que `corta` da una cota z válida (hasta dos ramas). */
function porGeneratrices(p: Cono, corta: (de: V3, dir: V3) => number[], ks: K[]): Cand[] {
  const ramas: (V3 | null)[][] = [[], []];
  for (let q = 0; q <= MUESTRAS; q += 1) {
    const a = (2 * Math.PI * q) / MUESTRAS;
    const [c, s] = [Math.cos(a), Math.sin(a)];
    const de = punto(p.k, p.c[0] + p.r0 * c, p.c[1] + p.r0 * s, p.lo);
    const pend = (p.r1 - p.r0) / (p.hi - p.lo);
    const dir = punto(p.k, pend * c, pend * s, 1);
    const ts = corta(de, dir);
    for (const w of [0, 1]) {
      const t = ts[w];
      ramas[w]!.push(t === undefined || t < -1e-6 || t > p.hi - p.lo + 1e-6 ? null : ([0, 1, 2].map((e) => limpio(de[e]! + t * dir[e]!)) as unknown as V3));
    }
  }
  return ramas.flatMap((rama) => {
    const out: Cand[] = [];
    let pts: V3[] = [];
    const cierra = () => {
      if (pts.length % 2 === 0) pts.pop();
      if (pts.length >= 3) out.push({ t: "poli", pts, ks });
      pts = [];
    };
    rama.forEach((x, q) => {
      if (!x) return cierra();
      if (pts.length === 0 && q % 2 === 1) return;
      pts.push(x);
    });
    cierra();
    return out;
  });
}
function planoCono(A: Plano, p: Cono): Cand[] {
  const nk = A.n[p.k];
  const [i, j] = OTROS[p.k];
  const h = dot(A.n, A.p);
  if (Math.abs(nk) > 1 - 1e-9) {
    const z = A.p[p.k];
    return z < p.lo - 1e-9 || z > p.hi + 1e-9 ? [] : [{ t: "circ", k: p.k, c: p.c, z, r: radio(p, z) }];
  }
  if (Math.abs(nk) < 1e-9 && Math.abs(p.r0 - p.r1) < 1e-9) {
    const dist = h - A.n[i] * p.c[0] - A.n[j] * p.c[1];
    if (Math.abs(dist) > p.r0 - 1e-6) return [];
    const m = Math.sqrt(p.r0 * p.r0 - dist * dist);
    return [1, -1].map((s) => {
      const [x, y] = [limpio(p.c[0] + dist * A.n[i] - s * m * A.n[j]), limpio(p.c[1] + dist * A.n[j] + s * m * A.n[i])];
      return { t: "seg", a: punto(p.k, x, y, p.lo), b: punto(p.k, x, y, p.hi) } as Cand;
    });
  }
  return porGeneratrices(p, (de, dir) => {
    const v = dot(A.n, dir);
    return Math.abs(v) < 1e-9 ? [] : [(h - dot(A.n, de)) / v];
  }, [p.k]);
}
function redondoRedondo(A: Solido, B: Solido): Cand[] {
  if (A.t === "esfera") return B.t === "cono" ? redondoRedondo(B, A) : [];
  if (A.t !== "cono") return [];
  if (B.t === "esfera") {
    const [i, j] = OTROS[A.k];
    const pend = (A.r1 - A.r0) / (A.hi - A.lo);
    if (Math.hypot(A.c[0] - B.c[i], A.c[1] - B.c[j]) < 1e-9) {
      // Mismo eje: (r0 + pend·t)² + (lo + t − cz)² = R².
      const w = A.lo - B.c[A.k];
      const [qa, qb, qc] = [1 + pend * pend, w + pend * A.r0, w * w + A.r0 * A.r0 - B.r * B.r];
      const D = qb * qb - qa * qc;
      if (D <= 1e-9) return [];
      return [(-qb - Math.sqrt(D)) / qa, (-qb + Math.sqrt(D)) / qa]
        .filter((t) => t >= 0 && t <= A.hi - A.lo)
        .map((t) => ({ t: "circ", k: A.k, c: A.c, z: limpio(A.lo + t), r: A.r0 + pend * t }));
    }
    return porGeneratrices(A, (de, dir) => {
      const w: V3 = [de[0] - B.c[0], de[1] - B.c[1], de[2] - B.c[2]];
      const [qa, qb] = [dot(dir, dir), dot(w, dir)];
      const D = qb * qb - qa * (dot(w, w) - B.r * B.r);
      return D < 0 ? [] : [(-qb - Math.sqrt(D)) / qa, (-qb + Math.sqrt(D)) / qa];
    }, A.r0 === A.r1 ? [A.k] : []);
  }
  if (B.t !== "cono") return [];
  const [lisoA, lisoB] = [Math.abs(A.r0 - A.r1) < 1e-9, Math.abs(B.r0 - B.r1) < 1e-9];
  if (A.k === B.k) {
    const [lo, hi] = [Math.max(A.lo, B.lo), Math.min(A.hi, B.hi)];
    if (hi - lo < 1e-9) return [];
    const [dx, dy] = [B.c[0] - A.c[0], B.c[1] - A.c[1]];
    const d = Math.hypot(dx, dy);
    if (d < 1e-9) {
      const [fa, fb] = [radio(A, lo) - radio(B, lo), radio(A, hi) - radio(B, hi)];
      if (fa * fb >= 0) return [];
      const z = limpio(lo + ((hi - lo) * fa) / (fa - fb));
      return [{ t: "circ", k: A.k, c: A.c, z, r: radio(A, z) }];
    }
    if (lisoA && lisoB) {
      if (d >= A.r0 + B.r0 - 1e-6 || d <= Math.abs(A.r0 - B.r0) + 1e-6) return [];
      const x = (d * d + A.r0 * A.r0 - B.r0 * B.r0) / (2 * d);
      const y = Math.sqrt(A.r0 * A.r0 - x * x);
      return [1, -1].map((s) => {
        const [px, py] = [limpio(A.c[0] + (x * dx - s * y * dy) / d), limpio(A.c[1] + (x * dy + s * y * dx) / d)];
        return { t: "seg", a: punto(A.k, px, py, lo), b: punto(A.k, px, py, hi) } as Cand;
      });
    }
  }
  const [a, b] = Math.max(A.r0, A.r1) <= Math.max(B.r0, B.r1) ? [A, B] : [B, A];
  const ks: K[] = [...(a.r0 === a.r1 ? [a.k] : []), ...(b.r0 === b.r1 ? [b.k] : [])];
  return porGeneratrices(a, (de, dir) => {
    const [i, j] = OTROS[b.k];
    const s = (b.r1 - b.r0) / (b.hi - b.lo);
    const [wi, wj, R] = [de[i] - b.c[0], de[j] - b.c[1], b.r0 + s * (de[b.k] - b.lo)];
    const [aa, bb, cc] = [dir[i] ** 2 + dir[j] ** 2 - (s * dir[b.k]) ** 2, wi * dir[i] + wj * dir[j] - s * dir[b.k] * R, wi * wi + wj * wj - R * R];
    if (Math.abs(aa) < 1e-12) return [];
    const D = bb * bb - aa * cc;
    if (D < -1e-9) return [];
    const q = Math.sqrt(Math.max(0, D));
    return [(-bb - q) / aa, (-bb + q) / aa].map((t) => {
      const z = de[b.k] + t * dir[b.k];
      return z < b.lo - 1e-6 || z > b.hi + 1e-6 ? NaN : t;
    }).map((t) => (Number.isNaN(t) ? -1e9 : t));
  }, ks);
}
/** Aristas de cada sólido y curvas en que se cortan sus superficies. Sobran muchas: el rayo decide cuáles son de verdad. */
function candidatas(p: Pieza, extra: Plano[]): Cand[] {
  const out: Cand[] = [];
  const planos = p.ops.map((o) => planosDe(o.p));
  p.ops.forEach(({ p: s }, q) => {
    if (s.t === "prisma")
      s.pts.forEach((a, w) => {
        const b = s.pts[(w + 1) % s.pts.length]!;
        for (const z of [s.lo, s.hi]) out.push({ t: "seg", a: punto(s.k, a[0], a[1], z), b: punto(s.k, b[0], b[1], z) });
        out.push({ t: "seg", a: punto(s.k, a[0], a[1], s.lo), b: punto(s.k, a[0], a[1], s.hi) });
      });
    else if (s.t === "cono") {
      out.push({ t: "circ", k: s.k, c: s.c, z: s.lo, r: s.r0 }, { t: "circ", k: s.k, c: s.c, z: s.hi, r: s.r1 });
    }
    const con = (A: Plano, B: Solido) => {
      if (B.t === "cono") out.push(...planoCono(A, B));
      if (B.t === "esfera") {
        const k = ([0, 1, 2] as const).find((e) => Math.abs(A.n[e]) > 1 - 1e-9);
        const h = k === undefined ? 1e9 : A.p[k] - B.c[k];
        if (k !== undefined && Math.abs(h) < B.r - 1e-6)
          out.push({ t: "circ", k, c: [B.c[OTROS[k][0]], B.c[OTROS[k][1]]], z: A.p[k], r: Math.sqrt(B.r * B.r - h * h) });
      }
    };
    for (let w = q + 1; w < p.ops.length; w += 1) {
      const otro = p.ops[w]!.p;
      const [[al, ah], [bl, bh]] = [cajaDe(s), cajaDe(otro)];
      if ([0, 1, 2].some((e) => al[e]! > bh[e]! + 1e-6 || bl[e]! > ah[e]! + 1e-6)) continue;
      for (const A of planos[q]!) {
        for (const B of planos[w]!) out.push(...planoPlano(A, B));
        con(A, otro);
      }
      for (const B of planos[w]!) con(B, s);
      out.push(...redondoRedondo(s, otro));
    }
    for (const A of extra) {
      for (const B of planos[q]!) out.push(...planoPlano(A, B));
      con(A, s);
    }
  });
  return out;
}
/** Generatrices de contorno de conos y cilindros (y el círculo de las esferas) desde una cámara. */
function siluetas(p: Pieza, cam: Camara): Cand[] {
  return p.ops.flatMap(({ p: s }): Cand[] => {
    if (s.t === "prisma") return [];
    if (s.t === "esfera") {
      const pts = Array.from({ length: MUESTRAS + 1 }, (_, q) => {
        const a = (2 * Math.PI * q) / MUESTRAS;
        return [0, 1, 2].map((e) => s.c[e]! + s.r * (Math.cos(a) * cam.r[e]! + Math.sin(a) * cam.up[e]!)) as unknown as V3;
      });
      const k = ([0, 1, 2] as const).find((e) => Math.abs(cam.f[e]) > 1 - 1e-9);
      return k === undefined ? [{ t: "poli", pts, ks: [] }] : [{ t: "circ", k, c: [s.c[OTROS[k][0]], s.c[OTROS[k][1]]], z: s.c[k], r: s.r }];
    }
    const [i, j] = OTROS[s.k];
    const [fi, fj, fk] = [cam.f[i], cam.f[j], cam.f[s.k]];
    const A = Math.hypot(fi, fj);
    const val = A < 1e-9 ? 2 : (((s.r1 - s.r0) / (s.hi - s.lo)) * fk) / A;
    if (Math.abs(val) > 1) return [];
    const [w, h] = [Math.atan2(fj, fi), Math.acos(val)];
    return [w + h, w - h].map((a) => {
      const [c, n] = [Math.cos(a), Math.sin(a)];
      return {
        t: "seg",
        a: punto(s.k, limpio(s.c[0] + s.r0 * c), limpio(s.c[1] + s.r0 * n), s.lo),
        b: punto(s.k, limpio(s.c[0] + s.r1 * c), limpio(s.c[1] + s.r1 * n), s.hi),
      };
    });
  });
}

// ── Líneas del papel ────────────────────────────────────────────────────

export type Geo =
  | { k: "seg"; a: V2; b: V2 }
  /** Arco de `a0` a `a1` radianes (a1 > a0); circunferencia entera si abarca 2π. */
  | { k: "arc"; c: V2; r: number; a0: number; a1: number }
  | { k: "poli"; pts: V2[] };
export type Tipo = "vista" | "oculta" | "eje" | "fina" | "rotura";
export type Tramo = { geo: Geo; tipo: Tipo; /** Línea de una rosca (fina, o gruesa en su final): no se juzga en la lámina. */ rosca?: boolean };
/** Zona cerrada del dibujo. `rayada`: la toca el plano de corte. */
export type Zona = { lazos: Geo[][]; rayada: boolean; pz: number; nervio: boolean; vacia: boolean; p: V2; area: number };
export type Vista = { nombre: NombreVista; tramos: Tramo[]; zonas: Zona[]; corte?: Corte };

const EPS = 1e-3;
/** ¿Es una circunferencia completa? */
export const entera = (g: Extract<Geo, { k: "arc" }>) => g.a1 - g.a0 > 2 * Math.PI - 1e-6;
/** Punto de una línea en la fracción `t` (0 a 1). */
export function enGeo(g: Geo, t: number): V2 {
  if (g.k === "seg") return [g.a[0] + (g.b[0] - g.a[0]) * t, g.a[1] + (g.b[1] - g.a[1]) * t];
  if (g.k === "arc") {
    const a = g.a0 + (g.a1 - g.a0) * t;
    return [g.c[0] + g.r * Math.cos(a), g.c[1] + g.r * Math.sin(a)];
  }
  const q = Math.min(g.pts.length - 2, Math.floor(t * (g.pts.length - 1)));
  const w = t * (g.pts.length - 1) - q;
  const [a, b] = [g.pts[q]!, g.pts[q + 1]!];
  return [a[0] + (b[0] - a[0]) * w, a[1] + (b[1] - a[1]) * w];
}
export const largo = (g: Geo): number =>
  g.k === "seg" ? Math.hypot(g.b[0] - g.a[0], g.b[1] - g.a[1])
    : g.k === "arc" ? g.r * (g.a1 - g.a0)
      : g.pts.slice(1).reduce((s, b, q) => s + Math.hypot(b[0] - g.pts[q]![0], b[1] - g.pts[q]![1]), 0);

type Recta = { d: V2; h: number; spans: [number, number][]; limites: [number, number][] };
type Circulo = { c: V2; r: number };
type Lado = { corte: boolean; pz: number; vacio: boolean; nervio: boolean };
type Elem = { geo: Geo; tipo: Tipo | null; borde: boolean };

const kr = (v: number) => Math.round(v * 1000) / 1000 + 0;
/** Recta que lleva un segmento: dirección normalizada, distancia al origen y extremos. */
export function rectaDe(a: V2, b: V2) {
  let [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const l = Math.hypot(dx, dy);
  dx /= l;
  dy /= l;
  if (dx < -1e-7 || (Math.abs(dx) <= 1e-7 && dy < 0)) [dx, dy] = [-dx, -dy];
  const h = dx * a[1] - dy * a[0];
  const [ta, tb] = [dx * a[0] + dy * a[1], dx * b[0] + dy * b[1]];
  return { d: [dx, dy] as V2, h, t0: Math.min(ta, tb), t1: Math.max(ta, tb), clave: `${kr(dx)},${kr(dy)},${kr(h)}` };
}
export const enRecta = (d: V2, h: number, t: number): V2 => [limpio(d[0] * t - d[1] * h), limpio(d[1] * t + d[0] * h)];
export function unirSpans(s: readonly (readonly [number, number])[]): [number, number][] {
  const out: [number, number][] = [];
  for (const [a, b] of [...s].sort((x, y) => x[0] - y[0])) {
    const u = out[out.length - 1];
    if (u && a <= u[1] + 1e-4) u[1] = Math.max(u[1], b);
    else out.push([a, b]);
  }
  return out;
}

const cacheVistas = new WeakMap<object, Map<string, Vista>>();
const cacheCortes = new WeakMap<Corte, WeakMap<object, Vista>>();

/** La vista de una pieza o de un conjunto, con sus líneas ya clasificadas y sus zonas cerradas. Con `corte`, la vista cortada. */
export function vista(m: Modelo, nombre: NombreVista, corte?: Corte): Vista {
  if (corte) {
    const mapa = cacheCortes.get(corte) ?? new WeakMap<object, Vista>();
    cacheCortes.set(corte, mapa);
    const ya = mapa.get(m) ?? calcula(m, nombre, corte);
    mapa.set(m, ya);
    return ya;
  }
  const mapa = cacheVistas.get(m) ?? new Map<string, Vista>();
  cacheVistas.set(m, mapa);
  const ya = mapa.get(nombre) ?? calcula(m, nombre);
  mapa.set(nombre, ya);
  return ya;
}

function calcula(m: Modelo, nombre: NombreVista, corte?: Corte): Vista {
  const cam = CAMARAS[nombre];
  const P = (p: V3): V2 => [limpio(dot(p, cam.r)), limpio(dot(p, cam.up))];
  const kf = cam.f.findIndex((v) => Math.abs(v) > 0.5) as K;
  const extra: Plano[] = (corte?.zonas ?? []).map((z) => ({ n: cam.f, p: punto(kf, 0, 0, z.en), lo: neg(INF), hi: INF }));
  const rectas = new Map<string, Recta>();
  const circulos = new Map<string, Circulo>();
  const polis: V2[][] = [];
  const recta = (a: V2, b: V2, limite = false) => {
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-3) return;
    const r = rectaDe(a, b);
    const g = rectas.get(r.clave) ?? { d: r.d, h: r.h, spans: [], limites: [] };
    (limite ? g.limites : g.spans).push([r.t0, r.t1]);
    rectas.set(r.clave, g);
  };
  const partes = piezasDe(m);
  const usadas = [...new Set([...partes, ...(corte?.zonas ?? []).flatMap((z) => (z.pieza ? [z.pieza] : []))])];
  for (const p of usadas)
    for (const c of [...candidatas(p, extra), ...siluetas(p, cam)]) {
      if (c.t === "seg") recta(P(c.a), P(c.b));
      else if (c.t === "circ") {
        if (c.r < 1e-6) continue;
        if (c.k === kf) {
          const centro = P(punto(c.k, c.c[0], c.c[1], c.z));
          circulos.set(`${kr(centro[0])},${kr(centro[1])},${kr(c.r)}`, { c: centro, r: c.r });
        } else {
          const w = OTROS[c.k].findIndex((e) => e !== kf);
          const [d0, d1] = w === 0 ? [c.r, 0] : [0, c.r];
          recta(P(punto(c.k, c.c[0] - d0, c.c[1] - d1, c.z)), P(punto(c.k, c.c[0] + d0, c.c[1] + d1, c.z)));
        }
      } else if (!c.ks.includes(kf)) {
        const pts = c.pts.map(P);
        const [a, z] = extremos(pts);
        const l = Math.hypot(z[0] - a[0], z[1] - a[1]);
        if (l < 1e-3) continue;
        const alineados = pts.every((p2) => Math.abs((z[0] - a[0]) * (p2[1] - a[1]) - (z[1] - a[1]) * (p2[0] - a[0])) / l < 1e-4);
        if (alineados) recta(a, z);
        else polis.push(pts);
      }
    }
  // Límites de las zonas cortadas: parten las líneas, pero no se dibujan (salvo la rotura).
  const [lo, hi] = limites(m);
  const [q0, q1] = [P(lo), P(hi)];
  const marco = { u0: Math.min(q0[0], q1[0]) - 1, u1: Math.max(q0[0], q1[0]) + 1, v0: Math.min(q0[1], q1[1]) - 1, v1: Math.max(q0[1], q1[1]) + 1 };
  for (const z of corte?.zonas ?? []) {
    for (const u of z.u ?? []) if (u > marco.u0 && u < marco.u1) recta([u, marco.v0], [u, marco.v1], true);
    for (const v of z.v ?? []) if (v > marco.v0 && v < marco.v1) recta([marco.u0, v], [marco.u1, v], true);
    z.poli?.forEach((a, q) => recta(a, z.poli![(q + 1) % z.poli!.length]!, true));
  }

  const lado = (r: Cruce[]): Lado => {
    const c = r[0];
    if (!c) return { corte: false, pz: -1, vacio: true, nervio: false };
    const op = c.id >= 0 ? partes[c.pz]!.ops[Math.floor(c.id / CARAS)] : undefined;
    return { corte: c.corte, pz: c.pz, vacio: false, nervio: op?.nervio === true };
  };
  const prueba = (p: V2, n: V2): { tipo: Tipo | null; a: Lado; b: Lado } => {
    const A = rayo(m, cam, p[0] + n[0] * EPS, p[1] + n[1] * EPS, corte);
    const B = rayo(m, cam, p[0] - n[0] * EPS, p[1] - n[1] * EPS, corte);
    const q = cambia(A, B, cam, -2 * EPS * n[0], -2 * EPS * n[1]);
    return { tipo: q < 0 ? null : q === 0 ? "vista" : "oculta", a: lado(A), b: lado(B) };
  };
  const tramos: Tramo[] = [];
  const elems: Elem[] = [];
  const conPoli = (corte?.zonas ?? []).some((z) => z.poli);
  const R = [...rectas.values()];
  const C = [...circulos.values()];
  const cuerdas = polis.flatMap((pts) => pts.slice(1).map((b, q) => [pts[q]!, b] as const));
  for (const g of R) {
    const spans = unirSpans([...g.spans, ...g.limites]);
    const cortes: number[] = [...g.spans, ...g.limites].flat();
    for (const o of R) {
      const det = g.d[0] * o.d[1] - g.d[1] * o.d[0];
      if (Math.abs(det) < 1e-9) continue;
      const t = (g.d[0] * o.d[0] + g.d[1] * o.d[1]) * g.h;
      const tt = (o.h - t) / -det;
      const p = enRecta(g.d, g.h, tt);
      const to = o.d[0] * p[0] + o.d[1] * p[1];
      if ([...o.spans, ...o.limites].some(([a, b]) => to >= a - 1e-4 && to <= b + 1e-4)) cortes.push(tt);
    }
    for (const c of C) {
      const [tc, hc] = [g.d[0] * c.c[0] + g.d[1] * c.c[1], g.d[0] * c.c[1] - g.d[1] * c.c[0]];
      const D = c.r * c.r - (hc - g.h) ** 2;
      if (D < 0) continue;
      cortes.push(tc - Math.sqrt(D), tc + Math.sqrt(D));
    }
    for (const [a, b] of cuerdas) {
      const [ha, hb] = [g.d[0] * a[1] - g.d[1] * a[0] - g.h, g.d[0] * b[1] - g.d[1] * b[0] - g.h];
      if (ha * hb > 0 || Math.abs(ha - hb) < 1e-9) continue;
      const w = ha / (ha - hb);
      cortes.push(g.d[0] * (a[0] + (b[0] - a[0]) * w) + g.d[1] * (a[1] + (b[1] - a[1]) * w));
    }
    const orden = cortes.sort((a, b) => a - b).filter((t, q, l) => q === 0 || t - l[q - 1]! > 1e-3);
    let actual: { t0: number; t1: number; tipo: Tipo } | null = null;
    const suelta = () => {
      if (actual) tramos.push({ tipo: actual.tipo, geo: { k: "seg", a: enRecta(g.d, g.h, actual.t0), b: enRecta(g.d, g.h, actual.t1) } });
      actual = null;
    };
    for (let q = 0; q + 1 < orden.length; q += 1) {
      const [t0, t1] = [orden[q]!, orden[q + 1]!];
      const tm = (t0 + t1) / 2;
      if (!spans.some(([a, b]) => tm > a && tm < b)) {
        suelta();
        continue;
      }
      const limite = g.limites.some(([a, b]) => tm > a && tm < b);
      // Dos puntos, y ninguno en el centro: ahí caen las tangencias de las piezas simétricas.
      const n: V2 = [-g.d[1], g.d[0]];
      const primera = prueba(enRecta(g.d, g.h, t0 + 0.382 * (t1 - t0)), n);
      const x = primera.tipo ? primera : prueba(enRecta(g.d, g.h, t0 + 0.71 * (t1 - t0)), n);
      let tipo = x.tipo;
      if (limite) tipo = conPoli && x.a.corte !== x.b.corte ? "rotura" : conPoli ? tipo : null;
      const borde = tipo === "vista" || tipo === "rotura" || (limite && (x.a.corte !== x.b.corte || x.a.pz !== x.b.pz));
      if (borde) elems.push({ geo: { k: "seg", a: enRecta(g.d, g.h, t0), b: enRecta(g.d, g.h, t1) }, tipo, borde });
      if (!tipo) suelta();
      else if (actual && (actual as { tipo: Tipo }).tipo === tipo && Math.abs((actual as { t1: number }).t1 - t0) < 1e-3) (actual as { t1: number }).t1 = t1;
      else {
        suelta();
        actual = { t0, t1, tipo };
      }
    }
    suelta();
  }
  for (const c of C) {
    const cortes: number[] = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2];
    const mete = (x: number, y: number) => cortes.push((Math.atan2(y - c.c[1], x - c.c[0]) + 2 * Math.PI) % (2 * Math.PI));
    for (const g of R) {
      const [tc, hc] = [g.d[0] * c.c[0] + g.d[1] * c.c[1], g.d[0] * c.c[1] - g.d[1] * c.c[0]];
      const D = c.r * c.r - (hc - g.h) ** 2;
      if (D < -1e-6) continue;
      for (const w of [1, -1]) mete(...enRecta(g.d, g.h, tc + w * Math.sqrt(Math.max(0, D))));
    }
    for (const o of C) {
      const [dx, dy] = [o.c[0] - c.c[0], o.c[1] - c.c[1]];
      const d = Math.hypot(dx, dy);
      if (d < 1e-6 || d > c.r + o.r + 1e-6 || d < Math.abs(c.r - o.r) - 1e-6) continue;
      const x = (d * d + c.r * c.r - o.r * o.r) / (2 * d);
      const y = Math.sqrt(Math.max(0, c.r * c.r - x * x));
      for (const w of [1, -1]) mete(c.c[0] + (x * dx - w * y * dy) / d, c.c[1] + (x * dy + w * y * dx) / d);
    }
    const orden = cortes.sort((a, b) => a - b).filter((t, q, l) => q === 0 || t - l[q - 1]! > 1e-4);
    const lista: { a0: number; a1: number; tipo: Tipo }[] = [];
    orden.forEach((a0, q) => {
      const a1 = orden[q + 1] ?? orden[0]! + 2 * Math.PI;
      if (a1 - a0 < 1e-4) return;
      const en = (w: number) => {
        const n: V2 = [Math.cos(a0 + w * (a1 - a0)), Math.sin(a0 + w * (a1 - a0))];
        return prueba([c.c[0] + c.r * n[0], c.c[1] + c.r * n[1]], n).tipo;
      };
      const tipo = en(0.382) ?? en(0.71);
      if (!tipo) return;
      if (tipo === "vista") elems.push({ geo: { k: "arc", c: c.c, r: c.r, a0, a1 }, tipo, borde: true });
      const u = lista[lista.length - 1];
      if (u && u.tipo === tipo && Math.abs(u.a1 - a0) < 1e-4) u.a1 = a1;
      else lista.push({ a0, a1, tipo });
    });
    const [pri, ult] = [lista[0], lista[lista.length - 1]];
    if (pri && ult && pri !== ult && pri.tipo === ult.tipo && Math.abs(ult.a1 - 2 * Math.PI - pri.a0) < 1e-4) {
      ult.a1 = pri.a1 + 2 * Math.PI;
      lista.shift();
    }
    for (const l of lista) tramos.push({ tipo: l.tipo, geo: { k: "arc", c: c.c, r: c.r, a0: l.a0, a1: l.a1 } });
  }
  const vistos = new Set<string>();
  for (const pts of polis) {
    let act: { pts: V2[]; tipo: Tipo } | null = null;
    const suelta = () => {
      if (act) tramos.push({ tipo: act.tipo, geo: { k: "poli", pts: act.pts } });
      act = null;
    };
    for (let q = 0; q + 2 < pts.length; q += 2) {
      const [a, mid, b] = [pts[q]!, pts[q + 1]!, pts[q + 2]!];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const clave = `${mid[0].toFixed(2)},${mid[1].toFixed(2)}`;
      const tipo = l < 1e-4 || vistos.has(clave) ? null : prueba(mid, [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]).tipo;
      vistos.add(clave);
      if (!tipo) {
        suelta();
        continue;
      }
      if (tipo === "vista") elems.push({ geo: { k: "seg", a, b }, tipo, borde: true });
      const u = act as { pts: V2[]; tipo: Tipo } | null;
      if (u && u.tipo === tipo) u.pts.push(b);
      else {
        suelta();
        act = { pts: [a, b], tipo };
      }
    }
    suelta();
  }
  tramos.push(...lineasRosca(m, cam, corte, P, kf), ...lineasEje(m, corte, P, kf));
  const zonas = caras(elems.map((e) => e.geo), (p) => lado(rayo(m, cam, p[0], p[1], corte)));
  return { nombre, tramos, zonas, corte };
}
function extremos(pts: V2[]): [V2, V2] {
  let [a, z] = [pts[0]!, pts[0]!];
  for (const p of pts) {
    if (p[0] < a[0] - 1e-6 || (Math.abs(p[0] - a[0]) <= 1e-6 && p[1] < a[1])) a = p;
    if (p[0] > z[0] + 1e-6 || (Math.abs(p[0] - z[0]) <= 1e-6 && p[1] > z[1])) z = p;
  }
  return [a, z];
}

function lineasEje(m: Modelo, corte: Corte | undefined, P: (p: V3) => V2, kf: K): Tramo[] {
  const [lo, hi] = limites(m);
  const vuelo = Math.max(2.5, 0.035 * Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]));
  const rectas = new Map<string, { d: V2; h: number; spans: [number, number][] }>();
  const out: Tramo[] = [];
  const mete = (a: V2, b: V2, v = vuelo) => {
    const r = rectaDe(a, b);
    const g = rectas.get(r.clave) ?? { d: r.d, h: r.h, spans: [] };
    g.spans.push([r.t0 - v, r.t1 + v]);
    rectas.set(r.clave, g);
  };
  const usadas = piezasDe(m).flatMap((p) => [p, ...(corte?.zonas ?? []).flatMap((z) => (z.pieza ? [z.pieza] : []))]);
  // En un corte girado solo llevan eje los taladros que han quedado en el plano.
  const enPlano = (o: Op) => o.p.t !== "cono" || usadas.length === piezasDe(m).length || o.p.k === kf || corte!.zonas.some((z) => Math.abs(punto((o.p as Cono).k, ...(o.p as Cono).c, 0)[kf] - z.en) < 1e-4);
  for (const p of usadas) {
    for (const o of p.ops) {
      if (o.sinEje || !enPlano(o)) continue;
      if (o.p.t === "esfera") {
        const c = P(o.p.c);
        mete([c[0] - o.p.r, c[1]], [c[0] + o.p.r, c[1]]);
        mete([c[0], c[1] - o.p.r], [c[0], c[1] + o.p.r]);
      }
      if (o.p.t !== "cono") continue;
      const s = o.p;
      if (s.k !== kf) mete(P(punto(s.k, s.c[0], s.c[1], s.lo)), P(punto(s.k, s.c[0], s.c[1], s.hi)));
      else if (!o.sinCruz) {
        const c = P(punto(s.k, s.c[0], s.c[1], s.lo));
        const r = Math.max(s.r0, s.r1);
        mete([c[0] - r, c[1]], [c[0] + r, c[1]]);
        mete([c[0], c[1] - r], [c[0], c[1] + r]);
      }
    }
    for (const e of p.ejes) {
      if (e.t === "seg" && (e.solo === undefined || e.solo === kf)) mete(P(e.a), P(e.b), 0);
      if (e.t === "circ" && e.k === kf) out.push({ tipo: "eje", geo: { k: "arc", c: P(punto(e.k, e.c[0], e.c[1], e.z)), r: e.r, a0: 0, a1: 2 * Math.PI } });
    }
  }
  for (const g of rectas.values()) for (const [a, b] of unirSpans(g.spans)) out.push({ tipo: "eje", geo: { k: "seg", a: enRecta(g.d, g.h, a), b: enRecta(g.d, g.h, b) } });
  return out;
}

/** Línea fina de las roscas (y su final), solo donde se ve. */
function lineasRosca(m: Modelo, cam: Camara, corte: Corte | undefined, P: (p: V3) => V2, kf: K): Tramo[] {
  const out: Tramo[] = [];
  piezasDe(m).forEach((p, pz) => {
    for (const h of p.roscas) {
      const eje = punto(h.k, h.c[0], h.c[1], h.lo);
      const c = P(eje);
      if (h.k === kf) {
        // Tres cuartos de circunferencia, si la boca se ve desde aquí.
        const s = signoEje(cam.f);
        const cerca = s > 0 ? h.lo : h.hi;
        const r = rayo(m, cam, c[0] + (h.r + (h.hembra ? 0.05 : -0.05)) * 0.6, c[1] + (h.r + (h.hembra ? 0.05 : -0.05)) * 0.8, corte)[0];
        const d = cerca * s;
        const seVe = r !== undefined && r.pz === pz && (Math.abs(r.d - d) < (h.hembra ? 0.05 : 3) || (r.corte && r.d > Math.min(h.lo * s, h.hi * s) && r.d < Math.max(h.lo * s, h.hi * s)));
        out.push({ rosca: true, tipo: seVe ? "fina" : "oculta", geo: { k: "arc", c, r: h.r, a0: -1.4, a1: -1.4 + 1.5 * Math.PI } });
        continue;
      }
      const prof = dot(eje, cam.f);
      const d2 = P(punto(h.k, 0, 0, 1));
      const n: V2 = [-d2[1], d2[0]];
      const N = 40;
      const ve = (lado: number, t: number): boolean => {
        const [x, y] = [c[0] + d2[0] * t + n[0] * lado * h.r, c[1] + d2[1] * t + n[1] * lado * h.r];
        const q = rayo(m, cam, x, y, corte)[0];
        if (!q || q.pz !== pz) return false;
        return h.hembra ? q.corte && Math.abs(q.d - prof) < h.r * 0.6 : q.corte || Math.abs(q.d - prof) < h.r * 1.4;
      };
      for (const lado of [1, -1]) {
        let ini = 0;
        let estado = ve(lado, ((h.hi - h.lo) * 0.5) / N);
        for (let q = 1; q <= N; q += 1) {
          const nuevo = q < N ? ve(lado, ((h.hi - h.lo) * (q + 0.5)) / N) : !estado;
          if (nuevo === estado) continue;
          const [t0, t1] = [((h.hi - h.lo) * ini) / N, ((h.hi - h.lo) * q) / N];
          const en = (t: number): V2 => [limpio(c[0] + d2[0] * t + n[0] * lado * h.r), limpio(c[1] + d2[1] * t + n[1] * lado * h.r)];
          out.push({ rosca: true, tipo: estado ? "fina" : "oculta", geo: { k: "seg", a: en(t0), b: en(t1) } });
          ini = q;
          estado = nuevo;
        }
      }
      for (const z of h.fin.en) {
        const t = z - h.lo;
        const dentro = t < (h.hi - h.lo) / 2 ? t + 0.2 : t - 0.2;
        if (![1, -1].every((lado) => ve(lado, dentro))) continue;
        const en = (s: number): V2 => [limpio(c[0] + d2[0] * t + n[0] * s * h.fin.R), limpio(c[1] + d2[1] * t + n[1] * s * h.fin.R)];
        out.push({ rosca: true, tipo: "vista", geo: { k: "seg", a: en(-1), b: en(1) } });
      }
    }
  });
  return out;
}

// ── Zonas cerradas ──────────────────────────────────────────────────────

/** Caras del dibujo plano: recorre las líneas dejando siempre la zona a la izquierda y descuenta los huecos. */
function caras(geos: Geo[], lado: (p: V2) => Lado): Zona[] {
  type Media = { de: string; a: string; geo: Geo; rev: boolean; ang: number; par: number; usada: boolean };
  // El desfase evita que una medida en centésimas (26,25) caiga justo en el límite del redondeo y deje la zona abierta.
  const id = (p: V2) => `${Math.round(p[0] * 50 + 0.25)},${Math.round(p[1] * 50 + 0.25)}`;
  let vivos = geos.filter((g) => id(enGeo(g, 0)) !== id(enGeo(g, 1)) || g.k === "arc");
  // Fuera los cabos sueltos: no cierran nada.
  for (;;) {
    const grado = new Map<string, number>();
    for (const g of vivos) for (const t of [0, 1]) grado.set(id(enGeo(g, t)), (grado.get(id(enGeo(g, t))) ?? 0) + 1);
    const quedan = vivos.filter((g) => [0, 1].every((t) => grado.get(id(enGeo(g, t)))! > 1));
    if (quedan.length === vivos.length) break;
    vivos = quedan;
  }
  const medias: Media[] = [];
  const salen = new Map<string, number[]>();
  for (const geo of vivos)
    for (const rev of [false, true]) {
      const [p, cerca] = rev ? [enGeo(geo, 1), enGeo(geo, 0.98)] : [enGeo(geo, 0), enGeo(geo, 0.02)];
      const k = medias.length;
      medias.push({ de: id(p), a: id(enGeo(geo, rev ? 0 : 1)), geo, rev, ang: Math.atan2(cerca[1] - p[1], cerca[0] - p[0]), par: rev ? k - 1 : k + 1, usada: false });
      salen.set(id(p), [...(salen.get(id(p)) ?? []), k]);
    }
  for (const l of salen.values()) l.sort((a, b) => medias[a]!.ang - medias[b]!.ang);
  const lazos: { geos: Geo[]; pts: V2[]; area: number }[] = [];
  medias.forEach((_, ini) => {
    if (medias[ini]!.usada) return;
    const lazo: Geo[] = [];
    const pts: V2[] = [];
    let k = ini;
    for (let vueltas = 0; vueltas < 4000 && !medias[k]!.usada; vueltas += 1) {
      const h = medias[k]!;
      h.usada = true;
      lazo.push(h.rev ? invierte(h.geo) : h.geo);
      const trozos = h.geo.k === "arc" ? 16 : 1;
      for (let q = 0; q < trozos; q += 1) pts.push(enGeo(h.geo, h.rev ? 1 - q / trozos : q / trozos));
      const fuera = salen.get(h.a)!;
      k = fuera[(fuera.indexOf(h.par) - 1 + fuera.length) % fuera.length]!;
    }
    const area = pts.reduce((s, p, q) => {
      const b = pts[(q + 1) % pts.length]!;
      return s + (p[0] * b[1] - b[0] * p[1]) / 2;
    }, 0);
    lazos.push({ geos: lazo, pts, area });
  });
  const fuera = lazos.filter((l) => l.area > 0.05).sort((a, b) => a.area - b.area);
  const huecos = new Map<(typeof lazos)[number], Geo[][]>();
  for (const h of lazos.filter((l) => l.area < -0.05)) {
    const p = h.pts[0]!;
    const casa = fuera.find((f) => f.area > -h.area + 0.05 && dentroPoli(f.pts, p[0] + 1e-4, p[1] + 1.3e-4) && !h.pts.every((x) => f.pts.some((y) => Math.hypot(x[0] - y[0], x[1] - y[1]) < 0.02)));
    if (casa) huecos.set(casa, [...(huecos.get(casa) ?? []), h.geos]);
  }
  return fuera
    .map((f): Zona => {
      const g = f.geos.reduce((a, b) => (largo(b) > largo(a) ? b : a));
      const [a, b, medio] = [enGeo(g, 0.49), enGeo(g, 0.51), enGeo(g, 0.5)];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const p: V2 = [medio[0] - ((b[1] - a[1]) / l) * 0.01, medio[1] + ((b[0] - a[0]) / l) * 0.01];
      const x = lado(p);
      return { lazos: [f.geos, ...(huecos.get(f) ?? [])], rayada: x.corte, pz: x.pz, nervio: x.nervio, vacia: x.vacio, p, area: f.area };
    })
    .sort((a, b) => cajaZona(a)[0] - cajaZona(b)[0] || cajaZona(a)[1] - cajaZona(b)[1] || a.area - b.area);
}
const invierte = (g: Geo): Geo => (g.k === "seg" ? { k: "seg", a: g.b, b: g.a } : g.k === "arc" ? { ...g, a0: g.a1, a1: g.a0 } : { k: "poli", pts: [...g.pts].reverse() });
/** Caja [u0, v0, u1, v1] de una zona. */
export function cajaZona(z: Zona): readonly [number, number, number, number] {
  const pts = z.lazos[0]!.flatMap((g) => [0, 0.25, 0.5, 0.75].map((t) => enGeo(g, t)));
  const [xs, ys] = [pts.map((p) => kr(p[0])), pts.map((p) => kr(p[1]))];
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}

// ── Comprobación de una pieza, para los tests ───────────────────────────

const distancia = (g: Geo, p: V2): number => {
  if (g.k === "seg") {
    const [dx, dy] = [g.b[0] - g.a[0], g.b[1] - g.a[1]];
    const t = Math.max(0, Math.min(1, ((p[0] - g.a[0]) * dx + (p[1] - g.a[1]) * dy) / (dx * dx + dy * dy)));
    return Math.hypot(p[0] - g.a[0] - t * dx, p[1] - g.a[1] - t * dy);
  }
  if (g.k === "arc") {
    const a = Math.atan2(p[1] - g.c[1], p[0] - g.c[0]);
    const vuelta = [a - 2 * Math.PI, a, a + 2 * Math.PI, a + 4 * Math.PI].some((x) => x >= g.a0 - 0.02 && x <= g.a1 + 0.02);
    return vuelta ? Math.abs(Math.hypot(p[0] - g.c[0], p[1] - g.c[1]) - g.r) : 1e9;
  }
  return Math.min(...g.pts.slice(1).map((b, q) => distancia({ k: "seg", a: g.pts[q]!, b }, p)));
};
/**
 * Barre la vista con rectas horizontales y verticales y devuelve los puntos en que la superficie cambia y no hay ninguna línea
 * del tipo que toca. Lista vacía = no falta ninguna arista. Vale para cualquier pieza, vista y corte.
 */
export function aristasOlvidadas(m: Modelo, nombre: NombreVista, corte?: Corte, pasadas = 23): { p: V2; tipo: Tipo }[] {
  const cam = CAMARAS[nombre];
  const v = vista(m, nombre, corte);
  const [lo, hi] = limites(m);
  const [a, b] = [[dot(lo, cam.r), dot(lo, cam.up)], [dot(hi, cam.r), dot(hi, cam.up)]];
  const [u0, u1, v0, v1] = [Math.min(a[0]!, b[0]!) - 1, Math.max(a[0]!, b[0]!) + 1, Math.min(a[1]!, b[1]!) - 1, Math.max(a[1]!, b[1]!) + 1];
  const enLimite = (p: V2) => (corte?.zonas ?? []).some((z) => [...(z.u ?? [])].some((u) => Math.abs(u - p[0]) < 0.05) || [...(z.v ?? [])].some((w) => Math.abs(w - p[1]) < 0.05)
    || z.poli?.some((q, k) => distancia({ k: "seg", a: q, b: z.poli![(k + 1) % z.poli!.length]! }, p) < 0.05));
  const firma = (r: Cruce[]) => r.map((c) => `${c.pz}:${c.corte ? "c" : c.id}`).join();
  const mal: { p: V2; tipo: Tipo }[] = [];
  for (const horizontal of [true, false])
    for (let q = 0; q < pasadas; q += 1) {
      const fijo = horizontal ? v0 + ((v1 - v0) * (q + 0.4137)) / pasadas : u0 + ((u1 - u0) * (q + 0.4137)) / pasadas;
      const [s0, s1] = horizontal ? [u0, u1] : [v0, v1];
      const en = (s: number): V2 => (horizontal ? [s, fijo] : [fijo, s]);
      const tira = (s: number) => rayo(m, cam, ...en(s), corte);
      const N = 160;
      let previo = { s: s0, f: firma(tira(s0)) };
      for (let w = 1; w <= N; w += 1) {
        const s = s0 + ((s1 - s0) * w) / N;
        const f = firma(tira(s));
        if (f !== previo.f) {
          let [x, y] = [previo.s, s];
          for (let e = 0; e < 24; e += 1) {
            const mm = (x + y) / 2;
            if (firma(tira(mm)) === previo.f) x = mm;
            else y = mm;
          }
          const p = en((x + y) / 2);
          const [du, dv] = horizontal ? [2 * EPS, 0] : [0, 2 * EPS];
          const c = cambia(tira(x - EPS), tira(x + EPS), cam, du, dv);
          const tipo: Tipo | null = c < 0 ? null : c === 0 ? "vista" : "oculta";
          if (tipo && !enLimite(p) && !v.tramos.some((t) => (t.tipo === "vista" || t.tipo === tipo) && distancia(t.geo, p) < 0.06)) mal.push({ p, tipo });
        }
        previo = { s, f };
      }
    }
  return mal;
}

// ── Pieza en 3D: aristas vistas y caras con tono ────────────────────────

const LEJOS = 500;
/** La pieza con la parte de delante del corte retirada, para verla en 3D (el corte girado no se abre: devuelve la pieza). */
const abiertas = new WeakMap<Corte, WeakMap<object, readonly Pieza[]>>();
export function abierta(m: Modelo, corte: Corte): readonly Pieza[] {
  const mapa = abiertas.get(corte) ?? new WeakMap<object, readonly Pieza[]>();
  abiertas.set(corte, mapa);
  const ya = mapa.get(m);
  if (ya) return ya;
  const cam = CAMARAS[corte.vista];
  const kf = cam.f.findIndex((v) => Math.abs(v) > 0.5) as K;
  const s = signoEje(cam.f);
  const quita = corte.zonas.filter((z) => !z.pieza && !z.poli).map((z): Op => {
    const lim: [V2, V2, V2] = [[-LEJOS, LEJOS], [-LEJOS, LEJOS], [-LEJOS, LEJOS]];
    lim[kf] = s > 0 ? [-LEJOS, z.en] : [z.en, LEJOS];
    for (const [w, dir] of [[z.u, cam.r], [z.v, cam.up]] as const) {
      if (!w) continue;
      const k = dir.findIndex((v) => Math.abs(v) > 0.5);
      const [a, b] = [w[0] * dir[k]!, w[1] * dir[k]!];
      lim[k] = [Math.max(-LEJOS, Math.min(a, b)), Math.min(LEJOS, Math.max(a, b))];
    }
    return { s: -1, p: caja(...lim[0], ...lim[1], ...lim[2]), corte: true, sinEje: true };
  });
  const r = piezasDe(m).map((p) => (p.entera ? p : { ...p, ops: [...p.ops, ...quita] }));
  mapa.set(m, r);
  return r;
}

const dentroSolido = (p: Solido, q: V3): boolean => {
  if (p.t === "esfera") return (q[0] - p.c[0]) ** 2 + (q[1] - p.c[1]) ** 2 + (q[2] - p.c[2]) ** 2 < p.r * p.r;
  const [i, j] = OTROS[p.k];
  const z = q[p.k];
  if (z <= p.lo || z >= p.hi) return false;
  if (p.t === "prisma") return dentroPoli(p.pts, q[i], q[j]);
  const r = radio(p, z);
  return (q[i] - p.c[0]) ** 2 + (q[j] - p.c[1]) ** 2 < r * r;
};
const dentroPieza = (p: Pieza, q: V3) => p.ops.reduce((d, o) => (dentroSolido(o.p, q) ? o.s === 1 : d), false);

/** Un trozo de arista real: puntos de una curva del espacio. */
type Arista = V3[];
const cacheAristas = new WeakMap<Pieza, Arista[]>();
/** Aristas reales de una pieza (sin caras a paño ni tangencias), independientes de desde dónde se mire. */
function aristas(p: Pieza): Arista[] {
  const ya = cacheAristas.get(p);
  if (ya) return ya;
  const out: Arista[] = [];
  const claves = new Set<string>();
  const esArista = (q: V3, t: V3): boolean => {
    const l = mide(t) || 1;
    const d: V3 = [t[0] / l, t[1] / l, t[2] / l];
    const base: V3 = Math.abs(d[0]) < 0.7 ? [1, 0, 0] : [0, 1, 0];
    const e1 = cruz(d, base);
    const m1 = mide(e1);
    const a: V3 = [e1[0] / m1, e1[1] / m1, e1[2] / m1];
    const b = cruz(d, a);
    const N = 32;
    const in_ = Array.from({ length: N }, (_, w) => {
      const x = (2 * Math.PI * (w + 0.37)) / N;
      return dentroPieza(p, [0, 1, 2].map((e) => q[e]! + 0.02 * (Math.cos(x) * a[e]! + Math.sin(x) * b[e]!)) as unknown as V3);
    });
    const cuantos = in_.filter(Boolean).length;
    if (cuantos === 0 || cuantos === N) return false;
    const cambios = in_.filter((v, w) => v !== in_[(w + 1) % N]).length;
    return !(cambios === 2 && Math.abs(cuantos - N / 2) <= 1);
  };
  const curva = (f: (t: number) => V3, largo3: number) => {
    const n = Math.max(6, Math.min(72, Math.ceil(largo3 / 2)));
    const tan = (t: number) => {
      const [a, b] = [f(Math.max(0, t - 1e-3)), f(Math.min(1, t + 1e-3))];
      return [b[0] - a[0], b[1] - a[1], b[2] - a[2]] as V3;
    };
    const es = (t: number) => esArista(f(t), tan(t));
    const estados = Array.from({ length: n }, (_, q) => es((q + 0.5) / n));
    let ini: number | null = null;
    for (let q = 0; q <= n; q += 1) {
      const ahora = q < n && estados[q]!;
      const antes = q > 0 && estados[q - 1]!;
      if (ahora === antes) continue;
      let corte = q / n;
      if (q > 0 && q < n) {
        let [x, y] = [(q - 0.5) / n, (q + 0.5) / n];
        for (let e = 0; e < 12; e += 1) {
          const mm = (x + y) / 2;
          if (es(mm) === antes) x = mm;
          else y = mm;
        }
        corte = (x + y) / 2;
      }
      if (ahora) ini = corte;
      else if (ini !== null) {
        const pasos = 2 * Math.max(1, Math.ceil((corte - ini) * n));
        const [de, a] = [ini, corte];
        out.push(Array.from({ length: pasos + 1 }, (_, w) => f(de + ((a - de) * w) / pasos)));
        ini = null;
      }
    }
  };
  for (const c of candidatas(p, [])) {
    const clave = c.t === "seg" ? [c.a, c.b].map((q) => q.map(kr).join()).sort().join("|") : c.t === "circ" ? `${c.k}|${c.c.map(kr).join()}|${kr(c.z)}|${kr(c.r)}` : "";
    if (clave && claves.has(clave)) continue;
    claves.add(clave);
    if (c.t === "seg") {
      const d: V3 = [c.b[0] - c.a[0], c.b[1] - c.a[1], c.b[2] - c.a[2]];
      if (mide(d) > 1e-3) curva((t) => [c.a[0] + d[0] * t, c.a[1] + d[1] * t, c.a[2] + d[2] * t], mide(d));
    } else if (c.t === "circ") {
      if (c.r > 1e-3) curva((t) => punto(c.k, c.c[0] + c.r * Math.cos(2 * Math.PI * t), c.c[1] + c.r * Math.sin(2 * Math.PI * t), c.z), Math.max(100, 2 * Math.PI * c.r));
    } else {
      const N = c.pts.length - 1;
      curva((t) => {
        const q = Math.min(N - 1, Math.floor(t * N));
        const w = t * N - q;
        return [0, 1, 2].map((e) => c.pts[q]![e]! + (c.pts[q + 1]![e]! - c.pts[q]![e]!) * w) as unknown as V3;
      }, N);
    }
  }
  cacheAristas.set(p, out);
  return out;
}

/** Líneas vistas de la pieza desde cualquier cámara (isométrica, visor). Con `ocultas`, también las otras. */
export function lineas3D(m: Modelo, cam: Camara, ocultas = false): Tramo[] {
  const P = (p: V3): V2 => [dot(p, cam.r), dot(p, cam.up)];
  const tipoEn = (p: V2, d: V2, eps = 2e-3): Tipo | null => {
    const l = Math.hypot(d[0], d[1]);
    if (l < 1e-9) return null;
    const n: V2 = [(-d[1] / l) * eps, (d[0] / l) * eps];
    const A = rayo(m, cam, p[0] + n[0], p[1] + n[1]);
    const B = rayo(m, cam, p[0] - n[0], p[1] - n[1]);
    const q = cambia(A, B, cam, -2 * n[0], -2 * n[1]);
    return q < 0 ? null : q === 0 ? "vista" : "oculta";
  };
  const out: Tramo[] = [];
  /** Curva muestreada: los puntos impares están sobre la curva y deciden el tipo del trozo entre los pares. */
  const trazaCurva = (pts: V2[]) => {
    const lista: { pts: V2[]; tipo: Tipo }[] = [];
    let sigue = false;
    for (let q = 0; q + 2 < pts.length; q += 2) {
      const [a, b] = [pts[q]!, pts[q + 2]!];
      const tipo = tipoEn(pts[q + 1]!, [b[0] - a[0], b[1] - a[1]], 0.012);
      const u = lista[lista.length - 1];
      if (tipo && sigue && u?.tipo === tipo) u.pts.push(pts[q + 1]!, b);
      else if (tipo) lista.push({ pts: [a, pts[q + 1]!, b], tipo });
      sigue = tipo !== null;
    }
    for (const t of lista) if (ocultas || t.tipo === "vista") out.push({ tipo: t.tipo, geo: { k: "poli", pts: t.pts } });
  };
  const traza = (pts: V2[], muestras: number) => {
    let act: { pts: V2[]; tipo: Tipo } | null = null;
    const suelta = () => {
      if (act && (ocultas || act.tipo === "vista")) out.push({ tipo: act.tipo, geo: act.pts.length === 2 ? { k: "seg", a: act.pts[0]!, b: act.pts[1]! } : { k: "poli", pts: act.pts } });
      act = null;
    };
    for (let q = 0; q + 1 < pts.length; q += 1) {
      const [a, b] = [pts[q]!, pts[q + 1]!];
      const d: V2 = [b[0] - a[0], b[1] - a[1]];
      const en = (t: number): V2 => [a[0] + d[0] * t, a[1] + d[1] * t];
      const n = Math.max(1, Math.min(muestras, Math.ceil(Math.hypot(...d) / 1.5)));
      let previo = { t: 0, tipo: null as Tipo | null };
      for (let w = 0; w < n; w += 1) {
        const t = (w + 0.5) / n;
        const tipo = tipoEn(en(t), d);
        let desde = w === 0 ? 0 : w / n;
        if (w > 0 && tipo !== previo.tipo) {
          let [x, y] = [previo.t, t];
          for (let e = 0; e < 9; e += 1) {
            const mm = (x + y) / 2;
            if (tipoEn(en(mm), d) === previo.tipo) x = mm;
            else y = mm;
          }
          desde = (x + y) / 2;
          const u = act as { pts: V2[] } | null;
          if (u) u.pts[u.pts.length - 1] = en(desde);
        }
        const u = act as { pts: V2[]; tipo: Tipo } | null;
        const hasta = en((w + 1) / n);
        if (tipo && u && u.tipo === tipo) {
          if (w === 0) u.pts.push(hasta);
          else u.pts[u.pts.length - 1] = hasta;
        } else {
          suelta();
          if (tipo) act = { pts: [en(desde), hasta], tipo };
        }
        previo = { t, tipo };
      }
    }
    suelta();
  };
  for (const p of piezasDe(m)) {
    for (const a of aristas(p)) {
      // Una arista recta se dibuja de una vez.
      const [ini, fin] = [a[0]!, a[a.length - 1]!];
      const eje: V3 = [fin[0] - ini[0], fin[1] - ini[1], fin[2] - ini[2]];
      const recta = a.length > 2 && mide(eje) > 1e-3 && a.every((q) => mide(cruz([q[0] - ini[0], q[1] - ini[1], q[2] - ini[2]], eje)) / mide(eje) < 1e-3);
      if (recta || a.length < 3) traza([P(ini), P(fin)], 40);
      else trazaCurva(a.map(P));
    }
    for (const c of siluetas(p, cam)) {
      if (c.t === "seg") traza([P(c.a), P(c.b)], 40);
      else if (c.t === "poli") trazaCurva(c.pts.map(P));
      else trazaCurva(Array.from({ length: 73 }, (_, q) => P(punto(c.k, c.c[0] + c.r * Math.cos((q * Math.PI) / 36), c.c[1] + c.r * Math.sin((q * Math.PI) / 36), c.z))));
    }
  }
  return out;
}

/** Primera superficie que se ve en un punto del papel: de ella sale el tono de la cara. */
export const delante = (m: Modelo, cam: Camara, u: number, v: number): Cruce | undefined => rayo(m, cam, u, v)[0];

/** Aristas del fondo de un corte: vistas, con material detrás a los dos lados y sin tocar lo rayado (las que se olvidan). */
export function delFondo(m: Modelo, corte: Corte): (t: Tramo) => boolean {
  const cam = CAMARAS[corte.vista];
  return ({ tipo, geo }) => {
    if (tipo !== "vista") return false;
    const [a, b, p] = [enGeo(geo, 0.499), enGeo(geo, 0.501), enGeo(geo, 0.5)];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [1, -1].every((s) => {
      const c = rayo(m, cam, p[0] - (s * 0.02 * (b[1] - a[1])) / l, p[1] + (s * 0.02 * (b[0] - a[0])) / l, corte)[0];
      return c !== undefined && !c.corte;
    });
  };
}

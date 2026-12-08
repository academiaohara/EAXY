"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { BASE_NAME, counts, solid, Solid } from "../naturales-1eso/solidos";

export const PLATONIC = [
  { name: "Tetraedro", caras: 4, forma: "triángulos", v: 4, a: 6 },
  { name: "Cubo (hexaedro)", caras: 6, forma: "cuadrados", v: 8, a: 12 },
  { name: "Octaedro", caras: 8, forma: "triángulos", v: 6, a: 12 },
  { name: "Dodecaedro", caras: 12, forma: "pentágonos", v: 20, a: 30 },
  { name: "Icosaedro", caras: 20, forma: "triángulos", v: 12, a: 30 },
] as const;

/* ---------- Los cinco sólidos platónicos en perspectiva (cálculo propio, sin piezas nuevas compartidas) ---------- */

type V3 = readonly [number, number, number];
const PHI = (1 + Math.sqrt(5)) / 2;
const signs = [1, -1];

const RAW: V3[][] = [
  [
    [1, 1, 1],
    [1, -1, -1],
    [-1, 1, -1],
    [-1, -1, 1],
  ],
  signs.flatMap((a) => signs.flatMap((b) => signs.map((c) => [a, b, c] as V3))),
  [
    [1, 0, 0],
    [-1, 0, 0],
    [0, 1, 0],
    [0, -1, 0],
    [0, 0, 1],
    [0, 0, -1],
  ],
  [
    ...signs.flatMap((a) => signs.flatMap((b) => signs.map((c) => [a, b, c] as V3))),
    ...signs.flatMap((a) =>
      signs.flatMap((b) => [
        [0, a / PHI, b * PHI] as V3,
        [a / PHI, b * PHI, 0] as V3,
        [a * PHI, 0, b / PHI] as V3,
      ]),
    ),
  ],
  signs.flatMap((a) => signs.flatMap((b) => [[0, a, b * PHI] as V3, [a, b * PHI, 0] as V3, [a * PHI, 0, b] as V3])),
];

const sub3 = (p: V3, q: V3): V3 => [p[0] - q[0], p[1] - q[1], p[2] - q[2]];
const cross3 = (u: V3, v: V3): V3 => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
const dot3 = (u: V3, v: V3) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];

/** Giro fijo para verlos «desde algo arriba y a un lado». */
const AY = 0.52;
const AX = 0.38;
const turn = (p: V3): V3 => {
  const x1 = p[0] * Math.cos(AY) + p[2] * Math.sin(AY);
  const z1 = -p[0] * Math.sin(AY) + p[2] * Math.cos(AY);
  return [x1, p[1] * Math.cos(AX) - z1 * Math.sin(AX), p[1] * Math.sin(AX) + z1 * Math.cos(AX)];
};

/** Caras de un poliedro convexo centrado en el origen: planos de apoyo que dejan todos los vértices a un lado. */
function buildSolid(raw: V3[]) {
  const scale = Math.hypot(...raw[0]!);
  const pts = raw.map((p) => turn([p[0] / scale, p[1] / scale, p[2] / scale]));
  const faces: number[][] = [];
  const seen = new Set<string>();
  for (let i = 0; i < pts.length; i += 1)
    for (let j = i + 1; j < pts.length; j += 1)
      for (let k = j + 1; k < pts.length; k += 1) {
        const nrm = cross3(sub3(pts[j]!, pts[i]!), sub3(pts[k]!, pts[i]!));
        if (Math.hypot(...nrm) < 1e-9) continue;
        const d = dot3(nrm, pts[i]!);
        const side = pts.map((p) => dot3(nrm, p) - d);
        if (!(side.every((v) => v <= 1e-7) || side.every((v) => v >= -1e-7))) continue;
        const on = side.flatMap((v, idx) => (Math.abs(v) <= 1e-7 ? [idx] : []));
        const key = on.join(",");
        if (seen.has(key)) continue;
        seen.add(key);
        const c: V3 = [0, 1, 2].map((ax) => on.reduce((acc, idx) => acc + pts[idx]![ax]!, 0) / on.length) as unknown as V3;
        const u = sub3(pts[on[0]!]!, c);
        const w = cross3(c, u);
        on.sort((a, b) => {
          const pa = sub3(pts[a]!, c);
          const pb = sub3(pts[b]!, c);
          return Math.atan2(dot3(pa, w), dot3(pa, u)) - Math.atan2(dot3(pb, w), dot3(pb, u));
        });
        faces.push(on);
      }
  // Una cara se ve si su normal hacia fuera (la de su centro) apunta al lector (z > 0).
  const visible = faces.map((f) => f.reduce((acc, idx) => acc + pts[idx]![2], 0) > 1e-6);
  const edges = new Map<string, { a: number; b: number; shown: boolean }>();
  faces.forEach((f, fi) =>
    f.forEach((a, n) => {
      const b = f[(n + 1) % f.length]!;
      const key = a < b ? `${a}-${b}` : `${b}-${a}`;
      const prev = edges.get(key);
      edges.set(key, { a, b, shown: (prev?.shown ?? false) || visible[fi]! });
    }),
  );
  return { pts, faces: faces.filter((_, fi) => visible[fi]), edges: [...edges.values()] };
}

const SOLIDS = RAW.map(buildSolid);
const r2 = (v: number) => Math.round(v * 100) / 100;

function Platonic({ idx, cx, cy, R, color }: { idx: number; cx: number; cy: number; R: number; color: string }) {
  const { pts, faces, edges } = SOLIDS[idx]!;
  const sx = (p: V3) => r2(cx + R * p[0]);
  const sy = (p: V3) => r2(cy - R * p[1]);
  return (
    <g>
      {faces.map((f, i) => (
        <path key={i} d={`M${f.map((k) => `${sx(pts[k]!)},${sy(pts[k]!)}`).join(" L")} Z`} fill={`${color}${i % 2 ? "26" : "14"}`} />
      ))}
      {edges.map((e, i) => (
        <line
          key={i}
          x1={sx(pts[e.a]!)}
          y1={sy(pts[e.a]!)}
          x2={sx(pts[e.b]!)}
          y2={sy(pts[e.b]!)}
          stroke={color}
          strokeWidth={e.shown ? 2 : 1}
          strokeDasharray={e.shown ? undefined : "4 3"}
          strokeOpacity={e.shown ? 1 : 0.5}
        />
      ))}
    </g>
  );
}

/** Posición de cada sólido; el color lo da la forma de las caras (triángulos, cuadrados, pentágonos). */
const PLATONIC_LAYOUT = [
  { x: 90, y: 70, color: C.curve, short: "tetraedro" },
  { x: 240, y: 70, color: C.secant, short: "cubo" },
  { x: 390, y: 70, color: C.curve, short: "octaedro" },
  { x: 165, y: 206, color: C.point, short: "dodecaedro" },
  { x: 315, y: 206, color: C.curve, short: "icosaedro" },
];

/* ---------- Hoja 1: cara, arista y vértice sobre un cubo ---------- */

const PARTS = solid("prisma", 4, 240, 226, 105, 140).vertices;
// baseVertex: 0 y 3 son los vértices de delante de la base (izquierda y derecha); 4 a 7 son los de arriba.
const FRONT_FACE = [PARTS[0]!, PARTS[3]!, PARTS[7]!, PARTS[4]!];
const EDGE_A = PARTS[3]!;
const EDGE_B = PARTS[7]!;
const VERTEX = PARTS[5]!;

function PartsFigure() {
  return (
    <g>
      <path d={`M${FRONT_FACE.map((p) => `${p.x},${p.y}`).join(" L")} Z`} fill={`${C.secant}30`} />
      <Solid kind="prisma" n={4} cx={240} cy={226} r={105} h={140} color={C.curve} />
      <line x1={EDGE_A.x} y1={EDGE_A.y} x2={EDGE_B.x} y2={EDGE_B.y} stroke={C.point} strokeWidth={4} strokeLinecap="round" />
      <circle cx={VERTEX.x} cy={VERTEX.y} r={6} fill={C.tangent} />
      {/* Rótulos fuera de las aristas: la cara en su centro, la arista a su derecha y el vértice a su izquierda. */}
      <text x={240} y={(FRONT_FACE[0]!.y + FRONT_FACE[3]!.y) / 2 + 5} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.secant}>
        cara
      </text>
      <text x={EDGE_A.x + 12} y={(EDGE_A.y + EDGE_B.y) / 2 + 5} fontSize={15} fontWeight={600} fill={C.point}>
        arista
      </text>
      <text x={VERTEX.x - 12} y={VERTEX.y + 5} textAnchor="end" fontSize={15} fontWeight={600} fill={C.tangent}>
        vértice
      </text>
    </g>
  );
}

/* ---------- Hoja 3: fórmula de Euler ---------- */

/** Cuerpo de la hoja de Euler en cada paso: cubo, prisma pentagonal y pirámide cuadrangular. */
const EULER_STEPS = [
  { kind: "prisma", n: 4, name: "cubo", color: C.curve },
  { kind: "prisma", n: 5, name: "prisma pentagonal", color: C.secant },
  { kind: "piramide", n: 4, name: "pirámide cuadrangular", color: C.point },
] as const;

/** Poliedro con sus vértices marcados y el recuento debajo. */
function EulerFigure({ beat }: { beat: number }) {
  const step = EULER_STEPS[Math.min(beat, 2)]!;
  const h = step.kind === "prisma" ? 140 : 170;
  const { vertices } = solid(step.kind, step.n, 240, 222, 112, h);
  const c = counts(step.kind, step.n);
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={`${step.name} con sus vértices marcados: ${c.caras} caras, ${c.vertices} vértices y ${c.aristas} aristas`}>
      <Solid kind={step.kind} n={step.n} cx={240} cy={222} r={112} h={h} color={step.color} />
      {vertices.map((v, i) => (
        <circle key={i} cx={v.x} cy={v.y} r={4.5} fill={C.ink} fillOpacity={v.back ? 0.45 : 1} />
      ))}
      <text x={240} y={286} textAnchor="middle" fontSize={15} fontWeight={600} fill={step.color}>
        {step.name}
      </text>
      <text x={240} y={308} textAnchor="middle" fontSize={14} fill={C.ink}>
        C = {c.caras} · V = {c.vertices} · A = {c.aristas}
      </text>
    </svg>
  );
}

export type PolyKind = "prisma" | "piramide";

type State = { kind: PolyKind; n: number; checked: boolean };
const INITIAL: State = { kind: "prisma", n: 4, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const kind: PolyKind = s.kind === "piramide" ? "piramide" : "prisma";
  return {
    kind,
    n: Math.round(num(s.n, INITIAL.n, 3, 8)),
    checked: s.checked === true,
  };
};

/** Reto 2.º ESO: construir un poliedro con 7 caras y 12 aristas (pirámide hexagonal). */
export function checkPolyhedron(kind: PolyKind, n: number) {
  const c = counts(kind, n);
  const label = `${kind === "prisma" ? "El prisma" : "La pirámide"} ${BASE_NAME[n]}`;
  if (c.caras === 7 && c.aristas === 12) {
    return {
      ok: true,
      message: "Conseguido: pirámide hexagonal. Tiene 7 caras (1 base + 6 triángulos), 12 aristas (6 en la base + 6 laterales) y V = 12 + 2 − 7 = 7 vértices.",
    };
  }
  const formula =
    kind === "prisma"
      ? `${n} + 2 = ${c.caras} caras y 3 · ${n} = ${c.aristas} aristas`
      : `${n} + 1 = ${c.caras} caras y 2 · ${n} = ${c.aristas} aristas`;
  const missing =
    c.caras === 7
      ? "Las caras ya son 7, pero sobran aristas: tienen que ser 12."
      : c.caras < 7
        ? "Faltan caras: tienen que ser 7."
        : "Sobran caras: tienen que ser 7.";
  return { ok: false, message: `${label} tiene ${formula}. ${missing}` };
}

export default function E49Poliedros() {
  const [state, setState] = useNotebookState("n2e-49", INITIAL, validate);
  const result = state.checked ? checkPolyhedron(state.kind, state.n) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Poliedros, prismas y pirámides",
      beats: 3,
      tutor: {
        say: ["Un poliedro está limitado únicamente por polígonos (caras). Sus prismas tienen dos bases y las pirámides una sola base y una cúspide."],
        doubts: [
          {
            id: "ortoedro",
            label: "¿Qué es un ortoedro?",
            message: "Un prisma recto cuyas seis caras son rectángulos, como una caja.",
          },
        ],
      },
    },
    {
      title: "Los cinco poliedros regulares",
      beats: 3,
      tutor: {
        say: ["Solo existen cinco poliedros regulares: todas sus caras son polígonos regulares idénticos y en cada vértice concurre el mismo número de caras."],
        doubts: [
          {
            id: "cinco",
            label: "¿Por qué no hay más de cinco?",
            message: "Porque la suma de los ángulos de las caras que se juntan en un vértice debe ser menor de 360° para poder cerrarse.",
          },
        ],
      },
    },
    {
      title: "Fórmula de Euler",
      beats: 3,
      tutor: {
        say: ["En todo poliedro convexo se cumple C + V = A + 2."],
        doubts: [
          {
            id: "euler-prismas",
            label: "¿Cómo contar en un prisma o una pirámide?",
            message: "Un prisma de base n tiene n + 2 caras, 2n vértices y 3n aristas; una pirámide de base n tiene n + 1 caras, n + 1 vértices y 2n aristas.",
          },
        ],
      },
    },
    {
      title: "7 caras y 12 aristas",
      done: solved,
      tutor: {
        say: ["Elige el tipo de poliedro y los lados de su base hasta conseguir exactamente 7 caras y 12 aristas."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Escribe las caras con la fórmula de cada cuerpo: el prisma tiene n + 2 y la pirámide n + 1. ¿Qué base da 7 caras en cada caso? Después cuenta sus aristas.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-49"
      title="Poliedros"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · caras, aristas y vértices">Poliedros, prismas y pirámides</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un <strong>poliedro</strong> es un cuerpo limitado por polígonos (<strong>caras</strong>). Se cortan en <strong>aristas</strong> y esquinas llamadas{" "}
                      <strong>vértices</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Prisma:</strong> dos bases iguales y paralelas, y paralelogramos laterales. Si todas las caras son rectángulos es un <strong>ortoedro</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>Pirámide:</strong> una base poligonal y caras triangulares con un <strong>vértice común</strong> (cúspide).
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Prisma pentagonal y pirámide cuadrangular">
                    {beat >= 1 && (
                      <g>
                        <Solid kind="prisma" n={5} cx={145} cy={236} r={92} h={138} color={C.curve} />
                        <text x={145} y={292} textAnchor="middle" fontSize={14} fill={C.curve}>
                          prisma pentagonal
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <Solid kind="piramide" n={4} cx={345} cy={236} r={92} h={158} color={C.secant} />
                        <text x={345} y={292} textAnchor="middle" fontSize={14} fill={C.secant}>
                          pirámide cuadrangular
                        </text>
                      </g>
                    )}
                    {beat === 0 && <PartsFigure />}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · sólidos platónicos">Los cinco poliedros regulares</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un poliedro es <strong>regular</strong> si todas sus caras son polígonos regulares idénticos y en cada vértice concurre el mismo número de caras. El cubo es uno: seis cuadrados, tres en cada vértice.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Solo existen cinco: tetraedro, cubo, octaedro, dodecaedro e icosaedro.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Tres tienen caras triangulares (4, 8 y 20 caras); el cubo tiene 6 cuadrados y el dodecaedro, 12 pentágonos.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Los cinco poliedros regulares: tetraedro, cubo, octaedro, dodecaedro e icosaedro">
                    {PLATONIC_LAYOUT.map((l, i) =>
                      beat === 0 && i !== 1 ? null : (
                        <g key={l.short}>
                          <Platonic idx={i} cx={l.x} cy={l.y} R={48} color={l.color} />
                          <text x={l.x} y={l.y + 68} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                            {l.short}
                          </text>
                          {beat >= 2 && (
                            <text x={l.x} y={l.y + 85} textAnchor="middle" fontSize={13} fill={l.color}>
                              {PLATONIC[i]!.caras} {PLATONIC[i]!.forma}
                            </text>
                          )}
                        </g>
                      ),
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar · relación entre C, V y A">Fórmula de Euler</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>En todo poliedro convexo, caras más vértices es igual a aristas más dos:</p>
                  <Formula tex="C + V = A + 2" />
                  <Reveal at={0} beat={beat}>
                    <p>Cubo: 6 caras, 8 vértices y 12 aristas.</p>
                    <Formula tex="6 + 8 = 12 + 2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Prisma de base n:</strong> C = n + 2, V = 2n, A = 3n. Con base pentagonal:
                    </p>
                    <Formula tex="7 + 10 = 15 + 2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>Pirámide de base n:</strong> C = n + 1, V = n + 1, A = 2n. Con base cuadrada:
                    </p>
                    <Formula tex="5 + 5 = 8 + 2" />
                  </Reveal>
                </div>
                <div>
                  <EulerFigure beat={beat} />
                </div>
              </div>
            </>
          );
        }

        const kind = state.kind;
        const n = state.n;
        const col = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">7 caras y 12 aristas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Construye un poliedro que tenga exactamente <strong>7 caras</strong> y <strong>12 aristas</strong>. Elige primero entre prisma o pirámide y ajusta los lados de su base.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button
                    type="button"
                    aria-pressed={kind === "prisma"}
                    onClick={() => setState((s) => ({ ...s, kind: "prisma", checked: false }))}
                  >
                    Prisma
                  </button>
                  <button
                    type="button"
                    aria-pressed={kind === "piramide"}
                    onClick={() => setState((s) => ({ ...s, kind: "piramide", checked: false }))}
                  >
                    Pirámide
                  </button>
                </div>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button
                    type="button"
                    disabled={n <= 3}
                    onClick={() => setState((s) => ({ ...s, n: s.n - 1, checked: false }))}
                  >
                    Un lado menos en la base
                  </button>
                  <button
                    type="button"
                    disabled={n >= 8}
                    onClick={() => setState((s) => ({ ...s, n: s.n + 1, checked: false }))}
                  >
                    Un lado más en la base
                  </button>
                </div>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: construir un poliedro de 7 caras y 12 aristas">
                  <g pointerEvents="none">
                    <Solid kind={kind} n={n} cx={240} cy={244} r={126} h={kind === "prisma" ? 156 : 196} color={col} />
                    <text x={240} y={308} textAnchor="middle" fontSize={15} fill={C.ink}>
                      {kind === "prisma" ? "prisma" : "pirámide"} {BASE_NAME[n]} ({n} lados en la base)
                    </text>
                  </g>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

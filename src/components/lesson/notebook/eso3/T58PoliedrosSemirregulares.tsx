"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { regular } from "../naturales-1eso/geo";

const BALON_TRUNCADO_SRC = "/lesson/notebook/cuerpos-areas-3eso/balon-truncado.png";

function BalonTruncadoFallback({ x, y, r = 28 }: { x: number; y: number; r?: number }) {
  const pent = regular(5, x, y, r * 0.44);
  const outer = regular(10, x, y, r);
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={r} fill="#ffffff" stroke={C.ink} strokeWidth={1.8} />
      <path d={`M${pent.map((p) => p.join(",")).join(" L")} Z`} fill={C.ink} fillOpacity={0.82} />
      {pent.map((pt, i) => {
        const edge = outer[(i * 2) % 10]!;
        return <line key={i} x1={pt[0]} y1={pt[1]} x2={edge[0]} y2={edge[1]} stroke={C.ink} strokeWidth={1.3} />;
      })}
    </g>
  );
}

type Vec3 = [number, number, number];
const r2 = (v: number) => Math.round(v * 100) / 100;

function rotatePt([x, y, z]: Vec3): Vec3 {
  const ay = 0.54;
  const ax = 0.36;
  const x1 = x * Math.cos(ay) + z * Math.sin(ay);
  const z1 = -x * Math.sin(ay) + z * Math.cos(ay);
  const y2 = y * Math.cos(ax) - z1 * Math.sin(ax);
  const z2 = y * Math.sin(ax) + z1 * Math.cos(ax);
  return [x1, y2, z2];
}

function projectPoly(pts: Vec3[], cx: number, cy: number, scale: number) {
  const rot = pts.map(rotatePt);
  const avgZ = rot.reduce((acc, p) => acc + p[2], 0) / rot.length;
  const p0 = rot[0]!;
  const p1 = rot[1]!;
  const p2 = rot[2]!;
  const ux = p1[0] - p0[0];
  const uy = p1[1] - p0[1];
  const vx = p2[0] - p0[0];
  const vy = p2[1] - p0[1];
  const crossZ = ux * vy - uy * vx;
  const d = `M${rot.map((p) => `${r2(cx + p[0] * scale)},${r2(cy - p[1] * scale)}`).join(" L")} Z`;
  return { d, avgZ, front: crossZ > 0 || avgZ > 0 };
}

function cubeFaces(t: number, cx: number, cy: number, scale: number) {
  const faces: { pts: Vec3[]; kind: "orig" | "cut" }[] = [];
  const k = 1 - 2 * t;
  const axes: [0 | 1 | 2, 0 | 1 | 2, 0 | 1 | 2][] = [
    [0, 1, 2],
    [1, 2, 0],
    [2, 0, 1],
  ];
  for (const [ax, u, v] of axes) {
    for (const sign of [-1, 1]) {
      const ring: [number, number][] =
        t === 0
          ? [
              [1, 1],
              [-1, 1],
              [-1, -1],
              [1, -1],
            ]
          : t >= 0.499
            ? [
                [1, 0],
                [0, 1],
                [-1, 0],
                [0, -1],
              ]
            : [
                [1, k],
                [k, 1],
                [-k, 1],
                [-1, k],
                [-1, -k],
                [-k, -1],
                [k, -1],
                [1, -k],
              ];
      const pts: Vec3[] = ring.map(([pu, pv]) => {
        const vec: Vec3 = [0, 0, 0];
        vec[ax] = sign;
        vec[u] = pu;
        vec[v] = pv;
        return vec;
      });
      faces.push({ pts, kind: "orig" });
    }
  }
  if (t > 0) {
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
          faces.push({
            pts: [
              [sx * k, sy, sz],
              [sx, sy * k, sz],
              [sx, sy, sz * k],
            ],
            kind: "cut",
          });
        }
      }
    }
  }
  return faces
    .map((f) => ({ ...projectPoly(f.pts, cx, cy, scale), kind: f.kind }))
    .sort((a, b) => a.avgZ - b.avgZ);
}

const TETRA_V: Vec3[] = [
  [1, 1, 1],
  [1, -1, -1],
  [-1, 1, -1],
  [-1, -1, 1],
];
const lerp3 = (a: Vec3, b: Vec3, t: number): Vec3 => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

function tetraFaces(t: number, cx: number, cy: number, scale: number) {
  const faces: { pts: Vec3[]; kind: "orig" | "cut" }[] = [];
  for (let i = 0; i < 4; i += 1) {
    const idx = [0, 1, 2, 3].filter((j) => j !== i);
    const [a, b, c] = [TETRA_V[idx[0]!]!, TETRA_V[idx[1]!]!, TETRA_V[idx[2]!]!];
    const pts: Vec3[] =
      t === 0
        ? [a, b, c]
        : t >= 0.499
          ? [lerp3(a, b, 0.5), lerp3(b, c, 0.5), lerp3(c, a, 0.5)]
          : [
              lerp3(a, b, t),
              lerp3(b, a, t),
              lerp3(b, c, t),
              lerp3(c, b, t),
              lerp3(c, a, t),
              lerp3(a, c, t),
            ];
    faces.push({ pts, kind: "orig" });
  }
  if (t > 0) {
    for (let i = 0; i < 4; i += 1) {
      const v = TETRA_V[i]!;
      const others = [0, 1, 2, 3].filter((j) => j !== i).map((j) => TETRA_V[j]!);
      faces.push({
        pts: others.map((o) => lerp3(v, o, t)),
        kind: "cut",
      });
    }
  }
  return faces
    .map((f) => ({ ...projectPoly(f.pts, cx, cy, scale), kind: f.kind }))
    .sort((a, b) => a.avgZ - b.avgZ);
}

const CUT_LABELS = ["0", "1/6", "1/3", "1/2"] as const;

type State = { cubeSixth: number; tetraSixth: number; checked: boolean };
const INITIAL: State = { cubeSixth: 0, tetraSixth: 0, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    cubeSixth: Math.round(num(s.cubeSixth, INITIAL.cubeSixth, 0, 3)),
    tetraSixth: Math.round(num(s.tetraSixth, INITIAL.tetraSixth, 0, 3)),
    checked: s.checked === true,
  };
};

/**
 * Reto 3.º ESO: truncar el cubo por los puntos medios (t = 1/2 -> cuboctaedro)
 * y truncar el tetraedro a un tercio de cada arista (t = 1/3 -> 4 hexágonos regulares + 4 triángulos).
 */
export function checkTruncatedSolids(cubeSixth: number, tetraSixth: number) {
  if (cubeSixth !== 3) {
    const msg =
      cubeSixth === 0
        ? "El cubo está sin truncar (t = 0). Lleva su corte al punto medio (t = 1/2) para obtener el cuboctaedro."
        : `Con corte ${CUT_LABELS[cubeSixth]} en el cubo salen 6 octógonos y 8 triángulos (v = 24), pero el cuboctaedro exige cortar por los puntos medios (t = 1/2) para dejar 6 cuadrados y 8 triángulos.`;
    return { ok: false, message: msg };
  }
  if (tetraSixth !== 2) {
    const msg =
      tetraSixth === 0
        ? "El cubo ya forma un cuboctaedro, pero el tetraedro está sin truncar (t = 0). Córtalo a 1/3 de cada arista."
        : tetraSixth === 3
          ? "Con corte 1/2 (puntos medios), el tetraedro se convierte en un octaedro regular (8 triángulos). Para obtener el tetraedro truncado de 4 hexágonos regulares y 4 triángulos debes cortar a 1/3."
          : "Con corte 1/6 los hexágonos del tetraedro truncado no son regulares (sus lados alternan 1/6 y 2/3). Para que todas las aristas sean iguales corta a 1/3.";
    return { ok: false, message: msg };
  }
  return {
    ok: true,
    message:
      "Conseguido: el cubo truncado en t = 1/2 es el cuboctaedro (c = 14, v = 12, a = 24) y el tetraedro truncado en t = 1/3 tiene 4 hexágonos regulares y 4 triángulos (c = 8, v = 12, a = 18).",
  };
}

const STEP = 48;
const LEFT_X0 = 54;
const RIGHT_X0 = 282;
const TRACK_Y = 266;

export default function T58PoliedrosSemirregulares() {
  const [state, setState] = useNotebookState("n3e-58", INITIAL, validate);
  const result = state.checked ? checkTruncatedSolids(state.cubeSixth, state.tetraSixth) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Poliedros semirregulares",
      beats: 3,
      tutor: {
        say: ["Combinan dos o más tipos de polígonos regulares, pero siempre en el mismo orden en cada vértice."],
        doubts: [
          {
            id: "diferencia",
            label: "¿En qué se distinguen de los regulares?",
            message: "En los regulares todas las caras son del mismo polígono; en los semirregulares hay dos o más tipos de polígonos regulares con aristas iguales.",
          },
        ],
      },
    },
    {
      title: "Truncar un poliedro regular",
      beats: 3,
      tutor: {
        say: ["Al cortar los vértices de un cubo aparecen caras nuevas en cada esquina y cambian las caras originales."],
        doubts: [
          {
            id: "aristas",
            label: "¿Cómo sale a = 36 en el cubo truncado?",
            message: "Tiene 6 octógonos y 8 triángulos: (6 · 8 + 8 · 3) / 2 = 36 aristas, y Euler da 14 + 24 = 36 + 2.",
          },
        ],
      },
    },
    {
      title: "Más truncamientos y dualidad",
      beats: 3,
      tutor: {
        say: ["Dos poliedros duales truncados por los puntos medios generan exactamente el mismo sólido arquimediano."],
        doubts: [
          {
            id: "tercio",
            label: "¿Por qué el tetraedro truncado corta a 1/3?",
            message: "Al quitar 1/3 de cada extremo de la arista queda 1/3 en el centro y el corte mide también 1/3: así los hexágonos son regulares.",
          },
        ],
      },
    },
    {
      title: "Reto: construye dos truncamientos",
      done: solved,
      tutor: {
        say: ["Desliza el corte del cubo hasta t = 1/2 (cuboctaedro) y el del tetraedro hasta t = 1/3."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "En t = 1/2 desaparecen las aristas viejas del cubo y quedan 6 cuadrados y 8 triángulos. En t = 1/3 el tetraedro conserva parte de cada arista y forma hexágonos regulares.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-58"
      title="Poliedros semirregulares y truncamientos"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const pent = regular(5, 344, 96, 36);
          const hex = regular(6, 344, 218, 36);
          return (
            <>
              <PageHeading eyebrow="Explicar · sólidos arquimedianos">Poliedros semirregulares</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un poliedro es <strong>semirregular</strong> si sus caras son polígonos regulares de{" "}
                    <strong>dos o más tipos</strong> y en <strong>todos los vértices</strong> concurren los mismos polígonos.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Todas sus aristas miden lo mismo. Ejemplos: el <strong>prisma pentagonal</strong> de caras cuadradas y el{" "}
                      <strong>antiprisma hexagonal</strong> (1 hexágono y 3 triángulos en cada vértice).
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Arquímedes clasificó trece de estos cuerpos (sólidos arquimedianos), como el balón clásico de 12 pentágonos y 20 hexágonos.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Balón de fútbol truncado y configuración de caras en un vértice">
                    <Sketch
                      src={BALON_TRUNCADO_SRC}
                      x={108}
                      y={144}
                      w={118}
                      h={118}
                      fallback={<BalonTruncadoFallback x={108} y={144} r={48} />}
                    />
                    <text x={108} y={230} textAnchor="middle" fontSize={13} fill={C.ink}>
                      icosaedro truncado
                    </text>
                    <text x={108} y={250} textAnchor="middle" fontSize={12} fill={C.muted}>
                      12 pentágonos + 20 hexágonos
                    </text>

                    <g>
                      <path d={`M${pent.map((p) => p.join(",")).join(" L")} Z`} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2} />
                      <text x={344} y={100} textAnchor="middle" fontSize={12} fill={C.curve}>
                        pentágono
                      </text>
                      <text x={344} y={150} textAnchor="middle" fontSize={12} fill={C.muted}>
                        + cuadrados en el prisma
                      </text>
                    </g>

                    {beat >= 1 && (
                      <g>
                        <path d={`M${hex.map((p) => p.join(",")).join(" L")} Z`} fill={`${C.secant}24`} stroke={C.secant} strokeWidth={2} />
                        <text x={344} y={222} textAnchor="middle" fontSize={12} fill={C.secant}>
                          hexágono
                        </text>
                        <text x={344} y={272} textAnchor="middle" fontSize={12} fill={C.muted}>
                          + 3 triángulos en el antiprisma
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const tDemo = beat === 0 ? 0 : beat === 1 ? 0.5 : 1 / 3;
          const demoFaces = cubeFaces(tDemo, 240, 148, 72);
          return (
            <>
              <PageHeading eyebrow="Explicar · cortar los vértices">Truncar un poliedro regular</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    <strong>Truncar</strong> consiste en cortar cada vértice con un plano. Cada vértice cortado genera una cara nueva.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Si cortamos un cubo por los <strong>puntos medios</strong> de las aristas sale el{" "}
                      <strong>cuboctaedro</strong>:
                    </p>
                    <Formula tex="6\text{ cuadrados} + 8\text{ triángulos} \;\Rightarrow\; c=14,\; v=12,\; a=24" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Si dejamos parte de cada arista (p. ej. a 1/3), los cuadrados pasan a <strong>octógonos</strong>: el{" "}
                      <strong>cubo truncado</strong> (c = 14, v = 24, a = 36).
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cubo, cuboctaedro y cubo truncado">
                    {demoFaces.map((f, i) => (
                      <path
                        key={i}
                        d={f.d}
                        fill={f.kind === "cut" ? `${C.secant}36` : `${C.curve}22`}
                        fillOpacity={f.front ? 0.9 : 0.35}
                        stroke={f.kind === "cut" ? C.secant : C.curve}
                        strokeWidth={f.front ? 2 : 1.1}
                        strokeOpacity={f.front ? 1 : 0.4}
                      />
                    ))}
                    <text x={240} y={268} textAnchor="middle" fontSize={15} fontWeight={600} fill={beat === 1 ? C.tangent : C.curve}>
                      {beat === 0 ? "Cubo (t = 0): c = 6, v = 8, a = 12" : beat === 1 ? "Cuboctaedro (t = 1/2): 6 cuadrados + 8 triángulos" : "Cubo truncado (t = 1/3): 6 octógonos + 8 triángulos"}
                    </text>
                    <text x={240} y={292} textAnchor="middle" fontSize={13} fill={C.muted}>
                      {beat === 0 ? "8 vértices listos para cortar" : beat === 1 ? "14 + 12 = 24 + 2  ✓" : "14 + 24 = 36 + 2  ✓"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const tTetra = beat === 0 ? 0 : beat === 1 ? 0.5 : 1 / 3;
          const tFaces = tetraFaces(tTetra, 240, 152, 68);
          return (
            <>
              <PageHeading eyebrow="Explicar · puntos medios y tercios">Más truncamientos y dualidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al truncar por los <strong>puntos medios</strong>, un sólido y su dual originan exactamente el mismo cuerpo:
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\text{Tetraedro} \xrightarrow{1/2} \text{Octaedro} \qquad \text{Cubo / Oct.} \xrightarrow{1/2} \text{Cuboctaedro}" />
                    <Formula tex="\text{Dodecaedro / Icosaedro} \xrightarrow{1/2} \text{Icosidodecaedro}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Si el tetraedro se corta a <strong>1/3</strong> de las aristas aparece el{" "}
                      <strong>tetraedro truncado</strong>: 4 hexágonos regulares y 4 triángulos (c = 8, v = 12, a = 18).
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Truncamiento del tetraedro en t = 0, 1/2 y 1/3">
                    {tFaces.map((f, i) => (
                      <path
                        key={i}
                        d={f.d}
                        fill={f.kind === "cut" ? `${C.point}34` : `${C.curve}22`}
                        fillOpacity={f.front ? 0.9 : 0.35}
                        stroke={f.kind === "cut" ? C.point : C.curve}
                        strokeWidth={f.front ? 2 : 1.1}
                        strokeOpacity={f.front ? 1 : 0.4}
                      />
                    ))}
                    <text x={240} y={272} textAnchor="middle" fontSize={15} fontWeight={600} fill={beat === 2 ? C.tangent : C.curve}>
                      {beat === 0 ? "Tetraedro regular (4 triángulos)" : beat === 1 ? "Corte 1/2 → Octaedro (8 triángulos)" : "Corte 1/3 → 4 hexágonos + 4 triángulos"}
                    </text>
                    {beat >= 2 && (
                      <text x={240} y={294} textAnchor="middle" fontSize={13} fill={C.muted}>
                        c = 8, v = 12, a = 18 → 8 + 12 = 18 + 2  ✓
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const { cubeSixth, tetraSixth } = state;
        const cFaces = cubeFaces(cubeSixth / 6, 126, 134, 52);
        const tFaces = tetraFaces(tetraSixth / 6, 354, 134, 56);
        const col = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Construye dos truncamientos</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Ajusta los cortes sobre el <strong>cubo</strong> (izquierda) y sobre el <strong>tetraedro</strong> (derecha) hasta construir:
                </p>
                <p>
                  • Un <strong>cuboctaedro</strong> (c = 14, v = 12, a = 24).
                  <br />• Un <strong>tetraedro truncado regular</strong> (4 hexágonos regulares y 4 triángulos).
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: ajustar el truncamiento del cubo y del tetraedro">
                  <g pointerEvents="none">
                    <text x={126} y={28} textAnchor="middle" fontSize={14} fontWeight={600} fill={col}>
                      cubo (t = {CUT_LABELS[cubeSixth]})
                    </text>
                    {cFaces.map((f, i) => (
                      <path
                        key={i}
                        d={f.d}
                        fill={f.kind === "cut" ? `${C.secant}36` : `${col}22`}
                        fillOpacity={f.front ? 0.9 : 0.35}
                        stroke={f.kind === "cut" ? C.secant : col}
                        strokeWidth={f.front ? 1.9 : 1}
                        strokeOpacity={f.front ? 1 : 0.35}
                      />
                    ))}

                    <text x={354} y={28} textAnchor="middle" fontSize={14} fontWeight={600} fill={col}>
                      tetraedro (t = {CUT_LABELS[tetraSixth]})
                    </text>
                    {tFaces.map((f, i) => (
                      <path
                        key={i}
                        d={f.d}
                        fill={f.kind === "cut" ? `${C.point}36` : `${col}22`}
                        fillOpacity={f.front ? 0.9 : 0.35}
                        stroke={f.kind === "cut" ? C.point : col}
                        strokeWidth={f.front ? 1.9 : 1}
                        strokeOpacity={f.front ? 1 : 0.35}
                      />
                    ))}

                    <line x1={LEFT_X0} y1={TRACK_Y} x2={LEFT_X0 + 3 * STEP} y2={TRACK_Y} stroke={C.muted} strokeWidth={2} />
                    <line x1={RIGHT_X0} y1={TRACK_Y} x2={RIGHT_X0 + 3 * STEP} y2={TRACK_Y} stroke={C.muted} strokeWidth={2} />
                    {CUT_LABELS.map((lbl, k) => {
                      const lx = LEFT_X0 + k * STEP;
                      const rx = RIGHT_X0 + k * STEP;
                      return (
                        <g key={lbl}>
                          <line x1={lx} y1={TRACK_Y - 5} x2={lx} y2={TRACK_Y + 5} stroke={C.muted} strokeWidth={1.4} />
                          <text x={lx} y={TRACK_Y + 22} textAnchor="middle" fontSize={12} fill={C.muted}>
                            {lbl}
                          </text>
                          <line x1={rx} y1={TRACK_Y - 5} x2={rx} y2={TRACK_Y + 5} stroke={C.muted} strokeWidth={1.4} />
                          <text x={rx} y={TRACK_Y + 22} textAnchor="middle" fontSize={12} fill={C.muted}>
                            {lbl}
                          </text>
                        </g>
                      );
                    })}
                  </g>

                  <DraggablePoint
                    x={LEFT_X0 + cubeSixth * STEP}
                    y={TRACK_Y}
                    label="Corte en el cubo"
                    color={solved ? C.tangent : C.secant}
                    step={STEP}
                    onMove={(mx) => {
                      const next = Math.max(0, Math.min(3, Math.round((mx - LEFT_X0) / STEP)));
                      setState((s) => ({ ...s, cubeSixth: next, checked: false }));
                    }}
                  />
                  <DraggablePoint
                    x={RIGHT_X0 + tetraSixth * STEP}
                    y={TRACK_Y}
                    label="Corte en el tetraedro"
                    color={solved ? C.tangent : C.point}
                    step={STEP}
                    onMove={(mx) => {
                      const next = Math.max(0, Math.min(3, Math.round((mx - RIGHT_X0) / STEP)));
                      setState((s) => ({ ...s, tetraSixth: next, checked: false }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

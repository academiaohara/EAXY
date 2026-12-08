"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { BASE_NAME, counts, Solid } from "../naturales-1eso/solidos";

const PLATONIC_3ESO = [
  { name: "Tetraedro", caras: 4, cara: "triángulos", v: 4, a: 6, dual: "Tetraedro" },
  { name: "Cubo", caras: 6, cara: "cuadrados", v: 8, a: 12, dual: "Octaedro" },
  { name: "Octaedro", caras: 8, cara: "triángulos", v: 6, a: 12, dual: "Cubo" },
  { name: "Dodecaedro", caras: 12, cara: "pentágonos", v: 20, a: 30, dual: "Icosaedro" },
  { name: "Icosaedro", caras: 20, cara: "triángulos", v: 12, a: 30, dual: "Dodecaedro" },
] as const;

const MIN_N = 3;
const MAX_N = 8;

type State = { nPrism: number; nPyramid: number; checked: boolean };
const INITIAL: State = { nPrism: 3, nPyramid: 4, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    nPrism: Math.round(num(s.nPrism, INITIAL.nPrism, MIN_N, MAX_N)),
    nPyramid: Math.round(num(s.nPyramid, INITIAL.nPyramid, MIN_N, MAX_N)),
    checked: s.checked === true,
  };
};

/**
 * Reto 3.º ESO: ajustar un prisma (a = 3n) y una pirámide (a = 2n)
 * para que ambos tengan exactamente 12 aristas y cumplan c + v = 14.
 */
export function checkPolyhedraEdges(nPrism: number, nPyramid: number) {
  const p = counts("prisma", nPrism);
  const q = counts("piramide", nPyramid);
  if (p.aristas !== 12) {
    return {
      ok: false,
      message: `El prisma ${BASE_NAME[nPrism]} tiene 3 · ${es(nPrism)} = ${es(p.aristas)} aristas, y debe tener 12 aristas.`,
    };
  }
  if (q.aristas !== 12) {
    return {
      ok: false,
      message: `El prisma cuadrangular ya tiene 12 aristas, pero la pirámide ${BASE_NAME[nPyramid]} tiene 2 · ${es(nPyramid)} = ${es(q.aristas)} aristas en lugar de 12.`,
    };
  }
  return {
    ok: true,
    message:
      "Conseguido: el prisma cuadrangular (c = 6, v = 8, a = 12) y la pirámide hexagonal (c = 7, v = 7, a = 12) tienen 12 aristas y cumplen c + v = 14 = 12 + 2.",
  };
}

const r2 = (v: number) => Math.round(v * 100) / 100;

function projCube(x: number, y: number, z: number, cx = 240, cy = 164, s = 74): [number, number] {
  return [r2(cx + (x + 0.48 * z) * s), r2(cy - (y + 0.36 * z) * s)];
}

const TRACK_STEP = 32;
const LEFT_X0 = 45;
const RIGHT_X0 = 275;
const TRACK_Y = 276;

export default function T57Poliedros() {
  const [state, setState] = useNotebookState("n3e-57", INITIAL, validate);
  const result = state.checked ? checkPolyhedraEdges(state.nPrism, state.nPyramid) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Prismas y pirámides",
      beats: 3,
      tutor: {
        say: ["Cuenta caras, vértices y aristas a partir del número n de lados de la base."],
        doubts: [
          {
            id: "regular",
            label: "¿Cuándo son regulares?",
            message: "Un prisma regular tiene bases poligonales regulares y caras laterales rectangulares; una pirámide regular tiene base regular y su cúspide cae sobre el centro.",
          },
        ],
      },
    },
    {
      title: "Los cinco poliedros regulares",
      beats: 3,
      tutor: {
        say: ["Deben tener caras regulares idénticas y el mismo número de caras en cada vértice."],
        doubts: [
          {
            id: "cinco",
            label: "¿Por qué solo hay cinco?",
            message: "En cada vértice deben concurrir al menos 3 caras y la suma de sus ángulos interiores debe ser menor que 360°.",
          },
        ],
      },
    },
    {
      title: "Poliedros duales y fórmula de Euler",
      beats: 3,
      tutor: {
        say: ["Los poliedros duales intercambian caras y vértices y conservan las aristas; todos los convexos cumplen c + v = a + 2."],
        doubts: [
          {
            id: "centros",
            label: "¿Cómo se construye el dual?",
            message: "Uniendo los centros de cada pareja de caras contiguas: en un cubo salen 6 vértices que forman un octaedro.",
          },
        ],
      },
    },
    {
      title: "Reto: dos cuerpos de 12 aristas",
      done: solved,
      tutor: {
        say: ["Usa a = 3n en el prisma y a = 2n en la pirámide para llevar ambos a 12 aristas."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Para 12 aristas necesitas 3n = 12 en el prisma (n = 4) y 2n = 12 en la pirámide (n = 6).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-57"
      title="Poliedros y fórmula de Euler"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · elementos y recuento">Prismas y pirámides</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Los cuerpos limitados por polígonos se llaman <strong>poliedros</strong>. Sus elementos son{" "}
                    <strong>caras (c)</strong>, <strong>vértices (v)</strong> y <strong>aristas (a)</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Prisma</strong> (2 bases iguales y paralelogramos laterales; si todo son rectángulos,{" "}
                      <strong>ortoedro</strong>):
                    </p>
                    <Formula tex="c = n + 2,\quad v = 2n,\quad a = 3n" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>Pirámide</strong> (1 base de n lados y n triángulos que convergen en la cúspide):
                    </p>
                    <Formula tex="c = n + 1,\quad v = n + 1,\quad a = 2n" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Prisma hexagonal y pirámide pentagonal">
                    <Solid kind="prisma" n={6} cx={136} cy={222} r={78} h={124} color={C.curve} />
                    <text x={136} y={268} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                      prisma hexagonal (n = 6)
                    </text>
                    {beat >= 1 && (
                      <text x={136} y={290} textAnchor="middle" fontSize={13} fill={C.ink}>
                        c = 8, v = 12, a = 18
                      </text>
                    )}

                    {beat >= 2 && (
                      <g>
                        <Solid kind="piramide" n={5} cx={348} cy={222} r={82} h={148} color={C.secant} />
                        <text x={348} y={268} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.secant}>
                          pirámide pentagonal (n = 5)
                        </text>
                        <text x={348} y={290} textAnchor="middle" fontSize={13} fill={C.ink}>
                          c = 6, v = 6, a = 10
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
          const shown = beat === 0 ? 2 : beat === 1 ? 4 : 5;
          return (
            <>
              <PageHeading eyebrow="Explicar · sólidos platónicos">Los cinco poliedros regulares</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un poliedro es <strong>regular</strong> si todas sus caras son{" "}
                    <strong>polígonos regulares idénticos</strong> y en <strong>cada vértice</strong> concurren el{" "}
                    <strong>mismo número de caras</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      La suma de ángulos en un vértice debe ser menor que 360°: con triángulos caben 3, 4 o 5 en cada vértice (6 darían 360°, plano).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Con cuadrados solo caben 3 por vértice (cubo) y con pentágonos solo 3 (dodecaedro). Con hexágonos, 3 · 120° = 360°: ya no se cierra.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <table className="nb-table">
                    <thead>
                      <tr>
                        <th>poliedro</th>
                        <th>c</th>
                        <th>caras</th>
                        <th>v</th>
                        <th>a</th>
                        <th>dual</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PLATONIC_3ESO.slice(0, shown).map((p) => (
                        <tr key={p.name}>
                          <td>{p.name}</td>
                          <td>{p.caras}</td>
                          <td>{p.cara}</td>
                          <td>{p.v}</td>
                          <td>{p.a}</td>
                          <td>{p.dual}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const c000 = projCube(-1, -1, -1);
          const c100 = projCube(1, -1, -1);
          const c010 = projCube(-1, 1, -1);
          const c110 = projCube(1, 1, -1);
          const c001 = projCube(-1, -1, 1);
          const c101 = projCube(1, -1, 1);
          const c011 = projCube(-1, 1, 1);
          const c111 = projCube(1, 1, 1);

          const centers: [number, number][] = [
            projCube(1, 0, 0),
            projCube(-1, 0, 0),
            projCube(0, 1, 0),
            projCube(0, -1, 0),
            projCube(0, 0, 1),
            projCube(0, 0, -1),
          ];
          const octEdges = [
            [0, 2],
            [0, 3],
            [0, 4],
            [0, 5],
            [1, 2],
            [1, 3],
            [1, 4],
            [1, 5],
            [2, 4],
            [2, 5],
            [3, 4],
            [3, 5],
          ];

          return (
            <>
              <PageHeading eyebrow="Explicar · dualidad y relación c + v = a + 2">Duales y fórmula de Euler</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al unir los centros de las caras contiguas de un poliedro regular aparece su <strong>dual</strong>: las caras de uno son los vértices del otro y mantienen las aristas.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\text{Cubo }(6,8,12) \;\leftrightarrow\; \text{Octaedro }(8,6,12)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En cualquier poliedro convexo se cumple la fórmula de Euler:</p>
                    <Formula tex="c + v = a + 2 \quad (12 + 20 = 30 + 2)" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cubo con el octaedro dual inscrito en los centros de sus caras">
                    {/* Cubo exterior */}
                    <g stroke={C.curve} strokeWidth={2}>
                      <line x1={c000[0]} y1={c000[1]} x2={c100[0]} y2={c100[1]} strokeDasharray="5 4" strokeOpacity={0.5} />
                      <line x1={c000[0]} y1={c000[1]} x2={c010[0]} y2={c010[1]} strokeDasharray="5 4" strokeOpacity={0.5} />
                      <line x1={c000[0]} y1={c000[1]} x2={c001[0]} y2={c001[1]} strokeDasharray="5 4" strokeOpacity={0.5} />

                      <line x1={c100[0]} y1={c100[1]} x2={c110[0]} y2={c110[1]} />
                      <line x1={c100[0]} y1={c100[1]} x2={c101[0]} y2={c101[1]} />
                      <line x1={c010[0]} y1={c010[1]} x2={c110[0]} y2={c110[1]} />
                      <line x1={c010[0]} y1={c010[1]} x2={c011[0]} y2={c011[1]} />
                      <line x1={c001[0]} y1={c001[1]} x2={c101[0]} y2={c101[1]} />
                      <line x1={c001[0]} y1={c001[1]} x2={c011[0]} y2={c011[1]} />
                      <line x1={c110[0]} y1={c110[1]} x2={c111[0]} y2={c111[1]} />
                      <line x1={c101[0]} y1={c101[1]} x2={c111[0]} y2={c111[1]} />
                      <line x1={c011[0]} y1={c011[1]} x2={c111[0]} y2={c111[1]} />
                    </g>

                    {beat >= 1 &&
                      octEdges.map(([i, j], k) => (
                        <line
                          key={k}
                          x1={centers[i]![0]}
                          y1={centers[i]![1]}
                          x2={centers[j]![0]}
                          y2={centers[j]![1]}
                          stroke={C.point}
                          strokeWidth={2}
                        />
                      ))}

                    {beat >= 1 &&
                      centers.map((pt, k) => (
                        <circle key={k} cx={pt[0]} cy={pt[1]} r={4.5} fill={C.point} stroke="#ffffff" strokeWidth={1.5} />
                      ))}

                    <text x={240} y={292} textAnchor="middle" fontSize={14} fill={beat >= 2 ? C.tangent : C.ink}>
                      {beat >= 2 ? "6 + 8 = 12 + 2  y  8 + 6 = 12 + 2" : "6 caras del cubo → 6 vértices del octaedro"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const { nPrism, nPyramid } = state;
        const col = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Dos cuerpos de 12 aristas</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  El cubo y el octaedro tienen <strong>12 aristas</strong>. Ajusta los lados de la base del{" "}
                  <strong>prisma</strong> (izquierda) y de la <strong>pirámide</strong> (derecha) arrastrando sus dos deslizadores en el dibujo hasta que{" "}
                  <strong>ambos tengan exactamente 12 aristas</strong>.
                </p>
                <Note tone="blue">
                  Recuerda: un prisma de base de n lados tiene 3n aristas; una pirámide de base de n lados tiene 2n aristas.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: prisma y pirámide de 12 aristas">
                  <g pointerEvents="none">
                    <text x={125} y={34} textAnchor="middle" fontSize={14} fontWeight={600} fill={col}>
                      prisma {BASE_NAME[nPrism]}
                    </text>
                    <Solid kind="prisma" n={nPrism} cx={125} cy={196} r={64} h={108} color={col} />
                    <text x={125} y={238} textAnchor="middle" fontSize={13} fill={C.ink}>
                      base: {es(nPrism)} lados
                    </text>

                    <text x={355} y={34} textAnchor="middle" fontSize={14} fontWeight={600} fill={col}>
                      pirámide {BASE_NAME[nPyramid]}
                    </text>
                    <Solid kind="piramide" n={nPyramid} cx={355} cy={196} r={66} h={132} color={col} />
                    <text x={355} y={238} textAnchor="middle" fontSize={13} fill={C.ink}>
                      base: {es(nPyramid)} lados
                    </text>

                    {/* Carriles fijos n = 3..8 */}
                    <line x1={LEFT_X0} y1={TRACK_Y} x2={LEFT_X0 + 5 * TRACK_STEP} y2={TRACK_Y} stroke={C.muted} strokeWidth={2} />
                    <line x1={RIGHT_X0} y1={TRACK_Y} x2={RIGHT_X0 + 5 * TRACK_STEP} y2={TRACK_Y} stroke={C.muted} strokeWidth={2} />
                    {[3, 4, 5, 6, 7, 8].map((k) => {
                      const lx = LEFT_X0 + (k - 3) * TRACK_STEP;
                      const rx = RIGHT_X0 + (k - 3) * TRACK_STEP;
                      return (
                        <g key={k}>
                          <line x1={lx} y1={TRACK_Y - 5} x2={lx} y2={TRACK_Y + 5} stroke={C.muted} strokeWidth={1.4} />
                          <text x={lx} y={TRACK_Y + 22} textAnchor="middle" fontSize={12} fill={C.muted}>
                            {k}
                          </text>
                          <line x1={rx} y1={TRACK_Y - 5} x2={rx} y2={TRACK_Y + 5} stroke={C.muted} strokeWidth={1.4} />
                          <text x={rx} y={TRACK_Y + 22} textAnchor="middle" fontSize={12} fill={C.muted}>
                            {k}
                          </text>
                        </g>
                      );
                    })}
                  </g>

                  <DraggablePoint
                    x={LEFT_X0 + (nPrism - 3) * TRACK_STEP}
                    y={TRACK_Y}
                    label="Lados de la base del prisma"
                    color={solved ? C.tangent : C.point}
                    step={TRACK_STEP}
                    onMove={(mx) => {
                      const nextN = Math.max(MIN_N, Math.min(MAX_N, Math.round((mx - LEFT_X0) / TRACK_STEP) + 3));
                      setState((s) => ({ ...s, nPrism: nextN, checked: false }));
                    }}
                  />
                  <DraggablePoint
                    x={RIGHT_X0 + (nPyramid - 3) * TRACK_STEP}
                    y={TRACK_Y}
                    label="Lados de la base de la pirámide"
                    color={solved ? C.tangent : C.secant}
                    step={TRACK_STEP}
                    onMove={(mx) => {
                      const nextN = Math.max(MIN_N, Math.min(MAX_N, Math.round((mx - RIGHT_X0) / TRACK_STEP) + 3));
                      setState((s) => ({ ...s, nPyramid: nextN, checked: false }));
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

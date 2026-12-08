"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { CLASES, checkMuestra } from "./estadistica";

export { checkMuestra };

type State = { picked: boolean[]; checked: boolean };
const N = 24;
const INITIAL: State = { picked: Array.from({ length: N }, () => false), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const p = Array.isArray(s.picked) && s.picked.length === N ? s.picked.map((v) => v === true) : INITIAL.picked;
  return { picked: p, checked: s.checked === true };
};

const COLORS = [C.curve, C.secant, C.tangent];
/** Posición de cada alumno: la clase A en dos filas de 6, B en dos de 4 y C en una de 4. */
const SEATS = CLASES.flatMap((c, ci) =>
  Array.from({ length: c.size }, (_, k) => {
    const perRow = ci === 0 ? 6 : 4;
    const x0 = [40, 250, 250][ci]!;
    const y0 = [90, 90, 210][ci]!;
    return { ci, x: x0 + (k % perRow) * 32, y: y0 + Math.floor(k / perRow) * 40 };
  }),
);

/** Un alumno dibujado como cabeza y hombros. */
function Person({ x, y, color, on = false }: { x: number; y: number; color: string; on?: boolean }) {
  return (
    <g>
      <circle cx={x} cy={y - 8} r={7} fill={on ? color : "#fff"} stroke={color} strokeWidth={2} />
      <path d={`M${x - 11},${y + 12} Q${x},${y - 4} ${x + 11},${y + 12} Z`} fill={on ? color : "#fff"} stroke={color} strokeWidth={2} />
    </g>
  );
}

export default function A97EstadisticaRamas() {
  const [state, setState] = useNotebookState("n4a-97", INITIAL, validate);
  const counts = CLASES.map((_, ci) => SEATS.filter((s, i) => s.ci === ci && state.picked[i]).length);
  const result = state.checked ? checkMuestra(counts) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Población y muestra",
      beats: 3,
      tutor: {
        say: ["La población es el grupo entero que se quiere estudiar; la muestra, la parte que se observa de verdad."],
        doubts: [{ id: "por-que", label: "¿Por qué no se estudia a todos?", message: "A menudo es imposible o muy caro: no se puede preguntar a todos los votantes ni probar todas las bombillas." }],
      },
    },
    {
      title: "Tipos de variables",
      beats: 3,
      tutor: {
        say: ["Una variable es lo que se mide en cada individuo. Puede ser una cualidad o un número."],
        doubts: [{ id: "discreta", label: "¿Discreta o continua?", message: "Discreta si toma valores sueltos que se cuentan (hermanos); continua si puede tomar cualquier valor de un intervalo (estatura)." }],
      },
    },
    {
      title: "Dos ramas",
      beats: 3,
      tutor: {
        say: ["La estadística descriptiva resume los datos; la inferencial saca conclusiones sobre la población a partir de una muestra."],
        doubts: [{ id: "seguro", label: "¿La inferencia es segura?", message: "No del todo: siempre hay un margen de error, que es menor cuanto mejor es la muestra." }],
      },
    },
    {
      title: "Reto: una muestra representativa",
      done: solved,
      tutor: {
        say: ["Pulsa alumnos para elegir una muestra de 6 que se reparta entre las clases igual que la población."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "6 es la cuarta parte de 24. ¿Cuánto es la cuarta parte de cada clase?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-97" title="Descriptiva e inferencial" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · el lenguaje de la estadística">Población y muestra</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Queremos saber cuántas horas duermen los 24 alumnos de un curso.</p>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Los 24 alumnos son la <strong>población</strong>. Cada uno es un <strong>individuo</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Si solo preguntamos a 6, esos 6 son una <strong>muestra</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">Esta muestra, toda de la clase A, no es representativa. Una muestra lo es si se parece a la población: con alumnos de todas las clases, en la misma proporción.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Población de 24 alumnos y una muestra de 6">
                    {SEATS.map((s, i) => (
                      <Person key={i} x={s.x} y={s.y} color={COLORS[s.ci]!} on={beat >= 1 && i < 6} />
                    ))}
                    {CLASES.map((c, ci) => (
                      <text key={c.name} x={[40, 250, 250][ci]! - 14} y={[60, 60, 180][ci]!} fontSize={13} fontWeight={700} fill={COLORS[ci]}>
                        Clase {c.name} ({c.size})
                      </text>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · variables">Tipos de variables</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">De cada alumno podemos anotar muchas cosas.</p>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Cualitativa</strong>: una cualidad, no un número. Color del pelo, deporte favorito.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Cuantitativa discreta</strong>: números sueltos que se cuentan. Hermanos, pulsaciones por minuto.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>Cuantitativa continua</strong>: cualquier valor de un intervalo. Estatura, peso de un recién nacido.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Los tres tipos de variables">
                    {/* Cualitativa: colores sin orden numérico */}
                    <text x={30} y={50} fontSize={14} fontWeight={700} fill={C.ink}>
                      Cualitativa
                    </text>
                    {["#7a4b2a", "#e0b04a", "#1c1c1c", "#b5562e"].map((c, i) => (
                      <circle key={c} cx={60 + i * 50} cy={80} r={14} fill={c} />
                    ))}
                    {beat >= 1 && (
                      <g>
                        <text x={30} y={140} fontSize={14} fontWeight={700} fill={C.ink}>
                          Discreta
                        </text>
                        <line x1={40} x2={300} y1={175} y2={175} stroke={C.ink} />
                        {[0, 1, 2, 3, 4].map((k) => (
                          <g key={k}>
                            <circle cx={60 + k * 55} cy={175} r={6} fill={C.curve} />
                            <text x={60 + k * 55} y={196} textAnchor="middle" fontSize={12} fill={C.muted}>
                              {k}
                            </text>
                          </g>
                        ))}
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <text x={30} y={235} fontSize={14} fontWeight={700} fill={C.ink}>
                          Continua
                        </text>
                        <rect x={40} y={258} width={260} height={10} rx={5} fill={`${C.tangent}55`} stroke={C.tangent} />
                        <text x={40} y={288} fontSize={12} fill={C.muted}>
                          150 cm
                        </text>
                        <text x={300} y={288} textAnchor="end" fontSize={12} fill={C.muted}>
                          190 cm
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · descriptiva e inferencial">Dos ramas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">La estadística trabaja en dos direcciones.</p>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Descriptiva</strong>: ordena y resume los datos de la muestra con tablas, gráficos y parámetros (media, desviación…).
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Inferencial</strong>: a partir de la muestra, saca conclusiones sobre toda la población.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">Si la muestra no es representativa, la inferencia falla: preguntar solo en un gimnasio no dice cuánto deporte hace toda la ciudad.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="De la muestra a la población">
                    <ellipse cx={330} cy={160} rx={130} ry={110} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={2} />
                    <text x={330} y={66} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>
                      Población
                    </text>
                    <circle cx={110} cy={160} r={48} fill={`${C.point}22`} stroke={C.point} strokeWidth={2} />
                    <text x={110} y={164} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.point}>
                      Muestra
                    </text>
                    {beat >= 0 && (
                      <text x={110} y={236} textAnchor="middle" fontSize={12} fill={C.point}>
                        descriptiva: tablas y medias
                      </text>
                    )}
                    {beat >= 1 && (
                      <g>
                        <path d="M162,150 C200,120 220,120 250,140" fill="none" stroke={C.tangent} strokeWidth={2.4} />
                        <path d="M250,140 l-12,-2 l6,10 z" fill={C.tangent} />
                        <text x={206} y={112} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tangent}>
                          inferencia
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Una muestra representativa</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Pulsa alumnos para elegir una <strong>muestra de 6</strong> que se reparta entre las tres clases <strong>en la misma proporción</strong> que la población.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: elegir una muestra de 6 alumnos" data-notebook-interactive="true">
                  {CLASES.map((c, ci) => (
                    <text key={c.name} x={[40, 250, 250][ci]! - 14} y={[60, 60, 180][ci]!} fontSize={13} fontWeight={700} fill={COLORS[ci]}>
                      Clase {c.name} ({c.size})
                    </text>
                  ))}
                  {SEATS.map((s, i) => (
                    <g
                      key={i}
                      role="button"
                      tabIndex={0}
                      aria-pressed={state.picked[i]}
                      aria-label={`Alumno ${i + 1} de la clase ${CLASES[s.ci]!.name}`}
                      style={{ cursor: "pointer" }}
                      onClick={() => setState((st) => ({ picked: st.picked.map((v, k) => (k === i ? !v : v)), checked: false }))}
                      onKeyDown={(ev) => {
                        if (ev.key === "Enter" || ev.key === " ") {
                          ev.preventDefault();
                          setState((st) => ({ picked: st.picked.map((v, k) => (k === i ? !v : v)), checked: false }));
                        }
                      }}
                    >
                      <rect x={s.x - 15} y={s.y - 18} width={30} height={34} fill="transparent" />
                      <Person x={s.x} y={s.y} color={solved ? C.tangent : COLORS[s.ci]!} on={state.picked[i]} />
                    </g>
                  ))}
                  <text x={40} y={300} fontSize={13} fill={C.muted}>
                    En la muestra: {counts.reduce((a, b) => a + b, 0)} alumnos
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

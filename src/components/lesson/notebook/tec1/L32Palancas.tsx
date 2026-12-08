"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";

/** Tecnología 1.º ESO · 05 Mecanismos básicos · 2. Palancas. */

/** Reto: barra de 2,5 m con una piedra de 80 kg en un extremo; en el otro se hacen 20 kg. Hay que colocar el apoyo
 *  para que quede en equilibrio: 80 · d = 20 · (2,5 − d), d = 0,5 m. */
export const BAR = 2.5;
export const STONE = 80;
export const PUSH = 20;

type State = { x: number; checked: boolean };
const INITIAL: State = { x: 1.25, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.x === "number" && Number.isInteger(s.x * 4) && s.x >= 0.25 && s.x <= 2.25;
  return { x: ok ? (s.x as number) : 1.25, checked: s.checked === true };
};

/** Diferencia de momentos (kg · m): positiva si gana la piedra. */
export const torqueGap = (x: number) => STONE * x - PUSH * (BAR - x);

export function checkLever(x: number) {
  const gap = torqueGap(x);
  if (gap === 0) return { ok: true, message: "Conseguido: 80 · 0,5 = 20 · 2. Con el brazo de la fuerza cuatro veces más largo, basta la cuarta parte de fuerza." };
  if (gap > 0) return { ok: false, message: `Con el apoyo a ${num(x, 2)} m de la piedra, la piedra pesa más: 80 · ${num(x, 2)} es más que 20 · ${num(BAR - x, 2)}. Acerca el apoyo a la piedra.` };
  return { ok: false, message: `Con el apoyo a ${num(x, 2)} m, tus 20 kg pueden de sobra y la piedra sube. Busca el punto en que la barra quede quieta.` };
}

/** Dibujo del reto: 120 px por metro, barra a la altura y = 170. */
const X0 = 90;
const PX = 120;
const Y = 170;

const GENRES = [
  { name: "1.er género", order: ["F", "A", "R"], example: "tijeras, balancín" },
  { name: "2.º género", order: ["A", "R", "F"], example: "carretilla, cascanueces" },
  { name: "3.er género", order: ["A", "F", "R"], example: "pinzas, caña de pescar" },
];

export default function L32Palancas() {
  const [state, setState] = useNotebookState("tec1-32", INITIAL, validate);
  const result = state.checked ? checkLever(state.x) : null;
  const solved = result?.ok === true;
  const gap = torqueGap(state.x);
  const tilt = -Math.max(-10, Math.min(10, gap / 4));
  const fx = X0 + state.x * PX;

  const pages: NotebookPage[] = [
    {
      title: "Una barra que gira",
      beats: 2,
      tutor: {
        say: ["Una palanca es una barra rígida que gira sobre un punto de apoyo."],
        doubts: [{ id: "brazo", label: "¿Qué es el brazo?", message: "La distancia del punto de apoyo a la fuerza o a la resistencia." }],
      },
    },
    {
      title: "La ley de la palanca",
      beats: 2,
      tutor: {
        say: ["La palanca está en equilibrio cuando la fuerza por su brazo iguala a la resistencia por el suyo."],
        doubts: [{ id: "gratis", label: "¿Se gana fuerza gratis?", message: "No: con el brazo largo el extremo recorre más camino. Lo que se gana en fuerza se pierde en recorrido." }],
      },
    },
    {
      title: "Tres géneros",
      beats: 3,
      tutor: {
        say: ["El género depende de qué queda en medio: el apoyo, la resistencia o la fuerza."],
        doubts: [{ id: "tercero", label: "¿Para qué sirve el tercer género?", message: "Hace falta más fuerza que la carga, pero el extremo se mueve mucho y rápido: sirve para precisión o velocidad, como unas pinzas." }],
      },
    },
    {
      title: "Equilibra la palanca",
      done: solved,
      tutor: {
        say: ["Mueve el punto de apoyo bajo la barra hasta que tus 20 kg equilibren la piedra."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La piedra pesa 4 veces más que tu fuerza: su brazo debe ser 4 veces más corto." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-32" title="Palancas" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · fuerza, resistencia, apoyo">Una barra que gira</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Fuerza F: la que hacemos. Resistencia R: el peso que hay que vencer. Apoyo A: el punto sobre el que gira.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los brazos son las distancias del apoyo a cada fuerza: brazo de la fuerza y brazo de la resistencia.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Palanca con fuerza, apoyo, resistencia y brazos">
                    <line x1={60} x2={420} y1={160} y2={160} stroke={C.ink} strokeWidth={6} />
                    <path d="M160,163 l-16,30 h32 z" fill={C.muted} />
                    <rect x={60} y={124} width={40} height={36} fill={`${C.muted}88`} stroke={C.ink} />
                    <Arrow x1={400} y1={100} x2={400} y2={154} color={C.derivative} />
                    <text x={80} y={116} textAnchor="middle" fontSize={13} fill={C.ink}>
                      R
                    </text>
                    <text x={414} y={100} fontSize={13} fill={C.derivative}>
                      F
                    </text>
                    <text x={160} y={212} textAnchor="middle" fontSize={13} fill={C.muted}>
                      A
                    </text>
                    {beat >= 1 && <line x1={80} x2={160} y1={240} y2={240} stroke={C.curve} strokeWidth={2} />}
                    {beat >= 1 && <line x1={160} x2={400} y1={260} y2={260} stroke={C.derivative} strokeWidth={2} />}
                    {beat >= 1 && (
                      <text x={120} y={232} textAnchor="middle" fontSize={11} fill={C.curve}>
                        brazo de R
                      </text>
                    )}
                    {beat >= 1 && (
                      <text x={280} y={280} textAnchor="middle" fontSize={11} fill={C.derivative}>
                        brazo de F
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · fuerza por brazo">La ley de la palanca</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="F \cdot d_F = R \cdot d_R" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Una caja de 60 kg a 0,5 m del apoyo se equilibra con 15 kg a 2 m: 60 · 0,5 = 15 · 2 = 30.</p>
                    <Note tone="blue">Brazo largo, fuerza pequeña.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Palanca equilibrada con 60 kg a 0,5 m y 15 kg a 2 m">
                    <line x1={80} x2={400} y1={160} y2={160} stroke={C.ink} strokeWidth={6} />
                    <path d="M144,163 l-16,30 h32 z" fill={C.muted} />
                    <rect x={64} y={118} width={44} height={42} fill={`${C.muted}88`} stroke={C.ink} />
                    <text x={86} y={110} textAnchor="middle" fontSize={12} fill={C.ink}>
                      60 kg
                    </text>
                    <Arrow x1={400} y1={100} x2={400} y2={154} color={C.derivative} />
                    <text x={414} y={110} fontSize={12} fill={C.derivative}>
                      15 kg
                    </text>
                    {beat >= 1 && (
                      <text x={112} y={220} textAnchor="middle" fontSize={12} fill={C.curve}>
                        0,5 m
                      </text>
                    )}
                    {beat >= 1 && (
                      <text x={272} y={220} textAnchor="middle" fontSize={12} fill={C.derivative}>
                        2 m
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · qué queda en medio">Tres géneros</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Primer género: el apoyo en medio. Tijeras, alicates, balancín.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Segundo género: la resistencia en medio. Carretilla, cascanueces. Siempre ahorra fuerza.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Tercer género: la fuerza en medio. Pinzas, caña de pescar. Gasta fuerza, gana precisión.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Orden de fuerza, apoyo y resistencia en los tres géneros">
                    {GENRES.map((g, i) =>
                      beat >= i ? (
                        <g key={g.name}>
                          <text x={40} y={70 + i * 90} fontSize={13} fill={C.ink}>
                            {g.name}
                          </text>
                          <line x1={160} x2={400} y1={66 + i * 90} y2={66 + i * 90} stroke={C.ink} strokeWidth={5} />
                          {g.order.map((p, k) => (
                            <text key={p} x={170 + k * 110} y={52 + i * 90} textAnchor="middle" fontSize={14} fill={p === "A" ? C.muted : p === "F" ? C.derivative : C.curve}>
                              {p}
                            </text>
                          ))}
                          <text x={280} y={94 + i * 90} textAnchor="middle" fontSize={11} fill={C.muted}>
                            {g.example}
                          </text>
                        </g>
                      ) : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Equilibra la palanca</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una barra de 2,5 m tiene una piedra de 80 kg en un extremo. En el otro haces 20 kg de fuerza. Coloca el punto de apoyo para que la barra quede en equilibrio.</p>
                <p className="nb-caption">Arrastra el punto de la escala: es la distancia del apoyo a la piedra.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: posición del apoyo bajo una barra con una piedra">
                  <g transform={`rotate(${tilt} ${fx} ${Y})`}>
                    <line x1={X0} x2={X0 + BAR * PX} y1={Y} y2={Y} stroke={solved ? C.tangent : C.ink} strokeWidth={6} />
                    <rect x={X0 - 6} y={Y - 44} width={48} height={40} rx={10} fill={`${C.muted}aa`} stroke={C.ink} />
                    <text x={X0 + 18} y={Y - 52} textAnchor="middle" fontSize={12} fill={C.ink}>
                      80 kg
                    </text>
                    <Arrow x1={X0 + BAR * PX} y1={Y - 60} x2={X0 + BAR * PX} y2={Y - 6} color={C.derivative} />
                    <text x={X0 + BAR * PX + 12} y={Y - 44} fontSize={12} fill={C.derivative}>
                      20 kg
                    </text>
                  </g>
                  <path d={`M${fx},${Y + 3} l-16,32 h32 z`} fill={C.muted} />
                  <line x1={40} x2={440} y1={Y + 35} y2={Y + 35} stroke={C.muted} />
                  <text x={X0} y={34} fontSize={13} fill={solved ? C.tangent : C.ink}>
                    {`piedra: 80 · ${num(state.x, 2)} = ${num(STONE * state.x, 1)}`}
                  </text>
                  <text x={X0 + BAR * PX} y={34} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.derivative}>
                    {`tú: 20 · ${num(BAR - state.x, 2)} = ${num(PUSH * (BAR - state.x), 1)}`}
                  </text>
                  <Scale x0={170} y={290} width={210} min={0.25} max={2.25} step={0.25} value={state.x} label="apoyo" unit="m" color={C.point} onChange={(v) => setState((s) => (s.x === v ? s : { x: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";

/** Tecnología 1.º ESO · 04 Estructuras · 6. Estructuras de edificios, puentes y torres. */

/** Reto: puente atirantado en arpa. Cada tirante sostiene 100 kN de tablero y aguanta como mucho 200 kN. La tensión es
 *  100 ÷ sen θ; cuanto más tumbado, más tensión. El ángulo mínimo, y la torre más baja, es 30°. */
export const LOAD = 100;
export const MAX_T = 200;
export const REACH = 60;

type State = { deg: number; checked: boolean };
const INITIAL: State = { deg: 10, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { deg: typeof s.deg === "number" && Number.isInteger(s.deg) && s.deg % 5 === 0 && s.deg >= 10 && s.deg <= 80 ? s.deg : 10, checked: s.checked === true };
};

const rad = (deg: number) => (deg * Math.PI) / 180;
/** Tensión de cada tirante, en kN, redondeada a milésimas para no arrastrar error de coma flotante. */
export const tension = (deg: number) => Math.round((LOAD / Math.sin(rad(deg))) * 1000) / 1000;
/** Altura de la torre, en m, para que el tirante más lejano llegue a 60 m. */
export const towerHeight = (deg: number) => REACH * Math.tan(rad(deg));

export function checkStay(deg: number) {
  const t = tension(deg);
  if (deg === 30) return { ok: true, message: "Conseguido: a 30°, cada tirante soporta 100 ÷ 0,5 = 200 kN, justo su máximo, y la torre es la más baja posible, de unos 35 m." };
  if (t > MAX_T) return { ok: false, message: `A ${deg}°, cada tirante soporta ${plainRelation(t, 0)} kN y se rompe: cuanto más tumbado, más tiene que tirar.` };
  return { ok: false, message: `A ${deg}° aguanta, pero la torre mide unos ${num(towerHeight(deg), 0)} m. Busca el ángulo más bajo que no pase de 200 kN.` };
}

/** Dibujo del reto: 3 px por metro, torre en x = 240. */
const TX = 240;
const DECK = 222;
const PX = 3;
const DIST = [20, 40, 60];

export default function L29Puentes() {
  const [state, setState] = useNotebookState("tec1-29", INITIAL, validate);
  const result = state.checked ? checkStay(state.deg) : null;
  const solved = result?.ok === true;
  const t = tension(state.deg);
  const tan = Math.tan(rad(state.deg));
  const over = t > MAX_T;

  const pages: NotebookPage[] = [
    {
      title: "Un edificio por dentro",
      beats: 2,
      tutor: {
        say: ["Un edificio es un esqueleto de pilares y vigas que lleva las cargas de cada planta hasta el terreno."],
        doubts: [{ id: "rascacielos", label: "¿Y contra el viento?", message: "Los rascacielos tienen un núcleo rígido de hormigón (escaleras y ascensores) y a veces triangulaciones en fachada." }],
      },
    },
    {
      title: "Cuatro maneras de cruzar un río",
      beats: 2,
      tutor: {
        say: ["Cada tipo de puente lleva la carga a los apoyos de una forma distinta."],
        doubts: [{ id: "cables", label: "¿Por qué los cables solo tiran?", message: "Un cable empujado se dobla: solo sirve a tracción. Por eso las torres, que empujan, son de hormigón o acero macizo." }],
      },
    },
    {
      title: "Inclina los tirantes",
      done: solved,
      tutor: {
        say: ["Cambia la inclinación de los tirantes y mira la tensión de cada uno y la altura de la torre."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La tensión es 100 ÷ sen θ. ¿Con qué ángulo vale sen θ = 0,5?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-29" title="Estructuras de edificios, puentes y torres" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · del tejado al terreno">Un edificio por dentro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cimentación, pilares y vigas forman el esqueleto. Los forjados son los suelos de cada planta.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La cubierta protege de la lluvia y la nieve. Los muros cierran: algunos solo separan y otros también cargan.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Esqueleto de un edificio con cimentación, pilares, forjados y cubierta">
                    <rect x={100} y={250} width={280} height={24} fill={`${C.muted}55`} stroke={C.ink} />
                    {[120, 240, 360].map((x) => (
                      <rect key={x} x={x - 6} y={90} width={12} height={160} fill={`${C.curve}44`} stroke={C.ink} />
                    ))}
                    {[90, 170].map((y) => (
                      <rect key={y} x={100} y={y - 8} width={280} height={10} fill={`${C.secant}55`} stroke={C.ink} />
                    ))}
                    <text x={390} y={268} fontSize={12} fill={C.muted}>
                      cimentación
                    </text>
                    <text x={390} y={172} fontSize={12} fill={C.secant}>
                      forjado
                    </text>
                    {beat >= 1 && <polygon points="90,82 240,30 390,82" fill={`${C.derivative}33`} stroke={C.ink} />}
                    {beat >= 1 && (
                      <text x={400} y={60} fontSize={12} fill={C.derivative}>
                        cubierta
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
              <PageHeading eyebrow="Explicar · viga, arco, colgante, atirantado">Cuatro maneras de cruzar un río</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>De vigas: el tablero se apoya en pilares y trabaja a flexión. De arco: el arco empuja hacia los apoyos, a compresión.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Colgante: el tablero cuelga de dos grandes cables entre torres. Atirantado: cables rectos van de la torre al tablero.</p>
                    <Note tone="blue">Cables a tracción, torres a compresión.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Puente de vigas, de arco, colgante y atirantado">
                    <rect x={30} y={70} width={180} height={8} fill={C.secant} />
                    {[50, 120, 190].map((x) => (
                      <rect key={x} x={x - 4} y={78} width={8} height={50} fill={C.muted} />
                    ))}
                    <text x={120} y={148} textAnchor="middle" fontSize={12} fill={C.secant}>
                      de vigas
                    </text>
                    <rect x={270} y={70} width={180} height={8} fill={C.curve} />
                    <path d="M270,128 Q360,20 450,128" fill="none" stroke={C.curve} strokeWidth={5} />
                    <text x={360} y={148} textAnchor="middle" fontSize={12} fill={C.curve}>
                      de arco
                    </text>
                    {beat >= 1 && (
                      <g>
                        <rect x={30} y={240} width={180} height={8} fill={C.tangent} />
                        <rect x={66} y={180} width={8} height={80} fill={C.muted} />
                        <rect x={166} y={180} width={8} height={80} fill={C.muted} />
                        <path d="M30,200 L70,182 Q120,240 170,182 L210,200" fill="none" stroke={C.tangent} strokeWidth={2} />
                        {[95, 120, 145].map((x) => (
                          <line key={x} x1={x} x2={x} y1={x === 120 ? 212 : 204} y2={240} stroke={C.tangent} />
                        ))}
                        <text x={120} y={280} textAnchor="middle" fontSize={12} fill={C.tangent}>
                          colgante
                        </text>
                        <rect x={270} y={240} width={180} height={8} fill={C.point} />
                        <rect x={356} y={170} width={8} height={90} fill={C.muted} />
                        {[290, 320, 400, 430].map((x) => (
                          <line key={x} x1={360} x2={x} y1={176} y2={240} stroke={C.point} />
                        ))}
                        <text x={360} y={280} textAnchor="middle" fontSize={12} fill={C.point}>
                          atirantado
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Inclina los tirantes</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En este puente atirantado cada tirante sostiene 100 kN de tablero y aguanta como mucho 200 kN. Elige la inclinación con la que la torre sale lo más baja posible sin que ningún tirante pase de su máximo.</p>
                <p className="nb-caption">Arrastra el punto de la escala. El ángulo se mide desde el tablero.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: inclinación de los tirantes de un puente">
                  <defs>
                    <clipPath id="tec1-29-clip">
                      <rect x={0} y={34} width={480} height={240} />
                    </clipPath>
                  </defs>
                  <rect x={40} y={DECK} width={400} height={8} fill={`${C.muted}88`} stroke={C.ink} />
                  <g clipPath="url(#tec1-29-clip)">
                    <rect x={TX - 5} y={DECK - towerHeight(state.deg) * PX - 6} width={10} height={towerHeight(state.deg) * PX + 46} fill={`${C.muted}66`} stroke={C.ink} />
                    {DIST.flatMap((d) => [-1, 1].map((side) => (
                      <line key={`${d}-${side}`} x1={TX + side * d * PX} y1={DECK} x2={TX} y2={DECK - d * tan * PX} stroke={solved ? C.tangent : over ? C.derivative : C.curve} strokeWidth={2} />
                    )))}
                  </g>
                  <text x={460} y={24} textAnchor="end" fontSize={13} fill={over ? C.derivative : solved ? C.tangent : C.ink}>
                    {`tensión ${plainRelation(t, 0)} kN · torre ${plainRelation(towerHeight(state.deg), 0)} m`}
                  </text>
                  <Scale x0={170} y={296} width={200} min={10} max={80} step={5} value={state.deg} label="inclinación" unit="°" color={C.point} onChange={(v) => setState((s) => (s.deg === v ? s : { deg: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

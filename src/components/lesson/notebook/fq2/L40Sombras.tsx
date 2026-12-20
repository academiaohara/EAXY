"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Bulb, Ray } from "./luz";

/** Física y Química 2.º ESO · 09 La luz y el sonido · 1. Propagación de la luz y sombras. */

/** Foco puntual a 150 cm de la pantalla; objeto de 10 cm. Reto: sombra de 30 cm. */
export const SCREEN = 150;
export const OBJECT = 10;
export const TARGET_SHADOW = 30;

type State = { a: number; checked: boolean };
const INITIAL: State = { a: 100, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.a === "number" && Number.isInteger(s.a / 25) && s.a >= 25 && s.a <= 125;
  return { a: ok ? (s.a as number) : 100, checked: s.checked === true };
};

/** Tamaño de la sombra (cm) de un objeto a `a` cm de un foco puntual, con la pantalla a `d` cm del foco. */
export const shadow = (a: number, size = OBJECT, d = SCREEN) => (size * d) / a;

export function checkShadow(a: number) {
  const s = shadow(a);
  if (s === TARGET_SHADOW) return { ok: true, message: "Conseguido: sombra = 10 · 150 / 50 = 30 cm. El objeto está a un tercio de la distancia a la pantalla, y la sombra es el triple." };
  return { ok: false, message: `Con el objeto a ${a} cm del foco, la sombra mide 10 · 150 / ${a} ${plainRelation(s, 1)} cm; tiene que medir 30 cm. ${s < TARGET_SHADOW ? "Acerca el objeto al foco." : "Aleja el objeto del foco."}` };
}

/** Escena del reto: foco en x = 40, pantalla en x = 430, 2,6 px por cm en horizontal y 4 px por cm en vertical. */
const FX = 40;
const Y0 = 160;
const PX = 2.6;
const PY = 4;
const SX = FX + SCREEN * PX;

export default function L40Sombras() {
  const [state, setState] = useNotebookState("fq2-40", INITIAL, validate);
  const result = state.checked ? checkShadow(state.a) : null;
  const ox = FX + state.a * PX;
  const half = (shadow(state.a) / 2) * PY;
  const oh = (OBJECT / 2) * PY;

  const pages: NotebookPage[] = [
    {
      title: "La luz viaja en línea recta",
      beats: 2,
      tutor: {
        say: ["La luz sale del foco en línea recta y en todas direcciones. Un rayo representa esa dirección."],
        doubts: [{ id: "vacio", label: "¿Necesita aire para viajar?", message: "No. La luz es una onda electromagnética y se propaga también en el vacío: así nos llega la del Sol." }],
      },
    },
    {
      title: "Sombra y penumbra",
      beats: 2,
      tutor: {
        say: ["Un objeto opaco detiene los rayos: detrás queda una zona sin luz, la sombra."],
        doubts: [{ id: "eclipse", label: "¿Y un eclipse?", message: "En un eclipse de Sol, la sombra de la Luna cae sobre la Tierra. En uno de Luna, la sombra de la Tierra cae sobre la Luna." }],
      },
    },
    {
      title: "Ajusta la sombra",
      done: result?.ok === true,
      tutor: {
        say: ["Mueve el objeto de 10 cm entre el foco y la pantalla hasta que su sombra mida 30 cm."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La sombra es al objeto lo que la distancia a la pantalla (150 cm) es a la distancia al objeto. Para triplicar, el objeto va a 150 / 3 cm." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-40" title="Propagación de la luz y sombras" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; rayos">La luz viaja en línea recta</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Desde el foco (el Sol, una bombilla, una llama) la luz se propaga en <strong>línea recta</strong> y en todas direcciones, a unos 300 000 km/s en el vacío.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al llegar a un material, la luz lo atraviesa (<strong>transparente</strong>), lo atraviesa dispersándose (<strong>translúcido</strong>) o se detiene (<strong>opaco</strong>).</p>
                    <Note tone="blue">La luz del Sol tarda unos 500 s, algo más de 8 minutos, en llegar a la Tierra.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rayos que salen de una bombilla en línea recta">
                    {/* 12 rayos; en beat >= 1 los dirigidos hacia la derecha chocan exactamente en el muro x = 310 */}
                    {Array.from({ length: 12 }, (_, i) => {
                      const ang = (i * Math.PI) / 6;
                      const dx = Math.cos(ang);
                      const dy = Math.sin(ang);
                      const hitsWall = beat >= 1 && dx > 0.45 && Math.abs(((310 - 135) / dx) * dy) <= 104;
                      const len = hitsWall ? (310 - 135) / dx : 108;
                      return <Ray key={i} x1={135 + 24 * dx} y1={160 + 24 * dy} x2={135 + len * dx} y2={160 + len * dy} />;
                    })}
                    <Bulb x={135} y={160} />
                    <text x={135} y={294} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.secant}>
                      foco de luz
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={326} y={56} width={128} height={208} rx={6} fill={`${C.ink}18`} />
                        <rect x={310} y={56} width={16} height={208} rx={3} fill={C.ink} />
                        <text x={318} y={286} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
                          cuerpo opaco
                        </text>
                        <rect x={342} y={138} width={96} height={42} rx={8} fill="#fffef7" stroke={`${C.muted}88`} />
                        <text x={390} y={156} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                          sin luz
                        </text>
                        <text x={390} y={172} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                          (sombra)
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; zonas sin luz">Sombra y penumbra</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con un foco <strong>puntual</strong>, la sombra tiene bordes nítidos. Su tamaño sale de dos triángulos semejantes:</p>
                    <Formula tex="\dfrac{\text{sombra}}{\text{objeto}} = \dfrac{\text{distancia foco–pantalla}}{\text{distancia foco–objeto}}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con un foco <strong>grande</strong>, alrededor de la sombra aparece la <strong>penumbra</strong>: una zona a la que solo llega parte de la luz.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sombra con foco puntual y penumbra con foco grande">
                    <text x={44} y={26} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.secant}>
                      foco
                    </text>
                    <text x={200} y={26} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      objeto
                    </text>
                    <text x={428} y={26} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      pantalla
                    </text>

                    {beat === 0 ? (
                      <g>
                        {/* Haz iluminado superior e inferior + cono de sombra */}
                        <polygon points="44,160 424,44 424,110 196,140" fill="#fef9c3" fillOpacity={0.38} />
                        <polygon points="44,160 196,180 424,210 424,276" fill="#fef9c3" fillOpacity={0.38} />
                        <polygon points="196,140 424,110 424,210 196,180" fill={`${C.ink}1c`} />
                        <line x1={44} y1={160} x2={424} y2={110} stroke={C.secant} strokeWidth={1.8} />
                        <line x1={44} y1={160} x2={424} y2={210} stroke={C.secant} strokeWidth={1.8} />
                        <Bulb x={44} y={160} r={6} />
                        <line x1={424} x2={424} y1={40} y2={288} stroke={C.ink} strokeWidth={3} />
                        <rect x={418} y={110} width={12} height={100} fill={C.ink} />
                        <rect x={194} y={140} width={4} height={40} rx={2} fill={C.ink} />

                        {/* Etiqueta en z-order superior */}
                        <rect x={306} y={146} width={108} height={28} rx={7} fill="#fffef7" stroke={C.ink} strokeWidth={1.3} />
                        <text x={360} y={164} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.ink}>
                          sombra nítida
                        </text>
                      </g>
                    ) : (
                      <g>
                        <polygon points="196,140 424,80 424,240 196,180" fill={`${C.ink}12`} />
                        <polygon points="196,140 424,140 424,180 196,180" fill={`${C.ink}24`} />
                        <line x1={44} y1={140} x2={424} y2={240} stroke={C.secant} strokeWidth={1.5} />
                        <line x1={44} y1={180} x2={424} y2={80} stroke={C.secant} strokeWidth={1.5} />
                        <line x1={44} y1={140} x2={424} y2={140} stroke={C.secant} strokeWidth={1.4} strokeDasharray="4 4" />
                        <line x1={44} y1={180} x2={424} y2={180} stroke={C.secant} strokeWidth={1.4} strokeDasharray="4 4" />
                        <rect x={36} y={134} width={16} height={52} rx={8} fill="#ffefae" stroke={C.secant} strokeWidth={1.5} />
                        <path d="M44 140 V180" stroke="#f8b632" strokeWidth={6} strokeLinecap="round" />
                        <path d="M44 140 V180" stroke="white" strokeWidth={2} />
                        <line x1={424} x2={424} y1={40} y2={288} stroke={C.ink} strokeWidth={3} />
                        <rect x={418} y={80} width={12} height={160} fill={`${C.ink}44`} />
                        <rect x={418} y={140} width={12} height={40} fill={C.ink} />
                        <rect x={194} y={140} width={4} height={40} rx={2} fill={C.ink} />

                        {/* Etiquetas encima de todo */}
                        <rect x={314} y={92} width={96} height={24} rx={7} fill="#fffef7" stroke={C.muted} strokeWidth={1.2} />
                        <text x={362} y={108} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.muted}>
                          penumbra
                        </text>
                        <rect x={314} y={148} width={96} height={24} rx={7} fill="#fffef7" stroke={C.ink} strokeWidth={1.3} />
                        <text x={362} y={164} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.ink}>
                          sombra total
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ajusta la sombra</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un foco puntual está a 150 cm de una pantalla. ¿Dónde hay que poner un objeto de 10 cm para que su sombra mida 30 cm?</p>
                <p className="nb-caption">Arrastra el objeto a lo largo del banco, entre el foco y la pantalla.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: posición del objeto para una sombra de 30 centímetros">
                  {/* Banco óptico */}
                  <line x1={FX} x2={SX} y1={252} y2={252} stroke={C.muted} strokeOpacity={0.35} strokeWidth={2} />
                  <line x1={FX} x2={FX} y1={Y0 + 8} y2={252} stroke={C.muted} strokeOpacity={0.4} strokeWidth={1.5} />

                  {/* Cono de sombra y rayos */}
                  <polygon points={`${ox},${Y0 - oh} ${SX},${Y0 - half} ${SX},${Y0 + half} ${ox},${Y0 + oh}`} fill={solved ? `${C.tangent}18` : `${C.ink}14`} />
                  <line x1={FX} y1={Y0} x2={SX} y2={Y0 - half} stroke={C.secant} strokeWidth={1.7} />
                  <line x1={FX} y1={Y0} x2={SX} y2={Y0 + half} stroke={C.secant} strokeWidth={1.7} />

                  {/* Foco, objeto y pantalla */}
                  <Bulb x={FX} y={Y0} r={6} />
                  <line x1={SX} x2={SX} y1={36} y2={284} stroke={C.ink} strokeWidth={3} />
                  <rect x={SX - 6} y={Y0 - half} width={12} height={2 * half} fill={solved ? C.tangent : C.ink} />
                  <rect x={ox - 4} y={Y0 - oh} width={8} height={2 * oh} rx={2} fill={C.ink} />
                  <text x={ox} y={Y0 - oh - 8} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink} paintOrder="stroke" stroke="#fffef7" strokeWidth={4}>
                    objeto
                  </text>

                  {/* Regla de distancias abajo */}
                  <line x1={FX} x2={SX} y1={302} y2={302} stroke={C.muted} />
                  <line x1={FX} x2={FX} y1={296} y2={308} stroke={C.muted} />
                  <line x1={ox} x2={ox} y1={296} y2={308} stroke={C.point} strokeWidth={1.6} />
                  <line x1={SX} x2={SX} y1={296} y2={308} stroke={C.muted} />
                  <text x={(FX + ox) / 2} y={293} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.point}>
                    {`${state.a} cm`}
                  </text>
                  <text x={SX - 4} y={293} textAnchor="end" fontSize={11} fill={C.muted}>
                    pantalla: 150 cm
                  </text>

                  {/* Pastilla de medida de sombra en z-order superior */}
                  <rect x={256} y={10} width={160} height={26} rx={13} fill={solved ? "#e7f5ec" : "#fffef7"} stroke={solved ? C.tangent : C.ink} strokeWidth={1.4} />
                  <text x={336} y={28} textAnchor="middle" fontSize={13} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {`sombra ${plainRelation(shadow(state.a), 1)} cm`}
                  </text>

                  <DraggablePoint
                    x={ox}
                    y={Y0 + oh + 18}
                    label={`Objeto a ${state.a} cm del foco`}
                    color={C.point}
                    step={25 * PX}
                    onMove={(mx) => {
                      const a = Math.max(25, Math.min(125, Math.round((mx - FX) / PX / 25) * 25));
                      setState((s) => (s.a === a ? s : { a, checked: false }));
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

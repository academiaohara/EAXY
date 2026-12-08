"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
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
    <Notebook lessonId="fq2-40" title="Propagación de la luz y sombras" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · rayos">La luz viaja en línea recta</PageHeading>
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
                    {Array.from({ length: 8 }, (_, i) => {
                      const ang = (i * Math.PI) / 4;
                      return <Ray key={i} x1={160 + 26 * Math.cos(ang)} y1={160 + 26 * Math.sin(ang)} x2={160 + 120 * Math.cos(ang)} y2={160 + 120 * Math.sin(ang)} />;
                    })}
                    <Bulb x={160} y={160} />
                    {beat >= 1 && (
                      <g>
                        <rect x={330} y={60} width={16} height={200} fill={`${C.ink}cc`} />
                        <text x={338} y={285} textAnchor="middle" fontSize={13} fill={C.ink}>
                          opaco
                        </text>
                        <text x={410} y={165} textAnchor="middle" fontSize={13} fill={C.muted}>
                          sin luz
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
              <PageHeading eyebrow="Explicar · zonas sin luz">Sombra y penumbra</PageHeading>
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
                    <line x1={430} x2={430} y1={30} y2={290} stroke={C.ink} strokeWidth={3} />
                    <rect x={196} y={140} width={8} height={40} fill={C.ink} />
                    {beat === 0 ? (
                      <g>
                        <Bulb x={40} y={160} r={6} />
                        <line x1={40} y1={160} x2={430} y2={111.25} stroke={C.secant} strokeWidth={1.6} />
                        <line x1={40} y1={160} x2={430} y2={208.75} stroke={C.secant} strokeWidth={1.6} />
                        <rect x={424} y={111.25} width={12} height={97.5} fill={`${C.ink}bb`} />
                        <text x={420} y={300} textAnchor="end" fontSize={13} fill={C.ink}>
                          sombra
                        </text>
                      </g>
                    ) : (
                      <g>
                        <Bulb x={40} y={160} r={20} />
                        <line x1={40} y1={140} x2={430} y2={237.5} stroke={C.secant} strokeWidth={1.4} />
                        <line x1={40} y1={180} x2={430} y2={82.5} stroke={C.secant} strokeWidth={1.4} />
                        <line x1={40} y1={140} x2={430} y2={140} stroke={C.secant} strokeWidth={1.4} strokeDasharray="4 4" />
                        <line x1={40} y1={180} x2={430} y2={180} stroke={C.secant} strokeWidth={1.4} strokeDasharray="4 4" />
                        <rect x={424} y={82.5} width={12} height={155} fill={`${C.ink}44`} />
                        <rect x={424} y={140} width={12} height={40} fill={`${C.ink}cc`} />
                        <text x={420} y={75} textAnchor="end" fontSize={13} fill={C.muted}>
                          penumbra
                        </text>
                        <text x={420} y={300} textAnchor="end" fontSize={13} fill={C.ink}>
                          sombra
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Ajusta la sombra</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un foco puntual está a 150 cm de una pantalla. ¿Dónde hay que poner un objeto de 10 cm para que su sombra mida 30 cm?</p>
                <p className="nb-caption">Arrastra el objeto a lo largo del banco, entre el foco y la pantalla.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: posición del objeto para una sombra de 30 centímetros">
                  <line x1={SX} x2={SX} y1={30} y2={290} stroke={C.ink} strokeWidth={3} />
                  <Bulb x={FX} y={Y0} r={6} />
                  <line x1={FX} y1={Y0} x2={SX} y2={Y0 - half} stroke={C.secant} strokeWidth={1.6} />
                  <line x1={FX} y1={Y0} x2={SX} y2={Y0 + half} stroke={C.secant} strokeWidth={1.6} />
                  <rect x={SX - 6} y={Y0 - half} width={12} height={2 * half} fill={solved ? `${C.tangent}aa` : `${C.ink}bb`} />
                  <text x={SX - 12} y={Y0 - half - 8} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>
                    {`sombra ${plainRelation(shadow(state.a), 1)} cm`}
                  </text>
                  <rect x={ox - 4} y={Y0 - oh} width={8} height={2 * oh} fill={C.ink} />
                  <line x1={FX} x2={SX} y1={305} y2={305} stroke={C.muted} />
                  <text x={(FX + ox) / 2} y={298} textAnchor="middle" fontSize={12} fill={C.muted}>
                    {`${state.a} cm`}
                  </text>
                  <line x1={ox} x2={ox} y1={300} y2={310} stroke={C.muted} />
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

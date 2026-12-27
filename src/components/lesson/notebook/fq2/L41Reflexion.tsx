"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Ray } from "./luz";

/** Física y Química 2.º ESO · 09 La luz y el sonido · 2. Reflexión de la luz. */

/** Linterna a 60 cm sobre el espejo; diana a 40 cm sobre el espejo y 100 cm a la derecha. */
export const LAMP_H = 60;
export const TARGET_H = 40;
export const SPAN = 100;

type State = { u: number; checked: boolean };
const INITIAL: State = { u: 30, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.u === "number" && Number.isInteger(s.u / 5) && s.u >= 5 && s.u <= 95;
  return { u: ok ? (s.u as number) : 30, checked: s.checked === true };
};

/** Ángulo de incidencia (grados, respecto de la normal) y altura del rayo reflejado al llegar a la vertical de la diana. */
export function bounce(u: number) {
  const i = (Math.atan(u / LAMP_H) * 180) / Math.PI;
  return { i, h: (LAMP_H * (SPAN - u)) / u };
}

export function checkMirror(u: number) {
  const b = bounce(u);
  if (b.h === TARGET_H) return { ok: true, message: "Conseguido: el rayo llega con 45° respecto de la normal, sale con 45° y da en la diana." };
  return {
    ok: false,
    message: `El rayo llega con i ${plainRelation(b.i, 0)}° y sale con el mismo ángulo, pero cruza la vertical de la diana a ${plainRelation(b.h, 0).replace(/^=\s/, "")} cm del espejo; la diana está a 40 cm. ${b.h > TARGET_H ? "Mueve el punto a la derecha." : "Mueve el punto a la izquierda."}`,
  };
}

/** Escena del reto: espejo en y = 258, linterna en x = 60; misma escala en los dos ejes. */
const MY = 258;
const LX = 60;
const PX = 3.5;

export default function L41Reflexion() {
  const [state, setState] = useNotebookState("fq2-41", INITIAL, validate);
  const result = state.checked ? checkMirror(state.u) : null;
  const solved = result?.ok === true;
  const px = LX + state.u * PX;
  const dx = state.u * PX;
  const dy = LAMP_H * PX;
  const t = Math.min((458 - px) / dx, (MY - 24) / dy);
  const tx = LX + SPAN * PX;
  const ty = MY - TARGET_H * PX;

  const pages: NotebookPage[] = [
    {
      title: "La luz rebota",
      beats: 2,
      tutor: {
        say: ["Vemos los objetos que no emiten luz porque reflejan la que les llega hacia nuestros ojos."],
        doubts: [{ id: "papel", label: "¿Por qué el papel no hace de espejo?", message: "Su superficie es rugosa: cada trocito refleja la luz en una dirección distinta y no se forma imagen." }],
      },
    },
    {
      title: "Ley de la reflexión",
      beats: 2,
      tutor: {
        say: ["El ángulo de incidencia es igual al de reflexión. Los dos se miden desde la normal, no desde el espejo."],
        doubts: [{ id: "normal", label: "¿Qué es la normal?", message: "La recta perpendicular al espejo en el punto donde llega el rayo." }],
      },
    },
    {
      title: "Da en la diana",
      done: solved,
      tutor: {
        say: ["Elige el punto del espejo al que apuntas la linterna para que el rayo reflejado dé en la diana."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Como i = r, los dos triángulos (linterna y diana) son semejantes: las distancias al punto van en la misma proporción que las alturas, 60 : 40." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-41" title="Reflexión de la luz" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; especular y difusa">La luz rebota</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En una superficie <strong>lisa</strong> (un espejo, agua en calma) los rayos salen ordenados: reflexión <strong>especular</strong>. Se forma una imagen.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En una superficie <strong>rugosa</strong> (papel, pared) los rayos salen en todas direcciones: reflexión <strong>difusa</strong>.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reflexión especular y reflexión difusa">
                    {/* Tarjeta 1: Especular */}
                    <rect x={18} y={24} width={210} height={268} rx={12} fill="#fffef7" stroke={`${C.curve}55`} strokeWidth={1.5} />
                    <text x={123} y={48} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>
                      Reflexión especular
                    </text>
                    <rect x={36} y={224} width={174} height={10} rx={2} fill="#dbeafe" stroke={C.ink} strokeWidth={1.6} />
                    {[0, 1, 2].map((k) => (
                      <g key={k}>
                        <Ray x1={46 + k * 24} y1={84} x2={98 + k * 24} y2={224} color={C.secant} />
                        <Ray x1={98 + k * 24} y1={224} x2={150 + k * 24} y2={84} color={C.curve} />
                      </g>
                    ))}
                    <text x={123} y={258} textAnchor="middle" fontSize={12} fill={C.ink}>
                      superficie lisa (espejo)
                    </text>
                    <text x={123} y={276} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                      salen paralelos · forma imagen
                    </text>

                    {/* Tarjeta 2: Difusa */}
                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <rect x={252} y={24} width={210} height={268} rx={12} fill="#fffef7" stroke={`${C.derivative}55`} strokeWidth={1.5} />
                      <text x={357} y={48} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.derivative}>
                        Reflexión difusa
                      </text>
                      <path
                        d={`M270,228 ${Array.from({ length: 10 }, (_, i) => `L${278 + i * 17},${i % 2 ? 220 : 232}`).join(" ")} L444,228 V238 H270 z`}
                        fill="#f4e3c6"
                        stroke={C.ink}
                        strokeWidth={1.5}
                      />
                      {/* Pequeñas normales discontinuas en cada faceta para mostrar por qué se dispersan */}
                      {[
                        [298, -10],
                        [348, 4],
                        [398, 14],
                      ].map(([hx, tilt], k) => (
                        <line key={k} x1={hx} y1={225} x2={hx + tilt} y2={194} stroke={C.muted} strokeDasharray="3 2" strokeWidth={1.1} />
                      ))}
                      {[
                        [298, 268, 120],
                        [348, 344, 82],
                        [398, 444, 126],
                      ].map(([hx, ex, ey], k) => (
                        <g key={k}>
                          <Ray x1={hx - 32} y1={84} x2={hx} y2={225} color={C.secant} />
                          <Ray x1={hx} y1={225} x2={ex} y2={ey} color={C.derivative} />
                        </g>
                      ))}
                      <text x={357} y={258} textAnchor="middle" fontSize={12} fill={C.ink}>
                        superficie rugosa (papel)
                      </text>
                      <text x={357} y={276} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                        se dispersan · sin imagen
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; ángulos desde la normal">Ley de la reflexión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El rayo incidente, la normal y el rayo reflejado están en el mismo plano, y</p>
                    <Formula tex="\hat{\imath} = \hat{r}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En un espejo plano, la imagen parece estar detrás del espejo, a la misma distancia que el objeto y del mismo tamaño.</p>
                    <Note tone="blue">Si estás a 2 m de un espejo, tu imagen está a 4 m de ti.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rayo incidente, normal y rayo reflejado con ángulos iguales">
                    {/* Espejo rayado */}
                    <rect x={60} y={236} width={360} height={12} rx={2} fill="#dbeafe" stroke={C.ink} strokeWidth={1.6} />
                    {Array.from({ length: 16 }, (_, i) => (
                      <line key={i} x1={74 + i * 22} x2={64 + i * 22} y1={248} y2={258} stroke={C.muted} strokeWidth={1.3} />
                    ))}
                    <text x={420} y={230} textAnchor="end" fontSize={12} fill={C.muted}>
                      espejo
                    </text>

                    {/* Normal y ángulo recto */}
                    <line x1={240} x2={240} y1={52} y2={236} stroke={C.muted} strokeDasharray="6 5" strokeWidth={1.6} />
                    <rect x={240} y={222} width={14} height={14} fill="none" stroke={C.muted} strokeWidth={1.2} />

                    {/* Rayos */}
                    <Ray x1={82} y1={78} x2={240} y2={236} color={C.secant} width={2.4} />
                    <Ray x1={240} y1={236} x2={394} y2={82} color={C.curve} width={2.4} />

                    {/* Ojo recibiendo el rayo reflejado */}
                    <path d="M396,74 q14,-8 22,6 q-14,8 -22,-6 z" fill="#fffef7" stroke={C.ink} strokeWidth={1.4} />
                    <circle cx={406} cy={74} r={3} fill={C.curve} />

                    {/* Arcos de ángulo con r = 46 */}
                    <path d="M207.5,203.5 A46,46 0 0 1 240,190" fill="none" stroke={C.secant} strokeWidth={2} />
                    <path d="M240,190 A46,46 0 0 1 272.5,203.5" fill="none" stroke={C.curve} strokeWidth={2} />

                    {/* Etiquetas en z-order superior */}
                    <rect x={182} y={22} width={116} height={24} rx={12} fill="#fffef7" stroke={`${C.muted}77`} />
                    <text x={240} y={38} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.muted}>
                      normal (90°)
                    </text>

                    <text x={118} y={76} fontSize={12.5} fontWeight={600} fill={C.secant} paintOrder="stroke" stroke="#fffef7" strokeWidth={4}>
                      rayo incidente
                    </text>
                    <text x={358} y={76} textAnchor="end" fontSize={12.5} fontWeight={600} fill={C.curve} paintOrder="stroke" stroke="#fffef7" strokeWidth={4}>
                      rayo reflejado
                    </text>

                    <text x={218} y={180} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.secant} paintOrder="stroke" stroke="#fffef7" strokeWidth={4}>
                      {beat >= 1 ? "45°" : "i"}
                    </text>
                    <text x={262} y={180} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve} paintOrder="stroke" stroke="#fffef7" strokeWidth={4}>
                      {beat >= 1 ? "45°" : "r"}
                    </text>

                    <rect x={92} y={272} width={296} height={28} rx={14} fill="#eef5fc" stroke={`${C.curve}55`} />
                    <text x={240} y={291} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                      i = r (se miden desde la normal)
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        const { i: angle, h } = bounce(state.u);
        const arcX = 36 * Math.sin(angle * Math.PI / 180);
        const arcY = 36 * Math.cos(angle * Math.PI / 180);
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Da en la diana</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una linterna está a 60 cm sobre un espejo. La diana está 100 cm más a la derecha, a 40 cm del espejo. ¿A qué punto del espejo hay que apuntar?</p>
                <p className="nb-caption">Arrastra sobre el espejo el punto donde llega el rayo. El reflejado sale con el mismo ángulo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: punto del espejo para que el rayo reflejado dé en la diana">
                  {/* Espejo rayado */}
                  <rect x={30} y={MY} width={426} height={10} rx={2} fill="#dbeafe" stroke={C.ink} strokeWidth={1.6} />

                  {/* Normal y alturas de referencia */}
                  <line x1={px} x2={px} y1={MY - 148} y2={MY} stroke={C.muted} strokeDasharray="5 4" />
                  <line x1={LX} x2={LX} y1={MY - LAMP_H * PX} y2={MY} stroke={C.muted} strokeDasharray="3 4" strokeOpacity={0.55} />
                  <line x1={tx} x2={tx} y1={ty} y2={MY} stroke={C.muted} strokeDasharray="3 4" strokeOpacity={0.55} />

                  <path d={`M${px - arcX} ${MY - arcY} A36 36 0 0 1 ${px} ${MY - 36}`} fill="none" stroke={C.secant} strokeWidth={2} />
                  <path d={`M${px} ${MY - 36} A36 36 0 0 1 ${px + arcX} ${MY - arcY}`} fill="none" stroke={C.curve} strokeWidth={2} />
                  <path d="M32 264 H454" stroke="#8ebcd6" strokeWidth={3} />
                  {/* Diana */}
                  <circle cx={tx} cy={ty} r={18} fill="white" stroke={C.ink} strokeWidth={1.4} />
                  <circle cx={tx} cy={ty} r={14} fill="#fffef7" stroke={solved ? C.tangent : C.derivative} strokeWidth={2} />
                  <circle cx={tx} cy={ty} r={6} fill={solved ? C.tangent : C.derivative} />
                  <text x={tx} y={ty - 20} textAnchor="middle" fontSize={12} fontWeight={600} fill={solved ? C.tangent : C.derivative}>
                    diana (40 cm)
                  </text>

                  {/* Linterna y rayos */}
                  <g transform={`translate(${LX} ${MY - dy}) rotate(${90 - angle})`} stroke={C.ink} strokeWidth={1.5}>
                    <rect x={-34} y={-7} width={24} height={14} rx={4} fill="#5684a7" />
                    <path d="M-17 -7 L-6 -12 H0 V12 H-6 L-17 7 Z" fill="#264562" />
                    <rect x={-3} y={-12} width={5} height={24} rx={2} fill="#ffe38b" />
                    <path d="M-28 -3 H-21" stroke="#afdff4" strokeWidth={3} />
                  </g>
                  <text x={94} y={26} textAnchor="start" fontSize={12} fontWeight={600} fill={C.secant}>
                    linterna (60 cm)
                  </text>
                  <Ray x1={LX} y1={MY - LAMP_H * PX} x2={px} y2={MY} color={C.secant} />
                  <Ray x1={px} y1={MY} x2={h === TARGET_H ? tx : px + t * dx} y2={h === TARGET_H ? ty : MY - t * dy} color={solved ? C.tangent : C.curve} />

                  {/* Cota horizontal */}
                  <line x1={LX} x2={tx} y1={298} y2={298} stroke={C.muted} />
                  <line x1={LX} x2={LX} y1={292} y2={304} stroke={C.muted} />
                  <line x1={px} x2={px} y1={292} y2={304} stroke={C.point} strokeWidth={1.6} />
                  <line x1={tx} x2={tx} y1={292} y2={304} stroke={C.muted} />
                  <text x={(LX + px) / 2} y={290} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.point}>
                    {`${state.u} cm`}
                  </text>
                  <text x={tx} y={290} textAnchor="end" fontSize={11} fill={C.muted}>
                    100 cm
                  </text>

                  {/* Pastilla fija arriba-derecha en z-order superior */}
                  <rect x={324} y={10} width={140} height={26} rx={13} fill={solved ? "#e7f5ec" : "#fffef7"} stroke={solved ? C.tangent : C.curve} strokeWidth={1.4} />
                  <text x={394} y={28} textAnchor="middle" fontSize={13} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {`i = r ${plainRelation(angle, 0)}°`}
                  </text>

                  <DraggablePoint
                    x={px}
                    y={MY}
                    label={`Punto del espejo a ${state.u} cm de la linterna`}
                    color={C.point}
                    step={5 * PX}
                    onMove={(mx) => {
                      const u = Math.max(5, Math.min(95, Math.round((mx - LX) / PX / 5) * 5));
                      setState((s) => (s.u === u ? s : { u, checked: false }));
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

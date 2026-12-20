"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { arrowHeadPath, C, curvedArrow } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { hsub } from "../svg-sub";
import { Car, num } from "./movimiento";
import { Agarre } from "../interactivos/Agarre";

/** Física y Química 2.º ESO · 06 El movimiento · 2. La velocidad media. */

/** Reto: una ciclista recorre 36 km. ¿Cuánto tiempo tarda si va a 5 m/s de media? */
export const ROUTE_KM = 36;
type State = { hours: number; checked: boolean };
const INITIAL: State = { hours: 4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.hours === "number" && Number.isInteger(s.hours * 2) && s.hours >= 0.5 && s.hours <= 4;
  return { hours: ok ? (s.hours as number) : 4, checked: s.checked === true };
};

/** Velocidad media en km/h y en m/s. */
export const speeds = (km: number, hours: number) => ({ kmh: km / hours, ms: km / hours / 3.6 });

export function checkRide(hours: number) {
  const v = speeds(ROUTE_KM, hours);
  if (hours === 2) return { ok: true, message: "Conseguido: 36 km en 2 h son 18 km/h, y 18 : 3,6 = 5 m/s." };
  return {
    ok: false,
    message: `En ${num(hours)} h la velocidad media sale v ${plainRelation(v.kmh, 1)} km/h, que en m/s es ${v.ms < 5 ? "menos" : "más"} de 5. Recuerda: de km/h a m/s se divide entre 3,6.`,
  };
}

export default function L26Velocidad() {
  const [state, setState] = useNotebookState("fq2-26", INITIAL, validate);
  const result = state.checked ? checkRide(state.hours) : null;
  const v = speeds(ROUTE_KM, state.hours);

  const pages: NotebookPage[] = [
    {
      title: "Rapidez de un viaje",
      beats: 2,
      tutor: {
        say: ["La velocidad media es la distancia recorrida entre el tiempo que se tarda."],
        doubts: [{ id: "media", label: "¿Por qué «media»?", message: "Porque en el viaje habrá ido más deprisa y más despacio. La media es como si hubiera ido siempre igual." }],
      },
    },
    {
      title: "De km/h a m/s",
      beats: 2,
      tutor: {
        say: ["En el Sistema Internacional la velocidad se da en metros por segundo."],
        doubts: [{ id: "36", label: "¿Por qué 3,6?", message: "1 km/h son 1000 m en 3600 s: 1000/3600 = 1/3,6 m/s." }],
      },
    },
    {
      title: "El tiempo de la ruta",
      done: result?.ok === true,
      tutor: {
        say: ["Una ciclista hace una ruta de 36 km a una media de 5 m/s. Ajusta el tiempo que tarda."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Pasa 5 m/s a km/h multiplicando por 3,6. Luego piensa cuántas horas tarda en hacer 36 km a esa velocidad." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-26" title="La velocidad media" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; distancia entre tiempo">Rapidez de un viaje</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="v_m = \dfrac{d}{t}" />
                    <p>Un coche recorre 120 km en 2 h.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="v_m = \dfrac{120\ \text{km}}{2\ \text{h}} = 60\ \text{km/h}" />
                    <p>Cada hora, de media, avanza 60 km.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Coche que recorre 120 km en dos horas">
                    {beat >= 1 && (
                      <>
                        <rect x={162} y={24} width={156} height={32} rx={8} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.2} />
                        <text x={240} y={45} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                          {hsub("v_m = 60 km/h")}
                        </text>
                        {[0, 1].map((j) => {
                          const x0 = 60 + j * 170;
                          const x1 = x0 + 170;
                          const a = curvedArrow(x0 + 8, 128, (x0 + x1) / 2, 74, x1 - 8, 128, { size: 7.5 });
                          return (
                            <g key={`arc-${j}`}>
                              <path d={a.arc} fill="none" stroke={C.curve} strokeWidth={1.5} strokeDasharray="4 3" />
                              <path d={a.head} fill={C.curve} />
                              <text x={(x0 + x1) / 2} y={92} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                                +60 km (1 h)
                              </text>
                            </g>
                          );
                        })}
                      </>
                    )}

                    {/* Carretera */}
                    <rect x={40} y={176} width={400} height={12} rx={3} fill="#e2e8f0" />
                    <line x1={40} x2={440} y1={176} y2={176} stroke={C.ink} strokeWidth={1.3} />
                    <line x1={40} x2={440} y1={188} y2={188} stroke={C.ink} strokeWidth={1.3} />
                    <line x1={44} x2={436} y1={182} y2={182} stroke="#ffffff" strokeWidth={1.2} strokeDasharray="8 6" />

                    {[0, 1, 2].map((h) => {
                      const px = 60 + h * 170;
                      return (
                        <g key={h} opacity={beat >= 1 || h === 0 ? 1 : 0.25}>
                          <line x1={px} x2={px} y1={188} y2={196} stroke={C.ink} strokeWidth={1.5} />
                          <text x={px} y={214} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
                            {`${h * 60} km`}
                          </text>
                          <rect x={px - 18} y={224} width={36} height={22} rx={6} fill={`${C.curve}16`} stroke={`${C.curve}55`} />
                          <text x={px} y={240} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.curve}>
                            {`${h} h`}
                          </text>
                        </g>
                      );
                    })}

                    {beat >= 1 && <Car x={100} y={176} color={C.muted} opacity={0.35} />}
                    <Car x={beat >= 1 ? 400 : 100} y={176} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cambiar de unidades">De km/h a m/s</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="72\ \text{km/h} = \dfrac{72\,000\ \text{m}}{3600\ \text{s}} = 20\ \text{m/s}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Atajo: de km/h a m/s se divide entre 3,6; de m/s a km/h se multiplica por 3,6.</p>
                    <Note tone="blue">Andando vas a unos 1,5 m/s; un coche en autopista, a unos 33 m/s.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Conversión entre kilómetros por hora y metros por segundo">
                    <rect x={48} y={102} width={132} height={64} rx={12} fill={`${C.curve}16`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={114} y={140} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.curve}>
                      km/h
                    </text>
                    <rect x={300} y={102} width={132} height={64} rx={12} fill={`${C.tangent}16`} stroke={C.tangent} strokeWidth={1.6} />
                    <text x={366} y={140} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.tangent}>
                      m/s
                    </text>

                    {(() => {
                      const top = curvedArrow(184, 114, 240, 72, 296, 114, { size: 8 });
                      return (
                        <g>
                          <path d={top.arc} fill="none" stroke={C.curve} strokeWidth={2} />
                          <path d={top.head} fill={C.curve} />
                          <rect x={212} y={54} width={56} height={24} rx={7} fill="#fffef7" stroke={C.curve} strokeWidth={1.2} />
                          <text x={240} y={71} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>
                            : 3,6
                          </text>
                        </g>
                      );
                    })()}

                    {(() => {
                      const bot = curvedArrow(296, 154, 240, 196, 184, 154, { size: 8 });
                      return (
                        <g opacity={beat >= 1 ? 1 : 0.18}>
                          <path d={bot.arc} fill="none" stroke={C.tangent} strokeWidth={2} />
                          <path d={bot.head} fill={C.tangent} />
                          <rect x={212} y={190} width={56} height={24} rx={7} fill="#fffef7" stroke={C.tangent} strokeWidth={1.2} />
                          <text x={240} y={207} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                            · 3,6
                          </text>
                        </g>
                      );
                    })()}

                    <rect x={92} y={244} width={296} height={38} rx={9} fill="#fffef7" stroke={`${C.muted}55`} strokeWidth={1.1} />
                    <text x={164} y={268} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>
                      72 km/h
                    </text>
                    <line x1={206} x2={264} y1={263} y2={263} stroke={C.muted} strokeWidth={1.5} />
                    <path d={arrowHeadPath(206, 263, 270, 263, 7)} fill={C.muted} />
                    <text x={238} y={256} textAnchor="middle" fontSize={11} fill={C.muted}>
                      : 3,6
                    </text>
                    <text x={320} y={268} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                      20 m/s
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const bike = 40 + 400 * (0.5 / state.hours);
        const point = (h: number, radius: number) => {
          const a = (h / 4 - 0.5) * 1.5 * Math.PI;
          return { x: 118 + radius * Math.sin(a), y: 212 - radius * Math.cos(a) };
        };
        const hand = point(state.hours, 58);
        const setTime = (hours: number) => {
          const next = Math.max(0.5, Math.min(4, Math.round(hours * 2) / 2));
          setState((s) => s.hours === next ? s : { hours: next, checked: false });
        };
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">El tiempo de la ruta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una ciclista hace una ruta de 36 km a una velocidad media de 5 m/s. ¿Cuánto tarda?</p>
                <p className="nb-caption">Gira la aguja para elegir la duración del viaje. Cada división equivale a media hora. La bicicleta muestra dónde estaría a los 30 minutos si mantuviera esa rapidez.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Ruta de 36 km y reloj de duración">
                  <text x={240} y={21} textAnchor="middle" fontSize={16} fill={C.ink}>
                    En media hora · {num(v.kmh / 2, 2)} km
                  </text>
                  <path d="M40 80 H440" stroke="#bfd0dc" strokeWidth={8} strokeLinecap="round" />
                  <path d={`M40 80 H${bike}`} stroke={solved ? C.tangent : C.curve} strokeWidth={8} strokeLinecap="round" />
                  {[0, 9, 18, 27, 36].map((km) => (
                    <g key={km} transform={`translate(${40 + km * 400 / 36} 80)`}>
                      <circle r={4} fill="white" stroke={C.ink} strokeWidth={1.5} />
                      <text y={24} textAnchor="middle" fontSize={14} fill={C.ink}>{km} km</text>
                    </g>
                  ))}
                  <g transform={`translate(${bike} 63)`} fill="none" stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                    <circle cx={-19} r={11} /><circle cx={19} r={11} />
                    <path d="M-19 0 L-8 -15 H13 L0 0 Z M0 0 L-10 -19 M19 0 L11 -22" stroke={C.curve} strokeWidth={3} />
                    <path d="M-15 -19 H-5 M11 -22 h7" />
                    <circle r={2} fill={C.ink} />
                  </g>
                  <circle cx={118} cy={212} r={92} fill="#f3f7fb" stroke="#bccfdf" strokeWidth={2} />
                  <circle cx={118} cy={212} r={66} fill="#fff" stroke="#afc7dc" />
                  {Array.from({ length: 9 }, (_, i) => {
                    const p = point(i / 2, 79);
                    const tick = point(i / 2, 65);
                    return <g key={i}>
                      <circle cx={tick.x} cy={tick.y} r={i % 2 ? 2 : 3.5} fill={C.curve} />
                      <text x={p.x} y={p.y + 5} fontSize={13} textAnchor="middle" fill={C.ink}>{num(i / 2)}</text>
                    </g>;
                  })}
                  <text x={118} y={264} textAnchor="middle" fontSize={14} fill={C.muted}>horas</text>
                  <line x1={118} y1={212} x2={hand.x} y2={hand.y} stroke={C.secant} strokeWidth={4} />
                  <circle cx={118} cy={212} r={6} fill={C.ink} />
                  <Agarre x={hand.x} y={hand.y} label={`Duración del viaje, ${num(state.hours)} horas`}
                    onStep={(d) => setTime(state.hours + d / 2)}
                    onMove={(x, y) => {
                      if (Math.hypot(x - 118, y - 212) < 20) return;
                      const a = Math.atan2(x - 118, 212 - y);
                      if (Math.abs(a) < 2.7) setTime(2 + a * 4 / (1.5 * Math.PI));
                    }}>
                    <circle r={10} fill={C.secant} stroke="#fff" strokeWidth={2} />
                  </Agarre>
                  <g transform="translate(249 146)">
                    <text fontSize={14} fill={C.muted}>Tiempo para los 36 km</text>
                    <text y={32} fontSize={24} fontWeight={700} fill={C.secant}>{num(state.hours)} h</text>
                    <path d="M0 50 H200" stroke="#b4c3d6" />
                    <text y={76} fontSize={14} fill={C.muted}>Velocidad media</text>
                    <text y={105} fontSize={19} fill={C.curve}>v {plainRelation(v.kmh, 1)} km/h</text>
                    <text y={131} fontSize={19} fill={solved ? C.tangent : C.ink}>v {plainRelation(v.ms, 2)} m/s</text>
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

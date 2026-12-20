"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { BarcaRioSketch, PersonaTrenSketch, VehiculoMarcoSketch } from "./tema9-sketches";

/** Física y Química 1.º Bachillerato · 09 Cinemática · 5. Composición de movimientos y resolución de problemas. */

/** Reto: barca a 4 m/s en un río de 100 m con corriente de 2 m/s. Llegar justo enfrente: 4·sen θ = 2 → θ = 30° aguas arriba. */
export const V_BOAT = 4;
export const V_RIVER = 2;
export const WIDTH = 100;

type State = { th: number; checked: boolean };
const INITIAL: State = { th: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.th === "number" && Number.isInteger(s.th) && s.th % 5 === 0 && s.th >= -60 && s.th <= 60;
  return { th: ok ? (s.th as number) : 0, checked: s.checked === true };
};

const rad = (deg: number) => (deg * Math.PI) / 180;
/** θ > 0: proa girada aguas arriba. */
export const crossTime = (th: number) => WIDTH / (V_BOAT * Math.cos(rad(th)));
export const driftSpeed = (th: number) => Math.round((V_RIVER - V_BOAT * Math.sin(rad(th))) * 1e9) / 1e9;
export const drift = (th: number) => driftSpeed(th) * crossTime(th);

export function checkCrossing(th: number) {
  const d = drift(th);
  if (d === 0) return { ok: true, message: `Conseguido: con la proa 30° aguas arriba, 4 · sen 30° = 2 m/s anula la corriente. Cruza en ${num(crossTime(th), 1)} s, algo más que los 25 s con la proa recta.` };
  return { ok: false, message: `Llega ${plainRelation(Math.abs(d), 1)} m ${d > 0 ? "aguas abajo" : "aguas arriba"} del embarcadero. La componente de la barca a lo largo del río vale 4 · sen ${th}° ${plainRelation(V_BOAT * Math.sin(rad(th)), 2)} m/s y la corriente, 2 m/s.` };
}

/** Río visto desde arriba en las hojas 1 y 2. */
const SX = 200;
const SY = 224;
const TOP_BANK = 72;
const K = (SY - TOP_BANK) / WIDTH;
const r2 = (n: number) => Number(n.toFixed(2));

function River({ yTop = 72, yBot = 224 }: { yTop?: number; yBot?: number }) {
  return (
    <g>
      <rect x={24} y={yTop - 16} width={432} height={16} rx={4} fill="#efe6d2" />
      <rect x={24} y={yBot} width={432} height={20} rx={4} fill="#efe6d2" />
      <rect x={24} y={yTop} width={432} height={yBot - yTop} fill="#dbeaf7" />
      <line x1={24} x2={456} y1={yTop} y2={yTop} stroke={C.ink} strokeWidth={1.6} />
      <line x1={24} x2={456} y1={yBot} y2={yBot} stroke={C.ink} strokeWidth={1.6} />
      {[yTop + 30, (yTop + yBot) / 2, yBot - 30].map((y, idx) => (
        <g key={y}>
          <path d={`M${54 + idx * 36},${y} q10,-5 20,0 t20,0`} fill="none" stroke={C.curve} opacity={0.45} strokeWidth={1.6} />
          <path d={`M${310 - idx * 24},${y} q10,-5 20,0 t20,0`} fill="none" stroke={C.curve} opacity={0.45} strokeWidth={1.6} />
        </g>
      ))}
    </g>
  );
}

export default function L40Relativo() {
  const [state, setState] = useNotebookState("fq1b-40", INITIAL, validate);
  const result = state.checked ? checkCrossing(state.th) : null;
  const solved = result?.ok === true;
  const th = rad(state.th);
  const dVal = drift(state.th);
  const endX = r2(SX + dVal * K);
  const bowX = r2(SX - Math.sin(th) * V_BOAT * 16);
  const bowY = r2(SY - Math.cos(th) * V_BOAT * 16);

  const pages: NotebookPage[] = [
    {
      title: "Velocidades relativas",
      beats: 3,
      tutor: {
        say: ["La velocidad depende de quién mira. Para pasar de un sistema a otro se suman vectores."],
        doubts: [{ id: "luz", label: "¿Vale siempre la suma v = v′ + V?", message: "A las velocidades de la vida diaria, sí. Cerca de la velocidad de la luz hace falta la relatividad de Einstein." }],
      },
    },
    {
      title: "La barca y la corriente",
      beats: 3,
      tutor: {
        say: ["Los movimientos perpendiculares son independientes: la corriente no cambia el tiempo de cruzar, solo dónde llegas."],
        doubts: [{ id: "rapido", label: "¿Cuál es la forma más rápida de cruzar?", message: "Con la proa perpendicular a la orilla: toda la velocidad de la barca se dedica a cruzar." }],
      },
    },
    {
      title: "Llega al embarcadero",
      done: solved,
      tutor: {
        say: ["Gira la proa hasta que la barca llegue justo al embarcadero de enfrente."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La componente de la barca a lo largo del río, 4·sen θ, tiene que anular los 2 m/s de la corriente." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-40" title="Composición de movimientos y resolución de problemas" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; v = v′ + V">Velocidades relativas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un tren va a 30 m/s respecto a las vías.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Dentro, un pasajero camina hacia delante a 2 m/s respecto al tren.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Respecto a las vías, sus velocidades se suman: 32 m/s. Si caminara hacia atrás, 28 m/s.</p>
                    <Formula tex="\vec v = \vec v\,' + \vec V" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pasajero que camina dentro de un tren en marcha">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={220} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={138} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Suma de velocidades (Galileo)
                    </text>
                    <VehiculoMarcoSketch x={426} y={42} w={48} />
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <line x1={38} x2={442} y1={202} y2={202} stroke={C.ink} strokeWidth={2} />
                    {Array.from({ length: 14 }, (_, i) => (
                      <line key={i} x1={48 + i * 28} x2={48 + i * 28} y1={202} y2={208} stroke={C.muted} strokeWidth={2} />
                    ))}
                    <rect x={92} y={102} width={256} height={90} rx={12} fill={`${C.curve}1c`} stroke={C.curve} strokeWidth={1.8} />
                    {[120, 174, 276].map((wx) => (
                      <rect key={wx} x={wx} y={116} width={38} height={26} rx={5} fill="#fffef7" stroke={`${C.curve}66`} />
                    ))}
                    <circle cx={136} cy={196} r={7} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
                    <circle cx={304} cy={196} r={7} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
                    <Arrow x1={92} y1={232} x2={316} y2={232} color={C.curve} label="V = 30 m/s" />
                    {beat >= 1 && (
                      <g>
                        <PersonaTrenSketch x={218} y={154} w={42} />
                        <Arrow x1={238} y1={134} x2={284} y2={134} color={C.derivative} label="v′ = 2 m/s" width={2.2} />
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <Arrow x1={92} y1={270} x2={342} y2={270} color={C.tangent} label="v = 32 m/s" />
                        <text x={364} y={274} fontSize={11.5} fontWeight={700} fill={C.tangent}>
                          v = V + v′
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
              <PageHeading eyebrow="Explicar; movimientos independientes">La barca y la corriente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La barca apunta hacia la otra orilla a 4 m/s: tarda 100 / 4 = 25 s en cruzar 100 m.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Mientras, la corriente la arrastra a 2 m/s durante esos 25 s.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La trayectoria es la suma: llega 50 m aguas abajo, en el mismo tiempo.</p>
                    <Note tone="blue">Tiempo de cruce: solo cuenta la componente perpendicular a la orilla.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barca que cruza un río arrastrada por la corriente">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Cruce perpendicular al río (100 m)
                    </text>
                    <BarcaRioSketch x={428} y={40} w={44} />
                    <River yTop={80} yBot={236} />
                    <line x1={146} x2={146} y1={236} y2={80} stroke={C.muted} strokeDasharray="3 3" />
                    <Arrow x1={146} y1={236} x2={146} y2={164} color={C.ink} label="4 m/s" />
                    {beat >= 1 && <Arrow x1={146} y1={236} x2={182} y2={236} color={C.curve} label="2 m/s" />}
                    {beat >= 2 && (
                      <g>
                        <line x1={146} y1={236} x2={r2(146 + 50 * 1.56)} y2={80} stroke={C.tangent} strokeWidth={2.6} strokeDasharray="6 4" />
                        <circle cx={r2(146 + 50 * 1.56)} cy={80} r={6} fill={C.tangent} stroke="#fffef7" strokeWidth={1.5} />
                        <rect x={r2(146 + 50 * 1.56 - 58)} y={54} width={132} height={20} rx={6} fill={`${C.tangent}1e`} stroke={`${C.tangent}66`} />
                        <text x={r2(146 + 50 * 1.56 + 8)} y={68} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.tangent}>
                          50 m aguas abajo (25 s)
                        </text>
                      </g>
                    )}
                    <circle cx={146} cy={236} r={7} fill={C.ink} />
                    <rect x={28} y={264} width={424} height={30} rx={8} fill="#fffef7" stroke="#ddd0b8" />
                    <text x={240} y={283} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      t = 100 m / 4 m/s = 25 s · deriva = 2 m/s · 25 s = 50 m
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Llega al embarcadero</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La barca navega a 4 m/s respecto al agua y la corriente baja a 2 m/s. Orienta la proa para llegar justo al embarcadero de enfrente, a 100 m.</p>
                <p className="nb-caption">Arrastra el punto de la escala para girar la proa: los ángulos positivos son aguas arriba. La línea discontinua es el camino real de la barca.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: orientar la proa para cruzar el río hasta el embarcadero de enfrente">
                  <defs>
                    <clipPath id="river-clip-fq1b-40">
                      <rect x={24} y={TOP_BANK - 16} width={432} height={SY - TOP_BANK + 32} />
                    </clipPath>
                  </defs>
                  <rect x={14} y={8} width={452} height={254} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                  <rect x={24} y={15} width={226} height={22} rx={8} fill="#efe6d2" stroke="#c8b896" />
                  <text x={137} y={30} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                    {`deriva ${plainRelation(dVal, 1)} m · t = ${num(crossTime(state.th), 1)} s`}
                  </text>
                  <rect
                    x={260}
                    y={15}
                    width={196}
                    height={22}
                    rx={8}
                    fill={solved ? `${C.tangent}22` : "#fffef7"}
                    stroke={solved ? C.tangent : "#d8ccb4"}
                  />
                  <text x={358} y={30} textAnchor="middle" fontSize={11} fontWeight={700} fill={solved ? C.tangent : C.muted}>
                    {Math.abs(dVal) < 1e-6 ? "En el embarcadero" : dVal > 0 ? "Llega aguas abajo" : "Llega aguas arriba"}
                  </text>
                  <River yTop={TOP_BANK} yBot={SY} />
                  <line x1={SX} x2={SX} y1={TOP_BANK} y2={SY} stroke={C.muted} strokeDasharray="3 3" strokeWidth={1.2} />
                  <rect x={SX - 16} y={TOP_BANK - 14} width={32} height={14} rx={2} fill="#d8cdb6" stroke={C.ink} strokeWidth={1.4} />
                  <text x={SX + 22} y={TOP_BANK - 4} fontSize={10.5} fontWeight={700} fill={C.ink}>
                    embarcadero
                  </text>
                  <g clipPath="url(#river-clip-fq1b-40)">
                    <line x1={SX} y1={SY} x2={endX} y2={TOP_BANK} stroke={solved ? C.tangent : C.point} strokeWidth={2.6} strokeDasharray="6 4" />
                    <circle cx={endX} cy={TOP_BANK} r={6} fill={solved ? C.tangent : C.point} stroke="#fffef7" strokeWidth={1.5} />
                  </g>
                  <Arrow x1={SX} y1={SY} x2={bowX} y2={bowY} color={C.ink} label="barca" />
                  <Arrow x1={SX} y1={SY} x2={SX + V_RIVER * 16} y2={SY} color={C.curve} label="corriente" width={2.2} />
                  <g transform={`translate(${SX}, ${SY}) rotate(${-state.th})`}>
                    <polygon points="0,-10 7,7 -7,7" fill={solved ? C.tangent : C.ink} stroke="#fffef7" strokeWidth={1.2} />
                  </g>
                  <BarcaRioSketch x={58} y={232} w={36} />
                  <Scale x0={180} y={290} width={192} min={-60} max={60} step={5} value={state.th} label="proa aguas arriba" unit="°" color={C.point} onChange={(v) => setState((s) => (s.th === v ? s : { th: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

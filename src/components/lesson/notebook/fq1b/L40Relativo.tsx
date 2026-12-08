"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";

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

/** Río visto desde arriba: orillas en y = 60 y y = 240 (1,8 px por metro). Aguas abajo, hacia la derecha. */
const SX = 200;
const SY = 240;
const K = 1.8;

function River() {
  return (
    <g>
      <rect x={0} y={60} width={480} height={180} fill="#dbeaf7" />
      <line x1={0} x2={480} y1={60} y2={60} stroke={C.ink} />
      <line x1={0} x2={480} y1={240} y2={240} stroke={C.ink} />
      {[90, 150, 210].map((y) => (
        <path key={y} d={`M${20 + (y % 60)},${y} q10,-5 20,0 t20,0`} fill="none" stroke={C.curve} opacity={0.4} />
      ))}
    </g>
  );
}

export default function L40Relativo() {
  const [state, setState] = useNotebookState("fq1b-40", INITIAL, validate);
  const result = state.checked ? checkCrossing(state.th) : null;
  const solved = result?.ok === true;
  const th = rad(state.th);
  const endX = SX + drift(state.th) * K;
  const bowX = SX - Math.sin(th) * V_BOAT * 18;
  const bowY = SY - Math.cos(th) * V_BOAT * 18;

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
    <Notebook lessonId="fq1b-40" title="Composición de movimientos y resolución de problemas" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · v = v′ + V">Velocidades relativas</PageHeading>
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
                    <line x1={20} x2={460} y1={220} y2={220} stroke={C.ink} strokeWidth={2} />
                    <rect x={80} y={120} width={260} height={90} rx={10} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={1.6} />
                    <circle cx={120} cy={214} r={6} fill="#fffef7" stroke={C.ink} />
                    <circle cx={300} cy={214} r={6} fill="#fffef7" stroke={C.ink} />
                    <Arrow x1={80} y1={260} x2={320} y2={260} color={C.curve} label="V = 30 m/s" />
                    {beat >= 1 && (
                      <g>
                        <circle cx={200} cy={150} r={8} fill={C.derivative} />
                        <line x1={200} x2={200} y1={158} y2={190} stroke={C.derivative} strokeWidth={3} />
                      </g>
                    )}
                    {beat >= 1 && <Arrow x1={210} y1={140} x2={250} y2={140} color={C.derivative} label="v′ = 2 m/s" width={2} />}
                    {beat >= 2 && <Arrow x1={80} y1={290} x2={336} y2={290} color={C.tangent} label="v = 32 m/s" />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · movimientos independientes">La barca y la corriente</PageHeading>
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
                    <River />
                    <Arrow x1={140} y1={240} x2={140} y2={168} color={C.ink} label="4 m/s" />
                    {beat >= 1 && <Arrow x1={140} y1={240} x2={176} y2={240} color={C.curve} label="2 m/s" />}
                    {beat >= 2 && <line x1={140} y1={240} x2={140 + 50 * K} y2={60} stroke={C.tangent} strokeWidth={2.5} strokeDasharray="6 4" />}
                    {beat >= 2 && <circle cx={140 + 50 * K} cy={60} r={6} fill={C.tangent} />}
                    {beat >= 2 && (
                      <text x={140 + 50 * K} y={48} textAnchor="middle" fontSize={12} fill={C.tangent}>
                        50 m aguas abajo
                      </text>
                    )}
                    <circle cx={140} cy={240} r={7} fill={C.ink} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Llega al embarcadero</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La barca navega a 4 m/s respecto al agua y la corriente baja a 2 m/s. Orienta la proa para llegar justo al embarcadero de enfrente, a 100 m.</p>
                <p className="nb-caption">Arrastra el punto de la escala para girar la proa: los ángulos positivos son aguas arriba. La línea discontinua es el camino real de la barca.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: orientar la proa para cruzar el río hasta el embarcadero de enfrente">
                  <River />
                  <rect x={SX - 16} y={44} width={32} height={16} fill="#d8cdb6" stroke={C.ink} />
                  <text x={SX + 24} y={40} fontSize={11} fill={C.ink}>
                    embarcadero
                  </text>
                  <line x1={SX} y1={SY} x2={endX} y2={60} stroke={solved ? C.tangent : C.point} strokeWidth={2.5} strokeDasharray="6 4" />
                  <circle cx={endX} cy={60} r={6} fill={solved ? C.tangent : C.point} />
                  <Arrow x1={SX} y1={SY} x2={bowX} y2={bowY} color={C.ink} label="barca" />
                  <Arrow x1={SX} y1={SY} x2={SX + V_RIVER * 18} y2={SY} color={C.curve} label="corriente" width={2} />
                  <circle cx={SX} cy={SY} r={7} fill={C.ink} />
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

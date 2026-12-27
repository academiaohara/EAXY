"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { hsub } from "../svg-sub";
import { MontanaRusaSketch, PelotaEnergiaSketch } from "./tema11-sketches";

/** Física y Química 1.º Bachillerato · 11 Trabajo, energía y potencia · 4. Conservación de la energía mecánica. */

/** Reto (g = 10 m/s², sin rozamiento): altura mínima de salida para dar un rizo de R = 5 m.
 *  Arriba v² ≥ g·R y m·g·h = m·g·2R + ½·m·v² → h = 2,5·R = 12,5 m. */
export const G = 10;
export const R = 5;
export const H_MIN = 5;
export const H_MAX = 20;

type State = { h: number; checked: boolean };
const INITIAL: State = { h: H_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.h === "number" && s.h >= H_MIN && s.h <= H_MAX && Number.isInteger(s.h * 2);
  return { h: ok ? (s.h as number) : H_MIN, checked: s.checked === true };
};

/** v² en lo alto del rizo (negativo si no llega). */
export const topSpeed2 = (h: number) => 2 * G * (h - 2 * R);
export const NEEDED = G * R;

export function checkLoop(h: number) {
  const v2 = topSpeed2(h);
  if (v2 === NEEDED) return { ok: true, message: "Conseguido: desde 12,5 m llega arriba del rizo con v² = 2 · 10 · 2,5 = 50 = g·R. El peso basta justo para curvarle la trayectoria." };
  if (v2 < 0) return { ok: false, message: `Desde ${num(h, 1)} m ni siquiera llega a lo alto del rizo, a 10 m.` };
  if (v2 < NEEDED) return { ok: false, message: `Desde ${num(h, 1)} m llega arriba con v² = ${num(v2, 1)} m²/s², menos que g·R = 50: se despega del raíl.` };
  return { ok: false, message: `Desde ${num(h, 1)} m da la vuelta (v² = ${num(v2, 1)} > 50), pero puedes salir más bajo.` };
}

/** Montaña rusa a 9 px por metro, suelo en y = 250. */
const Y = (h: number) => 250 - h * 9;
const LOOP = { x: 316, y: Y(R), r: R * 9 };

export default function L49Conservacion() {
  const [state, setState] = useNotebookState("fq1b-49", INITIAL, validate);
  const result = state.checked ? checkLoop(state.h) : null;
  const solved = result?.ok === true;
  const v2 = topSpeed2(state.h);
  const ok = v2 >= NEEDED;

  const pages: NotebookPage[] = [
    {
      title: "Energía mecánica",
      beats: 3,
      tutor: {
        say: ["Si solo trabajan fuerzas conservativas, la energía mecánica Ec + Ep se mantiene: lo que pierde una lo gana la otra."],
        doubts: [{ id: "normal", label: "¿Y la normal del raíl?", message: "Es perpendicular al movimiento: no hace trabajo y no cambia la energía mecánica." }],
      },
    },
    {
      title: "Con rozamiento",
      beats: 2,
      tutor: {
        say: ["El rozamiento convierte parte de la energía mecánica en calor. La energía total se conserva; la mecánica, no."],
        doubts: [{ id: "calor", label: "¿Cómo calculo el calor?", message: "Es lo que falta: Q = Em inicial − Em final, o |W| del rozamiento." }],
      },
    },
    {
      title: "Da el rizo",
      done: solved,
      tutor: {
        say: ["Elige la altura mínima de salida para que el vagón dé el rizo sin despegarse."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Arriba del rizo hace falta v² = g·R. Con la conservación: m·g·h = m·g·2R + ½·m·v²." }],
      },
    },
  ];

  const loopStatus = v2 < 0 ? "No llega arriba (10 m)" : !ok ? "Se despega arriba" : solved ? "Altura mínima exacta" : "Da la vuelta (sobra h)";

  return (
    <Notebook lessonId="fq1b-49" title="Conservación de la energía mecánica" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; Ec + Ep constante">Energía mecánica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Arriba, la bola parada tiene solo energía potencial.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>A mitad de bajada, la mitad se ha convertido en cinética.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Abajo es toda cinética. La suma no ha cambiado.</p>
                    <Formula tex="E_c + E_p = \text{constante}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de energía potencial y cinética arriba, a media altura y abajo">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      {hsub("Em = Ep + Ec constante")}
                    </text>
                    <PelotaEnergiaSketch x={432} y={42} w={40} />
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <line x1={68} x2={416} y1={102} y2={102} stroke={C.tangent} strokeDasharray="5 4" strokeWidth={1.5} />
                    <text x={412} y={96} textAnchor="end" fontSize={11} fontWeight={700} fill={C.tangent}>
                      {hsub("Em total")}
                    </text>
                    <line x1={68} x2={416} y1={246} y2={246} stroke={C.ink} strokeWidth={1.6} />
                    {[0, 1, 2].filter((k) => k <= beat).map((k) => {
                      const x = 104 + k * 116;
                      const ep = 144 * (1 - k / 2);
                      const ec = 144 - ep;
                      return (
                        <g key={k}>
                          {ep > 0 && <rect x={x} y={246 - ep} width={28} height={ep} rx={4} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={1.8} />}
                          {ec > 0 && <rect x={x + 32} y={246 - ec} width={28} height={ec} rx={4} fill={`${C.derivative}44`} stroke={C.derivative} strokeWidth={1.8} />}
                          <text x={x + 30} y={268} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
                            {["arriba", "a mitad", "abajo"][k]}
                          </text>
                        </g>
                      );
                    })}
                    <rect x={76} y={70} width={34} height={18} rx={5} fill={`${C.curve}22`} stroke={C.curve} />
                    <text x={93} y={83} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.curve}>
                      {hsub("Ep")}
                    </text>
                    <rect x={118} y={70} width={34} height={18} rx={5} fill={`${C.derivative}22`} stroke={C.derivative} />
                    <text x={135} y={83} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.derivative}>
                      {hsub("Ec")}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; energía que se va en calor">Con rozamiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un bloque de 2 kg baja 3 m por una rampa: parte con 60 J de energía potencial.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Llega abajo a 4 m/s, con solo 16 J de cinética. Los 44 J restantes se han ido en calor.</p>
                    <Formula tex="E_{m,1} = E_{m,2} + Q" />
                    <Note tone="blue">Q es el trabajo del rozamiento, con el signo cambiado.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Energía al principio y al final de una rampa con rozamiento">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Pérdida por rozamiento (Q)
                    </text>
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <line x1={68} x2={416} y1={250} y2={250} stroke={C.ink} strokeWidth={1.6} />
                    <rect x={112} y={250 - 156} width={62} height={156} rx={5} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={2} />
                    <text x={143} y={84} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.curve}>
                      {hsub("Ep = 60 J")}
                    </text>
                    <text x={143} y={270} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      inicio
                    </text>
                    {beat >= 1 && (
                      <g>
                        <rect x={264} y={250 - 42} width={62} height={42} rx={5} fill={`${C.derivative}44`} stroke={C.derivative} strokeWidth={2} />
                        <rect x={264} y={250 - 156} width={62} height={114} rx={5} fill={`${C.secant}24`} stroke={C.secant} strokeDasharray="4 3" strokeWidth={1.8} />
                        <text x={338} y={234} fontSize={12.5} fontWeight={700} fill={C.derivative}>
                          {hsub("Ec = 16 J")}
                        </text>
                        <text x={338} y={146} fontSize={12.5} fontWeight={700} fill={C.secant}>
                          Q = 44 J (calor)
                        </text>
                        <text x={295} y={270} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                          final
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Da el rizo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un vagón sale del reposo y entra en un rizo de 5 m de radio, sin rozamiento. Busca la menor altura de salida con la que da la vuelta sin despegarse (g = 10 m/s²).</p>
                <p className="nb-caption">Arrastra el punto de la escala de altura de salida.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: altura mínima de salida para dar un rizo de 5 metros de radio">
                  <rect x={14} y={6} width={452} height={260} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                  <rect x={24} y={13} width={202} height={22} rx={8} fill="#efe6d2" stroke="#c8b896" />
                  <text x={125} y={28} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                    {hsub("hace falta v² ≥ g·R = 50")}
                  </text>
                  <rect x={234} y={13} width={170} height={22} rx={8} fill={solved ? `${C.tangent}22` : !ok ? `${C.curve}1e` : "#fffef7"} stroke={solved ? C.tangent : !ok ? C.curve : "#d8ccb4"} />
                  <text x={319} y={28} textAnchor="middle" fontSize={11} fontWeight={700} fill={solved ? C.tangent : !ok ? C.curve : C.ink}>
                    {loopStatus}
                  </text>
                  <MontanaRusaSketch x={432} y={32} w={42} />

                  <rect x={24} y={42} width={432} height={214} rx={11} fill="#fffef7" stroke="#ddd0b8" />
                  <line x1={52} x2={442} y1={250} y2={250} stroke={C.muted} />
                  <path d={`M74,${Y(state.h)} Q124,250 204,250 L${LOOP.x},250`} fill="none" stroke={solved ? C.tangent : C.ink} strokeWidth={3} strokeLinecap="round" />
                  <circle cx={LOOP.x} cy={LOOP.y} r={LOOP.r} fill="none" stroke={solved ? C.tangent : ok ? C.ink : C.curve} strokeWidth={3} />
                  <line x1={LOOP.x} x2={436} y1={250} y2={250} stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
                  <circle cx={74} cy={Y(state.h) - 8} r={8} fill={C.point} stroke="#fffef7" strokeWidth={1.5} />
                  <line x1={52} x2={52} y1={250} y2={Y(state.h)} stroke={C.muted} strokeWidth={1.6} />
                  <text x={48} y={Y(state.h) + 4} textAnchor="end" fontSize={11} fontWeight={700} fill={C.ink}>
                    {`${num(state.h, 1)} m`}
                  </text>
                  <rect x={LOOP.x - 66} y={LOOP.y - LOOP.r - 30} width={132} height={22} rx={7} fill="#faf6ec" stroke={solved ? C.tangent : ok ? C.ink : C.curve} />
                  <text x={LOOP.x} y={LOOP.y - LOOP.r - 15} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={solved ? C.tangent : ok ? C.ink : C.curve}>
                    {hsub(v2 < 0 ? "no llega" : `v² arriba ${plainRelation(v2, 1)}`)}
                  </text>
                  <Scale x0={150} y={300} width={210} min={H_MIN} max={H_MAX} step={0.5} value={state.h} label="altura de salida" unit="m" color={C.point} onChange={(v) => setState((s) => { const h = Math.round(v * 2) / 2; return s.h === h ? s : { h, checked: false }; })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";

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

/** Montaña rusa a 10 px por metro, suelo en y = 270. */
const Y = (h: number) => 270 - h * 10;
const LOOP = { x: 320, y: Y(R), r: R * 10 };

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

  return (
    <Notebook lessonId="fq1b-49" title="Conservación de la energía mecánica" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · Ec + Ep constante">Energía mecánica</PageHeading>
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
                    <line x1={60} x2={440} y1={260} y2={260} stroke={C.muted} />
                    {[0, 1, 2].filter((k) => k <= beat).map((k) => {
                      const x = 110 + k * 120;
                      const ep = 160 * (1 - k / 2);
                      return (
                        <g key={k}>
                          <rect x={x} y={260 - ep} width={30} height={ep} fill={`${C.curve}44`} stroke={C.curve} />
                          <rect x={x + 34} y={260 - (160 - ep)} width={30} height={160 - ep} fill={`${C.derivative}44`} stroke={C.derivative} />
                          <text x={x + 32} y={282} textAnchor="middle" fontSize={12} fill={C.ink}>
                            {["arriba", "a mitad", "abajo"][k]}
                          </text>
                        </g>
                      );
                    })}
                    <text x={110} y={70} fontSize={12} fill={C.curve}>
                      Ep
                    </text>
                    <text x={140} y={70} fontSize={12} fill={C.derivative}>
                      Ec
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · energía que se va en calor">Con rozamiento</PageHeading>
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
                    <line x1={60} x2={440} y1={260} y2={260} stroke={C.muted} />
                    <rect x={120} y={260 - 180} width={60} height={180} fill={`${C.curve}44`} stroke={C.curve} />
                    <text x={150} y={72} textAnchor="middle" fontSize={13} fill={C.curve}>
                      Ep = 60 J
                    </text>
                    {beat >= 1 && <rect x={300} y={260 - 48} width={60} height={48} fill={`${C.derivative}44`} stroke={C.derivative} />}
                    {beat >= 1 && <rect x={300} y={260 - 180} width={60} height={132} fill={`${C.secant}22`} stroke={C.secant} strokeDasharray="4 3" />}
                    {beat >= 1 && (
                      <text x={370} y={240} fontSize={13} fill={C.derivative}>
                        Ec = 16 J
                      </text>
                    )}
                    {beat >= 1 && (
                      <text x={370} y={150} fontSize={13} fill={C.secant}>
                        Q = 44 J
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Da el rizo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un vagón sale del reposo y entra en un rizo de 5 m de radio, sin rozamiento. Busca la menor altura de salida con la que da la vuelta sin despegarse (g = 10 m/s²).</p>
                <p className="nb-caption">Arrastra el punto de la escala de altura de salida.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: altura mínima de salida para dar un rizo de 5 metros de radio">
                  <line x1={20} x2={460} y1={270} y2={270} stroke={C.muted} />
                  <path d={`M60,${Y(state.h)} Q110,270 200,270 L${LOOP.x},270`} fill="none" stroke={solved ? C.tangent : C.ink} strokeWidth={3} />
                  <circle cx={LOOP.x} cy={LOOP.y} r={LOOP.r} fill="none" stroke={solved ? C.tangent : ok ? C.ink : C.curve} strokeWidth={3} />
                  <line x1={LOOP.x} x2={440} y1={270} y2={270} stroke={C.ink} strokeWidth={3} />
                  <circle cx={60} cy={Y(state.h) - 8} r={8} fill={C.point} />
                  <line x1={40} x2={40} y1={270} y2={Y(state.h)} stroke={C.muted} />
                  <text x={34} y={Y(state.h) + 4} textAnchor="end" fontSize={12} fill={C.ink}>
                    {`${num(state.h, 1)} m`}
                  </text>
                  <text x={LOOP.x} y={LOOP.y - LOOP.r - 12} textAnchor="middle" fontSize={12} fill={C.ink}>
                    {v2 < 0 ? "no llega" : `v² arriba ${plainRelation(v2, 1)}`}
                  </text>
                  <text x={440} y={36} textAnchor="end" fontSize={12} fill={C.ink}>
                    hace falta v² ≥ g·R = 50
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

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Scale } from "./movimiento";
import { Arrow } from "./fuerzas";
import { Beaker } from "./energia";

/** Física y Química 2.º ESO · 08 La energía · 4. Calor y temperatura. */

/** Agua caliente fija: 200 g a 80 °C. Se añade agua fría a 20 °C. */
export const HOT = { m: 200, t: 80 };
export const COLD_T = 20;
export const TARGET_T = 44;

type State = { cold: number; checked: boolean };
const INITIAL: State = { cold: 100, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.cold === "number" && Number.isInteger(s.cold / 50) && s.cold >= 0 && s.cold <= 500;
  return { cold: ok ? (s.cold as number) : 100, checked: s.checked === true };
};

/** Temperatura final al mezclar dos masas de agua: media ponderada por las masas. */
export const mixTemperature = (m1: number, t1: number, m2: number, t2: number) => (m1 * t1 + m2 * t2) / (m1 + m2);

export function checkMix(cold: number) {
  const tf = mixTemperature(HOT.m, HOT.t, cold, COLD_T);
  if (tf === TARGET_T) return { ok: true, message: "Conseguido: (200 · 80 + 300 · 20) / 500 = 22 000 / 500 = 44 °C." };
  return { ok: false, message: `Con ${cold} g de agua fría la mezcla queda a T ${plainRelation(tf, 1)} °C; tiene que quedar a 44 °C. ${tf > TARGET_T ? "Añade más agua fría." : "Sobra agua fría."}` };
}

/** Termómetro vertical con la base en (x, y), de 0 a 100 °C. */
function Thermometer({ x, y, t, color }: { x: number; y: number; t: number; color: string }) {
  const h = 160;
  const level = (t / 100) * h;
  return (
    <g>
      <rect x={x - 7} y={y - h - 6} width={14} height={h + 6} rx={7} fill="#fffef7" stroke={C.ink} />
      <rect x={x - 3} y={y - level} width={6} height={level} fill={color} />
      <circle cx={x} cy={y + 10} r={12} fill={color} stroke={C.ink} />
      {[0, 50, 100].map((v) => (
        <text key={v} x={x + 14} y={y - (v / 100) * h + 4} fontSize={11} fill={C.muted}>
          {`${v} °C`}
        </text>
      ))}
    </g>
  );
}

/** Partículas de un cuerpo: más agitadas (más separadas y con más trazo de movimiento) cuanto más caliente. */
function Particles({ x, y, hot }: { x: number; y: number; hot: boolean }) {
  const pts = [
    [-24, -20],
    [6, -26],
    [26, -6],
    [-14, 6],
    [14, 22],
    [-28, 24],
  ];
  return (
    <g>
      {pts.map(([dx, dy], i) => (
        <g key={i}>
          <circle cx={x + dx} cy={y + dy} r={6} fill={hot ? `${C.derivative}66` : `${C.curve}66`} stroke={hot ? C.derivative : C.curve} />
          {hot && <line x1={x + dx + 8} y1={y + dy} x2={x + dx + 20} y2={y + dy - 6} stroke={C.derivative} strokeWidth={1.4} />}
        </g>
      ))}
    </g>
  );
}

export default function L38Calor() {
  const [state, setState] = useNotebookState("fq2-38", INITIAL, validate);
  const result = state.checked ? checkMix(state.cold) : null;
  const tf = mixTemperature(HOT.m, HOT.t, state.cold, COLD_T);

  const pages: NotebookPage[] = [
    {
      title: "Temperatura y calor",
      beats: 2,
      tutor: {
        say: ["La temperatura mide la agitación de las partículas; el calor es energía que pasa de un cuerpo a otro."],
        doubts: [{ id: "frio", label: "¿El frío también se transmite?", message: "No. Al tocar un metal frío, es el calor el que sale de tu mano hacia el metal." }],
      },
    },
    {
      title: "Cómo se transmite el calor",
      beats: 3,
      tutor: {
        say: ["El calor viaja por conducción, por convección o por radiación."],
        doubts: [{ id: "aislante", label: "¿Qué hace un aislante?", message: "Dificulta el paso del calor: corcho, lana o poliestireno conducen muy mal." }],
      },
    },
    {
      title: "Mezcla el agua",
      done: result?.ok === true,
      tutor: {
        say: ["Tienes 200 g de agua a 80 °C. Añade agua a 20 °C hasta que la mezcla quede a 44 °C."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Tf = (m₁·T₁ + m₂·T₂) / (m₁ + m₂). Prueba a acercarte poco a poco: cuanta más agua fría, más baja la temperatura." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-38" title="Calor y temperatura" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · no son lo mismo">Temperatura y calor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La <strong>temperatura</strong> mide lo agitadas que están las partículas. Se mide en °C o en kelvin (K = °C + 273).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El <strong>calor</strong> es la energía que pasa del cuerpo caliente al frío, hasta que los dos llegan a la misma temperatura: el <strong>equilibrio térmico</strong>.</p>
                    <Note tone="blue">Un cuerpo no «tiene calor»: tiene energía interna. El calor es la que se transfiere.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Partículas de un cuerpo caliente y de uno frío">
                    <rect x={60} y={90} width={130} height={130} rx={8} fill={`${C.derivative}12`} stroke={C.ink} />
                    <Particles x={125} y={155} hot />
                    <text x={125} y={245} textAnchor="middle" fontSize={13} fill={C.derivative}>
                      caliente
                    </text>
                    <rect x={290} y={90} width={130} height={130} rx={8} fill={`${C.curve}12`} stroke={C.ink} />
                    <Particles x={355} y={155} hot={false} />
                    <text x={355} y={245} textAnchor="middle" fontSize={13} fill={C.curve}>
                      frío
                    </text>
                    {beat >= 1 && <Arrow x1={200} y1={155} x2={280} y2={155} color={C.derivative} label="calor" />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · tres caminos">Cómo se transmite el calor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Conducción</strong>: por contacto, a través de un sólido. Una cuchara de metal se calienta en la sopa.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Convección</strong>: el fluido caliente sube y el frío baja, formando corrientes.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Radiación</strong>: por ondas, incluso en el vacío. Así llega el calor del Sol.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Conducción, convección y radiación">
                    <path d="M40,190 h110 v50 h-110 z" fill={`${C.secant}22`} stroke={C.ink} />
                    <line x1={70} y1={210} x2={150} y2={110} stroke={C.muted} strokeWidth={6} strokeLinecap="round" />
                    <text x={95} y={270} textAnchor="middle" fontSize={13} fill={C.ink}>
                      conducción
                    </text>
                    {beat >= 1 && (
                      <g>
                        <path d="M190,140 h90 v100 h-90 z" fill={`${C.curve}18`} stroke={C.ink} />
                        <path d="M215,225 V160 M255,160 V225" stroke={C.derivative} strokeWidth={2} fill="none" />
                        <Arrow x1={215} y1={180} x2={215} y2={158} color={C.derivative} />
                        <Arrow x1={255} y1={200} x2={255} y2={224} color={C.curve} />
                        <text x={235} y={270} textAnchor="middle" fontSize={13} fill={C.ink}>
                          convección
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <circle cx={380} cy={110} r={26} fill={`${C.secant}55`} stroke={C.secant} />
                        {[0, 1, 2].map((i) => (
                          <path key={i} d={`M${350 + i * 30},150 q6,15 0,30 q-6,15 0,30`} stroke={C.secant} fill="none" strokeWidth={1.8} />
                        ))}
                        <text x={380} y={270} textAnchor="middle" fontSize={13} fill={C.ink}>
                          radiación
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Mezcla el agua</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Tienes 200 g de agua a 80 °C. ¿Cuánta agua a 20 °C tienes que añadir para que la mezcla quede a 44 °C?</p>
                <Formula tex="T_f = \dfrac{m_1 T_1 + m_2 T_2}{m_1 + m_2}" />
                <p className="nb-caption">Arrastra el punto de la escala de agua fría. El termómetro marca la temperatura de la mezcla.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: masa de agua fría para que la mezcla quede a 44 grados">
                  <Beaker x={90} y={230} fill={HOT.m / 500} color={C.derivative} label="200 g · 80 °C" />
                  <Beaker x={220} y={230} fill={state.cold / 500} color={C.curve} label={`${state.cold} g · 20 °C`} />
                  <Thermometer x={370} y={220} t={tf} color={solved ? C.tangent : C.derivative} />
                  <text x={370} y={40} textAnchor="middle" fontSize={14} fill={C.ink}>
                    {`mezcla: T ${plainRelation(tf, 1)} °C`}
                  </text>
                  <Scale x0={110} y={295} width={240} min={0} max={500} step={50} value={state.cold} label="agua fría" unit="g" color={C.curve} onChange={(cold) => setState((s) => (s.cold === cold ? s : { cold, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

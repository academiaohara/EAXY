"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";

/** Física y Química 3.º ESO · 08 Energía y calor · 3. Calor, temperatura y calor específico. */

/** Reto: calentador de 900 W que calienta 1 kg de hierro (c = 450 J/kg·°C) desde 20 °C hasta 120 °C. */
export const POWER = 900;
export const C_IRON = 450;
export const C_WATER = 4180;
export const T0 = 20;
export const TARGET_T = 120;

type State = { t: number; checked: boolean };
const INITIAL: State = { t: 20, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.t === "number" && Number.isInteger(s.t / 10) && s.t >= 0 && s.t <= 100;
  return { t: ok ? (s.t as number) : 20, checked: s.checked === true };
};

/** Calor Q = m · c · ΔT, en julios. */
export const heat = (m: number, c: number, dT: number) => m * c * dT;
/** Temperatura de 1 kg de material de calor específico c tras t segundos con P vatios. */
export const tempAfter = (c: number, t: number, P = POWER, m = 1) => T0 + (P * t) / (m * c);

export function checkHeating(t: number) {
  const T = tempAfter(C_IRON, t);
  if (T === TARGET_T) return { ok: true, message: "Conseguido: Q = 1 · 450 · 100 = 45 000 J, y a 900 W se tarda 45 000 / 900 = 50 s." };
  return { ok: false, message: `En ${t} s el calentador da 900 · ${t} = ${POWER * t} J y el hierro llega a ${plainRelation(T, 1).replace(/^= /, "")} °C; tiene que llegar a 120 °C.` };
}

/** Termómetro vertical (0 a 250 °C) con la base en (x, y). */
function Thermo({ x, y, T, color, label }: { x: number; y: number; T: number; color: string; label: string }) {
  const h = 160;
  const level = (Math.min(T, 250) / 250) * h;
  return (
    <g>
      <rect x={x - 7} y={y - h - 6} width={14} height={h + 6} rx={7} fill="#fffef7" stroke={C.ink} />
      <rect x={x - 3} y={y - level} width={6} height={level} fill={color} />
      <circle cx={x} cy={y + 10} r={12} fill={color} stroke={C.ink} />
      <text x={x} y={y + 40} textAnchor="middle" fontSize={12} fill={C.ink}>
        {label}
      </text>
      <text x={x + 14} y={y - level + 4} fontSize={12} fill={color}>
        {`T ${plainRelation(T, 1)} °C`}
      </text>
    </g>
  );
}

export default function L37CalorEspecifico() {
  const [state, setState] = useNotebookState("fq3-37", INITIAL, validate);
  const result = state.checked ? checkHeating(state.t) : null;
  const solved = result?.ok === true;
  const Tfe = tempAfter(C_IRON, state.t);
  const Tw = tempAfter(C_WATER, state.t);

  const pages: NotebookPage[] = [
    {
      title: "Calor y temperatura",
      beats: 2,
      tutor: {
        say: ["La temperatura mide la agitación media de las partículas; el calor es la energía que pasa de un cuerpo a otro."],
        doubts: [{ id: "cal", label: "¿Qué es una caloría?", message: "Una unidad antigua de energía: 1 cal = 4,18 J. Es lo que cuesta calentar 1 g de agua 1 °C." }],
      },
    },
    {
      title: "La ecuación del calor",
      beats: 2,
      tutor: {
        say: ["El calor que hace falta depende de la masa, del material y de cuánto sube la temperatura."],
        doubts: [{ id: "agua", label: "¿Por qué el agua tarda tanto en calentarse?", message: "Su calor específico es muy alto, 4180 J/kg·°C: absorbe mucha energía subiendo poca temperatura. Por eso el mar suaviza el clima." }],
      },
    },
    {
      title: "Calienta el hierro",
      done: solved,
      tutor: {
        say: ["Un calentador de 900 W calienta 1 kg de hierro que está a 20 °C. Déjalo encendido el tiempo justo para que llegue a 120 °C."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Q = m · c · ΔT = 1 · 450 · 100. Un calentador de 900 W da 900 J cada segundo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-37" title="Calor, temperatura y calor específico" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · energía en tránsito">Calor y temperatura</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La <strong>temperatura</strong> se mide en °C o en K (K = °C + 273). Indica lo agitadas que están las partículas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El <strong>calor</strong> pasa del cuerpo caliente al frío hasta el equilibrio térmico. Un cuerpo no «tiene calor»: tiene energía interna.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Calor que pasa de un cuerpo caliente a uno frío">
                    <rect x={60} y={110} width={130} height={110} rx={10} fill={`${C.derivative}22`} stroke={C.ink} />
                    <text x={125} y={245} textAnchor="middle" fontSize={13} fill={C.derivative}>
                      80 °C
                    </text>
                    <rect x={290} y={110} width={130} height={110} rx={10} fill={`${C.curve}22`} stroke={C.ink} />
                    <text x={355} y={245} textAnchor="middle" fontSize={13} fill={C.curve}>
                      20 °C
                    </text>
                    {beat >= 1 && <Arrow x1={200} y1={165} x2={280} y2={165} color={C.derivative} label="calor" />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · Q = m · c · ΔT">La ecuación del calor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="Q = m \cdot c \cdot \Delta T" />
                    <p>c es el calor específico: los julios que sube 1 °C a 1 kg del material.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Calentar 2 kg de agua 50 °C: Q = 2 · 4180 · 50 = 418 000 J.</p>
                    <Note tone="blue">Agua: 4180 J/kg·°C · hierro: 450 J/kg·°C · cobre: 385 J/kg·°C.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Calor específico del agua, el hierro y el cobre">
                    {[
                      ["agua", 4180, C.curve],
                      ["hierro", 450, C.ink],
                      ["cobre", 385, C.secant],
                    ].map(([name, c, color], i) => (
                      <g key={name as string} opacity={i === 0 || beat >= 1 ? 1 : 0.15}>
                        <text x={110} y={104 + i * 60} textAnchor="end" fontSize={13} fill={C.ink}>
                          {name as string}
                        </text>
                        <rect x={120} y={90 + i * 60} width={((c as number) / 4180) * 300} height={20} fill={`${color as string}88`} />
                        <text x={128 + ((c as number) / 4180) * 300} y={105 + i * 60} fontSize={12} fill={C.muted}>
                          {`${c} J/kg·°C`}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Calienta el hierro</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un calentador de 900 W calienta 1 kg de hierro que está a 20 °C (c = 450 J/kg·°C). ¿Cuánto tiempo tiene que estar encendido para que el hierro llegue a 120 °C?</p>
                <p className="nb-caption">Arrastra el punto de la escala de tiempo. Al lado, 1 kg de agua con el mismo calentador, para comparar.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: tiempo para calentar el hierro hasta 120 grados">
                  <Thermo x={130} y={210} T={Tfe} color={solved ? C.tangent : C.derivative} label="1 kg de hierro" />
                  <Thermo x={330} y={210} T={Tw} color={C.curve} label="1 kg de agua" />
                  <Scale x0={110} y={290} width={240} min={0} max={100} step={10} value={state.t} label="t" unit="s" color={C.ink} onChange={(t) => setState((s) => (s.t === t ? s : { t, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

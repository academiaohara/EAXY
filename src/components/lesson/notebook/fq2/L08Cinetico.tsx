"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

/** Física y Química 2.º ESO · 02 La materia y sus propiedades · 3. El modelo cinético-molecular. */

/** Reto: termómetro de doble escala (°C y K); se lleva la columna hasta 27 °C. */
export const TARGET_C = 27;
const C0 = -40;
const C1 = 120;
const TY = (c: number) => 270 - (c - C0) * 1.4;

type State = { temp: number; checked: boolean };
const INITIAL: State = { temp: 81, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const t = typeof s.temp === "number" && Number.isInteger(s.temp) && s.temp >= C0 && s.temp <= C1 ? s.temp : 81;
  return { temp: t, checked: s.checked === true };
};

export const toKelvin = (c: number) => c + 273;

export function checkThermometer(c: number) {
  if (c === TARGET_C) return { ok: true, message: "Conseguido: 27 °C son 300 K. Para pasar a kelvin se suman 273." };
  return {
    ok: false,
    message: `La columna marca ${toKelvin(c)} K, que son ${c} °C. El gas está a 300 K: ${c > TARGET_C ? "baja" : "sube"} la columna.`,
  };
}

/** Partículas que vibran (sólido), se deslizan (líquido) o vuelan (gas). Posiciones fijas, sin azar. */
function Particles({ x, kind, speed }: { x: number; kind: "s" | "l" | "g"; speed: number }) {
  const pts: [number, number][] = [];
  if (kind === "s") for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) pts.push([x + 22 + c * 24, 160 + r * 24]);
  if (kind === "l") for (let i = 0; i < 16; i++) pts.push([x + 18 + ((i * 29) % 92), 200 + ((i * 17) % 50)]);
  if (kind === "g") for (let i = 0; i < 10; i++) pts.push([x + 14 + ((i * 41) % 100), 110 + ((i * 53) % 140)]);
  return (
    <g>
      <path d={`M${x},100 V262 H${x + 124} V100`} fill="none" stroke={C.ink} strokeWidth={2} />
      {pts.map(([px, py], i) => {
        const a = ((i * 73) % 360) * (Math.PI / 180);
        const len = kind === "s" ? 4 : kind === "l" ? 10 : 18 * speed;
        return (
          <g key={i}>
            <line x1={px} y1={py} x2={px + Math.cos(a) * len} y2={py + Math.sin(a) * len} stroke={C.derivative} strokeWidth={1.2} opacity={0.7} />
            <circle cx={px} cy={py} r={8} fill={`${C.curve}cc`} />
          </g>
        );
      })}
    </g>
  );
}

export default function L08Cinetico() {
  const [state, setState] = useNotebookState("fq2-08", INITIAL, validate);
  const result = state.checked ? checkThermometer(state.temp) : null;

  const pages: NotebookPage[] = [
    {
      title: "Todo está hecho de partículas",
      beats: 3,
      tutor: {
        say: ["La materia está formada por partículas que se mueven sin parar; entre ellas hay espacio vacío."],
        doubts: [{ id: "solido", label: "¿Las del sólido también se mueven?", message: "Sí: vibran en su sitio, sin cambiar de posición." }],
      },
    },
    {
      title: "La temperatura",
      beats: 2,
      tutor: {
        say: ["La temperatura mide lo deprisa que se mueven las partículas."],
        doubts: [{ id: "cero", label: "¿Qué es el 0 K?", message: "El cero absoluto, −273 °C: la temperatura más baja posible. No hay temperaturas en kelvin negativas." }],
      },
    },
    {
      title: "La presión de un gas",
      beats: 2,
      tutor: {
        say: ["La presión de un gas se debe a los choques de sus partículas contra las paredes."],
        doubts: [{ id: "rueda", label: "¿Por qué se infla una rueda al calentarse?", message: "Las partículas van más rápido y chocan más y con más fuerza: sube la presión." }],
      },
    },
    {
      title: "Lee en kelvin",
      done: result?.ok === true,
      tutor: {
        say: ["Un gas está a 300 K. Lleva la columna del termómetro a esa temperatura."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "K = °C + 273. Si son 300 K, ¿cuántos grados Celsius son?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-08" title="El modelo cinético-molecular" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · un modelo de partículas">Todo está hecho de partículas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Sólido:</strong> partículas muy juntas y ordenadas, que solo vibran. Por eso tiene forma fija.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Líquido:</strong> juntas pero desordenadas; se deslizan unas sobre otras. Por eso fluye.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Gas:</strong> muy separadas y rápidas, en todas direcciones. Por eso ocupa todo y se comprime.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Partículas de un sólido, un líquido y un gas">
                    {(["s", "l", "g"] as const).map((k, i) => (
                      <g key={k} opacity={beat >= i ? 1 : 0.2}>
                        <Particles x={20 + i * 155} kind={k} speed={1} />
                        <text x={82 + i * 155} y={290} textAnchor="middle" fontSize={15} fill={C.ink}>
                          {["sólido", "líquido", "gas"][i]}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · más rápido, más caliente">La temperatura</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Al calentar un gas, sus partículas se mueven más deprisa. La <strong>temperatura</strong> mide esa agitación.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En ciencia se usa el <strong>kelvin</strong>: empieza en el cero absoluto, −273 °C.</p>
                    <Formula tex="T(\text{K}) = t(^{\circ}\text{C}) + 273" />
                    <Formula tex="27\ ^{\circ}\text{C} = 300\ \text{K}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Gas frío y gas caliente">
                    <Particles x={60} kind="g" speed={0.5} />
                    <Particles x={290} kind="g" speed={beat >= 0 ? 1.8 : 0.5} />
                    <text x={122} y={290} textAnchor="middle" fontSize={14} fill={C.curve}>
                      frío
                    </text>
                    <text x={352} y={290} textAnchor="middle" fontSize={14} fill={C.derivative}>
                      caliente
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · choques contra las paredes">La presión de un gas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cada partícula que choca contra la pared la empuja un poco. Todos esos empujones juntos son la <strong>presión</strong>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si el recipiente se hace más pequeño o el gas se calienta, hay más choques por segundo: la presión aumenta.</p>
                    <Note tone="blue">Así se explica que una rueda se hinche más al sol.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Partículas chocando contra las paredes de un recipiente">
                    <rect x={beat >= 1 ? 160 : 100} y={80} width={beat >= 1 ? 180 : 280} height={180} fill="none" stroke={C.ink} strokeWidth={2.4} />
                    {Array.from({ length: 10 }, (_, i) => {
                      const w = beat >= 1 ? 180 : 280;
                      const x0 = beat >= 1 ? 160 : 100;
                      const px = x0 + 20 + ((i * 47) % (w - 40));
                      const py = 100 + ((i * 59) % 140);
                      return <circle key={i} cx={px} cy={py} r={7} fill={`${C.curve}cc`} />;
                    })}
                    {[0, 1, 2, 3].map((i) => {
                      const x0 = beat >= 1 ? 160 : 100;
                      const w = beat >= 1 ? 180 : 280;
                      return <path key={i} d={`M${x0 + w - 2},${110 + i * 40} l10,0 m-4,-4 l4,4 l-4,4`} stroke={C.derivative} strokeWidth={2} fill="none" />;
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Lee en kelvin</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un gas está a 300 K. Sube o baja la columna del termómetro hasta esa temperatura.</p>
                <p className="nb-caption">Arrastra el punto morado. A la izquierda la escala está en °C; a la derecha, en kelvin.</p>
                <Formula tex={`${state.temp}\\ ^{\\circ}\\text{C} = ${toKelvin(state.temp)}\\ \\text{K}`} />
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: termómetro con escala Celsius y Kelvin">
                  <rect x={226} y={TY(C1) - 10} width={28} height={TY(C0) - TY(C1) + 20} rx={14} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
                  <rect x={234} y={TY(state.temp)} width={12} height={TY(C0) - TY(state.temp) + 6} fill={solved ? C.tangent : C.derivative} />
                  <circle cx={240} cy={TY(C0) + 22} r={20} fill={solved ? C.tangent : C.derivative} stroke={C.ink} strokeWidth={2} />
                  {Array.from({ length: (C1 - C0) / 20 + 1 }, (_, i) => {
                    const c = C0 + i * 20;
                    return (
                      <g key={c}>
                        <line x1={214} x2={226} y1={TY(c)} y2={TY(c)} stroke={C.ink} />
                        <line x1={254} x2={266} y1={TY(c)} y2={TY(c)} stroke={C.ink} />
                        <text x={208} y={TY(c) + 4} textAnchor="end" fontSize={12} fill={C.curve}>
                          {c < 0 ? `−${-c}` : c}
                        </text>
                        <text x={272} y={TY(c) + 4} fontSize={12} fill={C.secant}>
                          {toKelvin(c)}
                        </text>
                      </g>
                    );
                  })}
                  <text x={190} y={24} textAnchor="end" fontSize={14} fill={C.curve}>
                    °C
                  </text>
                  <text x={290} y={24} fontSize={14} fill={C.secant}>
                    K
                  </text>
                  <DraggablePoint
                    x={340}
                    y={TY(state.temp)}
                    label={`Columna en ${state.temp} grados Celsius`}
                    color={solved ? C.tangent : C.point}
                    step={4.2}
                    onMove={(_, my) => {
                      // La columna salta de 3 en 3 °C: así se puede acertar con el ratón.
                      const t = Math.max(-39, Math.min(120, Math.round((C0 + (270 - my) / 1.4) / 3) * 3));
                      setState((s) => (s.temp === t ? s : { temp: t, checked: false }));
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

"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, arrowHeadPath } from "../kit";
import { Agarre } from "../interactivos/Agarre";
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

/** Partícula esférica con brillo suave para evitar discos planos. */
function Ball({ cx, cy, r = 7.5, color = C.curve }: { cx: number; cy: number; r?: number; color?: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={`${color}cc`} stroke={color} strokeWidth={1.3} />
      <circle cx={cx - r * 0.32} cy={cy - r * 0.32} r={r * 0.28} fill="#ffffff" fillOpacity={0.65} />
    </g>
  );
}

/** Flecha de velocidad que parte del borde de la partícula y queda siempre dentro de las paredes. */
function VecArrow({
  x,
  y,
  r = 7.5,
  angleDeg,
  len,
  color = C.derivative,
}: {
  x: number;
  y: number;
  r?: number;
  angleDeg: number;
  len: number;
  color?: string;
}) {
  const rad = (angleDeg * Math.PI) / 180;
  const ux = Math.cos(rad);
  const uy = Math.sin(rad);
  const sx = x + ux * (r + 2);
  const sy = y + uy * (r + 2);
  const tx = x + ux * (r + 2 + len);
  const ty = y + uy * (r + 2 + len);
  const lx = x + ux * (r + 2 + Math.max(0, len - 4));
  const ly = y + uy * (r + 2 + Math.max(0, len - 4));
  const head = arrowHeadPath(sx, sy, tx, ty, 6, 0.5);
  return (
    <g>
      <line x1={sx} y1={sy} x2={lx} y2={ly} stroke={color} strokeWidth={1.5} strokeLinecap="round" />
      <path d={head} fill={color} />
    </g>
  );
}

const LIQUID_PTS: [number, number][] = [
  [17, 247], [40, 246], [63, 248], [86, 246], [108, 247],
  [28, 228], [52, 227], [75, 229], [98, 227],
  [16, 208], [39, 210], [63, 207], [87, 210], [109, 208],
  [27, 190], [51, 188], [75, 191], [99, 189],
];

const GAS_PTS: [number, number, number][] = [
  [28, 114, 25],
  [96, 118, 120],
  [26, 174, -35],
  [62, 184, 45],
  [100, 176, 82],
  [28, 234, -55],
  [92, 236, -160],
];

/** Partículas que vibran (sólido), se deslizan (líquido) o vuelan (gas). Posiciones fijas, sin solapes. */
function Particles({
  x,
  kind,
  speed,
  arrowColor = C.derivative,
  tint,
  mirror = false,
}: {
  x: number;
  kind: "s" | "l" | "g";
  speed: number;
  arrowColor?: string;
  tint?: string;
  mirror?: boolean;
}) {
  if (kind === "s") {
    const cols = [32, 52, 72, 92];
    const rows = [188, 208, 228, 248];
    const corners: [number, number, -1 | 1][] = [
      [32, 188, -1],
      [92, 188, 1],
      [32, 248, -1],
      [92, 248, 1],
    ];
    return (
      <g>
        <path d={`M${x},86 V252 Q${x},258 ${x + 6},258 H${x + 118} Q${x + 124},258 ${x + 124},252 V86`} fill="none" stroke={C.ink} strokeWidth={2} />
        {rows.map((ry) => (
          <line key={`hr-${ry}`} x1={x + cols[0]} y1={ry} x2={x + cols[3]} y2={ry} stroke={`${C.curve}38`} strokeWidth={1.4} />
        ))}
        {cols.map((cx) => (
          <line key={`vc-${cx}`} x1={x + cx} y1={rows[0]} x2={x + cx} y2={rows[3]} stroke={`${C.curve}38`} strokeWidth={1.4} />
        ))}
        {rows.flatMap((ry) => cols.map((cx) => <Ball key={`${cx}-${ry}`} cx={x + cx} cy={ry} />))}
        {corners.map(([cx, ry, side], idx) => (
          <path
            key={idx}
            d={`M${x + cx + side * 11},${ry - 5} q${side * 4},5 0,10`}
            fill="none"
            stroke={C.derivative}
            strokeWidth={1.2}
            strokeLinecap="round"
          />
        ))}
      </g>
    );
  }
  if (kind === "l") {
    return (
      <g>
        <rect x={x} y={174} width={124} height={84} fill={`${C.curve}12`} />
        <path d={`M${x},174 q31,-4 62,0 t62,0`} fill="none" stroke={`${C.curve}55`} strokeWidth={1.4} />
        <path d={`M${x},86 V252 Q${x},258 ${x + 6},258 H${x + 118} Q${x + 124},258 ${x + 124},252 V86`} fill="none" stroke={C.ink} strokeWidth={2} />
        {LIQUID_PTS.map(([dx, py], i) => (
          <Ball key={i} cx={x + dx} cy={py} />
        ))}
        {[
          [24, 179, 14],
          [60, 178, -14],
          [94, 179, 14],
        ].map(([dx, py, span], i) => (
          <path key={i} d={`M${x + dx},${py} q${span / 2},-4 ${span},0`} fill="none" stroke={C.derivative} strokeWidth={1.3} strokeLinecap="round" />
        ))}
      </g>
    );
  }
  const len = Math.round(18 * speed);
  return (
    <g>
      <rect x={x} y={86} width={124} height={172} rx={6} fill={tint ?? `${C.curve}08`} stroke={C.ink} strokeWidth={2} />
      <rect x={x - 3} y={80} width={130} height={8} rx={3} fill={`${C.ink}22`} stroke={C.ink} strokeWidth={1.6} />
      {GAS_PTS.map(([dx, py, deg], i) => {
        const px = x + (mirror ? 124 - dx : dx);
        const angle = mirror ? 180 - deg : deg;
        return (
          <g key={i}>
            <VecArrow x={px} y={py} angleDeg={angle} len={len} color={arrowColor} />
            <Ball cx={px} cy={py} />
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
    <Notebook lessonId="fq2-08" title="El modelo cinético-molecular" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; un modelo de partículas">Todo está hecho de partículas</PageHeading>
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
                    {(
                      [
                        { kind: "s", label: "sólido", sub: "vibran en su sitio" },
                        { kind: "l", label: "líquido", sub: "se deslizan" },
                        { kind: "g", label: "gas", sub: "vuelan libres" },
                      ] as const
                    ).map(({ kind, label, sub }, i) => (
                      <g key={kind} opacity={beat >= i ? 1 : 0.2}>
                        <Particles x={20 + i * 155} kind={kind} speed={1} />
                        <text x={82 + i * 155} y={286} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.ink}>
                          {label}
                        </text>
                        <text x={82 + i * 155} y={304} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {sub}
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
              <PageHeading eyebrow="Explicar; más rápido, más caliente">La temperatura</PageHeading>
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
                    <Particles x={58} kind="g" speed={0.5} arrowColor={C.curve} tint={`${C.curve}0c`} />
                    <Particles x={294} kind="g" speed={1.45} arrowColor={C.derivative} tint={`${C.derivative}0c`} mirror />
                    <text x={120} y={284} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.curve}>
                      frío
                    </text>
                    <text x={120} y={302} textAnchor="middle" fontSize={12} fill={C.muted}>
                      partículas lentas
                    </text>
                    <text x={356} y={284} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.derivative}>
                      caliente
                    </text>
                    <text x={356} y={302} textAnchor="middle" fontSize={12} fill={C.muted}>
                      partículas rápidas
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          const compressed = beat >= 1;
          const pistonX = compressed ? 268 : 364;
          const gasNodes: [number, number, number][] = compressed
            ? [
                [100, 102, 155],
                [172, 102, -75],
                [244, 114, 10],
                [112, 156, -155],
                [186, 162, 22],
                [244, 174, -18],
                [116, 218, 120],
                [214, 218, 52],
              ]
            : [
                [106, 104, 150],
                [198, 110, -72],
                [328, 112, 18],
                [118, 166, -152],
                [226, 164, 30],
                [334, 172, -14],
                [142, 216, 115],
                [276, 216, 56],
              ];
          const impacts: { x1: number; y1: number; x2: number; y2: number; sx: number; sy: number }[] = compressed
            ? [
                { x1: 172, y1: 76, x2: 172, y2: 56, sx: 172, sy: 76 },
                { x1: 76, y1: 156, x2: 56, y2: 156, sx: 76, sy: 156 },
                { x1: 268, y1: 114, x2: 288, y2: 114, sx: 268, sy: 114 },
                { x1: 268, y1: 174, x2: 288, y2: 174, sx: 268, sy: 174 },
                { x1: 116, y1: 244, x2: 116, y2: 262, sx: 116, sy: 244 },
                { x1: 214, y1: 244, x2: 214, y2: 262, sx: 214, sy: 244 },
              ]
            : [
                { x1: 198, y1: 76, x2: 198, y2: 58, sx: 198, sy: 76 },
                { x1: 76, y1: 166, x2: 58, y2: 166, sx: 76, sy: 166 },
                { x1: 364, y1: 112, x2: 382, y2: 112, sx: 364, sy: 112 },
              ];
          return (
            <>
              <PageHeading eyebrow="Explicar; choques contra las paredes">La presión de un gas</PageHeading>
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
                    <rect x={76} y={76} width={pistonX - 76} height={168} fill={`${C.curve}0a`} />
                    <path d="M396,76 H76 V244 H396" fill="none" stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
                    <rect x={pistonX} y={78} width={14} height={164} rx={2} fill={`${C.ink}28`} stroke={C.ink} strokeWidth={1.8} />
                    <rect x={pistonX + 14} y={154} width={44} height={12} rx={3} fill={`${C.ink}18`} stroke={C.ink} strokeWidth={1.6} />
                    {compressed && (
                      <g>
                        <line x1={390} y1={134} x2={346} y2={134} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
                        <path d={arrowHeadPath(390, 134, 338, 134, 8, 0.5)} fill={C.ink} />
                      </g>
                    )}
                    {gasNodes.map(([px, py, deg], i) => (
                      <g key={i}>
                        <VecArrow x={px} y={py} r={7} angleDeg={deg} len={compressed ? 20 : 15} color={C.derivative} />
                        <Ball cx={px} cy={py} r={7} />
                      </g>
                    ))}
                    {impacts.map(({ x1, y1, x2, y2, sx, sy }, i) => {
                      const dx = x2 - x1;
                      const dy = y2 - y1;
                      const len = Math.hypot(dx, dy) || 1;
                      const lx = x2 - (dx / len) * 4;
                      const ly = y2 - (dy / len) * 4;
                      return (
                        <g key={i}>
                          <circle cx={sx} cy={sy} r={3.5} fill={C.derivative} fillOpacity={0.35} />
                          <line x1={x1} y1={y1} x2={lx} y2={ly} stroke={C.derivative} strokeWidth={2} strokeLinecap="round" />
                          <path d={arrowHeadPath(x1, y1, x2, y2, 6, 0.5)} fill={C.derivative} />
                        </g>
                      );
                    })}
                    <text x={240} y={282} textAnchor="middle" fontSize={14} fill={compressed ? C.derivative : C.muted}>
                      {compressed ? "menos volumen → más choques por segundo → mayor presión" : "choques contra las paredes = presión"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Lee en kelvin</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un gas está a 300 K. Sube o baja la columna del termómetro hasta esa temperatura.</p>
                <p className="nb-caption">Agarra el extremo de la columna y muévelo con el ratón o las flechas del teclado. A la izquierda la escala está en °C; a la derecha, en kelvin.</p>
                <Formula tex={`${state.temp}\\ ^{\\circ}\\text{C} = ${toKelvin(state.temp)}\\ \\text{K}`} />
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: termómetro con escala Celsius y Kelvin">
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
                  <g transform="translate(12 65) scale(.8)">
                    <Particles x={0} kind="g" speed={Math.sqrt((state.temp + 273) / 300)} />
                  </g>
                  <g transform={`translate(0 ${TY(state.temp)})`} pointerEvents="none">
                    <path d="M116 0 H180 M216 0 H232 M248 0 H264 M302 0 H318" stroke={C.muted} strokeDasharray="4 3" />
                    <rect x={120} y={-13} width={60} height={26} rx={6} fill={C.curve} />
                    <rect x={318} y={-13} width={64} height={26} rx={6} fill={C.secant} />
                    <g fill="#fff" textAnchor="middle" fontSize={14}>
                      <text x={150} y={5}>{state.temp} °C</text>
                      <text x={350} y={5}>{toKelvin(state.temp)} K</text>
                    </g>
                  </g>
                  <Agarre x={240} y={TY(state.temp)} label={`Columna en ${state.temp} grados Celsius`}
                    onMove={(_, y) => {
                      const temp = Math.max(C0, Math.min(C1, Math.round(C0 + (270 - y) / 1.4)));
                      setState((s) => s.temp === temp ? s : { temp, checked: false });
                    }}
                    onStep={(d) => setState((s) => ({ temp: Math.max(C0, Math.min(C1, s.temp + d)), checked: false }))}>
                    <path d="M-8 0 L0 -5 L8 0 L0 5 Z" fill={C.derivative} stroke={C.ink} />
                  </Agarre>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

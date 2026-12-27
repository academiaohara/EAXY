"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { hexes } from "./aleaciones";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 03 Materiales no férreos y ciclo de utilización · 3. Materiales cerámicos. */

export const MOULDS = [80, 90, 100, 110] as const;
export const MINUTES = [4, 9, 16, 25] as const;
export const KILN = [
  { t: 900, shrink: 0.05 },
  { t: 1250, shrink: 0.15 },
  { t: 1500, shrink: 0.18 },
] as const;
const CUP = 85;
const WALL = 4;
export type Slip = { mould: number; time: number; kiln: number };
/** Pared que se pega al yeso, en mm: crece con la raíz del tiempo. */
export const wall = (time: number) => Math.sqrt(MINUTES[time]);
export const fired = (s: Slip) => MOULDS[s.mould] * (1 - KILN[s.kiln].shrink);

export function checkCup(s: Slip) {
  const w = wall(s.time);
  const d = fired(s);
  if (w !== WALL) return { ok: false, message: `En ${MINUTES[s.time]} min, el yeso forma una pared de ${w} mm. ${w < WALL ? "Es demasiado fina" : "Es demasiado gruesa"}: tenía que ser de ${WALL} mm antes de cocer.` };
  if (s.kiln === 0) return { ok: false, message: "A 900 °C los granos apenas se unen. La taza queda porosa y el café la cala." };
  if (s.kiln === 2) return { ok: false, message: "A 1500 °C se forma demasiado vidrio. La taza se ablanda y se hunde por su propio peso." };
  if (d !== CUP) return { ok: false, message: `Al cocer se cierran los poros y la taza encoge un 15 %. De un molde de ${MOULDS[s.mould]} mm sale una taza de ${n(d, 1)} mm.` };
  return { ok: true, message: "El molde es mayor que la taza porque, al cerrarse los poros, encoge un 15 %: de 100 a 85 mm. A 1250 °C un poco de vidrio rellena los huecos." };
}

type State = Slip & { checked: boolean };
const INITIAL: State = { mould: 0, time: 0, kiln: 0, checked: false };

const CLAY = "#e8c9a0";
const CLAY_EDGE = "#8a5a2b";

/** Mueve un vértice de la malla siempre lo mismo, para que las celdas vecinas sigan unidas. */
const shake = (d: string, k: number) =>
  d.replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, a: string, b: string) => {
    const [x, y] = [Math.round(Number(a)), Math.round(Number(b))];
    return `${q(Number(a) + k * Math.sin(x * 1.7 + y * 2.9))},${q(Number(b) + k * Math.cos(x * 2.3 - y * 1.1))}`;
  });

function NatureScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un cerámico aguanta a compresión y se rompe a tracción" : "Red ordenada de un cristal y red desordenada de un vidrio"}>
      {() =>
        beat === 0 ? (
          <>
            <g fill={CLAY} stroke={CLAY_EDGE} strokeWidth={2.2} strokeLinejoin="round" pointerEvents="none">
              <rect x={76} y={104} width={96} height={96} />
              <path d="M276,120 H342 L334,138 L346,152 L336,170 L342,184 H276 Z" />
              <path d="M424,120 H356 L348,138 L360,152 L350,170 L356,184 H424 Z" />
            </g>
            <ForceArrow x1={124} y1={48} x2={124} y2={98} color={TPAL.ok} width={5} />
            <ForceArrow x1={124} y1={256} x2={124} y2={206} color={TPAL.ok} width={5} />
            <ForceArrow x1={270} y1={152} x2={232} y2={152} color={TPAL.warn} width={5} />
            <ForceArrow x1={430} y1={152} x2={468} y2={152} color={TPAL.warn} width={5} />
            <T x={124} y={290} size={21} bold color={TPAL.ok}>
              aguanta
            </T>
            <T x={350} y={226} size={21} bold color={TPAL.warn}>
              se rompe
            </T>
          </>
        ) : (
          <>
            {[0, 11].map((k, i) => (
              <g key={k} fill={i ? TPAL.accentSoft : TPAL.blueprintSoft} stroke={i ? TPAL.accent : TPAL.blueprint} strokeWidth={2.4} strokeLinejoin="round" pointerEvents="none">
                {hexes(122 + i * 236, 142, 22, 2).map((h) => (
                  <path key={h.d} d={k ? shake(h.d, k) : h.d} />
                ))}
              </g>
            ))}
            <T x={122} y={284} size={22} bold color={TPAL.blueprint}>
              cristal: ordenado
            </T>
            <T x={358} y={284} size={22} bold color={TPAL.accent}>
              vidrio: desordenado
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

const LOOSE = [[-34, 34], [-6, 38], [28, 34], [-26, 6], [10, 10], [36, 4], [-4, -18], [-36, -20], [26, -24]] as const;
const grid = (s: number) => [-1, 0, 1].flatMap((r) => [-1, 0, 1].map((c) => [c * s, r * s] as const));
function PowderScene({ beat }: { beat: number }) {
  const steps = [
    { name: "polvo", at: LOOSE, r: 13 },
    { name: "prensado", at: grid(27), r: 13.5 },
    { name: "sinterizado", at: grid(22), r: 15 },
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Del polvo suelto a la pieza sinterizada" : "Tres pasos del moldeo en barbotina"}>
      {() =>
        beat === 0
          ? steps.map((s, k) => {
              const x = 82 + k * 158;
              return (
                <g key={s.name}>
                  <g fill={CLAY} stroke={CLAY_EDGE} strokeWidth={k === 2 ? 0 : 2} pointerEvents="none">
                    {k === 2 && <rect x={x - 37} y={105} width={74} height={74} rx={12} fill={CLAY_EDGE} />}
                    {s.at.map(([a, b]) => (
                      <circle key={`${a},${b}`} cx={x + a} cy={142 + b} r={s.r} />
                    ))}
                    {k === 2 && <path d={`M${x - 36},142 H${x + 36} M${x},106 V178`} stroke="none" />}
                  </g>
                  <T x={x} y={226} size={21} bold>
                    {s.name}
                  </T>
                  <T x={x} y={252} size={18} color={TPAL.muted}>
                    {["suelto", "con poros", "casi sin poros"][k]}
                  </T>
                </g>
              );
            })
          : ["llenar", "vaciar", "desmoldar"].map((name, k) => {
              const x = 82 + k * 158;
              return (
                <g key={name}>
                  <g pointerEvents="none">
                    {k < 2 && <path d={`M${x - 58},84 H${x - 36} V168 H${x + 36} V84 H${x + 58} V192 H${x - 58} Z`} fill={TPAL.stoneLight} stroke={TPAL.stoneStroke} strokeWidth={2} />}
                    {k === 0 && <rect x={x - 36} y={92} width={72} height={76} fill="#f3dfc2" />}
                    <path d={`M${x - 32},88 V164 H${x + 32} V88`} fill="none" stroke={CLAY_EDGE} strokeWidth={k ? 9 : 5} />
                    {k > 0 && <path d={`M${x - 32},89 V164 H${x + 32} V89`} fill="none" stroke={CLAY} strokeWidth={5.4} />}
                  </g>
                  <T x={x} y={228} size={21} bold>
                    {name}
                  </T>
                  <T x={x} y={254} size={18} color={TPAL.muted}>
                    {["el yeso bebe agua", "queda la pared", "y al horno"][k]}
                  </T>
                </g>
              );
            })
      }
    </Lienzo>
  );
}

function CrackScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Grieta de profundidad a con un vértice de radio r" : "Una tensión de 70 llega a 8500 en la punta de la grieta"}>
      {() => (
        <>
          <g pointerEvents="none">
            <rect x={110} y={72} width={270} height={170} fill={CLAY} stroke={CLAY_EDGE} strokeWidth={2.2} />
            <path d="M232,71 L243,138 Q245,146 247,138 L258,71 Z" fill="#ffffff" stroke={CLAY_EDGE} strokeWidth={2.2} strokeLinejoin="round" />
            <path d="M233,71 H257" stroke="#ffffff" strokeWidth={4} />
            <circle cx={245} cy={145} r={13} fill={TPAL.warn} fillOpacity={0.35} />
            <circle cx={245} cy={145} r={6} fill={TPAL.warn} />
          </g>
          {[112, 157, 202].map((y) => (
            <g key={y}>
              <ForceArrow x1={104} y1={y} x2={64} y2={y} color={TPAL.blueprint} width={3.4} />
              <ForceArrow x1={386} y1={y} x2={426} y2={y} color={TPAL.blueprint} width={3.4} />
            </g>
          ))}
          <T x={44} y={164} size={24} bold color={TPAL.blueprint}>
            {beat ? "70" : "σ"}
          </T>
          <T x={446} y={164} size={24} bold color={TPAL.blueprint}>
            {beat ? "70" : "σ"}
          </T>
          <path d="M200,73 V144 M193,73 h14 M193,144 h14" stroke={TPAL.ink} strokeWidth={1.8} pointerEvents="none" />
          <T x={186} y={116} size={21} bold anchor="end">
            {beat ? "2 mm" : "a"}
          </T>
          <T x={245} y={190} size={21} bold color={TPAL.warn}>
            {beat ? "8500" : "radio r"}
          </T>
          {beat > 0 && (
            <T x={245} y={274} size={19} color={TPAL.muted}>
              tensiones en kp/mm²
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function CupScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { mould, time, kiln, checked } = state;
  const ok = checkCup(state).ok;
  const w = wall(time);
  const d = fired(state);
  const half = MOULDS[mould] * 0.62;
  const cup = d * 0.62;
  const goal = CUP * 0.62;
  const t = w * 1.7;
  const cx = 124;
  const melted = kiln === 2;
  return (
    <Lienzo label={`Molde de ${MOULDS[mould]} mm, ${MINUTES[time]} min y horno a ${KILN[kiln].t} °C`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Molde de yeso con barbotina" />
          <g pointerEvents="none">
            <path d={`M${cx - 100},32 H${q(cx - half)} V122 H${q(cx + half)} V32 H${cx + 100} V144 H${cx - 100} Z`} fill={TPAL.stoneLight} stroke={TPAL.stoneStroke} strokeWidth={2} />
            <rect x={q(cx - half)} y={40} width={q(2 * half)} height={82} fill="#f3dfc2" />
            <path d={`M${q(cx - half + t / 2)},40 V${q(122 - t / 2)} H${q(cx + half - t / 2)} V40`} fill="none" stroke={CLAY_EDGE} strokeWidth={q(t)} />
          </g>
          <T x={cx} y={88} size={15} bold color={CLAY_EDGE}>
            {`pared: ${w} mm`}
          </T>
          <Caption x={14} y={172} text="Taza cocida" />
          {checked && (
            <path
              d={melted ? `M${q(cx - cup - 6)},222 Q${q(cx - cup + 10)},250 ${q(cx - cup - 4)},266 H${q(cx + cup + 4)} Q${q(cx + cup - 10)},244 ${q(cx + cup + 8)},214` : `M${q(cx - cup + t / 2)},192 V${q(266 - t / 2)} H${q(cx + cup - t / 2)} V192`}
              fill="none"
              stroke={ok ? TPAL.ok : TPAL.warn}
              strokeWidth={q(t)}
              strokeDasharray={kiln === 0 ? "3 2" : undefined}
              strokeLinejoin="round"
              pointerEvents="none"
            />
          )}
          <path d={`M${q(cx - goal)},192 V266 H${q(cx + goal)} V192`} fill="none" stroke={TPAL.accent} strokeWidth={2} strokeDasharray="6 4" pointerEvents="none" />
          <T x={cx} y={228} size={17} bold color={TPAL.accent}>
            {checked ? "" : "85 mm"}
          </T>
          <T x={cx} y={292} size={17} bold color={TPAL.muted}>
            {checked ? (melted ? "se ha hundido" : `sale de ${n(d, 1)} mm`) : "tamaño pedido"}
          </T>
          <Mandos
            filas={[
              ["Molde; mm", "molde", MOULDS.map(String), mould, (v) => change({ mould: v })],
              ["Tiempo en el molde; min", "tiempo", MINUTES.map(String), time, (v) => change({ time: v })],
              ["Horno; °C", "horno", KILN.map((k) => String(k.t)), kiln, (v) => change({ kiln: v })],
            ]}
            title="Taza"
            rows={[
              ["Pared cruda: 4 mm", checked ? `${w} mm` : "sin probar", mark(checked, w === WALL)],
              ["Impermeable", checked ? (kiln === 0 ? "cala" : "sí") : "sin probar", mark(checked, kiln > 0)],
              ["85 mm y derecha", checked ? (melted ? "hundida" : `${n(d, 1)} mm`) : "sin probar", mark(checked, !melted && d === CUP)],
            ]}
            badge={checked ? (ok ? "taza aceptada" : "taza rechazada") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "cerámicas y vidrios",
    title: "Duros, pero frágiles",
    say: "Un cerámico casi no se deforma: aguanta o se rompe.",
    doubt: ["¿Para qué se añade óxido de sodio al vidrio?", "Para romper la red de sílice. Así el vidrio es menos viscoso y funde a unos 800 °C en lugar de a 1720."],
    steps: [
      <p key="a">Los <strong>cerámicos</strong> unen metales y no metales con enlaces iónicos y covalentes. Son duros, aislantes y resisten mucho calor, pero no se deforman antes de romperse.</p>,
      <p key="b">Un <strong>vidrio</strong> es un sólido que no ha llegado a cristalizar. Su base suele ser la sílice, SiO₂, y sus átomos quedan desordenados como en un líquido.</p>,
    ],
    scene: (beat) => <NatureScene beat={beat} />,
  },
  {
    eyebrow: "dar forma",
    title: "Del polvo a la pieza",
    say: "Al cerrarse los poros, la pieza encoge. Hay que contar con ello al hacer el molde.",
    doubt: ["¿Y la porcelana?", "Además de sinterizar, vitrifica: parte del material se vuelve líquido y rellena los poros al enfriar."],
    steps: [
      <p key="a">El polvo se prensa y se calienta sin que llegue a fundir. En la <strong>sinterización</strong>, los granos se sueldan entre sí por difusión.</p>,
      <p key="b">La <strong>barbotina</strong> es arcilla con agua. Se vierte en un molde de yeso, que absorbe el agua y deja una pared pegada. El resto se escurre.</p>,
    ],
    scene: (beat) => <PowderScene beat={beat} />,
  },
  {
    eyebrow: "rotura frágil",
    title: "Una grieta diminuta",
    say: "La tensión se concentra en la punta de la grieta. Cuanto más afilada, peor.",
    steps: [
      <div key="a">
        <p>En la punta de una <strong>grieta</strong>, la tensión es mucho mayor que en el resto de la pieza.</p>
        <Formula tex="\sigma_{\text{máx}}=2\,\sigma\sqrt{\frac{a}{r}}" />
      </div>,
      <div key="b">
        <p>Con 2&nbsp;mm de profundidad y un radio de 0,00054&nbsp;mm, la tensión se multiplica por 122.</p>
        <Note tone="purple">Ese radio es menor que una micra: la grieta no se ve.</Note>
      </div>,
    ],
    scene: (beat) => <CrackScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "barbotina",
  title: "Una taza de 85 mm",
  say: "Lo que sale del molde todavía no es la taza: falta el horno.",
  pista: "Elige antes el horno. Cuando sepas cuánto encoge, busca el molde.",
  lead: <>Fabrica una taza de 85&nbsp;mm de diámetro que no deje pasar el café. La pared debe medir 4&nbsp;mm antes de cocerla.</>,
  hint: "La pared, en mm, es la raíz cuadrada de los minutos. Al cocer, encoge un 5 % a 900 °C, un 15 % a 1250 °C y un 18 % a 1500 °C.",
  action: "Cocer la taza",
  scene: (state, change) => <CupScene state={state} change={change} />,
};

export default function L26Ceramicos() {
  return <Leccion2 id="tec2b-26" title="Materiales cerámicos" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { mould: 4, time: 4, kiln: 3 })} check={checkCup} hojas={HOJAS} reto={RETO} />;
}

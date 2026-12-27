"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, Press, n } from "../tec3/piezas";
import { EjesPlano, Laminas, Linea, Zona, en, hexes, type Plano, type Punto } from "./aleaciones";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 02 Aleaciones. Diagramas de equilibrio · 6. Aleaciones eutécticas. */

/** Diagrama A-B de ejemplo: A funde a 900 °C, B a 700 °C y la eutéctica (60 % de B) a 500 °C. */
export const EUT = 60;
export const OPTIONS = [30, 45, 60, 70, 80, 90] as const;
/** Fracción de cristales primarios (positiva si son de A, negativa si son de B). */
export const primary = (c: number) => (c <= EUT ? (EUT - c) / EUT : -(c - EUT) / (100 - EUT));
/** Granos primarios de cada 12 que se ven en las dos muestras. */
export const SAMPLES = [
  { name: "M", grains: 3, metal: "A" },
  { name: "N", grains: 6, metal: "B" },
] as const;
const wanted = (k: number) => (SAMPLES[k].metal === "A" ? 1 : -1) * (SAMPLES[k].grains / 12);
export type Pair = { m: number; n: number };
export const hit = (k: number, option: number) => Math.abs(primary(OPTIONS[option]) - wanted(k)) < 0.001;

export function checkSamples(s: Pair) {
  const picked = [s.m, s.n];
  const bad = picked.findIndex((o, k) => !hit(k, o));
  if (bad < 0) return { ok: true, message: "M tiene un 45 % de B: le falta un cuarto del camino hasta el 60 %. N tiene un 80 %: está a mitad de camino entre el 60 % y B puro." };
  const { name, metal, grains } = SAMPLES[bad];
  const c = OPTIONS[picked[bad]];
  const p = primary(c);
  if (p === 0) return { ok: false, message: `Con un ${EUT} % de B todo es eutéctico. En la muestra ${name} hay ${grains} granos de ${metal} entre 12.` };
  if (p > 0 !== (metal === "A")) return { ok: false, message: `Con un ${c} % de B, los primeros cristales son de ${p > 0 ? "A" : "B"}. En la muestra ${name} son de ${metal}: la aleación está al otro lado del punto eutéctico.` };
  return { ok: false, message: `Con un ${c} % de B, los cristales de ${metal} serían el ${n(Math.abs(p) * 100, 1)} %. En la muestra ${name} son ${grains} de 12, el ${(grains / 12) * 100} %.` };
}

type State = Pair & { sel: number; checked: boolean };
const INITIAL: State = { sel: 0, m: 2, n: 2, checked: false };

const TOP: Punto[] = [[0, 900], [EUT, 500], [100, 700]];
const COLOR = { A: "#4b6a9b", B: TPAL.copperMid } as const;
/** Diagrama con insolubilidad total en sólido. */
function Uve({ p }: { p: Plano }) {
  return (
    <g pointerEvents="none">
      <Zona p={p} pts={[...TOP, [100, p.y1], [0, p.y1]]} fill={TPAL.copperLight} />
      <Zona p={p} pts={[[0, 900], [EUT, 500], [0, 500]]} fill={TPAL.accentSoft} />
      <Zona p={p} pts={[[100, 700], [EUT, 500], [100, 500]]} fill={TPAL.accentSoft} />
      <Zona p={p} pts={[[0, 500], [100, 500], [100, p.y0], [0, p.y0]]} fill={TPAL.blueprintSoft} />
      <Linea p={p} pts={TOP} color={TPAL.copperMid} />
      <Linea p={p} pts={[[0, 500], [100, 500]]} color={TPAL.blueprint} />
    </g>
  );
}

/** Doce granos: los primeros `grains` (repartidos) son primarios de `metal`; el resto, eutéctico. */
const MIX = [5, 3, 8, 0, 10, 6, 2, 9, 4, 11, 1, 7];
function Muestra({ x, y, s, grains, metal }: { x: number; y: number; s: number; grains: number; metal: "A" | "B" }) {
  const w = s * Math.sqrt(3);
  return (
    <g pointerEvents="none">
      {Array.from({ length: 12 }, (_, k) => {
        const r = Math.floor(k / 4);
        const cx = q(x + w * ((k % 4) + 0.5 + (r % 2) / 2));
        const cy = q(y + s * (1 + r * 1.5));
        const first = MIX.indexOf(k) < grains;
        return (
          <g key={k}>
            <path d={hexes(cx, cy, s, 0)[0].d} fill={first ? COLOR[metal] : TPAL.steelLight} stroke={TPAL.ink} strokeWidth={1.6} />
            {!first && <Laminas x={cx} y={cy} s={s} tilt={(k * 47) % 180} />}
          </g>
        );
      })}
    </g>
  );
}

const BIG: Plano = { x: 66, y: 256, w: 370, h: 214, x0: 0, x1: 100, y0: 400, y1: 950 };

function CoolScene({ beat }: { beat: number }) {
  const curves = [
    ["30 % de B", "M40,60 L58,134 L106,206 H136 L154,250", TPAL.accent],
    ["60 % de B", "M184,60 L232,206 H290 L306,250", TPAL.copperDark],
    ["80 % de B", "M334,60 L360,170 L392,206 H424 L442,250", TPAL.blueprint],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Tres curvas de enfriamiento que acaban a 500 °C" : "Diagrama eutéctico formado con esas curvas"}>
      {() =>
        beat === 0 ? (
          <>
            <path d="M28,40 V262 H456" fill="none" stroke={TPAL.ink} strokeWidth={2.4} pointerEvents="none" />
            <path d="M28,206 H456" stroke={TPAL.steelDark} strokeWidth={1.6} strokeDasharray="5 5" pointerEvents="none" />
            {curves.map(([name, d, color], k) => (
              <g key={name}>
                <path d={d} fill="none" stroke={color} strokeWidth={4} strokeLinejoin="round" pointerEvents="none" />
                <T x={98 + k * 146} y={286} size={18} bold color={color}>
                  {name}
                </T>
              </g>
            ))}
            <T x={454} y={196} size={17} bold anchor="end">
              500 °C
            </T>
            <T x={22} y={28} size={17} bold anchor="start">
              temperatura
            </T>
            <T x={456} y={312} size={17} bold anchor="end">
              tiempo
            </T>
          </>
        ) : (
          <>
            <Uve p={BIG} />
            <EjesPlano p={BIG} xs={[0, 60, 100]} ys={[500, 700, 900]} xName="% de B" yName="°C" />
            <circle cx={en(BIG, 60, 500)[0]} cy={en(BIG, 60, 500)[1]} r={7} fill={TPAL.warn} pointerEvents="none" />
            <T x={en(BIG, 60, 500)[0]} y={en(BIG, 60, 500)[1] + 27} size={19} bold color={TPAL.warn}>
              eutéctico
            </T>
            <T x={270} y={94} size={19} bold color={TPAL.copperDark}>
              líquido
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function FieldsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Zonas del diagrama eutéctico" : "Aleaciones hipoeutéctica, eutéctica e hipereutéctica"}>
      {() =>
        beat === 0 ? (
          <>
            <Uve p={BIG} />
            <EjesPlano p={BIG} xs={[0, 60, 100]} ys={[500]} xName="% de B" yName="°C" />
            <T x={270} y={94} size={19} bold color={TPAL.copperDark}>
              líquido
            </T>
            <T x={72} y={200} size={17} bold color={TPAL.accent} anchor="start">
              A + líquido
            </T>
            <T x={432} y={200} size={17} bold color={TPAL.accent} anchor="end">
              B + líq.
            </T>
            <T x={250} y={242} size={18} bold color={TPAL.blueprint}>
              cristales de A y de B
            </T>
          </>
        ) : (
          (
            [
              ["hipoeutéctica", "A primero", 6, "A"],
              ["eutéctica", "todo a la vez", 0, "A"],
              ["hipereutéctica", "B primero", 6, "B"],
            ] as const
          ).map(([name, sub, g, metal], k) => (
            <g key={name}>
              <Muestra x={16 + k * 154} y={84} s={18} grains={g} metal={metal} />
              <T x={86 + k * 154} y={210} size={20} bold color={k === 1 ? TPAL.warn : metal === "A" ? COLOR.A : TPAL.copperDark}>
                {name}
              </T>
              <T x={86 + k * 154} y={238} size={18}>
                {sub}
              </T>
            </g>
          ))
        )
      }
    </Lienzo>
  );
}

function AmountScene({ beat }: { beat: number }) {
  const [x, y] = en(BIG, 30, 600);
  const x45 = en(BIG, 45, 600)[0];
  const [x60, y5] = en(BIG, 60, 500);
  return (
    <Lienzo label={beat === 0 ? "Isoterma de 600 °C en una aleación con un 30 % de B" : "Palanca justo por debajo de 500 °C"}>
      {() => (
        <>
          <Uve p={BIG} />
          <EjesPlano p={BIG} xs={beat ? [0, 30, 60, 100] : [0, 30, 45, 100]} ys={beat ? [500] : [600]} xName="% de B" yName="°C" />
          <g pointerEvents="none">
            <path d={`M${x},${BIG.y} V${BIG.y - BIG.h}`} stroke={TPAL.ink} strokeWidth={1.8} strokeDasharray="6 4" />
            {beat === 0 ? (
              <>
                <path d={`M${BIG.x},${y} H${x}`} stroke={TPAL.copperMid} strokeWidth={8} />
                <path d={`M${x},${y} H${x45}`} stroke={COLOR.A} strokeWidth={8} />
                <path d={`M${x45},${y} V${BIG.y}`} stroke={TPAL.accent} strokeWidth={1.6} strokeDasharray="4 4" />
                <circle cx={x} cy={y} r={7} fill={TPAL.ink} />
              </>
            ) : (
              <>
                <path d={`M${BIG.x},${y5 + 5} H${x}`} stroke={TPAL.warn} strokeWidth={8} />
                <path d={`M${x},${y5 + 5} H${x60}`} stroke={COLOR.A} strokeWidth={8} />
                <circle cx={x} cy={y5 + 5} r={7} fill={TPAL.ink} />
              </>
            )}
          </g>
          {beat === 0 ? (
            <g>
              <T x={(BIG.x + x) / 2} y={y - 12} size={18} bold color={TPAL.copperDark}>
                líquido
              </T>
              <T x={x + 30} y={y + 24} size={18} bold color={COLOR.A}>
                A
              </T>
            </g>
          ) : (
            <g>
              <T x={(BIG.x + x) / 2} y={y5 + 30} size={18} bold color={TPAL.warn}>
                eutéctico
              </T>
              <T x={(x60 + x) / 2} y={y5 + 30} size={18} bold color={COLOR.A}>
                A primario
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

const MAP: Plano = { x: 46, y: 240, w: 250, h: 196, x0: 0, x1: 100, y0: 400, y1: 950 };
const TINT = [TPAL.accent, TPAL.ok] as const;
function MatchScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { sel, checked } = state;
  const picked = [state.m, state.n];
  const ok = checkSamples(state).ok;
  return (
    <Lienzo label={`Muestra M en el ${OPTIONS[state.m]} % de B y muestra N en el ${OPTIONS[state.n]} %`}>
      {() => (
        <>
          <Uve p={MAP} />
          <EjesPlano p={MAP} xs={[]} ys={[500, 700, 900]} xName="% de B" yName="°C" />
          {picked.map((o, k) => {
            const x = en(MAP, OPTIONS[o], 400)[0] + (state.m === state.n ? (k ? 3 : -3) : 0);
            const color = !checked ? TINT[k] : hit(k, o) ? TPAL.ok : TPAL.warn;
            return (
              <g key={k}>
                <path d={`M${x},${MAP.y} V${MAP.y - MAP.h}`} stroke={color} strokeWidth={3} pointerEvents="none" />
                <T x={x + (state.m === state.n ? (k ? 6 : -6) : 0)} y={MAP.y - MAP.h - 6} size={17} bold color={color}>
                  {SAMPLES[k].name}
                </T>
              </g>
            );
          })}
          {OPTIONS.map((c, k) => {
            const x = en(MAP, c, 400)[0];
            const on = picked[sel] === k;
            return (
              <Press key={c} label={`composición: ${c} % de B`} onPress={() => change(sel ? { n: k } : { m: k })} pressed={on}>
                <rect x={x - 12} y={MAP.y - MAP.h} width={24} height={MAP.h + 22} fill="transparent" />
                <circle cx={x} cy={MAP.y} r={7} fill={on ? TINT[sel] : "#ffffff"} stroke={TINT[sel]} strokeWidth={2.2} />
                <T x={x} y={MAP.y + 23} size={13} bold color={on ? TINT[sel] : TPAL.muted}>
                  {String(c)}
                </T>
              </Press>
            );
          })}
          {SAMPLES.map((sample, k) => {
            const y = 34 + k * 122;
            const good = hit(k, picked[k]);
            const edge = !checked ? (sel === k ? TINT[k] : TPAL.panelBorder) : good ? TPAL.ok : TPAL.warn;
            return (
              <Press key={sample.name} label={`muestra ${sample.name}`} onPress={() => change({ sel: k })} pressed={sel === k}>
                <rect x={322} y={y} width={146} height={112} rx={8} fill={sel === k ? TPAL.accentSoft : "#ffffff"} stroke={edge} strokeWidth={sel === k ? 2.6 : 1.6} />
                <T x={332} y={y + 21} size={18} bold color={TINT[k]} anchor="start">
                  {`Muestra ${sample.name}`}
                </T>
                <Muestra x={336} y={y + 30} s={15} grains={sample.grains} metal={sample.metal} />
              </Press>
            );
          })}
          <g pointerEvents="none">
            <rect x={14} y={292} width={13} height={13} fill={COLOR.A} stroke={TPAL.ink} />
            <rect x={98} y={292} width={13} height={13} fill={COLOR.B} stroke={TPAL.ink} />
            <rect x={182} y={292} width={13} height={13} fill={TPAL.steelLight} stroke={TPAL.ink} />
            <path d="M184,296 h9 M184,301 h9" stroke={TPAL.steelStroke} strokeWidth={1.6} />
          </g>
          <Caption x={32} y={302} text="A puro" />
          <Caption x={116} y={302} text="B puro" />
          <Caption x={200} y={302} text="eutéctico" />
          {checked && <Badge x={395} y={298} text={ok ? "las dos coinciden" : "no coinciden"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "insolubles en sólido",
    title: "Todas acaban a la misma temperatura",
    say: "En líquido se mezclan. Al solidificar, cada metal forma sus propios cristales.",
    doubt: ["¿Para qué se usa?", "Para fundir piezas y para soldar: funde a la temperatura más baja, llena bien el molde y queda homogénea."],
    steps: [
      <p key="a">Dos metales pueden ser solubles en líquido e <strong>insolubles</strong> en sólido. Empiezan a solidificar a temperaturas distintas, pero todas las mezclas terminan a la misma.</p>,
      <p key="b">La aleación <strong>eutéctica</strong> es la que funde a menor temperatura. Solidifica de golpe, como un metal puro.</p>,
    ],
    scene: (beat) => <CoolScene beat={beat} />,
  },
  {
    eyebrow: "a cada lado",
    title: "Quién cristaliza primero",
    say: "Hipo significa por debajo e hiper, por encima: aquí, del contenido de B de la eutéctica.",
    steps: [
      <p key="a">A la izquierda del punto eutéctico aparecen primero cristales de A. A la derecha, de B. Son los cristales <strong>primarios</strong>.</p>,
      <p key="b">El líquido que queda llega siempre a la composición eutéctica y solidifica en <strong>láminas</strong> finas de A y B.</p>,
    ],
    scene: (beat) => <FieldsScene beat={beat} />,
  },
  {
    eyebrow: "cantidades",
    title: "Cuánto es eutéctico",
    say: "Es la misma palanca de antes. Lo único que cambia es dónde están los extremos.",
    steps: [
      <div key="a">
        <p>A 600&nbsp;°C, una aleación con un 30&nbsp;% de B tiene cristales de A y un líquido con un 45&nbsp;%.</p>
        <Formula tex="W_L=\frac{30-0}{45-0}\approx 0{,}667" />
      </div>,
      <div key="b">
        <p>Al llegar a 500&nbsp;°C, el líquido tiene un 60&nbsp;% de B y se vuelve eutéctico.</p>
        <Formula tex="W_E=\frac{30}{60}=0{,}5" />
        <Note tone="purple">La otra mitad son los cristales de A que ya había.</Note>
      </div>,
    ],
    scene: (beat) => <AmountScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "microscopio",
  title: "Del microscopio al diagrama",
  say: "Los granos lisos son los que cristalizaron primero. Los rayados son eutéctico.",
  pista: "Mira primero de qué metal son los granos lisos: eso dice el lado. Después cuenta cuántos hay de cada 12.",
  lead: <>Dos muestras ya frías del mismo sistema A-B se ven al microscopio. Cuenta sus granos y sitúa cada una en su composición del diagrama.</>,
  hint: "Pulsa una muestra y después una composición en el eje. Cada grano representa la misma masa.",
  action: "Comparar",
  scene: (state, change) => <MatchScene state={state} change={change} />,
};

export default function L21Eutectico() {
  return <Leccion2 id="tec2b-21" title="Aleaciones eutécticas" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { sel: 2, m: 6, n: 6 })} check={checkSamples} hojas={HOJAS} reto={RETO} />;
}

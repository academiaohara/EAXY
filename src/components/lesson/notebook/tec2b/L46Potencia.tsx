"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Barras, Mandos } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { EjesPlano, Linea, en, type Plano } from "./aleaciones";
import { Leccion2 } from "./piezas";
import { Bloque, G, Suelo } from "./principios";

/** Tecnología Industrial II · 05 Principios generales de las máquinas · 7. Potencia, resistencias pasivas y rendimiento. */

export const MOTOR = [3, 4, 5.5] as const;
export const DRIVE = [
  { name: "sinfín", eff: 0.5 },
  { name: "correa", eff: 0.75 },
  { name: "engranajes", eff: 0.95 },
] as const;
const [LOAD, RISE, MAX_S, MAX_V] = [600, 10, 20, 0.6];
export type Hoist = { motor: number; drive: number };
/** Potencia útil, en kW, y tiempo de subida, en segundos. */
export const useful = (s: Hoist) => MOTOR[s.motor] * DRIVE[s.drive].eff;
export const time = (s: Hoist) => Math.round((LOAD * G * RISE) / useful(s) / 100) / 10;
export const pace = (s: Hoist) => Math.round((RISE / time(s)) * 100) / 100;

export function checkHoist(s: Hoist) {
  const d = DRIVE[s.drive];
  if (time(s) > MAX_S) return { ok: false, message: `De ${n(MOTOR[s.motor])} kW solo llegan ${n(useful(s))} kW a la cabina, y tarda ${n(time(s))} s. ${d.eff === 0.5 ? "La mitad se queda en el sinfín, en forma de calor." : "Falta potencia en el motor."}` };
  if (pace(s) > MAX_V) return { ok: false, message: `Llegan ${n(useful(s))} kW y sube a ${n(pace(s))} m/s. Sobra potencia: el límite es de ${n(MAX_V)} m/s.` };
  return { ok: true, message: `Subir 600 kg a 10 m son 58,8 kJ. Con 4 · 0,75 = 3 kW útiles se tarda ${n(time(s))} s. El otro kilovatio calienta la correa.` };
}

type State = Hoist & { checked: boolean };
const INITIAL: State = { motor: 0, drive: 0, checked: false };

function PowerScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Dos grúas suben la misma carga en 1 y en 10 minutos" : "Un kilovatio durante una hora es un kilovatio hora"}>
      {() =>
        beat === 0 ? (
          [0, 1].map((k) => {
            const x = 118 + k * 244;
            return (
              <g key={k}>
                <path d={`M${x - 58},238 V44 H${x + 34} M${x - 58},76 L${x - 24},44 M${x + 14},44 V108`} fill="none" stroke={TPAL.copperMid} strokeWidth={5} strokeLinejoin="round" pointerEvents="none" />
                <Bloque x={x + 14} y={152} w={72} h={44} text="1000 kg" size={17} />
                <ForceArrow x1={x + 14} y1={222} x2={x + 14} y2={164} color={TPAL.blueprint} width={k ? 2.6 : 6} />
                <Suelo x1={x - 90} x2={x + 90} y={238} />
                <T x={x} y={270} size={20}>
                  {k ? "10 minutos" : "1 minuto"}
                </T>
                <T x={x} y={305} size={23} bold color={k ? TPAL.muted : TPAL.blueprint}>
                  {k ? "98 W" : "980 W"}
                </T>
              </g>
            );
          })
        ) : (
          <>
            <rect x={90} y={104} width={250} height={130} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.4} pointerEvents="none" />
            <path d="M88,56 V236 H420" fill="none" stroke={TPAL.ink} strokeWidth={2.2} pointerEvents="none" />
            <T x={88} y={42} size={20} bold>
              potencia
            </T>
            <T x={420} y={266} size={20} bold anchor="end">
              tiempo
            </T>
            <T x={78} y={112} size={20} anchor="end">
              1 kW
            </T>
            <T x={338} y={266} size={20}>
              1 h
            </T>
            <T x={215} y={164} size={26} bold color={TPAL.accent}>
              1 kWh
            </T>
            <T x={215} y={200} size={21} bold color={TPAL.accent}>
              3 600 000 J
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

const CHAIN = [["motor térmico", 0.3], ["alternador", 0.95], ["transformador", 0.9], ["motor eléctrico", 0.8], ["reductor", 0.96]] as const;
export const chain = CHAIN.map((_, k) => CHAIN.slice(0, k + 1).reduce((p, [, e]) => p * e, 100));
function LossScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "De 100 J entran, 80 son útiles y 20 se van en calor" : "Lo que queda de 100 tras cinco máquinas en serie"}>
      {() =>
        beat === 0 ? (
          <>
            <g strokeLinejoin="round" pointerEvents="none">
              <path d="M130,90 H350 V72 L392,130 L350,188 V170 H130 Z" fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2.4} />
              <path d="M130,170 H226 C250,170 254,190 254,218 H266 L244,252 L222,218 H234 C234,200 228,190 214,190 H130 Z" fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2.4} />
              <rect x={122} y={90} width={8} height={100} fill={TPAL.blueprint} />
            </g>
            <T x={62} y={132} size={21} bold color={TPAL.blueprint}>
              entran
            </T>
            <T x={62} y={162} size={23} bold color={TPAL.blueprint}>
              100 J
            </T>
            <T x={246} y={138} size={24} bold color={TPAL.ok}>
              útil: 80 J
            </T>
            <T x={284} y={240} size={22} bold color={TPAL.warn} anchor="start">
              rozamiento: 20 J
            </T>
          </>
        ) : (
          <Barras x={164} y={40} w={236} max={100} h={30} gap={50} size={20} rows={[["entrada", 100, "100", TPAL.blueprint], ...CHAIN.slice(0, 5).map(([name], k) => [name, chain[k], n(chain[k], 1), k === 4 ? TPAL.ok : TPAL.steelStroke] as const)]} />
        )
      }
    </Lienzo>
  );
}

/** Coche de 1000 kg: resistencia del aire (C·S = 0,7 m²) y de rodadura (µ = 0,02), en N; v en km/h. */
export const drag = (v: number) => (0.7 / 16) * (v / 3.6) ** 2 * G;
export const rolling = 1000 * G * 0.02;
export const carPower = (v: number) => ((drag(v) + rolling) * v) / 3600;
const V: Plano = { x: 70, y: 252, w: 360, h: 190, x0: 0, x1: 150, y0: 0, y1: 40 };
function CarScene({ beat }: { beat: number }) {
  const [a, b] = [en(V, 60, carPower(60)), en(V, 120, carPower(120))];
  return (
    <Lienzo label={beat === 0 ? "A un coche lo frenan el aire y la rodadura" : "La potencia de un coche según su velocidad"}>
      {() =>
        beat === 0 ? (
          <>
            <Suelo x1={30} x2={450} y={226} />
            <g strokeLinejoin="round" pointerEvents="none">
              <path d="M150,206 V172 L186,164 L214,130 H282 L314,164 L340,172 V206 Z" fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.6} />
              <path d="M200,164 L220,140 H244 V164 Z M252,164 V140 H278 L300,164 Z" fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={2} />
              {[190, 300].map((x) => (
                <circle key={x} cx={x} cy={207} r={17} fill={TPAL.steelStroke} stroke={TPAL.ink} strokeWidth={2} />
              ))}
            </g>
            <ForceArrow x1={436} y1={146} x2={346} y2={146} color={TPAL.warn} width={6} />
            <T x={394} y={124} size={21} bold color={TPAL.warn}>
              aire: 476 N
            </T>
            <ForceArrow x1={394} y1={204} x2={350} y2={204} color={TPAL.copperDark} width={3.6} />
            <T x={394} y={268} size={21} bold color={TPAL.copperDark}>
              rodadura: 196 N
            </T>
            <T x={190} y={104} size={23} bold color={TPAL.blueprint}>
              120 km/h
            </T>
          </>
        ) : (
          <>
            <EjesPlano abierto p={V} xs={[0, 60, 120]} ys={[10, 20, 30, 40]} xName="km/h" yName="kW" size={16} />
            <Linea p={V} pts={Array.from({ length: 31 }, (_, k) => [k * 5, Math.min(40, carPower(k * 5))] as const).filter(([v]) => v <= 145)} color={TPAL.blueprint} width={4} />
            {[a, b].map(([x, y], k) => (
              <circle key={k} cx={x} cy={y} r={7} fill={k ? TPAL.warn : TPAL.ok} pointerEvents="none" />
            ))}
            <T x={a[0] - 6} y={a[1] - 18} size={21} bold color={TPAL.ok}>
              5,3 kW
            </T>
            <T x={b[0] - 14} y={b[1] - 10} size={21} bold color={TPAL.warn} anchor="end">
              22,4 kW
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function HoistScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { motor, drive, checked } = state;
  const ok = checkHoist(state).ok;
  const t = time(state);
  // Altura alcanzada a los 20 s.
  const up = checked ? Math.min(1, MAX_S / t) : 0;
  const y = 262 - up * 142;
  return (
    <Lienzo label={`Montacargas con motor de ${n(MOTOR[motor])} kW y ${DRIVE[drive].name}`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Montacargas" />
          <g strokeLinejoin="round" pointerEvents="none">
            <path d="M60,264 V66 H166 V264 Z" fill="#ffffff" stroke={TPAL.stoneStroke} strokeWidth={3} />
            <rect x={48} y={30} width={64} height={34} rx={4} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2} />
            <circle cx={140} cy={48} r={15} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
            <path d={`M140,64 V${q(y - 46)} L113,${q(y - 46)}`} fill="none" stroke={TPAL.steelStroke} strokeWidth={2.4} />
            <path d="M112,48 H125" stroke={TPAL.steelStroke} strokeWidth={5} />
            <path d="M60,74 H48 M60,262 H48 M54,74 V262" fill="none" stroke={TPAL.muted} strokeWidth={1.8} />
          </g>
          <T x={80} y={53} size={16} bold color={TPAL.blueprint}>
            {`${n(MOTOR[motor])} kW`}
          </T>
          <Bloque x={113} y={y} w={84} h={44} text="600 kg" size={18} />
          <T x={46} y={174} size={17} bold color={TPAL.muted} anchor="end">
            10 m
          </T>
          <T x={164} y={53} size={16} bold color={TPAL.steelStroke} anchor="start">
            {DRIVE[drive].name}
          </T>
          <T x={113} y={294} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {checked ? `llegan ${n(useful(state))} kW` : "cabina abajo"}
          </T>
          <Mandos
            filas={[
              ["Motor; kW", "motor", MOTOR.map((v) => n(v)), motor, (i) => change({ motor: i })],
              ["Transmisión", "transmisión", DRIVE.map((d) => d.name), drive, (i) => change({ drive: i })],
            ]}
            title="Subida"
            rows={[
              ["Tarda 20 s o menos", checked ? `${n(t)} s` : "sin probar", mark(checked, t <= MAX_S)],
              ["Velocidad: hasta 0,6 m/s", checked ? n(pace(state)) : "sin probar", mark(checked, pace(state) <= MAX_V)],
            ]}
            badge={checked ? (ok ? "montacargas listo" : "montacargas rechazado") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "potencia",
    title: "El mismo trabajo, más deprisa",
    say: "El trabajo no dice nada del tiempo. La potencia, sí.",
    doubt: ["¿Y los caballos?", "Un caballo de vapor, CV, son unos 735 W. Un motor de 100 CV da 73,5 kW."],
    steps: [
      <div key="a">
        <p>Las dos grúas suben 1000&nbsp;kg a 6&nbsp;m. La rápida necesita diez veces más <strong>potencia</strong>. Se mide en vatios.</p>
        <Formula tex="P=\frac{W}{t}=F\,v" />
      </div>,
      <p key="b">El <strong>kilovatio hora</strong> es potencia por tiempo. No mide potencia: mide energía, y es lo que se paga en el recibo.</p>,
    ],
    scene: (beat) => <PowerScene beat={beat} />,
  },
  {
    eyebrow: "rendimiento",
    title: "Lo que se queda por el camino",
    say: "Un rendimiento mayor que 1 querría decir que la máquina crea energía.",
    doubt: ["¿Qué son las resistencias pasivas?", "Los esfuerzos que no sirven para nada útil: rozamiento, rigidez de cables, choques, vibraciones y resistencia del aire o del agua."],
    steps: [
      <div key="a">
        <p>El <strong>rendimiento</strong> compara el trabajo útil con el que entra. El resto acaba en calor.</p>
        <Formula tex="\eta=\frac{W_u}{W_m}=\frac{80}{100}=0{,}8" />
      </div>,
      <div key="b">
        <p>En serie, los rendimientos <strong>se multiplican</strong>: cada máquina recibe solo lo que deja la anterior.</p>
        <Formula tex="\eta=0{,}3\cdot 0{,}95\cdot 0{,}9\cdot 0{,}8\cdot 0{,}96" />
        <Note tone="purple">De cada 100 J llegan 19,7.</Note>
      </div>,
    ],
    scene: (beat) => <LossScene beat={beat} />,
  },
  {
    eyebrow: "un coche en llano",
    title: "Correr sale caro",
    say: "A velocidad constante, el motor solo vence lo que frena al coche.",
    steps: [
      <div key="a">
        <p>A un coche de 1000&nbsp;kg lo frenan el <strong>aire</strong> y la <strong>rodadura</strong> de los neumáticos.</p>
        <Formula tex="P=672\cdot 33{,}3\approx 22\,400\ \text{W}" />
      </div>,
      <div key="b">
        <p>La fuerza del aire crece con el <strong>cuadrado</strong> de la velocidad. Su potencia, con el cubo.</p>
        <Note tone="purple">Al doblar la velocidad, el aire pide ocho veces más potencia.</Note>
      </div>,
    ],
    scene: (beat) => <CarScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "montacargas",
  title: "Ni lento ni brusco",
  say: "La potencia que importa es la que llega a la cabina.",
  pista: "Subir la carga son 58,8 kJ. Divide entre 20 s y sabrás la potencia útil mínima.",
  lead: <>Elige el motor y la transmisión para subir 600&nbsp;kg a 10&nbsp;m en 20&nbsp;s o menos, sin pasar de 0,6&nbsp;m/s.</>,
  hint: "Rendimientos: sinfín, 50 %; correa, 75 %; engranajes, 95 %. El motor trabaja siempre a su potencia.",
  action: "Subir la carga",
  scene: (state, change) => <HoistScene state={state} change={change} />,
};

export default function L46Potencia() {
  return <Leccion2 id="tec2b-46" title="Potencia, resistencias pasivas y rendimiento" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { motor: 3, drive: 3 })} check={checkHoist} hojas={HOJAS} reto={RETO} />;
}

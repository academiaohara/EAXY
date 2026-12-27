"use client";

import { Formula, Note } from "../primitives";
import { CurrentFlow, Dot, Motor, TechBattery } from "../tec1/circuitos";
import { Badge, TPAL, useLiveClock } from "../tec1/dibujo-tec";
import { Flecha, Led, Npn, Res } from "../tec3/electronica";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, Press, SpecRow } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Ejes, at, curve, type Marco } from "./electrico";
import { Leccion, type Hoja, type Reto } from "./leccion";

/** Tecnología e Ingeniería I · 04 Sistemas eléctricos · 8. Componentes electrónicos básicos. */

/** Diodos del puente: A–P, B–P, N–A y N–B. `flip` indica que está al revés de como hace falta. */
export type Flips = readonly boolean[];
export type Drive = "adelante" | "atrás" | "corto" | "parado";
/** Qué hace el motor (entre P y N) con el polo positivo en A o, si `reversed`, en B. */
export function bridge(f: Flips, reversed: boolean): Drive {
  const [toP, fromP, toN, fromN] = reversed ? [!f[1], f[0], f[3], !f[2]] : [!f[0], f[1], f[2], !f[3]];
  if ((toP && fromP) || (toN && fromN)) return "corto";
  if (toP && fromN) return "adelante";
  if (toN && fromP) return "atrás";
  return "parado";
}

const WHY: Record<Drive, string> = {
  adelante: "va hacia delante",
  atrás: "va hacia atrás, porque la corriente cruza el motor al revés",
  corto: "hay un cortocircuito: dos diodos seguidos llevan la corriente de un polo al otro sin pasar por el motor",
  parado: "no se mueve, porque algún diodo cierra el paso",
};
export function checkBridge(f: Flips) {
  const r = [bridge(f, false), bridge(f, true)] as const;
  if (r.every((d) => d === "adelante")) return { ok: true, message: "Con la pila de una forma trabajan dos diodos y, con la pila girada, los otros dos. La corriente entra siempre en el motor por arriba, a cambio de perder unos 1,4 V en los dos diodos." };
  const k = r.findIndex((d) => d !== "adelante");
  return { ok: false, message: `Con la pila ${k === 0 ? "al derecho" : "al revés"}, el coche ${r[k] === "corto" ? "no arranca: " : ""}${WHY[r[k]]}.` };
}

type State = { flips: boolean[]; reversed: boolean; checked: boolean };
const INITIAL: State = { flips: [false, false, true, true], reversed: false, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { flips: INITIAL.flips.map((d, k) => (Array.isArray(s.flips) && typeof s.flips[k] === "boolean" ? s.flips[k] : d)), reversed: s.reversed === true, checked: s.checked === true };
};

function DiodeScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  return (
    <Lienzo label={beat === 0 ? "Un diodo deja pasar la corriente hacia la derecha" : "Al revés, el diodo la bloquea"}>
      {() => (
        <>
          <CurrentFlow points={[[50, 90], [330, 90]]} active phase={t} width={3.4} />
          <g transform="translate(190 90) scale(1.9)">
            <Led x={0} y={0} plain />
          </g>
          <T x={400} y={97} size={21} bold color={TPAL.ok}>
            pasa
          </T>
          <T x={190} y={142} size={18} color={TPAL.muted}>
            se queda unos 0,7 V
          </T>
          {beat >= 1 && (
            <g>
              <CurrentFlow points={[[50, 230], [330, 230]]} active={false} width={3.4} color={TPAL.steelDark} />
              <g transform="translate(190 230) scale(1.9)">
                <Led x={0} y={0} rot={180} plain />
              </g>
              <T x={400} y={237} size={21} bold color={TPAL.warn}>
                no pasa
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function LedScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  return (
    <Lienzo label={beat === 0 ? "Un LED rojo se queda con 2 de los 9 voltios" : "La resistencia limita la corriente a 15 miliamperios"}>
      {() => (
        <>
          <CurrentFlow points={[[100, 165], [100, 80], [370, 80], [370, 250], [100, 250], [100, 165]]} active phase={t} width={3} />
          <TechBattery x={100} y={165} />
          <T x={68} y={171} size={20} bold anchor="end">
            9 V
          </T>
          <Res x={235} y={80} />
          <T x={235} y={56} size={20} bold color={TPAL.warn}>
            7 V
          </T>
          <g transform="translate(370 165) scale(1.3)">
            <Led x={0} y={0} rot={90} on />
          </g>
          <T x={328} y={171} size={20} bold anchor="end" color={TPAL.warn}>
            2 V
          </T>
          {beat >= 1 && (
            <T x={235} y={118} size={20} bold color={TPAL.blueprint}>
              470 Ω
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function TransistorScene({ beat }: { beat: number }) {
  const on = beat >= 1;
  const t = useLiveClock(on, 1);
  return (
    <Lienzo label={beat === 0 ? "Transistor sin corriente de base: no conduce" : "Con 0,2 miliamperios en la base pasan 20 por el colector"}>
      {() => (
        <>
          <CurrentFlow points={[[256, 30], [256, 114]]} active={on} phase={t} width={4.6} />
          <CurrentFlow points={[[256, 206], [256, 290]]} active={on} phase={t} width={4.6} />
          <CurrentFlow points={[[80, 160], [194, 160]]} active={on} phase={t} width={2.2} speed={24} />
          <g transform="translate(240 160) scale(1.65)">
            <Npn x={0} y={0} on={on} />
          </g>
          <T x={110} y={146} size={18} bold color={TPAL.accent}>
            base
          </T>
          <T x={274} y={56} size={18} bold anchor="start">
            colector
          </T>
          <T x={274} y={278} size={18} bold anchor="start">
            emisor
          </T>
          <T x={110} y={188} size={20} bold color={TPAL.accent}>
            {on ? "0,2 mA" : "0 mA"}
          </T>
          <T x={274} y={84} size={21} bold anchor="start" color={on ? TPAL.ok : TPAL.muted}>
            {on ? "20 mA" : "0 mA"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

const RC: Marco = { x: 70, y: 250, w: 350, h: 190, xMax: 5, yMax: 10 };

function CapScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un condensador se carga deprisa al principio y despacio al final" : "En un segundo llega al 63 por ciento"}>
      {() => (
        <>
          <Ejes m={RC} xs={[1, 2, 3, 4, 5]} ys={[5, 10]} xName="tiempo (s)" yName="tensión (V)" size={16} />
          <path d={curve(RC, (x) => 10 * (1 - Math.exp(-x)), 0, 5)} stroke={TPAL.blueprint} strokeWidth={4} fill="none" strokeLinejoin="round" />
          {beat >= 1 && (
            <g>
              <path d={`M${at(RC, 1, 0).join(",")} V${at(RC, 1, 6.32)[1]} H${RC.x}`} fill="none" stroke={TPAL.warn} strokeWidth={2.4} strokeDasharray="6 5" />
              <circle cx={at(RC, 1, 0)[0]} cy={at(RC, 1, 6.32)[1]} r={7} fill={TPAL.warn} />
              <T x={at(RC, 1, 0)[0] + 16} y={at(RC, 1, 6.32)[1] + 20} size={20} bold anchor="start" color={TPAL.warn}>
                63 %
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

const O = { x: 124, y: 132, r: 78 };
/** Centro y giro (grados) de cada diodo bien puesto: la flecha va hacia P o sale de N. */
const SPOT = [
  { x: O.x - O.r / 2, y: O.y - O.r / 2, rot: -45 },
  { x: O.x + O.r / 2, y: O.y - O.r / 2, rot: -135 },
  { x: O.x - O.r / 2, y: O.y + O.r / 2, rot: -135 },
  { x: O.x + O.r / 2, y: O.y + O.r / 2, rot: -45 },
] as const;

function BridgeScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { flips, reversed, checked } = state;
  const tests = [bridge(flips, false), bridge(flips, true)] as const;
  const now = tests[reversed ? 1 : 0];
  const ok = checked && checkBridge(flips).ok;
  const moving = checked && (now === "adelante" || now === "atrás");
  const t = useLiveClock(moving, 1);
  const [L, R, U, D] = [O.x - O.r, O.x + O.r, O.y - O.r, O.y + O.r];
  const wire = checked && now === "corto" ? TPAL.warn : TPAL.blueprintDark;
  return (
    <Lienzo label={`Puente de cuatro diodos con la pila ${reversed ? "al revés" : "al derecho"}`}>
      {() => (
        <>
          <Caption x={12} y={26} text="El motor y sus cuatro diodos" />
          <path d={`M${L},${O.y} L${O.x},${U} L${R},${O.y} L${O.x},${D} Z M${O.x},${U} V${D}`} fill="none" stroke={wire} strokeWidth={2.4} strokeLinejoin="round" />
          <path d={`M${L},${O.y} H20 V250 H228 V${O.y} H${R}`} fill="none" stroke={wire} strokeWidth={2.4} strokeLinejoin="round" />
          <g transform={`rotate(${reversed ? 90 : -90} 124 250)`}>
            <rect x={108} y={243} width={32} height={14} fill="#ffffff" />
            <path d="M106,244 h36" stroke={TPAL.warn} strokeWidth={2.6} strokeLinecap="round" />
            <path d="M114,256 h20" stroke={TPAL.ink} strokeWidth={4.6} strokeLinecap="round" />
          </g>
          <T x={reversed ? 144 : 104} y={242} size={17} bold color={TPAL.warn}>
            +
          </T>
          <T x={reversed ? 104 : 144} y={242} size={17} bold color={TPAL.blueprint}>
            −
          </T>
          {[[L, O.y], [R, O.y], [O.x, U], [O.x, D]].map(([x, y]) => (
            <Dot key={`${x}${y}`} x={x} y={y} />
          ))}
          <Motor x={O.x} y={O.y} on={moving} angle={(now === "atrás" ? -1 : 1) * t * 5} />
          {moving && <Flecha x1={O.x + 22} y1={now === "atrás" ? O.y + 15 : O.y - 15} x2={O.x + 22} y2={now === "atrás" ? O.y - 15 : O.y + 15} color={now === "atrás" ? TPAL.warn : TPAL.ok} width={3} head={7} />}
          {SPOT.map((s, k) => (
            <Press key={k} label={`diodo ${k + 1}`} pressed={flips[k]} onPress={() => change({ flips: flips.map((f, i) => (i === k ? !f : f)) })}>
              <circle cx={s.x} cy={s.y} r={21} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.4} />
              <Led x={s.x} y={s.y} rot={s.rot + (flips[k] ? 180 : 0)} plain />
            </Press>
          ))}
          {checked && <Badge x={124} y={288} text={ok ? "siempre hacia delante" : now === "corto" ? "cortocircuito" : now === "adelante" ? "falla con la otra pila" : now === "atrás" ? "marcha atrás" : "parado"} tone={ok ? "ok" : "warn"} />}
          <Fila y={26} title="Ver con la pila" name="pila" options={["al derecho", "al revés"]} active={reversed ? 1 : 0} onPick={(k) => change({ reversed: k === 1 })} />
          <Caption x={256} y={84} text="Prueba con las dos posturas" />
          <SpecRow x={256} y={92} w={206} label="al derecho: adelante" value={checked ? tests[0] : "sin probar"} status={mark(checked, tests[0] === "adelante")} />
          <SpecRow x={256} y={120} w={206} label="al revés: adelante" value={checked ? tests[1] : "sin probar"} status={mark(checked, tests[1] === "adelante")} />
          <T x={359} y={178} size={13} color={TPAL.muted}>
            la corriente sale del +
          </T>
          <T x={359} y={198} size={13} color={TPAL.muted}>
            y debe bajar por el motor
          </T>
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "diodo",
    title: "Un solo sentido",
    say: "La flecha del símbolo señala hacia dónde puede pasar la corriente.",
    steps: [
      <p key="a">El <strong>diodo</strong> conduce en el sentido de su flecha. Al hacerlo se queda con unos 0,7&nbsp;V.</p>,
      <p key="b">En sentido contrario no conduce. Sirve para proteger un aparato o para convertir la alterna en continua.</p>,
    ],
    scene: (beat) => <DiodeScene beat={beat} />,
  },
  {
    eyebrow: "LED",
    title: "La resistencia que lo protege",
    say: "El LED fija su tensión. Todo lo que sobra tiene que caer en la resistencia.",
    steps: [
      <p key="a">Un <strong>LED</strong> rojo se queda con unos 2&nbsp;V. Sin nada más, la corriente se dispararía y lo quemaría.</p>,
      <div key="b">
        <p>Para que pasen 15&nbsp;mA:</p>
        <Formula tex={String.raw`R = \frac{9 - 2}{0{,}015} \approx 467\ \Omega`} />
        <p>Se monta el valor comercial siguiente, 470&nbsp;Ω.</p>
      </div>,
    ],
    scene: (beat) => <LedScene beat={beat} />,
  },
  {
    eyebrow: "transistor",
    title: "Una corriente que manda en otra",
    say: "Con una señal muy débil puedes gobernar una corriente cien veces mayor.",
    doubt: ["¿Crece sin límite?", "No. Cuando el circuito no puede dar más corriente, el transistor está saturado y funciona como un interruptor cerrado."],
    steps: [
      <p key="a">Sin corriente en la base, el <strong>transistor</strong> no conduce. Es un interruptor abierto.</p>,
      <div key="b">
        <p>Con una ganancia de 100:</p>
        <Formula tex={String.raw`I_C = \beta \, I_B = 100 \cdot 0{,}2 = 20\ \text{mA}`} />
      </div>,
    ],
    scene: (beat) => <TransistorScene beat={beat} />,
  },
  {
    eyebrow: "condensador",
    title: "Cargarse lleva un tiempo",
    say: "Cuanto más lleno está, más le cuesta seguir cargándose.",
    steps: [
      <p key="a">El <strong>condensador</strong> almacena carga. A través de una resistencia no se llena de golpe.</p>,
      <div key="b">
        <p>La constante de tiempo indica cuánto tarda en llegar al 63&nbsp;%. Con 10&nbsp;kΩ y 100&nbsp;µF:</p>
        <Formula tex={String.raw`\tau = R \, C = 10^4 \cdot 10^{-4} = 1\ \text{s}`} />
        <Note tone="blue">Tras cinco constantes está casi lleno.</Note>
      </div>,
    ],
    scene: (beat) => <CapScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "un coche de juguete",
  title: "Da igual cómo pongas la pila",
  say: "Sigue la corriente desde el polo positivo. En cada esquina solo puede seguir la flecha de un diodo.",
  pista: "Los dos diodos de arriba tienen que llevar la corriente hacia el motor. Los dos de abajo tienen que recogerla.",
  lead: "El coche debe ir hacia delante con la pila puesta de las dos formas.",
  hint: "Toca un diodo del dibujo para darle la vuelta. La prueba se hace con la pila al derecho y al revés.",
  action: "Probar las dos",
  scene: (state, change) => <BridgeScene state={state} change={change} />,
};

export default function L38Componentes() {
  return <Leccion id="tec1b-38" title="Componentes electrónicos" initial={INITIAL} validate={validate} check={(s) => checkBridge(s.flips)} hojas={HOJAS} reto={RETO} />;
}

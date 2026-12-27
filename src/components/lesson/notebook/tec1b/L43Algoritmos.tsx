"use client";

import { Note } from "../primitives";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Simbolo, Via } from "./informatica";
import { Leccion, type Hoja, type Reto } from "./leccion";

/** Tecnología e Ingeniería I · 05 Sistemas informáticos · 4. Algoritmos y representación de soluciones. */

export const ASK = ["mayor", "mayor o igual", "igual"] as const;
const SIGN = [">", "≥", "="] as const;
export const NEXT = ["preguntar", "otra menor", "acabar"] as const;
/** Monedas de la máquina, en céntimos, de mayor a menor. */
export const COINS = [100, 50, 20, 10] as const;
export const CHANGE = [240, 50] as const;
export type Plan = { ask: number; yes: number; no: number };

/** Ejecuta el diagrama. `loop` indica que no acaba nunca. */
export function giveBack(p: Plan, amount: number) {
  let left = amount;
  let k = 0;
  const given: number[] = [];
  for (let step = 0; step < 60; step += 1) {
    const coin = COINS[k];
    const yes = p.ask === 0 ? left > coin : p.ask === 1 ? left >= coin : left === coin;
    if (yes) {
      given.push(coin);
      left -= coin;
    }
    const next = yes ? p.yes : p.no;
    if (next === 2) return { given, left, loop: false };
    if (next === 1) k += 1;
    if (k === COINS.length) return { given, left, loop: false };
  }
  return { given, left, loop: true };
}

const euros = (c: number) => `${(c / 100).toFixed(2).replace(".", ",")} €`;

export function checkPlan(p: Plan) {
  const runs = CHANGE.map((c) => giveBack(p, c));
  const bad = runs.findIndex((r) => r.loop || r.left !== 0);
  if (bad < 0) return { ok: true, message: `Devuelve ${euros(CHANGE[0])} con ${runs[0].given.length} monedas y ${euros(CHANGE[1])} con una sola. Siempre acaba, porque el resto o la moneda se hacen menores en cada vuelta.` };
  const r = runs[bad];
  const amount = euros(CHANGE[bad]);
  if (r.loop) return { ok: false, message: `Con ${amount} no acaba nunca. Si la moneda no cabe y nada cambia, la respuesta a la pregunta es siempre la misma.` };
  if (p.ask !== 1) return { ok: false, message: `De ${amount} faltan ${n(r.left, 0)} céntimos. ${p.ask === 0 ? "Cuando el resto es justo el valor de la moneda, el diagrama no la da." : "El diagrama solo da la moneda si coincide exactamente con el resto."}` };
  if (p.yes === 1) return { ok: false, message: `De ${amount} faltan ${n(r.left, 0)} céntimos. Da una sola moneda de cada clase, y a veces hacen falta dos iguales.` };
  return { ok: false, message: `De ${amount} faltan ${n(r.left, 0)} céntimos. El diagrama acaba antes de tiempo, sin probar con las demás monedas.` };
}

type State = Plan & { checked: boolean };
const INITIAL: State = { ask: 0, yes: 1, no: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { ask: index(s.ask, 3, 0), yes: index(s.yes, 3, 1), no: index(s.no, 3, 2), checked: s.checked === true };
};

function DefScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un algoritmo recibe entradas, sigue pasos y da una salida" : "Un bucle sin salida no es un algoritmo"}>
      {() => (
        <>
          <Simbolo kind="dato" x={78} y={86} w={124} h={52} text="entradas" tone="blue" size={20} />
          <Simbolo kind="proceso" x={240} y={86} w={116} h={52} text="pasos" tone="accent" size={20} />
          <Simbolo kind="dato" x={402} y={86} w={116} h={52} text="salida" tone="ok" size={20} />
          <Via points={[[142, 86], [174, 86]]} />
          <Via points={[[306, 86], [338, 86]]} />
          {beat >= 1 && (
            <g>
              <Simbolo kind="decision" x={150} y={222} w={164} h={76} text="¿i ≤ 10?" tone="warn" size={19} />
              <Simbolo kind="proceso" x={340} y={222} w={130} h={48} text="suma + i" tone="warn" size={19} />
              <Via points={[[236, 222], [270, 222]]} color={TPAL.warn} />
              <Via points={[[340, 250], [340, 286], [150, 286], [150, 265]]} color={TPAL.warn} />
              <T x={340} y={184} size={18} bold color={TPAL.warn}>
                i no cambia nunca
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function SymbolScene({ beat }: { beat: number }) {
  const all = [
    { kind: "fin", t: "inicio", d: "empezar o acabar", tone: "plain" },
    { kind: "dato", t: "leer nota", d: "entrada o salida de datos", tone: "blue" },
    { kind: "proceso", t: "suma + 1", d: "un cálculo", tone: "accent" },
    { kind: "decision", t: "¿nota ≥ 5?", d: "una pregunta: sí o no", tone: "ok" },
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Óvalo, paralelogramo y rectángulo" : "El rombo hace una pregunta con dos salidas"}>
      {() => (
        <>
          {all.slice(0, beat === 0 ? 3 : 4).map((s, k) => (
            <g key={s.t}>
              <Simbolo kind={s.kind} x={122} y={52 + k * 70 + (k === 3 ? 6 : 0)} w={s.kind === "decision" ? 172 : 140} h={s.kind === "decision" ? 72 : 46} text={s.t} tone={s.tone} size={19} />
              <T x={232} y={59 + k * 70 + (k === 3 ? 6 : 0)} size={20} bold anchor="start">
                {s.d}
              </T>
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function SumScene({ beat }: { beat: number }) {
  const rows = [
    ["1", "1"],
    ["2", "3"],
    ["3", "6"],
  ];
  return (
    <Lienzo label={beat === 0 ? "Diagrama que suma los números del 1 al 3" : "La suma pasa por 1, 3 y 6"}>
      {() => (
        <>
          <Simbolo kind="proceso" x={140} y={34} w={150} h={36} text="suma = 0; i = 1" size={17} />
          <Via points={[[140, 53], [140, 78]]} />
          <Simbolo kind="decision" x={140} y={110} w={132} h={62} text="¿i ≤ 3?" tone="ok" size={18} />
          <Via points={[[140, 142], [140, 172]]} />
          <T x={152} y={163} size={16} bold anchor="start" color={TPAL.ok}>
            sí
          </T>
          <Simbolo kind="proceso" x={140} y={196} w={130} h={44} text="suma + i; i + 1" tone="accent" size={17} />
          <Via points={[[74, 196], [36, 196], [36, 66], [136, 66]]} color={TPAL.accent} />
          <Via points={[[207, 110], [240, 110], [240, 262], [186, 262]]} />
          <T x={222} y={102} size={16} bold color={TPAL.warn}>
            no
          </T>
          <Simbolo kind="dato" x={122} y={262} w={128} h={38} text="mostrar suma" tone="blue" size={17} />
          {beat >= 1 && (
            <g>
              <T x={330} y={74} size={19} bold color={TPAL.accent}>
                i
              </T>
              <T x={410} y={74} size={19} bold color={TPAL.accent}>
                suma
              </T>
              <path d="M296,86 H450" stroke={TPAL.ink} strokeWidth={2} />
              {rows.map(([i, s], k) => (
                <g key={i}>
                  <T x={330} y={120 + k * 40} size={23} bold>
                    {i}
                  </T>
                  <T x={410} y={120 + k * 40} size={23} bold color={k === 2 ? TPAL.ok : TPAL.ink}>
                    {s}
                  </T>
                </g>
              ))}
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ChangeScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { ask, yes, no, checked } = state;
  const runs = CHANGE.map((c) => giveBack(state, c));
  const res = checkPlan(state);
  const shown = runs[0].given.slice(0, 7);
  const node = (next: number, x: number, y: number) =>
    next === 2 ? <Simbolo kind="fin" x={x} y={y} w={74} h={26} text="acabar" size={13} /> : next === 1 ? <Simbolo kind="proceso" x={x} y={y} w={82} h={26} text="moneda menor" tone="accent" size={11.2} /> : null;
  return (
    <Lienzo label={`Diagrama: si el resto es ${ASK[ask]} que la moneda, darla y ${NEXT[yes]}; si no, ${NEXT[no]}`}>
      {() => (
        <>
          <Caption x={12} y={26} text="El cambio de una máquina" />
          <Simbolo kind="fin" x={124} y={48} w={124} h={24} text="empezar con 1 €" size={13} />
          <Via points={[[124, 60], [124, 77]]} />
          <Simbolo kind="decision" x={124} y={108} w={140} h={60} text={`¿resto ${SIGN[ask]} moneda?`} tone="blue" size={11.5} />
          <T x={42} y={100} size={14} bold color={TPAL.ok}>
            sí
          </T>
          <T x={210} y={100} size={14} bold color={TPAL.warn}>
            no
          </T>
          <Via points={[[54, 110], [54, 143]]} />
          <Simbolo kind="proceso" x={54} y={157} w={82} h={26} text="dar la moneda" tone="ok" size={11.2} />
          {yes > 0 && <Via points={[[54, 170], [54, 190]]} />}
          {node(yes, 54, 203)}
          {yes < 2 && <Via points={yes === 0 ? [[13, 157], [6, 157], [6, 72], [120, 72]] : [[13, 203], [6, 203], [6, 72], [120, 72]]} color={TPAL.accent} />}
          {no > 0 ? <Via points={[[194, 110], [194, 143]]} /> : <Via points={[[195, 108], [240, 108], [240, 72], [128, 72]]} color={TPAL.warn} />}
          {node(no, 194, 157)}
          {no === 1 && <Via points={[[235, 157], [242, 157], [242, 72], [128, 72]]} color={TPAL.accent} />}
          {checked && (
            <g>
              {shown.map((c, k) => (
                <g key={k}>
                  <circle cx={30 + k * 29} cy={250} r={12.5} fill={c === 100 ? "#e2e8f0" : "#fde68a"} stroke={c === 100 ? "#ca8a04" : "#a16207"} strokeWidth={c === 100 ? 3 : 1.6} />
                  <T x={30 + k * 29} y={254} size={11.5} bold>
                    {c === 100 ? "1 €" : String(c)}
                  </T>
                </g>
              ))}
              <Badge x={124} y={290} text={res.ok ? "cambio exacto" : runs.some((r) => r.loop) ? "no acaba nunca" : "falta dinero"} tone={res.ok ? "ok" : "warn"} />
            </g>
          )}
          <Fila y={26} title="Pregunta; signo entre resto y moneda" name="signo" options={SIGN} active={ask} onPick={(k) => change({ ask: k })} />
          <Fila y={76} title="Después de dar la moneda" name="tras dar" options={NEXT} active={yes} onPick={(k) => change({ yes: k })} />
          <Fila y={126} title="Si no se puede dar" name="si no" options={NEXT} active={no} onPick={(k) => change({ no: k })} />
          <Caption x={256} y={184} text="Prueba" />
          {CHANGE.map((c, k) => (
            <SpecRow key={c} x={256} y={192 + k * 28} w={206} label={`devolver ${euros(c)}`} value={checked ? (runs[k].loop ? "no acaba" : runs[k].left ? `faltan ${euros(runs[k].left)}` : "exacto") : "sin probar"} status={mark(checked, !runs[k].loop && runs[k].left === 0)} />
          ))}
          <T x={359} y={268} size={13} color={TPAL.muted}>
            monedas: 1 €, 50, 20 y 10 céntimos
          </T>
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "algoritmo",
    title: "Pasos claros que terminan",
    say: "Antes de escribir código, piensa qué datos entran y qué resultado debe salir.",
    steps: [
      <p key="a">Un <strong>algoritmo</strong> es una lista ordenada de pasos, sin dudas, que convierte unas entradas en una salida.</p>,
      <p key="b">Además tiene que acabar. Si algo se repite, algún paso debe acercarlo al final.</p>,
    ],
    scene: (beat) => <DefScene beat={beat} />,
  },
  {
    eyebrow: "diagrama de flujo",
    title: "Cada forma dice algo",
    say: "Con estas cuatro formas y unas flechas se dibuja cualquier algoritmo.",
    doubt: ["¿Y el pseudocódigo?", "Es el mismo algoritmo escrito con frases cortas, como «si b es mayor que m, m pasa a valer b». No depende de ningún lenguaje."],
    steps: [
      <p key="a">En un <strong>diagrama de flujo</strong>, la forma indica qué clase de paso es. Las flechas dan el orden.</p>,
      <p key="b">El rombo es el único con dos salidas. El camino depende de la respuesta.</p>,
    ],
    scene: (beat) => <SymbolScene beat={beat} />,
  },
  {
    eyebrow: "repetición",
    title: "Una flecha que vuelve",
    say: "Haz una tabla con las variables y anota cada vuelta. Es la mejor forma de entender un bucle.",
    steps: [
      <p key="a">Un <strong>bucle</strong> es una flecha que regresa a una pregunta. Este suma los números del 1 al 3.</p>,
      <div key="b">
        <p>Cuando <em>i</em> llega a 4, la respuesta es no y el bucle acaba.</p>
        <Note tone="blue">Con secuencia, decisión y repetición se puede escribir cualquier algoritmo.</Note>
      </div>,
    ],
    scene: (beat) => <SumScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "una máquina de bebidas",
  title: "Devolver el cambio exacto",
  say: "El resto es el dinero que falta por devolver. La máquina empieza siempre por la moneda mayor.",
  pista: "Sigue el diagrama con 2,40 €: hacen falta dos monedas de 1 € y dos de 20 céntimos.",
  lead: "Completa el diagrama para que la máquina devuelva cualquier cambio con las monedas que tiene.",
  hint: "Elige la pregunta y adónde lleva cada respuesta. El dibujo cambia contigo.",
  action: "Probar dos cambios",
  scene: (state, change) => <ChangeScene state={state} change={change} />,
};

export default function L43Algoritmos() {
  return <Leccion id="tec1b-43" title="Algoritmos y diagramas" initial={INITIAL} validate={validate} check={checkPlan} hojas={HOJAS} reto={RETO} />;
}

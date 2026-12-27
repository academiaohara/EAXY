"use client";

import { Note } from "../primitives";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Lienzo, T, index } from "../tec3/hoja";
import { SpecRow } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Code, CodeFila, Consola, K, Listing, Var } from "../tec4/programacion";
import { Via } from "./informatica";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja } from "./proyecto";

/** Tecnología e Ingeniería I · 05 Sistemas informáticos · 8. Funciones, procedimientos y modularidad. */

export const FN = ["cupón", "IVA", "envío"] as const;
const NAME = ["cupon", "iva", "envio"] as const;
export const LAST = ["p * 1.21", "print(p * 1.21)", "return p * 1.21"] as const;
/** Precios de prueba, sin IVA. */
export const PRICES = [80, 50] as const;
export type Chain = { a: number; b: number; c: number; last: number };
export const order = (s: Chain) => [s.a, s.b, s.c];

/** Valor después de cada función; `null` es None. Se detiene si una función recibe None. */
export function pass(s: Chain, price: number): (number | null)[] {
  const out: (number | null)[] = [price];
  for (const f of order(s)) {
    const p = out[out.length - 1];
    if (p === null) break;
    out.push(f === 0 ? p - 10 : f === 2 ? p + 5 : s.last === 2 ? p * 1.21 : null);
  }
  return out;
}
export const wanted = (price: number) => (price - 10) * 1.21 + 5;
const euros = (v: number) => `${v.toFixed(2).replace(".", ",")} €`;
export function total(s: Chain, price: number): number | null {
  const out = pass(s, price);
  return out.length === 4 ? out[3] : null;
}

export function checkChain(s: Chain) {
  const f = order(s);
  const missing = FN.findIndex((_, k) => !f.includes(k));
  if (missing >= 0) return { ok: false, message: `Falta ${["descontar el cupón", "sumar el IVA", "sumar el envío"][missing]}. Cada función se usa una vez.` };
  if (s.last !== 2) return { ok: false, message: s.last === 1 ? "iva() enseña el precio en la pantalla, pero no lo devuelve. Lo que recibe el resto del programa es None." : "iva() hace la cuenta y no la entrega a nadie. Sin return, devuelve None." };
  const t = total(s, PRICES[0]) ?? 0;
  if (f.indexOf(1) < f.indexOf(0)) return { ok: false, message: `Salen ${euros(t)}. El cupón se descuenta del precio sin IVA, así que va antes que el impuesto.` };
  if (f.indexOf(2) < f.indexOf(1)) return { ok: false, message: `Salen ${euros(t)}. Los 5 € del envío ya llevan su IVA y aquí se les suma otra vez.` };
  return { ok: true, message: `Salen ${euros(t)}. Cada función hace una sola cosa y entrega el resultado a la siguiente. Se pueden probar por separado y usar con cualquier precio.` };
}

type State = Chain & { checked: boolean };
const INITIAL: State = { a: 2, b: 1, c: 0, last: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: index(s.a, 3, 2), b: index(s.b, 3, 1), c: index(s.c, 3, 0), last: index(s.last, 3, 1), checked: s.checked === true };
};

function DefScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Definición de la función area, con base y altura" : "La llamada con 4 y 3 devuelve 12"}>
      {() => (
        <>
          <Listing x={60} y={36} w={360} lines={["def area(base, altura):", "    return base * altura"]} size={19} row={38} active={beat === 0 ? [0] : [1]} />
          {beat >= 1 && (
            <g>
              <Var x={36} y={182} w={74} name="base" value="4" tone="on" />
              <Var x={122} y={182} w={74} name="altura" value="3" tone="on" />
              <Via points={[[204, 201], [232, 201]]} />
              <Caja x={240} y={174} w={104} h={54} text="area" tone="blue" size={24} />
              <Via points={[[352, 201], [380, 201]]} />
              <Var x={388} y={182} w={66} name="" value="12" tone="ok" />
              <Consola x={120} y={260} w={240} lines={["area(4, 3)  →  12"]} size={18} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ReturnScene({ beat }: { beat: number }) {
  const rows = [
    { lines: ["def doble(x):", "    return x * 2"], out: ["doble(5) + 1", "11"], tone: "ok" as const, t: "devuelve 10" },
    { lines: ["def doble(x):", "    print(x * 2)"], out: ["doble(5) + 1", "10", "TypeError"], tone: "bad" as const, t: "devuelve None" },
  ];
  return (
    <Lienzo label={beat === 0 ? "Con return el resultado se puede usar" : "Con print solo se ve en la pantalla"}>
      {() => (
        <>
          {rows.slice(0, beat + 1).map((r, k) => (
            <g key={k}>
              <Listing x={22} y={42 + k * 136} w={228} lines={r.lines} active={[1]} size={18} row={36} />
              <Consola x={284} y={42 + k * 136} w={172} lines={r.out} tone={r.tone} size={17} />
              <T x={136} y={148 + k * 136} size={19} bold color={k ? TPAL.warn : TPAL.ok}>
                {r.t}
              </T>
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function LocalScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "La variable r existe mientras se ejecuta la función" : "Fuera de la función, r no existe"}>
      {() => (
        <>
          <Listing x={50} y={38} w={270} lines={["def cuadrado(x):", "    r = x * x", "    return r", "", "print(cuadrado(6))", "print(r)"]} size={18} row={32} active={beat === 0 ? [1, 2] : []} bad={beat >= 1 ? 5 : -1} />
          <rect x={344} y={38} width={104} height={102} rx={8} fill={beat === 0 ? TPAL.accentSoft : "#ffffff"} stroke={beat === 0 ? TPAL.accent : TPAL.steelMid} strokeWidth={2.2} strokeDasharray="6 5" />
          {beat === 0 ? (
            <Var x={362} y={80} w={68} name="r" value="36" tone="on" />
          ) : (
            <T x={396} y={95} size={18} bold color={TPAL.muted}>
              vacío
            </T>
          )}
          <T x={396} y={164} size={17} bold color={beat === 0 ? TPAL.accent : TPAL.muted}>
            dentro
          </T>
          {beat >= 1 && <Consola x={50} y={254} w={398} lines={["36", "NameError: name 'r' is not defined"]} tone="bad" size={17} />}
        </>
      )}
    </Lienzo>
  );
}

function ShopScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { last, checked } = state;
  const f = order(state);
  const values = pass(state, PRICES[0]);
  const ok = checkChain(state).ok;
  const show = (v: number | null | undefined) => (v === undefined ? "—" : v === null ? "None" : euros(v));
  const good = (price: number) => {
    const t = total(state, price);
    return t !== null && Math.abs(t - wanted(price)) < 0.005;
  };
  return (
    <Lienzo label={`Un precio de 80 euros pasa por ${f.map((k) => FN[k]).join(", ")}`}>
      {() => (
        <>
          <CodeFila x={12} y={18} w={456} title="Última línea de la función iva(p)" options={LAST} active={last} name="iva" size={13} onPick={(k) => change({ last: k })} />
          {(["a", "b", "c"] as const).map((slot, k) => (
            <Fila key={slot} x={12 + k * 156} y={70} w={144} title={["Primero", "Después", "Al final"][k]} name={["primero", "después", "al final"][k]} options={FN} active={state[slot]} onPick={(v) => change({ [slot]: v })} />
          ))}
          {f.map((k, i) => (
            <g key={i}>
              <Caja x={92 + i * 122} y={132} w={62} h={44} text={FN[k]} tone={["accent", "blue", "ok"][k] as "accent"} size={16} />
              <Via points={[[i ? 36 + i * 122 : 72, 154], [88 + i * 122, 154]]} />
              <T x={123 + i * 122} y={194} size={13} color={TPAL.muted}>
                {["resta 10 €", "suma el 21 %", "suma 5 €"][k]}
              </T>
            </g>
          ))}
          <Via points={[[402, 154], [416, 154]]} />
          {[0, 1, 2, 3].map((i) => (
            <T key={i} x={[42, 184, 306, 444][i]} y={i === 0 || i === 3 ? 159 : 126} size={14} bold color={checked && values[i] === null ? TPAL.warn : TPAL.ink}>
              {i === 0 ? euros(PRICES[0]) : checked ? show(values[i]) : "?"}
            </T>
          ))}
          <rect x={12} y={208} width={456} height={28} rx={7} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={1.6} />
          <Code x={240} y={227} text={`total = ${NAME[f[2]]}(${NAME[f[1]]}(${NAME[f[0]]}(precio)))`} size={15} bold anchor="middle" />
          {PRICES.map((p, k) => (
            <SpecRow key={p} x={12 + k * 232} y={246} w={224} label={`${p} € → ${euros(wanted(p))}`} value={!checked ? "sin probar" : pass(state, p).length < 4 ? "TypeError" : show(total(state, p))} status={mark(checked, good(p))} />
          ))}
          {checked && <Badge x={240} y={294} text={ok ? "tienda abierta" : last !== 2 ? "un precio se pierde" : "precio equivocado"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "función",
    title: "Escribir una vez, usar muchas",
    say: "Si copias y pegas el mismo cálculo por tercera vez, conviértelo en función.",
    steps: [
      <p key="a"><K>def</K> crea una <strong>función</strong>: un trozo de programa con nombre. Entre paréntesis van sus parámetros.</p>,
      <p key="b">Al llamarla se dan los valores concretos. <K>{"area(4,\u00a03)"}</K> devuelve 12.</p>,
    ],
    scene: (beat) => <DefScene beat={beat} />,
  },
  {
    eyebrow: "return y print",
    title: "Devolver no es mostrar",
    say: "Con return el resultado vuelve al programa. Con print solo lo ves tú.",
    doubt: ["¿Qué es None?", "Es el valor que usa Python para decir «nada». Lo devuelve toda función que no tiene return."],
    steps: [
      <p key="a"><K>return</K> entrega el resultado a quien llamó. Se puede guardar o seguir operando con él.</p>,
      <p key="b"><K>print</K> lo escribe en la pantalla y no entrega nada. Sumar 1 a nada da error.</p>,
    ],
    scene: (beat) => <ReturnScene beat={beat} />,
  },
  {
    eyebrow: "variables locales",
    title: "Lo de dentro se queda dentro",
    say: "Gracias a esto, dos funciones pueden usar el mismo nombre sin molestarse.",
    steps: [
      <p key="a">Una variable creada en una función es <strong>local</strong>. Existe mientras la función trabaja.</p>,
      <div key="b">
        <p>Después desaparece. Lo único que sale es lo que se devuelve.</p>
        <Note tone="blue">Un programa largo se divide en funciones cortas, cada una con una sola tarea. Eso es la modularidad.</Note>
      </div>,
    ],
    scene: (beat) => <LocalScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "una tienda en Internet",
  title: "Tres funciones en cadena",
  say: "Lo que devuelve una función es lo que recibe la siguiente. El orden cambia el precio.",
  pista: "El cupón se aplica al precio sin IVA. El envío ya lleva el suyo incluido.",
  lead: <>Al precio se le descuentan 10&nbsp;€ del cupón y se le suma el IVA. Al resultado se le añaden 5&nbsp;€ de envío, con su IVA incluido.</>,
  hint: "Elige el orden de las funciones y completa la que calcula el IVA.",
  action: "Calcular dos pedidos",
  scene: (state, change) => <ShopScene state={state} change={change} />,
};

export default function L47Funciones() {
  return <Leccion id="tec1b-47" title="Funciones" initial={INITIAL} validate={validate} check={checkChain} hojas={HOJAS} reto={RETO} />;
}

"use client";

import { Note } from "../primitives";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { CodeFila, Consola, K, Listing, Var, wrap } from "../tec4/programacion";
import { Leccion, type Hoja, type Reto } from "./leccion";

/** Tecnología e Ingeniería I · 05 Sistemas informáticos · 5. Primeros pasos en programación textual. */

export const READ = ["input()", "int(input())", "float(input())"] as const;
export const EXPR = ["d / (t * 3.6)", "d * t / 3.6", "d / t * 3.6"] as const;
export const SAY = ["\"v\"", "v", "round(v, 1)"] as const;
export const TYPED = "52.5";
export type Speed = { read: number; expr: number; say: number };

/** Ejecuta el programa: lo que escribe o el error y su línea (desde 0). */
export function run(p: Speed): { out: string; bad: number } {
  if (p.read === 1) return { out: `ValueError: invalid literal for int() with base 10: '${TYPED}'`, bad: 1 };
  if (p.read === 0) return { out: `TypeError: ${["can't multiply sequence by non-int of type 'float'", "unsupported operand type(s) for /: 'str' and 'float'", "unsupported operand type(s) for /: 'int' and 'str'"][p.expr]}`, bad: 2 };
  const [d, t] = [400, Number(TYPED)];
  const v = p.expr === 0 ? d / (t * 3.6) : p.expr === 1 ? (d * t) / 3.6 : (d / t) * 3.6;
  return { out: p.say === 0 ? "v" : p.say === 1 ? String(v) : String(Math.round(v * 10) / 10), bad: -1 };
}

export function checkSpeed(p: Speed) {
  const { out } = run(p);
  if (p.read === 0) return { ok: false, message: "Lo que se teclea llega como texto. Con el texto \"52.5\" no se puede dividir: hay que convertirlo en número." };
  if (p.read === 1) return { ok: false, message: "int() solo admite enteros y el tiempo tiene decimales. El programa se para en la línea 2." };
  if (p.say === 0) return { ok: false, message: "Entre comillas, v es una letra y no la variable. Por eso escribe v." };
  if (p.expr === 0) return { ok: false, message: `Escribe ${out}, menos que una persona andando. El paréntesis hace que se divida entre 3,6 en lugar de multiplicar.` };
  if (p.expr === 1) return { ok: false, message: `Escribe ${out}, más rápido que un avión. La velocidad es la distancia dividida entre el tiempo.` };
  if (p.say === 1) return { ok: false, message: "El cálculo está bien, pero salen quince decimales. El marcador solo tiene sitio para uno." };
  return { ok: true, message: "Escribe 27.4. Primero se dividen los metros entre los segundos y después se pasa a kilómetros por hora. Python escribe los decimales con punto." };
}

type State = Speed & { checked: boolean };
const INITIAL: State = { read: 0, expr: 0, say: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { read: index(s.read, 3, 0), expr: index(s.expr, 3, 0), say: index(s.say, 3, 1), checked: s.checked === true };
};

function VarScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Tres variables: un texto, un entero y un decimal" : "Un igual guarda; dos iguales preguntan"}>
      {() => (
        <>
          <Listing x={30} y={28} w={420} lines={["nombre = \"Alba\"", "edad = 16", "altura = 1.68"]} size={17} row={32} />
          <g transform="translate(0 176)">
            <Var x={30} y={0} w={120} name="nombre" value={"\"Alba\""} />
            <Var x={180} y={0} w={120} name="edad" value="16" tone="on" />
            <Var x={330} y={0} w={120} name="altura" value="1.68" tone="ok" />
          </g>
          {["texto; str", "entero; int", "decimal; float"].map((t, k) => (
            <T key={t} x={90 + k * 150} y={238} size={18} bold color={[TPAL.blueprint, TPAL.accent, TPAL.ok][k]}>
              {t}
            </T>
          ))}
          {beat >= 1 && <Consola x={30} y={262} w={420} lines={["edad == 18   →   False"]} size={17} />}
        </>
      )}
    </Lienzo>
  );
}

function OpsScene({ beat }: { beat: number }) {
  const rows = [
    ["7 / 2", "3.5", "división"],
    ["7 // 2", "3", "cociente entero"],
    ["7 % 2", "1", "resto"],
    ["7 ** 2", "49", "potencia"],
  ];
  return (
    <Lienzo label={beat === 0 ? "Siete entre dos de cuatro maneras" : "Las multiplicaciones van antes que las sumas"}>
      {() => (
        <>
          {rows.map(([a, b, c], k) => (
            <g key={a}>
              <Var x={36} y={24 + k * 50} w={112} name="" value={a} />
              <T x={178} y={50 + k * 50} size={22} bold>
                →
              </T>
              <Var x={206} y={24 + k * 50} w={72} name="" value={b} tone="ok" />
              <T x={300} y={50 + k * 50} size={20} bold anchor="start">
                {c}
              </T>
            </g>
          ))}
          {beat >= 1 && <Consola x={36} y={236} w={400} lines={["2 + 3 * 4    →  14", "(2 + 3) * 4  →  20"]} size={16} />}
        </>
      )}
    </Lienzo>
  );
}

function InputScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Sumar dos textos los pega: 34" : "Convertidos en números, suman 7"}>
      {() => (
        <>
          <Listing x={30} y={40} w={420} lines={["a = input()", "b = input()", "print(a + b)"]} size={16} row={27} />
          <Consola x={320} y={52} w={116} lines={["3", "4", "34"]} tone="bad" size={16} />
          {beat >= 1 && (
            <g>
              <Listing x={30} y={176} w={420} lines={["a = int(input())", "b = int(input())", "print(a + b)"]} size={16} row={27} />
              <Consola x={320} y={188} w={116} lines={["3", "4", "7"]} tone="ok" size={16} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function RaceScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { read, expr, say, checked } = state;
  const r = run(state);
  const ok = checkSpeed(state).ok;
  return (
    <Lienzo label="Programa que calcula la velocidad media de una carrera de 400 metros">
      {() => (
        <>
          <CodeFila x={12} y={16} w={456} title="Línea 2; leer el tiempo" options={READ} active={read} name="leer" size={13} onPick={(k) => change({ read: k })} />
          <CodeFila x={12} y={62} w={456} title="Línea 3; calcular" options={EXPR} active={expr} name="calcular" size={13} onPick={(k) => change({ expr: k })} />
          <CodeFila x={12} y={108} w={456} title="Línea 4; escribir" options={SAY} active={say} name="escribir" size={13} onPick={(k) => change({ say: k })} />
          <Listing x={12} y={156} w={236} lines={["d = 400", `t = ${READ[read]}`, `v = ${EXPR[expr]}`, `print(${SAY[say]})`]} size={13.5} row={25} bad={checked ? r.bad : -1} />
          <Caption x={264} y={166} text="Pantalla" />
          <Consola x={264} y={174} w={204} lines={checked ? [`> ${TYPED}`, ...wrap(r.out, 27)] : [`> ${TYPED}`]} tone={!checked ? "plain" : ok ? "ok" : "bad"} size={12} />
          <T x={130} y={296} size={15} bold>
            400 m en 52,5 s
          </T>
          {checked && <Badge x={366} y={290} text={ok ? "marcador listo" : r.bad >= 0 ? "el programa se para" : "marcador equivocado"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "variables",
    title: "Un nombre para cada dato",
    say: "Elige nombres que expliquen qué guardan. Ayudan más que cualquier comentario.",
    steps: [
      <p key="a">En <strong>Python</strong>, el signo <K>=</K> guarda un valor en una variable. El valor decide su tipo.</p>,
      <p key="b">Dos iguales, <K>==</K>, no guardan nada. Preguntan si dos valores son iguales, y la respuesta es <K>True</K> o <K>False</K>.</p>,
    ],
    scene: (beat) => <VarScene beat={beat} />,
  },
  {
    eyebrow: "operadores",
    title: "Cuatro formas de operar con 7 y 2",
    say: "El resto sirve para mucho: por ejemplo, un número es par si el resto entre 2 es 0.",
    steps: [
      <p key="a">Una barra divide con decimales. Dos barras dan el cociente entero, y <K>%</K>, el <strong>resto</strong>.</p>,
      <p key="b">Se opera en el mismo orden que en matemáticas. Los paréntesis lo cambian.</p>,
    ],
    scene: (beat) => <OpsScene beat={beat} />,
  },
  {
    eyebrow: "entrada de datos",
    title: "Lo que se teclea es texto",
    say: "Es uno de los fallos más habituales al empezar, y el programa no siempre avisa.",
    steps: [
      <p key="a"><K>input()</K> lee lo que se escribe y lo entrega como <strong>texto</strong>. Al sumar dos textos, se pegan.</p>,
      <div key="b">
        <p>Para calcular hay que convertirlo.</p>
        <Note tone="blue"><K>int()</K> convierte en entero, <K>float()</K> en decimal y <K>str()</K> en texto.</Note>
      </div>,
    ],
    scene: (beat) => <InputScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "una carrera de 400 metros",
  title: "El marcador de velocidad",
  say: "Piensa qué número esperas antes de ejecutar. Quien corre 400 metros va mucho más rápido que andando.",
  pista: "Una velocidad en metros por segundo se multiplica por 3,6 para pasarla a kilómetros por hora.",
  lead: "El programa lee el tiempo en segundos y debe escribir la velocidad media en kilómetros por hora, con un decimal.",
  hint: "Elige cómo se completa cada línea. El tiempo tecleado es 52.5, con punto, como escribe Python los decimales.",
  action: "Ejecutar",
  scene: (state, change) => <RaceScene state={state} change={change} />,
};

export default function L44Python() {
  return <Leccion id="tec1b-44" title="Primeros pasos en Python" initial={INITIAL} validate={validate} check={checkSpeed} hojas={HOJAS} reto={RETO} />;
}

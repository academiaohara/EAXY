"use client";

import { Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { Cells, CodeFila, Consola, K, Listing, Var } from "../tec4/programacion";
import { Via } from "./informatica";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja } from "./proyecto";

/** Tecnología e Ingeniería I · 05 Sistemas informáticos · 10. Resolución de problemas mediante programación. */

/** Aceleración vertical de una pulsera, en g. Empieza a mitad de un paso ya contado. */
export const DATA = [1.7, 1.2, 0.8, 1.6, 1.9, 1.0, 0.9, 1.3, 0.9, 1.7, 2.0, 1.1, 0.8, 1.5, 1.6, 1.0, 1.3, 0.9, 1.6, 1.9, 1.2, 0.8, 1.7, 1.5, 0.9] as const;
export const STEPS = 5;
export const LIMIT = [1.2, 1.4, 1.8] as const;
export const WHEN = ["a[i] > u", "a[i] > u and a[i-1] <= u"] as const;
export const LOOP = ["range(len(a))", "range(1, len(a))", "range(1, len(a) + 1)"] as const;
export type Pedo = { limit: number; when: number; loop: number };

/** Índices en los que el programa suma un paso, y si se sale de la lista. */
export function count(p: Pedo) {
  const u = LIMIT[p.limit];
  const hits: number[] = [];
  const end = DATA.length + (p.loop === 2 ? 1 : 0);
  for (let i = p.loop === 0 ? 0 : 1; i < end; i += 1) {
    if (i >= DATA.length) return { hits, error: true };
    // En Python, a[−1] es el último dato de la lista.
    const before = DATA[i === 0 ? DATA.length - 1 : i - 1];
    if (DATA[i] > u && (p.when === 0 || before <= u)) hits.push(i);
  }
  return { hits, error: false };
}

export function checkPedo(p: Pedo) {
  const { hits, error } = count(p);
  const got = hits.length;
  if (error) return { ok: false, message: `La lista tiene ${DATA.length} datos, con índices de 0 a ${DATA.length - 1}. El bucle pide el ${DATA.length} y el programa se para.` };
  if (p.when === 0) return { ok: false, message: `Cuenta ${got}. Cada paso dura varios datos y los suma todos. Hay que contar solo el momento en que la señal sube del umbral.` };
  if (p.limit === 0) return { ok: false, message: `Cuenta ${got}. Con el umbral en 1,2 también cuenta los balanceos del brazo.` };
  if (p.limit === 2) return { ok: false, message: `Cuenta ${got}. Los pasos más suaves no llegan a 1,8 y se pierden.` };
  if (p.loop === 0) return { ok: false, message: `Cuenta ${got}, uno de más. Con i = 0, a[i-1] es a[-1], que en Python es el último dato de la lista y no uno anterior.` };
  return { ok: true, message: "Cuenta 5 pasos. Has elegido qué datos mirar, qué es un paso y desde dónde empezar: eso es convertir un problema en un programa." };
}

type State = Pedo & { checked: boolean };
const INITIAL: State = { limit: 0, when: 0, loop: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { limit: index(s.limit, 3, 0), when: index(s.when, 2, 0), loop: index(s.loop, 3, 0), checked: s.checked === true };
};

function MethodScene({ beat }: { beat: number }) {
  const all = [
    { t: "entender", d: "qué entra y qué sale", tone: "blue" },
    { t: "diseñar", d: "los pasos, en papel", tone: "accent" },
    { t: "programar", d: "por partes pequeñas", tone: "ok" },
    { t: "probar", d: "con casos preparados", tone: "warn" },
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Primero entender y diseñar" : "Después programar y probar, y volver atrás si falla"}>
      {() => (
        <>
          {all.slice(0, beat === 0 ? 2 : 4).map((s, k) => (
            <g key={s.t}>
              <Caja x={36} y={28 + k * 70} w={140} h={48} text={s.t} tone={s.tone} size={21} />
              <T x={194} y={59 + k * 70} size={20} bold anchor="start">
                {s.d}
              </T>
              {k > 0 && <Via points={[[106, 8 + k * 70], [106, 24 + k * 70]]} />}
            </g>
          ))}
          {beat >= 1 && (
            <g>
              <Via points={[[396, 254], [436, 254], [436, 122], [396, 122]]} color={TPAL.warn} />
              <T x={428} y={194} size={18} bold anchor="end" color={TPAL.warn}>
                si falla
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ListScene({ beat }: { beat: number }) {
  const v = [6, 9, 4, 8];
  return (
    <Lienzo label={beat === 0 ? "Una lista de cuatro datos, con índices de 0 a 3" : "Tres de los cuatro números son pares"}>
      {() => (
        <>
          <Cells x={96} y={38} w={74} h={56} size={27} values={v} tones={(k) => (beat >= 1 && v[k] % 2 === 0 ? "ok" : "plain")} indexes={false} />
          {v.map((_, k) => (
            <T key={k} x={131.5 + k * 74} y={118} size={19} color={TPAL.muted}>
              {String(k)}
            </T>
          ))}
          <T x={72} y={118} size={18} anchor="end" color={TPAL.muted}>
            índice
          </T>
          {beat === 0 ? (
            <Consola x={90} y={160} w={300} lines={["a[0]  →  6", "a[3]  →  8", "a[4]  →  IndexError"]} size={18} />
          ) : (
            <g>
              <Listing x={36} y={146} w={286} lines={["pares = 0", "for n in a:", "    if n % 2 == 0:", "        pares = pares + 1"]} size={17} row={33} active={[2, 3]} />
              <Var x={352} y={196} w={90} name="pares" value="3" tone="ok" />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function LibScene({ beat }: { beat: number }) {
  const libs = [
    { t: "math", d: "raíces y ángulos" },
    { t: "random", d: "números al azar" },
    { t: "datetime", d: "fechas y horas" },
  ];
  return (
    <Lienzo label={beat === 0 ? "Importar math y escribir la raíz de 144" : "Tres bibliotecas que vienen con Python"}>
      {() => (
        <>
          <Listing x={60} y={36} w={260} lines={["import math", "print(math.sqrt(144))"]} size={19} row={36} />
          <Consola x={344} y={60} w={76} lines={["12.0"]} tone="ok" size={18} />
          {beat >= 1 &&
            libs.map((l, k) => (
              <g key={l.t}>
                <Caja x={60} y={146 + k * 54} w={132} h={42} text={l.t} tone="blue" size={20} />
                <T x={212} y={174 + k * 54} size={20} bold anchor="start">
                  {l.d}
                </T>
              </g>
            ))}
        </>
      )}
    </Lienzo>
  );
}

const P = { x: 288, y: 248, w: 176, h: 112 };
const px = (i: number) => q(P.x + (i / (DATA.length - 1)) * P.w);
const py = (v: number) => q(P.y - ((v - 0.6) / 1.5) * P.h);

function WalkScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { limit, when, loop, checked } = state;
  const { hits, error } = count(state);
  const ok = checkPedo(state).ok;
  const u = LIMIT[limit];
  return (
    <Lienzo label={`Señal de una pulsera con el umbral en ${String(u).replace(".", ",")}`}>
      {() => (
        <>
          <CodeFila x={12} y={16} w={150} title="Línea 1; umbral" options={LIMIT.map(String)} active={limit} name="umbral" size={13} onPick={(k) => change({ limit: k })} />
          <CodeFila x={172} y={16} w={296} title="Línea 4; cuándo hay un paso" options={WHEN} active={when} name="paso" size={9.8} onPick={(k) => change({ when: k })} />
          <CodeFila x={12} y={62} w={456} title="Línea 3; qué datos se miran" options={LOOP} active={loop} name="recorrer" size={12} onPick={(k) => change({ loop: k })} />
          <Listing x={12} y={112} w={252} lines={[`u = ${u}`, "pasos = 0", `for i in ${LOOP[loop]}:`, `    if ${WHEN[when]}:`, "        pasos = pasos + 1", "print(pasos)"]} size={11.2} row={22} bad={checked && error ? 3 : -1} />
          <Caption x={P.x} y={124} text="Aceleración de la pulsera" />
          <g pointerEvents="none">
            <path d={`M${P.x},${P.y - P.h} V${P.y} H${P.x + P.w}`} fill="none" stroke={TPAL.ink} strokeWidth={1.8} strokeLinecap="round" />
            <path d={`M${P.x},${py(u)} H${P.x + P.w}`} stroke={TPAL.accent} strokeWidth={1.8} strokeDasharray="6 4" />
            <T x={P.x - 4} y={py(u) + 4} size={13} bold anchor="end" color={TPAL.accent}>
              u
            </T>
            <path d={DATA.map((v, i) => `${i ? "L" : "M"}${px(i)},${py(v)}`).join(" ")} fill="none" stroke={TPAL.blueprint} strokeWidth={2.2} strokeLinejoin="round" />
            {checked && hits.map((i) => <circle key={i} cx={px(i)} cy={py(DATA[i])} r={4.6} fill={ok ? TPAL.ok : TPAL.warn} stroke="#ffffff" strokeWidth={1} />)}
          </g>
          <T x={P.x + P.w} y={P.y + 17} size={13} anchor="end">
            tiempo
          </T>
          <Consola x={12} y={262} w={252} lines={[checked ? (error ? "IndexError: list index out of range" : String(hits.length)) : "sin ejecutar"]} tone={!checked ? "plain" : ok ? "ok" : "bad"} size={11.2} />
          {checked && <Badge x={376} y={288} text={ok ? "cinco pasos" : error ? "se sale de la lista" : hits.length > STEPS ? "cuenta de más" : "cuenta de menos"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "método",
    title: "Del problema al programa",
    say: "Teclear es la parte corta. Lo difícil es decidir qué hay que hacer.",
    steps: [
      <p key="a">Primero se <strong>entiende</strong> el problema: datos, resultado y casos raros. Después se diseñan los pasos.</p>,
      <p key="b">Se programa por partes y se prueba cada una. Si algo falla, casi siempre hay que revisar el diseño.</p>,
    ],
    scene: (beat) => <MethodScene beat={beat} />,
  },
  {
    eyebrow: "listas",
    title: "Muchos datos en una lista",
    say: "Contar, sumar o buscar el mayor se hacen igual: recorres la lista y llevas una variable al día.",
    steps: [
      <p key="a">Una <strong>lista</strong> guarda varios datos en orden. El primer índice es 0, así que con cuatro datos el último es 3.</p>,
      <p key="b">El bucle mira cada dato, la condición decide y el contador guarda el resultado.</p>,
    ],
    scene: (beat) => <ListScene beat={beat} />,
  },
  {
    eyebrow: "bibliotecas",
    title: "No empezar de cero",
    say: "Miles de personas ya han probado esas funciones. Es difícil que las tuyas salgan mejor a la primera.",
    doubt: ["¿Puedo usar cualquiera?", "Comprueba que alguien la mantiene, que su licencia te deja usarla y qué hace con tus datos."],
    steps: [
      <p key="a">Una <strong>biblioteca</strong> reúne funciones ya hechas y probadas. Se carga con <K>import</K>.</p>,
      <div key="b">
        <p>Algunas vienen con Python y otras se instalan aparte.</p>
        <Note tone="blue">Antes de escribir algo complicado, busca si ya existe.</Note>
      </div>,
    ],
    scene: (beat) => <LibScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "una pulsera que cuenta pasos",
  title: "¿Qué es un paso?",
  say: "La pulsera solo ve números que suben y bajan. Tu programa decide cuáles son pasos.",
  pista: "Un paso empieza cuando un dato supera el umbral y el anterior no lo superaba.",
  lead: "En la grabación hay 5 pasos, dos balanceos del brazo que no cuentan y, al principio, el final de un paso ya contado.",
  hint: "Elige el umbral, la condición y los datos que recorre el bucle. Los puntos marcan lo que cuenta el programa.",
  action: "Ejecutar",
  scene: (state, change) => <WalkScene state={state} change={change} />,
};

export default function L49Resolucion() {
  return <Leccion id="tec1b-49" title="Resolver problemas programando" initial={INITIAL} validate={validate} check={checkPedo} hojas={HOJAS} reto={RETO} />;
}

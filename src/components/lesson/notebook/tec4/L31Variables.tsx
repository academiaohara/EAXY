"use client";

import { Formula, Note } from "../primitives";
import { TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T, index } from "../tec3/hoja";
import { SpecRow } from "../tec3/piezas";
import { mark } from "./fila";
import { Code, CodeFila, Consola, K, Leccion, Listing, Var, wrap } from "./programacion";

/** Tecnología 4.º ESO · 05 Pensamiento computacional · 2. Python: variables, tipos y operaciones. */

const EGGS = 230;
const BOX = 12;
export const READ = ["input()", "int(input())", "float(input())"] as const;
export const OPS = ["/", "//", "%"] as const;
export const SAY = ['"Cajas: " + cajas', '"Cajas: " + str(cajas)', '"Cajas:", cajas'] as const;
export type Packer = { read: number; op1: number; op2: number; say: number };
const TYPES = ["str", "int", "float"] as const;

export const program = (p: Packer) => [`huevos = ${READ[p.read]}`, `cajas = huevos ${OPS[p.op1]} ${BOX}`, `sueltos = huevos ${OPS[p.op2]} ${BOX}`, `print(${SAY[p.say]})`, 'print("Sueltos:", sueltos)'];

/** Número como lo escribe Python: los float enteros llevan «.0». */
const show = (v: number, float: boolean) => (float && Number.isInteger(v) ? `${v}.0` : String(v));

/** Ejecuta el programa con 230 huevos y las reglas de tipos de Python. */
export function runPacker(p: Packer): { out: string[]; error: { line: number; text: string } | null } {
  const type = TYPES[p.read];
  const calc = (op: number) => {
    const v = op === 0 ? EGGS / BOX : op === 1 ? Math.floor(EGGS / BOX) : EGGS % BOX;
    const float = op === 0 || type === "float";
    return { text: show(v, float), type: float ? "float" : "int" };
  };
  if (type === "str") {
    const op = OPS[p.op1];
    return { out: [], error: { line: 1, text: op === "%" ? "TypeError: not all arguments converted during string formatting" : `TypeError: unsupported operand type(s) for ${op}: 'str' and 'int'` } };
  }
  const boxes = calc(p.op1);
  const loose = calc(p.op2);
  if (p.say === 0) return { out: [], error: { line: 3, text: `TypeError: can only concatenate str (not "${boxes.type}") to str` } };
  return { out: [`Cajas: ${boxes.text}`, `Sueltos: ${loose.text}`], error: null };
}

export function checkPacker(p: Packer) {
  const { out, error } = runPacker(p);
  if (error?.line === 1) return { ok: false, message: "El programa se detiene en la línea 2. Lo que devuelve input() es texto, y un texto no se puede dividir entre 12." };
  if (error) return { ok: false, message: "El programa se detiene en la línea 4. El signo + no une un texto con un número: convierte el número en texto o sepáralos con una coma." };
  if (out[0] !== "Cajas: 19") {
    if (p.op1 === 2) return { ok: false, message: "En cajas has guardado lo que sobra, no las cajas llenas." };
    if (p.op1 === 0) return { ok: false, message: "Salen 19,17 cajas. Una caja a medias no se puede vender: hace falta la división entera." };
    return { ok: false, message: "Salen 19.0 cajas. Los huevos se cuentan de uno en uno: el dato debe ser un número entero." };
  }
  if (out[1] !== "Sueltos: 2") return { ok: false, message: p.op2 === 1 ? "En sueltos has guardado las cajas llenas, no los huevos que sobran." : "Los huevos sueltos no pueden tener decimales. Busca el operador que da el resto." };
  return { ok: true, message: "Con 230 huevos se llenan 19 cajas y sobran 2. El programa sirve para cualquier cantidad." };
}

const INITIAL: Packer = { read: 0, op1: 0, op2: 0, say: 0 };
const read = (s: Partial<Packer>): Packer => ({ read: index(s.read, 3, 0), op1: index(s.op1, 3, 0), op2: index(s.op2, 3, 0), say: index(s.say, 3, 0) });

function AssignScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "La variable litros guarda 12.5" : "La variable litros pasa de 12.5 a 14.5"}>
      {() => (
        <>
          <Listing x={90} y={40} w={300} lines={["litros = 12.5", "litros = litros + 2"]} active={[beat]} size={17} row={34} />
          <Var x={165} y={184} w={150} name="litros" value={beat === 0 ? "12.5" : "14.5"} tone="on" />
          <T x={240} y={262} size={18} color={TPAL.muted}>
            {beat === 0 ? "se guarda un valor" : "12.5 + 2; el anterior se pierde"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function TypesScene({ beat }: { beat: number }) {
  const types = [
    ["int", "25", "entero"],
    ["float", "3.14", "decimal"],
    ["str", '"hola"', "texto"],
    ["bool", "True", "sí o no"],
  ];
  return (
    <Lienzo label={beat === 0 ? "Cuatro tipos de datos de Python" : "Sumar textos los une; sumar números da su suma"}>
      {() => (
        <>
          {beat === 0
            ? types.map(([name, value, what], k) => (
                <g key={name}>
                  <Var x={14 + k * 116} y={120} w={104} name={name} value={value} tone={k === 2 ? "on" : "plain"} />
                  <T x={66 + k * 116} y={186} size={17} color={TPAL.muted}>
                    {what}
                  </T>
                </g>
              ))
            : [
                ['"25" + "5"', '"255"', "textos: se unen", TPAL.accent],
                ["25 + 5", "30", "números: se suman", TPAL.blueprint],
              ].map(([a, b, what, color], k) => (
                <g key={a}>
                  <Code x={130} y={112 + k * 104} text={a} size={21} bold anchor="middle" color={color} />
                  <Flecha x1={218} y1={105 + k * 104} x2={274} y2={105 + k * 104} color={color} width={2.6} head={7} />
                  <Code x={340} y={112 + k * 104} text={b} size={23} bold anchor="middle" color={color} />
                  <T x={240} y={146 + k * 104} size={18} color={TPAL.muted}>
                    {what}
                  </T>
                </g>
              ))}
        </>
      )}
    </Lienzo>
  );
}

function DivideScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "17 latas llenan 3 cajas de 5" : "Tras llenar 3 cajas sobran 2 latas"}>
      {() => (
        <>
          {Array.from({ length: 3 }, (_, k) => (
            <rect key={k} x={24 + k * 122} y={78} width={112} height={86} rx={8} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.2} />
          ))}
          {Array.from({ length: 17 }, (_, k) => {
            const box = Math.floor(k / 5);
            const i = k % 5;
            const loose = box === 3;
            const x = loose ? 414 + i * 34 : 47 + box * 122 + (i < 3 ? i * 33 : 16 + (i - 3) * 33);
            const y = loose ? 121 : i < 3 ? 103 : 140;
            return <circle key={k} cx={q(x)} cy={y} r={13} fill={loose && beat >= 1 ? TPAL.copperLight : "#ffffff"} stroke={loose && beat >= 1 ? TPAL.warn : TPAL.steelStroke} strokeWidth={2.2} />;
          })}
          <Code x={196} y={204} text="17 // 5" size={20} bold anchor="middle" color={TPAL.blueprint} />
          <T x={196} y={236} size={19} bold color={TPAL.blueprint}>
            3 cajas
          </T>
          {beat >= 1 && (
            <g>
              <Code x={428} y={204} text="17 % 5" size={20} bold anchor="middle" color={TPAL.warn} />
              <T x={428} y={236} size={19} bold color={TPAL.warn}>
                sobran 2
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function PackerScene({ state: p, tested, onChange }: { state: Packer; tested: boolean; onChange: (p: Packer) => void }) {
  const run = runPacker(p);
  return (
    <Lienzo label={`Programa de la envasadora: ${program(p).join("; ")}`}>
      {() => (
        <>
          <CodeFila x={12} y={16} w={456} title="Línea 1; leer los huevos" options={READ} active={p.read} name="leer" onPick={(k) => onChange({ ...p, read: k })} />
          <CodeFila x={12} y={62} w={220} title="Línea 2; cajas" options={OPS} active={p.op1} name="cajas" size={15} onPick={(k) => onChange({ ...p, op1: k })} />
          <CodeFila x={248} y={62} w={220} title="Línea 3; sueltos" options={OPS} active={p.op2} name="sueltos" size={15} onPick={(k) => onChange({ ...p, op2: k })} />
          <CodeFila x={12} y={108} w={456} title="Línea 4; escribir" options={SAY} active={p.say} name="escribir" size={11} onPick={(k) => onChange({ ...p, say: k })} />
          <Listing x={12} y={150} w={256} lines={program(p)} size={12} bad={tested ? (run.error?.line ?? -1) : -1} />
          <Consola x={280} y={150} w={188} size={11} tone={!tested ? "plain" : run.error ? "bad" : checkPacker(p).ok ? "ok" : "plain"} lines={!tested ? ["entrada: 230"] : ["entrada: 230", ...(run.error ? wrap(run.error.text, 26) : run.out.map((l) => (l.length > 26 ? `${l.slice(0, 25)}…` : l)))]} />
          <SpecRow x={12} y={290} w={222} label="cajas llenas; 19" value={!tested ? "sin probar" : run.error ? "error" : run.out[0].slice(7, 13)} status={mark(tested, run.out[0] === "Cajas: 19")} />
          <SpecRow x={246} y={290} w={222} label="huevos sueltos; 2" value={!tested ? "sin probar" : run.error ? "error" : run.out[1].slice(9, 15)} status={mark(tested, run.out[1] === "Sueltos: 2")} />
        </>
      )}
    </Lienzo>
  );
}

export default function L31Variables() {
  return (
    <Leccion
      id="tec4-31"
      title="Python: variables y tipos"
      teoria={[
        {
          eyebrow: "variables",
          title: "Un nombre para cada valor",
          tutor: { say: ["Python escribe los decimales con punto: 12.5."], doubts: [{ id: "igual", label: "¿Y si escribo dos signos igual?", message: "Con uno solo se guarda un valor. Con dos, ==, se pregunta si dos valores son iguales y la respuesta es True o False." }] },
          scene: (beat) => <AssignScene beat={beat} />,
          steps: [
            <p key="a"><strong>Python</strong> es un lenguaje de programación escrito. Una <strong>variable</strong> es un nombre que guarda un valor. El signo <K>=</K> significa «guarda».</p>,
            <p key="b">La línea 2 calcula primero la parte derecha y guarda el resultado con el mismo nombre. En matemáticas esa igualdad sería imposible; aquí es una orden.</p>,
          ],
        },
        {
          eyebrow: "tipos",
          title: "El tipo cambia el resultado",
          tutor: { say: ["Las comillas convierten cualquier cosa en texto, también un número."] },
          scene: (beat) => <TypesScene beat={beat} />,
          steps: [
            <p key="a">Cada valor tiene un <strong>tipo</strong>. Los textos van entre comillas.</p>,
            <div key="b">
              <p>El mismo signo hace cosas distintas según el tipo. Mezclar un texto y un número con <K>+</K> da error.</p>
              <Note tone="purple">Lo que se lee con <K>input()</K> llega siempre como texto. <K>int()</K> lo convierte en entero y <K>str()</K>, un número en texto.</Note>
            </div>,
          ],
        },
        {
          eyebrow: "operadores",
          title: "Dividir y saber qué sobra",
          tutor: { say: ["Con la división entera y el resto se reparte sin decimales."], doubts: [{ id: "par", label: "¿Para qué más sirve el resto?", message: "Un número es par si su resto al dividir entre 2 es cero. También sirve para pasar minutos a horas y minutos." }] },
          scene: (beat) => <DivideScene beat={beat} />,
          steps: [
            <div key="a">
              <p>Hay 17 latas y cajas de 5. La división normal, <K>17 / 5</K>, da 3.4. La <strong>división entera</strong>, <K>17 // 5</K>, da las cajas llenas: 3.</p>
            </div>,
            <div key="b">
              <p>El operador <K>%</K> da el <strong>resto</strong>, lo que sobra:</p>
              <Formula tex={String.raw`17 - 3 \cdot 5 = 2`} />
            </div>,
          ],
        },
      ]}
      reto={{
        eyebrow: "una envasadora",
        title: "Envasa los huevos de una granja",
        lead: <>La granja ha recogido 230 huevos y usa cajas de 12. El programa debe decir cuántas cajas llena y cuántos huevos sobran.</>,
        hint: "Elige un fragmento para cada línea y ejecuta. Si Python encuentra un error, señala la línea y muestra su mensaje.",
        action: "Ejecutar el programa",
        initial: INITIAL,
        read,
        check: checkPacker,
        scene: (s, tested, onChange) => <PackerScene state={s} tested={tested} onChange={onChange} />,
        tutor: { say: ["Lee la última línea del error: dice qué tipos no encajan."], doubts: [{ id: "pista", label: "Dame una pista", message: "Primero convierte la entrada en un entero. Después usa // para las cajas y % para lo que sobra." }] },
      }}
    />
  );
}

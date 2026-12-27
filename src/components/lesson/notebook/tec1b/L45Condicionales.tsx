"use client";

import { Note } from "../primitives";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { CodeFila, Consola, K, Listing, Var } from "../tec4/programacion";
import { Linea } from "./informatica";
import { Leccion, type Hoja, type Reto } from "./leccion";

/** Tecnología e Ingeniería I · 05 Sistemas informáticos · 6. Condiciones y estructuras de decisión. */

export type Flag = "roja" | "amarilla" | "verde";
export const CMP = ["olas > 2", "olas >= 2", "olas == 2"] as const;
export const JOIN = ["and", "or"] as const;
export const FIRST = ["roja", "amarilla"] as const;
export type Rule = { cmp: number; join: number; first: number };
export const DAYS: readonly { olas: number; medusas: boolean; want: Flag }[] = [
  { olas: 0.4, medusas: false, want: "verde" },
  { olas: 1, medusas: false, want: "amarilla" },
  { olas: 2, medusas: false, want: "roja" },
  { olas: 2.6, medusas: false, want: "roja" },
  { olas: 0.5, medusas: true, want: "roja" },
];

export function flag(r: Rule, olas: number, medusas: boolean): Flag {
  const big = r.cmp === 0 ? olas > 2 : r.cmp === 1 ? olas >= 2 : olas === 2;
  const red = r.join === 0 ? big && medusas : big || medusas;
  const yellow = olas >= 1;
  if (r.first === 0) return red ? "roja" : yellow ? "amarilla" : "verde";
  return yellow ? "amarilla" : red ? "roja" : "verde";
}

const wave = (v: number) => `${String(v).replace(".", ",")} m`;
export function checkRule(r: Rule) {
  const bad = DAYS.find((d) => flag(r, d.olas, d.medusas) !== d.want);
  if (!bad) return { ok: true, message: "Los cinco días tienen su bandera. La condición más grave se pregunta primero, y basta con que se cumpla una de las dos causas." };
  if (r.first === 1) return { ok: false, message: "Con olas de 2 m sale amarilla. Se cumple la primera pregunta, olas de 1 m o más, y el programa ya no mira las demás." };
  if (r.join === 0) return { ok: false, message: `Con olas de ${wave(bad.olas)}${bad.medusas ? " y medusas" : " y sin medusas"} sale ${flag(r, bad.olas, bad.medusas)}. Con and hacen falta las dos causas a la vez.` };
  if (r.cmp === 0) return { ok: false, message: "Con olas de 2 m justos sale amarilla. El signo > deja fuera el valor límite." };
  return { ok: false, message: "Con olas de 2,6 m sale amarilla. El signo == solo acierta cuando miden 2 m exactos." };
}

export function code(r: Rule) {
  const red = `olas ${CMP[r.cmp].slice(5)} ${JOIN[r.join]} medusas:`;
  const rows = r.first === 0 ? [red, "roja", "olas >= 1:", "amarilla"] : ["olas >= 1:", "amarilla", red, "roja"];
  return [`if ${rows[0]}`, `    bandera = "${rows[1]}"`, `elif ${rows[2]}`, `    bandera = "${rows[3]}"`, "else:", "    bandera = \"verde\""];
}

type State = Rule & { checked: boolean };
const INITIAL: State = { cmp: 0, join: 0, first: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { cmp: index(s.cmp, 3, 0), join: index(s.join, 2, 0), first: index(s.first, 2, 1), checked: s.checked === true };
};

function LogicScene({ beat }: { beat: number }) {
  const rows = [
    ["x > 3", "True"],
    ["x == 8", "False"],
    ["x > 3 and x == 8", "False"],
    ["x > 3 or x == 8", "True"],
    ["not x > 3", "False"],
  ];
  return (
    <Lienzo label={beat === 0 ? "Con x igual a 5, x mayor que 3 es verdadero y x igual a 8 es falso" : "And pide las dos, or pide una y not da la vuelta"}>
      {() => (
        <>
          <Var x={195} y={32} w={90} name="x" value="5" tone="on" />
          {rows.slice(0, beat === 0 ? 2 : 5).map(([a, b], k) => (
            <g key={a}>
              <Linea x={50} y={88 + k * 45} w={250} text={a} />
              <Consola x={326} y={90 + k * 45} w={100} lines={[b]} tone={b === "True" ? "ok" : "bad"} size={17} />
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function BranchScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Con un 7 se ejecuta la segunda rama" : "Con un 3 no se cumple nada y se ejecuta else"}>
      {() => (
        <>
          <Var x={36} y={36} w={90} name="nota" value={beat === 0 ? "7" : "3"} tone="on" />
          <Listing x={36} y={92} w={300} lines={["if nota >= 9:", "    print(\"excelente\")", "elif nota >= 5:", "    print(\"aprobado\")", "else:", "    print(\"repasar\")"]} size={17} row={31} active={beat === 0 ? [2, 3] : [4, 5]} />
          <Consola x={352} y={172} w={112} lines={[beat === 0 ? "aprobado" : "repasar"]} tone="ok" size={17} />
        </>
      )}
    </Lienzo>
  );
}

function OrderScene({ beat }: { beat: number }) {
  const cols = [
    { x: 20, lines: ["if nota >= 5:", "    \"aprobado\"", "elif nota >= 9:", "    \"excelente\""], active: [0, 1], out: "aprobado", tone: "bad" as const },
    { x: 250, lines: ["if nota >= 9:", "    \"excelente\"", "elif nota >= 5:", "    \"aprobado\""], active: [0, 1], out: "excelente", tone: "ok" as const },
  ];
  return (
    <Lienzo label={beat === 0 ? "Con un 9,5 y la condición menor primero sale aprobado" : "Con la condición más exigente primero sale excelente"}>
      {() => (
        <>
          <Var x={190} y={34} w={100} name="nota" value="9.5" tone="on" />
          {cols.slice(0, beat + 1).map((c) => (
            <g key={c.x}>
              <Listing x={c.x} y={98} w={210} lines={c.lines} active={c.active} size={16} row={31} />
              <Consola x={c.x + 45} y={248} w={120} lines={[c.out]} tone={c.tone} size={17} />
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

const COLOR: Record<Flag, string> = { roja: "#dc2626", amarilla: "#facc15", verde: "#16a34a" };

function BeachScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { cmp, join, first, checked } = state;
  const ok = checkRule(state).ok;
  return (
    <Lienzo label={`Programa de la bandera: roja si ${CMP[cmp]} ${JOIN[join]} medusas`}>
      {() => (
        <>
          <Caption x={12} y={22} text="El programa" />
          <Listing x={12} y={30} w={246} lines={code(state)} size={12.5} row={23} />
          <CodeFila x={272} y={22} w={196} title="Olas para la roja" options={CMP} active={cmp} name="olas" size={9.5} onPick={(k) => change({ cmp: k })} />
          <CodeFila x={272} y={72} w={196} title="Olas y medusas se unen con" options={JOIN} active={join} name="unir" size={13} onPick={(k) => change({ join: k })} />
          <CodeFila x={272} y={122} w={196} title="Se pregunta primero por la" options={FIRST} active={first} name="primero" size={12} onPick={(k) => change({ first: k })} />
          <path d="M12,274 H468" stroke="#ca8a04" strokeWidth={2.4} strokeLinecap="round" />
          {DAYS.map((d, k) => {
            const x = 20 + k * 90;
            const got = flag(state, d.olas, d.medusas);
            const right = got === d.want;
            return (
              <g key={k} pointerEvents="none">
                <path d={`M${x + 20},274 V200`} stroke={TPAL.steelStroke} strokeWidth={3} strokeLinecap="round" />
                <path d={`M${x + 21},202 h36 l-7,11 l7,11 h-36 Z`} fill={checked ? COLOR[got] : "#ffffff"} stroke={TPAL.ink} strokeWidth={1.4} strokeLinejoin="round" />
                {checked && (
                  <T x={x + 70} y={220} size={18} bold color={right ? TPAL.ok : TPAL.warn}>
                    {right ? "✓" : "✗"}
                  </T>
                )}
                <T x={x + 28} y={248} size={14} bold anchor="start">
                  {wave(d.olas)}
                </T>
                <T x={x + 28} y={265} size={12.5} anchor="start" color={d.medusas ? TPAL.accent : TPAL.muted}>
                  {d.medusas ? "medusas" : "limpia"}
                </T>
              </g>
            );
          })}
          {checked ? (
            <Badge x={240} y={298} text={ok ? "cinco días bien" : "hay una bandera equivocada"} tone={ok ? "ok" : "warn"} />
          ) : (
            <T x={240} y={300} size={14} color={TPAL.muted}>
              cinco días para probar
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "condiciones",
    title: "Preguntas de sí o no",
    say: "Toda decisión de un programa acaba en una de estas dos palabras: True o False.",
    steps: [
      <p key="a">Una comparación da un valor <strong>lógico</strong>: verdadero o falso.</p>,
      <p key="b"><K>and</K> pide que se cumplan las dos, <K>or</K> se conforma con una y <K>not</K> da la vuelta a la respuesta.</p>,
    ],
    scene: (beat) => <LogicScene beat={beat} />,
  },
  {
    eyebrow: "if, elif, else",
    title: "Solo se toma un camino",
    say: "Python lee las condiciones de arriba abajo y se queda con la primera que se cumple.",
    doubt: ["¿Para qué sirve la sangría?", "Indica qué líneas pertenecen a cada rama. Si cambias los espacios, cambias el programa."],
    steps: [
      <p key="a">Con un 7, la primera condición falla y la segunda se cumple. Se ejecuta esa <strong>rama</strong> y se salta el resto.</p>,
      <p key="b">Si no se cumple ninguna, se ejecuta <K>else</K>.</p>,
    ],
    scene: (beat) => <BranchScene beat={beat} />,
  },
  {
    eyebrow: "orden",
    title: "Primero, lo más exigente",
    say: "Prueba siempre el valor límite. Ahí se esconden casi todos los fallos.",
    steps: [
      <p key="a">Un 9,5 también es mayor que 5. Si se pregunta antes por el 5, nunca llega a «excelente».</p>,
      <div key="b">
        <p>Se empieza por la condición más exigente.</p>
        <Note tone="red">Un 5 justo cumple <K>{"nota\u00a0>=\u00a05"}</K>, pero no <K>{"nota\u00a0>\u00a05"}</K>.</Note>
      </div>,
    ],
    scene: (beat) => <OrderScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "la bandera de una playa",
  title: "Rojo, amarillo o verde",
  say: "Cada día de abajo es una prueba. Fíjate en el que tiene olas de 2 metros justos.",
  pista: "La bandera roja tiene dos causas y basta con una. Decide si eso se escribe con and o con or.",
  lead: <>Roja si las olas miden 2&nbsp;m o más, o si hay medusas. Si no, amarilla desde 1&nbsp;m. Los demás días, verde.</>,
  hint: "Elige las tres piezas del programa. El código cambia contigo.",
  action: "Probar cinco días",
  scene: (state, change) => <BeachScene state={state} change={change} />,
};

export default function L45Condicionales() {
  return <Leccion id="tec1b-45" title="Condiciones y decisiones" initial={INITIAL} validate={validate} check={checkRule} hojas={HOJAS} reto={RETO} />;
}

"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja } from "./proyecto";

/** Tecnología e Ingeniería I · 02 Materiales · 11. Fabricación digital y control de calidad. */

/** Tolerancia (centésimas de mm) y coste de cada clase; la pieza B, más grande, cuesta el doble. */
export const TOLS = [20, 10, 5, 2] as const;
export const COST = [1, 2, 4, 9] as const;
export const FACTOR = [1, 2, 1] as const;
export const LENGTHS = [15, 30, 15] as const;
/** Hueco de la caja: 60,2 mm; sobran 20 centésimas sobre la suma de las cotas. */
export const ROOM = 20;
export const BUDGET = 12;
export const sumOf = (t: readonly number[]) => t.reduce((s, k) => s + TOLS[k], 0);
export const costOf = (t: readonly number[]) => t.reduce((s, k, i) => s + COST[k] * FACTOR[i], 0);

export function checkStack(t: readonly number[]) {
  const sum = sumOf(t);
  if (sum > ROOM) return { ok: false, message: `Si las tres salen en su máximo, miden ${n(60 + sum / 100)} mm y el hueco es de 60,2 mm. Algunas cajas no cerrarán.` };
  if (costOf(t) > BUDGET) return { ok: false, message: `Siempre encaja, pero cuesta ${costOf(t)} € y el tope es 12 €. Afloja la tolerancia donde más ahorre.` };
  return { ok: true, message: "En el peor caso miden 60,2 mm justos y cuestan 12 €. Has dejado más margen a la pieza cara y has apretado las baratas." };
}

type State = { tol: number[]; checked: boolean };
const INITIAL: State = { tol: [0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { tol: [0, 1, 2].map((k) => index(s.tol?.[k], 4, 0)), checked: s.checked === true };
};

function DigitalScene({ beat }: { beat: number }) {
  const steps = [
    ["CAD", "modelo en 3D", "blue"],
    ["CAM", "recorrido de la herramienta", "accent"],
    ["CNC", "la máquina lo ejecuta", "ok"],
    ["medir", "comparar con el modelo", "warn"],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Del modelo al recorrido de la herramienta" : "Del modelo a la pieza medida"}>
      {() =>
        steps.slice(0, beat === 0 ? 2 : 4).map(([a, b, tone], k) => (
          <g key={a}>
            {k > 0 && <Flecha x1={76} y1={3 + k * 78} x2={76} y2={17 + k * 78} width={2.6} />}
            <Caja x={20} y={20 + k * 78} w={112} h={48} text={a} tone={tone} size={21} />
            <T x={156} y={51 + k * 78} size={19} bold anchor="start">
              {b}
            </T>
          </g>
        ))
      }
    </Lienzo>
  );
}

function AddScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Fresar una escuadra a partir de un bloque" : "Fresar quita material y la impresión 3D lo añade por capas"}>
      {() => (
        <>
          <path d="M50,60 H190 V200 H50 Z" fill="none" stroke={TPAL.steelDark} strokeWidth={2} strokeDasharray="7 5" />
          <path d="M50,60 H90 V160 H190 V200 H50 Z" fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.4} />
          <path d="M118,82 q12,-10 22,2 M148,108 q12,-10 22,2 M112,124 q12,-10 22,2" fill="none" stroke={TPAL.warn} strokeWidth={3} strokeLinecap="round" />
          <T x={120} y={238} size={19} bold color={TPAL.warn}>
            quita material
          </T>
          <T x={120} y={264} size={16} color={TPAL.muted}>
            más preciso
          </T>
          {beat >= 1 && (
            <g>
              {Array.from({ length: 14 }, (_, k) => (
                <rect key={k} x={290} y={190 - k * 10} width={k < 4 ? 140 : 40} height={10} rx={4} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.8} />
              ))}
              <T x={360} y={238} size={19} bold color={TPAL.accent}>
                añade capas
              </T>
              <T x={360} y={264} size={16} color={TPAL.muted}>
                casi sin desperdicio
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function StackTheory({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una pieza de 20 milímetros con una décima de tolerancia" : "Tres piezas seguidas suman tres décimas"}>
      {() => (
        <>
          {[0, 1, 2].slice(0, beat === 0 ? 1 : 3).map((k) => (
            <g key={k}>
              <rect x={42 + k * 132} y={90} width={128} height={72} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.4} />
              <T x={106 + k * 132} y={133} size={20} bold color={TPAL.blueprint}>
                20 ± 0,1
              </T>
            </g>
          ))}
          {beat >= 1 && (
            <g>
              <path d="M42,178 v12 H434 v-12" fill="none" stroke={TPAL.ink} strokeWidth={2} />
              <T x={238} y={226} size={24} bold color={TPAL.warn}>
                60 ± 0,3
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function StackScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { tol, checked } = state;
  const sum = sumOf(tol);
  const fits = sum <= ROOM;
  const ok = checked && checkStack(tol).ok;
  const names = ["A", "B", "C"];
  // Las cotas van a 3 px por mm y los excesos, a 60 px por mm, para que se vean.
  const extra = tol.map((k) => (checked ? TOLS[k] * 0.6 : 0));
  const widths = LENGTHS.map((l, i) => l * 3 + extra[i]);
  const start = widths.map((_, i) => 26 + widths.slice(0, i).reduce((a, b) => a + b, 0));
  const slot = 180 + ROOM * 0.6;
  return (
    <Lienzo label={`Tolerancias de ${tol.map((k) => n(TOLS[k] / 100)).join(", ")} mm; suman ${n(sum / 100)} mm`}>
      {() => (
        <>
          <Caption x={12} y={26} text={checked ? "El peor caso, exagerado" : "Las tres piezas en su caja"} />
          <path d={`M12,60 H26 V142 H${q(26 + slot)} V60 h14 V156 H12 Z`} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1.8} />
          {names.map((a, i) => (
            <g key={a}>
              <rect x={q(start[i])} y={checked && !fits ? 52 : 72} width={q(widths[i])} height={68} fill={i === 1 ? TPAL.accentSoft : TPAL.blueprintSoft} stroke={i === 1 ? TPAL.accent : TPAL.blueprint} strokeWidth={2} />
              <T x={start[i] + widths[i] / 2} y={checked && !fits ? 92 : 112} size={18} bold color={i === 1 ? TPAL.accent : TPAL.blueprint}>
                {a}
              </T>
            </g>
          ))}
          <T x={122} y={182} size={14} bold>
            hueco: 60,2 mm como mínimo
          </T>
          {checked && <Badge x={122} y={220} text={ok ? "todas las cajas cierran" : fits ? "demasiado caro" : "no entra"} tone={ok ? "ok" : "warn"} />}
          <T x={122} y={268} size={12.5} color={TPAL.muted}>
            A y C: 15 mm; cuestan 1; 2; 4 o 9 €
          </T>
          <T x={122} y={288} size={12.5} color={TPAL.muted}>
            B: 30 mm; cuesta el doble
          </T>
          {names.map((a, i) => (
            <Fila key={a} y={26 + i * 54} title={`Pieza ${a}`} name={`pieza ${a}`} options={TOLS.map((v) => `±${n(v / 100)}`)} active={tol[i]} onPick={(k) => change({ tol: tol.map((v, j) => (j === i ? k : v)) })} />
          ))}
          <Caption x={256} y={196} text="Revisión" />
          <SpecRow x={256} y={204} w={206} label="miden hasta 60,2 mm" value={checked ? n(60 + sum / 100) : "sin medir"} status={mark(checked, fits)} />
          <SpecRow x={256} y={232} w={206} label="coste: hasta 12 €" value={checked ? `${costOf(tol)} €` : "sin sumar"} status={mark(checked, costOf(tol) <= BUDGET)} />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "fabricación digital",
    title: "Del modelo a la pieza",
    say: "El último paso importa tanto como el primero: si no se mide, no se sabe si ha salido bien.",
    steps: [
      <p key="a">En <strong>CAD</strong> se dibuja la pieza con sus medidas. El <strong>CAM</strong> calcula por dónde debe pasar la herramienta.</p>,
      <p key="b">Una máquina de <strong>control numérico</strong> ejecuta ese programa. Al final se mide la pieza y se compara con el modelo.</p>,
    ],
    scene: (beat) => <DigitalScene beat={beat} />,
  },
  {
    eyebrow: "dos caminos",
    title: "Quitar o añadir",
    say: "Para mil tapones iguales, ninguna de las dos: ahí conviene un molde.",
    steps: [
      <p key="a">La fabricación <strong>sustractiva</strong> parte de un bloque y quita lo que sobra. Da precisión y deja viruta.</p>,
      <p key="b">La <strong>aditiva</strong> pone material capa a capa. Permite formas huecas y complejas, y conviene en series cortas.</p>,
    ],
    scene: (beat) => <AddScene beat={beat} />,
  },
  {
    eyebrow: "tolerancias",
    title: "Los errores se suman",
    say: "Piensa en el peor caso: que las tres piezas salgan largas a la vez.",
    doubt: ["¿Por qué no pedir siempre ±0,01?", "Porque cada décima que se aprieta encarece la pieza: máquina mejor, más tiempo y más piezas rechazadas."],
    steps: [
      <p key="a">Ninguna pieza sale exacta. Una de 20&nbsp;±&nbsp;0,1&nbsp;mm puede medir hasta 20,1.</p>,
      <div key="b">
        <p>Al montar varias seguidas, en el peor caso se suman las tolerancias.</p>
        <Formula tex={String.raw`0{,}1 + 0{,}1 + 0{,}1 = 0{,}3\ \text{mm}`} />
        <Note tone="blue">Las tres juntas pueden medir hasta 60,3 mm.</Note>
      </div>,
    ],
    scene: (beat) => <StackTheory beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "tres piezas en una caja",
  title: "Que siempre encaje",
  say: "La suma de las tres tolerancias tiene un tope. Reparte ese margen con cabeza.",
  pista: "Las cotas suman 60 mm, así que quedan 0,2 mm para repartir. A la pieza B le sale caro apretar: dale a ella más margen.",
  lead: <>Las piezas A, B y C van seguidas en un hueco de 60,2&nbsp;mm. Tienen que entrar siempre, y no pueden costar más de 12&nbsp;€.</>,
  hint: "Elige la tolerancia de cada pieza, en milímetros. Cuanto más pequeña, más cuesta fabricarla.",
  action: "Montar el peor caso",
  scene: (state, change) => <StackScene state={state} change={change} />,
};

export default function L19Tolerancias() {
  return <Leccion id="tec1b-19" title="Fabricación digital y calidad" initial={INITIAL} validate={validate} check={(s) => checkStack(s.tol)} hojas={HOJAS} reto={RETO} />;
}

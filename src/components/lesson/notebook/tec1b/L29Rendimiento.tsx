"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Chip, Lienzo, T } from "../tec3/hoja";
import { PowerFlow } from "../tec3/mecanica";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion, type Hoja, type Reto } from "./leccion";

/** Tecnología e Ingeniería I · 03 Sistemas mecánicos · 9. Rendimiento y pérdidas mecánicas. */

export const FIXES = [
  { name: "tensar la correa", cost: 20 },
  { name: "sinfín por engranajes", cost: 300 },
  { name: "engrasar la cadena", cost: 10 },
  { name: "aceite nuevo al sinfín", cost: 30 },
] as const;
export const INPUT = 2000;
export const NEED = 1500;
export const BUDGET = 325;
/** Rendimiento de correa, reductor y cadena según lo que se haya arreglado. */
export const stages = (on: readonly boolean[]) => [on[0] ? 0.95 : 0.8, on[1] ? 0.95 : on[3] ? 0.65 : 0.6, on[2] ? 0.97 : 0.85] as const;
/** Potencia (W) a la entrada y después de cada etapa. */
export const flow = (on: readonly boolean[]) => stages(on).reduce<number[]>((w, e) => [...w, w[w.length - 1] * e], [INPUT]);
export const bill = (on: readonly boolean[]) => FIXES.reduce((s, f, k) => s + (on[k] ? f.cost : 0), 0);

export function checkBelt(on: readonly boolean[]) {
  const out = n(flow(on)[3], 0);
  if (bill(on) > BUDGET) return { ok: false, message: on[1] && on[3] ? `Son ${bill(on)} € y hay 325. Si quitas el sinfín, su aceite ya no hace falta.` : `Son ${bill(on)} € y hay 325. No llega para todo: deja fuera la reparación que menos recupera.` };
  if (flow(on)[3] < NEED) {
    if (!on[1]) return { ok: false, message: `Llegan ${out} W de los 1500 que hacen falta. El sinfín sigue perdiendo ${on[3] ? "el 35" : "el 40"} % de lo que recibe, y eso no lo compensan las demás etapas.` };
    return { ok: false, message: `Llegan ${out} W. Has cambiado la etapa peor, pero falta un poco. Mira cuál de las otras dos pierde más.` };
  }
  return { ok: true, message: `Llegan ${out} W por ${bill(on)} €. Has empezado por la etapa que más perdía y después por la segunda.` };
}

type State = { on: boolean[]; checked: boolean };
const INITIAL: State = { on: [false, false, false, false], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { on: FIXES.map((_, k) => Array.isArray(s.on) && s.on[k] === true), checked: s.checked === true };
};

function LossScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un reductor recibe 2000 vatios y entrega 1700" : "Los 300 vatios que faltan salen como calor"}>
      {() => (
        <>
          <rect x={40} y={70} width={120} height={120} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.4} />
          <rect x={180} y={50} width={120} height={160} rx={8} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.4} />
          <rect x={320} y={70} width={120} height={102} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2.4} />
          <T x={100} y={137} size={21} bold color={TPAL.blueprint}>
            2000 W
          </T>
          <T x={240} y={137} size={20} bold>
            reductor
          </T>
          <T x={380} y={128} size={21} bold color={TPAL.ok}>
            1700 W
          </T>
          {beat >= 1 && (
            <g>
              <path d="M231,214 h18 v28 h10 l-19,20 l-19,-20 h10 Z" fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2.4} strokeLinejoin="round" />
              <T x={240} y={290} size={20} bold color={TPAL.warn}>
                300 W de calor
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function CascadeScene({ beat }: { beat: number }) {
  const watts = [1000, 900, 720];
  return (
    <Lienzo label={beat === 0 ? "Primera etapa: de 1000 a 900 vatios" : "Segunda etapa: de 900 a 720 vatios"}>
      {() => (
        <>
          <PowerFlow x={50} y={90} w={360} h={120} watts={watts} full={1000} shown={beat + 1} />
          <T x={50} y={74} size={19} bold color={TPAL.blueprint}>
            1000 W
          </T>
          <T x={230} y={74} size={19} bold color={TPAL.blueprint}>
            900 W
          </T>
          <T x={118} y={156} size={19} bold>
            90 %
          </T>
          {beat >= 1 && (
            <g>
              <T x={412} y={74} size={19} bold color={TPAL.blueprint}>
                720 W
              </T>
              <T x={300} y={156} size={19} bold>
                80 %
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function TorqueScene({ beat }: { beat: number }) {
  const rows = [
    ["motor", 5, TPAL.warn, TPAL.warnSoft],
    ["sin pérdidas", 40, TPAL.steelStroke, TPAL.steelLight],
    ["real, con el 90 %", 36, TPAL.ok, TPAL.okSoft],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Par de 5 newtons metro multiplicado por 8" : "Con pérdidas, el par de salida es 36"}>
      {() =>
        rows.slice(0, beat + 2).map(([name, v, color, soft], k) => (
          <g key={name}>
            <T x={30} y={48 + k * 96} size={18} bold anchor="start">
              {name}
            </T>
            <rect x={30} y={58 + k * 96} width={q(v * 7.6)} height={40} fill={soft} stroke={color} strokeWidth={2.4} />
            <T x={42 + v * 7.6} y={85 + k * 96} size={20} bold anchor="start" color={color}>
              {`${v} N·m`}
            </T>
          </g>
        ))
      }
    </Lienzo>
  );
}

function RepairScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { on, checked } = state;
  const shown = checked ? on : INITIAL.on;
  const watts = flow(shown);
  const ok = checked && checkBelt(on).ok;
  const names = ["correa", on[1] && checked ? "engranajes" : "sinfín", "cadena"];
  return (
    <Lienzo label={`Transmisión con ${FIXES.filter((_, k) => on[k]).map((f) => f.name).join(", ") || "ninguna reparación"}`}>
      {() => (
        <>
          <Caption x={12} y={26} text={checked ? "Después de reparar" : "Medido hoy"} />
          <PowerFlow x={16} y={92} w={216} h={90} watts={watts} full={INPUT} />
          {names.map((name, k) => (
            <T key={name} x={52 + k * 72} y={56} size={13.5} bold>
              {name}
            </T>
          ))}
          {stages(shown).map((e, k) => (
            <T key={k} x={52 + k * 72} y={76} size={13.5} bold color={e < 0.7 ? TPAL.warn : TPAL.blueprint}>
              {`${n(e * 100, 0)} %`}
            </T>
          ))}
          <T x={12} y={236} size={13.5} bold anchor="start" color={TPAL.blueprint}>
            entran 2000 W
          </T>
          <T x={236} y={236} size={13.5} bold anchor="end" color={TPAL.blueprint}>
            {`salen ${n(watts[3], 0)} W`}
          </T>
          {checked && <Badge x={122} y={274} text={ok ? "la cinta arranca" : bill(on) > BUDGET ? "demasiado caro" : "falta potencia"} tone={ok ? "ok" : "warn"} />}
          <Caption x={256} y={26} text="Reparaciones" />
          {FIXES.map((f, k) => (
            <Chip key={f.name} x={256} y={34 + k * 34} w={206} h={28} text={`${f.name}; ${f.cost} €`} label={`reparación: ${f.name}`} active={on[k]} onPress={() => change({ on: on.map((v, i) => (i === k ? !v : v)) })} />
          ))}
          <Caption x={256} y={192} text="Prueba" />
          <SpecRow x={256} y={200} w={206} label="salida: 1500 W o más" value={checked ? n(watts[3], 0) : "sin medir"} status={mark(checked, watts[3] >= NEED)} />
          <SpecRow x={256} y={228} w={206} label="coste: hasta 325 €" value={`${bill(on)} €`} status={mark(checked, bill(on) <= BUDGET)} />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "rendimiento",
    title: "Lo que entra y lo que sale",
    say: "La energía que falta no ha desaparecido: ha calentado la máquina.",
    doubt: ["¿De dónde sale ese calor?", "Del rozamiento entre dientes y en los cojinetes, de las correas que deslizan y del aceite que se remueve. Engrasar y alinear bien los ejes lo reduce."],
    steps: [
      <div key="a">
        <p>El <strong>rendimiento</strong> es la parte útil de lo que se recibe.</p>
        <Formula tex={String.raw`\eta = \frac{1700}{2000} = 0{,}85 = 85\ \%`} />
      </div>,
      <p key="b">El resto son <strong>pérdidas</strong>. Casi todas acaban en calor por rozamiento, y por eso los reductores se calientan.</p>,
    ],
    scene: (beat) => <LossScene beat={beat} />,
  },
  {
    eyebrow: "varias etapas",
    title: "Cada etapa pierde de lo que queda",
    say: "La segunda etapa no recibe los 1000 W, solo lo que deja pasar la primera.",
    steps: [
      <p key="a">La primera etapa deja pasar el 90&nbsp;%: de 1000&nbsp;W quedan 900.</p>,
      <div key="b">
        <p>La segunda deja pasar el 80&nbsp;% de esos 900. Los rendimientos <strong>se multiplican</strong>.</p>
        <Formula tex={String.raw`1000 \cdot 0{,}90 \cdot 0{,}80 = 720\ \text{W}`} />
        <Note tone="blue">El total, 72 %, es peor que la peor etapa.</Note>
      </div>,
    ],
    scene: (beat) => <CascadeScene beat={beat} />,
  },
  {
    eyebrow: "par con pérdidas",
    title: "Las vueltas no se pierden",
    say: "Los dientes no patinan, así que la velocidad sale exacta. Lo que baja es el par.",
    steps: [
      <div key="a">
        <p>Un motor de 5&nbsp;N·m mueve un reductor que divide la velocidad entre 8. Sin pérdidas:</p>
        <Formula tex={String.raw`5 \cdot 8 = 40\ \text{N·m}`} />
      </div>,
      <div key="b">
        <p>Con un rendimiento del 90&nbsp;%, la velocidad es la misma y el par baja.</p>
        <Formula tex={String.raw`5 \cdot 8 \cdot 0{,}90 = 36\ \text{N·m}`} />
      </div>,
    ],
    scene: (beat) => <TorqueScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "una cinta que no arranca",
  title: "Dónde se va la potencia",
  say: "Antes de gastar, mira cuánto pierde cada etapa. No todas las reparaciones valen lo mismo.",
  pista: "Multiplica los tres rendimientos para cada plan. Lo que gana una etapa se nota en todo lo que llega después.",
  lead: <>Una cinta transportadora necesita 1500&nbsp;W y le llegan 816. Repara la transmisión sin pasar de 325&nbsp;€.</>,
  hint: "Elige las reparaciones. El dibujo muestra lo que se ha medido hoy en cada etapa; la flecha naranja es calor.",
  action: "Reparar y medir",
  scene: (state, change) => <RepairScene state={state} change={change} />,
};

export default function L29Rendimiento() {
  return <Leccion id="tec1b-29" title="Rendimiento y pérdidas" initial={INITIAL} validate={validate} check={(s) => checkBelt(s.on)} hojas={HOJAS} reto={RETO} />;
}

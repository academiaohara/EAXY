"use client";

import { Formula, Note } from "../primitives";
import { Badge, ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { Pliego, leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Lienzo, T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Bola, CATION, Leccion2 } from "./piezas";

/** Tecnología Industrial II · 03 Materiales no férreos y ciclo de utilización · 4. Polímeros y polimerización. */

export const MONOMERS = [10, 15, 20, 25, 30, 35] as const;
export const STARTERS = [1, 2, 3, 4, 5, 6] as const;
const MERO = 28;
const TOTAL = 840;
const MEAN = 168;
export type Batch = { mono: number; init: number };
/** Reparte los monómeros entre las cadenas que ha abierto el iniciador. */
export function chains(s: Batch) {
  const [m, i] = [MONOMERS[s.mono], STARTERS[s.init]];
  return Array.from({ length: i }, (_, k) => Math.floor(m / i) + (k < m % i ? 1 : 0));
}
export const mean = (s: Batch) => (MERO * MONOMERS[s.mono]) / STARTERS[s.init];

export function checkBatch(s: Batch) {
  const mass = MERO * MONOMERS[s.mono];
  const m = mean(s);
  if (mass !== TOTAL) return { ok: false, message: `${MONOMERS[s.mono]} monómeros de 28 u son ${mass} u de polietileno, y hacen falta ${TOTAL}. En la adición no se pierde masa.` };
  if (m !== MEAN) return { ok: false, message: `${STARTERS[s.init]} ${s.init ? "cadenas se reparten" : "cadena se queda con"} los 30 monómeros: ${n(m, 0)} u de media. ${m > MEAN ? "Salen demasiado largas: faltan puntos de arranque." : "Salen demasiado cortas: hay demasiados puntos de arranque."}` };
  return { ok: true, message: "Con 30 monómeros y 5 moléculas de iniciador salen 5 cadenas de 6 meros. Su masa es 6 por 28, es decir, 168 u. Más iniciador daría cadenas más cortas." };
}

type State = Batch & { checked: boolean };
const INITIAL: State = { mono: 0, init: 0, checked: false };

const H = { fill: "#ffffff", stroke: TPAL.steelStroke };
/** Fila de `k` átomos de carbono con sus hidrógenos; `double` pinta doble el primer enlace. */
function Carbonos({ x, y, k, double = false, ends = false, gap = 46 }: { x: number; y: number; k: number; double?: boolean; ends?: boolean; gap?: number }) {
  const at = (i: number) => x + i * gap;
  return (
    <g pointerEvents="none">
      <g stroke={TPAL.ink} strokeWidth={3}>
        {double ? <path d={`M${at(0)},${y - 5} H${at(1)} M${at(0)},${y + 5} H${at(1)}`} stroke={TPAL.warn} /> : <path d={`M${ends ? x - 34 : x},${y} H${at(k - 1) + (ends ? 34 : 0)}`} />}
        {Array.from({ length: k }, (_, i) => (
          <path key={i} d={`M${at(i)},${y - 36} V${y + 36}`} strokeWidth={2.2} />
        ))}
      </g>
      {Array.from({ length: k }, (_, i) => (
        <g key={i}>
          <Bola x={at(i)} y={y} r={15} text="C" size={17} />
          <Bola x={at(i)} y={y - 38} r={10} text="H" size={13} {...H} />
          <Bola x={at(i)} y={y + 38} r={10} text="H" size={13} {...H} />
        </g>
      ))}
    </g>
  );
}

function MeroScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Monómero de etileno, con un doble enlace" : "Cadena de polietileno con un mero señalado"}>
      {() =>
        beat === 0 ? (
          <>
            <Carbonos x={205} y={136} k={2} double gap={70} />
            <T x={240} y={232} size={23} bold color={TPAL.accent}>
              etileno: el monómero
            </T>
            <T x={240} y={68} size={20} bold color={TPAL.warn}>
              doble enlace
            </T>
          </>
        ) : (
          <>
            <rect x={193} y={78} width={92} height={116} rx={10} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2} strokeDasharray="6 4" pointerEvents="none" />
            <Carbonos x={78} y={136} k={8} ends />
            <T x={239} y={222} size={22} bold color={TPAL.accent}>
              un mero
            </T>
            <T x={240} y={48} size={22} bold>
              polietileno
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

const Oh = ({ x, y }: { x: number; y: number }) => <Bola x={x} y={y} r={17} text="OH" size={15} {...CATION} />;
function AdditionScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El iniciador abre el doble enlace del etileno" : "La cadena crece y un grupo OH la cierra"}>
      {() =>
        beat === 0 ? (
          <>
            <Oh x={54} y={150} />
            <T x={90} y={157} size={24} bold>
              +
            </T>
            <Carbonos x={128} y={150} k={2} double gap={50} />
            <ForceArrow x1={212} y1={150} x2={262} y2={150} color={TPAL.ink} width={3} />
            <path d="M296,150 H342 M342,150 H436" stroke={TPAL.ink} strokeWidth={3} pointerEvents="none" />
            <Oh x={292} y={150} />
            <Carbonos x={342} y={150} k={2} gap={50} />
            <circle cx={440} cy={150} r={6} fill={TPAL.warn} pointerEvents="none" />
            <T x={153} y={238} size={20} bold color={TPAL.warn}>
              se abre
            </T>
            <T x={440} y={128} size={19} bold color={TPAL.warn}>
              libre
            </T>
          </>
        ) : (
          <>
            <path d="M42,90 H440 M42,222 H430" stroke={TPAL.ink} strokeWidth={3} pointerEvents="none" />
            <Oh x={38} y={90} />
            <Carbonos x={92} y={90} k={6} />
            <T x={394} y={78} size={20} bold color={TPAL.accent}>
              crece
            </T>
            <path d="M430,82 L444,90 L430,98 Z" fill={TPAL.ink} pointerEvents="none" />
            <Oh x={38} y={222} />
            <Carbonos x={92} y={222} k={8} gap={42} />
            <Oh x={434} y={222} />
            <T x={240} y={296} size={20} bold color={TPAL.ok}>
              cadena terminada
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function CondensationScene({ beat }: { beat: number }) {
  const box = (x: number, y: number, w: number, text: string, fill: string, stroke: string) => (
    <g>
      <rect x={x} y={y} width={w} height={42} rx={9} fill={fill} stroke={stroke} strokeWidth={2.2} pointerEvents="none" />
      <T x={x + w / 2} y={y + 28} size={20} bold color={stroke}>
        {text}
      </T>
    </g>
  );
  return (
    <Lienzo label={beat === 0 ? "En la condensación se desprende una molécula pequeña" : "Masa de una cadena de polietileno con 5350 meros"}>
      {() =>
        beat === 0 ? (
          <>
            {box(50, 60, 150, "monómero 1", TPAL.blueprintSoft, TPAL.blueprint)}
            {box(280, 60, 150, "monómero 2", TPAL.copperLight, TPAL.copperDark)}
            <T x={240} y={89} size={26} bold>
              +
            </T>
            <ForceArrow x1={186} y1={118} x2={186} y2={176} color={TPAL.ink} width={3} />
            <ForceArrow x1={300} y1={118} x2={366} y2={176} color={TPAL.warn} width={3} />
            <path d="M46,208 H314" stroke={TPAL.ink} strokeWidth={3} pointerEvents="none" />
            {box(66, 187, 114, "mero 1", TPAL.blueprintSoft, TPAL.blueprint)}
            {box(180, 187, 114, "mero 2", TPAL.copperLight, TPAL.copperDark)}
            {box(344, 187, 100, "alcohol", TPAL.warnSoft, TPAL.warn)}
            <T x={180} y={258} size={20} bold>
              polímero
            </T>
            <T x={394} y={258} size={20} bold color={TPAL.warn}>
              sale fuera
            </T>
          </>
        ) : (
          <>
            {Array.from({ length: 11 }, (_, k) => k !== 7 && k !== 8 && <circle key={k} cx={50 + k * 38} cy={120} r={16} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.2} pointerEvents="none" />)}
            <T x={335} y={126} size={26} bold>
              …
            </T>
            <T x={50} y={84} size={20} bold color={TPAL.blueprint}>
              28 u
            </T>
            <path d="M34,150 v12 H446 v-12" fill="none" stroke={TPAL.ink} strokeWidth={2} pointerEvents="none" />
            <T x={240} y={190} size={22} bold>
              5350 meros
            </T>
            <T x={240} y={236} size={26} bold color={TPAL.accent}>
              149 800 u
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function ReactorScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { mono, init, checked } = state;
  const ok = checkBatch(state).ok;
  const rows = chains(state);
  const mass = MERO * MONOMERS[mono];
  const y0 = 114 - (rows.length - 1) * 15;
  return (
    <Lienzo label={`${MONOMERS[mono]} monómeros y ${STARTERS[init]} moléculas de iniciador`}>
      {() => (
        <>
          <rect x={8} y={10} width={464} height={206} rx={10} fill={TPAL.panel} stroke={TPAL.steelDark} strokeWidth={2} pointerEvents="none" />
          {checked
            ? rows.map((len, k) => {
                const y = y0 + k * 30;
                const x0 = 240 - ((len - 1) * 11.8) / 2;
                return (
                  <g key={k} pointerEvents="none">
                    <path d={`M${q(x0 - 13)},${y} H${q(x0 + len * 11.8)}`} stroke={TPAL.ink} strokeWidth={2} />
                    {Array.from({ length: len }, (_, j) => (
                      <circle key={j} cx={q(x0 + j * 11.8)} cy={y} r={5.4} fill={TPAL.blueprint} />
                    ))}
                    {[x0 - 13, x0 + len * 11.8].map((x) => (
                      <circle key={x} cx={q(x)} cy={y} r={5.4} fill={TPAL.copperMid} stroke={TPAL.copperDark} strokeWidth={1.4} />
                    ))}
                  </g>
                );
              })
            : [
                ...Array.from({ length: MONOMERS[mono] }, (_, k) => <circle key={`m${k}`} cx={42 + (k % 10) * 31 + (Math.floor(k / 10) % 2) * 14} cy={50 + Math.floor(k / 10) * 42} r={7} fill={TPAL.blueprint} pointerEvents="none" />),
                ...Array.from({ length: STARTERS[init] }, (_, k) => (
                  <g key={`i${k}`} pointerEvents="none">
                    <path d={`M400,${44 + k * 28} h18`} stroke={TPAL.copperDark} strokeWidth={2} />
                    <circle cx={400} cy={44 + k * 28} r={7} fill={TPAL.copperMid} stroke={TPAL.copperDark} strokeWidth={1.4} />
                    <circle cx={418} cy={44 + k * 28} r={7} fill={TPAL.copperMid} stroke={TPAL.copperDark} strokeWidth={1.4} />
                  </g>
                )),
              ]}
          <Fila x={12} w={220} y={234} title="Monómeros de etileno" options={MONOMERS.map(String)} active={mono} name="monómeros" onPick={(v) => change({ mono: v })} />
          <Fila x={248} w={220} y={234} title="Moléculas de iniciador" options={STARTERS.map(String)} active={init} name="iniciador" onPick={(v) => change({ init: v })} />
          <Pliego x={12} y={270} w={220} rows={[["Plástico: 840 u", checked ? `${mass} u` : "sin probar", mark(checked, mass === TOTAL)]]} />
          <Pliego x={248} y={270} w={220} rows={[["Cadena media: 168 u", checked ? `${n(mean(state), 0)} u` : "sin probar", mark(checked, mean(state) === MEAN)]]} />
          {checked && <Badge x={240} y={307} text={ok ? "lote aceptado" : "lote rechazado"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "polímeros",
    title: "Moléculas en cadena",
    say: "Una cadena real tiene miles de meros. Aquí solo se ven unos pocos.",
    doubt: ["¿Qué cambia con la longitud?", "Cuanto más larga es la cadena, más alto es el punto de fusión y más rígido y resistente es el plástico."],
    steps: [
      <p key="a">Un <strong>monómero</strong> es una molécula pequeña que se puede enlazar con otras. El etileno puede hacerlo porque tiene un doble enlace.</p>,
      <p key="b">Al unirse muchos forman un <strong>polímero</strong>. La unidad que se repite en la cadena es el <strong>mero</strong>.</p>,
    ],
    scene: (beat) => <MeroScene beat={beat} />,
  },
  {
    eyebrow: "adición",
    title: "Abrir, crecer y cerrar",
    say: "El iniciador abre el primer doble enlace. A partir de ahí, la reacción sigue sola.",
    doubt: ["¿De dónde salen los OH?", "Del iniciador, que aquí es agua oxigenada. Cada molécula, H₂O₂, se parte en dos grupos OH."],
    steps: [
      <p key="a">Un grupo OH del <strong>iniciador</strong> se une a un carbono. El doble enlace se abre y deja un enlace libre en el otro extremo.</p>,
      <p key="b">Cada monómero que llega alarga la cadena. Termina cuando otro OH <strong>cierra</strong> el extremo o se juntan dos cadenas.</p>,
    ],
    scene: (beat) => <AdditionScene beat={beat} />,
  },
  {
    eyebrow: "condensación y masa",
    title: "Lo que sale y lo que queda",
    say: "En la adición, la masa de los monómeros se conserva. En la condensación, una parte sale.",
    steps: [
      <p key="a">En la <strong>condensación</strong>, al unirse dos monómeros se desprende una molécula pequeña, como agua o alcohol. Así se obtiene el PET de las botellas.</p>,
      <div key="b">
        <p>El <strong>grado de polimerización</strong> es el número de meros de la cadena.</p>
        <Formula tex="GP=\frac{149\,800}{28}=5350" />
        <Note tone="purple">Si hay condensación, resta antes la masa de lo que sale.</Note>
      </div>,
    ],
    scene: (beat) => <CondensationScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "regular la longitud",
  title: "Cadenas a medida",
  say: "El iniciador decide cuántas cadenas empiezan. Los monómeros se reparten entre todas.",
  pista: "Divide 168 entre la masa de un mero. Así sabrás cuántos lleva cada cadena.",
  lead: <>Obtén 840&nbsp;u de polietileno con cadenas de 168&nbsp;u de media. Cada monómero de etileno tiene una masa de 28&nbsp;u.</>,
  hint: "Cada molécula de iniciador da una cadena y cierra sus dos extremos. Su masa no se cuenta.",
  action: "Polimerizar",
  scene: (state, change) => <ReactorScene state={state} change={change} />,
};

export default function L27Polimerizacion() {
  return <Leccion2 id="tec2b-27" title="Polímeros y polimerización" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { mono: 6, init: 6 })} check={checkBatch} hojas={HOJAS} reto={RETO} />;
}

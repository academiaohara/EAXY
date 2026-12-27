"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, Press } from "../tec3/piezas";
import { Bola, Leccion2, Ts } from "./piezas";

/** Tecnología Industrial II · 01 Estructura de los materiales y ensayos · 5. Enlace covalente y el carbono. */

/** Enlaces C₁–C₂, C₂–C₃ y C₃–N (0: simple, 1: doble, 2: triple) y pares libres del nitrógeno. */
export type Bonds = { left: number; mid: number; right: number; lone: number };
/** Electrones alrededor de cada átomo pesado: dos por cada par compartido o libre. */
export function around(b: Bonds) {
  const [l, m, r] = [b.left + 1, b.mid + 1, b.right + 1];
  return [2 * (2 + l), 2 * (1 + l + m), 2 * (m + r), 2 * (r + b.lone)];
}
const WHO = ["El primer carbono", "El segundo carbono", "El tercer carbono", "El nitrógeno"];

export function checkBonds(b: Bonds) {
  const a = around(b);
  const bad = a.findIndex((v) => v !== 8);
  if (bad >= 0) return { ok: false, message: `${WHO[bad]} tiene ${a[bad]} electrones a su alrededor y necesita 8. ${a[bad] < 8 ? "Le faltan pares." : "Le sobran pares."}` };
  return { ok: true, message: "Doble, simple y triple, con un par libre en el nitrógeno. Es el acrilonitrilo, del que se fabrican el ABS y la fibra de carbono." };
}

type State = Bonds & { checked: boolean };
const INITIAL: State = { left: 0, mid: 0, right: 0, lone: 0, checked: false };

/** Líneas paralelas de un enlace de orden 1, 2 o 3 entre dos puntos. */
function Enlace({ x1, y1, x2, y2, order, color = TPAL.ink, width = 3.4 }: { x1: number; y1: number; x2: number; y2: number; order: number; color?: string; width?: number }) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const [nx, ny] = [-(y2 - y1) / len, (x2 - x1) / len];
  return (
    <g pointerEvents="none">
      {Array.from({ length: order }, (_, k) => {
        const d = (k - (order - 1) / 2) * 8;
        return <line key={k} x1={q(x1 + nx * d)} y1={q(y1 + ny * d)} x2={q(x2 + nx * d)} y2={q(y2 + ny * d)} stroke={color} strokeWidth={width} strokeLinecap="round" />;
      })}
    </g>
  );
}

const MOLS = [
  ["Cl", "8 − 7 = 1", "simple", 1],
  ["O", "8 − 6 = 2", "doble", 2],
  ["N", "8 − 5 = 3", "triple", 3],
] as const;
function ShareScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Dos átomos de cloro comparten un par" : "El oxígeno comparte dos pares y el nitrógeno tres"}>
      {() =>
        MOLS.slice(0, beat === 0 ? 1 : 3).map(([s, sum, name, order], k) => {
          const y = beat === 0 ? 150 : 62 + k * 94;
          return (
            <g key={s}>
              <Enlace x1={66} y1={y} x2={166} y2={y} order={order} color={TPAL.accent} />
              <Bola x={56} y={y} r={28} text={s} size={22} />
              <Bola x={176} y={y} r={28} text={s} size={22} />
              <T x={226} y={y + 7} size={21} anchor="start">
                {sum}
              </T>
              <T x={368} y={y + 7} size={22} bold color={TPAL.accent} anchor="start">
                {name}
              </T>
            </g>
          );
        })
      }
    </Lienzo>
  );
}

/** Casilla de un orbital con cero, uno o dos electrones. */
function Casilla({ x, y, e, color }: { x: number; y: number; e: number; color: string }) {
  return (
    <g pointerEvents="none">
      <rect x={x} y={y} width={38} height={38} fill="#ffffff" stroke={color} strokeWidth={2.2} />
      {e > 0 && <path d={`M${x + (e > 1 ? 13 : 19)},${y + 31} v-23 m-5,7 l5,-7 l5,7`} fill="none" stroke={TPAL.ink} strokeWidth={2.2} strokeLinecap="round" />}
      {e > 1 && <path d={`M${x + 27},${y + 7} v23 m-5,-7 l5,7 l5,-7`} fill="none" stroke={TPAL.ink} strokeWidth={2.2} strokeLinecap="round" />}
    </g>
  );
}

function HybridScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Electrones externos del carbono: dos en 2s y dos en 2p" : "Cuatro orbitales sp³ que apuntan a los vértices de un tetraedro"}>
      {() => (
        <>
          <Casilla x={40} y={94} e={2} color={TPAL.blueprint} />
          {[1, 1, 0].map((e, k) => (
            <Casilla key={k} x={104 + k * 38} y={56} e={e} color={TPAL.ok} />
          ))}
          <T x={59} y={156} size={20} bold color={TPAL.blueprint}>
            2s
          </T>
          <T x={161} y={118} size={20} bold color={TPAL.ok}>
            2p
          </T>
          {beat >= 1 && (
            <g>
              <path d="M126,142 v36 m-7,-9 l7,9 l7,-9" fill="none" stroke={TPAL.accent} strokeWidth={3} pointerEvents="none" />
              {[0, 1, 2, 3].map((k) => (
                <Casilla key={k} x={50 + k * 38} y={196} e={1} color={TPAL.accent} />
              ))}
              <Ts x={126} y={264} size={21} bold color={TPAL.accent}>
                cuatro sp³ iguales
              </Ts>
              <g pointerEvents="none">
                <path d="M360,62 L276,214 L444,214 Z M360,62 L386,244 M276,214 L386,244 L444,214" fill="none" stroke={TPAL.steelMid} strokeWidth={2} />
                {[[360, 62], [276, 214], [444, 214], [386, 244]].map(([x, y]) => (
                  <line key={`${x}`} x1={360} y1={164} x2={x} y2={y} stroke={TPAL.accent} strokeWidth={4} />
                ))}
              </g>
              {[[360, 62], [276, 214], [444, 214], [386, 244]].map(([x, y]) => (
                <Bola key={`${x}`} x={x} y={y} r={13} fill="#ffffff" stroke={TPAL.steelStroke} />
              ))}
              <Bola x={360} y={164} r={20} text="C" />
              <T x={360} y={290} size={20} bold>
                109,5° entre enlaces
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function DiamondScene({ beat }: { beat: number }) {
  const at = (r: number, c: number) => [70 + c * 48 + (r % 2 ? 24 : 0), 52 + r * 48] as const;
  const nodes: [number, number][] = [];
  for (let r = 0; r < 5; r += 1) for (let c = 0; c < 4; c += 1) nodes.push([r, c]);
  const links = nodes.flatMap(([r, c]) => (r < 4 ? [[r, c, r + 1, c], ...(r % 2 ? (c < 3 ? [[r, c, r + 1, c + 1]] : []) : c > 0 ? [[r, c, r + 1, c - 1]] : [])] : []));
  const hot = (r: number, c: number) => beat >= 1 && r === 2 && c === 2;
  return (
    <Lienzo label={beat === 0 ? "Red de carbonos del diamante, vista de lado" : "Cada carbono tiene cuatro enlaces fijos"}>
      {() => (
        <>
          {links.map(([a, b, c, d], k) => {
            const [x1, y1] = at(a, b);
            const [x2, y2] = at(c, d);
            const on = hot(a, b) || hot(c, d);
            return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke={on ? TPAL.accent : TPAL.steelDark} strokeWidth={on ? 6 : 4} pointerEvents="none" />;
          })}
          {nodes.map(([r, c]) => {
            const [x, y] = at(r, c);
            return <Bola key={`${r}${c}`} x={x} y={y} r={13} fill={hot(r, c) ? TPAL.accentSoft : TPAL.steelMid} stroke={hot(r, c) ? TPAL.accent : TPAL.steelStroke} />;
          })}
          <T x={374} y={100} size={22} bold>
            diamante
          </T>
          <T x={374} y={132} size={19}>
            funde a 3550 °C
          </T>
          {beat >= 1 && (
            <g>
              <T x={374} y={196} size={20} bold color={TPAL.accent}>
                electrones fijos
              </T>
              <T x={374} y={224} size={19} color={TPAL.accent}>
                no conduce
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

const C = [[108, 176], [196, 122], [284, 176], [372, 230]] as const;
const HS = [[42, 142, 0], [70, 244, 0], [196, 46, 1]] as const;
const BONDS = [["left", "enlace izquierdo"], ["mid", "enlace central"], ["right", "enlace derecho"]] as const;
function BondScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { checked } = state;
  const a = around(state);
  const ok = checkBonds(state).ok;
  return (
    <Lienzo label={`Molécula con enlaces de orden ${state.left + 1}, ${state.mid + 1} y ${state.right + 1}, y ${state.lone} pares libres en el nitrógeno`}>
      {() => (
        <>
          <Caption x={250} y={28} text="Pulsa los enlaces y el nitrógeno" />
          {HS.map(([x, y, k]) => (
            <Enlace key={`${x}`} x1={x} y1={y} x2={C[k][0]} y2={C[k][1]} order={1} />
          ))}
          <Press label="pares del nitrógeno" onPress={() => change({ lone: (state.lone + 1) % 3 })}>
            <circle cx={372} cy={230} r={42} fill={TPAL.accentSoft} />
            <Bola x={372} y={230} r={23} text="N" size={21} />
            {Array.from({ length: state.lone }, (_, k) => (
              <g key={k} fill={TPAL.accent}>
                <circle cx={k ? 404 : 366} cy={k ? 224 : 263} r={4.5} />
                <circle cx={k ? 404 : 380} cy={k ? 238 : 263} r={4.5} />
              </g>
            ))}
          </Press>
          {BONDS.map(([key, name], k) => {
            const [x1, y1] = C[k];
            // El último enlace acaba en el borde del nitrógeno, que se dibuja debajo con su halo.
            const [x2, y2] = k === 2 ? [351, 217] : C[k + 1];
            const [hx, hy] = k === 2 ? [337, 208.5] : [x2, y2];
            return (
              <Press key={key} label={name} onPress={() => change({ [key]: (state[key] + 1) % 3 })}>
                <line x1={x1} y1={y1} x2={hx} y2={hy} stroke={TPAL.accentSoft} strokeWidth={36} strokeLinecap="round" />
                <Enlace x1={x1} y1={y1} x2={x2} y2={y2} order={state[key] + 1} color={TPAL.accent} />
              </Press>
            );
          })}
          {HS.map(([x, y]) => (
            <Bola key={`${x}`} x={x} y={y} r={17} text="H" fill="#ffffff" stroke={TPAL.steelStroke} />
          ))}
          {C.slice(0, 3).map(([x, y]) => (
            <Bola key={`${x}`} x={x} y={y} r={23} text="C" fill={TPAL.steelMid} stroke={TPAL.ink} size={21} />
          ))}
          {checked &&
            a.map((v, k) => (
              <T key={k} x={C[k][0] + (k === 1 ? 32 : k === 3 ? 48 : 0)} y={C[k][1] + (k === 1 ? -20 : k === 3 ? -20 : 44)} size={20} bold color={v === 8 ? TPAL.ok : TPAL.warn}>
                {String(v)}
              </T>
            ))}
          {checked && <Badge x={150} y={296} text={ok ? "molécula completa" : "algún átomo no tiene 8"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "compartir",
    title: "Un par cuenta para los dos",
    say: "El hidrógeno se conforma con dos electrones, como el helio.",
    steps: [
      <p key="a">En el <strong>enlace covalente</strong> dos no metales comparten pares de electrones. Al solaparse sus nubes, la energía baja.</p>,
      <div key="b">
        <p>Entre dos átomos iguales se comparten tantos pares como electrones le faltan a cada uno.</p>
        <Formula tex={String.raw`\text{pares} = 8 - \text{externos}`} />
      </div>,
    ],
    scene: (beat) => <ShareScene beat={beat} />,
  },
  {
    eyebrow: "el carbono",
    title: "Cuatro enlaces iguales",
    say: "Promover un electrón cuesta energía, pero se recupera de sobra al formar cuatro enlaces en vez de dos.",
    steps: [
      <p key="a">Con dos electrones sueltos, el carbono solo podría formar dos enlaces. Sin embargo, forma cuatro.</p>,
      <p key="b">Un electrón 2s pasa a 2p, y los cuatro orbitales se mezclan. Es la <strong>hibridación</strong> sp<sup>3</sup>: cuatro orbitales iguales que apuntan a los vértices de un tetraedro.</p>,
    ],
    scene: (beat) => <HybridScene beat={beat} />,
  },
  {
    eyebrow: "propiedades",
    title: "Una red sin puntos débiles",
    say: "No todos los covalentes son tan fuertes: el bismuto funde a 270 °C.",
    doubt: ["¿Y el grafito?", "También es carbono, pero solo usa tres enlaces por átomo. El cuarto electrón queda libre, y por eso el grafito sí conduce."],
    steps: [
      <p key="a">En el diamante cada carbono está unido a otros cuatro. Para rayarlo hay que romper enlaces muy fuertes.</p>,
      <div key="b">
        <p>El enlace covalente es <strong>direccional</strong>: los electrones están fijos entre dos átomos.</p>
        <Note tone="purple">Por eso la mayoría de los covalentes no conducen.</Note>
      </div>,
    ],
    scene: (beat) => <DiamondScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "una molécula de la industria",
  title: "Que ninguno se quede corto",
  say: "Cada raya es un par compartido y suma dos electrones a los dos átomos que une.",
  pista: "Cada carbono forma cuatro enlaces en total. Empieza por el que tiene dos hidrógenos.",
  lead: <>Completa los enlaces para que cada carbono y el nitrógeno tengan 8 electrones alrededor.</>,
  hint: "Cada toque añade un par al enlace. En el nitrógeno, que tiene 5 electrones externos, añade un par libre.",
  action: "Contar electrones",
  scene: (state, change) => <BondScene state={state} change={change} />,
};

export default function L05Covalente() {
  return <Leccion2 id="tec2b-05" title="Enlace covalente y el carbono" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { left: 3, mid: 3, right: 3, lone: 3 })} check={checkBonds} hojas={HOJAS} reto={RETO} />;
}

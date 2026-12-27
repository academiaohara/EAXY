"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Pliego, leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, Press, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Aristas, BCC, Bola, Celda, FCC, Leccion2, SITIOS, enCelda } from "./piezas";

/** Tecnología Industrial II · 01 Estructura de los materiales y ensayos · 7. Estructura cristalina. */

/** Arista de la celda del aluminio y diámetro de su átomo, en nm. */
export const EDGE = 0.405;
export const SIZE = 0.286;
const GROUPS = ["corner", "front", "side", "top", "body"] as const;
export type Cell = Record<(typeof GROUPS)[number], number>;
export const picked = (c: Cell) => GROUPS.flatMap((k, g) => (c[k] ? [g] : []));
/** Átomos propios: un vértice cuenta 1/8, una cara 1/2 y el centro entero. Cada grupo suma uno. */
export const atoms = (c: Cell) => picked(c).length;
/** Distancia (nm) entre los dos centros más próximos de la celda. */
export function nearest(c: Cell) {
  const list = SITIOS.filter(([g]) => picked(c).includes(g));
  const all = list.flatMap((a, i) => list.slice(i + 1).map((b) => Math.hypot(a[1] - b[1], a[2] - b[2], a[3] - b[3])));
  return all.length ? Math.min(1, ...all) * EDGE : EDGE;
}

export function checkCell(c: Cell) {
  const total = atoms(c);
  if (total !== 4) return { ok: false, message: total ? `Tu celda tiene ${total} ${total === 1 ? "átomo propio" : "átomos propios"} y la del aluminio tiene 4. Un vértice cuenta 1/8 y una cara, 1/2.` : "La celda está vacía. Pulsa una posición para poner átomos." };
  if (nearest(c) < SIZE - 0.001) return { ok: false, message: `Hay 4 átomos, pero dos centros quedan a ${n(nearest(c), 3)} nm. Cada átomo mide ${n(SIZE, 3)} nm, así que se montan uno sobre otro.` };
  return { ok: true, message: "Vértices y seis caras: es la celda FCC. Los átomos se tocan justo en la diagonal de cada cara, a 0,286 nm." };
}

type State = Cell & { checked: boolean };
const INITIAL: State = { corner: 0, front: 0, side: 0, top: 0, body: 0, checked: false };

function LatticeScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Átomos ordenados que se repiten" : "La celda unitaria es la pieza que se repite"}>
      {() => (
        <>
          {Array.from({ length: 24 }, (_, k) => (
            <Bola key={k} x={60 + (k % 6) * 50} y={50 + Math.floor(k / 6) * 50} r={12} fill={TPAL.steelMid} stroke={TPAL.steelStroke} />
          ))}
          {beat >= 1 && (
            <g>
              <rect x={110} y={100} width={50} height={50} fill={TPAL.accent} fillOpacity={0.16} stroke={TPAL.accent} strokeWidth={3} pointerEvents="none" />
              <T x={404} y={112} size={20} bold color={TPAL.accent}>
                celda
              </T>
              <T x={404} y={138} size={20} bold color={TPAL.accent}>
                unitaria
              </T>
            </g>
          )}
          <T x={186} y={252} size={21} bold>
            {beat ? "repetida, llena el cristal" : "el mismo orden en todas partes"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function CountScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un vértice lo comparten ocho celdas" : "Una cara la comparten dos celdas"}>
      {() => (
        <>
          <Aristas x={36} y={210} s={110} />
          <Bola x={36} y={210} r={15} fill={TPAL.steelMid} stroke={TPAL.steelStroke} />
          <T x={106} y={256} size={21} bold>
            vértice: 1/8
          </T>
          {beat >= 1 && (
            <g>
              <Aristas x={276} y={210} s={110} />
              <Bola x={331} y={155} r={15} fill={TPAL.accentSoft} stroke={TPAL.accent} />
              <T x={346} y={256} size={21} bold color={TPAL.accent}>
                cara: 1/2
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

/** Celda hexagonal compacta: dos hexágonos con centro y tres átomos en medio. */
function Hcp({ x, y, r = 9 }: { x: number; y: number; r?: number }) {
  const hex = (yy: number) => Array.from({ length: 6 }, (_, k) => [q(x + 50 * Math.cos((k * Math.PI) / 3 + 0.2)), q(yy + 18 * Math.sin((k * Math.PI) / 3 + 0.2))] as const);
  const [a, b] = [hex(y - 118), hex(y)];
  const dots = [...a, [x, y - 118], ...b, [x, y]] as (readonly [number, number])[];
  return (
    <g pointerEvents="none">
      <path d={`M${a.map((p) => p.join(",")).join("L")}Z M${b.map((p) => p.join(",")).join("L")}Z ${a.map((p, k) => `M${p.join(",")}L${b[k].join(",")}`).join(" ")}`} fill="none" stroke={TPAL.steelStroke} strokeWidth={1.8} />
      {[[x - 22, y - 66], [x + 24, y - 62], [x + 2, y - 52]].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r={r} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2} />
      ))}
      {dots.map(([cx, cy]) => (
        <circle key={`${cx},${cy}`} cx={cx} cy={cy} r={r} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
      ))}
    </g>
  );
}

function MetalsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Celda cúbica centrada en el cuerpo" : "Celdas BCC, FCC y HCP"}>
      {() => (
        <>
          <Celda x={18} y={200} s={92} groups={BCC} />
          <T x={82} y={240} size={22} bold>
            BCC
          </T>
          <T x={82} y={268} size={18} color={TPAL.muted}>
            hierro, cromo
          </T>
          {beat >= 1 && (
            <g>
              <Celda x={178} y={200} s={92} groups={FCC} />
              <Hcp x={410} y={190} />
              <T x={242} y={240} size={22} bold>
                FCC
              </T>
              <T x={242} y={268} size={18} color={TPAL.muted}>
                cobre, aluminio
              </T>
              <T x={410} y={240} size={22} bold>
                HCP
              </T>
              <T x={410} y={268} size={18} color={TPAL.muted}>
                titanio, cobalto
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

const LABELS = ["vértices", "caras de delante y detrás", "caras de los lados", "caras de arriba y abajo", "centro del cubo"];
function CellScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { checked } = state;
  const on = picked(state);
  const total = atoms(state);
  const near = nearest(state);
  const ok = checkCell(state).ok;
  const fits = total > 0 && near >= SIZE - 0.001;
  const [x, y, s] = [22, 252, 142];
  return (
    <Lienzo label={`Celda con ${total} átomos propios`}>
      {() => (
        <>
          <Caption x={14} y={24} text="Pulsa una posición" />
          <Aristas x={x} y={y} s={s} />
          {LABELS.map((name, g) => (
            <Press key={name} label={name} pressed={on.includes(g)} onPress={() => change({ [GROUPS[g]]: state[GROUPS[g]] ? 0 : 1 })}>
              {SITIOS.filter(([v]) => v === g).map((site) => {
                const [cx, cy] = enCelda(x, y, s, site);
                const full = on.includes(g);
                return <circle key={`${cx},${cy}`} cx={cx} cy={cy} r={13} fill={!full ? "#ffffff" : g === 0 ? TPAL.steelMid : TPAL.accentSoft} fillOpacity={full ? 1 : 0.75} stroke={!full ? TPAL.steelDark : g === 0 ? TPAL.steelStroke : TPAL.accent} strokeWidth={full ? 2.4 : 1.4} strokeDasharray={full ? undefined : "3 3"} />;
              })}
            </Press>
          ))}
          <T x={364} y={56} size={20} bold>
            aluminio
          </T>
          <T x={364} y={84} size={17} color={TPAL.muted}>
            arista: 0,405 nm
          </T>
          <T x={364} y={108} size={17} color={TPAL.muted}>
            átomo: 0,286 nm
          </T>
          <Caption x={264} y={148} text="Tu celda" />
          <Pliego
            x={264}
            y={156}
            w={202}
            rows={[
              ["átomos propios: 4", checked ? String(total) : "sin probar", mark(checked, total === 4)],
              ["no se montan", checked ? (total === 0 ? "vacía" : fits ? "sí" : "se montan") : "sin probar", mark(checked, fits)],
            ]}
          />
          {checked && <Badge x={365} y={234} text={ok ? "celda FCC" : "no es la del aluminio"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "cristal",
    title: "Un orden que se repite",
    say: "Con saber cómo es una celda, sabes cómo es todo el cristal.",
    doubt: ["¿Cuántas celdas distintas hay?", "Una celda se define con tres aristas y tres ángulos. Con ellos salen 7 sistemas cristalinos y 14 redes, llamadas de Bravais."],
    steps: [
      <p key="a">En un <strong>cristal</strong> los átomos siguen un orden que se repite en las tres direcciones. Así son los metales.</p>,
      <p key="b">La <strong>celda unitaria</strong> es la pieza más pequeña que, repetida, forma toda la red.</p>,
    ],
    scene: (beat) => <LatticeScene beat={beat} />,
  },
  {
    eyebrow: "recuento",
    title: "Átomos compartidos",
    say: "Es como una valla entre dos casas: a cada una le toca la mitad.",
    steps: [
      <div key="a">
        <p>Un átomo del vértice pertenece a ocho celdas a la vez. Los ocho vértices juntos suman uno.</p>
        <Formula tex={String.raw`8 \cdot \frac{1}{8} = 1`} />
      </div>,
      <p key="b">El átomo de una cara lo comparten dos celdas y cuenta la mitad. El del centro del cubo cuenta entero.</p>,
    ],
    scene: (beat) => <CountScene beat={beat} />,
  },
  {
    eyebrow: "metales",
    title: "Tres celdas para casi todos",
    say: "Las siglas vienen del inglés. En español verás también CC y CCC.",
    steps: [
      <div key="a">
        <p><strong>BCC</strong>, cúbica centrada en el cuerpo: vértices y centro.</p>
        <Formula tex={String.raw`8 \cdot \frac{1}{8} + 1 = 2\ \text{átomos}`} />
      </div>,
      <div key="b">
        <p><strong>FCC</strong>, centrada en las caras, y <strong>HCP</strong>, hexagonal compacta.</p>
        <Note tone="purple">En la FCC y la HCP los átomos están lo más apretados posible.</Note>
      </div>,
    ],
    scene: (beat) => <MetalsScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "aluminio",
  title: "Monta la celda del aluminio",
  say: "Hay más de una forma de sumar 4 átomos. Solo en una caben.",
  pista: "Un átomo en el centro del cubo queda a media arista de los de las caras. ¿Caben los dos?",
  lead: <>La celda del aluminio tiene 4 átomos propios y ninguno se monta sobre otro. Colócalos.</>,
  hint: "Los vértices se ponen todos a la vez y las caras, por parejas opuestas. Los átomos se dibujan pequeños para que se vea la celda.",
  action: "Comprobar la celda",
  scene: (state, change) => <CellScene state={state} change={change} />,
};

export default function L07Cristal() {
  return <Leccion2 id="tec2b-07" title="Estructura cristalina y celdas unitarias" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { corner: 2, front: 2, side: 2, top: 2, body: 2 })} check={checkCell} hojas={HOJAS} reto={RETO} />;
}

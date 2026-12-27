"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, Press, SpecRow } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion, type Hoja, type Reto } from "./leccion";

/** Tecnología e Ingeniería I · 02 Materiales · 7. Polímeros y plásticos. */

export const GAPS = 3;
export const SPOTS = 5;
export const MIN_STRETCH = 300;
/** Puentes entre cada pareja de cadenas vecinas. */
export const perGap = (links: readonly number[]) => Array.from({ length: GAPS }, (_, g) => links.filter((l) => Math.floor(l / SPOTS) === g).length);
/** Modelo orientativo: el estiramiento posible (%) baja en proporción al número de puentes. */
export const stretch = (links: readonly number[]) => (links.length ? Math.min(900, Math.round(1800 / links.length)) : 900);

export function checkRubber(links: readonly number[]) {
  const g = perGap(links);
  const loose = g.indexOf(0);
  if (loose >= 0) return { ok: false, message: `Las cadenas ${loose + 1} y ${loose + 2} no están unidas. Resbalan y la goma se queda estirada, como un chicle.` };
  const weak = g.indexOf(1);
  if (weak >= 0) return { ok: false, message: `Un solo puente entre las cadenas ${weak + 1} y ${weak + 2} no basta: giran alrededor de él y no recuperan su sitio.` };
  if (stretch(links) < MIN_STRETCH) return { ok: false, message: `Con ${links.length} puentes solo se estira un ${stretch(links)} %. Cuantos más puentes, más rígida: así se acaba teniendo un termoestable.` };
  return { ok: true, message: "Se estira un 300 % y vuelve a su sitio. Pocos puentes y bien repartidos: eso es un elastómero." };
}

type State = { links: number[]; checked: boolean };
const INITIAL: State = { links: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const links = Array.isArray(s.links) ? [...new Set(s.links)].filter((v) => Number.isInteger(v) && v >= 0 && v < GAPS * SPOTS) : [];
  return { links, checked: s.checked === true };
};

/** Cadena ondulada desde (x, y): `waves` ondas de `w` px de ancho y `a` de altura. */
const chain = (x: number, y: number, waves: number, w: number, a: number) => `M${q(x)},${q(y)}${Array.from({ length: waves }, () => ` q${q(w / 4)},${-a} ${q(w / 2)},0 q${q(w / 4)},${a} ${q(w / 2)},0`).join("")}`;
const Chain = ({ d, color = TPAL.blueprint }: { d: string; color?: string }) => <path d={d} fill="none" stroke={color} strokeWidth={4.5} strokeLinecap="round" />;

function GroupsScene({ beat }: { beat: number }) {
  const rows = [
    ["termoplástico", "cadenas sueltas", 0],
    ["elastómero", "pocos puentes", 2],
    ["termoestable", "red de puentes", 7],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Cadenas sueltas de un termoplástico" : "Termoplástico, elastómero y termoestable según sus puentes"}>
      {() =>
        rows.slice(0, beat === 0 ? 1 : 3).map(([a, b, links], k) => {
          const y = 34 + k * 104;
          return (
            <g key={a}>
              {[0, 1, 2].map((r) => (
                <Chain key={r} d={chain(20, y + r * 28, 5, 40, 9)} />
              ))}
              {Array.from({ length: links * 2 }, (_, j) => {
                const row = j % 2;
                const x = 20 + ((Math.floor(j / 2) + 0.5) * 200) / links + row * 8 - 4;
                return <path key={j} d={`M${q(x)},${y + row * 28} v28`} stroke={TPAL.warn} strokeWidth={4} strokeLinecap="round" />;
              })}
              <T x={246} y={y + 24} size={21} bold anchor="start">
                {a}
              </T>
              <T x={246} y={y + 50} size={17} anchor="start" color={TPAL.muted}>
                {b}
              </T>
            </g>
          );
        })
      }
    </Lienzo>
  );
}

function HeatScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una botella de PET se funde y se moldea otra vez" : "La baquelita se quema sin fundirse"}>
      {() => (
        <>
          <path d="M56,60 h20 v14 q14,8 14,24 v42 h-48 v-42 q0,-16 14,-24 Z" fill={TPAL.waterSoft} stroke={TPAL.water} strokeWidth={2.4} strokeLinejoin="round" />
          <T x={66} y={38} size={18} bold color={TPAL.water}>
            PET
          </T>
          <Flecha x1={112} y1={104} x2={186} y2={104} color={TPAL.warn} width={3} head={7} />
          <T x={149} y={88} size={16} bold color={TPAL.warn}>
            calor
          </T>
          <path d="M206,132 Q214,96 246,102 Q290,92 292,132 Z" fill={TPAL.waterSoft} stroke={TPAL.water} strokeWidth={2.4} />
          <Flecha x1={312} y1={104} x2={366} y2={104} width={3} head={7} />
          <path d="M392,76 h52 l-6,64 h-40 Z" fill={TPAL.waterSoft} stroke={TPAL.water} strokeWidth={2.4} strokeLinejoin="round" />
          {beat >= 1 && (
            <g>
              <rect x={36} y={220} width={64} height={38} rx={10} fill="#7a4a2b" stroke={TPAL.ink} strokeWidth={2.4} />
              <T x={72} y={200} size={18} bold color="#7a4a2b">
                baquelita
              </T>
              <Flecha x1={112} y1={240} x2={186} y2={240} color={TPAL.warn} width={3} head={7} />
              <rect x={212} y={220} width={64} height={38} rx={10} fill="#1f2937" stroke={TPAL.ink} strokeWidth={2.4} />
              <path d="M228,212 q-8,-10 0,-18 q8,-8 0,-18 M256,212 q-8,-10 0,-18 q8,-8 0,-18" fill="none" stroke={TPAL.steelDark} strokeWidth={3} />
              <T x={300} y={246} size={18} bold anchor="start" color={TPAL.warn}>
                se quema
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function VulcanScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Sin puentes, las cadenas resbalan al estirar" : "Con puentes de azufre, las cadenas se estiran y vuelven"}>
      {() => (
        <>
          <Chain d={chain(30, 62, 4, 52, 8)} color={TPAL.copperDark} />
          <Chain d={chain(150, 98, 4, 52, 8)} color={TPAL.copperDark} />
          <Flecha x1={134} y1={98} x2={60} y2={98} color={TPAL.warn} width={2.6} head={6} />
          <T x={390} y={72} size={18} bold color={TPAL.warn}>
            resbalan
          </T>
          {beat >= 1 && (
            <g>
              <Chain d={chain(40, 190, 6, 44, 11)} color={TPAL.copperDark} />
              <Chain d={chain(40, 232, 6, 44, 11)} color={TPAL.copperDark} />
              {[84, 260].map((x) => (
                <g key={x}>
                  <path d={`M${x},190 v42`} stroke="#ca8a04" strokeWidth={5} />
                  <circle cx={x} cy={211} r={9} fill="#facc15" stroke="#854d0e" strokeWidth={2} />
                </g>
              ))}
              <T x={390} y={206} size={18} bold color={TPAL.ok}>
                vuelven
              </T>
              <T x={172} y={280} size={17} bold color="#854d0e">
                puentes de azufre
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function RubberScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { links, checked } = state;
  const g = perGap(links);
  const ok = checked && checkRubber(links).ok;
  const y = (r: number) => 66 + r * 52;
  const slide = (r: number) => (checked ? g.slice(0, r).reduce((s, v) => s + (v === 0 ? 14 : v === 1 ? 6 : 0), 0) : 0);
  const toggle = (l: number) => change({ links: links.includes(l) ? links.filter((v) => v !== l) : [...links, l] });
  return (
    <Lienzo label={`Cuatro cadenas de caucho con ${g.join(", ")} puentes entre ellas`}>
      {() => (
        <>
          <Caption x={12} y={26} text="Pulsa para poner o quitar puentes" />
          {[0, 1, 2, 3].map((r) => (
            <Chain key={r} d={chain(14 + slide(r), y(r), 5, 38, 7)} color={TPAL.copperDark} />
          ))}
          {Array.from({ length: GAPS * SPOTS }, (_, l) => {
            const gap = Math.floor(l / SPOTS);
            const x = 33 + (l % SPOTS) * 38;
            const on = links.includes(l);
            return (
              <Press key={l} label={`puente ${(l % SPOTS) + 1} entre las cadenas ${gap + 1} y ${gap + 2}`} pressed={on} onPress={() => toggle(l)}>
                <rect x={x - 17} y={y(gap) + 9} width={34} height={34} fill="#ffffff" fillOpacity={0.01} />
                {on && <path d={`M${x + slide(gap)},${y(gap)} L${x + slide(gap + 1)},${y(gap + 1)}`} stroke="#ca8a04" strokeWidth={5} />}
                <circle cx={x + (on ? (slide(gap) + slide(gap + 1)) / 2 : 0)} cy={y(gap) + 26} r={on ? 9 : 6} fill={on ? "#facc15" : "#ffffff"} stroke={on ? "#854d0e" : TPAL.steelDark} strokeWidth={on ? 2 : 1.6} strokeDasharray={on ? undefined : "3 2"} />
              </Press>
            );
          })}
          {checked && <Badge x={118} y={276} text={ok ? "vuelve a su sitio" : g.some((v) => v < 2) ? "se queda estirada" : "demasiado rígida"} tone={ok ? "ok" : "warn"} />}
          <Caption x={262} y={56} text="Al tirar de la goma" />
          <SpecRow x={262} y={64} w={206} label="se estira 300 % o más" value={checked ? `${stretch(links)} %` : "sin probar"} status={mark(checked, stretch(links) >= MIN_STRETCH)} />
          <SpecRow x={262} y={92} w={206} label="recupera la forma" value={checked ? (g.every((v) => v >= 2) ? "sí" : "no") : "sin probar"} status={mark(checked, g.every((v) => v >= 2))} />
          <circle cx={276} cy={150} r={9} fill="#facc15" stroke="#854d0e" strokeWidth={2} />
          <T x={294} y={155} size={14} bold anchor="start">
            {`puentes de azufre: ${links.length}`}
          </T>
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "polímeros",
    title: "Cadenas y puentes",
    say: "Los tres tipos están hechos de cadenas. Lo que cambia es cuánto se agarran entre sí.",
    steps: [
      <p key="a">Un <strong>polímero</strong> está hecho de moléculas muy largas. En un <strong>termoplástico</strong> las cadenas están sueltas.</p>,
      <p key="b">Los <strong>puentes</strong> unen unas cadenas con otras. Con pocos hay un <strong>elastómero</strong>; con muchos, un <strong>termoestable</strong>.</p>,
    ],
    scene: (beat) => <GroupsScene beat={beat} />,
  },
  {
    eyebrow: "reciclaje",
    title: "Fundir otra vez, o no",
    say: "Si las cadenas están sueltas, el calor las deja moverse. Si están atadas, no.",
    doubt: ["¿Qué se hace con un termoestable usado?", "Se tritura para usarlo como relleno, o se quema para aprovechar su energía. No se puede volver a moldear."],
    steps: [
      <p key="a">Un termoplástico como el <strong>PET</strong> se ablanda con el calor. Se puede fundir y volver a moldear.</p>,
      <p key="b">Un termoestable como la <strong>baquelita</strong> mantiene la forma. Si sube mucho la temperatura, se quema sin fundirse.</p>,
    ],
    scene: (beat) => <HeatScene beat={beat} />,
  },
  {
    eyebrow: "vulcanizado",
    title: "Atar el caucho con azufre",
    say: "Sin puentes es un chicle. Con puentes es una goma.",
    steps: [
      <p key="a">En el caucho natural las cadenas resbalan al estirarlo, y ya no vuelven a su sitio.</p>,
      <div key="b">
        <p>Al <strong>vulcanizarlo</strong> se calienta con azufre, que forma puentes. Las cadenas se estiran, pero los puentes las devuelven.</p>
        <Formula tex={String.raw`\text{estira} = \frac{1800}{\text{puentes}}\ \%`} />
        <Note tone="blue">Es una regla solo para el dibujo del reto: cuantos más puentes, menos se estira.</Note>
      </div>,
    ],
    scene: (beat) => <VulcanScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "vulcaniza una goma",
  title: "Que estire y vuelva",
  say: "Ni un chicle ni una placa rígida. Cuenta los puentes entre cada pareja de cadenas.",
  pista: "Para estirarse un 300 % puede tener 6 puentes como máximo. Hay tres huecos entre cadenas.",
  lead: <>Une las cadenas con puentes de azufre. La goma debe estirarse un 300&nbsp;% y recuperar su forma.</>,
  hint: "Hay que unir cada cadena con la de al lado. Con un solo puente, dos cadenas todavía giran.",
  action: "Estirar y soltar",
  scene: (state, change) => <RubberScene state={state} change={change} />,
};

export default function L15Polimeros() {
  return <Leccion id="tec1b-15" title="Polímeros y plásticos" initial={INITIAL} validate={validate} check={(s) => checkRubber(s.links)} hojas={HOJAS} reto={RETO} />;
}

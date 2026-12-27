"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { EjesPlano, Linea, en, leeY, type Plano } from "./aleaciones";
import { Leccion2 } from "./piezas";
import { HRC, Micro, type Fase } from "./tratamientos";

/** Tecnología Industrial II · 04 Tratamientos térmicos y superficiales. Corrosión · 1. Temple y martensita. */

export const CARBON = [0.2, 0.4, 0.6, 0.9] as const;
export const OVEN = [680, 830, 1100] as const;
export const COOL = ["horno", "aire", "agua"] as const;
const GOAL = 64;
export type Quench = { c: number; oven: number; cool: number };
export function chisel(s: Quench): { hrc: number; fase: Fase } {
  if (s.oven === 0 || s.cool === 0) return { hrc: 18, fase: "gruesa" };
  if (s.cool === 1) return { hrc: 28, fase: "fina" };
  return { hrc: Math.round(leeY(HRC, CARBON[s.c])), fase: s.oven === 2 ? "basta" : "martensita" };
}

export function checkChisel(s: Quench) {
  const { hrc } = chisel(s);
  if (s.oven === 0) return { ok: false, message: "A 680 °C no se forma austenita. Sin austenita no puede haber martensita, por rápido que se enfríe." };
  if (s.oven === 2) return { ok: false, message: "A 1100 °C los granos de austenita crecen demasiado. La martensita sale basta y el formón se agrieta." };
  if (s.cool === 0) return { ok: false, message: "En el horno se enfría despacio: el carbono tiene tiempo de separarse y se forma perlita, que es blanda." };
  if (s.cool === 1) return { ok: false, message: "Al aire, este acero todavía tiene tiempo de formar perlita fina. Hay que enfriar más rápido." };
  if (hrc < GOAL) return { ok: false, message: `Hay martensita, pero con un ${n(CARBON[s.c])} % de carbono solo llega a ${hrc} HRC. Con más carbono atrapado, la red queda más tensa.` };
  if (s.c === 3) return { ok: false, message: "Llega a 65 HRC, igual que con menos carbono. El que sobra deja austenita sin transformar y hace el filo más frágil." };
  return { ok: true, message: "El agua no da tiempo a que el carbono salga: queda atrapado y deforma la red. Con un 0,6 % se llega a 65 HRC, y añadir más ya no endurece." };
}

type State = Quench & { checked: boolean };
const INITIAL: State = { c: 0, oven: 0, cool: 0, checked: false };

function KindsScene({ beat }: { beat: number }) {
  const rows = beat === 0 ? (["fuera", "dentro"] as const) : (["temple", "revenido", "recocido"] as const);
  return (
    <Lienzo label={beat === 0 ? "Pieza tratada con calor y pieza con la superficie enriquecida" : "Tres tratamientos térmicos y lo que buscan"}>
      {() =>
        beat === 0 ? (
          rows.map((r, k) => {
            const x = 122 + k * 236;
            const color = k ? TPAL.accent : TPAL.blueprint;
            return (
              <g key={r}>
                <rect x={x - 72} y={84} width={144} height={112} rx={14} fill={k ? TPAL.steelMid : TPAL.blueprintSoft} stroke={color} strokeWidth={k ? 0 : 3} pointerEvents="none" />
                {k > 0 && <rect x={x - 65} y={91} width={130} height={98} rx={9} fill="none" stroke={TPAL.accent} strokeWidth={14} pointerEvents="none" />}
                <T x={x} y={56} size={23} bold color={color}>
                  {k ? "termoquímico" : "térmico"}
                </T>
                <T x={x} y={148} size={20} bold>
                  {k ? "igual" : "mismo acero"}
                </T>
                <T x={x} y={232} size={20}>
                  {k ? "se añade otro elemento" : "cambia la estructura"}
                </T>
                <T x={x} y={260} size={20} color={TPAL.muted}>
                  {k ? "solo en la superficie" : "en toda la pieza"}
                </T>
              </g>
            );
          })
        ) : (
          rows.map((r, k) => (
            <g key={r}>
              <rect x={40} y={34 + k * 88} width={150} height={56} rx={9} fill={k === 0 ? TPAL.accentSoft : TPAL.blueprintSoft} stroke={k === 0 ? TPAL.accent : TPAL.blueprint} strokeWidth={2.2} pointerEvents="none" />
              <T x={115} y={69 + k * 88} size={22} bold color={k === 0 ? TPAL.accent : TPAL.blueprint}>
                {r}
              </T>
              <ForceArrow x1={198} y1={62 + k * 88} x2={246} y2={62 + k * 88} color={TPAL.steelStroke} width={3} />
              <T x={258} y={69 + k * 88} size={22} anchor="start">
                {["duro, pero frágil", "menos frágil", "blando y dúctil"][k]}
              </T>
            </g>
          ))
        )
      }
    </Lienzo>
  );
}

/** Celda de hierro de base `s` y altura `h`; `faces` pone los átomos de las caras en vez del central. */
function Red({ x, y, s, h, faces, carbon }: { x: number; y: number; s: number; h: number; faces: boolean; carbon: readonly (readonly [number, number, number])[] }) {
  const at = ([a, b, c]: readonly [number, number, number]) => [q(x + s * (a + 0.42 * c)), q(y - h * b - s * 0.32 * c)] as const;
  const line = (...pts: [number, number, number][]) => pts.map((p, k) => `${k ? "L" : "M"}${at(p).join(",")}`).join(" ");
  const iron: [number, number, number][] = [0, 1].flatMap((c) => [[0, 0, c], [1, 0, c], [0, 1, c], [1, 1, c]] as [number, number, number][]);
  const extra: [number, number, number][] = faces ? [[0.5, 0.5, 1], [0.5, 0, 0.5], [0, 0.5, 0.5], [1, 0.5, 0.5], [0.5, 1, 0.5], [0.5, 0.5, 0]] : [[0.5, 0.5, 0.5]];
  return (
    <g pointerEvents="none">
      <g fill="none" stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round">
        <path d={`${line([0, 0, 0], [0, 0, 1], [1, 0, 1])} ${line([0, 0, 1], [0, 1, 1])}`} strokeDasharray="5 5" strokeWidth={1.4} />
        <path d={`${line([0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 0])} ${line([0, 1, 0], [0, 1, 1], [1, 1, 1], [1, 1, 0])} ${line([1, 1, 1], [1, 0, 1], [1, 0, 0])}`} />
      </g>
      {[...iron, ...extra].map((p) => {
        const [cx, cy] = at(p);
        return <circle key={p.join()} cx={cx} cy={cy} r={9} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />;
      })}
      {carbon.map((p) => {
        const [cx, cy] = at(p);
        return <circle key={p.join()} cx={cx} cy={cy} r={6} fill={TPAL.ink} />;
      })}
    </g>
  );
}

function CellScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Austenita con un átomo de carbono en un hueco" : "La austenita pasa a martensita, con una red más alta que ancha"}>
      {() => (
        <>
          <Red x={48} y={214} s={104} h={104} faces carbon={[[0.5, 0, 0]]} />
          <T x={122} y={262} size={23} bold color={TPAL.blueprint}>
            austenita
          </T>
          <T x={122} y={290} size={19} color={TPAL.muted}>
            en caliente
          </T>
          {beat === 0 ? (
            <>
              <circle cx={300} cy={104} r={9} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
              <T x={322} y={111} size={21} anchor="start">
                hierro
              </T>
              <circle cx={300} cy={144} r={6} fill={TPAL.ink} />
              <T x={322} y={151} size={21} anchor="start">
                carbono
              </T>
            </>
          ) : (
            <>
              <ForceArrow x1={222} y1={148} x2={290} y2={148} color={TPAL.warn} width={4.5} />
              <T x={254} y={130} size={20} bold color={TPAL.warn}>
                rápido
              </T>
              <Red x={326} y={214} s={76} h={132} faces={false} carbon={[[0, 0.5, 0], [1, 0.5, 1]]} />
              <T x={380} y={262} size={23} bold color={TPAL.accent}>
                martensita
              </T>
              <T x={380} y={290} size={19} color={TPAL.muted}>
                red estirada
              </T>
            </>
          )}
        </>
      )}
    </Lienzo>
  );
}

const G: Plano = { x: 66, y: 248, w: 380, h: 190, x0: 0, x1: 1, y0: 20, y1: 70 };
function HardnessScene({ beat }: { beat: number }) {
  const [x6, y6] = en(G, 0.6, 65);
  return (
    <Lienzo label={beat === 0 ? "La dureza de la martensita crece con el carbono" : "A partir del 0,6 % la dureza se estanca"}>
      {() => (
        <>
          {beat > 0 && <rect x={x6} y={G.y - G.h} width={q(G.x + G.w - x6)} height={G.h} fill={TPAL.warnSoft} pointerEvents="none" />}
          <EjesPlano p={G} xs={[0, 0.2, 0.4, 0.6, 0.8, 1]} ys={[20, 40, 60]} xName="% de carbono" yName="HRC" />
          <Linea p={G} pts={HRC} color={TPAL.accent} width={4.5} />
          {beat > 0 && (
            <>
              <circle cx={x6} cy={y6} r={7} fill={TPAL.warn} pointerEvents="none" />
              <T x={x6 + 78} y={y6 + 58} size={20} bold color={TPAL.warn}>
                austenita
              </T>
              <T x={x6 + 78} y={y6 + 82} size={20} bold color={TPAL.warn}>
                retenida
              </T>
            </>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ChiselScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { c, oven, cool, checked } = state;
  const ok = checkChisel(state).ok;
  const { hrc, fase } = chisel(state);
  const names = { gruesa: "perlita gruesa", fina: "perlita fina", martensita: "martensita", basta: "martensita basta", globular: "" };
  return (
    <Lienzo label={`Formón con ${n(CARBON[c])} % de carbono, calentado a ${OVEN[oven]} °C y enfriado: ${COOL[cool]}`}>
      {(id) => (
        <>
          <Caption x={14} y={20} text="Formón" />
          <g strokeLinejoin="round" pointerEvents="none">
            <path d="M88,34 H214 L236,58 H88 Z" fill={checked ? (ok ? TPAL.okSoft : TPAL.warnSoft) : TPAL.steelMid} stroke={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.steelStroke} strokeWidth={2.2} />
            <rect x={76} y={38} width={12} height={16} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1.8} />
            <rect x={14} y={32} width={62} height={28} rx={9} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={2} />
          </g>
          <Caption x={14} y={88} text="El filo, al microscopio" />
          {checked ? <Micro x={124} y={182} r={80} id={`${id}-micro`} fase={fase} /> : <circle cx={124} cy={182} r={80} fill={TPAL.panel} stroke={TPAL.steelDark} strokeWidth={2} strokeDasharray="6 5" />}
          <T x={124} y={checked ? 290 : 188} size={18} bold color={TPAL.muted}>
            {checked ? names[fase] : "sin templar"}
          </T>
          <Mandos
            filas={[
              ["Carbono; %", "carbono", CARBON.map((v) => n(v)), c, (v) => change({ c: v })],
              ["Calentar; °C", "calentar", OVEN.map(String), oven, (v) => change({ oven: v })],
              ["Enfriar", "enfriar", COOL, cool, (v) => change({ cool: v })],
            ]}
            title="Filo"
            rows={[
              ["Dureza: 64 HRC o más", checked ? `${hrc} HRC` : "sin probar", mark(checked, hrc >= GOAL)],
              ["Sin grietas ni exceso de C", checked ? (oven === 2 ? "grietas" : c === 3 ? "sobra C" : "sí") : "sin probar", mark(checked, oven !== 2 && c !== 3)],
            ]}
            badge={checked ? (ok ? "formón listo" : "formón rechazado") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "dos familias",
    title: "Cambiar el acero con calor",
    say: "Con el mismo acero se puede hacer una lima o un alambre: cambia cómo se enfría.",
    steps: [
      <p key="a">Un tratamiento <strong>térmico</strong> cambia la estructura del metal sin cambiar su composición. Uno <strong>termoquímico</strong> añade además otro elemento a la superficie.</p>,
      <p key="b">Unos buscan <strong>dureza</strong> y otros, <strong>ductilidad</strong>. Casi nunca se consiguen las dos a la vez.</p>,
    ],
    scene: (beat) => <KindsScene beat={beat} />,
  },
  {
    eyebrow: "el temple",
    title: "Carbono atrapado",
    say: "El temple es una carrera: el metal se enfría antes de que el carbono pueda salir.",
    doubt: ["¿Cabe bien el carbono en la austenita?", "Muy justo. El hueco admite un radio de 0,053 nm y el carbono mide 0,075. Por eso la austenita disuelve como máximo un 2,08 %."],
    steps: [
      <div key="a">
        <p>La <strong>austenita</strong> es hierro FCC. En sus huecos entra algo de carbono, aunque muy justo.</p>
        <Formula tex="r=(\sqrt{2}-1)\,R\approx 0{,}414\,R" />
      </div>,
      <p key="b">Al enfriar muy rápido, el hierro cambia de red con el carbono dentro. Este alarga las aristas y la red pasa a ser tetragonal: es la <strong>martensita</strong>.</p>,
    ],
    scene: (beat) => <CellScene beat={beat} />,
  },
  {
    eyebrow: "dureza",
    title: "Más carbono, hasta un límite",
    say: "Fíjate en dónde deja de subir la curva.",
    steps: [
      <p key="a">Cuanto más <strong>carbono</strong> queda atrapado, más tensa está la red y más dura es la martensita.</p>,
      <div key="b">
        <p>Por encima del 0,6&nbsp;%, parte de la austenita no llega a transformarse. Esa <strong>austenita retenida</strong> es blanda.</p>
        <Note tone="purple">Por eso la dureza se queda en unos 65 HRC.</Note>
      </div>,
    ],
    scene: (beat) => <HardnessScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "templar un formón",
  title: "Un filo de 64 HRC",
  say: "Primero hay que tener austenita. Después, no darle tiempo.",
  pista: "Con un 0,6 % de carbono, la línea A₃ está a unos 780 °C. Se calienta unos 50 °C más.",
  lead: <>Consigue un filo de 64&nbsp;HRC o más con el menor carbono posible.</>,
  hint: "Elige el acero, la temperatura del horno y cómo se enfría. Durezas aproximadas.",
  action: "Templar",
  scene: (state, change) => <ChiselScene state={state} change={change} />,
};

export default function L32Temple() {
  return <Leccion2 id="tec2b-32" title="Temple y martensita" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { c: 4, oven: 3, cool: 3 })} check={checkChisel} hojas={HOJAS} reto={RETO} />;
}

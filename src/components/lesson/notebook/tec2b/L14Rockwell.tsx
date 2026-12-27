"use client";

import { Formula, Note } from "../primitives";
import { TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos, Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 01 Estructura de los materiales y ensayos · 14. Dureza Vickers y Rockwell. */

/** Cuchilla templada de 60 HRC. Cada unidad de la escala son 0,002 mm de profundidad. */
export const TIPS = ["bola", "cono"] as const;
export const EXTRA = [90, 140] as const;
export const WHEN = ["con la carga", "tras quitarla"] as const;
export type Reading = { tip: number; extra: number; when: number };
/** Unidades de hundimiento que marca el reloj con el cono: la parte permanente y, si la carga sigue, la elástica. */
export const units = ({ extra, when }: Reading) => (extra === 1 ? 40 : 26) + (when === 0 ? 15 : 0);

export function checkReading(r: Reading) {
  if (r.tip === 0) return { ok: false, message: "La cuchilla es tan dura que aplasta la bola. La huella no dice nada de la pieza." };
  if (EXTRA[r.extra] !== 140) return { ok: false, message: "La escala HRC está definida para 10 + 140 kp. Con 90 kp el cono entra menos y la pieza parece más dura de lo que es." };
  if (r.when === 0) return { ok: false, message: "Has leído 55 unidades con la carga puesta. Parte de ese hundimiento es elástico y desaparece al quitarla." };
  return { ok: true, message: "Quedan 40 unidades, 0,08 mm de huella permanente: 100 − 40 = 60 HRC." };
}

type State = Reading & { checked: boolean };
const INITIAL: State = { tip: 0, extra: 0, when: 0, checked: false };

function VickersScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Pirámide de diamante de 136 grados" : "Huella cuadrada con sus dos diagonales"}>
      {() => (
        <>
          <g pointerEvents="none">
            <path d="M40,176 H86 L130,194 L174,176 H220 V250 H40 Z" fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.2} strokeLinejoin="round" />
            <path d="M62,86 H198 V166 L130,194 L62,166 Z" fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.4} strokeLinejoin="round" />
          </g>
          <Flecha x1={130} y1={34} x2={130} y2={82} color={TPAL.blueprint} width={5} head={9} />
          <T x={146} y={54} size={21} bold color={TPAL.blueprint} anchor="start">
            F
          </T>
          <T x={130} y={144} size={22} bold color={TPAL.blueprint}>
            136°
          </T>
          <T x={130} y={284} size={20} bold>
            de lado
          </T>
          {beat >= 1 && (
            <g>
              <g pointerEvents="none">
                <rect x={286} y={86} width={164} height={164} rx={4} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.2} />
                <path d="M368,112 L424,168 L368,224 L312,168 Z" fill={TPAL.steelLight} stroke={TPAL.ink} strokeWidth={2.4} />
                <path d="M368,112 V224" stroke={TPAL.steelStroke} strokeWidth={1.6} />
                <path d="M312,168 H424" stroke={TPAL.accent} strokeWidth={3.4} />
              </g>
              <T x={350} y={160} size={22} bold color={TPAL.accent}>
                d
              </T>
              <T x={368} y={284} size={20} bold>
                desde arriba
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

/** Penetrador Rockwell clavado hasta la profundidad `y`. */
function Punta({ x, y, cone }: { x: number; y: number; cone: boolean }) {
  return cone ? (
    <path d={`M${x - 34},${y - 78} H${x + 34} V${q(y - 19.6)} L${x + 6},${q(y - 3)} Q${x},${y} ${x - 6},${q(y - 3)} L${x - 34},${q(y - 19.6)} Z`} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.4} strokeLinejoin="round" pointerEvents="none" />
  ) : (
    <g pointerEvents="none">
      <rect x={x - 26} y={y - 78} width={52} height={48} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2.2} />
      <circle cx={x} cy={y - 24} r={24} fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={2.4} />
    </g>
  );
}

const STAGES = [
  ["10 kp", 10, "se ajusta a cero", TPAL.blueprint],
  ["+ 140 kp", 40, "se hunde", TPAL.warn],
  ["10 kp", 28, "se lee", TPAL.ok],
] as const;
function StagesScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Precarga y carga adicional" : "Al quitar la carga adicional el cono sube un poco y se lee"}>
      {() => (
        <>
          <path d="M20,178 H460" stroke={TPAL.muted} strokeWidth={1.6} strokeDasharray="6 5" pointerEvents="none" />
          {STAGES.slice(0, beat + 2).map(([load, depth, text, color], k) => {
            const x = 86 + k * 154;
            const y = 168 + depth;
            const half = Math.min(34, depth * 1.732);
            return (
              <g key={text}>
                <path d={`M${x - 68},168 H${q(x - half)} L${x},${y} L${q(x + half)},168 H${x + 68} V246 H${x - 68} Z`} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round" pointerEvents="none" />
                <Punta x={x} y={y} cone />
                <T x={x} y={70} size={21} bold color={color}>
                  {load}
                </T>
                <T x={x} y={280} size={20} bold color={color}>
                  {text}
                </T>
              </g>
            );
          })}
        </>
      )}
    </Lienzo>
  );
}

function ScalesScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Escalas Rockwell B y C" : "Comparación de los ensayos de dureza"}>
      {() =>
        beat === 0 ? (
          <>
            {[
              [120, false, "HRB", "bola; 10 + 90 kp", "HRB = 130 − e"],
              [360, true, "HRC", "cono; 10 + 140 kp", "HRC = 100 − e"],
            ].map(([x, cone, a, b, c]) => (
              <g key={a as string}>
                <Punta x={x as number} y={120} cone={cone as boolean} />
                <T x={x as number} y={168} size={24} bold color={cone ? TPAL.blueprint : TPAL.ink}>
                  {a as string}
                </T>
                <T x={x as number} y={204} size={19}>
                  {b as string}
                </T>
                <T x={x as number} y={240} size={21} bold color={TPAL.accent}>
                  {c as string}
                </T>
              </g>
            ))}
          </>
        ) : (
          <Tabla
            x={16}
            y={40}
            cols={["ensayo", "se mide", "conviene en"]}
            widths={[110, 130, 208]}
            rowH={46}
            size={19}
            rows={[
              ["Brinell", "ancho", "piezas blandas"],
              ["Vickers", "diagonal", "chapas y capas finas"],
              ["HRB", "profundidad", "latón, acero blando"],
              ["HRC", "profundidad", "acero templado"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function DialScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { tip, extra, when, checked } = state;
  const ok = checkReading(state).ok;
  const e = units(state);
  const cone = tip === 1;
  const depth = checked ? (cone ? 6 + e * 0.5 : 5) : 0;
  const half = Math.min(34, depth * 1.732);
  const a = ((-90 + (checked && cone ? e * 3.6 : 0)) * Math.PI) / 180;
  return (
    <Lienzo label={`Durómetro con ${TIPS[tip]}, carga adicional de ${EXTRA[extra]} kp y lectura ${WHEN[when]}`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Reloj del durómetro" />
          <g pointerEvents="none">
            <circle cx={125} cy={86} r={56} fill="#ffffff" stroke={TPAL.ink} strokeWidth={3} />
            {Array.from({ length: 20 }, (_, k) => {
              const t = ((k * 18 - 90) * Math.PI) / 180;
              const inner = k % 5 ? 49 : 44;
              return <line key={k} x1={q(125 + inner * Math.cos(t))} y1={q(86 + inner * Math.sin(t))} x2={q(125 + 54 * Math.cos(t))} y2={q(86 + 54 * Math.sin(t))} stroke={TPAL.ink} strokeWidth={k % 5 ? 1.2 : 2.2} />;
            })}
            <path d={`M125,86 L${q(125 + 42 * Math.cos(a))},${q(86 + 42 * Math.sin(a))}`} stroke={TPAL.warn} strokeWidth={3.4} strokeLinecap="round" />
            <circle cx={125} cy={86} r={5} fill={TPAL.warn} />
          </g>
          <T x={194} y={78} size={17} bold color={TPAL.warn} anchor="start">
            {checked ? (cone ? `e = ${e}` : "¿?") : "e = 0"}
          </T>
          <path d={`M34,248 H${q(125 - (cone ? half : 14))} ${cone ? `L125,${q(248 + depth)}` : `Q125,${q(248 + depth * 1.6)}`} ${q(125 + (cone ? half : 14))},248 H216 V294 H34 Z`} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.2} strokeLinejoin="round" pointerEvents="none" />
          {cone || !checked ? (
            <Punta x={125} y={248 + depth} cone={cone} />
          ) : (
            <g pointerEvents="none">
              <rect x={99} y={174} width={52} height={40} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2.2} />
              <ellipse cx={125} cy={232} rx={31} ry={19} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2.6} />
            </g>
          )}
          <T x={125} y={314} size={16} bold>
            cuchilla de acero templado
          </T>
          <Mandos
            filas={[
              ["Penetrador", "penetrador", ["bola de acero", "cono de diamante"], tip, (k) => change({ tip: k })],
              ["Carga, además de los 10 kp", "carga", EXTRA.map((v) => `${v} kp`), extra, (k) => change({ extra: k })],
              ["Cuándo se lee", "lectura", [...WHEN], when, (k) => change({ when: k })],
            ]}
            title="Medida"
            rows={[
              ["penetrador intacto", checked ? (cone ? "sí" : "aplastado") : "sin probar", mark(checked, cone)],
              ["carga de la escala C", checked ? (extra ? "sí" : "no") : "sin probar", mark(checked, extra === 1)],
              ["huella permanente", checked ? (when ? "sí" : "aún hay carga") : "sin probar", mark(checked, when === 1)],
            ]}
            badge={checked ? (ok ? "60 HRC" : "lectura no válida") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "Vickers",
    title: "Una pirámide de diamante",
    say: "La notación 720 HV 30 significa dureza 720 medida con 30 kp.",
    doubt: ["¿Cuándo conviene?", "En materiales de más de 500 HB, en capas duras muy finas y en chapas de hasta 0,05 mm. La huella puede ser diminuta."],
    steps: [
      <p key="a">El ensayo <strong>Vickers</strong> usa una pirámide de base cuadrada. El diamante no se deforma ni con los aceros más duros.</p>,
      <div key="b">
        <p>Se miden las dos diagonales y se usa la media, <em>d</em>. La carga va en kp y <em>d</em> en mm.</p>
        <Formula tex={String.raw`HV = 1{,}8543 \cdot \frac{F}{d^2}`} />
        <Formula tex={String.raw`1{,}8543 \cdot \frac{120}{0{,}5^2} \approx 890`} />
      </div>,
    ],
    scene: (beat) => <VickersScene beat={beat} />,
  },
  {
    eyebrow: "Rockwell",
    title: "Tres pasos y se lee",
    say: "No hace falta lupa: la máquina da el número en un reloj. Por eso se usa tanto en fábrica.",
    steps: [
      <p key="a">El ensayo <strong>Rockwell</strong> mide la profundidad. Primero se aplican 10&nbsp;kp y se pone el reloj a cero. Después se añade el resto de la carga.</p>,
      <p key="b">Al quitar la carga añadida, el material recupera la parte elástica. Lo que queda es la huella <strong>permanente</strong>, y es lo que se lee.</p>,
    ],
    scene: (beat) => <StagesScene beat={beat} />,
  },
  {
    eyebrow: "escalas",
    title: "Elegir el ensayo",
    say: "Se resta porque una huella más profunda indica un material más blando.",
    steps: [
      <div key="a">
        <p>La profundidad <em>e</em> se cuenta en unidades de 0,002&nbsp;mm. Con 0,08&nbsp;mm:</p>
        <Formula tex={String.raw`e = \frac{0{,}08}{0{,}002} = 40 \quad HRC = 100 - 40 = 60`} />
      </div>,
      <div key="b">
        <p>Cada ensayo tiene su terreno.</p>
        <Note tone="purple">60 HRC y 60 HRB no son la misma dureza.</Note>
      </div>,
    ],
    scene: (beat) => <ScalesScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "control de una cuchilla",
  title: "Una lectura de la que fiarse",
  say: "La cuchilla está templada. Eso ya descarta uno de los penetradores.",
  pista: "Busca la escala para aceros templados y recuerda qué parte de la huella interesa.",
  lead: <>Prepara el durómetro y mide la dureza de esta cuchilla en la escala C.</>,
  hint: "Elige el penetrador, la carga y el momento de leer el reloj.",
  action: "Hacer el ensayo",
  scene: (state, change) => <DialScene state={state} change={change} />,
};

export default function L14Rockwell() {
  return <Leccion2 id="tec2b-14" title="Dureza Vickers y Rockwell" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { tip: 2, extra: 2, when: 2 })} check={checkReading} hojas={HOJAS} reto={RETO} />;
}

"use client";

import { Note } from "../primitives";
import { ForceArrow, TPAL } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2, Ts } from "./piezas";

/** Tecnología Industrial II · 04 Tratamientos térmicos y superficiales. Corrosión · 7. Tipos de corrosión y protección. */

export const BOTTOM = ["plano", "cónico"] as const;
export const JOIN = ["remachada", "soldada"] as const;
export const COAT = ["ninguno", "estaño", "cinc"] as const;
export const TAP = ["directo", "con aislante"] as const;
export type Tank = { bottom: number; join: number; coat: number; tap: number };
export type Spot = "fondo" | "unión" | "chapa" | "grifo";
/** Puntos del depósito que acaban con óxido. */
export function spots(s: Tank): Spot[] {
  return [s.coat !== 2 && ("chapa" as const), s.join === 0 && ("unión" as const), s.bottom === 0 && ("fondo" as const), s.tap === 0 && ("grifo" as const)].filter((v): v is Spot => v !== false);
}

export function checkTank(s: Tank) {
  if (s.coat === 0) return { ok: false, message: "Sin recubrimiento, el agua toca el acero en toda la chapa. Se oxida por igual: es la corrosión uniforme." };
  if (s.coat === 1) return { ok: false, message: "El estaño protege mientras está entero. En la rayadura, el acero tiene menos potencial y se corroe él, más deprisa que sin estaño." };
  if (s.join === 0) return { ok: false, message: "Entre las chapas remachadas queda una rendija con agua y poco oxígeno. Esa zona hace de ánodo: es la aireación diferencial." };
  if (s.bottom === 0) return { ok: false, message: "El fondo plano no se vacía del todo. El agua que queda estancada corroe siempre el mismo sitio." };
  if (s.tap === 0) return { ok: false, message: "El grifo de latón toca el acero. Son dos metales distintos con agua: una pila en la que se corroe el acero." };
  return { ok: true, message: "Sin rendijas, sin agua estancada y sin contacto con el latón no se forman pilas. En la rayadura se gasta el cinc, y el acero hace de cátodo." };
}

type State = Tank & { checked: boolean };
const INITIAL: State = { bottom: 0, join: 0, coat: 1, tap: 0, checked: false };

const RUST = "#b4531a";
const ZINC = "#9db7d6";

function KindsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Corrosión uniforme, galvánica y por picaduras" : "Aireación diferencial: la rendija se corroe"}>
      {() =>
        beat === 0 ? (
          (
            [
              ["uniforme", "toda la superficie"],
              ["galvánica", "dos metales juntos"],
              ["picaduras", "agujeros profundos"],
            ] as const
          ).map(([name, note], k) => {
            const y = 38 + k * 92;
            return (
              <g key={name}>
                <g strokeLinejoin="round" pointerEvents="none">
                  <rect x={36} y={y} width={170} height={54} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.2} />
                  {k === 0 && <path d={`M37,${y + 1} H205 V${y + 11} q-14,7 -28,0 t-28,0 t-28,0 t-28,0 t-28,0 t-28,0 Z`} fill={RUST} />}
                  {k === 1 && (
                    <>
                      <rect x={121} y={y} width={85} height={54} fill="#e0a072" stroke={TPAL.copperDark} strokeWidth={2.2} />
                      <path d={`M120,${y + 1} H84 Q92,${y + 32} 120,${y + 36} Z`} fill={RUST} />
                    </>
                  )}
                  {k === 2 && [70, 118, 168].map((x, i) => <path key={x} d={`M${x - 7},${y} Q${x - 4},${y + 24 + i * 6} ${x},${y + 26 + i * 6} Q${x + 4},${y + 24 + i * 6} ${x + 7},${y} Z`} fill={RUST} />)}
                </g>
                <T x={232} y={y + 25} size={22} bold anchor="start">
                  {name}
                </T>
                <T x={232} y={y + 49} size={19} color={TPAL.muted} anchor="start">
                  {note}
                </T>
              </g>
            );
          })
        ) : (
          <>
            <g strokeLinejoin="round" pointerEvents="none">
              <rect x={40} y={112} width={270} height={40} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.2} />
              <rect x={170} y={164} width={270} height={40} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.2} />
              <rect x={170} y={152} width={140} height={12} fill={TPAL.water} fillOpacity={0.5} />
              <path d="M200,151 h80 q-6,-14 -20,-9 q-20,-10 -36,0 q-18,-6 -24,9 Z M200,165 h80 q-8,14 -24,8 q-16,10 -32,0 q-18,6 -24,-8 Z" fill={RUST} />
              <path d="M226,112 V204 H254 V112 Z M212,112 Q214,88 240,88 Q266,88 268,112 Z M212,204 Q214,228 240,228 Q266,228 268,204 Z" fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2.2} />
            </g>
            <T x={104} y={92} size={21} bold color={TPAL.ok}>
              mucho oxígeno
            </T>
            <T x={104} y={66} size={21} bold color={TPAL.ok}>
              cátodo
            </T>
            <T x={384} y={92} size={21} bold color={TPAL.warn}>
              poco oxígeno
            </T>
            <T x={384} y={66} size={21} bold color={TPAL.warn}>
              ánodo
            </T>
            <ForceArrow x1={372} y1={102} x2={314} y2={156} color={TPAL.warn} width={3} />
            <T x={240} y={272} size={22} bold>
              se corroe la rendija
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function ScratchScene({ beat }: { beat: number }) {
  const zinc = beat === 0;
  const color = zinc ? ZINC : "#e5e0d3";
  return (
    <Lienzo label={zinc ? "Chapa galvanizada rayada: se gasta el cinc" : "Chapa estañada rayada: se corroe el acero"}>
      {() => (
        <>
          <g strokeLinejoin="round" pointerEvents="none">
            <path d={zinc ? "M196,132 Q240,84 284,132 Z" : "M206,132 Q240,84 274,132 Z"} fill={TPAL.waterSoft} stroke={TPAL.water} strokeWidth={2} />
            <rect x={40} y={162} width={400} height={92} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.4} />
            <path d={zinc ? "M40,132 H196 L186,144 L198,152 L190,162 H40 Z" : "M40,132 H212 L220,162 H40 Z"} fill={color} stroke={TPAL.steelStroke} strokeWidth={2.2} />
            <path d={zinc ? "M440,132 H284 L294,144 L282,152 L290,162 H440 Z" : "M440,132 H268 L260,162 H440 Z"} fill={color} stroke={TPAL.steelStroke} strokeWidth={2.2} />
            <path d={zinc ? "M197,130 H283 L293,144 L281,152 L289,161 H191 L199,152 L187,144 Z" : "M213,131 H267 L259,163 H221 Z"} fill={TPAL.waterSoft} />
            {!zinc && <path d="M218,162 H262 Q264,206 240,212 Q216,206 218,162 Z" fill={RUST} />}
          </g>
          <T x={104} y={154} size={20} bold>
            {zinc ? "cinc" : "estaño"}
          </T>
          <T x={104} y={218} size={21} bold>
            acero
          </T>
          <T x={240} y={56} size={23} bold color={zinc ? TPAL.ok : TPAL.warn}>
            {zinc ? "se gasta el cinc" : "se corroe el acero"}
          </T>
          <T x={240} y={290} size={20} color={TPAL.muted}>
            {zinc ? "cinc, −0,76 V; hierro, −0,44 V" : "estaño, −0,14 V; hierro, −0,44 V"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function CathodicScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Tubería enterrada unida a un ánodo de magnesio" : "Tubería enterrada unida al polo negativo de una fuente"}>
      {() => (
        <>
          <g strokeLinejoin="round" pointerEvents="none">
            <rect x={24} y={118} width={432} height={166} fill="#ead9bf" />
            <path d="M24,118 H456" stroke={TPAL.woodStroke} strokeWidth={2.4} />
            <circle cx={150} cy={206} r={44} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.4} />
            <circle cx={150} cy={206} r={32} fill={TPAL.waterSoft} stroke={TPAL.steelStroke} strokeWidth={1.8} />
            <path d="M150,162 V70 H352 V172" fill="none" stroke={TPAL.ink} strokeWidth={2.6} />
            <path d={beat === 0 ? "M326,172 H378 V232 L366,226 L356,238 L344,228 L334,236 L326,228 Z" : "M326,172 H378 V240 H326 Z"} fill={beat === 0 ? "#dbe4ee" : TPAL.steelStroke} stroke={TPAL.steelStroke} strokeWidth={2.2} />
            {beat > 0 && <rect x={208} y={48} width={84} height={44} rx={6} fill={TPAL.panel} stroke={TPAL.ink} strokeWidth={2.2} />}
          </g>
          {beat > 0 && (
            <>
              <T x={228} y={77} size={23} bold color={TPAL.blueprint}>
                −
              </T>
              <T x={272} y={77} size={23} bold color={TPAL.warn}>
                +
              </T>
            </>
          )}
          <ForceArrow x1={beat ? 200 : 294} y1={52} x2={beat ? 158 : 210} y2={52} color={TPAL.water} width={3.4} />
          <Ts x={beat ? 180 : 252} y={40} size={20} bold color={TPAL.water}>
            e⁻
          </Ts>
          <T x={150} y={274} size={20} bold color={TPAL.ok}>
            tubo: cátodo
          </T>
          <T x={352} y={274} size={20} bold color={beat ? TPAL.ink : TPAL.warn}>
            {beat ? "ánodo auxiliar" : "magnesio: se gasta"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function TankScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { bottom, join, coat, tap, checked } = state;
  const ok = checkTank(state).ok;
  const bad = checked ? spots(state) : [];
  const skin = [TPAL.steelDark, "#c9bfa3", ZINC][coat];
  const wall = bottom ? "M60,44 V196 L112,236 H136 L188,196 V44" : "M60,44 V236 H188 V44";
  const [px, py] = bottom ? [124, 236] : [188, 214];
  return (
    <Lienzo label={`Depósito de fondo ${BOTTOM[bottom]}, unión ${JOIN[join]}, recubrimiento: ${COAT[coat]}, grifo ${TAP[tap]}`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Depósito casi vacío" />
          <g strokeLinejoin="round" pointerEvents="none">
            <path d={`${wall} Z`} fill={TPAL.panel} />
            {bottom === 0 && <rect x={64} y={222} width={120} height={11} fill={TPAL.water} fillOpacity={0.45} />}
            <path d={wall} fill="none" stroke={TPAL.steelStroke} strokeWidth={12} />
            <path d={wall} fill="none" stroke={skin} strokeWidth={8} />
            {bad.includes("chapa") && coat === 0 && <path d={wall} fill="none" stroke={RUST} strokeWidth={8} strokeDasharray="13 6" />}
            <path d="M54,76 L66,88 M55,86 L65,96" stroke={bad.includes("chapa") ? RUST : TPAL.ink} strokeWidth={bad.includes("chapa") ? 6 : 2} strokeLinecap="round" />
            {join === 0 ? (
              <>
                <rect x={174} y={116} width={10} height={44} fill={skin} stroke={TPAL.steelStroke} strokeWidth={2} />
                {[126, 150].map((y) => (
                  <path key={y} d={`M170,${y} H198`} stroke={TPAL.steelStroke} strokeWidth={6} strokeLinecap="round" />
                ))}
              </>
            ) : (
              <path d="M181,138 L188,129 L195,138 L188,147 Z" fill={TPAL.steelStroke} />
            )}
            {bad.includes("unión") && <path d="M170,164 q8,-9 16,0 q6,9 -3,14 q-10,3 -14,-4 Z" fill={RUST} />}
            {bad.includes("fondo") && <path d="M72,231 q20,-12 44,-3 q24,-9 46,3 v5 H72 Z" fill={RUST} />}
            <g transform={bottom ? `translate(${px} ${py}) rotate(90)` : `translate(${px} ${py})`}>
              {tap === 1 && <rect x={6} y={-13} width={8} height={26} rx={2} fill={TPAL.accent} />}
              <path d={`M${tap ? 14 : 6},-8 H38 V8 H${tap ? 14 : 6} Z`} fill="#e3bd5a" stroke={TPAL.copperDark} strokeWidth={2} />
              <path d="M26,-8 V-17 M17,-17 H35" stroke={TPAL.copperDark} strokeWidth={4} strokeLinecap="round" />
              {bad.includes("grifo") && <path d="M5,-20 q-11,6 -10,20 q-1,14 10,20 Z" fill={RUST} />}
            </g>
          </g>
          <T x={42} y={92} size={16} color={TPAL.muted} anchor="end">
            raya
          </T>
          <T x={124} y={300} size={17} bold color={TPAL.muted}>
            {checked ? "después de 10 años" : "acero; grifo de latón"}
          </T>
          <Mandos
            filas={[
              ["Fondo", "fondo", BOTTOM, bottom, (v) => change({ bottom: v })],
              ["Unión de las chapas", "unión", JOIN, join, (v) => change({ join: v })],
              ["Recubrimiento", "recubrimiento", COAT, coat, (v) => change({ coat: v })],
              ["Grifo de latón", "grifo", TAP, tap, (v) => change({ tap: v })],
            ]}
            title="Dentro de 10 años"
            rows={[["Zonas del acero con óxido", checked ? String(bad.length) : "?", mark(checked, bad.length === 0)]]}
            badge={checked ? (ok ? "depósito aceptado" : "depósito rechazado") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "tipos de corrosión",
    title: "No siempre se ve venir",
    say: "La herrumbre uniforme es fea, pero previsible. Las otras avisan menos.",
    doubt: ["¿Hay más tipos?", "Sí. La intergranular ataca los límites de grano; la selectiva disuelve un metal de la aleación, como el cinc del latón; y también la aceleran las tensiones y los fluidos rápidos."],
    steps: [
      <p key="a">La corrosión <strong>uniforme</strong> es la más frecuente. La <strong>galvánica</strong> aparece al juntar dos metales. Las <strong>picaduras</strong> avanzan hacia dentro casi sin verse.</p>,
      <p key="b">Con un solo metal también se forma una pila. En una rendija falta oxígeno y esa zona hace de ánodo: es la <strong>aireación diferencial</strong>.</p>,
    ],
    scene: (beat) => <KindsScene beat={beat} />,
  },
  {
    eyebrow: "recubrimientos",
    title: "Cuando se raya",
    say: "Con la capa entera, los dos protegen. La diferencia aparece en la rayadura.",
    doubt: ["¿Qué otros recubrimientos hay?", "Pinturas y barnices, fosfatado, pavonado y anodizado. Este último engrosa la capa de óxido del aluminio."],
    steps: [
      <p key="a">El <strong>cinc</strong> tiene menos potencial que el hierro. Si la chapa galvanizada se raya, se corroe el cinc y el acero queda protegido.</p>,
      <p key="b">El <strong>estaño</strong> tiene más. Si la hojalata se raya, el acero es el ánodo: muy pequeño, junto a un cátodo grande, y se perfora deprisa.</p>,
    ],
    scene: (beat) => <ScratchScene beat={beat} />,
  },
  {
    eyebrow: "protección catódica",
    title: "Obligar a ser cátodo",
    say: "El cátodo no se corroe. Todo consiste en darle electrones a la pieza.",
    steps: [
      <p key="a">Un <strong>ánodo de sacrificio</strong>, de magnesio o cinc, se une a la pieza. Le cede electrones y se gasta en su lugar.</p>,
      <div key="b">
        <p>También se puede usar una <strong>fuente</strong>: la pieza va al polo negativo y recibe los electrones de ella.</p>
        <Note tone="purple">El ánodo de sacrificio hay que cambiarlo; la fuente gasta electricidad.</Note>
      </div>,
    ],
    scene: (beat) => <CathodicScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "diseñar un depósito",
  title: "Diez años sin óxido",
  say: "Busca los sitios donde puede formarse una pila.",
  pista: "Una pila necesita dos zonas distintas y agua. Revisa las rendijas, los charcos y los contactos entre metales.",
  lead: <>Diseña un depósito de acero para agua que no se oxide en 10&nbsp;años. Con el uso, la chapa acabará rayada.</>,
  hint: "Elige el fondo, la unión de las chapas, el recubrimiento y cómo se monta el grifo.",
  action: "Pasar 10 años",
  scene: (state, change) => <TankScene state={state} change={change} />,
};

export default function L38Proteccion() {
  return <Leccion2 id="tec2b-38" title="Tipos de corrosión y protección" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { bottom: 2, join: 2, coat: 3, tap: 2 })} check={checkTank} hojas={HOJAS} reto={RETO} />;
}

"use client";

import { Formula, Note } from "../primitives";
import { TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos } from "../tec1b/sostenible";
import { Lienzo, T, Turn } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 01 Estructura de los materiales y ensayos · 15. Resiliencia, fatiga y ensayos tecnológicos. */

/** Eje giratorio: momento flector (N·mm), diámetros (mm) y límite de fatiga (MPa) según el acabado. */
export const MOMENT = 1_200_000;
export const DIAMS = [35, 40, 45, 50] as const;
export const FINISH = [
  { name: "con ranura", limit: 80 },
  { name: "torneado", limit: 120 },
  { name: "pulido", limit: 160 },
] as const;
export type Axle = { dia: number; finish: number };
export const bend = (d: number) => (32 * MOMENT) / (Math.PI * d ** 3);
/** Curva de Wöhler: tensión que rompe tras 10^k ciclos (k de 3 a 8). */
export const wohler = (k: number, limit: number) => limit + (420 - limit) * Math.exp(-1.15 * (k - 3));
/** Exponente k de los ciclos que aguanta a una tensión, o infinito por debajo del límite. */
export const life = (s: number, limit: number) => (s <= limit ? Infinity : 3 - Math.log((s - limit) / (420 - limit)) / 1.15);
const lasts = (a: Axle) => bend(DIAMS[a.dia]) <= FINISH[a.finish].limit;
export const LIGHTEST = 2;

export function checkAxle(a: Axle) {
  const s = bend(DIAMS[a.dia]);
  const f = FINISH[a.finish];
  if (!lasts(a)) return { ok: false, message: `Trabaja a ${n(s, 0)} MPa y su límite de fatiga es ${f.limit} MPa. Acaba rompiéndose, aunque un solo giro no le haga nada.` };
  if (a.dia !== LIGHTEST) return { ok: false, message: `No se rompe nunca, pero pesa más de lo necesario. Con mejor acabado bastaría un eje más fino.` };
  return { ok: true, message: "Con 45 mm trabaja a 134 MPa, por debajo de los 160 MPa del acero pulido. Sin marcas, a la grieta le cuesta más empezar." };
}

type State = Axle & { checked: boolean };
const INITIAL: State = { dia: 0, finish: 0, checked: false };

function CharpyScene({ beat }: { beat: number }) {
  const [px, py, len] = [250, 56, 150];
  const arm = (deg: number, ghost: boolean) => {
    const a = (deg * Math.PI) / 180;
    const [x, y] = [q(px + len * Math.sin(a)), q(py + len * Math.cos(a))];
    return (
      <g pointerEvents="none" opacity={ghost ? 0.4 : 1}>
        <path d={`M${px},${py} L${x},${y}`} stroke={TPAL.steelStroke} strokeWidth={5} />
        <circle cx={x} cy={y} r={21} fill={TPAL.steelDark} stroke={TPAL.ink} strokeWidth={2.4} />
      </g>
    );
  };
  return (
    <Lienzo label={beat === 0 ? "Péndulo de Charpy antes del golpe" : "Después de romper la probeta el péndulo sube menos"}>
      {() => (
        <>
          <path d={`M${px},${py} V270 M190,284 H310`} stroke={TPAL.steelMid} strokeWidth={9} pointerEvents="none" />
          <rect x={238} y={212} width={24} height={24} fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={2.2} pointerEvents="none" />
          {arm(-75, beat >= 1)}
          {beat >= 1 && arm(48, false)}
          <circle cx={px} cy={py} r={8} fill={TPAL.ink} pointerEvents="none" />
          <T x={96} y={62} size={20} bold color={TPAL.blueprint}>
            sale de aquí
          </T>
          <T x={168} y={250} size={20} bold color={TPAL.copperDark}>
            probeta
          </T>
          {beat >= 1 && (
            <T x={400} y={208} size={20} bold color={TPAL.warn}>
              sube menos
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

const PX = (k: number, x = 60, w = 370) => q(x + ((k - 3) / 5) * w);
function WohlerScene({ beat }: { beat: number }) {
  const py = (s: number) => q(250 - s * 0.5);
  const line = Array.from({ length: 51 }, (_, i) => 3 + i / 10).map((k, i) => `${i ? "L" : "M"}${PX(k)},${py(wohler(k, 160))}`).join(" ");
  return (
    <Lienzo label={beat === 0 ? "Curva de Wöhler: menos tensión, más ciclos" : "Por debajo del límite de fatiga la pieza no se rompe"}>
      {() => (
        <>
          <g pointerEvents="none">
            {beat >= 1 && <rect x={60} y={py(160)} width={370} height={80} fill={TPAL.okSoft} />}
            <path d="M60,26 V250 H440" fill="none" stroke={TPAL.ink} strokeWidth={2.4} />
            <path d={line} fill="none" stroke={TPAL.blueprint} strokeWidth={4} />
            {beat >= 1 && <path d={`M60,${py(160)} H430`} stroke={TPAL.ok} strokeWidth={2.6} strokeDasharray="7 5" />}
          </g>
          <T x={70} y={34} size={19} bold anchor="start">
            tensión
          </T>
          <T x={440} y={280} size={19} bold anchor="end">
            ciclos hasta la rotura
          </T>
          {beat === 0 ? (
            <T x={220} y={104} size={21} bold color={TPAL.blueprint} anchor="start">
              aquí se rompe
            </T>
          ) : (
            <g>
              <T x={245} y={206} size={21} bold color={TPAL.ok}>
                no se rompe nunca
              </T>
              <T x={430} y={142} size={20} bold color={TPAL.ok} anchor="end">
                límite de fatiga
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ChecksScene({ beat }: { beat: number }) {
  const slab = (y: number, inner: boolean) => (
    <g pointerEvents="none">
      <rect x={30} y={y} width={190} height={62} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.2} />
      {inner ? <path d={`M96,${y + 34} l14,-6 l14,8 l16,-7`} fill="none" stroke={TPAL.warn} strokeWidth={4} strokeLinejoin="round" /> : <path d={`M120,${y} l6,14 l-7,10 l5,12`} fill="none" stroke={TPAL.warn} strokeWidth={4} strokeLinejoin="round" />}
    </g>
  );
  return (
    <Lienzo label={beat === 0 ? "Grieta superficial y líquidos penetrantes" : "Grieta superficial y grieta interna con sus ensayos"}>
      {() => (
        <>
          {slab(56, false)}
          <T x={240} y={82} size={20} bold color={TPAL.warn} anchor="start">
            grieta en la superficie
          </T>
          <T x={240} y={110} size={20} anchor="start">
            líquidos penetrantes
          </T>
          {beat >= 1 && (
            <g>
              {slab(186, true)}
              <T x={240} y={212} size={20} bold color={TPAL.warn} anchor="start">
                grieta por dentro
              </T>
              <T x={240} y={240} size={20} anchor="start">
                rayos X o ultrasonidos
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function AxleScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { dia, finish, checked } = state;
  const d = DIAMS[dia];
  const f = FINISH[finish];
  const s = bend(d);
  const safe = lasts(state);
  const ok = checkAxle(state).ok;
  const w = d * 1.15;
  const x = (k: number) => PX(k, 34, 200);
  const y = (v: number) => q(284 - v * 0.33);
  const line = Array.from({ length: 41 }, (_, i) => 3 + i / 8).map((k, i) => `${i ? "L" : "M"}${x(k)},${y(wohler(k, f.limit))}`).join(" ");
  const cycles = life(s, f.limit);
  return (
    <Lienzo label={`Eje ${f.name} de ${d} mm; trabaja a ${n(s, 0)} MPa y su límite de fatiga es ${f.limit} MPa`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Eje que gira cargado" />
          <g pointerEvents="none">
            <rect x={30} y={q(80 - w / 2)} width={176} height={q(w)} rx={3} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.2} />
            {finish === 0 && <path d={`M119,${q(80 - w / 2 - 1)} v7 h12 v-7 Z M119,${q(80 + w / 2 + 1)} v-7 h12 v7 Z`} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={1.6} />}
            {finish === 1 && <path d={Array.from({ length: 17 }, (_, k) => `M${40 + k * 9.75},${q(80 - w / 2 + 2)} V${q(80 + w / 2 - 2)}`).join(" ")} stroke={TPAL.steelDark} strokeWidth={1.2} />}
            {finish === 2 && <path d={`M40,${q(80 - w / 4)} H196`} stroke="#ffffff" strokeWidth={5} strokeLinecap="round" />}
            {checked && !safe && <path d={`M125,${q(80 - w / 2)} l-6,${q(w * 0.3)} l10,${q(w * 0.24)} l-9,${q(w * 0.2)} l6,${q(w * 0.26)}`} fill="none" stroke={TPAL.warn} strokeWidth={3.6} strokeLinejoin="round" />}
          </g>
          <Turn cx={222} cy={80} r={17} from={-120} to={120} color={TPAL.blueprint} width={2.6} />
          <g pointerEvents="none">
            <path d="M34,146 V284 H240" fill="none" stroke={TPAL.ink} strokeWidth={2} />
            <path d={line} fill="none" stroke={TPAL.blueprint} strokeWidth={3} />
            <path d={`M34,${y(s)} H${checked && !safe ? x(cycles) : 236}`} stroke={safe && checked ? TPAL.ok : TPAL.accent} strokeWidth={2.6} strokeDasharray="6 4" />
            {checked && !safe && <path d={`M${q(x(cycles) - 6)},${y(s) - 6} l12,12 m0,-12 l-12,12`} stroke={TPAL.warn} strokeWidth={3} strokeLinecap="round" />}
          </g>
          <T x={236} y={150} size={16} bold color={TPAL.blueprint} anchor="end">
            {`límite: ${f.limit} MPa`}
          </T>
          <T x={236} y={174} size={16} bold color={TPAL.accent} anchor="end">
            {`trabaja a ${n(s, 0)} MPa`}
          </T>
          <T x={240} y={304} size={15} bold anchor="end">
            ciclos
          </T>
          <Mandos
            filas={[
              ["Diámetro", "diámetro", DIAMS.map((v) => `${v} mm`), dia, (k) => change({ dia: k })],
              ["Superficie", "superficie", FINISH.map((v) => v.name), finish, (k) => change({ finish: k })],
            ]}
            title="Después de años girando"
            rows={[
              ["no se rompe", checked ? (safe ? "sí" : "se rompe") : "sin probar", mark(checked, safe)],
              ["el más ligero", checked ? (safe ? (ok ? "sí" : "sobra acero") : "no sirve") : "sin probar", mark(checked, ok)],
            ]}
            badge={checked ? (ok ? "vida ilimitada" : safe ? "se puede aligerar" : "rotura por fatiga") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "resiliencia",
    title: "La energía de un golpe",
    say: "La probeta mide 55 mm de largo y 10 mm de lado, y tiene una entalla para que rompa por ahí.",
    doubt: ["¿Me pones un ejemplo?", "Un martillo de 20 kg con brazo de 0,8 m cae desde 120° y sube a 75°. La energía absorbida es 20 · 9,8 · 0,8 · (cos 75° − cos 120°) ≈ 119 J. Con 0,8 cm² de sección, ρ ≈ 149 J/cm²."],
    steps: [
      <p key="a">En el ensayo de <strong>Charpy</strong> un péndulo cae desde una altura conocida y rompe la probeta.</p>,
      <div key="b">
        <p>Después sube menos. La energía que falta la ha absorbido la rotura. Dividida entre la sección da la <strong>resiliencia</strong>.</p>
        <Formula tex={String.raw`\rho = \frac{E_p}{S} = \frac{m \cdot g \cdot (h - h')}{S}`} />
      </div>,
    ],
    scene: (beat) => <CharpyScene beat={beat} />,
  },
  {
    eyebrow: "fatiga",
    title: "Romperse de cansancio",
    say: "Dobla un clip varias veces y lo entenderás. Ninguna de esas veces habría bastado por sí sola.",
    doubt: ["¿Cómo avanza la rotura?", "Primero aparece una grieta diminuta, casi siempre en una marca de la superficie. Después crece con cada ciclo. Al final queda tan poca sección que se parte de golpe."],
    steps: [
      <p key="a">Un esfuerzo que se repite muchas veces rompe una pieza con una tensión muy inferior a la de rotura. La curva de <strong>Wöhler</strong> da los ciclos que aguanta.</p>,
      <p key="b">En los aceros, por debajo del <strong>límite de fatiga</strong> la pieza no se rompe por muchos ciclos que haga. Una ranura o una superficie basta bajan ese límite.</p>,
    ],
    scene: (beat) => <WohlerScene beat={beat} />,
  },
  {
    eyebrow: "otros ensayos",
    title: "Buscar grietas",
    say: "En los líquidos penetrantes se limpia la pieza, se aplica el líquido y un polvo revelador lo hace visible.",
    steps: [
      <p key="a">Los <strong>líquidos penetrantes</strong> se cuelan en las grietas abiertas a la superficie y las señalan.</p>,
      <div key="b">
        <p>Para las que están dentro hacen falta <strong>rayos X</strong> o <strong>ultrasonidos</strong>.</p>
        <Note tone="purple">Los ensayos tecnológicos, como el plegado o la embutición, prueban si el material sirve para un proceso concreto.</Note>
      </div>,
    ],
    scene: (beat) => <ChecksScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "eje giratorio",
  title: "Un eje que no se canse",
  say: "La curva azul es la de Wöhler. La línea morada es la tensión a la que trabaja el eje.",
  pista: "La línea morada tiene que quedar por debajo de la curva en toda la gráfica. Prueba qué cambia al mejorar la superficie.",
  lead: <>Consigue el eje más ligero que no se rompa nunca por fatiga. Todos son del mismo acero.</>,
  hint: "Al girar, cada punto del eje se estira y se comprime en cada vuelta. Los límites son orientativos.",
  action: "Hacer girar el eje",
  scene: (state, change) => <AxleScene state={state} change={change} />,
};

export default function L15Fatiga() {
  return <Leccion2 id="tec2b-15" title="Resiliencia, fatiga y ensayos tecnológicos" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { dia: 4, finish: 3 })} check={checkAxle} hojas={HOJAS} reto={RETO} />;
}

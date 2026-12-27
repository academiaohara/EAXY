"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Chip, Lienzo, T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { EjesPlano, Linea, Zona, en, type Plano, type Punto } from "./aleaciones";
import { Leccion2, Ts } from "./piezas";
import { Micro, a3 } from "./tratamientos";

/** Tecnología Industrial II · 04 Tratamientos térmicos y superficiales. Corrosión · 3. Recocido, normalizado y revenido. */

export const CYCLES = ["recocido", "normalizado", "temple", "revenido"] as const;
export type Route = { a: number; b: number; c: number };

export function checkRoute(s: Route) {
  if (s.a === 2) return { ok: false, message: "El eje llega al torno templado, con unos 58 HRC. La herramienta se desgasta y no se puede mecanizar." };
  if (s.a === 3) return { ok: false, message: "El revenido corrige un temple, y aquí todavía no lo ha habido. El grano que dejó la forja sigue siendo basto." };
  if (s.a === 0) return { ok: false, message: "El recocido ablanda, pero al enfriar dentro del horno el grano sale grueso. Se pide fino y uniforme." };
  if (s.b !== 2 && s.c !== 2) return { ok: false, message: "Después de mecanizar no hay temple. El eje se queda blando y se desgastará." };
  if (s.c === 2) return { ok: false, message: "El eje termina recién templado: es duro, pero frágil y con tensiones. Un golpe lo rompe." };
  if (s.c !== 3) return { ok: false, message: `El ${CYCLES[s.c]} vuelve a formar austenita y borra el temple. Para quitar fragilidad hay que quedarse por debajo de A₁.` };
  return { ok: true, message: "El normalizado afina el grano de la forja, el temple endurece cuando el eje ya tiene su forma y el revenido le quita fragilidad." };
}

type State = Route & { checked: boolean };
const INITIAL: State = { a: 2, b: 0, c: 1, checked: false };

function GrainScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Recocido: enfriar en el horno deja perlita gruesa" : "Normalizado: enfriar al aire deja grano fino"}>
      {(id) =>
        [0, 1].slice(0, beat + 1).map((k) => {
          const x = 124 + k * 232;
          const color = k ? TPAL.ok : TPAL.blueprint;
          return (
            <g key={k}>
              <Micro x={x} y={146} r={80} id={`${id}-g${k}`} fase={k ? "fina" : "gruesa"} />
              <T x={x} y={44} size={23} bold color={color}>
                {k ? "normalizado" : "recocido"}
              </T>
              <T x={x} y={258} size={20}>
                {k ? "se enfría al aire" : "se enfría en el horno"}
              </T>
              <T x={x} y={286} size={20} bold color={color}>
                {k ? "grano fino" : "muy blando"}
              </T>
            </g>
          );
        })
      }
    </Lienzo>
  );
}

const F: Plano = { x: 66, y: 250, w: 380, h: 200, x0: 0, x1: 1.4, y0: 650, y1: 1050 };
const A3: readonly Punto[] = [[0, 910], [0.89, 723]];
const ACM: readonly Punto[] = [[0.89, 723], [1.4, 962]];
function TempScene({ beat }: { beat: number }) {
  const up = (pts: readonly Punto[], d: number) => pts.map(([x, y]) => [x, y + d] as const);
  const t = a3(0.4);
  const [x4, y4] = en(F, 0.4, t);
  return (
    <Lienzo label={beat === 0 ? "Banda de temperaturas del normalizado sobre las líneas críticas" : "Acero con 0,4 % de carbono: al menos 881 °C"}>
      {() => (
        <>
          <Zona p={F} pts={[...up(A3, 85), ...up(A3, 55).reverse()]} fill="#a7dcb9" />
          <Zona p={F} pts={[...up(ACM, 85), ...up(ACM, 55).reverse()]} fill="#a7dcb9" />
          <EjesPlano p={F} xs={beat ? [0, 0.4, 0.89, 1.4] : [0, 0.89, 1.4]} ys={beat ? [723, 881] : [723, 910]} xName="% de carbono" yName="°C" />
          <Linea p={F} pts={A3} color={TPAL.blueprint} />
          <Linea p={F} pts={ACM} color={TPAL.blueprint} />
          <Linea p={F} pts={[[0, 723], [1.4, 723]]} color={TPAL.steelStroke} width={2.4} />
          <T x={en(F, 0.89, 0)[0]} y={104} size={21} bold color={TPAL.ok}>
            normalizado
          </T>
          <Ts x={en(F, 0.16, 0)[0]} y={en(F, 0, 818)[1]} size={21} bold color={TPAL.blueprint}>
            A₃
          </Ts>
          <Ts x={en(F, 0.26, 0)[0]} y={en(F, 0, 683)[1]} size={21} bold color={TPAL.steelStroke}>
            A₁
          </Ts>
          {beat > 0 && (
            <g pointerEvents="none">
              <path d={`M${x4},${F.y} V${en(F, 0, t + 55)[1]} H${F.x}`} fill="none" stroke={TPAL.accent} strokeWidth={2} strokeDasharray="5 4" />
              <circle cx={x4} cy={y4} r={5} fill={TPAL.blueprint} />
              <circle cx={x4} cy={en(F, 0, t + 55)[1]} r={7} fill={TPAL.accent} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

const R: Plano = { x: 40, y: 248, w: 406, h: 196, x0: 100, x1: 700, y0: 0, y1: 100 };
function TemperScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Al subir la temperatura de revenido baja la dureza y sube la tenacidad" : "Globulización: la cementita queda en bolas"}>
      {(id) =>
        beat === 0 ? (
          <>
            <EjesPlano p={R} xs={[200, 400, 600]} ys={[]} xName="temperatura de revenido; °C" yName="" />
            <Linea p={R} pts={[[100, 92], [200, 88], [350, 74], [500, 52], [650, 26]]} color={TPAL.accent} width={4.5} />
            <Linea p={R} pts={[[100, 14], [200, 16], [350, 26], [500, 52], [650, 88]]} color={TPAL.ok} width={4.5} />
            <T x={226} y={66} size={22} bold color={TPAL.accent}>
              dureza
            </T>
            <T x={226} y={226} size={22} bold color={TPAL.ok}>
              tenacidad
            </T>
          </>
        ) : (
          <>
            <Micro x={150} y={150} r={94} id={`${id}-glob`} fase="globular" />
            <T x={150} y={280} size={22} bold>
              cementita en bolas
            </T>
            <T x={284} y={112} size={22} bold color={TPAL.blueprint} anchor="start">
              700 °C
            </T>
            <T x={284} y={144} size={21} anchor="start">
              de 15 a 25 horas
            </T>
            <T x={284} y={190} size={21} bold color={TPAL.ok} anchor="start">
              lo más blando
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

const BASE = 150;
/** Perfil de temperatura de cada tratamiento, desde `x` y con 112 px de ancho. */
const profile = (x: number, k: number) =>
  [
    `M${x},${BASE} L${x + 24},58 H${x + 46} L${x + 112},${BASE}`,
    `M${x},${BASE} L${x + 24},46 H${x + 46} Q${x + 58},130 ${x + 96},${BASE}`,
    `M${x},${BASE} L${x + 24},54 H${x + 52} L${x + 58},${BASE}`,
    `M${x},${BASE} L${x + 24},116 H${x + 66} L${x + 82},${BASE}`,
  ][k];

const STOPS = [
  { id: "a", x: 14, title: "Tras la forja", name: "tras la forja" },
  { id: "b", x: 240, title: "Primero", name: "tras el torno, primero" },
  { id: "c", x: 356, title: "Después", name: "tras el torno, después" },
] as const;
function RouteScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { checked } = state;
  const ok = checkRoute(state).ok;
  const goods = { a: 1, b: 2, c: 3 };
  return (
    <Lienzo label={STOPS.map((s) => `${s.name}: ${CYCLES[state[s.id]]}`).join("; ")}>
      {() => (
        <>
          <Caption x={14} y={20} text="Temperatura del eje" />
          <g pointerEvents="none">
            <path d="M10,72 H470 M10,92 H470" stroke={TPAL.steelDark} strokeWidth={1.8} strokeDasharray="6 5" />
            <path d={`M10,${BASE} H470`} stroke={TPAL.ink} strokeWidth={2.2} />
            <rect x={140} y={119} width={88} height={27} rx={6} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={1.8} />
          </g>
          <Ts x={184} y={65} size={17} bold color={TPAL.muted}>
            A₃
          </Ts>
          <Ts x={184} y={108} size={17} bold color={TPAL.muted}>
            A₁
          </Ts>
          <T x={184} y={138} size={17} bold>
            torno
          </T>
          {STOPS.map((s) => {
            const good = state[s.id] === goods[s.id];
            const color = !checked ? TPAL.blueprint : good ? TPAL.ok : TPAL.warn;
            return (
              <g key={s.id}>
                <path d={profile(s.x, state[s.id])} fill="none" stroke={color} strokeWidth={4} strokeLinejoin="round" pointerEvents="none" />
                <Caption x={s.x + 2} y={182} text={s.title} />
                {CYCLES.map((c, j) => (
                  <Chip key={c} x={s.x} y={q(188 + j * 27)} w={110} h={24} text={c} label={`${s.name}: ${c}`} active={state[s.id] === j} onPress={() => change({ [s.id]: j })} />
                ))}
              </g>
            );
          })}
          {checked && <Badge x={184} y={284} text={ok ? "eje listo" : "eje rechazado"} tone={ok ? "ok" : "warn"} w={96} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "ablandar y afinar",
    title: "Enfriar sin prisa",
    say: "Los dos calientan hasta formar austenita. La diferencia está en dónde se enfría.",
    doubt: ["¿Qué es la acritud?", "Lo que gana en dureza y pierde en ductilidad un metal deformado en frío. El recocido la elimina."],
    steps: [
      <p key="a">En el <strong>recocido</strong>, la pieza se enfría despacio, dentro del horno. Queda blanda y dúctil, sin las tensiones de haberla deformado.</p>,
      <p key="b">En el <strong>normalizado</strong> se enfría al aire. El grano sale más fino y uniforme, y se corrige el que dejan la forja o la laminación.</p>,
    ],
    scene: (beat) => <GrainScene beat={beat} />,
  },
  {
    eyebrow: "temperaturas",
    title: "Depende del carbono",
    say: "Primero se busca la línea crítica del acero. Después se suma el margen.",
    doubt: ["¿Y para los otros tratamientos?", "El temple se hace unos 50 °C por encima de A₃. El recocido total, entre 15 y 40 °C por encima."],
    steps: [
      <p key="a">El <strong>normalizado</strong> se hace entre 55 y 85&nbsp;°C por encima de la línea A₃. Con más de un 0,89&nbsp;% de carbono, se cuenta desde la línea de la cementita.</p>,
      <div key="b">
        <p>Con un 0,4&nbsp;% de carbono, la línea <strong>A₃</strong> está a 826&nbsp;°C.</p>
        <Formula tex="T\ge 826+55=881\ ^\circ\text{C}" />
      </div>,
    ],
    scene: (beat) => <TempScene beat={beat} />,
  },
  {
    eyebrow: "revenido y globulización",
    title: "Por debajo de A₁",
    say: "Aquí no se forma austenita nueva: solo se recoloca lo que ya había.",
    doubt: ["¿Qué es el martempering?", "Un temple con una parada justo encima de Ms, para que el centro y la superficie se igualen antes de formar martensita. Así hay menos grietas."],
    steps: [
      <p key="a">El <strong>revenido</strong> va siempre después del temple. Quita fragilidad y tensiones a cambio de algo de dureza: cuanto más se calienta, más se pierde.</p>,
      <div key="b">
        <p>La <strong>globulización</strong> mantiene un acero de medio o alto carbono muchas horas a unos 700&nbsp;°C. La cementita se junta en bolas.</p>
        <Note tone="purple">Así se puede mecanizar con facilidad.</Note>
      </div>,
    ],
    scene: (beat) => <TemperScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "fabricar un eje",
  title: "Del bloque forjado al eje",
  say: "Piensa en cómo tiene que llegar el eje a cada operación.",
  pista: "El torno necesita un acero que se deje cortar. El último paso no puede dejar el eje frágil.",
  lead: <>Elige los tres tratamientos de un eje de acero. Al torno debe llegar con grano fino, y al final tiene que ser duro sin ser frágil.</>,
  hint: "La línea muestra la temperatura del eje. Hay un tratamiento antes del torno y dos después.",
  action: "Fabricar el eje",
  scene: (state, change) => <RouteScene state={state} change={change} />,
};

export default function L34Recocidos() {
  return <Leccion2 id="tec2b-34" title="Recocido, normalizado y revenido" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { a: 4, b: 4, c: 4 })} check={checkRoute} hojas={HOJAS} reto={RETO} />;
}

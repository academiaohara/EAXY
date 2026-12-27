"use client";

import { Formula } from "../primitives";
import { TPAL } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 02 Aleaciones. Diagramas de equilibrio · 2. Solidificación de metales y aleaciones. */

export const PLACES = ["izquierda", "centro", "derecha"] as const;
/** Mazarotas: nombre, minutos que tarda en solidificar, kg de metal que se recortan y ancho en el dibujo. */
export const FEEDERS = [
  { name: "estrecha", min: 5, kg: 1, w: 16 },
  { name: "media", min: 10, kg: 3, w: 34 },
  { name: "ancha", min: 25, kg: 8, w: 62 },
] as const;
/** Minutos que tarda en solidificar cada parte de la pieza. */
export const THIN = 2;
export const THICK = 8;
export const WASTE = 4;
export type Mould = { place: number; size: number; seed: number };
export const sound = (m: Mould) => m.place === 2 && FEEDERS[m.size].min > THICK;

export function checkMould(m: Mould) {
  const f = FEEDERS[m.size];
  if (m.place !== 2) return { ok: false, message: `La mazarota está sobre la parte delgada, que solidifica en ${THIN} min y cierra el paso. La parte gruesa sigue líquida, se contrae y queda una sopladura.` };
  if (f.min <= THICK) return { ok: false, message: `La mazarota ${f.name} solidifica en ${f.min} min, antes que la parte gruesa. Cuando hace falta metal ya no puede darlo.` };
  if (f.kg > WASTE) return { ok: false, message: `No hay huecos, pero se recortan ${f.kg} kg de metal y el máximo es ${WASTE} kg.` };
  if (!m.seed) return { ok: false, message: "La pieza no tiene huecos, pero salen pocos núcleos y el grano es grueso." };
  return { ok: true, message: "El hueco de la contracción queda en la mazarota, que se corta después. El afinador da muchos núcleos y un grano fino." };
}

type State = Mould & { checked: boolean };
const INITIAL: State = { place: 0, size: 0, seed: 0, checked: false };

function CurveScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Curva de enfriamiento de un metal puro" : "Curvas de enfriamiento de un metal puro y de una aleación"}>
      {() => (
        <>
          <path d="M52,40 V262 H452" fill="none" stroke={TPAL.ink} strokeWidth={2.4} pointerEvents="none" />
          <T x={58} y={30} size={18} bold>
            temperatura
          </T>
          <T x={452} y={288} size={18} bold anchor="end">
            tiempo
          </T>
          {beat === 0 ? (
            <g>
              <path d="M66,62 L122,158 Q130,170 138,152 L144,142 H290 L372,246" fill="none" stroke={TPAL.blueprint} strokeWidth={4} strokeLinejoin="round" pointerEvents="none" />
              <T x={220} y={128} size={19} bold color={TPAL.blueprint}>
                temperatura constante
              </T>
              <T x={130} y={200} size={19} bold color={TPAL.warn}>
                subfusión
              </T>
              <T x={112} y={82} size={18} anchor="start">
                líquido
              </T>
              <T x={352} y={206} size={18} anchor="start">
                sólido
              </T>
            </g>
          ) : (
            <g>
              <path d="M66,62 L112,142 H206 L268,246" fill="none" stroke={TPAL.blueprint} strokeWidth={4} strokeLinejoin="round" pointerEvents="none" />
              <path d="M262,62 L302,128 L394,180 L432,246" fill="none" stroke={TPAL.accent} strokeWidth={4} strokeLinejoin="round" pointerEvents="none" />
              <T x={158} y={128} size={20} bold color={TPAL.blueprint}>
                metal puro
              </T>
              <T x={352} y={130} size={20} bold color={TPAL.accent} anchor="start">
                aleación
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function HeatScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Calentar el aluminio hasta 660 °C" : "Calentar y después fundir el aluminio"}>
      {() => (
        <>
          <path d="M66,36 V236 H452" fill="none" stroke={TPAL.ink} strokeWidth={2.4} pointerEvents="none" />
          <path d="M66,222 L284,82" stroke={TPAL.copperMid} strokeWidth={4} pointerEvents="none" />
          <path d="M66,82 H284" stroke={TPAL.steelDark} strokeWidth={1.6} strokeDasharray="5 5" pointerEvents="none" />
          <T x={58} y={228} size={16} anchor="end">
            25 °C
          </T>
          <T x={60} y={87} size={16} anchor="end">
            660 °C
          </T>
          <T x={452} y={294} size={18} bold anchor="end">
            calor aportado
          </T>
          <T x={176} y={214} size={19} bold color={TPAL.copperDark} anchor="start">
            calentar
          </T>
          <path d="M284,82 V236" stroke={TPAL.steelDark} strokeWidth={1.6} strokeDasharray="5 5" pointerEvents="none" />
          <T x={175} y={260} size={17} color={TPAL.copperDark}>
            136 525 kcal
          </T>
          {beat >= 1 && (
            <g>
              <path d="M284,82 H432" stroke={TPAL.accent} strokeWidth={4} pointerEvents="none" />
              <path d="M432,82 V236" stroke={TPAL.steelDark} strokeWidth={1.6} strokeDasharray="5 5" pointerEvents="none" />
              <T x={358} y={66} size={19} bold color={TPAL.accent}>
                fundir
              </T>
              <T x={358} y={260} size={17} color={TPAL.accent}>
                92 700 kcal
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

/** Bordes de grano en un cuadro de 150 × 130: pocos y grandes, o muchos y pequeños. */
const COARSE = "M0,52 L46,60 L70,0 M46,60 L62,130 M46,60 L104,72 L150,44 M104,72 L112,130";
const FINE = "M0,30 L22,38 L34,0 M22,38 L30,66 L0,78 M30,66 L58,60 L64,30 L28,19 M64,30 L88,22 L84,0 M88,22 L112,34 L126,0 M112,34 L108,62 L82,70 L58,60 M108,62 L132,68 L150,52 M112,34 L150,24 M30,66 L38,98 L0,108 M38,98 L66,102 L82,70 M66,102 L70,130 M38,98 L34,130 M66,102 L100,104 L108,62 M100,104 L104,130 M100,104 L128,98 L132,68 M128,98 L150,106 M128,98 L132,130";
const Grano = ({ x, y, d }: { x: number; y: number; d: string }) => (
  <g transform={`translate(${x} ${y})`} pointerEvents="none">
    <rect width={150} height={130} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2.4} />
    <path d={d} fill="none" stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round" />
  </g>
);

function GrainScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Pocos núcleos dan grano grueso y muchos núcleos, grano fino" : "Rechupe en la superficie y sopladura en el interior"}>
      {() =>
        beat === 0 ? (
          <>
            <Grano x={54} y={60} d={COARSE} />
            <Grano x={276} y={60} d={FINE} />
            <T x={129} y={222} size={20} bold color={TPAL.warn}>
              pocos núcleos
            </T>
            <T x={129} y={250} size={18}>
              grano grueso
            </T>
            <T x={351} y={222} size={20} bold color={TPAL.ok}>
              muchos núcleos
            </T>
            <T x={351} y={250} size={18}>
              grano fino
            </T>
          </>
        ) : (
          <>
            <g pointerEvents="none" stroke={TPAL.steelStroke} strokeWidth={2.4}>
              {[48, 270].map((x) => (
                <path key={x} d={`M${x},76 h22 v104 h118 v-104 h22 v126 h-162 Z`} fill={TPAL.stoneMid} />
              ))}
              <path d="M70,84 H104 Q129,134 154,84 H188 V180 H70 Z" fill={TPAL.steelMid} />
              <path d="M292,84 H410 V180 H292 Z" fill={TPAL.steelMid} />
              <path d="M334,136 q8,-14 20,-8 q14,-6 18,6 q6,12 -10,14 q-10,8 -18,0 q-14,0 -10,-12 Z" fill="#ffffff" />
            </g>
            <T x={129} y={236} size={21} bold color={TPAL.warn}>
              rechupe
            </T>
            <T x={129} y={264} size={18}>
              en la superficie libre
            </T>
            <T x={351} y={236} size={21} bold color={TPAL.warn}>
              sopladura
            </T>
            <T x={351} y={264} size={18}>
              dentro de la pieza
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

const SPOT = [66, 110, 184] as const;
function MouldScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { place, size, seed, checked } = state;
  const f = FEEDERS[size];
  const ok = checkMould(state).ok;
  const good = sound(state);
  const x = SPOT[place];
  const roof = place === 2 ? 132 : 162;
  return (
    <Lienzo label={`Molde con una mazarota ${f.name} a la ${PLACES[place]}`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Molde en sección" />
          <g pointerEvents="none">
            <rect x={14} y={58} width={228} height={190} rx={4} fill={TPAL.stoneMid} stroke={TPAL.stoneStroke} strokeWidth={2} />
            <path d="M34,162 H146 V132 H222 V222 H146 V192 H34 Z" fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={2.2} strokeLinejoin="round" />
            <rect x={x - f.w / 2} y={58} width={f.w} height={roof - 58} fill={TPAL.copperLight} />
            <path d={`M${x - f.w / 2},58 V${roof} M${x + f.w / 2},58 V${roof}`} stroke={TPAL.copperDark} strokeWidth={2.2} />
            {checked &&
              (good ? (
                <path d={`M${x - f.w / 2 + 3},58 Q${x},${size === 2 ? 108 : 104} ${x + f.w / 2 - 3},58 Z`} fill="#ffffff" stroke={TPAL.ok} strokeWidth={2} />
              ) : (
                <path d="M168,176 q8,-14 18,-7 q14,-5 16,6 q5,12 -10,13 q-9,8 -16,0 q-12,0 -8,-12 Z" fill="#ffffff" stroke={TPAL.warn} strokeWidth={2} />
              ))}
          </g>
          <T x={x} y={48} size={16} bold color={TPAL.copperDark}>
            mazarota
          </T>
          <T x={86} y={212} size={16} bold>
            2 min
          </T>
          <T x={184} y={214} size={16} bold>
            8 min
          </T>
          <T x={14} y={276} size={16} color={TPAL.muted} anchor="start">
            Tiempo hasta quedar sólida
          </T>
          <T x={14} y={298} size={16} bold color={TPAL.copperDark} anchor="start">
            {`Mazarota ${f.name}: ${f.min} min; ${f.kg} kg`}
          </T>
          <Mandos
            filas={[
              ["Sitio de la mazarota", "sitio", PLACES, place, (v) => change({ place: v })],
              ["Mazarota", "mazarota", FEEDERS.map((v) => v.name), size, (v) => change({ size: v })],
              ["Afinador de grano", "afinador", ["sin afinador", "con afinador"], seed, (v) => change({ seed: v })],
            ]}
            title="Pieza"
            rows={[
              ["Sin huecos", checked ? (good ? "sana" : "sopladura") : "sin colar", mark(checked, good)],
              ["Recorte: hasta 4 kg", checked ? `${f.kg} kg` : "sin colar", mark(checked, f.kg <= WASTE)],
              ["Grano fino", checked ? (seed ? "fino" : "grueso") : "sin colar", mark(checked, seed === 1)],
            ]}
            badge={checked ? (ok ? "pieza aceptada" : "pieza rechazada") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "enfriar",
    title: "Un escalón o una rampa",
    say: "El metal sigue perdiendo calor durante el tramo horizontal. Sale del propio cambio de estado.",
    doubt: ["¿Qué es la subfusión?", "El líquido baja un poco por debajo de su punto de solidificación sin cristalizar. Es un estado inestable: en cuanto aparece un núcleo, la temperatura se recupera."],
    steps: [
      <p key="a">Un <strong>metal puro</strong> solidifica a temperatura constante. Mientras quede líquido, la curva es horizontal.</p>,
      <p key="b">Una <strong>aleación</strong>, en general, solidifica en un intervalo: la temperatura sigue bajando. La excepción es la <strong>eutéctica</strong>, que se porta como un metal puro.</p>,
    ],
    scene: (beat) => <CurveScene beat={beat} />,
  },
  {
    eyebrow: "energía",
    title: "Calentar y fundir",
    say: "Son dos gastos distintos: uno sube la temperatura y el otro cambia el estado.",
    doubt: ["¿Cuánto es en kWh?", "Un kWh son unas 860 kcal, así que 229 225 kcal son unos 266 kWh, sin contar las pérdidas del horno."],
    steps: [
      <div key="a">
        <p>Para fundir una tonelada de aluminio, primero hay que llevarla de 25 a 660&nbsp;°C.</p>
        <Formula tex="Q_1=m\,c\,\Delta t=1000\cdot 0{,}215\cdot 635" />
      </div>,
      <div key="b">
        <p>Después se aporta el <strong>calor latente</strong>, sin que suba la temperatura.</p>
        <Formula tex="Q_2=m\,C=1000\cdot 92{,}7" />
        <p>En total, 229&nbsp;225&nbsp;kcal.</p>
      </div>,
    ],
    scene: (beat) => <HeatScene beat={beat} />,
  },
  {
    eyebrow: "núcleos y contracción",
    title: "Granos y huecos",
    say: "Cada núcleo acaba siendo un grano. Por eso, a más núcleos, granos más pequeños.",
    doubt: ["¿Qué es una dendrita?", "El cristal que crece desde un núcleo con ramas, como un copo de nieve. Cuando las dendritas se tocan, queda formado el borde de grano."],
    steps: [
      <p key="a">El sólido empieza en <strong>núcleos</strong> que crecen hasta tocarse. Interesa un grano fino: se consigue enfriando deprisa o con <strong>afinadores</strong>.</p>,
      <p key="b">Al solidificar, el metal se contrae. Si no llega líquido para rellenar, queda un <strong>rechupe</strong> o una <strong>sopladura</strong>.</p>,
    ],
    scene: (beat) => <GrainScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "moldeo",
  title: "Una pieza sin huecos",
  say: "La mazarota es una reserva de metal líquido encima de la pieza. Solo sirve si sigue líquida cuando hace falta.",
  pista: "El último sitio en solidificar es el que se queda sin metal. Ese sitio debe ser la mazarota.",
  lead: <>Una <strong>mazarota</strong> es una reserva de metal que alimenta la pieza y luego se corta. Colócala para que la pieza salga sin huecos y con grano fino, recortando como mucho 4&nbsp;kg.</>,
  hint: "Elige el sitio, el tamaño y el afinador. Los tiempos son de ejemplo.",
  action: "Colar y enfriar",
  scene: (state, change) => <MouldScene state={state} change={change} />,
};

export default function L17Solidificacion() {
  return <Leccion2 id="tec2b-17" title="Solidificación de metales y aleaciones" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { place: 3, size: 3, seed: 2 })} check={checkMould} hojas={HOJAS} reto={RETO} />;
}

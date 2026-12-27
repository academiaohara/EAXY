"use client";

import { Note } from "../primitives";
import { TPAL } from "../tec1/dibujo-tec";
import { Lienzo, T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Persona } from "../tec4/sostenible";
import { leer } from "./automatica";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja } from "./proyecto";
import { Barras, Lista, Mandos } from "./sostenible";

/** Tecnología e Ingeniería I · 07 Tecnología sostenible · 9. Impacto social, ética y responsabilidad. */

export const SENSORS = ["vídeo", "silueta", "pulsador"] as const;
export const TRAINING = ["sin andador", "con andador", "de todos"] as const;
export const ALERTS = ["un registro", "enfermería"] as const;
/** Caídas detectadas de cada 100, sin andador y con él, según con quién se ha entrenado. */
const HITS = [
  [95, 60],
  [66, 94],
  [92, 91],
] as const;
export const MIN_HITS = 90;
export type Care = { sensor: number; training: number; alert: number };
export const hits = (c: Care): readonly [number, number] => (c.sensor === 2 ? [40, 40] : HITS[c.training]);

export function checkCare(c: Care) {
  const [a, b] = hits(c);
  if (c.sensor === 0) return { ok: false, message: "Detecta las caídas, pero graba a la gente en su propia habitación. Para saber si alguien se cae no hace falta verle la cara." };
  if (c.sensor === 2) return { ok: false, message: "Respeta la intimidad, pero hay que pulsarlo. Quien se cae y se desmaya no puede: solo se detectan 40 de cada 100." };
  if (Math.min(a, b) < MIN_HITS) return { ok: false, message: `Funciona bien con unos y mal con otros: ${a} y ${b} de cada 100. Con ${c.training ? "gente sin andador" : "andador"} casi no se ha entrenado.` };
  if (c.alert === 0) return { ok: false, message: "La caída queda apuntada y nadie acude hasta que alguien lee el registro. Falta una persona que responda." };
  return { ok: true, message: `Detecta ${a} y ${b} de cada 100, no guarda imágenes de nadie y siempre acude una persona.` };
}

type State = Care & { checked: boolean };
const INITIAL: State = { sensor: 0, training: 0, alert: 0, checked: false };

function GapScene({ beat }: { beat: number }) {
  const s = [
    ["acceso", "tener conexión y aparato"],
    ["uso", "saber manejarlo"],
    ["beneficio", "que mejore tu vida"],
  ];
  return (
    <Lienzo label={beat === 0 ? "Primer escalón de la brecha digital: el acceso" : "Los tres escalones de la brecha digital"}>
      {() =>
        s.slice(0, beat === 0 ? 1 : 3).map(([t, d], k) => (
          <g key={t}>
            <Caja x={24 + k * 46} y={206 - k * 78} w={132} h={56} text={t} size={21} tone={k === 2 ? "ok" : "blue"} />
            <T x={172 + k * 46} y={241 - k * 78} size={20} anchor="start">
              {d}
            </T>
          </g>
        ))
      }
    </Lienzo>
  );
}

function BiasScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El programa acierta el 90 % de media" : "Acierta el 98 % con un grupo y el 58 % con el otro"}>
      {() => (
        <>
          <T x={240} y={58} size={20} bold>
            aciertos de un programa
          </T>
          <Barras x={156} y={88} w={220} max={100} h={30} gap={58} size={19} rows={[["de media", 90, "90 %", TPAL.blueprint], ...(beat >= 1 ? ([["grupo grande", 98, "98 %", TPAL.ok], ["grupo pequeño", 58, "58 %", TPAL.warn]] as const) : [])]} />
          <T x={240} y={284} size={18} color={TPAL.muted}>
            {beat === 0 ? "suena bien" : "80 y 20 de cada 100 personas"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function JobsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Lo que se gana y lo que se pierde al automatizar un almacén" : "Medidas para una transición justa"}>
      {() => (
        <>
          <T x={34} y={52} size={22} bold color={TPAL.ok} anchor="start">
            se gana
          </T>
          <Lista x={34} y={86} items={["menos lesiones", "más pedidos"]} />
          <T x={262} y={52} size={22} bold color={TPAL.warn} anchor="start">
            se pierde
          </T>
          <Lista x={262} y={86} items={["veinte puestos", "experiencia"]} />
          {beat >= 1 && (
            <g>
              <Caja x={34} y={160} w={412} h={44} text="transición justa" size={22} tone="accent" />
              <Lista x={56} y={238} items={["formar en el nuevo trabajo", "recolocar antes de despedir"]} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function CareScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { sensor, training, alert, checked } = state;
  const [a, b] = hits(state);
  const ok = checkCare(state).ok;
  const skin = sensor === 1 ? TPAL.steelDark : TPAL.blueprint;
  return (
    <Lienzo label={`Detector de caídas con ${SENSORS[sensor]}, entrenado con gente ${TRAINING[training]}, que avisa a ${ALERTS[alert]}`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Habitación de una residencia" />
          <g pointerEvents="none">
            <path d="M14,30 H242 V166 H14 Z" fill={sensor === 1 ? "#1e293b" : TPAL.panel} stroke={TPAL.steelStroke} strokeWidth={2.4} />
            {sensor < 2 && <path d="M34,46 L96,164 H226 Z" fill={sensor ? "#38bdf8" : TPAL.accent} fillOpacity={0.14} />}
            {sensor < 2 ? (
              <g>
                <rect x={18} y={34} width={24} height={16} rx={3} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2} />
                <circle cx={36} cy={42} r={4} fill={sensor ? "#38bdf8" : TPAL.warn} />
              </g>
            ) : (
              <g>
                <rect x={24} y={84} width={24} height={34} rx={4} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2} />
                <circle cx={36} cy={101} r={7} fill={TPAL.warn} />
              </g>
            )}
            <Persona x={112} y={162} k={1.35} color={skin} />
            <Persona x={182} y={162} k={1.35} color={skin} />
            <path d="M200,162 V122 h20 V162 M200,138 h20" fill="none" stroke={sensor === 1 ? TPAL.steelMid : TPAL.ink} strokeWidth={3} />
            {sensor === 0 && [112, 182].map((x) => <path key={x} d={`M${x - 5},98 h2 M${x + 3},98 h2 M${x - 4},104 q4,3 8,0`} stroke="#ffffff" strokeWidth={2} strokeLinecap="round" fill="none" />)}
          </g>
          <T x={14} y={194} size={14.5} bold anchor="start">
            caídas detectadas de cada 100
          </T>
          <Barras x={92} y={208} w={104} max={100} h={20} gap={30} size={15} limit={MIN_HITS} rows={[["sin andador", checked ? a : 0, checked ? String(a) : "?", a >= MIN_HITS ? TPAL.ok : TPAL.warn], ["con andador", checked ? b : 0, checked ? String(b) : "?", b >= MIN_HITS ? TPAL.ok : TPAL.warn]]} />
          <Mandos
            filas={[
              ["Detecta con", "detector", SENSORS, sensor, (k) => change({ sensor: k })],
              ["Entrenado con caídas de gente", "entrenado", TRAINING, training, (k) => change({ training: k })],
              ["Avisa a", "avisa", ALERTS, alert, (k) => change({ alert: k })],
            ]}
            title="Comité de ética"
            rows={[
              ["90 de 100 en los dos", checked ? `${a} y ${b}` : "sin probar", mark(checked, Math.min(a, b) >= MIN_HITS)],
              ["respeta la intimidad", checked ? (sensor ? "sí" : "graba") : "sin probar", mark(checked, sensor !== 0)],
              ["alguien responde", checked ? (alert ? "sí" : "nadie") : "sin probar", mark(checked, alert === 1)],
            ]}
            badge={checked ? (ok ? "aprobado" : "no se instala") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "brecha digital",
    title: "Tener no es lo mismo que usar",
    say: "Regalar tabletas arregla el primer escalón y deja los otros dos.",
    steps: [
      <p key="a">La <strong>brecha digital</strong> separa a quienes pueden aprovechar la tecnología de quienes no. Empieza por tener conexión.</p>,
      <p key="b">Después hace falta saber usarla y que sirva para algo. Si un trámite solo existe en internet, alguien se queda fuera.</p>,
    ],
    scene: (beat) => <GapScene beat={beat} />,
  },
  {
    eyebrow: "sesgo",
    title: "Lo que esconde una media",
    say: "Haz la cuenta: 80 personas al 98 % y 20 al 58 % dan un 90 % de media.",
    doubt: ["¿De dónde sale el sesgo?", "Casi siempre de los datos. Si un grupo apenas aparece en los ejemplos, el programa no aprende a reconocerlo."],
    steps: [
      <p key="a">Un programa que acierta el 90&nbsp;% de las veces parece bueno.</p>,
      <div key="b">
        <p>Separado por grupos, falla mucho con uno. Eso es un <strong>sesgo</strong>.</p>
        <Note tone="red">Hay que medir los aciertos de cada grupo, no solo el total.</Note>
      </div>,
    ],
    scene: (beat) => <BiasScene beat={beat} />,
  },
  {
    eyebrow: "empleo",
    title: "Que no paguen siempre los mismos",
    say: "Poder hacer algo no obliga a hacerlo. Y si se hace, alguien responde de las consecuencias.",
    steps: [
      <p key="a">Automatizar un almacén quita trabajos duros y también puestos. Quien gana y quien pierde no suelen ser los mismos.</p>,
      <p key="b">Una <strong>transición justa</strong> usa parte de lo ganado para compensar a quienes pierden.</p>,
    ],
    scene: (beat) => <JobsScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "una residencia",
  title: "Cuidar sin vigilar",
  say: "El sistema tiene que servir a todos los residentes, no a la mayoría.",
  pista: "Busca el sensor que recoja solo lo necesario. Después mira si acierta igual con los dos grupos.",
  lead: <>Prepara un detector de caídas que funcione con todos, respete su intimidad y no deje a nadie esperando.</>,
  hint: "Elige el sensor, con qué caídas se entrena el programa y quién recibe el aviso.",
  action: "Pasar el comité de ética",
  scene: (state, change) => <CareScene state={state} change={change} />,
};

export default function L68Etica() {
  return <Leccion id="tec1b-68" title="Impacto social y ética" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { sensor: 3, training: 3, alert: 2 })} check={checkCare} hojas={HOJAS} reto={RETO} />;
}

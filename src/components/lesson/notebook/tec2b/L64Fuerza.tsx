"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Barras, Mandos } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { CampoZ, NORTE, Punta } from "./electricas";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 07 Magnetismo y electricidad. Motores eléctricos · 3. Fuerza sobre una carga y sobre un conductor. */

/** Radio de la órbita de un protón, en cm, con la velocidad en m/s y el campo en teslas. */
export const radius = (v: number, b: number) => ((1.67e-27 * v) / (1.6e-19 * b)) * 100;
export const FIELDS = [0.5, 1, 2, 4] as const;
export const WAYS = ["sale", "entra"] as const;
const SPEED = 8e6;
const TARGET = 8.4;
export type Magnet = { b: number; way: number };
/** Distancia de la entrada al punto de choque, en cm: un diámetro. */
export const hit = (s: Magnet) => Math.round(2 * radius(SPEED, FIELDS[s.b]) * 10) / 10;

export function checkMagnet(s: Magnet) {
  const [b, d] = [FIELDS[s.b], hit(s)];
  if (WAYS[s.way] === "sale") return { ok: false, message: "Con el campo saliendo del papel, el protón se curva hacia abajo. El detector está arriba." };
  if (d > TARGET + 0.5) return { ok: false, message: `Con ${n(b)} T la curva es demasiado abierta: su diámetro es de ${n(d)} cm y el detector está a ${n(TARGET)} cm.` };
  if (d < TARGET - 0.5) return { ok: false, message: `Con ${n(b)} T la curva es demasiado cerrada: el protón choca a ${n(d)} cm de la entrada.` };
  return { ok: true, message: `Con ${n(b)} T entrando en el papel, el radio es de ${n(radius(SPEED, b), 1)} cm. El protón da media vuelta y llega al detector, a la misma velocidad.` };
}

type State = Magnet & { checked: boolean };
const INITIAL: State = { b: 1, way: 0, checked: false };

function WireScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un hilo entre dos polos recibe una fuerza hacia arriba" : "Fuerza según el ángulo entre el hilo y el campo"}>
      {() =>
        beat === 0 ? (
          <>
            {[166, 196, 226].map((y) => (
              <ForceArrow key={y} x1={140} y1={y} x2={340} y2={y} color={TPAL.steelDark} width={2.6} />
            ))}
            <g pointerEvents="none">
              <rect x={56} y={130} width={78} height={130} rx={3} fill={NORTE} stroke={TPAL.ink} strokeWidth={2.4} />
              <rect x={346} y={130} width={78} height={130} rx={3} fill="#2563eb" stroke={TPAL.ink} strokeWidth={2.4} />
            </g>
            <T x={95} y={206} size={32} bold color="#ffffff">
              N
            </T>
            <T x={385} y={206} size={32} bold color="#ffffff">
              S
            </T>
            <ForceArrow x1={240} y1={174} x2={240} y2={64} color={TPAL.ok} width={7} />
            <Punta x={240} y={196} r={20} cur={1} />
            <T x={260} y={92} size={24} bold color={TPAL.ok} anchor="start">
              F
            </T>
            <T x={240} y={262} size={20} bold color={TPAL.copperDark}>
              hilo con corriente
            </T>
          </>
        ) : (
          <Barras
            x={176}
            y={70}
            w={200}
            max={1}
            h={40}
            gap={72}
            size={21}
            rows={[
              ["perpendicular", 1, "1 N", TPAL.ok],
              ["a 30°", 0.5, "0,5 N", TPAL.copperMid],
              ["paralelo", 0, "0 N", TPAL.muted],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function ChargeScene({ beat }: { beat: number }) {
  const [cx, cy, r] = [240, 156, 92];
  const points = beat ? [-90, 30, 150] : [-90];
  return (
    <Lienzo label={beat === 0 ? "La fuerza es perpendicular a la velocidad" : "La carga describe una circunferencia"}>
      {() => (
        <>
          <CampoZ x={50} y={30} w={380} h={252} gap={42} color={TPAL.steelMid} />
          {beat === 1 && <circle cx={cx} cy={cy} r={r} fill="none" stroke={TPAL.muted} strokeWidth={2.6} strokeDasharray="8 6" pointerEvents="none" />}
          {points.map((a) => {
            const t = (a * Math.PI) / 180;
            const [x, y] = beat ? [cx + r * Math.cos(t), cy + r * Math.sin(t)] : [190, 200];
            const [fx, fy] = beat ? [-Math.cos(t), -Math.sin(t)] : [0, -1];
            // Con el campo entrando, una carga positiva gira al revés que el reloj.
            const [vx, vy] = beat ? [Math.sin(t), -Math.cos(t)] : [1, 0];
            const [lf, lv] = beat ? [50, 62] : [110, 130];
            return (
              <g key={a}>
                <ForceArrow x1={x + fx * 16} y1={y + fy * 16} x2={x + fx * lf} y2={y + fy * lf} color={TPAL.ok} width={5} />
                <ForceArrow x1={x + vx * 16} y1={y + vy * 16} x2={x + vx * lv} y2={y + vy * lv} color={TPAL.blueprint} width={5} />
                <circle cx={q(x)} cy={q(y)} r={16} fill={NORTE} stroke={TPAL.ink} strokeWidth={2.2} pointerEvents="none" />
                <T x={x} y={y + 8} size={24} bold color="#ffffff">
                  +
                </T>
              </g>
            );
          })}
          {beat === 0 && (
            <>
              <T x={210} y={106} size={24} bold color={TPAL.ok} anchor="start">
                F
              </T>
              <T x={336} y={208} size={24} bold color={TPAL.blueprint} anchor="start">
                v
              </T>
            </>
          )}
        </>
      )}
    </Lienzo>
  );
}

function RadiusScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Media órbita de un protón en 1 y en 2 teslas" : "Un espectrómetro separa por masas"}>
      {() => {
        const base = 236;
        const from = 110;
        const list = beat ? ([[60, "ligera", TPAL.blueprint], [96, "pesada", TPAL.accent]] as const) : ([[52, "2 T", TPAL.accent], [104, "1 T", TPAL.blueprint]] as const);
        return (
          <>
            <CampoZ out x={70} y={64} w={360} h={164} gap={42} />
            <path d={`M60,${base} H440`} stroke={TPAL.steelStroke} strokeWidth={5} pointerEvents="none" />
            {list.map(([r, text, color]) => (
              <g key={text}>
                <path d={`M${from},${base} A${r},${r} 0 0 1 ${from + 2 * r},${base}`} fill="none" stroke={color} strokeWidth={4} pointerEvents="none" />
                <T x={from + 2 * r} y={base + 28} size={21} bold color={color}>
                  {text}
                </T>
              </g>
            ))}
            <ForceArrow x1={from} y1={292} x2={from} y2={242} color={TPAL.ink} width={4} />
            <T x={240} y={38} size={21} bold>
              {beat ? "a igual velocidad y carga" : "radios de 4,2 y 8,4 cm"}
            </T>
          </>
        );
      }}
    </Lienzo>
  );
}

function MagnetScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { b, way, checked } = state;
  const ok = checkMagnet(state).ok;
  const up = WAYS[way] === "entra";
  const d = hit(state);
  // 8,4 cm son 88 px.
  const r = (d / 2) * (88 / TARGET);
  const [x0, y0] = [40, 164];
  return (
    <Lienzo label={`Campo de ${n(FIELDS[b])} teslas que ${WAYS[way]} del papel`}>
      {(id) => (
        <>
          <clipPath id={`${id}-iman`}>
            <rect x={x0} y={42} width={190} height={244} />
          </clipPath>
          <rect x={x0} y={42} width={190} height={244} fill={TPAL.panel} stroke={TPAL.steelStroke} strokeWidth={2.4} pointerEvents="none" />
          <CampoZ x={x0 + 6} y={46} w={180} h={236} gap={38} out={!up} />
          <rect x={x0 - 5} y={62} width={10} height={28} fill={checked && ok ? TPAL.ok : TPAL.accent} stroke={TPAL.ink} strokeWidth={1.6} pointerEvents="none" />
          <T x={x0 - 8} y={36} size={18} bold color={checked && ok ? TPAL.ok : TPAL.accent} anchor="start">
            detector
          </T>
          <ForceArrow x1={x0 - 32} y1={y0} x2={x0 + 2} y2={y0} color={NORTE} width={4} />
          {checked && (
            <g clipPath={`url(#${id}-iman)`}>
              <path d={`M${x0},${y0} A${q(r)},${q(r)} 0 0 ${up ? 0 : 1} ${x0},${q(y0 + (up ? -2 : 2) * r)}`} fill="none" stroke={ok ? TPAL.ok : TPAL.warn} strokeWidth={4} pointerEvents="none" />
            </g>
          )}
          <T x={135} y={308} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "sin disparar" : ok ? "da en el detector" : "no llega al detector"}
          </T>
          <Mandos
            filas={[
              ["Campo; teslas", "campo", FIELDS.map((v) => n(v)), b, (i) => change({ b: i })],
              ["El campo, en el papel", "sentido", WAYS, way, (i) => change({ way: i })],
            ]}
            title="Protón a 8000 km/s"
            rows={[
              ["Se curva hacia", checked ? (up ? "arriba" : "abajo") : "sin probar", mark(checked, up)],
              ["Diámetro: 8,4 cm", checked ? `${n(d)} cm` : "sin probar", mark(checked, Math.abs(d - TARGET) <= 0.5)],
            ]}
            badge={checked ? (ok ? "impacto" : "fallo") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "fuerza sobre un hilo",
    title: "Un empujón de lado",
    say: "En las barras, el hilo mide medio metro, lleva 10 amperios y está en un campo de 0,2 teslas.",
    doubt: ["¿Cómo sé hacia dónde empuja?", "Gira un tornillo de rosca derecha desde la corriente hacia el campo. La fuerza va hacia donde avanza."],
    steps: [
      <p key="a">Un hilo con corriente dentro de un campo recibe una fuerza <strong>perpendicular</strong> al hilo y al campo.</p>,
      <div key="b">
        <p>Es máxima si el hilo cruza el campo y nula si va <strong>paralelo</strong> a él.</p>
        <Formula tex="F=I\,l\,B\,\operatorname{sen}\theta" />
      </div>,
    ],
    scene: (beat) => <WireScene beat={beat} />,
  },
  {
    eyebrow: "fuerza de Lorentz",
    title: "Una carga que gira",
    say: "Las aspas son el campo visto por detrás: entra en el papel.",
    doubt: ["¿Y si la carga es negativa?", "La fuerza cambia de sentido, y el electrón gira al revés que el protón."],
    steps: [
      <div key="a">
        <p>La fuerza del hilo es la suma de las que reciben sus <strong>cargas</strong>. Cada una:</p>
        <Formula tex="F=q\,v\,B\,\operatorname{sen}\theta" />
      </div>,
      <div key="b">
        <p>Como siempre empuja de lado, la carga da vueltas en <strong>círculo</strong>.</p>
        <Note tone="purple">Cambia la dirección, no la rapidez: la fuerza magnética no hace trabajo.</Note>
      </div>,
    ],
    scene: (beat) => <ChargeScene beat={beat} />,
  },
  {
    eyebrow: "radio de la órbita",
    title: "Más campo, curva más cerrada",
    say: "El dibujo es para un protón que entra a ocho mil kilómetros por segundo.",
    steps: [
      <div key="a">
        <p>La fuerza magnética es la que obliga a girar: <em>q&nbsp;v&nbsp;B</em> = <em>m&nbsp;v</em>²/<em>r</em>. De ahí sale el radio.</p>
        <Formula tex="r=\frac{m\,v}{q\,B}" />
      </div>,
      <p key="b">Las partículas <strong>más pesadas</strong> se curvan menos. Así separa los isótopos un <strong>espectrómetro de masas</strong>.</p>,
    ],
    scene: (beat) => <RadiusScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "haz de protones",
  title: "Diana con un imán",
  say: "Desde la entrada hasta el detector, el protón da media vuelta: es un diámetro.",
  pista: "Con 1 T, el radio es de 8,4 cm y el diámetro, de 16,7 cm. Con el doble de campo, la mitad.",
  lead: <>Ajusta el campo para que el protón, que entra por la izquierda, llegue al detector.</>,
  hint: "El detector está 8,4 cm por encima de la entrada. Las aspas entran en el papel y los puntos salen.",
  action: "Lanzar el protón",
  scene: (state, change) => <MagnetScene state={state} change={change} />,
};

export default function L64Fuerza() {
  return <Leccion2 id="tec2b-64" title="Fuerza sobre una carga y sobre un conductor" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { b: 4, way: 2 })} check={checkMagnet} hojas={HOJAS} reto={RETO} />;
}

"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos } from "../tec1b/sostenible";
import { Lienzo, T, Turn } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2, Ts } from "./piezas";
import { Columna, Cota } from "./principios";

/** Tecnología Industrial II · 05 Principios generales de las máquinas · 5. Energía de rotación y momento de inercia. */

export const SHAPE = ["disco", "aro"] as const;
/** Radio, en cm, y velocidad angular, en rad/s. */
export const RADIUS = [10, 20, 30] as const;
export const OMEGA = [100, 200, 300] as const;
const MASS = 10;
const NEED = 5000;
const MAX_RIM = 45;
export type Wheel = { shape: number; r: number; w: number };
export const inertia = (s: Wheel) => (s.shape ? 1 : 0.5) * MASS * (RADIUS[s.r] / 100) ** 2;
export const spin = (s: Wheel) => Math.round(0.5 * inertia(s) * OMEGA[s.w] ** 2);
export const rim = (s: Wheel) => Math.round((OMEGA[s.w] * RADIUS[s.r]) / 100);

export function checkWheel(s: Wheel) {
  if (rim(s) > MAX_RIM) return { ok: false, message: `El borde va a ${rim(s)} m/s y el volante se rompe a partir de ${MAX_RIM} m/s. Hay que bajar el radio o la velocidad.` };
  if (spin(s) < NEED) return { ok: false, message: `Guarda ${spin(s)} J y la prensa necesita ${NEED} J. ${s.shape === 0 ? "En un disco, mucha masa está cerca del eje y casi no aporta." : "La masa ya está en el borde: falta radio o velocidad."}` };
  return { ok: true, message: `Con los mismos 10 kg, el aro guarda ${spin(s)} J; el disco, solo la mitad. Toda su masa está lejos del eje, y el borde no pasa de ${rim(s)} m/s.` };
}

type State = Wheel & { checked: boolean };
const INITIAL: State = { shape: 0, r: 0, w: 0, checked: false };

function Rueda({ x, y, r, ring, broken = false }: { x: number; y: number; r: number; ring: boolean; broken?: boolean }) {
  const color = broken ? TPAL.warn : TPAL.steelStroke;
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={r} fill={TPAL.steelDark} stroke={color} strokeWidth={2.6} />
      {ring && (
        <>
          <circle cx={x} cy={y} r={q(r * 0.8)} fill="#ffffff" stroke={color} strokeWidth={2} />
          <path d={`M${q(x - r * 0.8)},${y} H${q(x + r * 0.8)} M${x},${q(y - r * 0.8)} V${q(y + r * 0.8)}`} stroke={color} strokeWidth={3} />
        </>
      )}
      <circle cx={x} cy={y} r={5} fill="#ffffff" stroke={color} strokeWidth={2} />
      {broken && [-40, 150].map((deg) => <path key={deg} transform={`translate(${x} ${y}) rotate(${deg})`} d={`M${q(r * (ring ? 0.78 : 0.4))},-2 L${q(r * (ring ? 0.86 : 0.6))},6 L${q(r * (ring ? 0.92 : 0.8))},-5 L${q(r * 1.02)},3`} fill="none" stroke={TPAL.warn} strokeWidth={4} strokeLinejoin="round" />)}
    </g>
  );
}

function InertiaScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "En un cuerpo que gira, lo que está más lejos del eje va más rápido" : "Con la misma masa y el mismo radio, el aro tiene el doble de momento de inercia que el disco"}>
      {() =>
        beat === 0 ? (
          <>
            <circle cx={190} cy={164} r={116} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2.6} pointerEvents="none" />
            <path d="M190,164 H296" stroke={TPAL.muted} strokeWidth={1.8} strokeDasharray="5 5" pointerEvents="none" />
            <circle cx={190} cy={164} r={5} fill={TPAL.ink} pointerEvents="none" />
            {[40, 100].map((d) => (
              <g key={d}>
                <ForceArrow x1={190 + d} y1={164} x2={190 + d} y2={q(164 - d * 1.1)} color={TPAL.blueprint} width={4} />
                <circle cx={190 + d} cy={164} r={9} fill={TPAL.copperMid} stroke={TPAL.copperDark} strokeWidth={2} pointerEvents="none" />
              </g>
            ))}
            <T x={216} y={196} size={20} bold color={TPAL.copperDark}>
              cerca
            </T>
            <T x={276} y={196} size={20} bold color={TPAL.copperDark}>
              lejos
            </T>
            <T x={320} y={76} size={21} bold color={TPAL.blueprint} anchor="start">
              más velocidad
            </T>
          </>
        ) : (
          [0, 1].map((k) => (
            <g key={k}>
              <Rueda x={124 + k * 232} y={136} r={82} ring={k === 1} />
              <T x={124 + k * 232} y={36} size={23} bold>
                {SHAPE[k]}
              </T>
              <Ts x={124 + k * 232} y={256} size={24} bold color={k ? TPAL.ok : TPAL.blueprint}>
                {k ? "I = m r²" : "I = ½ m r²"}
              </Ts>
              <T x={124 + k * 232} y={288} size={19} color={TPAL.muted}>
                {k ? "masa en el borde" : "masa repartida"}
              </T>
            </g>
          ))
        )
      }
    </Lienzo>
  );
}

/** Bajada de cuatro cuerpos: fracción de la aceleración de un bloque que desliza. */
export const RACE = [["bloque", 1], ["esfera", 5 / 7], ["cilindro", 2 / 3], ["aro", 0.5]] as const;
function RaceScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Bloque, esfera, cilindro y aro en la salida de la cuesta" : "Llega antes el bloque, después la esfera, el cilindro y el aro"}>
      {() => (
        <>
          <path d="M128,34 V282 M438,34 V282" stroke={TPAL.muted} strokeWidth={2} strokeDasharray="6 5" pointerEvents="none" />
          <T x={128} y={24} size={18} color={TPAL.muted}>
            salida
          </T>
          <T x={438} y={24} size={18} color={TPAL.muted}>
            meta
          </T>
          {RACE.map(([name, a], k) => {
            const y = 72 + k * 60;
            const x = q(146 + (beat ? 272 * a : 0));
            return (
              <g key={name}>
                <T x={108} y={y + 6} size={21} bold anchor="end">
                  {name}
                </T>
                <g pointerEvents="none">
                  <path d={`M128,${y + 19} H438`} stroke={TPAL.steelMid} strokeWidth={2} />
                  {k === 0 && <rect x={x - 17} y={y - 16} width={34} height={34} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={2} />}
                  {k > 0 && <circle cx={x} cy={y} r={17} fill={k === 3 ? "#ffffff" : k === 1 ? TPAL.copperLight : TPAL.steelDark} stroke={k === 1 ? TPAL.copperDark : TPAL.steelStroke} strokeWidth={k === 3 ? 6 : 2.2} />}
                </g>
              </g>
            );
          })}
        </>
      )}
    </Lienzo>
  );
}

function SpinScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Disco de 2 kg y 10 cm de radio a 100 rad/s" : "Con el doble de radio, la energía es cuatro veces mayor"}>
      {() =>
        beat === 0 ? (
          <>
            <Rueda x={170} y={160} r={80} ring={false} />
            <Turn cx={170} cy={160} r={104} from={-150} to={-20} color={TPAL.accent} width={3.4} />
            <T x={170} y={36} size={21} bold color={TPAL.accent}>
              100 rad/s
            </T>
            <Cota x1={170} y1={262} x2={250} y2={262} text="10 cm" tx={210} ty={290} />
            <T x={300} y={146} size={22} bold anchor="start">
              masa: 2 kg
            </T>
            <T x={300} y={184} size={23} bold color={TPAL.ok} anchor="start">
              guarda 50 J
            </T>
          </>
        ) : (
          <>
            <Rueda x={86} y={206} r={36} ring={false} />
            <Rueda x={222} y={170} r={72} ring={false} />
            <T x={86} y={276} size={19}>
              10 cm
            </T>
            <T x={222} y={276} size={19}>
              20 cm
            </T>
            <path d="M322,252 H466" stroke={TPAL.ink} strokeWidth={2.2} pointerEvents="none" />
            <Columna x={360} y={251} value={50} max={200} full={180} name="10 cm" text="50 J" color={TPAL.blueprint} />
            <Columna x={428} y={251} value={200} max={200} full={180} name="20 cm" text="200 J" color={TPAL.ok} />
          </>
        )
      }
    </Lienzo>
  );
}

function WheelScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { shape, r, w, checked } = state;
  const ok = checkWheel(state).ok;
  const broken = checked && rim(state) > MAX_RIM;
  return (
    <Lienzo label={`${SHAPE[shape]} de ${RADIUS[r]} cm de radio a ${OMEGA[w]} rad/s`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Volante de una prensa" />
          <path d="M106,268 L118,146 H130 L142,268 Z" fill={TPAL.stoneMid} stroke={TPAL.stoneStroke} strokeWidth={2} strokeLinejoin="round" pointerEvents="none" />
          <Rueda x={124} y={140} r={RADIUS[r] * 3} ring={shape === 1} broken={broken} />
          <T x={124} y={298} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "volante de 10 kg" : broken ? "el volante se rompe" : `guarda ${n(spin(state))} J`}
          </T>
          <Mandos
            filas={[
              ["Forma", "forma", SHAPE, shape, (i) => change({ shape: i })],
              ["Radio; cm", "radio", RADIUS.map(String), r, (i) => change({ r: i })],
              ["Giro; rad/s", "giro", OMEGA.map(String), w, (i) => change({ w: i })],
            ]}
            title="Volante"
            rows={[
              ["Energía: 5000 J o más", checked ? `${spin(state)} J` : "sin probar", mark(checked, spin(state) >= NEED)],
              ["Borde: hasta 45 m/s", checked ? `${rim(state)} m/s` : "sin probar", mark(checked, rim(state) <= MAX_RIM)],
            ]}
            badge={checked ? (ok ? "la prensa corta" : "volante rechazado") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "momento de inercia",
    title: "Importa dónde está la masa",
    say: "En un giro no basta con saber cuántos kilos hay: hay que saber a qué distancia.",
    doubt: ["¿Qué es el radio de giro?", "La distancia a la que habría que juntar toda la masa para tener el mismo momento de inercia. En un aro es su propio radio."],
    steps: [
      <div key="a">
        <p>En un cuerpo que gira, cada parte va más rápido cuanto más <strong>lejos del eje</strong> está.</p>
        <Formula tex="v=\omega\,r" />
      </div>,
      <div key="b">
        <p>El <strong>momento de inercia</strong> suma cada masa por su distancia al cuadrado.</p>
        <Formula tex="I=\sum m\,r^2" />
      </div>,
    ],
    scene: (beat) => <InertiaScene beat={beat} />,
  },
  {
    eyebrow: "rodar cuesta abajo",
    title: "Girar también gasta",
    say: "Tienen la misma masa y el mismo radio. Piensa quién llega antes de pasar al siguiente paso.",
    steps: [
      <p key="a">Cuatro cuerpos se sueltan a la vez en la misma cuesta. El bloque desliza sin rozar; los demás <strong>ruedan</strong>.</p>,
      <div key="b">
        <p>Los que ruedan reparten la energía entre <strong>avanzar y girar</strong>. El aro invierte la mitad en girar.</p>
        <Formula tex="E_c=\frac{1}{2}\,m\,v^2+\frac{1}{2}\,I\,\omega^2" />
      </div>,
    ],
    scene: (beat) => <RaceScene beat={beat} />,
  },
  {
    eyebrow: "energía de rotación",
    title: "Un disco que guarda energía",
    say: "La fórmula es la de siempre, con I en lugar de la masa y ω en lugar de la velocidad.",
    steps: [
      <div key="a">
        <p>Se calcula primero la <strong>inercia</strong> y después la energía.</p>
        <Formula tex="I=\frac{1}{2}\cdot 2\cdot 0{,}1^2=0{,}01\ \text{kg·m}^2" />
        <Formula tex="E_c=\frac{1}{2}\cdot 0{,}01\cdot 100^2=50\ \text{J}" />
      </div>,
      <div key="b">
        <p>Con la misma masa y el <strong>doble de radio</strong>, guarda cuatro veces más.</p>
        <Note tone="purple">También cuenta al cuadrado la velocidad de giro.</Note>
      </div>,
    ],
    scene: (beat) => <SpinScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "volante de inercia",
  title: "Energía para un golpe",
  say: "El volante se carga girando despacio y entrega la energía de golpe.",
  pista: "La velocidad del borde es el giro por el radio. Entre las que no se rompen, busca la que pone la masa más lejos.",
  lead: <>Diseña un volante de 10&nbsp;kg que guarde 5000&nbsp;J para el golpe de una prensa.</>,
  hint: "El radio va en metros en las fórmulas. Si el borde pasa de 45 m/s, el volante se rompe.",
  action: "Girar el volante",
  scene: (state, change) => <WheelScene state={state} change={change} />,
};

export default function L44Inercia() {
  return <Leccion2 id="tec2b-44" title="Energía de rotación y momento de inercia" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { shape: 2, r: 3, w: 3 })} check={checkWheel} hojas={HOJAS} reto={RETO} />;
}

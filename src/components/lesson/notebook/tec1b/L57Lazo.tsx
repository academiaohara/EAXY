"use client";

import { Formula } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { Grafica, clamp } from "../tec4/control";
import { Fila, mark } from "../tec4/fila";
import { Pliego, leer } from "./automatica";
import { Via } from "./informatica";
import { Leccion, type Hoja, type Reto } from "./leccion";

/** Tecnología e Ingeniería I · 06 Sistemas automáticos · 8. Lazo abierto y lazo cerrado. */

export const MODES = ["fijo", "con brújula"] as const;
/** Grados de timón por grado de desvío y segundos entre medidas. */
export const GAINS = [0.3, 1.5, 8] as const;
export const EVERY = [1, 10, 30] as const;
export const MAX_SIDE = 50;
export const MAX_RUDDER = 100;
export type Pilot = { mode: number; gain: number; every: number };

/** Cuatro minutos de navegación a 3 m/s. A los 30 s el viento empuja la proa 1 °/s. */
export function sail(p: Pilot) {
  const dt = 0.5;
  let angle = 0;
  let turn = 0;
  let rudder = 0;
  let work = 0;
  const path = [{ x: 0, y: 0 }];
  for (let k = 0; k < 480; k += 1) {
    if (k % (EVERY[p.every] / dt) === 0) {
      const next = p.mode ? clamp(-GAINS[p.gain] * angle, -30, 30) : 0;
      work += Math.abs(next - rudder);
      rudder = next;
    }
    const wind = k * dt >= 30 ? 1 : 0;
    turn += (dt * (-turn + 0.2 * rudder + wind)) / 4;
    angle += turn * dt;
    const last = path[path.length - 1];
    const a = (angle * Math.PI) / 180;
    path.push({ x: last.x + 3 * dt * Math.cos(a), y: last.y + 3 * dt * Math.sin(a) });
  }
  const end = path[path.length - 1];
  return { path, side: Math.abs(end.y), far: end.x, work };
}

export function checkPilot(p: Pilot) {
  const { side, far, work } = sail(p);
  if (p.mode === 0) return { ok: false, message: "Con el timón fijo, el viento va girando la proa y el velero da vueltas. Nadie mide el rumbo, así que nadie lo corrige." };
  if (work > MAX_RUDDER || far < 600) return { ok: false, message: `El velero va en zigzag. Corrige con fuerza ${n(GAINS[p.gain])} y espera ${EVERY[p.every]} s a mirar otra vez: cuando se da cuenta, ya se ha pasado.` };
  if (side > MAX_SIDE) return { ok: false, message: `Navega tranquilo, pero acaba a ${n(side, 0)} m de la boya. Con tan poca corrección, el viento gana siempre un poco.` };
  return { ok: true, message: `Llega a ${n(side, 0)} m de la boya. La brújula mide el desvío y el timón lo corrige antes de que crezca.` };
}

type State = Pilot & { checked: boolean };
const INITIAL: State = { mode: 0, gain: 0, every: 2, checked: false };

const curve = (f: (t: number) => number) => Array.from({ length: 161 }, (_, k) => f(k / 16));
const OPEN = curve((t) => (t < 4 ? 21 : 21 - 6 * (1 - Math.exp(-(t - 4) / 1.4))));
const CLOSED = curve((t) => (t < 4 ? 21 : 21 - 6.2 * (Math.exp(-(t - 4) / 1.5) - Math.exp(-(t - 4) / 0.7))));

function LoopsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "En lazo abierto la temperatura cae al abrir la ventana" : "En lazo cerrado la temperatura se recupera"}>
      {(id) => (
        <>
          <Grafica id={`${id}-casa`} x={70} y={46} w={380} h={190} min={12} max={24} target={21} series={[{ pts: OPEN, color: TPAL.warn, width: 3.4 }, ...(beat >= 1 ? [{ pts: CLOSED, color: TPAL.ok, width: 3.4 }] : [])]} />
          <T x={62} y={99} size={18} anchor="end" color={TPAL.accent}>
            21 °C
          </T>
          <path d="M222,46 V236" stroke={TPAL.muted} strokeWidth={1.8} strokeDasharray="4 5" />
          <T x={222} y={34} size={18} bold>
            se abre la ventana
          </T>
          <T x={350} y={212} size={19} bold color={TPAL.warn}>
            sin medir
          </T>
          {beat >= 1 && (
            <T x={390} y={78} size={19} bold color={TPAL.ok}>
              midiendo
            </T>
          )}
          <T x={450} y={262} size={17} anchor="end">
            tiempo
          </T>
        </>
      )}
    </Lienzo>
  );
}

const SOFT = curve((t) => 20 - 20 * 0.35 - 13 * Math.exp(-t / 1.6));
const HARD = curve((t) => 20 - 20 * Math.exp(-t / 9) * Math.cos(t * 3.4));

function GainScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Si se corrige poco, no llega a la consigna" : "Si se corrige demasiado, oscila alrededor de la consigna"}>
      {(id) => (
        <>
          <Grafica id={`${id}-fuerza`} x={84} y={36} w={366} h={204} min={0} max={40} target={20} series={[{ pts: SOFT, color: TPAL.blueprint, width: 3.2, dash: beat ? "7 6" : undefined }, ...(beat >= 1 ? [{ pts: HARD, color: TPAL.warn, width: 3.2 }] : [])]} />
          <T x={76} y={144} size={18} anchor="end" color={TPAL.accent}>
            consigna
          </T>
          <T x={267} y={276} size={21} bold color={beat === 0 ? TPAL.blueprint : TPAL.warn}>
            {beat === 0 ? "poca fuerza: no llega" : "demasiada fuerza: oscila"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function WhichScene({ beat }: { beat: number }) {
  const cols = [
    ["abierto", ["tostadora", "semáforo con horario", "riego por reloj"], TPAL.warn],
    ["cerrado", ["termostato", "control de crucero", "riego por humedad"], TPAL.ok],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Ejemplos de lazo abierto" : "Ejemplos de lazo abierto y de lazo cerrado"}>
      {() =>
        cols.slice(0, beat + 1).map(([t, items, c], k) => (
          <g key={t}>
            <T x={28 + k * 232} y={74} size={24} bold color={c} anchor="start">
              {t}
            </T>
            <path d={`M${28 + k * 232},86 h190`} stroke={c} strokeWidth={2.4} />
            {items.map((s, i) => (
              <T key={s} x={28 + k * 232} y={126 + i * 46} size={20} anchor="start">
                {s}
              </T>
            ))}
          </g>
        ))
      }
    </Lienzo>
  );
}

function SeaScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { mode, gain, every, checked } = state;
  const s = sail(state);
  const ok = checkPilot(state).ok;
  const k = 0.27;
  const X = (v: number) => 30 + v * k;
  const Y = (v: number) => 118 + v * k;
  const trail = s.path.filter((_, i) => i % 4 === 0);
  const end = checked ? s.path[s.path.length - 1] : s.path[0];
  const prev = checked ? s.path[s.path.length - 3] : { x: -1, y: 0 };
  const deg = (Math.atan2(end.y - prev.y, end.x - prev.x) * 180) / Math.PI;
  return (
    <Lienzo label={`Velero con timón ${MODES[mode]}, fuerza ${n(GAINS[gain])} y una medida cada ${EVERY[every]} segundos`}>
      {(id) => (
        <>
          <Caption x={14} y={20} text="El velero desde arriba" />
          <g pointerEvents="none">
            <clipPath id={`${id}-mar`}>
              <rect x={12} y={28} width={234} height={204} rx={8} />
            </clipPath>
            <rect x={12} y={28} width={234} height={204} rx={8} fill={TPAL.waterSoft} stroke={TPAL.water} strokeWidth={1.8} />
            <path d={`M${X(0)},${Y(0)} H${X(720)}`} stroke={TPAL.muted} strokeWidth={1.8} strokeDasharray="5 6" />
            <circle cx={X(720)} cy={Y(0)} r={MAX_SIDE * k} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.4} strokeDasharray="4 4" />
            <circle cx={X(720)} cy={Y(0)} r={5} fill="#f97316" stroke={TPAL.ink} strokeWidth={1.6} />
            <g clipPath={`url(#${id}-mar)`}>
              {checked && <path d={trail.map((p, i) => `${i ? "L" : "M"}${q(X(p.x))},${q(Y(p.y))}`).join(" ")} fill="none" stroke={ok ? TPAL.ok : TPAL.warn} strokeWidth={2.6} strokeLinejoin="round" />}
              <g transform={`translate(${q(X(end.x))} ${q(Y(end.y))}) rotate(${q(deg)})`}>
                <path d="M15,0 Q4,-9 -11,-6 V6 Q4,9 15,0 Z" fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.8} />
                <path d="M5,0 Q-4,7 -10,3" fill="none" stroke={TPAL.blueprint} strokeWidth={2} />
              </g>
            </g>
          </g>
          {[100, 128, 156].map((x) => (
            <Via key={x} points={[[x, 42], [x, 66]]} color={TPAL.blueprint} />
          ))}
          <T x={172} y={60} size={15} bold color={TPAL.blueprint} anchor="start">
            viento
          </T>
          <T x={X(720)} y={Y(0) - 20} size={14} bold>
            boya
          </T>
          <Fila y={20} title="Timón" options={MODES} active={mode} name="timón" onPick={(v) => change({ mode: v })} />
          <Fila y={66} title="Grados de timón por grado" options={GAINS.map((g) => n(g))} active={gain} name="fuerza" onPick={(v) => change({ gain: v })} />
          <Fila y={112} title="Mira la brújula cada" options={EVERY.map((v) => `${v} s`)} active={every} name="mirar" onPick={(v) => change({ every: v })} />
          <Caption x={256} y={166} text="Después de cuatro minutos" />
          <Pliego
            x={256}
            y={174}
            w={206}
            rows={[
              ["a menos de 50 m", !checked ? "sin probar" : s.far < 600 ? "no llega" : `${n(s.side, 0)} m`, mark(checked, s.far >= 600 && s.side <= MAX_SIDE)],
              ["timón tranquilo", !checked ? "sin probar" : mode === 0 ? "no se mueve" : s.work > MAX_RUDDER ? "zigzag" : "sí", mark(checked, mode === 1 && s.work <= MAX_RUDDER)],
            ]}
          />
          {checked && <Badge x={359} y={252} text={ok ? "rumbo mantenido" : "rumbo perdido"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "realimentación",
    title: "Con o sin mirar el resultado",
    say: "Las dos casas empiezan igual. La diferencia aparece cuando algo cambia.",
    steps: [
      <p key="a">En <strong>lazo abierto</strong> la calefacción da siempre lo mismo. Nadie mide, así que nadie se entera del frío.</p>,
      <p key="b">En <strong>lazo cerrado</strong> un sensor devuelve el resultado. Eso es la <strong>realimentación</strong>.</p>,
    ],
    scene: (beat) => <LoopsScene beat={beat} />,
  },
  {
    eyebrow: "ganancia",
    title: "Ni poco ni demasiado",
    say: "Piensa en la ducha: si giras mucho el grifo, pasas del frío al calor sin acertar.",
    steps: [
      <div key="a">
        <p>La corrección puede ser proporcional al error.</p>
        <Formula tex={String.raw`\text{orden} = K \cdot e`} />
        <p>Con una <strong>ganancia</strong> K pequeña se queda corta.</p>
      </div>,
      <p key="b">Si K es muy grande, o la medida llega tarde, se pasa de largo y <strong>oscila</strong>.</p>,
    ],
    scene: (beat) => <GainScene beat={beat} />,
  },
  {
    eyebrow: "elección",
    title: "Cuándo basta el abierto",
    say: "Para saber cuál es, busca un sensor que mida el resultado.",
    doubt: ["¿Y un semáforo con sensores?", "Si mide los coches que esperan y cambia los tiempos según eso, ya cierra el lazo."],
    steps: [
      <p key="a">El lazo abierto es sencillo y barato. Sirve si casi nada cambia o si un fallo pequeño no importa.</p>,
      <p key="b">El cerrado es más preciso y compensa lo imprevisto. A cambio, necesita un sensor y un buen ajuste.</p>,
    ],
    scene: (beat) => <WhichScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "un velero",
  title: "Mantener el rumbo con viento",
  say: "A los treinta segundos entra viento de costado y empuja la proa.",
  pista: "Primero hace falta alguien que mida. Después, que corrija lo suficiente y sin llegar tarde.",
  lead: <>Suelta el timón y deja que el piloto automático llegue a menos de 50&nbsp;m de la boya, sin zigzag.</>,
  hint: "Elige cómo trabaja el timón, cuánto corrige y cada cuánto mira la brújula. Hay más de una solución.",
  action: "Navegar cuatro minutos",
  scene: (state, change) => <SeaScene state={state} change={change} />,
};

export default function L57Lazo() {
  return <Leccion id="tec1b-57" title="Lazo abierto y lazo cerrado" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { mode: 2, gain: 3, every: 3 })} check={checkPilot} hojas={HOJAS} reto={RETO} />;
}

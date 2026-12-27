"use client";

import { Formula, Note } from "../primitives";
import { TPAL } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos, Tabla } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { wavePath } from "../tec4/electronica";
import { mark } from "../tec4/fila";
import { FASES, Hilos, Tres } from "./electricas";
import { Leccion2 } from "./piezas";
import { Cota } from "./principios";

/** Tecnología Industrial II · 07 Magnetismo y electricidad. Motores eléctricos · 14. Sistemas trifásicos y resolución de circuitos. */

export const KINDS = ["estrella", "triángulo"] as const;
export const OHMS = [23, 46, 92] as const;
const [VL, NEED, MAX, S3] = [400, 10, 16, Math.sqrt(3)];
export type Oven = { kind: number; ohm: number };
export function solve(s: Oven) {
  const r = OHMS[s.ohm];
  const star = KINDS[s.kind] === "estrella";
  const v = star ? VL / S3 : VL;
  const phase = v / r;
  const l = star ? phase : phase * S3;
  return { volts: Math.round(v), phase: Math.round(phase * 10) / 10, line: Math.round(l * 10) / 10, kw: Math.round((3 * v * v) / r / 100) / 10 };
}

export function checkOven(s: Oven) {
  const c = solve(s);
  const how = `En ${KINDS[s.kind]}, cada resistencia recibe ${c.volts} V`;
  if (c.line > MAX) return { ok: false, message: `${how} y toma ${n(c.phase)} A. Por la línea pasan ${n(c.line)} A y salta el automático de ${MAX}.` };
  if (c.kw < NEED) return { ok: false, message: `${how} y toma ${n(c.phase)} A. El horno da ${n(c.kw)} kW: tardaría demasiado en calentarse.` };
  return { ok: true, message: `${how} y toma ${n(c.phase)} A. Por la línea pasan √3 veces más, ${n(c.line)} A, y el horno da ${n(c.kw)} kW.` };
}

type State = Oven & { checked: boolean };
const INITIAL: State = { kind: 0, ohm: 0, checked: false };

function WavesScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Tres tensiones desfasadas 120 grados" : "Tres fases y neutro: 400 y 230 voltios"}>
      {() =>
        beat === 0 ? (
          <>
            <Hilos d="M70,56 V248 M70,152 H420" width={2.2} />
            {FASES.map((c, f) => (
              <path key={c} d={wavePath((u) => 82 * Math.sin(2 * Math.PI * (u * 1.35 - f / 3)), 70, 152, 340)} fill="none" stroke={c} strokeWidth={4.2} pointerEvents="none" />
            ))}
            {FASES.map((c, f) => (
              <T key={c} x={133 + f * 84} y={52} size={21} bold color={c}>
                {`L${f + 1}`}
              </T>
            ))}
            <T x={240} y={286} size={21} bold>
              cada una llega un tercio de periodo después
            </T>
          </>
        ) : (
          <>
            {[70, 126, 182, 238].map((y, i) => (
              <g key={y}>
                <path d={`M90,${y} H410`} stroke={i < 3 ? FASES[i] : TPAL.steelDark} strokeWidth={5} strokeLinecap="round" pointerEvents="none" />
                <T x={76} y={y + 7} size={21} bold color={i < 3 ? FASES[i] : TPAL.steelStroke} anchor="end">
                  {i < 3 ? `L${i + 1}` : "N"}
                </T>
              </g>
            ))}
            <Cota x1={180} y1={74} x2={180} y2={122} text="400 V" tx={194} ty={105} size={22} color={TPAL.accent} anchor="start" />
            <Cota x1={320} y1={186} x2={320} y2={234} text="230 V" tx={334} ty={217} size={22} color={TPAL.ok} anchor="start" />
            <T x={240} y={286} size={21} bold>
              400 = √3 × 230
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function LinksScene({ beat }: { beat: number }) {
  const kind = KINDS[beat];
  const [x, y] = [160, beat ? 188 : 168];
  return (
    <Lienzo label={beat === 0 ? "Conexión en estrella" : "Conexión en triángulo"}>
      {() => (
        <>
          <Tres kind={kind} x={x} y={y} r={104} part="resistencia" />
          <T x={x + 16} y={y - 108} size={20} bold color={FASES[0]} anchor="start">
            L1
          </T>
          <T x={x + 100} y={y + 76} size={20} bold color={FASES[1]} anchor="start">
            L2
          </T>
          <T x={x - 100} y={y + 76} size={20} bold color={FASES[2]} anchor="end">
            L3
          </T>
          <T x={300} y={112} size={22} bold color={TPAL.accent} anchor="start">
            tensión:
          </T>
          <T x={300} y={138} size={21} anchor="start">
            {beat ? "la de línea" : "la de línea / √3"}
          </T>
          <T x={300} y={190} size={22} bold color={TPAL.copperDark} anchor="start">
            corriente:
          </T>
          <T x={300} y={216} size={21} anchor="start">
            {beat ? "la de línea / √3" : "la de línea"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function PowerScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Potencia de una carga trifásica" : "Pasos para resolver un circuito de alterna"}>
      {() =>
        beat === 0 ? (
          <Tabla
            x={58}
            y={56}
            cols={["carga equilibrada", "valor"]}
            widths={[212, 152]}
            rowH={50}
            size={21}
            hot={2}
            rows={[
              ["tensión de línea", "400 V"],
              ["corriente de línea", "10 A"],
              ["potencia", "6928 W"],
            ]}
          />
        ) : (
          <>
            {["ohmios de bobinas y condensadores", "impedancia y ángulo", "corriente, con V = I · Z", "potencias P, Q y S"].map((s, i) => (
              <g key={s}>
                <circle cx={76} cy={66 + i * 60} r={18} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.4} pointerEvents="none" />
                <T x={76} y={73 + i * 60} size={20} bold color={TPAL.blueprint}>
                  {String(i + 1)}
                </T>
                <T x={110} y={73 + i * 60} size={22} anchor="start">
                  {s}
                </T>
              </g>
            ))}
          </>
        )
      }
    </Lienzo>
  );
}

function OvenScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { kind, ohm, checked } = state;
  const ok = checkOven(state).ok;
  const c = solve(state);
  const trip = checked && c.line > MAX;
  const y = kind ? 168 : 152;
  return (
    <Lienzo label={`Horno en ${KINDS[kind]} con resistencias de ${OHMS[ohm]} ohmios`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Horno de panadería; red de 400 V" />
          <Tres kind={KINDS[kind]} x={122} y={y} r={86} k={0.86} part="resistencia" color={checked ? (trip ? TPAL.warn : ok ? "#ea580c" : TPAL.copperMid) : TPAL.ink} />
          <T x={132} y={y - 92} size={17} bold color={FASES[0]} anchor="start">
            L1
          </T>
          <T x={206} y={y + 62} size={17} bold color={FASES[1]} anchor="start">
            L2
          </T>
          <T x={38} y={y + 62} size={17} bold color={FASES[2]} anchor="end">
            L3
          </T>
          <T x={122} y={y + (kind ? 14 : 48)} size={18} bold>
            {`${OHMS[ohm]} Ω`}
          </T>
          <T x={122} y={266} size={18} bold color={TPAL.accent}>
            {checked ? `${c.volts} V en cada una` : "¿V en cada una?"}
          </T>
          <T x={122} y={298} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "horno apagado" : trip ? "salta el automático" : ok ? "el horno se calienta" : "calienta poco"}
          </T>
          <Mandos
            filas={[
              ["Conexión", "conexión", KINDS, kind, (i) => change({ kind: i })],
              ["Cada resistencia; Ω", "resistencia", OHMS.map(String), ohm, (i) => change({ ohm: i })],
            ]}
            title="Horno"
            rows={[
              ["Potencia: 10 kW o más", checked ? `${n(c.kw)} kW` : "sin probar", mark(checked, c.kw >= NEED)],
              ["Línea: hasta 16 A", checked ? `${n(c.line)} A` : "sin probar", mark(checked, c.line <= MAX)],
            ]}
            badge={checked ? (ok ? "horno listo" : "horno rechazado") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "tres fases",
    title: "Tres ondas en una red",
    say: "Un tercio de periodo son 120 grados: a 50 hercios, 6,7 milisegundos.",
    doubt: ["¿Por qué se usan tres?", "Llevan la misma potencia con menos cable y crean un campo que gira, que es lo que mueve los motores trifásicos."],
    steps: [
      <p key="a">Un <strong>sistema trifásico</strong> son tres tensiones iguales, <strong>desfasadas 120°</strong>.</p>,
      <p key="b">Entre dos fases hay <strong>400&nbsp;V</strong>: es la tensión de línea. Entre una fase y el <strong>neutro</strong>, 230&nbsp;V, los de los enchufes de casa.</p>,
    ],
    scene: (beat) => <WavesScene beat={beat} />,
  },
  {
    eyebrow: "conexiones",
    title: "Estrella y triángulo",
    say: "Magnitud de fase es la de cada receptor. Magnitud de línea, la de los cables que llegan.",
    steps: [
      <div key="a">
        <p>En <strong>estrella</strong>, los tres comparten un punto. Cada uno recibe la tensión entre fase y neutro.</p>
        <Formula tex="V_f=\frac{400}{\sqrt{3}}\approx 231\ \text{V}" />
      </div>,
      <div key="b">
        <p>En <strong>triángulo</strong>, cada uno va de fase a fase. Recibe los 400&nbsp;V, y la corriente del cable se reparte entre dos.</p>
        <Formula tex="I_f=\frac{I_L}{\sqrt{3}}" />
      </div>,
    ],
    scene: (beat) => <LinksScene beat={beat} />,
  },
  {
    eyebrow: "resolver",
    title: "La potencia y el método",
    say: "Con magnitudes de línea, la fórmula de la potencia es la misma en estrella y en triángulo.",
    steps: [
      <div key="a">
        <p>Con las tres fases iguales, la carga está <strong>equilibrada</strong>. Aquí el factor de potencia es 1.</p>
        <Formula tex="P=\sqrt{3}\,V_L\,I_L\cos\varphi" />
      </div>,
      <div key="b">
        <p>Cualquier circuito de alterna se resuelve en este <strong>orden</strong>.</p>
        <Note tone="purple">Para comprobar: S² = P² + Q².</Note>
      </div>,
    ],
    scene: (beat) => <PowerScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "horno trifásico",
  title: "Diez kilovatios sin que salte",
  say: "Primero mira qué tensión recibe cada resistencia. Después, aplica la ley de Ohm.",
  pista: "En triángulo, cada resistencia da 400² / R vatios. Multiplica por tres.",
  lead: <>Elige la conexión y las resistencias para que el horno dé 10&nbsp;kW o más.</>,
  hint: "La red es de 400 V y el automático salta por encima de 16 A en la línea.",
  action: "Encender el horno",
  scene: (state, change) => <OvenScene state={state} change={change} />,
};

export default function L75Trifasica() {
  return <Leccion2 id="tec2b-75" title="Sistemas trifásicos y resolución de circuitos" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { kind: 2, ohm: 3 })} check={checkOven} hojas={HOJAS} reto={RETO} />;
}

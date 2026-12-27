"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { Pliego, leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Barras, Tabla } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, Press, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 07 Magnetismo y electricidad. Motores eléctricos · 12. Potencia activa, reactiva y aparente. */

export const MACHINES = [
  { key: "a", name: "estufa", p: 2000, q: 0 },
  { key: "b", name: "torno", p: 1600, q: 1200 },
  { key: "c", name: "compresor", p: 1200, q: 1600 },
  { key: "d", name: "sierra", p: 900, q: 1200 },
] as const;
const [MAX, NEED] = [3680, 3000];
export type Plugged = { a: number; b: number; c: number; d: number };
export function sum(s: Plugged) {
  const on = MACHINES.filter((m) => s[m.key]);
  const [p, r] = [on.reduce((t, m) => t + m.p, 0), on.reduce((t, m) => t + m.q, 0)];
  return { p, r, s: Math.round(Math.hypot(p, r)) };
}

export function checkPlug(s: Plugged) {
  const t = sum(s);
  if (!t.p) return { ok: false, message: "No hay nada enchufado. Hacen falta al menos 3000 W de trabajo." };
  if (t.s > MAX) return { ok: false, message: t.p <= MAX ? `Suman ${n(t.p)} W, que parecen caber. Pero con ${n(t.r)} var son ${n(t.s)} VA y la toma da ${n(MAX)}: salta.` : `Suman ${n(t.p)} W y ${n(t.r)} var: ${n(t.s)} VA. La toma da ${n(MAX)} VA y salta.` };
  if (t.p < NEED) return { ok: false, message: `La toma aguanta los ${n(t.s)} VA, pero solo ${n(t.p)} W hacen trabajo. Hacen falta ${n(NEED)} W.` };
  return { ok: true, message: `Suman ${n(t.p)} W y ${n(t.r)} var. La hipotenusa es de ${n(t.s)} VA, justo por debajo de ${n(MAX)}.` };
}

type State = Plugged & { checked: boolean };
const INITIAL: State = { a: 1, b: 1, c: 0, d: 0, checked: false };
const [CP, CQ, CS] = [TPAL.ok, TPAL.warn, TPAL.blueprint];

function TriangleScene({ beat }: { beat: number }) {
  const label = (a: string, b: string) => (beat ? b : a);
  return (
    <Lienzo label={beat === 0 ? "Triángulo de potencias" : "Triángulo de 1840, 1380 y 2300"}>
      {() => (
        <>
          <path d="M96,240 H328 V66 Z" fill={TPAL.blueprintSoft} pointerEvents="none" />
          <path d="M96,240 H328" stroke={CP} strokeWidth={5.4} strokeLinecap="round" pointerEvents="none" />
          <path d="M328,240 V66" stroke={CQ} strokeWidth={5.4} strokeLinecap="round" pointerEvents="none" />
          <path d="M96,240 L328,66" stroke={CS} strokeWidth={5.4} strokeLinecap="round" pointerEvents="none" />
          <path d="M146,240 A50,50 0 0 0 136,210" fill="none" stroke={TPAL.ink} strokeWidth={2.4} pointerEvents="none" />
          <T x={168} y={227} size={21} bold>
            {label("φ", "37°")}
          </T>
          <T x={212} y={272} size={22} bold color={CP}>
            {label("activa P; W", "1840 W")}
          </T>
          <T x={342} y={148} size={22} bold color={CQ} anchor="start">
            {label("reactiva Q", "1380 var")}
          </T>
          {beat === 0 && (
            <T x={342} y={174} size={22} bold color={CQ} anchor="start">
              var
            </T>
          )}
          <T x={196} y={136} size={22} bold color={CS} anchor="end">
            {label("aparente S; VA", "2300 VA")}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function RolesScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Para qué sirve cada potencia" : "La misma potencia activa pide más corriente si el factor es bajo"}>
      {() =>
        beat === 0 ? (
          <Tabla
            x={30}
            y={62}
            cols={["potencia", "qué hace", "se usa para"]}
            widths={[112, 158, 150]}
            rowH={50}
            size={21}
            rows={[
              ["activa", "trabajo y calor", "la factura"],
              ["reactiva", "va y viene", "la penalización"],
              ["aparente", "llena los cables", "elegir el cable"],
            ]}
          />
        ) : (
          <Barras
            x={132}
            y={70}
            w={230}
            max={16}
            h={42}
            gap={72}
            size={21}
            rows={[
              ["factor 1", 8, "8 A", TPAL.ok],
              ["factor 0,8", 10, "10 A", TPAL.copperMid],
              ["factor 0,5", 16, "16 A", TPAL.warn],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function SumScene({ beat }: { beat: number }) {
  // 1 W = 0,1 px.
  const [x0, y0, k] = [70, 232, 0.1];
  const [p1, p2, q2] = [2000 * k, 1200 * k, 900 * k];
  return (
    <Lienzo label={beat === 0 ? "Un horno y un motor sumados como flechas" : "La potencia aparente total es de 3324"}>
      {() => (
        <>
          {beat === 1 && <path d={`M${x0},${y0} H${x0 + p1 + p2} V${y0 - q2}`} fill="none" stroke={TPAL.muted} strokeWidth={2.4} strokeDasharray="7 5" pointerEvents="none" />}
          <ForceArrow x1={x0} y1={y0} x2={x0 + p1} y2={y0} color={TPAL.copperMid} width={6} />
          <ForceArrow x1={x0 + p1} y1={y0} x2={x0 + p1 + p2} y2={y0 - q2} color={TPAL.accent} width={6} />
          {beat === 0 ? (
            <>
              <T x={x0 + p1 / 2} y={y0 + 32} size={21} bold color={TPAL.copperDark}>
                horno: 2000 W
              </T>
              <T x={x0 + p1 + p2 + 8} y={y0 - q2 - 40} size={21} bold color={TPAL.accent} anchor="end">
                motor: 1200 W
              </T>
              <T x={x0 + p1 + p2 + 8} y={y0 - q2 - 14} size={21} bold color={TPAL.accent} anchor="end">
                y 900 var
              </T>
            </>
          ) : (
            <>
              <ForceArrow x1={x0} y1={y0} x2={x0 + p1 + p2} y2={y0 - q2} color={CS} width={6} />
              <T x={x0 + 150} y={y0 - 74} size={23} bold color={CS}>
                3324 VA
              </T>
              <T x={x0 + 160} y={y0 + 32} size={21} bold color={CP}>
                3200 W
              </T>
              <T x={x0 + p1 + p2 + 14} y={y0 - 38} size={21} bold color={CQ} anchor="start">
                900 var
              </T>
            </>
          )}
        </>
      )}
    </Lienzo>
  );
}

const FILL = [TPAL.copperMid, TPAL.blueprint, TPAL.accent, TPAL.water] as const;
function PlugScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { checked } = state;
  const ok = checkPlug(state).ok;
  const t = sum(state);
  const [x0, y0, k] = [26, 246, 0.05];
  const steps = MACHINES.map((m, i) => ({ m, i })).filter(({ m }) => state[m.key]);
  const start = (j: number) => steps.slice(0, j).reduce(([a, b], { m }) => [a + m.p, b + m.q], [0, 0]);
  return (
    <Lienzo label={`Enchufado: ${steps.map(({ m }) => m.name).join(", ") || "nada"}`}>
      {(id) => (
        <>
          <Caption x={14} y={20} text="Toma de 230 V y 16 A" />
          <clipPath id={`${id}-pot`}>
            <rect x={0} y={34} width={248} height={240} />
          </clipPath>
          <g clipPath={`url(#${id}-pot)`}>
            <path d={`M${x0},${y0} V${y0 - MAX * k} A${MAX * k},${MAX * k} 0 0 1 ${x0 + MAX * k},${y0} Z`} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2.4} strokeDasharray="8 6" pointerEvents="none" />
            <path d={`M${x0},${y0 - 200} V${y0} H${x0 + 216}`} fill="none" stroke={TPAL.ink} strokeWidth={2.2} pointerEvents="none" />
            {steps.map(({ m, i }, j) => {
              const [a, b] = start(j);
              return <ForceArrow key={m.key} x1={x0 + a * k} y1={y0 - b * k} x2={x0 + (a + m.p) * k} y2={y0 - (b + m.q) * k} color={FILL[i]} width={4.6} />;
            })}
            {checked && t.p > 0 && <path d={`M${x0},${y0} L${q(x0 + t.p * k)},${q(y0 - t.r * k)}`} stroke={ok ? TPAL.ok : TPAL.warn} strokeWidth={3} strokeDasharray="3 6" strokeLinecap="round" pointerEvents="none" />}
          </g>
          <T x={x0 + 6} y={52} size={16} bold color={TPAL.ok} anchor="start">
            límite: 3680 VA
          </T>
          <T x={232} y={y0 + 20} size={16} bold anchor="end">
            activa; W
          </T>
          <T x={124} y={300} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "toma apagada" : t.s > MAX ? "salta el automático" : ok ? "todo funciona" : "poco trabajo"}
          </T>
          <Caption x={256} y={20} text="Máquinas" />
          {MACHINES.map((m, i) => {
            const on = state[m.key] === 1;
            return (
              <Press key={m.key} label={`${m.name}: ${on ? "quitar" : "enchufar"}`} pressed={on} onPress={() => change({ [m.key]: on ? 0 : 1 })}>
                <rect x={256} y={28 + i * 36} width={206} height={30} rx={6} fill={on ? TPAL.accentSoft : "#ffffff"} stroke={on ? TPAL.accent : TPAL.panelBorder} strokeWidth={on ? 1.8 : 1.2} />
                <rect x={264} y={36 + i * 36} width={14} height={14} rx={3} fill={on ? FILL[i] : "#ffffff"} stroke={FILL[i]} strokeWidth={2.4} pointerEvents="none" />
                <T x={284} y={48 + i * 36} size={15} bold anchor="start">
                  {m.name}
                </T>
                <T x={456} y={48 + i * 36} size={12} anchor="end">
                  {`${m.p} W; ${m.q} var`}
                </T>
              </Press>
            );
          })}
          <Caption x={256} y={192} text="Toma" />
          <Pliego
            x={256}
            y={200}
            w={206}
            rows={[
              ["Activa: 3000 W o más", checked ? `${n(t.p)} W` : "sin probar", mark(checked, t.p >= NEED)],
              ["Aparente: hasta 3680", checked ? `${n(t.s)} VA` : "sin probar", mark(checked, t.s <= MAX)],
            ]}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "triángulo de potencias",
    title: "Tres potencias a la vez",
    say: "En una resistencia todo es potencia activa. En una bobina pura, todo es reactiva.",
    steps: [
      <div key="a">
        <p>La <strong>activa</strong> hace trabajo o calor. La <strong>reactiva</strong> va y viene entre la red y las bobinas. La <strong>aparente</strong> las junta.</p>
        <Formula tex="S^2=P^2+Q^2" />
      </div>,
      <div key="b">
        <p>Un motor de 230&nbsp;V y 10&nbsp;A tiene un <strong>factor de potencia</strong> de 0,8.</p>
        <Formula tex="S=V\,I;\quad P=S\cos\varphi;\quad Q=S\operatorname{sen}\varphi" />
      </div>,
    ],
    scene: (beat) => <TriangleScene beat={beat} />,
  },
  {
    eyebrow: "factor de potencia",
    title: "Corriente que no trabaja",
    say: "Las tres barras son aparatos de 1840 vatios conectados a 230 voltios.",
    doubt: ["¿Por qué un motor necesita reactiva?", "Para crear su campo magnético. La toma de la red y se la devuelve cien veces por segundo."],
    steps: [
      <p key="a">En casa se paga la <strong>activa</strong>, en kilovatios hora. A las industrias se les cobra además un <strong>exceso de reactiva</strong>.</p>,
      <div key="b">
        <p>Con un factor bajo hace falta <strong>más corriente</strong> para el mismo trabajo.</p>
        <Formula tex="I=\frac{P}{V\cos\varphi}" />
      </div>,
    ],
    scene: (beat) => <RolesScene beat={beat} />,
  },
  {
    eyebrow: "varios aparatos",
    title: "Sumar sin equivocarse",
    say: "Un horno es una resistencia: su flecha es horizontal. La del motor sube.",
    steps: [
      <p key="a">Cada aparato es una <strong>flecha</strong>: hacia la derecha, su activa; hacia arriba, su reactiva.</p>,
      <div key="b">
        <p>Se suman las activas por un lado y las reactivas por otro. La aparente sale al <strong>final</strong>.</p>
        <Formula tex="S=\sqrt{3200^2+900^2}\approx 3324\ \text{VA}" />
        <Note tone="purple">Sumar 2000 y 1500&nbsp;VA daría 3500: no vale.</Note>
      </div>,
    ],
    scene: (beat) => <SumScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "toma de un taller",
  title: "Lo que cabe en un enchufe",
  say: "La toma da 230 por 16, que son 3680 voltamperios. Cuentan la activa y la reactiva.",
  pista: "La punta de la última flecha tiene que quedar dentro del arco verde y lo más a la derecha posible.",
  lead: <>Enchufa las máquinas que den 3000&nbsp;W o más de activa sin que salte la toma.</>,
  hint: "Pulsa una máquina para enchufarla o quitarla. El arco marca los 3680 VA.",
  action: "Encender la toma",
  scene: (state, change) => <PlugScene state={state} change={change} />,
};

export default function L73Potencias() {
  return <Leccion2 id="tec2b-73" title="Potencia activa, reactiva y aparente" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { a: 2, b: 2, c: 2, d: 2 })} check={checkPlug} hojas={HOJAS} reto={RETO} />;
}

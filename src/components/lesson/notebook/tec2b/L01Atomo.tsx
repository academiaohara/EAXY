"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Pliego, leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Tabla } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Contador, Leccion2, Nucleo, Ts } from "./piezas";

/** Tecnología Industrial II · 01 Estructura de los materiales y ensayos · 1. El átomo. */

export const MAX = 10;
export type Atom = { p: number; n: number; e: number };
const NAMES = ["", "hidrógeno", "helio", "litio", "berilio", "boro", "carbono", "nitrógeno", "oxígeno", "flúor", "neón"];

/** Hay que construir un isóbaro del C-14 (A = 14) que sea isótono del C-13 (N = 7) y neutro. */
export function checkAtom({ p, n, e }: Atom) {
  if (p === 6) return { ok: false, message: "Con 6 protones sigue siendo carbono. Un isóbaro es otro elemento: tiene que cambiar el número de protones." };
  if (p + n !== 14) return { ok: false, message: `El número másico es ${p + n} y el del carbono-14 es 14. No son isóbaros.` };
  if (n !== 7) return { ok: false, message: `El carbono-13 tiene 13 − 6 = 7 neutrones y tu átomo tiene ${n}. No son isótonos.` };
  if (e !== p) return { ok: false, message: `Hay ${p} protones y ${e} electrones. No es un átomo neutro, es un ion.` };
  return { ok: true, message: "Es el nitrógeno-14: 7 protones, 7 neutrones y 7 electrones. Pesa casi lo mismo que el carbono-14 y es otro elemento." };
}

type State = Atom & { checked: boolean };
const INITIAL: State = { p: 6, n: 8, e: 6, checked: false };

/** Nube de puntos: más densa cerca del centro, sin trayectorias. */
function Nube({ x, y, r, count }: { x: number; y: number; r: number; count: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={r} fill={TPAL.blueprintSoft} fillOpacity={0.7} />
      {Array.from({ length: count }, (_, k) => {
        const a = k * 2.399;
        const d = r * (0.3 + 0.66 * Math.pow((k + 0.5) / count, 0.75));
        return <circle key={k} cx={q(x + d * Math.cos(a))} cy={q(y + d * Math.sin(a))} r={1.8} fill={TPAL.blueprint} fillOpacity={0.55} />;
      })}
    </g>
  );
}

function PartsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Núcleo con protones y neutrones" : "Núcleo rodeado de la nube de electrones"}>
      {() => (
        <>
          {beat >= 1 && <Nube x={170} y={160} r={136} count={170} />}
          <Nucleo x={170} y={160} p={6} n={6} r={beat ? 7 : 17} />
          <circle cx={340} cy={96} r={10} fill={TPAL.copperMid} stroke={TPAL.copperDark} strokeWidth={1.6} />
          <T x={360} y={103} size={20} bold color={TPAL.copperDark} anchor="start">
            protón (+)
          </T>
          <circle cx={340} cy={140} r={10} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.6} />
          <T x={360} y={147} size={20} bold color={TPAL.steelStroke} anchor="start">
            neutrón
          </T>
          {beat >= 1 && (
            <g>
              <circle cx={340} cy={184} r={5} fill={TPAL.blueprint} />
              <T x={360} y={191} size={20} bold color={TPAL.blueprint} anchor="start">
                electrón (−)
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function KinScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Protones, neutrones y número másico de cuatro átomos" : "Isótopos, isótonos e isóbaros"}>
      {() => (
        <>
          <Tabla
            x={70}
            y={14}
            cols={["", "Z", "N", "A"]}
            widths={[100, 80, 80, 80]}
            rowH={34}
            size={19}
            rows={[
              ["C-12", "6", "6", "12"],
              ["C-14", "6", "8", "14"],
              ["N-14", "7", "7", "14"],
              ["O-16", "8", "8", "16"],
            ]}
          />
          {beat >= 1 &&
            [
              ["isótopos", "mismo Z", "C-12 y C-14", TPAL.ok],
              ["isótonos", "mismo N", "C-14 y O-16", TPAL.blueprint],
              ["isóbaros", "mismo A", "C-14 y N-14", TPAL.warn],
            ].map(([a, b, c, color], k) => (
              <g key={a}>
                <T x={70} y={222 + k * 36} size={20} bold color={color} anchor="start">
                  {a}
                </T>
                <T x={196} y={222 + k * 36} size={19} anchor="start">
                  {b}
                </T>
                <T x={410} y={222 + k * 36} size={19} bold anchor="end">
                  {c}
                </T>
              </g>
            ))}
        </>
      )}
    </Lienzo>
  );
}

function ScaleScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El átomo es diez mil veces mayor que el núcleo" : "Un átomo de 100 metros tendría un núcleo de un centímetro"}>
      {() => (
        <>
          <Nube x={170} y={160} r={138} count={150} />
          <circle cx={170} cy={160} r={2.4} fill={TPAL.warn} />
          <path d="M174,158 L322,110" stroke={TPAL.warn} strokeWidth={1.8} pointerEvents="none" />
          <T x={328} y={106} size={20} bold color={TPAL.warn} anchor="start">
            núcleo
          </T>
          <Ts x={328} y={134} size={20} color={TPAL.warn} anchor="start">
            {beat ? "1 cm" : "10⁻¹⁴ m"}
          </Ts>
          <T x={328} y={206} size={20} bold color={TPAL.blueprint} anchor="start">
            átomo
          </T>
          <Ts x={328} y={234} size={20} color={TPAL.blueprint} anchor="start">
            {beat ? "100 m" : "10⁻¹⁰ m"}
          </Ts>
        </>
      )}
    </Lienzo>
  );
}

function BuildScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { p, n, e, checked } = state;
  const ok = checkAtom(state).ok;
  return (
    <Lienzo label={`Átomo con ${p} protones, ${n} neutrones y ${e} electrones`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Tu átomo" />
          <Nube x={124} y={148} r={106} count={90} />
          <Nucleo x={124} y={148} p={p} n={n} r={8} />
          {Array.from({ length: e }, (_, k) => {
            const a = (k * 2 * Math.PI) / Math.max(e, 1) + 0.4;
            const d = k % 2 ? 90 : 70;
            return <circle key={k} cx={q(124 + d * Math.cos(a))} cy={q(148 + d * Math.sin(a))} r={6} fill={TPAL.blueprint} stroke={TPAL.blueprintDark} strokeWidth={1.4} pointerEvents="none" />;
          })}
          <T x={124} y={286} size={19} bold>
            {p === 0 ? "sin protones" : `${NAMES[p]}-${p + n}`}
          </T>
          <Contador x={256} y={20} title="Protones" name="protones" value={p} max={MAX} onChange={(v) => change({ p: v })} />
          <Contador x={256} y={70} title="Neutrones" name="neutrones" value={n} max={MAX} onChange={(v) => change({ n: v })} />
          <Contador x={256} y={120} title="Electrones" name="electrones" value={e} max={MAX} onChange={(v) => change({ e: v })} />
          <Caption x={256} y={176} text="Comparación" />
          <Pliego
            x={256}
            y={184}
            w={206}
            rows={[
              ["isóbaro del C-14", checked ? `A = ${p + n}` : "sin probar", mark(checked, p + n === 14 && p !== 6)],
              ["isótono del C-13", checked ? `N = ${n}` : "sin probar", mark(checked, n === 7)],
              ["neutro", checked ? (e === p ? "sí" : "es un ion") : "sin probar", mark(checked, e === p)],
            ]}
          />
          {checked && <Badge x={359} y={280} text={ok ? "es el nitrógeno-14" : "todavía no"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "el átomo",
    title: "Núcleo y corteza",
    say: "Olvida los planetas girando alrededor del Sol. Un electrón no tiene trayectoria.",
    doubt: ["¿Cómo se ve que hay niveles?", "Al saltar de un nivel a otro, un electrón absorbe o emite una energía fija. Por eso cada elemento da unas líneas de color propias en su espectro."],
    steps: [
      <p key="a">El <strong>núcleo</strong> tiene protones y neutrones. Reúne la carga positiva y casi toda la masa.</p>,
      <p key="b">Los electrones forman la <strong>corteza</strong>. No siguen órbitas: ocupan una zona donde es probable encontrarlos. Si hay tantos como protones, el átomo es neutro.</p>,
    ],
    scene: (beat) => <PartsScene beat={beat} />,
  },
  {
    eyebrow: "isótopos",
    title: "Tres parentescos",
    say: "Fíjate en la letra: isótoPos, mismos Protones; isótoNos, mismos Neutrones; isóbAros, misma A.",
    steps: [
      <div key="a">
        <p>El <strong>número atómico</strong> <em>Z</em> cuenta los protones. El <strong>número másico</strong> <em>A</em> suma además los neutrones.</p>
        <Formula tex={String.raw`A = Z + N`} />
      </div>,
      <div key="b">
        <p>Dos átomos se comparan según el número que comparten.</p>
        <Note tone="purple">Solo los isótopos son el mismo elemento.</Note>
      </div>,
    ],
    scene: (beat) => <KinScene beat={beat} />,
  },
  {
    eyebrow: "escala",
    title: "Casi todo es hueco",
    say: "En el dibujo el núcleo está muy exagerado. A escala no se vería.",
    doubt: ["¿Y la densidad del núcleo?", "Es casi igual en todos los átomos. Por eso el volumen del núcleo crece en proporción al número másico."],
    steps: [
      <div key="a">
        <p>El átomo es unas diez mil veces mayor que su núcleo.</p>
        <Formula tex={String.raw`\frac{10^{-10}}{10^{-14}} = 10\,000`} />
      </div>,
      <div key="b">
        <p>Si ampliaras un átomo hasta 100&nbsp;m, su núcleo mediría un centímetro.</p>
        <Formula tex={String.raw`\frac{100\ \text{m}}{10\,000} = 0{,}01\ \text{m}`} />
      </div>,
    ],
    scene: (beat) => <ScaleScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "parientes del carbono",
  title: "Un átomo con dos parientes",
  say: "Empiezas con un átomo de carbono-14. El nombre carbono-13 quiere decir A = 13, y el carbono tiene Z = 6.",
  pista: "Saca primero los neutrones del carbono-13. Con ese número y A = 14 ya sabes los protones.",
  lead: <>Construye un átomo neutro que sea isóbaro del carbono-14 y, a la vez, isótono del carbono-13.</>,
  hint: "Pon y quita partículas con los botones. El carbono tiene 6 protones.",
  action: "Comparar",
  scene: (state, change) => <BuildScene state={state} change={change} />,
};

export default function L01Atomo() {
  return <Leccion2 id="tec2b-01" title="El átomo: núcleo, corteza e isótopos" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { p: MAX + 1, n: MAX + 1, e: MAX + 1 })} check={checkAtom} hojas={HOJAS} reto={RETO} />;
}

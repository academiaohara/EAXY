"use client";

import { Note } from "../primitives";
import { ForceArrow, TPAL } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Lienzo, T } from "../tec3/hoja";
import { SpecRow } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { EjesPlano, Linea, Zona, en, leeX, trazo, type Plano, type Punto } from "./aleaciones";
import { Leccion2, Ts } from "./piezas";

/** Tecnología Industrial II · 04 Tratamientos térmicos y superficiales. Corrosión · 2. Curvas TTT y templabilidad. */

/** Curvas aproximadas de un acero eutectoide: [log₁₀ de los segundos, °C]. */
export const START: readonly Punto[] = [[3, 710], [1.6, 670], [0.6, 620], [0, 550], [0.4, 480], [1, 400], [1.9, 320], [2.5, 260], [2.9, 220]];
export const END: readonly Punto[] = [[4.2, 710], [2.6, 670], [1.5, 620], [0.9, 550], [1.5, 480], [2.1, 400], [2.8, 320], [3.5, 260], [4, 220]];
const MS = 220;
const HOT = 760;
/** Segundos (en logaritmo) en que una curva alcanza `t` por debajo de la nariz. */
const below = (pts: readonly Punto[], t: number) => leeX(pts.slice(3).reverse(), t);

export const REACH = [0.5, 5, 50] as const;
export const BATH = [600, 320, 150] as const;
export const HOLD = [10, 100, 1000, 10000] as const;
const HOUR = 3600;
export type Path = { reach: number; bath: number; hold: number };
/** Enfriamiento a ritmo constante hasta el baño, espera y salida al aire, en el diagrama. */
export function path(s: Path): Punto[] {
  const [r, b, h] = [REACH[s.reach], BATH[s.bath], HOLD[s.hold]];
  const fall = Array.from({ length: 24 }, (_, k): Punto => {
    const t = 0.1 * (r / 0.1) ** (k / 23);
    return [Math.log10(t), HOT - ((HOT - b) * (t - 0.1)) / (r - 0.1)];
  });
  const end = Math.log10(Math.max(h, r * 1.2));
  return [...fall, [end, b], [end + 0.12, 20]];
}
/** Rama de arriba de la curva de comienzo, de la nariz a los 710 °C. */
const TOP = START.slice(0, 4).reverse();
/** ¿Entra la bajada en la curva de comienzo antes de llegar al baño? */
export const hitsNose = (s: Path) => path(s).slice(0, 24).some(([x, t]) => t < 710 && x > (t >= 550 ? leeX(TOP, t) : t > 480 ? below(START, t) : 99));

export function checkSpring(s: Path) {
  if (s.reach > 0 && hitsNose(s)) return { ok: false, message: `Tardar ${REACH[s.reach]} s es demasiado: la línea entra en la nariz de la curva y se forma perlita antes de llegar al baño.` };
  if (s.bath === 0) return { ok: false, message: "A 600 °C, la espera cruza la zona de la perlita. El muelle queda blando." };
  if (s.bath === 2) return { ok: false, message: "A 150 °C ya se ha cruzado la línea Ms: aparece martensita, dura pero frágil." };
  const wait = HOLD[s.hold];
  if (Math.log10(wait) < below(START, 320)) return { ok: false, message: "En 10 s la bainita no ha empezado. Al sacar el muelle, la austenita pasa a martensita." };
  if (Math.log10(wait) < below(END, 320)) return { ok: false, message: "En 100 s solo se ha transformado una parte. El resto acaba en martensita al enfriar." };
  if (wait > HOUR) return { ok: false, message: "La bainita está completa desde hace mucho: 10 000 s son casi 3 horas de horno, y el límite es una." };
  return { ok: true, message: "Se esquiva la nariz, se espera por encima de Ms y se cruzan las dos curvas a 320 °C. Todo es bainita: dura y más tenaz que la martensita." };
}

type State = Path & { checked: boolean };
const INITIAL: State = { reach: 1, bath: 0, hold: 0, checked: false };

const TICKS = [["0,1", -1], ["1", 0], ["10", 1], ["100", 2], ["1000", 3], ["10⁴", 4]] as const;
/** Diagrama TTT con el tiempo en escala logarítmica. */
function Ttt({ p, size, names }: { p: Plano; size: number; names: boolean }) {
  const ms = en(p, p.x0, MS)[1];
  return (
    <g pointerEvents="none">
      <Zona p={p} pts={[...START, ...[...END].reverse()]} fill={TPAL.copperLight} />
      <Linea p={p} pts={START} color={TPAL.copperMid} />
      <Linea p={p} pts={END} color={TPAL.copperDark} />
      <path d={`M${p.x},${ms} H${p.x + p.w}`} stroke={TPAL.accent} strokeWidth={2.4} strokeDasharray="7 5" />
      <path d={`M${p.x},${p.y - p.h} V${p.y} H${p.x + p.w}`} fill="none" stroke={TPAL.ink} strokeWidth={2.2} />
      {[200, 400, 600].map((v) => (
        <T key={v} x={p.x - 6} y={en(p, 0, v)[1] + size * 0.33} size={size} anchor="end" color={TPAL.muted}>
          {String(v)}
        </T>
      ))}
      {TICKS.map(([name, v]) => (
        <Ts key={name} x={en(p, v, 0)[0]} y={p.y + size + 4} size={size} color={TPAL.muted}>
          {name}
        </Ts>
      ))}
      <T x={p.x + 6} y={p.y - p.h - 4} size={size + 2} bold anchor="start">
        °C
      </T>
      <T x={p.x + p.w} y={p.y - 7} size={size + 2} bold anchor="end">
        segundos
      </T>
      <Ts x={p.x + p.w - 2} y={ms - 6} size={size + 3} bold color={TPAL.accent} anchor="end">
        M_s
      </Ts>
      {names && (
        <>
          <T x={en(p, 3.2, 0)[0]} y={en(p, 0, 575)[1]} size={size + 5} bold color={TPAL.copperDark}>
            perlita
          </T>
          <T x={en(p, 3.75, 0)[0]} y={en(p, 0, 365)[1]} size={size + 5} bold color={TPAL.copperDark}>
            bainita
          </T>
          <T x={en(p, 0.6, 0)[0]} y={en(p, 0, 90)[1]} size={size + 5} bold color={TPAL.accent}>
            martensita
          </T>
        </>
      )}
    </g>
  );
}

/** Dureza de la probeta Jominy a `d` mm del extremo, para un acero al carbono (0) y otro con Cr, Ni y Mo (1). */
const jominy = (k: number, d: number) => (k ? 38 + 25 * Math.exp(-((d / 45) ** 1.6)) : 24 + 38 * Math.exp(-((d / 7) ** 1.6)));
const J: Plano = { x: 66, y: 248, w: 380, h: 190, x0: 0, x1: 50, y0: 10, y1: 70 };
function JominyScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Ensayo Jominy: un chorro de agua enfría un extremo de la probeta" : "Dureza a lo largo de la probeta de dos aceros"}>
      {(id) =>
        beat === 0 ? (
          <>
            <defs>
              <linearGradient id={`${id}-heat`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#f59e0b" />
                <stop offset="0.65" stopColor="#fcd9a0" />
                <stop offset="1" stopColor={TPAL.steelMid} />
              </linearGradient>
            </defs>
            <g pointerEvents="none">
              <rect x={124} y={26} width={86} height={12} rx={3} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2} />
              <rect x={142} y={38} width={50} height={172} fill={`url(#${id}-heat)`} stroke={TPAL.steelStroke} strokeWidth={2.4} />
              <path d="M167,290 V222 M160,290 V232 Q158,220 126,226 M174,290 V232 Q176,220 208,226" fill="none" stroke={TPAL.water} strokeWidth={4.5} strokeLinecap="round" />
            </g>
            <T x={246} y={74} size={21} anchor="start">
              enfría despacio
            </T>
            <T x={246} y={100} size={21} bold color={TPAL.copperDark} anchor="start">
              queda blando
            </T>
            <T x={246} y={186} size={21} anchor="start">
              enfría deprisa
            </T>
            <T x={246} y={212} size={21} bold color={TPAL.accent} anchor="start">
              queda duro
            </T>
            <T x={246} y={276} size={20} bold color={TPAL.water} anchor="start">
              agua
            </T>
          </>
        ) : (
          <>
            <EjesPlano p={J} xs={[0, 10, 20, 30, 40, 50]} ys={[20, 40, 60]} xName="mm desde el extremo" yName="HRC" />
            {[0, 1].map((k) => (
              <Linea key={k} p={J} pts={Array.from({ length: 51 }, (_, d) => [d, jominy(k, d)] as const)} color={k ? TPAL.ok : TPAL.warn} width={4} />
            ))}
            <T x={330} y={84} size={21} bold color={TPAL.ok}>
              con Cr, Ni y Mo
            </T>
            <T x={300} y={186} size={21} bold color={TPAL.warn}>
              al carbono
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function MediumScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Agua, aceite y aire, del más al menos rápido" : "Una barra gruesa queda dura solo por fuera; con acero aleado, entera"}>
      {() =>
        beat === 0
          ? (
              [
                ["agua", "muy rápido", "puede agrietar", 300, TPAL.water],
                ["aceite", "medio", "aceros aleados", 176, TPAL.copperMid],
                ["aire", "lento", "muy aleados", 66, TPAL.steelDark],
              ] as const
            ).map(([name, speed, use, w, color], k) => (
              <g key={name}>
                <T x={92} y={71 + k * 92} size={23} bold anchor="end">
                  {name}
                </T>
                <rect x={108} y={42 + k * 92} width={w} height={42} rx={5} fill={color} fillOpacity={0.85} pointerEvents="none" />
                <T x={108} y={106 + k * 92} size={19} color={TPAL.muted} anchor="start">
                  {`${speed}; ${use}`}
                </T>
              </g>
            ))
          : ["al carbono", "aleado"].map((name, k) => {
              const x = 124 + k * 232;
              return (
                <g key={name}>
                  <circle cx={x} cy={150} r={76} fill={TPAL.accent} fillOpacity={0.8} stroke={TPAL.steelStroke} strokeWidth={2.4} pointerEvents="none" />
                  {k === 0 && <circle cx={x} cy={150} r={56} fill={TPAL.steelMid} pointerEvents="none" />}
                  <T x={x} y={52} size={22} bold>
                    {name}
                  </T>
                  <T x={x} y={157} size={20} bold color={k ? "#ffffff" : TPAL.ink}>
                    {k ? "martensita" : "perlita"}
                  </T>
                  <T x={x} y={264} size={20} color={TPAL.muted}>
                    {k ? "duro hasta el centro" : "duro solo por fuera"}
                  </T>
                </g>
              );
            })
      }
    </Lienzo>
  );
}

const D: Plano = { x: 52, y: 270, w: 410, h: 224, x0: -1, x1: 5, y0: 0, y1: 780 };
function TttScene({ beat }: { beat: number }) {
  const fast = Array.from({ length: 24 }, (_, k): Punto => {
    const t = 0.1 * 12 ** (k / 23);
    return [Math.log10(t), HOT - (740 * (t - 0.1)) / 1.1];
  });
  return (
    <Lienzo label={beat === 0 ? "Diagrama TTT: comienzo y final de cada transformación" : "El temple esquiva la nariz y cruza la línea Ms"}>
      {() => (
        <>
          <Ttt p={D} size={14} names={beat === 0} />
          {beat > 0 && (
            <>
              <path d={trazo(D, fast)} fill="none" stroke={TPAL.blueprint} strokeWidth={4.5} strokeLinecap="round" pointerEvents="none" />
              <T x={148} y={232} size={20} bold color={TPAL.blueprint} anchor="start">
                temple
              </T>
              <T x={en(D, 0.35, 0)[0]} y={en(D, 0, 690)[1]} size={20} bold color={TPAL.warn}>
                nariz
              </T>
              <ForceArrow x1={en(D, 0.2, 0)[0]} y1={en(D, 0, 672)[1]} x2={en(D, 0, 0)[0] - 1} y2={en(D, 0, 570)[1]} color={TPAL.warn} width={2.6} />
            </>
          )}
        </>
      )}
    </Lienzo>
  );
}

const P: Plano = { x: 40, y: 178, w: 424, h: 158, x0: -1, x1: 5, y0: 0, y1: 780 };
function SpringScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { reach, bath, hold, checked } = state;
  const ok = checkSpring(state).ok;
  const wait = HOLD[hold];
  const full = !hitsNose(state) && bath === 1 && Math.log10(wait) >= below(END, 320);
  const color = !checked ? TPAL.blueprint : ok ? TPAL.ok : TPAL.warn;
  return (
    <Lienzo label={`Enfriamiento en ${REACH[reach]} s hasta ${BATH[bath]} °C y espera hasta ${wait} s`}>
      {() => (
        <>
          <Ttt p={P} size={12} names={false} />
          <path d={trazo(P, path(state))} fill="none" stroke={color} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" pointerEvents="none" />
          <Fila x={14} w={220} y={214} title="Llegar al baño en; s" name="bajada" options={REACH.map((v) => String(v).replace(".", ","))} active={reach} onPick={(v) => change({ reach: v })} />
          <Fila x={14} w={220} y={262} title="Baño; °C" name="baño" options={BATH.map(String)} active={bath} onPick={(v) => change({ bath: v })} />
          <Fila x={250} w={216} y={214} title="Sacar a los; s" name="espera" options={["10", "100", "1000", "10 000"]} active={hold} onPick={(v) => change({ hold: v })} />
          <SpecRow x={250} y={256} w={216} label="Todo bainita" value={checked ? (full ? "sí" : "no") : "sin probar"} status={mark(checked, full)} />
          <SpecRow x={250} y={282} w={216} label="Menos de una hora" value={checked ? (wait > HOUR ? "casi 3 h" : "sí") : "sin probar"} status={mark(checked, wait <= HOUR)} />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "ensayo Jominy",
    title: "Hasta dónde llega el temple",
    say: "En una sola probeta se ven todas las velocidades de enfriamiento.",
    steps: [
      <p key="a">La <strong>templabilidad</strong> mide a qué profundidad se endurece un acero. En el ensayo <strong>Jominy</strong> se calienta una probeta y se enfría solo un extremo con agua.</p>,
      <p key="b">Después se mide la dureza a lo largo. Un acero <strong>aleado</strong> sigue duro lejos del extremo: la martensita se forma aunque enfríe más despacio.</p>,
    ],
    scene: (beat) => <JominyScene beat={beat} />,
  },
  {
    eyebrow: "medio y tamaño",
    title: "Ni muy lento ni muy brusco",
    say: "El medio más rápido no siempre es el mejor: también puede romper la pieza.",
    doubt: ["¿Por qué se agita el agua?", "Para que no se forme una capa de vapor alrededor de la pieza, que la aislaría. Además, el agua no debe pasar de 30 °C."],
    steps: [
      <p key="a">El <strong>medio</strong> decide la velocidad. El agua enfría mucho, pero puede deformar y agrietar. El aceite es más suave.</p>,
      <p key="b">También cuenta el <strong>tamaño</strong>. El centro de una pieza gruesa se enfría despacio y puede quedar blando, salvo que el acero sea aleado.</p>,
    ],
    scene: (beat) => <MediumScene beat={beat} />,
  },
  {
    eyebrow: "diagrama TTT",
    title: "El mapa del enfriamiento",
    say: "Cada marca del eje horizontal multiplica el tiempo por diez.",
    doubt: ["¿Qué es la velocidad crítica?", "La menor velocidad de enfriamiento que esquiva la nariz y deja toda la austenita lista para pasar a martensita."],
    steps: [
      <p key="a">Las curvas <strong>TTT</strong> dicen cuánto tarda la austenita en transformarse a cada temperatura. La primera marca el comienzo; la segunda, el final.</p>,
      <div key="b">
        <p>Para templar hay que pasar por la izquierda de la <strong>nariz</strong> y cruzar la línea M<sub>s</sub>, donde empieza la martensita.</p>
        <Note tone="purple">En este acero, la nariz está cerca de 1 s.</Note>
      </div>,
    ],
    scene: (beat) => <TttScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "austempering",
  title: "Un muelle de bainita",
  say: "La bainita se forma esperando a temperatura constante, no enfriando sin parar.",
  pista: "Sigue la línea de 320 °C hacia la derecha: hay que cruzar las dos curvas.",
  lead: <>Traza el enfriamiento de un muelle para que todo él sea bainita, en menos de una hora.</>,
  hint: "La línea azul es la temperatura del muelle. Elige cuánto tarda en llegar al baño, a qué temperatura está y cuándo se saca.",
  action: "Enfriar el muelle",
  scene: (state, change) => <SpringScene state={state} change={change} />,
};

export default function L33CurvasTtt() {
  return <Leccion2 id="tec2b-33" title="Curvas TTT y templabilidad" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { reach: 3, bath: 3, hold: 4 })} check={checkSpring} hojas={HOJAS} reto={RETO} />;
}

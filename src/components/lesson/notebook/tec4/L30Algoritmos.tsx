"use client";

import { Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, Press } from "../tec3/piezas";
import { Leccion, Play } from "./programacion";

/** Tecnología 4.º ESO · 05 Pensamiento computacional · 1. Descomposición y algoritmos. */

export const TASKS = ["bloquear la puerta", "llenar de agua", "lavar 20 minutos", "vaciar el agua", "centrifugar", "abrir la puerta"] as const;
export type Wash = { order: number[] };
type Tub = { locked: boolean; water: boolean; washed: boolean; spun: boolean; doing: number; fail: string | null };
const START: Tub = { locked: false, water: false, washed: false, spun: false, doing: -1, fail: null };

function doTask(s: Tub, k: number): Tub {
  const bad = (fail: string): Tub => ({ ...s, doing: k, fail });
  const next = { ...s, doing: k };
  if (k === 0) return { ...next, locked: true };
  if (k === 1) return s.locked ? { ...next, water: true } : bad("Entra agua con la puerta sin bloquear y acaba en el suelo.");
  if (k === 2) return s.water ? { ...next, washed: true } : bad("El tambor gira sin agua y la ropa no se lava.");
  if (k === 3) return s.water ? { ...next, water: false } : bad("La bomba de vaciado se pone en marcha y no hay agua.");
  if (k === 4) {
    if (s.water) return bad("Va a centrifugar con el tambor lleno de agua: la máquina salta y se para.");
    return s.washed ? { ...next, spun: true } : bad("Centrifuga la ropa antes de lavarla.");
  }
  if (!s.locked) return bad("Pide abrir una puerta que nadie había bloqueado.");
  if (s.water) return bad("La puerta se abre con agua dentro y se inunda el suelo.");
  return s.spun ? { ...next, locked: false } : bad("La puerta se abre y la ropa todavía no está lista.");
}

/** Estados de la lavadora tras cada orden; se detiene en la primera que falla. */
export function runWash(order: readonly number[]): Tub[] {
  const out: Tub[] = [];
  let s = START;
  for (const k of order) {
    s = doTask(s, k);
    out.push(s);
    if (s.fail) break;
  }
  return out;
}

export function checkWash({ order }: Wash) {
  const run = runWash(order);
  const last = run[run.length - 1];
  if (last.fail) return { ok: false, message: `Orden ${run.length}, «${TASKS[last.doing]}». ${last.fail}` };
  return { ok: true, message: "La lavadora termina el programa: ropa limpia y escurrida, sin una gota en el suelo." };
}

const INITIAL: Wash = { order: [1, 2, 0, 5, 3, 4] };
const read = (raw: Partial<Wash>): Wash => {
  const o = raw.order;
  return Array.isArray(o) && o.length === TASKS.length && TASKS.every((_, k) => o.includes(k)) ? { order: [...o] } : INITIAL;
};

function TreeScene({ beat }: { beat: number }) {
  const parts = ["medir", "decidir", "regar", "avisar"];
  return (
    <Lienzo label={beat === 0 ? "El problema de regar una terraza dividido en cuatro partes" : "Se conservan los datos que importan y se descartan los demás"}>
      {() => (
        <>
          <rect x={140} y={36} width={200} height={50} rx={9} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.4} />
          <T x={240} y={68} size={20} bold color={TPAL.accent}>
            regar la terraza
          </T>
          {parts.map((p, k) => (
            <g key={p}>
              <path d={`M240,86 V108 H${66 + k * 116} V130`} fill="none" stroke={TPAL.steelStroke} strokeWidth={2} />
              <rect x={16 + k * 116} y={130} width={100} height={46} rx={8} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2} />
              <T x={66 + k * 116} y={159} size={18} bold color={TPAL.blueprint}>
                {p}
              </T>
            </g>
          ))}
          {beat >= 1 && (
            <g>
              <T x={120} y={226} size={18} bold color={TPAL.ok}>
                importa
              </T>
              <T x={120} y={252} size={17}>
                humedad de la tierra
              </T>
              <T x={120} y={276} size={17}>
                agua en el depósito
              </T>
              <T x={360} y={226} size={18} bold color={TPAL.steelDark}>
                no importa
              </T>
              <T x={360} y={252} size={17} color={TPAL.steelDark}>
                color de la maceta
              </T>
              <T x={360} y={276} size={17} color={TPAL.steelDark}>
                marca de la regadera
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function PreciseScene({ beat }: { beat: number }) {
  const rows = [
    ["riega un poco", "abre la válvula 10 s"],
    ["riega hasta que baste", "para al llegar al 30 %"],
  ];
  return (
    <Lienzo label="Órdenes ambiguas y su versión precisa">
      {() => (
        <>
          <T x={118} y={62} size={19} bold color={TPAL.warn}>
            ambiguo
          </T>
          <T x={352} y={62} size={19} bold color={TPAL.ok}>
            preciso
          </T>
          {rows.slice(0, beat + 1).map(([bad, good], k) => (
            <g key={bad}>
              <rect x={18} y={86 + k * 92} width={200} height={58} rx={8} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2} />
              <T x={118} y={121 + k * 92} size={17.5} bold color={TPAL.warn}>
                {bad}
              </T>
              <Flecha x1={226} y1={115 + k * 92} x2={250} y2={115 + k * 92} width={2.4} head={7} />
              <rect x={256} y={86 + k * 92} width={206} height={58} rx={8} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2} />
              <T x={359} y={121 + k * 92} size={17.5} bold color={TPAL.ok}>
                {good}
              </T>
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function FlowScene({ beat }: { beat: number }) {
  const hum = [22, 26, 30][beat];
  const dry = hum < 30;
  const on = (yes: boolean) => (yes ? TPAL.accent : TPAL.steelStroke);
  return (
    <Lienzo label={`Diagrama de flujo del riego con la humedad al ${hum} por ciento`}>
      {() => (
        <>
          <rect x={110} y={14} width={100} height={34} rx={17} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2} />
          <T x={160} y={37} size={16.5} bold>
            inicio
          </T>
          <Flecha x1={160} y1={48} x2={160} y2={76} width={2.2} head={6} />
          <path d="M96,78 H240 L224,114 H80 Z" fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2} />
          <T x={160} y={102} size={16.5} bold color={TPAL.blueprint}>
            leer humedad
          </T>
          <Flecha x1={160} y1={114} x2={160} y2={140} width={2.2} head={6} />
          <path d="M160,142 L240,186 L160,230 L80,186 Z" fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.4} />
          <T x={160} y={192} size={17} bold color={TPAL.accent}>
            ¿menos de 30?
          </T>
          <path d="M240,186 H276" stroke={on(dry)} strokeWidth={2.6} />
          <Flecha x1={274} y1={186} x2={306} y2={186} color={on(dry)} width={2.6} head={7} />
          <T x={266} y={176} size={16} bold color={on(dry)}>
            sí
          </T>
          <rect x={308} y={166} width={128} height={40} rx={4} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2} />
          <T x={372} y={192} size={16.5} bold color={TPAL.ok}>
            regar 10 s
          </T>
          <path d="M372,166 V96 H262" fill="none" stroke={on(dry)} strokeWidth={2.6} />
          <Flecha x1={264} y1={96} x2={236} y2={96} color={on(dry)} width={2.6} head={7} />
          <Flecha x1={160} y1={230} x2={160} y2={268} color={on(!dry)} width={2.6} head={7} />
          <T x={180} y={254} size={16} bold color={on(!dry)}>
            no
          </T>
          <rect x={110} y={270} width={100} height={34} rx={17} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2} />
          <T x={160} y={293} size={16.5} bold>
            fin
          </T>
          <T x={372} y={250} size={19} bold color={dry ? TPAL.warn : TPAL.ok}>
            {`humedad: ${hum} %`}
          </T>
          <T x={372} y={276} size={16.5} color={TPAL.muted}>
            {dry ? "riega y vuelve a medir" : "termina"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function Washer({ s, k }: { s: Tub; k: number }) {
  const turn = s.fail ? 0 : s.doing === 2 || s.doing === 4 ? 40 : 0;
  return (
    <g pointerEvents="none">
      <rect x={312} y={34} width={140} height={168} rx={10} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2.2} />
      <path d="M312,62 H452" stroke={TPAL.steelStroke} strokeWidth={1.6} />
      <circle cx={334} cy={48} r={6} fill={s.locked ? TPAL.ok : "#ffffff"} stroke={TPAL.steelStroke} strokeWidth={1.6} />
      <T x={394} y={53} size={13} bold color={TPAL.muted}>
        {s.locked ? "bloqueada" : "sin bloquear"}
      </T>
      <circle cx={382} cy={132} r={50} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={6} />
      {s.water && <path d="M337,140 A46,46 0 0 0 427,140 Z" fill="#7dd3fc" />}
      <g transform={`rotate(${turn} 382 132)`}>
        <rect x={358} y={138} width={24} height={20} rx={5} fill={s.washed ? "#60a5fa" : "#a8a29e"} stroke={TPAL.ink} strokeWidth={1.4} />
        <rect x={386} y={144} width={22} height={18} rx={5} fill={s.washed ? "#fbbf24" : "#a8a29e"} stroke={TPAL.ink} strokeWidth={1.4} />
      </g>
      {s.fail && (s.doing === 1 || (s.doing === 5 && s.water)) && <path d="M296,208 q12,-7 24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0" fill="none" stroke="#38bdf8" strokeWidth={5} strokeLinecap="round" />}
      <T x={382} y={234} size={15} bold color={s.fail ? TPAL.warn : TPAL.accent}>
        {k < 0 ? "en espera" : `${k + 1}. ${TASKS[s.doing]}`}
      </T>
    </g>
  );
}

function WashScene({ state, tested, onChange }: { state: Wash; tested: boolean; onChange: (s: Wash) => void }) {
  const { order } = state;
  const run = runWash(order);
  const res = checkWash(state);
  const move = (i: number, d: number) => {
    const next = [...order];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    onChange({ order: next });
  };
  const draw = (k: number) => (
    <>
      {order.map((task, i) => {
        const y = 28 + i * 42;
        const failed = tested && i === k && run[i]?.fail;
        const done = tested && i <= k && !failed;
        return (
          <g key={task}>
            <rect x={12} y={y} width={200} height={34} rx={7} fill={failed ? TPAL.warnSoft : done ? TPAL.okSoft : TPAL.blueprintSoft} stroke={failed ? TPAL.warn : done ? TPAL.ok : TPAL.blueprint} strokeWidth={1.8} />
            <T x={28} y={y + 22} size={14} bold color={TPAL.muted}>
              {String(i + 1)}
            </T>
            <T x={44} y={y + 22} size={14.5} bold anchor="start" color={failed ? TPAL.warn : TPAL.ink}>
              {TASKS[task]}
            </T>
            {([-1, 1] as const).map((d) => {
              const x = d < 0 ? 218 : 250;
              return (
                <Press key={d} label={`${d < 0 ? "subir" : "bajar"}: ${TASKS[task]}`} disabled={i + d < 0 || i + d >= order.length} onPress={() => move(i, d)}>
                  <rect x={x} y={y + 3} width={28} height={28} rx={6} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
                  <path d={`M${x + 8},${y + 17 - d * 3} l6,${d * 7} l6,${-d * 7}`} fill="none" stroke={TPAL.accent} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
                </Press>
              );
            })}
          </g>
        );
      })}
      <Washer s={k < 0 ? START : run[k]} k={k} />
    </>
  );
  return (
    <Lienzo label={`Programa de la lavadora: ${order.map((k) => TASKS[k]).join("; ")}`}>
      {() => (
        <>
          <Caption x={12} y={18} text="Programa de la lavadora" />
          {tested ? <Play key={order.join("")} total={run.length}>{draw}</Play> : draw(-1)}
          {tested && <Badge x={382} y={264} text={res.ok ? "lavado terminado" : "programa detenido"} tone={res.ok ? "ok" : "warn"} />}
          <T x={q(112)} y={302} size={13} color={TPAL.muted}>
            las flechas cambian el orden
          </T>
        </>
      )}
    </Lienzo>
  );
}

export default function L30Algoritmos() {
  return (
    <Leccion
      id="tec4-30"
      title="Descomposición y algoritmos"
      teoria={[
        {
          eyebrow: "descomponer",
          title: "Dividir el problema",
          tutor: { say: ["Cada parte pequeña se resuelve y se prueba por separado."] },
          scene: (beat) => <TreeScene beat={beat} />,
          steps: [
            <p key="a">Regar una terraza sin estar en casa parece un problema grande. La <strong>descomposición</strong> lo divide en partes pequeñas que se resuelven una a una.</p>,
            <p key="b">La <strong>abstracción</strong> se queda con los datos que influyen en la solución y deja fuera los demás.</p>,
          ],
        },
        {
          eyebrow: "algoritmo",
          title: "Pasos que no dejan dudas",
          tutor: { say: ["Una máquina hace lo que dice la orden, no lo que querías decir."], doubts: [{ id: "general", label: "¿Qué más debe cumplir?", message: "También debe ser general: servir para cualquier terraza y cualquier humedad, no solo para el ejemplo con el que lo pensaste." }] },
          scene: (beat) => <PreciseScene beat={beat} />,
          steps: [
            <p key="a">Un <strong>algoritmo</strong> es una secuencia ordenada de pasos. Cada paso debe ser <strong>preciso</strong>: «un poco» no le dice nada a una máquina.</p>,
            <div key="b">
              <p>También debe ser <strong>finito</strong>: tiene que saber cuándo terminar.</p>
              <Note tone="blue">Con los mismos datos, un algoritmo da siempre el mismo resultado.</Note>
            </div>,
          ],
        },
        {
          eyebrow: "diagrama de flujo",
          title: "El camino de los datos",
          tutor: { say: ["El rombo es la única figura con dos salidas."] },
          scene: (beat) => <FlowScene beat={beat} />,
          steps: [
            <p key="a">El <strong>diagrama de flujo</strong> dibuja el algoritmo. El rombo es una decisión. Con un 22&nbsp;% de humedad la respuesta es sí, y se riega.</p>,
            <p key="b">La flecha vuelve a la medida. Ahora hay un 26&nbsp;%: todavía falta agua y se repite.</p>,
            <p key="c">Con un 30&nbsp;% la respuesta es no. El algoritmo termina.</p>,
          ],
        },
      ]}
      reto={{
        eyebrow: "una lavadora",
        title: "Programa una lavadora",
        lead: <>La lavadora ejecuta sus seis órdenes de arriba abajo. Ordénalas para que la ropa salga limpia y escurrida.</>,
        hint: "Mueve cada orden con sus flechas y pon la lavadora en marcha. Se para en la primera orden que no puede cumplir.",
        action: "Poner en marcha",
        initial: INITIAL,
        read,
        check: checkWash,
        scene: (s, tested, onChange) => <WashScene state={s} tested={tested} onChange={onChange} />,
        tutor: { say: ["Antes de cada orden, piensa qué tiene que haber ocurrido ya."], doubts: [{ id: "pista", label: "Dame una pista", message: "El tambor no puede centrifugar con agua dentro, y el agua no puede entrar si la puerta no está bloqueada." }] },
      }}
    />
  );
}

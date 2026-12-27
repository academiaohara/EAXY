"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { EjesPlano, Linea, Zona, en, type Plano, type Punto } from "./aleaciones";
import { Leccion2 } from "./piezas";
import { Focos } from "./termicas";

/** Tecnología Industrial II · 06 Motores térmicos. Circuitos frigoríficos · 1. Procesos, ciclos y máquinas entre dos focos. */

/** Calor que entra y calor que se cede por hora, en MJ. */
export const HOT = [300, 400, 500, 600] as const;
export const COLD = [150, 250, 300, 400] as const;
const [NEED, RADIATOR, LIMIT] = [200, 320, 45];
export type Engine = { hot: number; cold: number };
export const useful = (s: Engine) => HOT[s.hot] - COLD[s.cold];
export const performance = (s: Engine) => Math.round((useful(s) / HOT[s.hot]) * 100);

export function checkEngine(s: Engine) {
  const [w, eta] = [useful(s), performance(s)];
  if (w <= 0) return { ok: false, message: `Entran ${HOT[s.hot]} MJ y se ceden ${COLD[s.cold]} MJ: no queda nada para mover el barco.` };
  if (eta > LIMIT) return { ok: false, message: `Aprovecharía el ${eta} % del calor. Entre estos dos focos nadie pasa del ${LIMIT} %: hay que ceder más calor al mar.` };
  if (COLD[s.cold] > RADIATOR) return { ok: false, message: `Hay que ceder ${COLD[s.cold]} MJ y el enfriador solo evacua ${RADIATOR} MJ. El motor se recalienta.` };
  if (w < NEED) return { ok: false, message: `El trabajo es ${HOT[s.hot]} − ${COLD[s.cold]} = ${w} MJ y el barco necesita ${NEED} MJ.` };
  return { ok: true, message: `De 500 MJ salen ${w} MJ de trabajo, un ${eta} %. Los otros 300 MJ van al mar, y no es un fallo: sin foco frío no hay motor.` };
}

type State = Engine & { checked: boolean };
const INITIAL: State = { hot: 1, cold: 0, checked: false };

const P: Plano = { x: 70, y: 256, w: 350, h: 196, x0: 0, x1: 5, y0: 0, y1: 5 };
const [I, F]: Punto[] = [[1, 4], [4, 1.4]];
const ALTO: Punto[] = Array.from({ length: 21 }, (_, k) => [1 + k * 0.15, 4 - 2.6 * (k / 20) ** 3] as const);
const BAJO: Punto[] = Array.from({ length: 21 }, (_, k) => [1 + k * 0.15, 1.4 + 2.6 * (1 - k / 20) ** 3] as const);
function PathScene({ beat }: { beat: number }) {
  const [a, b] = [en(P, I[0], I[1]), en(P, F[0], F[1])];
  return (
    <Lienzo label={beat === 0 ? "Dos caminos entre los mismos estados dan trabajos distintos" : "Al volver por otro camino, el gas encierra un área: es un ciclo"}>
      {() => (
        <>
          {beat === 0 ? (
            <>
              <Zona p={P} pts={[[1, 0], ...ALTO, [4, 0]]} fill={TPAL.accentSoft} />
              <Zona p={P} pts={[[1, 0], ...BAJO, [4, 0]]} fill={TPAL.blueprintSoft} />
            </>
          ) : (
            <Zona p={P} pts={[...ALTO, ...[...BAJO].reverse()]} fill={TPAL.okSoft} />
          )}
          <EjesPlano abierto p={P} xs={[]} ys={[]} xName="volumen" yName="presión" size={18} />
          <Linea p={P} pts={ALTO} color={beat ? TPAL.ok : TPAL.accent} width={4} />
          <Linea p={P} pts={BAJO} color={beat ? TPAL.ok : TPAL.blueprint} width={4} />
          {[a, b].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r={7} fill={TPAL.ink} pointerEvents="none" />
          ))}
          <T x={beat ? a[0] - 30 : a[0] - 4} y={a[1] - 16} size={20} bold anchor={beat ? "start" : "middle"}>
            {beat ? "salida y llegada" : "inicio"}
          </T>
          {beat === 0 ? (
            <>
              <T x={b[0] + 14} y={b[1] + 6} size={20} bold anchor="start">
                final
              </T>
              <T x={330} y={104} size={21} bold color={TPAL.accent} anchor="start">
                más trabajo
              </T>
              <T x={214} y={238} size={21} bold color={TPAL.blueprint}>
                menos trabajo
              </T>
            </>
          ) : (
            <>
              <T x={246} y={155} size={20} bold color={TPAL.ok}>
                trabajo
              </T>
              <T x={336} y={112} size={19} color={TPAL.muted} anchor="start">
                ida
              </T>
              <T x={174} y={236} size={19} color={TPAL.muted}>
                vuelta
              </T>
            </>
          )}
        </>
      )}
    </Lienzo>
  );
}

function FociScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un motor toma calor del foco caliente, da trabajo y cede calor al frío" : "El frigorífico hace el camino contrario y gasta trabajo"}>
      {() => (
        <>
          <Focos x={beat ? 104 : 220} hot="foco caliente" cold="foco frío" name="motor" qc="Q_c" qf="Q_f" w="W" />
          {beat > 0 && <Focos x={346} hot="foco caliente" cold="foco frío" name="frigorífico" qc="Q_c" qf="Q_f" w="W" reverse />}
        </>
      )}
    </Lienzo>
  );
}

function BalanceScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Entran 500 kJ, salen 150 kJ de trabajo y 350 kJ de calor" : "Un motor con un solo foco es imposible"}>
      {() => (
        <>
          {beat === 0 ? (
            <Focos x={210} hot="foco caliente" cold="foco frío" name="motor" qc="500 kJ" qf="350 kJ" w="150 kJ" widths={[10, 7, 3]} />
          ) : (
            <>
              <rect x={90} y={226} width={240} height={52} rx={5} fill={TPAL.waterSoft} stroke={TPAL.water} strokeWidth={2} pointerEvents="none" />
              <T x={210} y={259} size={21} bold>
                calor del mar
              </T>
              <circle cx={210} cy={120} r={42} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.6} pointerEvents="none" />
              <T x={210} y={127} size={19} bold color={TPAL.blueprint}>
                motor
              </T>
              <ForceArrow x1={210} y1={222} x2={210} y2={167} color={TPAL.water} width={8} />
              <ForceArrow x1={256} y1={120} x2={326} y2={120} color={TPAL.ok} width={8} />
              <T x={336} y={127} size={21} bold color={TPAL.ok} anchor="start">
                trabajo
              </T>
              <path d="M126,40 L300,206 M300,40 L126,206" stroke={TPAL.warn} strokeWidth={6} strokeLinecap="round" strokeOpacity={0.75} pointerEvents="none" />
              <T x={370} y={196} size={22} bold color={TPAL.warn}>
                imposible
              </T>
            </>
          )}
        </>
      )}
    </Lienzo>
  );
}

function EngineScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { hot, cold, checked } = state;
  const ok = checkEngine(state).ok;
  const w = useful(state);
  return (
    <Lienzo label={`Motor que toma ${HOT[hot]} MJ y cede ${COLD[cold]} MJ`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Motor de un barco" />
          <Focos x={104} hot="caldera" cold="mar" name="motor" qc={`${HOT[hot]} MJ`} qf={`${COLD[cold]} MJ`} w={checked ? (w > 0 ? `${n(w)} MJ` : "nada") : "¿?"} widths={[HOT[hot] / 55, COLD[cold] / 55, Math.max(1.6, w / 55)]} />
          <T x={110} y={310} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "energía de una hora" : ok ? "el barco navega" : "el barco no arranca"}
          </T>
          <Mandos
            filas={[
              ["Calor que entra; MJ", "entra", HOT.map(String), hot, (i) => change({ hot: i })],
              ["Calor cedido al mar; MJ", "cedido", COLD.map(String), cold, (i) => change({ cold: i })],
            ]}
            title="Motor"
            rows={[
              ["Trabajo: 200 MJ o más", checked ? (w > 0 ? `${n(w)} MJ` : "nada") : "sin probar", mark(checked, w >= NEED)],
              ["Rendimiento: hasta 45 %", checked ? (w > 0 ? `${n(performance(state))} %` : "0 %") : "sin probar", mark(checked, w > 0 && performance(state) <= LIMIT)],
              ["Cedido: hasta 320 MJ", checked ? `${COLD[cold]} MJ` : "sin probar", mark(checked, COLD[cold] <= RADIATOR)],
            ]}
            badge={checked ? (ok ? "motor posible" : "motor descartado") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "camino y ciclo",
    title: "El camino también cuenta",
    say: "La presión, el volumen y la temperatura describen el estado. El calor y el trabajo dependen de cómo se llega.",
    doubt: ["¿Qué es un proceso reversible?", "Uno ideal, tan suave que podría recorrerse al revés por los mismos estados. En la realidad siempre hay rozamiento y saltos de temperatura."],
    steps: [
      <p key="a">Un gas puede ir de un estado a otro por muchos caminos. La <strong>energía interna</strong> cambia lo mismo en todos; el <strong>trabajo</strong>, no.</p>,
      <p key="b">Si vuelve al estado inicial, ha hecho un <strong>ciclo</strong>. El área encerrada es el trabajo neto. Una máquina repite ciclos sin parar.</p>,
    ],
    scene: (beat) => <PathScene beat={beat} />,
  },
  {
    eyebrow: "dos focos",
    title: "Entre lo caliente y lo frío",
    say: "Son la misma máquina recorrida en sentidos contrarios.",
    steps: [
      <div key="a">
        <p>Un <strong>motor térmico</strong> toma calor del foco caliente. Una parte sale como trabajo; el resto pasa al foco frío.</p>
        <Formula tex="W=Q_c-Q_f" />
      </div>,
      <div key="b">
        <p>Una <strong>máquina frigorífica</strong> saca calor del foco frío y lo lleva al caliente. Para eso gasta trabajo.</p>
        <Formula tex="Q_c=Q_f+W" />
      </div>,
    ],
    scene: (beat) => <FociScene beat={beat} />,
  },
  {
    eyebrow: "rendimiento",
    title: "No todo el calor sirve",
    say: "El límite no es de construcción. Con cero rozamientos seguiría ahí.",
    steps: [
      <div key="a">
        <p>El <strong>rendimiento</strong> compara el trabajo con el calor que entra.</p>
        <Formula tex="\eta=\frac{W}{Q_c}=\frac{150}{500}=0{,}3" />
      </div>,
      <div key="b">
        <p>El <strong>segundo principio</strong> impide convertir en trabajo todo el calor de un solo foco.</p>
        <Note tone="purple">Sin algo más frío donde ceder calor, no hay motor.</Note>
      </div>,
    ],
    scene: (beat) => <BalanceScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "motor de un barco",
  title: "Cuánto calor va al mar",
  say: "Ceder poco calor parece bueno, pero hay un límite que nadie puede saltarse.",
  pista: "El trabajo es la resta. Divídelo entre lo que entra y mira si pasa del 45 %.",
  lead: <>Reparte el calor para que el motor dé 200&nbsp;MJ de trabajo o más cada hora.</>,
  hint: "Entre estos focos, el rendimiento no puede pasar del 45 %. El enfriador evacua hasta 320 MJ.",
  action: "Arrancar el motor",
  scene: (state, change) => <EngineScene state={state} change={change} />,
};

export default function L50Focos() {
  return <Leccion2 id="tec2b-50" title="Procesos, ciclos y máquinas entre dos focos" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { hot: 4, cold: 4 })} check={checkEngine} hojas={HOJAS} reto={RETO} />;
}

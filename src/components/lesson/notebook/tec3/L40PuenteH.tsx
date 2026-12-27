"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Dot, Motor } from "../tec1/circuitos";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Flecha } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press, SpecRow } from "./piezas";
import { useTrialTime } from "./robotica";

/** Tecnología 3.º ESO · 06 Programación y robótica · 5. El puente en H. */

/** Interruptores cerrados en un entero: S1 = 1, S2 = 2, S3 = 4 y S4 = 8. S1 y S2 a la izquierda; S3 y S4 a la derecha. */
export type Move = "adelante" | "atras" | "freno" | "libre" | "corto";
export const closed = (mask: number, s: number) => ((mask >> s) & 1) === 1;
export function motorMove(mask: number): Move {
  const [s1, s2, s3, s4] = [0, 1, 2, 3].map((s) => closed(mask, s));
  if ((s1 && s2) || (s3 && s4)) return "corto";
  if (s1 && s4) return "adelante";
  if (s2 && s3) return "atras";
  if ((s1 && s3) || (s2 && s4)) return "freno";
  return "libre";
}

export const PHASES = [
  { name: "avanzar", want: "adelante" },
  { name: "frenar", want: "freno" },
  { name: "volver", want: "atras" },
] as const satisfies readonly { name: string; want: Move }[];
export type Plan = readonly number[];
/** Primera fase que falla, o −1. */
export const firstFail = (p: Plan) => PHASES.findIndex((f, k) => motorMove(p[k]) !== f.want);

export function checkCart(p: Plan) {
  const k = firstFail(p);
  if (k < 0) return { ok: true, message: "La vagoneta avanza, se detiene en la marca y vuelve. En ningún momento hay dos interruptores del mismo lado cerrados." };
  const m = motorMove(p[k]);
  const phase = `Fase ${k + 1}: `;
  if (m === "corto") return { ok: false, message: `${phase}los dos interruptores de un mismo lado están cerrados y unen el + con el −. Es un cortocircuito.` };
  if (k === 0) return { ok: false, message: m === "atras" ? `${phase}la corriente cruza el motor al revés y la vagoneta va hacia atrás.` : `${phase}la corriente no cruza el motor y la vagoneta no arranca.` };
  if (k === 1) return { ok: false, message: m === "libre" ? `${phase}sin corriente, la vagoneta sigue rodando por inercia y choca con el tope. Hay que unir las dos patillas del motor.` : m === "adelante" ? `${phase}el motor sigue empujando y la vagoneta choca con el tope.` : `${phase}el motor se invierte de golpe en vez de frenar.` };
  return { ok: false, message: m === "adelante" ? `${phase}avanza otra vez y choca con el tope.` : `${phase}la vagoneta se queda en la marca, sin volver.` };
}

type State = { plan: number[]; sel: number; checked: boolean };
const INITIAL: State = { plan: [0, 0, 0], sel: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const p = Array.isArray(s.plan) ? s.plan : [];
  return { plan: [0, 1, 2].map((k) => index(p[k], 16, 0)), sel: index(s.sel, 3, 0), checked: s.checked === true };
};

function PolarityScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  const one = (x: number, flip: boolean) => (
    <g>
      <path d={`M${x},116 V80 H${x + 130} V136 M${x},148 V212 H${x + 130} V176`} fill="none" stroke={TPAL.ink} strokeWidth={2.2} />
      <g transform={flip ? `rotate(180 ${x} 132)` : undefined}>
        <path d={`M${x - 18},126 h36`} stroke={TPAL.warn} strokeWidth={2.8} strokeLinecap="round" />
        <path d={`M${x - 10},138 h20`} stroke={TPAL.ink} strokeWidth={5} strokeLinecap="round" />
      </g>
      <T x={x - 28} y={flip ? 150 : 124} size={17} bold color={TPAL.warn}>
        +
      </T>
      <path d={`M${x},116 V126 M${x},138 V148`} stroke={TPAL.ink} strokeWidth={2.2} />
      <g transform={`translate(${x + 130} 156) scale(1.45)`}>
        <Motor x={0} y={0} on angle={(flip ? -1 : 1) * t * 6} />
      </g>
      <Flecha x1={flip ? x + 88 : x + 42} y1={66} x2={flip ? x + 42 : x + 88} y2={66} width={2.4} color={TPAL.accent} />
      <T x={x + 65} y={52} size={14} bold color={TPAL.accent}>
        corriente
      </T>
      <T x={x + 65} y={250} size={15} bold color={flip ? TPAL.blueprint : TPAL.ok}>
        {flip ? "gira hacia atrás" : "gira hacia delante"}
      </T>
    </g>
  );
  return (
    <Lienzo label="Un motor gira en un sentido y, al dar la vuelta a la pila, en el contrario">
      {() => (
        <>
          {one(56, false)}
          {beat >= 1 && one(290, true)}
        </>
      )}
    </Lienzo>
  );
}

const SW = [
  { x: 60, y: 82 },
  { x: 60, y: 182 },
  { x: 180, y: 82 },
  { x: 180, y: 182 },
] as const;

/** Hoja del interruptor vertical centrado en (x, y), de 40 de alto. */
function Blade({ x, y, on, color }: { x: number; y: number; on: boolean; color: string }) {
  return (
    <g pointerEvents="none">
      <path d={`M${x},${y - 20} V${y - 12} M${x},${y + 12} V${y + 20}`} stroke={TPAL.ink} strokeWidth={2.2} />
      <path d={`M${x},${y + 12} L${on ? x : x - 12},${on ? y - 12 : y - 9}`} stroke={on ? color : TPAL.ink} strokeWidth={3} strokeLinecap="round" />
      <circle cx={x} cy={y - 12} r={3} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.5} />
      <circle cx={x} cy={y + 12} r={3} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.5} />
    </g>
  );
}

/** Cables del puente y camino de la corriente, resaltado. Ocupa de (60, 40) a (180, 224). */
function Bridge({ mask, angle, show = true }: { mask: number; angle: number; show?: boolean }) {
  const m = motorMove(mask);
  const c = m === "corto" ? TPAL.warn : TPAL.ok;
  const path =
    m === "adelante" ? "M60,40 V132 H180 V224" : m === "atras" ? "M180,40 V132 H60 V224" : m === "corto" ? (closed(mask, 0) && closed(mask, 1) ? "M60,40 V224" : "M180,40 V224") : m === "freno" ? (closed(mask, 0) ? "M60,132 V40 H180 V132 Z" : "M60,132 V224 H180 V132 Z") : "";
  return (
    <g pointerEvents="none">
      <path d="M60,40 V62 M60,102 V162 M60,202 V224 M180,40 V62 M180,102 V162 M180,202 V224 M40,40 H200 M40,224 H200 M60,132 H180" stroke={TPAL.ink} strokeWidth={2.2} fill="none" />
      {show && path && <path d={path} fill="none" stroke={m === "freno" ? TPAL.accent : c} strokeWidth={6} strokeOpacity={0.4} strokeLinejoin="round" />}
      <T x={28} y={46} size={17} bold color={TPAL.warn}>
        +
      </T>
      <T x={28} y={229} size={17} bold color={TPAL.blueprint}>
        −
      </T>
      {[
        [60, 132],
        [180, 132],
      ].map(([x, y]) => (
        <Dot key={x} x={x} y={y} />
      ))}
      <g transform="translate(120 132) scale(1.3)">
        <Motor x={0} y={0} on={show && (m === "adelante" || m === "atras")} angle={(m === "atras" ? -1 : 1) * angle} />
      </g>
    </g>
  );
}

function BridgeScene({ mask, note, tone }: { mask: number; note: string; tone: "ok" | "blue" | "accent" | "warn" }) {
  const t = useLiveClock(true, 6);
  return (
    <Lienzo label={`Puente en H con ${[0, 1, 2, 3].filter((s) => closed(mask, s)).map((s) => `S${s + 1}`).join(" y ")} cerrados: ${note}`}>
      {() => (
        <g transform="translate(96 4) scale(1.15)">
          <Bridge mask={mask} angle={t} />
          {SW.map((s, k) => (
            <g key={k}>
              <rect x={s.x - 9} y={s.y - 20} width={18} height={40} fill="#ffffff" />
              <Blade x={s.x} y={s.y} on={closed(mask, k)} color={motorMove(mask) === "corto" ? TPAL.warn : TPAL.ok} />
              <T x={k < 2 ? s.x - 30 : s.x + 28} y={s.y + 5} size={14.5} bold color={closed(mask, k) ? TPAL.accent : TPAL.muted}>
                {`S${k + 1}`}
              </T>
            </g>
          ))}
          <Badge x={120} y={252} text={note} tone={tone} />
        </g>
      )}
    </Lienzo>
  );
}

function CartScene({ state, onChange }: { state: State; onChange: (plan: number[], sel: number) => void }) {
  const tested = state.checked;
  const fail = firstFail(state.plan);
  const res = checkCart(state.plan);
  const mask = state.plan[state.sel];
  const m = motorMove(mask);
  const angle = useLiveClock(tested && (m === "adelante" || m === "atras"), 6);
  const wrong = fail < 0 ? null : motorMove(state.plan[fail]);
  // Avanza 1,5 s, espera en la marca y vuelve; si falla, se queda donde lo deja la avería.
  const t = useTrialTime(tested);
  const part = (from: number, time: number) => Math.max(0, Math.min(1, (t - from) / time));
  const hits = tested && ((fail === 1 && (wrong === "libre" || wrong === "adelante")) || (fail === 2 && wrong === "adelante"));
  const cart = !tested ? 40 : fail === 0 ? (wrong === "atras" ? 40 - 16 * part(0, 0.5) : 40) : 40 + 120 * part(0, 1.5) + (hits ? 45 * part(fail === 2 ? 2.3 : 1.5, 0.6) : 0) - (fail < 0 ? 120 * part(2.3, 1.5) : 0);
  return (
    <Lienzo label={`Puente en H; ${PHASES.map((f, k) => `${f.name}: ${[0, 1, 2, 3].filter((s) => closed(state.plan[k], s)).map((s) => `S${s + 1}`).join(" y ") || "todos abiertos"}`).join("; ")}`}>
      {() => (
        <>
          <g transform="translate(0 -22)">
            <Bridge mask={mask} angle={angle} show={tested && (fail < 0 || state.sel <= fail)} />
            {SW.map((s, k) => {
              const on = closed(mask, k);
              return (
                <Press key={k} label={`interruptor S${k + 1}, ${on ? "cerrado" : "abierto"}`} pressed={on} onPress={() => onChange(state.plan.map((v, i) => (i === state.sel ? v ^ (1 << k) : v)), state.sel)}>
                  <rect x={s.x - 20} y={s.y - 20} width={40} height={40} rx={6} fill={on ? TPAL.accentSoft : "#ffffff"} stroke={on ? TPAL.accent : TPAL.steelDark} strokeWidth={on ? 2 : 1.3} />
                  <Blade x={s.x} y={s.y} on={on} color={TPAL.accent} />
                  <T x={k < 2 ? s.x - 34 : s.x + 34} y={s.y + 5} size={14} bold color={on ? TPAL.accent : TPAL.muted}>
                    {`S${k + 1}`}
                  </T>
                </Press>
              );
            })}
          </g>
          <path d="M8,266 H222" stroke={TPAL.steelStroke} strokeWidth={3} strokeLinecap="round" />
          <rect x={222} y={236} width={9} height={32} fill={TPAL.stoneStroke} />
          <path d="M160,268 V278" stroke={TPAL.accent} strokeWidth={2.4} />
          <T x={186} y={283} size={12.5} bold color={TPAL.accent}>
            marca
          </T>
          <g transform={`translate(${q(cart)} 0)`}>
            <path d="M-16,240 H16 L12,258 H-12 Z" fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2} strokeLinejoin="round" />
            <circle cx={-8} cy={261} r={4.5} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.6} />
            <circle cx={8} cy={261} r={4.5} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.6} />
          </g>
          {tested && <Badge x={104} y={302} text={res.ok ? "va, frena y vuelve" : wrong === "corto" ? "cortocircuito" : hits ? "choca con el tope" : "no cumple el recorrido"} tone={res.ok ? "ok" : "warn"} />}

          <Caption x={256} y={26} text="Fase del recorrido" />
          {PHASES.map((f, k) => (
            <Chip key={f.name} x={256 + k * 70} y={32} w={66} text={`${k + 1}; ${f.name}`} label={`fase ${k + 1}: ${f.name}`} active={state.sel === k} onPress={() => onChange(state.plan, k)} />
          ))}
          <Caption x={256} y={86} text="Cerrados en cada fase" />
          {PHASES.map((f, k) => {
            const list = [0, 1, 2, 3].filter((s) => closed(state.plan[k], s)).map((s) => `S${s + 1}`);
            return <SpecRow key={f.name} x={256} y={92 + k * 28} w={208} label={`${k + 1}; ${f.name}`} value={list.length ? list.join(" + ") : "ninguno"} status={!tested || (fail >= 0 && k > fail) ? "pending" : k === fail ? "fail" : "ok"} />;
          })}
          <Caption x={256} y={204} text="Al probar" />
          <T x={256} y={224} size={13} anchor="start">
            las tres fases van seguidas
          </T>
        </>
      )}
    </Lienzo>
  );
}

export default function L40PuenteH() {
  const [state, setState] = useNotebookState("tec3-40", INITIAL, validate);
  const result = state.checked ? checkCart(state.plan) : null;
  const pages: NotebookPage[] = [
    { title: "Dar la vuelta a la corriente", beats: 2, tutor: { say: ["En un robot no se puede dar la vuelta a la pila en marcha. Hace falta un circuito que lo haga."] } },
    { title: "Cuatro interruptores en H", beats: 2, tutor: { say: ["Sigue la corriente con el dedo: siempre del + al −, cruzando el motor en diagonal."], doubts: [{ id: "h", label: "¿Por qué se llama en H?", message: "Las dos columnas de interruptores son los palos de la letra, y el motor, el travesaño." }] } },
    { title: "Frenar y no quemar nada", beats: 2, tutor: { say: ["Dos interruptores en la misma columna, nunca a la vez."], doubts: [{ id: "chip", label: "¿Se monta así en un robot?", message: "Se usa un driver ya hecho, como el L298N. Lleva dos puentes en H, uno por rueda, y se maneja desde los pines de la placa." }] } },
    { title: "Lleva la vagoneta y tráela", done: result?.ok === true, tutor: { say: ["Prepara las tres fases y pruébalas seguidas."], doubts: [{ id: "pista", label: "Dame una pista", message: "Para moverse, un interruptor de arriba y otro de abajo, en diagonal. Para frenar, los dos de arriba o los dos de abajo." }] } },
  ];
  return (
    <Notebook lessonId="tec3-40" title="El puente en H" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; sentido de giro"
              title="Dar la vuelta a la corriente"
              beat={beat}
              steps={[
                <p key="a">Un motor de corriente continua gira en un sentido u otro según por dónde entre la corriente.</p>,
                <p key="b">Al <strong>invertir la polaridad</strong>, es decir, al cambiar el + por el −, gira al revés.</p>,
              ]}
            >
              <PolarityScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; puente"
              title="Cuatro interruptores en H"
              beat={beat}
              steps={[
                <p key="a">El <strong>puente en H</strong> rodea el motor con cuatro interruptores. Con S1 y S4 cerrados, la corriente lo cruza de izquierda a derecha.</p>,
                <p key="b">Con S3 y S2 lo cruza de derecha a izquierda, y el motor gira al revés.</p>,
              ]}
            >
              <BridgeScene mask={beat >= 1 ? 6 : 9} note={beat >= 1 ? "gira hacia atrás" : "gira hacia delante"} tone={beat >= 1 ? "blue" : "ok"} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; freno y peligro"
              title="Frenar y no quemar nada"
              beat={beat}
              steps={[
                <p key="a">Con S2 y S4 cerrados, las dos patillas del motor quedan unidas y este se <strong>frena</strong>. Ocurre lo mismo con S1 y S3.</p>,
                <div key="b">
                  <p>Con S1 y S2 cerrados, el + se une directamente al −: es un <strong>cortocircuito</strong>.</p>
                  <Note tone="blue">Los interruptores reales son transistores, y los drivers llevan protecciones para evitar este caso.</Note>
                </div>,
              ]}
            >
              <BridgeScene mask={beat >= 1 ? 3 : 10} note={beat >= 1 ? "cortocircuito" : "motor frenado"} tone={beat >= 1 ? "warn" : "accent"} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="manejar un puente en H"
            title="Lleva la vagoneta y tráela"
            lead={<>La vagoneta debe avanzar, frenar en la marca y volver al principio.</>}
            hint="Elige una fase y pulsa los interruptores del circuito para abrirlos o cerrarlos. Hacia delante es de izquierda a derecha."
            action="Probar el recorrido"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <CartScene state={state} onChange={(plan, sel) => setState((s) => ({ plan, sel, checked: s.checked && plan === s.plan }))} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}

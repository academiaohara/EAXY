"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, SpecRow, n } from "./piezas";
import { RobotTop, useTrialTime } from "./robotica";

/** Tecnología 3.º ESO · 06 Programación y robótica · 7. Medir distancias con ultrasonidos. */

export const SPEEDS = [20, 40, 60] as const;
export const LIMITS = [10, 20, 30, 40] as const;
export const SIDES = ["izquierda", "derecha"] as const;
/** Recorrido hasta la pared y desde el giro a la salida (cm), y tiempo máximo (s). */
export const FIRST = 150;
export const SECOND = 100;
export const MAX_TIME = 8;
/** Hueco máximo con la pared para que el robot quepa al girar. */
export const MAX_GAP = 20;

export type Drive = { speed: number; limit: number; side: number };
/** Lo que recorre desde que ve la pared: 0,1 s de reacción y frenada a 100 cm/s². */
export const braking = (v: number) => v * 0.1 + (v * v) / 200;
/** Distancia a la pared al detenerse; negativa si no le da tiempo. */
export const gapOf = (d: Drive) => LIMITS[d.limit] - braking(SPEEDS[d.speed]);
export const timeOf = (d: Drive) => (FIRST + SECOND) / SPEEDS[d.speed] + 1;
export type DriveOutcome = "choca" | "esquina" | "cerrado" | "lento" | "bien";

export function runDrive(d: Drive): DriveOutcome {
  const gap = gapOf(d);
  if (gap <= 0) return "choca";
  if (gap > MAX_GAP) return "esquina";
  if (d.side === 1) return "cerrado";
  return timeOf(d) > MAX_TIME ? "lento" : "bien";
}

export function checkDrive(d: Drive) {
  const v = SPEEDS[d.speed];
  const out = runDrive(d);
  if (out === "choca") return { ok: false, message: `A ${v} cm/s necesita ${n(braking(v))} cm para detenerse y empieza a frenar a ${LIMITS[d.limit]} cm. Choca con la pared.` };
  if (out === "esquina") return { ok: false, message: `Se detiene a ${n(gapOf(d))} cm de la pared, antes de llegar al cruce, y al girar roza la esquina. Frena demasiado pronto.` };
  if (out === "cerrado") return { ok: false, message: "Frena bien, pero gira hacia el lado cerrado y se encuentra otra pared." };
  if (out === "lento") return { ok: false, message: `Sale sin tocar nada, pero tarda ${n(timeOf(d), 1)} s y el máximo son ${MAX_TIME}. Puede ir más deprisa si frena antes.` };
  return { ok: true, message: `Se detiene a ${n(gapOf(d))} cm de la pared, gira y sale en ${n(timeOf(d), 1)} s. El umbral está ajustado a su velocidad.` };
}

type State = Drive & { checked: boolean };
const INITIAL: State = { speed: 0, limit: 0, side: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { speed: index(s.speed, 3, 0), limit: index(s.limit, 4, 0), side: index(s.side, 2, 1), checked: s.checked === true };
};

/** Tres arcos de sonido que avanzan hacia la derecha (dir 1) o la izquierda (dir −1) desde (x, y). */
function Waves({ x, y, dir, color }: { x: number; y: number; dir: 1 | -1; color: string }) {
  return (
    <g pointerEvents="none">
      {[0, 1, 2].map((k) => {
        const r = 14 + k * 11;
        return <path key={k} d={`M${q(x + dir * r * 0.7)},${q(y - r * 0.7)} A${r},${r} 0 0 ${dir > 0 ? 1 : 0} ${q(x + dir * r * 0.7)},${q(y + r * 0.7)}`} fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" />;
      })}
    </g>
  );
}

function EchoScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="El robot emite un sonido, que rebota en la pared y vuelve en 1166 microsegundos">
      {() => (
        <>
          <rect x={410} y={70} width={24} height={170} fill={TPAL.stoneMid} stroke={TPAL.stoneStroke} strokeWidth={2} />
          <RobotTop x={90} y={150} k={2.2} eyes />
          <Waves x={150} y={132} dir={1} color={TPAL.blueprint} />
          <Flecha x1={200} y1={132} x2={402} y2={132} width={2.6} color={TPAL.blueprint} head={7} />
          <T x={300} y={118} size={15} bold color={TPAL.blueprint}>
            sonido
          </T>
          {beat >= 1 && (
            <g>
              <Flecha x1={402} y1={176} x2={152} y2={176} width={2.6} color={TPAL.accent} head={7} />
              <T x={300} y={200} size={15} bold color={TPAL.accent}>
                eco
              </T>
            </g>
          )}
          {beat >= 2 && <Badge x={240} y={276} text="ida y vuelta; 1166 µs" tone="accent" />}
        </>
      )}
    </Lienzo>
  );
}

function HalfScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="El sonido recorre 40 centímetros entre ida y vuelta: la pared está a 20">
      {() => (
        <>
          <rect x={410} y={66} width={24} height={130} fill={TPAL.stoneMid} stroke={TPAL.stoneStroke} strokeWidth={2} />
          <RobotTop x={80} y={130} k={2} eyes />
          <path d="M132,112 H398 V148 H132" fill="none" stroke={beat >= 1 ? TPAL.steelDark : TPAL.accent} strokeWidth={2.6} strokeDasharray="8 6" />
          <T x={265} y={beat >= 1 ? 100 : 136} size={16} bold color={beat >= 1 ? TPAL.muted : TPAL.accent}>
            40 cm entre ida y vuelta
          </T>
          {beat >= 1 && (
            <g>
              <path d="M126,206 V226 M410,206 V226 M126,216 H410" stroke={TPAL.ok} strokeWidth={2.2} />
              <T x={268} y={246} size={17} bold color={TPAL.ok}>
                20 cm
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function BrakingScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Distancia que necesita el robot para detenerse: 4 centímetros a 20 por segundo, 12 a 40 y 24 a 60">
      {() => (
        <>
          <line x1={150} x2={150} y1={40} y2={264} stroke={TPAL.ink} strokeWidth={1.6} />
          {SPEEDS.map((v, k) =>
            beat >= k ? (
              <g key={v}>
                <RobotTop x={118} y={78 + k * 74} k={1.1} eyes />
                <T x={48} y={83 + k * 74} size={15.5} bold color={TPAL.blueprint}>
                  {`${v} cm/s`}
                </T>
                <rect x={150} y={62 + k * 74} width={q(braking(v) * 10)} height={32} rx={3} fill={[TPAL.okSoft, "#fef3c7", TPAL.warnSoft][k]} stroke={[TPAL.ok, "#d97706", TPAL.warn][k]} strokeWidth={2} />
                <T x={158 + braking(v) * 10} y={84 + k * 74} size={16} bold anchor="start">
                  {`${n(braking(v))} cm`}
                </T>
              </g>
            ) : null,
          )}
          <T x={300} y={292} size={14.5} color={TPAL.muted}>
            recorrido hasta detenerse
          </T>
        </>
      )}
    </Lienzo>
  );
}

function MazeScene({ state, onChange }: { state: State; onChange: (d: Drive) => void }) {
  const tested = state.checked;
  const out = runDrive(state);
  const res = checkDrive(state);
  const v = SPEEDS[state.speed];
  const gap = gapOf(state);
  const K = 1.15;
  const WALL = 226;
  const Y = 178;
  const HALF = 13;
  // El robot mide 26 de largo en el dibujo: su morro va 13 por delante de su centro.
  const startX = WALL - FIRST * K - HALF;
  const stopX = WALL - Math.max(0, gap) * K - HALF;
  const t = useTrialTime(tested);
  const t1 = (stopX - startX) / (v * K);
  const turned = out === "bien" || out === "lento" || out === "cerrado";
  const dirY = state.side === 0 ? -1 : 1;
  const travel = out === "cerrado" ? 34 : 118;
  let x = startX;
  let y = Y;
  let angle = 0;
  if (tested) {
    x = Math.min(stopX, startX + v * K * t);
    if (t > t1 && out !== "choca") {
      const f = Math.min(1, (t - t1) / 1);
      angle = dirY * 90 * f * (out === "esquina" ? 0.4 : 1);
      if (turned && f === 1) y = Y + dirY * Math.min(travel, t === Infinity ? travel : v * K * (t - t1 - 1));
    }
  }
  const set = (d: Partial<Drive>) => onChange({ speed: state.speed, limit: state.limit, side: state.side, ...d });
  const row = (ok: boolean, skip: boolean) => (!tested || skip ? "pending" : ok ? "ok" : "fail") as "pending" | "ok" | "fail";
  return (
    <Lienzo label={`Robot a ${v} cm/s que frena a ${LIMITS[state.limit]} cm de la pared y gira a la ${SIDES[state.side]}`}>
      {() => (
        <>
          <path d={`M8,${Y - 22} H182 V34 H${WALL} V236 H182 V${Y + 22} H8 Z`} fill="#ffffff" />
          <path d={`M8,${Y - 22} H182 V34 M${WALL},34 V236 H182 V${Y + 22} H8`} fill="none" stroke={TPAL.stoneStroke} strokeWidth={5} strokeLinejoin="round" />
          {!tested && <Flecha x1={204} y1={58} x2={204} y2={30} width={2.6} color={TPAL.ok} head={6} />}
          <T x={150} y={48} size={14} bold color={TPAL.ok}>
            salida
          </T>
          <path d={`M${q(WALL - LIMITS[state.limit] * K)},${Y - 19} V${Y + 19}`} stroke={TPAL.accent} strokeWidth={2.2} strokeDasharray="4 3" />
          <T x={170} y={Y + 42} size={12.5} bold anchor="end" color={TPAL.accent}>
            {`frena a ${LIMITS[state.limit]} cm`}
          </T>
          <RobotTop x={x} y={y} angle={angle} k={0.7} eyes bad={tested && !res.ok && out !== "lento"} />
          <T x={90} y={Y - 34} size={12.5} color={TPAL.muted}>
            150 cm hasta la pared
          </T>
          {tested && <Badge x={116} y={274} text={{ choca: "choca con la pared", esquina: "roza la esquina", cerrado: "ese lado está cerrado", lento: "sale, pero tarda", bien: "encuentra la salida" }[out]} tone={out === "bien" ? "ok" : "warn"} />}

          <Caption x={256} y={26} text="Velocidad" />
          {SPEEDS.map((s, k) => (
            <Chip key={s} x={256 + k * 70} y={32} w={66} text={`${s} cm/s`} label={`velocidad: ${s} cm/s`} active={state.speed === k} onPress={() => set({ speed: k })} />
          ))}
          <Caption x={256} y={82} text="Frena si la distancia baja de" />
          {LIMITS.map((s, k) => (
            <Chip key={s} x={256 + k * 53} y={88} w={49} text={`${s} cm`} label={`umbral: ${s} cm`} active={state.limit === k} onPress={() => set({ limit: k })} />
          ))}
          <Caption x={256} y={138} text="Después gira a la" />
          {SIDES.map((s, k) => (
            <Chip key={s} x={256 + k * 105} y={144} w={101} text={s} label={`girar a la ${s}`} active={state.side === k} onPress={() => set({ side: k })} />
          ))}
          <Caption x={256} y={194} text="Prueba" />
          <SpecRow x={256} y={200} w={208} label="frena sin chocar" value={tested ? (gap > 0 ? `a ${n(gap)} cm` : "choca") : "sin probar"} status={row(gap > 0, false)} />
          <SpecRow x={256} y={228} w={208} label="gira hacia la salida" value={!tested || out === "choca" ? "sin probar" : turned && state.side === 0 ? "sí" : "no"} status={row(turned && state.side === 0, out === "choca")} />
          <SpecRow x={256} y={256} w={208} label={`tarda ≤ ${MAX_TIME} s`} value={tested && (out === "bien" || out === "lento") ? `${n(timeOf(state), 1)} s` : "sin probar"} status={row(out === "bien", out !== "bien" && out !== "lento")} />
        </>
      )}
    </Lienzo>
  );
}

export default function L42Ultrasonidos() {
  const [state, setState] = useNotebookState("tec3-42", INITIAL, validate);
  const result = state.checked ? checkDrive(state) : null;
  const pages: NotebookPage[] = [
    { title: "Escuchar el eco", beats: 3, tutor: { say: ["Es lo mismo que hace un murciélago para orientarse."], doubts: [{ id: "us", label: "¿Qué es un µs?", message: "Un microsegundo, la millonésima parte de un segundo. La placa puede medir tiempos así de cortos." }, { id: "alcance", label: "¿Hasta dónde llega?", message: "Un sensor escolar mide entre unos 2 cm y 4 m." }] } },
    { title: "La mitad del camino", beats: 2, tutor: { say: ["Olvidar el «entre dos» es el error más habitual: el robot cree que todo está al doble de distancia."] } },
    { title: "Más rápido, frenar antes", beats: 3, tutor: { say: ["Al triplicar la velocidad, este robot necesita seis veces más distancia."] } },
    { title: "Sal del laberinto", done: result?.ok === true, tutor: { say: ["Frenar tarde es un choque; frenar demasiado pronto tampoco sirve."], doubts: [{ id: "pista", label: "Dame una pista", message: "A 40 cm/s el robot necesita 12 cm para detenerse. Elige un umbral mayor que esa distancia, pero que lo deje cerca de la pared." }] } },
  ];
  return (
    <Notebook lessonId="tec3-42" title="Medir distancias y esquivar" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; ultrasonidos"
              title="Escuchar el eco"
              beat={beat}
              steps={[
                <p key="a">Un <strong>sensor de ultrasonidos</strong> emite un sonido tan agudo que no se oye.</p>,
                <p key="b">El sonido choca con el obstáculo y vuelve en forma de <strong>eco</strong>.</p>,
                <p key="c">La placa mide el tiempo que pasa entre los dos: cuanto más tarda, más lejos está el obstáculo.</p>,
              ]}
            >
              <EchoScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; distancia"
              title="La mitad del camino"
              beat={beat}
              steps={[
                <div key="a">
                  <p>El sonido recorre 0,0343&nbsp;cm cada microsegundo. En 1166&nbsp;µs:</p>
                  <Formula tex={String.raw`1166\cdot 0{,}0343 \approx 40\ \text{cm}`} />
                </div>,
                <div key="b">
                  <p>Ese es el camino de ida y vuelta. La distancia a la pared es la mitad:</p>
                  <Formula tex={String.raw`d = \dfrac{t\cdot v}{2} \approx 20\ \text{cm}`} />
                </div>,
              ]}
            >
              <HalfScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; umbral de frenado"
              title="Más rápido, frenar antes"
              beat={beat}
              steps={[
                <p key="a">El robot frena cuando la distancia baja de un umbral, pero no se detiene al instante. A 20&nbsp;cm/s aún recorre 4&nbsp;cm.</p>,
                <p key="b">A 40&nbsp;cm/s recorre 12&nbsp;cm.</p>,
                <div key="c">
                  <p>A 60&nbsp;cm/s, 24&nbsp;cm. Con un umbral de 20 chocaría.</p>
                  <Note tone="blue">Cada robot tiene sus distancias de frenado. Se miden probando.</Note>
                </div>,
              ]}
            >
              <BrakingScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="esquivar una pared"
            title="Sal del laberinto"
            lead={<>El robot debe frenar ante la pared, girar hacia la salida y completar el recorrido en {MAX_TIME}&nbsp;s como máximo.</>}
            hint="Elige la velocidad, el umbral de frenado y el giro. Para girar en el cruce tiene que detenerse a menos de 20 cm de la pared."
            action="Soltar el robot"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <MazeScene state={state} onChange={(d) => setState({ ...d, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}

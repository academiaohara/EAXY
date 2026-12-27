"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Robot, roll, type Pose } from "./control";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 06 Automatización y robótica · 7. Robótica móvil: cinemática y navegación. */

/** Velocidades de rueda, en cm/s. */
export const SPEEDS = [-20, 0, 20, 40] as const;
export const TRACK = 40;
export const LEG_S = 3;
export const FLOOR = 250;
export const BODY = 18;
export const START: Pose = { x: 40, y: 30, a: Math.PI / 2 };
export const DOCK = { x: 215, y: 215 };
export const SHELF = { x: 80, y: 40, w: 120, h: 120 };
export const REACH = 15;
export const TILT = 15;
/** Velocidad de las ruedas izquierda y derecha en cada uno de los tres tramos (índices de SPEEDS). */
export type Route = { left: number[]; right: number[] };

const STEPS = 60;
const hitsShelf = (p: Pose) => {
  const dx = p.x - Math.max(SHELF.x, Math.min(SHELF.x + SHELF.w, p.x));
  const dy = p.y - Math.max(SHELF.y, Math.min(SHELF.y + SHELF.h, p.y));
  return Math.hypot(dx, dy) < BODY;
};
const hitsWall = (p: Pose) => p.x < BODY || p.y < BODY || p.x > FLOOR - BODY || p.y > FLOOR - BODY;

/** Recorre los tres tramos y se detiene en el primer choque. */
export function runRoute(r: Route) {
  const path: Pose[] = [START];
  let from = START;
  for (let leg = 0; leg < 3; leg += 1) {
    const vl = SPEEDS[r.left[leg]];
    const vr = SPEEDS[r.right[leg]];
    for (let k = 1; k <= STEPS; k += 1) {
      const p = roll(from, vl, vr, TRACK, (LEG_S * k) / STEPS);
      path.push(p);
      if (hitsShelf(p)) return { path, crash: "estantería" as const, leg };
      if (hitsWall(p)) return { path, crash: "pared" as const, leg };
    }
    from = path[path.length - 1];
  }
  return { path, crash: null, leg: 2 };
}
export const missOf = (p: Pose) => Math.hypot(p.x - DOCK.x, p.y - DOCK.y);
/** Desvío del rumbo respecto a la derecha, en grados y sin signo. */
export const tiltOf = (p: Pose) => Math.abs((Math.atan2(Math.sin(p.a), Math.cos(p.a)) * 180) / Math.PI);

export function checkRoute(r: Route) {
  const run = runRoute(r);
  const end = run.path[run.path.length - 1];
  if (run.crash) return { ok: false, message: `Choca con la ${run.crash} en el tramo ${run.leg + 1}. Mira qué rueda iba más deprisa: el robot gira hacia la más lenta.` };
  if (missOf(end) > REACH) return { ok: false, message: `Se para a ${n(missOf(end), 0)} cm del muelle. En cada tramo avanza la media de las dos ruedas durante ${LEG_S} s.` };
  if (tiltOf(end) > TILT) return { ok: false, message: `Llega al sitio, pero mira ${n(tiltOf(end), 0)}° desviado y no puede acoplarse.` };
  return { ok: true, message: `Se acopla a ${n(missOf(end), 0)} cm del centro del muelle, con ${n(tiltOf(end), 0)}° de desvío. El sensor del muelle corrige lo que falta.` };
}

type State = Route & { leg: number; checked: boolean };
const INITIAL: State = { left: [2, 1, 1], right: [2, 1, 1], leg: 0, checked: false };
const legs = (v: unknown, fallback: number[]) => fallback.map((f, k) => index(Array.isArray(v) ? v[k] : undefined, SPEEDS.length, f));
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { left: legs(s.left, INITIAL.left), right: legs(s.right, INITIAL.right), leg: index(s.leg, 3, 0), checked: s.checked === true };
};

const track = (vl: number, vr: number, t: number) => Array.from({ length: 41 }, (_, k) => roll({ x: 0, y: 0, a: Math.PI / 2 }, vl, vr, 40, (t * k) / 40));

function MovesScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  const u = t > 0 ? Math.min(1, (t % 3.6) / 3) : 1;
  const cases = [
    { x: 80, vl: 40, vr: 40, name: "recto", sub: "iguales" },
    { x: 210, vl: 40, vr: 20, name: "arco", sub: "distintas" },
    { x: 395, vl: -20, vr: 20, name: "gira", sub: "opuestas" },
  ];
  return (
    <Lienzo label={["Con ruedas iguales, el robot va recto", "Con ruedas distintas describe un arco", "Con ruedas opuestas gira sobre sí mismo"][Math.min(beat, 2)]}>
      {() => (
        <>
          {cases.slice(0, beat + 1).map((c) => {
            const path = track(c.vl, c.vr, 3);
            const p = path[Math.round(u * 40)];
            const oy = c.name === "gira" ? 160 : 210;
            return (
              <g key={c.name}>
                <path d={path.map((s, k) => `${k ? "L" : "M"}${q(c.x + s.x * 1.2)},${q(oy - s.y * 1.2)}`).join(" ")} fill="none" stroke={TPAL.steelDark} strokeWidth={2} strokeDasharray="6 5" />
                <Robot x={c.x + p.x * 1.2} y={oy - p.y * 1.2} a={p.a} k={1.15} />
                <T x={c.x + (c.name === "arco" ? 30 : 0)} y={264} size={19} bold color={TPAL.blueprint}>
                  {c.name}
                </T>
                <T x={c.x + (c.name === "arco" ? 30 : 0)} y={286} size={15} color={TPAL.muted}>
                  {c.sub}
                </T>
              </g>
            );
          })}
        </>
      )}
    </Lienzo>
  );
}

function SpeedScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Ruedas a 40 y 20 centímetros por segundo: el centro va a 30" : "El arco que describe tiene 60 centímetros de radio"}>
      {() => (
        <>
          {beat >= 1 && (
            <g>
              <path d="M130,220 A180,180 0 0 1 310,40" fill="none" stroke={TPAL.steelDark} strokeWidth={2.2} strokeDasharray="7 6" />
              <path d="M130,220 H310" stroke={TPAL.ok} strokeWidth={2.4} />
              <circle cx={310} cy={220} r={5} fill={TPAL.ok} />
              <T x={250} y={246} size={18} bold color={TPAL.ok}>
                radio; 60 cm
              </T>
            </g>
          )}
          <Robot x={130} y={220} a={Math.PI / 2} k={2.7} />
          <Flecha x1={81} y1={196} x2={81} y2={96} color={TPAL.warn} width={3.2} head={8} />
          <Flecha x1={179} y1={196} x2={179} y2={146} color={TPAL.warn} width={3.2} head={8} />
          <Flecha x1={130} y1={176} x2={130} y2={104} color={TPAL.accent} width={3.2} head={8} />
          <T x={81} y={82} size={18} bold color={TPAL.warn}>
            40
          </T>
          <T x={186} y={136} size={18} bold color={TPAL.warn}>
            20
          </T>
          <T x={130} y={90} size={18} bold color={TPAL.accent}>
            30
          </T>
          <T x={130} y={300} size={15} color={TPAL.muted}>
            velocidades en cm/s
          </T>
        </>
      )}
    </Lienzo>
  );
}

const PLAN = Array.from({ length: 41 }, (_, k) => roll({ x: 0, y: 0, a: 0 }, 20, 20, 40, (k / 40) * 16));
const REAL = Array.from({ length: 41 }, (_, k) => roll({ x: 0, y: 0, a: 0 }, 20, 20.8, 40, (k / 40) * 16));
function DriftScene({ beat }: { beat: number }) {
  const line = (pts: Pose[]) => pts.map((p, k) => `${k ? "L" : "M"}${q(60 + p.x)},${q(200 - p.y)}`).join(" ");
  const end = REAL[40];
  return (
    <Lienzo label={beat === 0 ? "Si una rueda patina un poco, el robot se desvía" : "Un sensor de distancia a la pared corrige el desvío"}>
      {() => (
        <>
          <path d="M30,60 H450" stroke={TPAL.stoneStroke} strokeWidth={8} />
          <path d={line(PLAN)} fill="none" stroke={TPAL.blueprint} strokeWidth={2.4} strokeDasharray="7 6" />
          <path d={line(REAL)} fill="none" stroke={TPAL.warn} strokeWidth={3} />
          <Robot x={60} y={200} a={0} k={1.1} />
          <Robot x={60 + end.x} y={200 - end.y} a={end.a} k={1.1} color={TPAL.warn} />
          <T x={300} y={230} size={17} bold color={TPAL.blueprint}>
            lo que cree
          </T>
          <T x={206} y={166} size={17} bold color={TPAL.warn}>
            lo que hace
          </T>
          {beat >= 1 && (
            <g>
              <path d={`M${q(60 + end.x)},${q(178 - end.y)} V66`} stroke={TPAL.ok} strokeWidth={2.4} strokeDasharray="4 4" />
              <T x={60 + end.x + 14} y={98} size={17} bold anchor="start" color={TPAL.ok}>
                mide
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function RouteScene({ state, onChange }: { state: State; onChange: (r: Route & { leg: number }) => void }) {
  const { left, right, leg } = state;
  const tested = state.checked;
  const run = runRoute(state);
  const res = checkRoute(state);
  const t = useLiveClock(tested, 1.6);
  const total = (run.path.length * LEG_S) / STEPS;
  const u = t > 0 ? Math.min(1, (t % (total + 1.5)) / total) : 1;
  const at = tested ? run.path[Math.round(u * (run.path.length - 1))] : START;
  const end = run.path[run.path.length - 1];
  const K = 0.9;
  const X = (v: number) => q(12 + v * K);
  const Y = (v: number) => q(252 - v * K);
  const set = (list: number[], v: number) => list.map((old, k) => (k === leg ? v : old));
  const base = { left, right, leg };
  return (
    <Lienzo label={`Robot de almacén; tramo ${leg + 1}, ruedas a ${SPEEDS[left[leg]]} y ${SPEEDS[right[leg]]} centímetros por segundo`}>
      {() => (
        <>
          <Caption x={12} y={18} text="Almacén" />
          <rect x={X(0)} y={Y(FLOOR)} width={FLOOR * K} height={FLOOR * K} fill={TPAL.panel} stroke={TPAL.ink} strokeWidth={2.4} />
          {[50, 100, 150, 200].map((v) => (
            <path key={v} d={`M${X(v)},${Y(0)} V${Y(FLOOR)} M${X(0)},${Y(v)} H${X(FLOOR)}`} stroke={TPAL.blueprintGrid} strokeWidth={1} />
          ))}
          <rect x={X(SHELF.x)} y={Y(SHELF.y + SHELF.h)} width={SHELF.w * K} height={SHELF.h * K} rx={3} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={2} />
          <T x={Number(X(SHELF.x + SHELF.w / 2))} y={Number(Y(SHELF.y + SHELF.h / 2)) + 5} size={14} bold color={TPAL.woodStroke}>
            estantería
          </T>
          <circle cx={X(DOCK.x)} cy={Y(DOCK.y)} r={REACH * K} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2} strokeDasharray="4 3" />
          <Flecha x1={Number(X(DOCK.x)) - 7} y1={Number(Y(DOCK.y))} x2={Number(X(DOCK.x)) + 9} y2={Number(Y(DOCK.y))} color={TPAL.ok} width={2.2} />
          {tested && <path d={run.path.map((p, k) => `${k ? "L" : "M"}${X(p.x)},${Y(p.y)}`).join(" ")} fill="none" stroke={res.ok ? TPAL.ok : TPAL.warn} strokeWidth={2.4} />}
          <Robot x={Number(X(at.x))} y={Number(Y(at.y))} a={at.a} k={0.8} color={tested && !res.ok ? TPAL.warn : TPAL.blueprint} />
          {tested && <Badge x={125} y={282} text={res.ok ? "acoplado al muelle" : run.crash ? `choca con la ${run.crash}` : missOf(end) > REACH ? "no llega al muelle" : "llega torcido"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={18} title="Tramo de 3 segundos" options={["1", "2", "3"]} active={leg} name="tramo" onPick={(k) => onChange({ ...base, leg: k })} />
          <Fila y={66} title="Rueda izquierda" options={SPEEDS.map((v) => n(v))} active={left[leg]} name="izquierda" onPick={(k) => onChange({ ...base, left: set(left, k) })} />
          <Fila y={114} title="Rueda derecha" options={SPEEDS.map((v) => n(v))} active={right[leg]} name="derecha" onPick={(k) => onChange({ ...base, right: set(right, k) })} />
          {[0, 1, 2].map((k) => (
            <g key={k}>
              <T x={258} y={170 + k * 17} size={13} bold anchor="start" color={k === leg ? TPAL.accent : TPAL.muted}>
                {`tramo ${k + 1}`}
              </T>
              <T x={320} y={170 + k * 17} size={13} bold anchor="start" color={k === leg ? TPAL.accent : TPAL.ink}>
                {`izq. ${n(SPEEDS[left[k]])}; der. ${n(SPEEDS[right[k]])}`}
              </T>
            </g>
          ))}
          <SpecRow x={256} y={216} w={208} label="sin choques" value={!tested ? "sin probar" : run.crash ? "choca" : "sí"} status={mark(tested, !run.crash)} />
          <SpecRow x={256} y={242} w={208} label={`al muelle ≤ ${REACH} cm`} value={tested ? `${n(missOf(end), 0)} cm` : "sin probar"} status={mark(tested, missOf(end) <= REACH)} />
          <SpecRow x={256} y={268} w={208} label={`desvío ≤ ${TILT}°`} value={tested ? `${n(tiltOf(end), 0)}°` : "sin probar"} status={mark(tested, tiltOf(end) <= TILT)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L44Robotica() {
  const [state, setState] = useNotebookState("tec4-44", INITIAL, validate);
  const result = state.checked ? checkRoute(state) : null;
  const pages: NotebookPage[] = [
    { title: "Dos ruedas bastan para girar", beats: 3, tutor: { say: ["El robot gira siempre hacia la rueda más lenta."], doubts: [{ id: "apoyo", label: "¿No se cae con dos ruedas?", message: "Lleva además una rueda loca, que solo apoya y se orienta sola." }] } },
    { title: "Calcular el arco", beats: 2, tutor: { say: ["Con las ruedas iguales, la resta es cero: no gira."] } },
    { title: "Saber dónde está", beats: 2, tutor: { say: ["Contar vueltas sirve para un rato; después hay que volver a mirar."], doubts: [{ id: "mapa", label: "¿Cómo navega un robot aspirador?", message: "Combina la cuenta de las ruedas con un láser o una cámara, y va dibujando un mapa de la casa." }] } },
    { title: "Lleva el robot a su muelle", done: result?.ok === true, tutor: { say: ["Ajusta los tramos en orden: si falla el primero, los demás no sirven."], doubts: [{ id: "pista", label: "Dame una pista", message: "Las dos ruedas a 40 cm/s avanzan 120 cm en un tramo. Con 40 y 20 describe casi un cuarto de vuelta de 60 cm de radio." }] } },
  ];
  return (
    <Notebook lessonId="tec4-44" title="Cómo se mueve un robot" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; robot diferencial"
              title="Dos ruedas bastan para girar"
              beat={beat}
              steps={[
                <p key="a">Un robot <strong>diferencial</strong> tiene dos ruedas con motor. Si van igual de rápido, avanza recto.</p>,
                <p key="b">Si una va más despacio, el robot describe un <strong>arco</strong> hacia ese lado.</p>,
                <p key="c">Si giran en sentidos opuestos, da vueltas <strong>sobre sí mismo</strong>.</p>,
              ]}
            >
              <MovesScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; cinemática"
              title="Calcular el arco"
              beat={beat}
              steps={[
                <div key="a">
                  <p>Las ruedas van a 40 y 20&nbsp;cm/s. El centro va a la media:</p>
                  <Formula tex={String.raw`v = \dfrac{40 + 20}{2} = 30\ \text{cm/s}`} />
                </div>,
                <div key="b">
                  <p>Con 40&nbsp;cm entre ruedas, cada segundo gira:</p>
                  <Formula tex={String.raw`\omega = \dfrac{40 - 20}{40} = 0{,}5\ \text{rad/s}`} />
                  <p>Y el radio del arco es:</p>
                  <Formula tex={String.raw`R = \dfrac{v}{\omega} = \dfrac{30}{0{,}5} = 60\ \text{cm}`} />
                </div>,
              ]}
            >
              <SpeedScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; navegación"
              title="Saber dónde está"
              beat={beat}
              steps={[
                <p key="a">La <strong>odometría</strong> calcula la posición con las vueltas de las ruedas. Si una patina, el error crece con cada metro.</p>,
                <p key="b">Por eso se corrige con <strong>sensores</strong>: la distancia a una pared, una línea en el suelo o una cámara.</p>,
              ]}
            >
              <DriftScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="un robot de almacén"
            title="Lleva el robot a su muelle"
            lead={<>El robot debe rodear la estantería y acabar en el círculo verde, mirando hacia la derecha.</>}
            hint="El recorrido tiene tres tramos de 3 s. Elige un tramo y la velocidad de cada rueda, en cm/s. Entre las ruedas hay 40 cm y cada cuadro del suelo mide 50."
            action="Arrancar el robot"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <RouteScene state={state} onChange={(v) => setState((old) => ({ ...v, checked: old.checked && v.left === old.left && v.right === old.right }))} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}

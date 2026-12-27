"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press, SpecRow } from "./piezas";
import { RobotTop, useTrialTime } from "./robotica";

/** Tecnología 3.º ESO · 06 Programación y robótica · 6. El robot seguidor de línea. */

export const ACTIONS = ["avanzar", "girar a la izquierda", "girar a la derecha", "parar"] as const;
const SHORT = ["avanzar", "izquierda", "derecha", "parar"] as const;
export const SPEEDS = [
  { name: "lenta", v: 35 },
  { name: "media", v: 50 },
  { name: "rápida", v: 160 },
] as const;
/** Casos en el orden de la tabla: ninguno ve negro, solo el izquierdo, solo el derecho y los dos. */
export const CASES = ["blanco; blanco", "negro; blanco", "blanco; negro", "negro; negro"] as const;
export type Follower = { rules: readonly number[]; speed: number };

type P = readonly [number, number];
/** Circuito: recta, dos curvas a la derecha, dos a la izquierda y barra final. */
export const TRACK: P[] = (() => {
  const pts: P[] = [];
  const line = (a: P, b: P) => {
    const m = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 6);
    for (let k = 0; k < m; k += 1) pts.push([a[0] + ((b[0] - a[0]) * k) / m, a[1] + ((b[1] - a[1]) * k) / m]);
  };
  const arc = (cx: number, cy: number, r: number, from: number, to: number) => {
    for (let k = 0; k < 24; k += 1) {
      const t = ((from + ((to - from) * k) / 24) * Math.PI) / 180;
      pts.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]);
    }
  };
  line([34, 240], [34, 90]);
  arc(78, 90, 44, 180, 360);
  line([122, 90], [122, 165]);
  arc(162, 165, 40, 180, 0);
  line([202, 165], [202, 50]);
  pts.push([202, 50]);
  return pts;
})();
const BAR = { x1: 178, x2: 226, y: 50 };

function lineDistance(x: number, y: number) {
  let best = Infinity;
  for (let k = 1; k < TRACK.length; k += 1) {
    const [ax, ay] = TRACK[k - 1];
    const dx = TRACK[k][0] - ax;
    const dy = TRACK[k][1] - ay;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    best = Math.min(best, Math.hypot(x - ax - t * dx, y - ay - t * dy));
  }
  return best;
}
const black = (x: number, y: number) => (Math.abs(y - BAR.y) < 5 && x > BAR.x1 && x < BAR.x2) || lineDistance(x, y) < 5;

export type Pose = { x: number; y: number; a: number };
export type FollowOutcome = "bien" | "quieto" | "sale" | "pasa" | "atascado";
const cache = new Map<string, { trace: Pose[]; outcome: FollowOutcome }>();

/** Lecturas que tarda el robot en reaccionar (0,05 s cada una). */
const REACTION = 2;

/** Simula el robot: lee los sensores 20 veces por segundo y aplica, con su retardo, la regla del caso. */
export function runFollower(f: Follower) {
  const key = `${f.rules.join("")}-${f.speed}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const DT = 0.05;
  const v = SPEEDS[f.speed].v;
  const pose: Pose = { x: 34, y: 226, a: -Math.PI / 2 };
  const trace: Pose[] = [{ ...pose }];
  let outcome: FollowOutcome = "atascado";
  const seen: number[] = [];
  let atBar = false;
  for (let k = 0; k < 500; k += 1) {
    const c = Math.cos(pose.a);
    const s = Math.sin(pose.a);
    const see = (side: number) => black(pose.x + 13 * c - side * 9 * s, pose.y + 13 * s + side * 9 * c);
    const left = see(-1);
    const right = see(1);
    seen.push((left ? 1 : 0) + (right ? 2 : 0));
    const act = f.rules[seen[Math.max(0, k - REACTION)]];
    const nose = Math.abs(pose.y + 13 * s - BAR.y) < 8 && Math.abs(pose.x - 202) < 14;
    if (nose && left && right) atBar = true;
    if (act === 3) {
      outcome = nose ? "bien" : trace.length < 3 ? "quieto" : "atascado";
      break;
    }
    pose.a += (act === 1 ? -1 : act === 2 ? 1 : 0) * 3.2 * DT;
    const go = act === 0 ? v : v * 0.4;
    pose.x += Math.cos(pose.a) * go * DT;
    pose.y += Math.sin(pose.a) * go * DT;
    trace.push({ ...pose });
    if (pose.y < 34 && Math.abs(pose.x - 202) < 24) {
      outcome = "pasa";
      break;
    }
    if (lineDistance(pose.x, pose.y) > 22) {
      outcome = atBar ? "pasa" : "sale";
      break;
    }
  }
  const result = { trace, outcome };
  cache.set(key, result);
  return result;
}

export function checkFollower(f: Follower) {
  const { outcome } = runFollower(f);
  if (outcome === "bien") return { ok: true, message: `Con velocidad ${SPEEDS[f.speed].name}, corrige en cada curva y se para al ver negro con los dos sensores.` };
  if (outcome === "quieto") return { ok: false, message: "El robot no arranca. Al principio los dos sensores ven blanco, y para ese caso el programa ordena parar." };
  if (outcome === "pasa") return { ok: false, message: "Sigue bien la línea, pero no se detiene en la barra final. Allí los dos sensores ven negro." };
  if (outcome === "sale") {
    const table = f.rules[0] === 0 && f.rules[1] === 1 && f.rules[2] === 2;
    return { ok: false, message: table ? "Las reglas son buenas, pero va tan rápido que se sale en la curva antes de poder corregir." : "Se sale de la línea. Cuando un sensor pisa el negro, la línea está hacia ese lado: hay que girar hacia ella." };
  }
  return { ok: false, message: "El robot se queda dando vueltas o parado a mitad de camino. Revisa qué hace cuando solo un sensor ve negro." };
}

type State = { rules: number[]; speed: number; sel: number; checked: boolean };
const INITIAL: State = { rules: [0, 0, 0, 0], speed: 2, sel: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const r = Array.isArray(s.rules) ? s.rules : [];
  return { rules: [0, 1, 2, 3].map((k) => index(r[k], 4, 0)), speed: index(s.speed, 3, 2), sel: index(s.sel, 4, 0), checked: s.checked === true };
};

function InfraredScene({ beat }: { beat: number }) {
  const one = (x: number, dark: boolean) => (
    <g>
      <rect x={x - 74} y={206} width={148} height={26} fill={dark ? "#1f2937" : "#ffffff"} stroke={TPAL.ink} strokeWidth={2} />
      <rect x={x - 40} y={84} width={80} height={34} rx={6} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2} />
      <T x={x} y={106} size={14.5} bold color={TPAL.blueprint}>
        sensor
      </T>
      <Flecha x1={x - 22} y1={122} x2={x - 4} y2={202} width={3.4} color="#ef4444" head={7} />
      {dark ? <Flecha x1={x + 4} y1={202} x2={x + 10} y2={176} width={1.4} color="#ef4444" head={4} /> : <Flecha x1={x + 4} y1={202} x2={x + 22} y2={122} width={3.4} color="#ef4444" head={7} />}
      <T x={x} y={262} size={15.5} bold color={dark ? TPAL.ink : TPAL.muted}>
        {dark ? "negro; casi no vuelve" : "blanco; vuelve la luz"}
      </T>
      <T x={x} y={62} size={18} bold color={TPAL.accent}>
        {dark ? "1" : "0"}
      </T>
    </g>
  );
  return (
    <Lienzo label="El suelo blanco devuelve la luz infrarroja y el negro la absorbe">
      {() => (
        <>
          {one(120, false)}
          {beat >= 1 && one(358, true)}
        </>
      )}
    </Lienzo>
  );
}

function SidesScene({ beat }: { beat: number }) {
  const dy = [0, 27, -27][beat] ?? 0;
  const left = beat === 1;
  const right = beat === 2;
  return (
    <Lienzo label={beat === 0 ? "Robot centrado: la línea pasa entre los dos sensores" : beat === 1 ? "Robot desviado a la derecha: el sensor izquierdo ve la línea" : "Robot desviado a la izquierda: el sensor derecho ve la línea"}>
      {() => (
        <>
          <rect x={20} y={138} width={440} height={24} fill="#1f2937" />
          <RobotTop x={170} y={150 + dy} k={2.6} left={left} right={right} />
          {beat > 0 && <Flecha x1={330} y1={150 + dy * 1.9} x2={390} y2={150 + dy * 0.75} width={3} color={TPAL.ok} head={7} />}
          <T x={286} y={Math.min(150 + dy - 38, 122)} size={15} bold color={left ? TPAL.warn : TPAL.muted}>
            {left ? "izquierdo; 1" : "izquierdo; 0"}
          </T>
          <T x={286} y={Math.max(150 + dy + 50, 188)} size={15} bold color={right ? TPAL.warn : TPAL.muted}>
            {right ? "derecho; 1" : "derecho; 0"}
          </T>
          <Badge x={240} y={292} text={beat === 0 ? "centrado; avanza" : beat === 1 ? "gira a la izquierda" : "gira a la derecha"} tone={beat === 0 ? "ok" : "accent"} />
        </>
      )}
    </Lienzo>
  );
}

function FinishScene({ beat }: { beat: number }) {
  const both = beat >= 1;
  return (
    <Lienzo label={both ? "Los dos sensores ven la barra negra y el robot se para" : "El robot se acerca a la barra negra del final"}>
      {() => (
        <>
          <rect x={20} y={138} width={350} height={24} fill="#1f2937" />
          <rect x={346} y={80} width={28} height={140} fill="#1f2937" />
          <RobotTop x={both ? 306 : 130} y={150} k={2.6} left={both} right={both} />
          {!both && <Flecha x1={204} y1={150} x2={268} y2={150} width={3.4} color="#86efac" head={8} />}
          <T x={416} y={155} size={15} bold color={TPAL.muted}>
            final
          </T>
          <Badge x={240} y={270} text={both ? "los dos ven negro; para" : "los dos ven blanco; avanza"} tone={both ? "warn" : "ok"} />
        </>
      )}
    </Lienzo>
  );
}

function FollowScene({ state, onChange }: { state: State; onChange: (s: Omit<State, "checked">) => void }) {
  const tested = state.checked;
  const run = tested ? runFollower(state) : null;
  const time = useTrialTime(tested);
  const last = run ? run.trace.length - 1 : 0;
  const at = !run ? 0 : Math.min(last, Math.floor(time * 30));
  const pose = run ? run.trace[at] : { x: 34, y: 226, a: -Math.PI / 2 };
  const c = Math.cos(pose.a);
  const s = Math.sin(pose.a);
  const see = (side: number) => black(pose.x + 13 * c - side * 9 * s, pose.y + 13 * s + side * 9 * c);
  const track = TRACK.map(([x, y]) => `${q(x)},${q(y)}`).join(" ");
  const good = run?.outcome === "bien";
  const followed = run !== null && (good || run.outcome === "pasa");
  const set = (d: Partial<State>) => onChange({ rules: state.rules, speed: state.speed, sel: state.sel, ...d });
  return (
    <Lienzo label={`Seguidor de línea con velocidad ${SPEEDS[state.speed].name}; ${CASES.map((t, k) => `${t}: ${ACTIONS[state.rules[k]]}`).join(", ")}`}>
      {() => (
        <>
          <rect x={6} y={18} width={234} height={240} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.4} />
          <polyline points={track} fill="none" stroke="#1f2937" strokeWidth={10} strokeLinejoin="round" />
          <rect x={BAR.x1} y={BAR.y - 5} width={BAR.x2 - BAR.x1} height={10} fill="#1f2937" />
          {run && <polyline points={run.trace.slice(0, at + 1).map((p) => `${q(p.x)},${q(p.y)}`).join(" ")} fill="none" stroke={good ? "#4ade80" : "#fb923c"} strokeWidth={3} strokeLinejoin="round" />}
          <RobotTop x={pose.x} y={pose.y} angle={(pose.a * 180) / Math.PI} k={0.65} left={see(-1)} right={see(1)} bad={tested && !good} />
          {run && <Badge x={122} y={286} text={{ bien: "llega y se para", quieto: "no arranca", sale: "se sale de la línea", pasa: "no se para al final", atascado: "no llega al final" }[run.outcome]} tone={good ? "ok" : "warn"} />}

          <Caption x={256} y={20} text="Izquierdo; derecho" />
          {CASES.map((t, k) => (
            <Press key={t} label={`caso ${t}: ${ACTIONS[state.rules[k]]}`} pressed={state.sel === k} onPress={() => set({ sel: k })}>
              <rect x={256} y={26 + k * 29} width={208} height={26} rx={6} fill={state.sel === k ? TPAL.accentSoft : "#ffffff"} stroke={state.sel === k ? TPAL.accent : TPAL.panelBorder} strokeWidth={state.sel === k ? 1.6 : 1.1} />
              {[k & 1, k & 2].map((v, i) => (
                <circle key={i} cx={270 + i * 16} cy={39 + k * 29} r={6} fill={v ? "#1f2937" : "#ffffff"} stroke={TPAL.ink} strokeWidth={1.4} />
              ))}
              <T x={300} y={43 + k * 29} size={12} anchor="start" color={TPAL.muted}>
                {t}
              </T>
              <T x={456} y={43 + k * 29} size={12.5} bold anchor="end" color={TPAL.accent}>
                {SHORT[state.rules[k]]}
              </T>
            </Press>
          ))}
          <Caption x={256} y={160} text="Qué hace en ese caso" />
          {ACTIONS.map((a, k) => (
            <Chip key={a} x={256 + k * 53} y={166} w={50} text={SHORT[k]} label={`orden: ${a}`} active={state.rules[state.sel] === k} onPress={() => set({ rules: state.rules.map((v, i) => (i === state.sel ? k : v)) })} />
          ))}
          <Caption x={256} y={210} text="Velocidad" />
          {SPEEDS.map((v, k) => (
            <Chip key={v.name} x={256 + k * 70} y={216} w={66} text={v.name} label={`velocidad ${v.name}`} active={state.speed === k} onPress={() => set({ speed: k })} />
          ))}
          <SpecRow x={256} y={252} w={208} label="sigue toda la línea" value={tested ? (followed ? "sí" : "no") : "sin probar"} status={!tested ? "pending" : followed ? "ok" : "fail"} />
          <SpecRow x={256} y={279} w={208} label="se para en la barra" value={!tested || !followed ? "sin probar" : good ? "sí" : "no"} status={!tested || !followed ? "pending" : good ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L41SeguidorLinea() {
  const [state, setState] = useNotebookState("tec3-41", INITIAL, validate);
  const result = state.checked ? checkFollower(state) : null;
  const pages: NotebookPage[] = [
    { title: "Ver una línea con luz", beats: 2, tutor: { say: ["El sensor lleva su propia luz, aunque es infrarroja y no se ve."], doubts: [{ id: "sol", label: "¿Le molesta el sol?", message: "Sí. El sol también trae luz infrarroja, y por eso hay que ajustar el sensor en el sitio donde va a funcionar." }] } },
    { title: "Un sensor a cada lado", beats: 3, tutor: { say: ["La regla es siempre la misma: girar hacia el lado que ve la línea."] } },
    { title: "Reconocer el final", beats: 2, tutor: { say: ["Con dos sensores hay 2² = 4 casos. El programa debe responder a los cuatro."] } },
    { title: "Programa el seguidor de línea", done: result?.ok === true, tutor: { say: ["Rellena los cuatro casos y mira por dónde se sale el robot."], doubts: [{ id: "pista", label: "Dame una pista", message: "Empieza por «blanco; blanco», que es ir centrado. Si las reglas son correctas y aun así se sale, baja la velocidad." }] } },
  ];
  return (
    <Notebook lessonId="tec3-41" title="El robot seguidor de línea" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; sensor infrarrojo"
              title="Ver una línea con luz"
              beat={beat}
              steps={[
                <p key="a">El robot lleva debajo un <strong>sensor infrarrojo</strong>, que emite luz y mide la que vuelve. El suelo blanco la refleja: lee 0.</p>,
                <p key="b">La línea negra absorbe casi toda la luz. Como apenas vuelve, lee 1.</p>,
              ]}
            >
              <InfraredScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; corregir el rumbo"
              title="Un sensor a cada lado"
              beat={beat}
              steps={[
                <p key="a">Con dos sensores, la línea pasa entre ellos. Si los dos ven blanco, el robot va <strong>centrado</strong> y avanza.</p>,
                <p key="b">Si el izquierdo ve la línea, el robot se ha ido a la derecha. Gira a la izquierda.</p>,
                <p key="c">Si la ve el derecho, ocurre lo contrario y gira a la derecha.</p>,
              ]}
            >
              <SidesScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; cuarto caso"
              title="Reconocer el final"
              beat={beat}
              steps={[
                <p key="a">Una barra atravesada marca el final. Mientras no llega, el robot sigue avanzando.</p>,
                <div key="b">
                  <p>Sobre la barra, los dos sensores ven negro a la vez y el programa ordena <strong>parar</strong>.</p>
                  <Note tone="blue">En otros robots, este caso indica un cruce de caminos.</Note>
                </div>,
              ]}
            >
              <FinishScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="programar un robot"
            title="Programa el seguidor de línea"
            lead={<>El robot debe seguir la línea en todas las curvas y pararse en la barra final.</>}
            hint="Elige un caso y la orden que le corresponde. Después ajusta la velocidad."
            action="Soltar el robot"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <FollowScene state={state} onChange={(f) => setState((s) => ({ ...f, checked: s.checked && f.rules === s.rules && f.speed === s.speed }))} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}

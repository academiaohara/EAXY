"use client";

import { useReducedMotion } from "@/lib/lesson/stage/use-reduced-motion";
import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, ForceArrow, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Gear } from "../tec1/mecanismos";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, Turn, index } from "./hoja";
import { Worm } from "./mecanica";
import { Caption, SpecRow, TrayCard, n } from "./piezas";

/** Tecnología 3.º ESO · 03 Mecanismos y máquinas · 2. Tornillo sin fin y corona. */

export const MOTOR_RPM = 1500;
export const MOTOR_TORQUE = 0.5;
/** Peso que cuelga del tambor, en N. */
export const LOAD = 200;
export const MIN_SPEED = 0.1;
export const CROWNS = [20, 30, 40, 60] as const;
/** Entradas del tornillo, rendimiento orientativo y si retiene la carga con el motor parado. */
export const WORMS = [
  { starts: 1, eta: 0.4, holds: true },
  { starts: 2, eta: 0.55, holds: false },
  { starts: 4, eta: 0.7, holds: false },
] as const;
/** Radio del tambor, en mm. */
export const DRUMS = [20, 40] as const;

export type Winch = { crown: number; worm: number; drum: number };

export const ratio = (w: Winch) => CROWNS[w.crown] / WORMS[w.worm].starts;
export const crownRpm = (w: Winch) => MOTOR_RPM / ratio(w);
export const crownTorque = (w: Winch) => Math.round(MOTOR_TORQUE * ratio(w) * WORMS[w.worm].eta * 100) / 100;
export const loadTorque = (w: Winch) => (LOAD * DRUMS[w.drum]) / 1000;
/** Velocidad de la carga, en m/s. */
export const liftSpeed = (w: Winch) => Math.round(((crownRpm(w) * 2 * Math.PI * DRUMS[w.drum]) / 60000) * 1000) / 1000;
export type WinchOutcome = "calado" | "lento" | "cae" | "bien";
export function runWinch(w: Winch): WinchOutcome {
  if (crownTorque(w) < loadTorque(w)) return "calado";
  if (!WORMS[w.worm].holds) return "cae";
  return liftSpeed(w) < MIN_SPEED ? "lento" : "bien";
}

export function checkWinch(w: Winch) {
  const out = runWinch(w);
  const torque = `${n(crownTorque(w))} N·m`;
  if (out === "calado") return { ok: false, message: `El motor se cala: la corona da ${torque} y la carga pide ${n(loadTorque(w))} N·m. Aumenta la reducción o usa un tambor menor.` };
  if (out === "cae") return { ok: false, message: `La carga sube, pero al parar el motor vuelve a bajar: con ${WORMS[w.worm].starts} entradas el filete está muy inclinado y la corona arrastra al tornillo.` };
  if (out === "lento") return { ok: false, message: `Sube y se sostiene, pero a ${n(liftSpeed(w), 3)} m/s, menos de ${n(MIN_SPEED)}. Sobra reducción o falta tambor.` };
  return { ok: true, message: `La carga sube a ${n(liftSpeed(w), 3)} m/s con ${torque} en la corona y se queda quieta al parar el motor.` };
}

type State = Winch & { checked: boolean };
const INITIAL: State = { crown: 0, worm: 2, drum: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { crown: index(s.crown, 4, 0), worm: index(s.worm, 3, 2), drum: index(s.drum, 2, 1), checked: s.checked === true };
};

function ToothScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  const turns = t * 0.5;
  const pitch = Math.PI * 5;
  return (
    <Lienzo label="Un tornillo sin fin de una entrada mueve una corona de 30 dientes">
      {(id) => (
        <>
          <Gear cx={200} cy={190} z={30} m={5} angle={(turns * 2 * Math.PI) / 30} color={TPAL.accent} />
          <Worm id={id} x={140} y={96} w={120} h={30} pitch={pitch} shift={turns * pitch} />
          <T x={200} y={66} size={14} bold color={TPAL.blueprint}>
            tornillo; 1 entrada
          </T>
          <T x={62} y={184} size={14} bold color={TPAL.accent}>
            corona
          </T>
          <T x={62} y={202} size={14} bold color={TPAL.accent}>
            30 dientes
          </T>
          {beat >= 1 && <Badge x={388} y={96} text="1 vuelta" tone="blue" />}
          {beat >= 1 && <Badge x={388} y={190} text="avanza 1 diente" tone="accent" />}
          {beat >= 2 && <Badge x={200} y={300} text="1500 rpm entran; 50 rpm salen" tone="ok" />}
        </>
      )}
    </Lienzo>
  );
}

function TorqueScene({ beat }: { beat: number }) {
  const bars = [
    { name: "motor", v: 0.5, c: "#93c5fd", at: 0 },
    { name: "si no hubiera roce", v: 15, c: "#e2e8f0", at: 1 },
    { name: "corona real", v: 6, c: "#4ade80", at: 2 },
  ];
  return (
    <Lienzo label="Par del motor, par ideal de la corona y par real con un rendimiento del 40 por ciento">
      {() => (
        <>
          <line x1={50} x2={430} y1={250} y2={250} stroke={TPAL.ink} strokeWidth={1.4} />
          {bars.map((b, k) =>
            beat >= b.at ? (
              <g key={b.name}>
                <rect x={80 + k * 120} y={q(250 - b.v * 12)} width={76} height={q(b.v * 12)} fill={b.c} stroke={TPAL.ink} strokeWidth={1} strokeDasharray={k === 1 ? "5 4" : undefined} />
                <T x={118 + k * 120} y={240 - b.v * 12} size={15} bold>
                  {`${n(b.v)} N·m`}
                </T>
                <T x={118 + k * 120} y={270} size={12.5} color={TPAL.muted}>
                  {b.name}
                </T>
              </g>
            ) : null,
          )}
          {beat >= 2 && <Badge x={240} y={300} text="el 60 % se pierde en calor" tone="warn" />}
        </>
      )}
    </Lienzo>
  );
}

function LockScene({ beat }: { beat: number }) {
  const cases = [
    { x: 118, starts: 1, title: "1 entrada", text: "la corona se bloquea", tone: "ok" as const },
    { x: 362, starts: 4, title: "4 entradas", text: "la corona lo arrastra", tone: "warn" as const },
  ];
  return (
    <Lienzo label="Con una entrada la corona no mueve al tornillo; con cuatro entradas sí">
      {(id) =>
        cases.map((c, k) =>
          beat >= k ? (
            <g key={c.x}>
              <T x={c.x} y={40} size={15} bold color={TPAL.blueprintDark}>
                {c.title}
              </T>
              <Gear cx={c.x} cy={176} z={24} m={5} color={TPAL.accent} />
              <Worm id={id} x={c.x - 50} y={98} w={100} h={30} pitch={16} starts={c.starts} />
              <Turn cx={c.x} cy={176} r={34} from={-150} to={-30} color={TPAL.warn} />
              <ForceArrow x1={c.x + 78} y1={176} x2={c.x + 78} y2={216} color={TPAL.warn} />
              <Badge x={c.x} y={270} text={c.text} tone={c.tone} />
            </g>
          ) : null,
        )
      }
    </Lienzo>
  );
}

function UsesScene({ beat }: { beat: number }) {
  const uses = [
    { name: "Clavija de guitarra", why: "la cuerda no se afloja" },
    { name: "Elevador", why: "la carga no se cae" },
    { name: "Telescopio", why: "gira muy poco a poco" },
  ];
  return (
    <Lienzo label="Tres usos del tornillo sin fin: clavija de guitarra, elevador y telescopio">
      {(id) => (
        <>
          {uses.map((u, k) => (
            <g key={u.name} opacity={beat >= k ? 1 : 0.12}>
              <rect x={16} y={22 + k * 96} width={448} height={82} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
              <T x={186} y={58 + k * 96} size={16} bold anchor="start">
                {u.name}
              </T>
              <T x={186} y={82 + k * 96} size={13} anchor="start" color={TPAL.ok}>
                {u.why}
              </T>
            </g>
          ))}
          <g opacity={beat >= 0 ? 1 : 0.12}>
            <Gear cx={96} cy={74} z={14} m={3} color={TPAL.copperDark} />
            <line x1={96} y1={74} x2={160} y2={92} stroke={TPAL.steelStroke} strokeWidth={1.6} />
            <Worm id={id} x={70} y={44} w={52} h={14} pitch={8} />
            <ellipse cx={38} cy={44} rx={9} ry={13} fill={TPAL.steelMid} stroke={TPAL.steelStroke} />
          </g>
          <g opacity={beat >= 1 ? 1 : 0.12}>
            <Gear cx={84} cy={166} z={14} m={3} color={TPAL.accent} />
            <Worm id={id} x={58} y={136} w={52} h={14} pitch={8} />
            <line x1={105} x2={105} y1={166} y2={182} stroke={TPAL.ink} strokeWidth={1.6} />
            <rect x={96} y={180} width={18} height={14} fill={`url(#${id}-wood)`} stroke={TPAL.woodStroke} />
          </g>
          <g opacity={beat >= 2 ? 1 : 0.12}>
            <Gear cx={76} cy={266} z={14} m={3} color={TPAL.blueprint} />
            <Worm id={id} x={50} y={290} w={52} h={9} pitch={8} />
            <rect x={56} y={236} width={92} height={18} rx={3} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} transform="rotate(-14 76 250)" />
          </g>
        </>
      )}
    </Lienzo>
  );
}

function WinchScene({ state, onChange }: { state: State; onChange: (w: Winch) => void }) {
  const reduced = useReducedMotion();
  const tested = state.checked;
  const out = runWinch(state);
  const z = CROWNS[state.crown];
  const worm = WORMS[state.worm];
  const m = 104 / 60;
  const r = (z * m) / 2;
  const cy = 60 + r;
  const dr = DRUMS[state.drum] * 0.36;
  const cx = 120;
  const moving = tested && (out === "bien" || out === "lento");
  const loadY = !tested ? 226 : out === "calado" ? 226 : out === "cae" ? 244 : 186;
  const dy = loadY - 226;
  const set = (d: Partial<Winch>) => onChange({ crown: state.crown, worm: state.worm, drum: state.drum, ...d });
  const text = { calado: "el motor se cala", cae: "la carga vuelve a bajar", lento: "sube demasiado lento", bien: "sube y se sostiene" }[out];
  return (
    <Lienzo label={`Torno con tornillo de ${worm.starts} entradas, corona de ${z} dientes y tambor de ${DRUMS[state.drum]} mm`}>
      {(id) => (
        <>
          <rect x={22} y={32} width={46} height={26} rx={4} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
          <T x={45} y={24} size={12} bold color={TPAL.muted}>
            motor
          </T>
          <Gear cx={cx} cy={cy} z={z} m={m} color={TPAL.accent} />
          <Worm id={id} x={86} y={45} w={68} h={24} pitch={11} starts={worm.starts} />
          <circle cx={cx} cy={cy} r={q(dr)} fill={`url(#${id}-copper)`} stroke={TPAL.copperDark} strokeWidth={1.4} />
          <line x1={q(cx + dr)} x2={q(cx + dr)} y1={q(cy)} y2={q(226 + dy)} stroke={TPAL.ink} strokeWidth={1.8} />
          <g style={{ transform: `translateY(${dy}px)`, transition: reduced ? "none" : "transform 0.7s ease-in-out" }}>
            <rect x={q(cx + dr - 28)} y={226} width={56} height={30} rx={3} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
            <T x={cx + dr} y={246} size={12.5} bold color="#ffffff">
              {`${LOAD} N`}
            </T>
          </g>
          {tested && out !== "calado" && <ForceArrow x1={cx + dr + 44} y1={out === "cae" ? 226 : 214} x2={cx + dr + 44} y2={out === "cae" ? 256 : 184} color={moving ? TPAL.ok : TPAL.warn} />}
          {tested && <Badge x={118} y={300} text={text} tone={out === "bien" ? "ok" : "warn"} />}

          <Caption x={244} y={22} text="Tornillo" />
          {WORMS.map((x, k) => (
            <TrayCard key={x.starts} x={244} y={28 + k * 33} w={220} h={30} title={x.starts === 1 ? "1 entrada" : `${x.starts} entradas`} sub={`rendimiento ${Math.round(x.eta * 100)} %`} swatch={["#bfdbfe", "#60a5fa", "#1d4ed8"][k]} active={state.worm === k} label={`tornillo: ${x.starts} ${x.starts === 1 ? "entrada" : "entradas"}`} onPress={() => set({ worm: k })} />
          ))}
          <Caption x={244} y={144} text="Dientes de la corona" />
          {CROWNS.map((v, k) => (
            <Chip key={v} x={244 + k * 56} y={150} w={52} text={String(v)} label={`corona: ${v} dientes`} active={state.crown === k} onPress={() => set({ crown: k })} />
          ))}
          <T x={244} y={194} size={11} bold anchor="start" color={TPAL.muted}>
            radio del tambor; mm
          </T>
          {DRUMS.map((v, k) => (
            <Chip key={v} x={244 + k * 112} y={200} w={108} text={String(v)} label={`tambor: ${v} mm de radio`} active={state.drum === k} onPress={() => set({ drum: k })} />
          ))}
          <SpecRow x={244} y={234} w={220} label={`levanta ${LOAD} N`} value={tested ? `${n(crownTorque(state))} de ${n(loadTorque(state))} N·m` : "sin probar"} status={!tested ? "pending" : out === "calado" ? "fail" : "ok"} />
          <SpecRow x={244} y={260} w={220} label={`sube a ${n(MIN_SPEED)} m/s o más`} value={tested ? (out === "calado" ? "parado" : n(liftSpeed(state), 3)) : "sin probar"} status={!tested ? "pending" : out !== "calado" && liftSpeed(state) >= MIN_SPEED ? "ok" : "fail"} />
          <SpecRow x={244} y={286} w={220} label="se sostiene sin motor" value={tested ? (worm.holds ? "sí" : "no") : "sin probar"} status={!tested ? "pending" : worm.holds ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L14SinFinCorona() {
  const [state, setState] = useNotebookState("tec3-14", INITIAL, validate);
  const result = state.checked ? checkWinch(state) : null;
  const pages: NotebookPage[] = [
    {
      title: "Un diente por vuelta",
      beats: 3,
      tutor: { say: ["El tornillo no tiene dientes: tiene un filete que empuja a la corona mientras gira."], doubts: [{ id: "entradas", label: "¿Qué es una entrada?", message: "Cada filete que empieza en la punta del tornillo. Con dos entradas hay dos filetes y la corona avanza dos dientes por vuelta." }] },
    },
    {
      title: "Mucho par, con pérdidas",
      beats: 3,
      tutor: { say: ["El filete resbala sobre los dientes todo el tiempo. Ese roce calienta el mecanismo."], doubts: [{ id: "par", label: "¿Qué era el par?", message: "Lo que hace girar un eje: la fuerza por su distancia al centro. Se mide en N·m." }] },
    },
    { title: "La corona no mueve al tornillo", beats: 2, tutor: { say: ["Es como una rampa: si es muy suave, el rozamiento impide que la carga baje sola."] } },
    { title: "Dónde se aprovecha", beats: 3, tutor: { say: ["Busca casos que necesiten ir despacio, tener mucha fuerza o quedarse quietos."] } },
    {
      title: "Construye un torno que no suelte",
      done: result?.ok === true,
      tutor: { say: ["Hay tres exigencias a la vez: fuerza, velocidad y que la carga no baje al parar."], doubts: [{ id: "pista", label: "Dame una pista", message: "Elige primero el tornillo que retiene la carga. Un tambor grande sube más deprisa, pero pide más par." }] },
    },
  ];
  return (
    <Notebook lessonId="tec3-14" title="Tornillo sin fin y corona" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; reducción"
              title="Un diente por vuelta"
              beat={beat}
              steps={[
                <p key="a">Un <strong>tornillo sin fin</strong> empuja los dientes de una rueda, la <strong>corona</strong>. Los ejes se cruzan a 90°.</p>,
                <div key="b">
                  <p>Con una entrada, cada vuelta del tornillo hace avanzar un solo diente:</p>
                  <Formula tex={String.raw`i = \dfrac{\text{dientes}}{\text{entradas}} = \dfrac{30}{1} = 30`} />
                </div>,
                <p key="c">Con dos engranajes harían falta varias etapas para reducir tanto. Aquí basta una pareja.</p>,
              ]}
            >
              <ToothScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; par"
              title="Mucho par, con pérdidas"
              beat={beat}
              steps={[
                <p key="a">Un motor pequeño da 0,5 N·m.</p>,
                <p key="b">Al reducir 30 veces la velocidad, el par podría llegar a 15 N·m.</p>,
                <div key="c">
                  <p>El roce del filete se queda una parte. Con un rendimiento η del 40 %:</p>
                  <Formula tex={String.raw`M_2 = M_1 \cdot i \cdot \eta = 0{,}5 \cdot 30 \cdot 0{,}4 = 6\ \text{N·m}`} />
                </div>,
              ]}
            >
              <TorqueScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; autobloqueo"
              title="La corona no mueve al tornillo"
              beat={beat}
              steps={[
                <p key="a">Con una entrada, el filete apenas está inclinado. Si la carga tira de la corona, el rozamiento la bloquea: es el <strong>autobloqueo</strong>.</p>,
                <div key="b">
                  <p>Con cuatro entradas, el filete se inclina más. Rinde mejor, pero la carga puede mover el tornillo hacia atrás.</p>
                  <Note tone="blue">En una máquina que eleva personas se añade siempre un freno: el autobloqueo no basta.</Note>
                </div>,
              ]}
            >
              <LockScene beat={beat} />
            </TheorySheet>
          );
        if (page === 3)
          return (
            <TheorySheet
              eyebrow="Explicar; aplicaciones"
              title="Dónde se aprovecha"
              beat={beat}
              steps={[
                <p key="a">En una <strong>clavija de guitarra</strong>, la cuerda tira fuerte, pero no consigue desenrollarse.</p>,
                <p key="b">En un <strong>elevador</strong>, la reducción da fuerza y el autobloqueo ayuda a sostener la carga.</p>,
                <p key="c">En un <strong>telescopio</strong>, una vuelta entera del mando gira el tubo unos pocos grados.</p>,
              ]}
            >
              <UsesScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="reducir"
            title="Construye un torno que no suelte"
            lead={<>Levanta {LOAD} N a {n(MIN_SPEED)} m/s como mínimo. Al parar el motor, la carga debe quedarse quieta.</>}
            hint={`Elige tornillo, corona y tambor en el dibujo. El motor gira a ${MOTOR_RPM} rpm y da ${n(MOTOR_TORQUE)} N·m.`}
            action="Subir y parar"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <WinchScene state={state} onChange={(w) => setState({ ...w, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}

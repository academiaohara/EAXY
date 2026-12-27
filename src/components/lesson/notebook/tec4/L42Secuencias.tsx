"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, Press, SpecRow } from "../tec3/piezas";
import { Caja } from "./control";
import { mark } from "./fila";

/** Tecnología 4.º ESO · 06 Automatización y robótica · 5. Programación de automatismos: secuencias. */

export const STEPS = ["sujetar", "bajar broca", "subir broca", "soltar", "expulsar"] as const;
/** Cuándo termina «bajar broca». */
export const ENDS = ["1 s", "2 s", "sensor abajo"] as const;
/** Tablas de la prueba, en mm. La broca baja 20 mm por segundo. */
export const BOARDS = [20, 40] as const;
const DRILL_SPEED = 20;
export type Program = { seq: number[]; end: number };
export type Fault = "incompleta" | "suelta" | "corta" | "mesa" | "broca dentro" | "sujeta" | null;

/** Ejecuta las etapas en orden con una tabla y devuelve el primer fallo y la etapa en que ocurre. */
export function runBoard(p: Program, board: number): { fault: Fault; at: number } {
  if (p.seq.length < STEPS.length) return { fault: "incompleta", at: p.seq.length };
  let held = false;
  let depth = 0;
  let drilled = 0;
  for (let k = 0; k < p.seq.length; k += 1) {
    const step = p.seq[k];
    if (step === 0) held = true;
    if (step === 1) {
      if (!held) return { fault: "suelta", at: k };
      depth = p.end === 2 ? board : DRILL_SPEED * (p.end + 1);
      drilled = Math.max(drilled, depth);
      if (depth > board) return { fault: "mesa", at: k };
    }
    if (step === 2) depth = 0;
    if (step === 3) {
      if (depth > 0) return { fault: "broca dentro", at: k };
      held = false;
    }
    if (step === 4) {
      if (depth > 0) return { fault: "broca dentro", at: k };
      if (held) return { fault: "sujeta", at: k };
      if (drilled < board) return { fault: "corta", at: k };
    }
  }
  return { fault: null, at: -1 };
}
const MESSAGES: Record<Exclude<Fault, null>, string> = {
  incompleta: "Faltan etapas. Coloca las cinco antes de arrancar.",
  suelta: "La broca baja y la tabla está suelta: la hace girar y sale despedida. Falta sujetarla antes.",
  corta: "Sale una tabla sin el agujero completo. La broca tiene que atravesarla antes de expulsarla.",
  mesa: "La tabla fina ya estaba atravesada y la broca sigue bajando hasta la mesa. El tiempo no sabe cuánto mide la tabla.",
  "broca dentro": "La tabla se mueve con la broca todavía dentro y la broca se parte. Tiene que subir antes.",
  sujeta: "El expulsor empuja una tabla que sigue sujeta por la mordaza. Suéltala antes.",
};
export const firstFault = (p: Program) => BOARDS.map((b) => ({ board: b, ...runBoard(p, b) })).find((r) => r.fault !== null) ?? null;

export function checkProgram(p: Program) {
  const bad = firstFault(p);
  if (bad?.fault) return { ok: false, message: MESSAGES[bad.fault] };
  return { ok: true, message: "Las dos tablas salen taladradas. La broca no pasa a subir hasta que el sensor confirma que ha llegado abajo." };
}

type State = Program & { checked: boolean };
const INITIAL: State = { seq: [], end: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const seq = Array.isArray(s.seq) ? s.seq.filter((v, k, all) => index(v, STEPS.length, -1) >= 0 && all.indexOf(v) === k) : [];
  return { seq, end: index(s.end, 3, 0), checked: s.checked === true };
};

const MACHINE = [
  { name: "reposo", go: "marcha" },
  { name: "avanza la cinta", go: "bote en su sitio" },
  { name: "llena el bote", go: "bote lleno" },
];

function StagesScene({ beat }: { beat: number }) {
  const t = useLiveClock(beat >= 1, 1);
  const on = beat >= 1 ? Math.floor(t / 1.4) % 3 : 0;
  return (
    <Lienzo label={beat === 0 ? "Tres etapas de una llenadora de botes" : "Entre las etapas hay transiciones: marcha, bote en su sitio y bote lleno"}>
      {() => (
        <>
          {MACHINE.map((m, k) => {
            const y = 50 + k * 92;
            return (
              <g key={m.name}>
                <Caja x={190} y={y} w={170} h={44} size={18} text={m.name} color={beat >= 1 && on === k ? TPAL.ok : TPAL.blueprint} fill={beat >= 1 && on === k ? TPAL.okSoft : TPAL.blueprintSoft} />
                {k < 2 && <path d={`M190,${y + 22} V${y + 70}`} stroke={TPAL.ink} strokeWidth={2.2} />}
                {beat >= 1 && k < 2 && (
                  <g>
                    <path d={`M172,${y + 46} H208`} stroke={TPAL.copperMid} strokeWidth={4} />
                    <T x={222} y={y + 52} size={17} bold anchor="start" color={TPAL.copperDark}>
                      {m.go}
                    </T>
                  </g>
                )}
              </g>
            );
          })}
          <path d="M190,256 V284 H60 V50 H84" fill="none" stroke={TPAL.ink} strokeWidth={2.2} />
          <Flecha x1={76} y1={50} x2={102} y2={50} width={2.2} head={7} />
          {beat >= 1 && (
            <g>
              <path d="M126,274 V294" stroke={TPAL.copperMid} strokeWidth={4} />
              <T x={144} y={311} size={17} bold anchor="start" color={TPAL.copperDark}>
                bote lleno
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function EndScene({ beat }: { beat: number }) {
  const full = beat >= 1;
  return (
    <Lienzo label={full ? "Un sensor de nivel cierra la válvula cuando el bote está lleno" : "Con un tiempo fijo, el bote grande queda a medias"}>
      {() => (
        <>
          {[
            { x: 90, w: 70, h: 90, fill: 74 },
            { x: 270, w: 100, h: 130, fill: full ? 114 : 52 },
          ].map((b, k) => (
            <g key={b.x}>
              <path d={`M${b.x},${230 - b.h} V230 H${b.x + b.w} V${230 - b.h}`} fill="none" stroke={TPAL.steelStroke} strokeWidth={3} strokeLinejoin="round" />
              <rect x={b.x + 2} y={228 - b.fill} width={b.w - 4} height={b.fill} fill={TPAL.water} fillOpacity={0.4} />
              <rect x={b.x + b.w / 2 - 9} y={40} width={18} height={26} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.8} />
              {full && <rect x={b.x + b.w + 6} y={228 - b.fill - 5} width={16} height={10} rx={2} fill={TPAL.ok} />}
              <T x={b.x + b.w / 2} y={262} size={17} bold color={k === 1 && !full ? TPAL.warn : TPAL.ok}>
                {k === 1 && !full ? "a medias" : "lleno"}
              </T>
            </g>
          ))}
          <T x={232} y={300} size={18} bold color={full ? TPAL.ok : TPAL.warn}>
            {full ? "corta cuando avisa el sensor" : "corta a los 3 segundos"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function SafeScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "La taladradora solo baja si la cinta está parada" : "El pulsador de emergencia corta la salida del motor"}>
      {() => (
        <>
          <Caja x={110} y={90} w={150} text="cinta parada" size={17} color={TPAL.ok} fill={TPAL.okSoft} />
          <Caja x={110} y={170} w={150} text="orden de bajar" size={17} />
          <path d="M185,90 H226 V116 H244 M185,170 H226 V144 H244" fill="none" stroke={TPAL.ink} strokeWidth={2.2} />
          <Caja x={272} y={130} w={56} h={52} text="Y" size={22} color={TPAL.accent} fill={TPAL.accentSoft} />
          <Flecha x1={300} y1={130} x2={362} y2={130} width={2.2} head={7} />
          <Caja x={406} y={130} w={86} text="broca" size={17} color={beat >= 1 ? TPAL.warn : TPAL.blueprint} fill={beat >= 1 ? TPAL.warnSoft : TPAL.blueprintSoft} />
          {beat >= 1 && (
            <g>
              <circle cx={332} cy={236} r={26} fill="#fde047" stroke={TPAL.ink} strokeWidth={2} />
              <circle cx={332} cy={236} r={17} fill="#dc2626" stroke={TPAL.ink} strokeWidth={2} />
              <path d="M332,208 V142" stroke={TPAL.warn} strokeWidth={2.4} />
              <path d="M323,121 L341,139 M341,121 L323,139" stroke={TPAL.warn} strokeWidth={3.6} strokeLinecap="round" />
              <T x={332} y={284} size={17} bold color={TPAL.warn}>
                parada de emergencia
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function DrillScene({ state, onChange }: { state: State; onChange: (p: Program) => void }) {
  const p: Program = { seq: state.seq, end: state.end };
  const tested = state.checked;
  const res = checkProgram(p);
  const bad = firstFault(p);
  const t = useLiveClock(tested && res.ok, 1);
  const stage = Math.floor(t / 0.9) % 5;
  const board = BOARDS[Math.floor(t / 4.5) % 2] === 20 ? 14 : 28;
  // Con fallo, el dibujo se queda en la etapa que lo provoca.
  const crash = tested && !res.ok && bad ? bad.fault : null;
  const thick = crash === "mesa" ? 14 : board;
  const down = crash === "suelta" || crash === "mesa" || crash === "broca dentro" || (tested && res.ok && stage === 1);
  const held = tested && res.ok ? stage >= 0 && stage <= 2 : crash !== null && crash !== "suelta" && crash !== "incompleta";
  const out = tested && res.ok && stage === 4 ? 40 : 0;
  const top = 176 - thick;
  const tip = down ? (crash === "mesa" ? 186 : crash === "suelta" ? top + 4 : 176) : 118;
  return (
    <Lienzo label={`Taladradora automática con ${p.seq.length} etapas colocadas`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Taladradora automática" />
          <rect x={30} y={34} width={18} height={148} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.8} />
          <rect x={30} y={34} width={122} height={16} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.8} />
          <rect x={108} y={q(tip - 72)} width={34} height={34} rx={3} fill={TPAL.blueprint} stroke={TPAL.ink} strokeWidth={1.6} />
          <path d={`M125,50 V${q(tip - 72)}`} stroke={TPAL.steelStroke} strokeWidth={6} />
          <path d={`M120,${q(tip - 38)} H130 V${q(tip - 5)} L125,${q(tip)} L120,${q(tip - 5)} Z`} fill={TPAL.steelDark} stroke={TPAL.ink} strokeWidth={1.3} />
          <g transform={`translate(${out} 0)${crash === "suelta" ? " rotate(-14 125 170)" : ""}`}>
            <rect x={84} y={top} width={82} height={thick} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={1.8} fillOpacity={0.8} />
          </g>
          <rect x={24} y={176} width={200} height={12} rx={2} fill={TPAL.steelStroke} />
          <rect x={held ? 68 : 54} y={150} width={14} height={26} fill={TPAL.copperMid} stroke={TPAL.ink} strokeWidth={1.4} />
          <T x={62} y={208} size={12} bold color={TPAL.copperDark}>
            mordaza
          </T>
          <T x={184} y={208} size={12} bold color={TPAL.woodStroke}>
            tabla
          </T>
          {tested && <Badge x={125} y={236} text={res.ok ? "dos tablas perfectas" : bad?.fault === "incompleta" ? "faltan etapas" : `falla en la etapa ${(bad?.at ?? 0) + 1}`} tone={res.ok ? "ok" : "warn"} />}
          <Caption x={14} y={264} text="«Bajar broca» termina" />
          {ENDS.map((e, k) => (
            <Chip key={e} x={[14, 72, 130][k]} y={270} w={[54, 54, 100][k]} text={e} label={`bajar termina: ${e}`} active={p.end === k} onPress={() => onChange({ ...p, end: k })} />
          ))}

          <Caption x={256} y={20} text="Programa; pulsa para quitar" />
          {STEPS.map((_, k) => {
            const step = p.seq[k];
            const y = 26 + k * 28;
            const wrong = tested && bad?.at === k;
            if (step === undefined)
              return (
                <g key={k}>
                  <rect x={256} y={y} width={208} height={24} rx={6} fill="none" stroke={wrong ? TPAL.warn : TPAL.steelDark} strokeWidth={1.3} strokeDasharray="5 4" />
                  <T x={270} y={y + 16} size={11} bold color={TPAL.muted}>
                    {String(k + 1)}
                  </T>
                </g>
              );
            return (
              <Press key={k} label={`quitar etapa ${k + 1}: ${STEPS[step]}`} onPress={() => onChange({ ...p, seq: p.seq.filter((_, i) => i !== k) })}>
                <rect x={256} y={y} width={208} height={24} rx={6} fill={wrong ? TPAL.warnSoft : tested && res.ok ? TPAL.okSoft : TPAL.blueprintSoft} stroke={wrong ? TPAL.warn : tested && res.ok ? TPAL.ok : TPAL.blueprint} strokeWidth={1.6} />
                <T x={270} y={y + 16} size={11} bold color={TPAL.muted}>
                  {String(k + 1)}
                </T>
                <T x={360} y={y + 17} size={12.5} bold color={wrong ? TPAL.warn : TPAL.blueprintDark}>
                  {STEPS[step]}
                </T>
              </Press>
            );
          })}
          <Caption x={256} y={184} text="Etapas; pulsa para añadir" />
          {STEPS.map((s, k) => {
            const used = p.seq.includes(k);
            const x = 256 + (k % 2) * 106;
            const y = 190 + Math.floor(k / 2) * 28;
            return (
              <Press key={s} label={`añadir: ${s}`} disabled={used} onPress={() => onChange({ ...p, seq: [...p.seq, k] })}>
                <rect x={x} y={y} width={102} height={24} rx={6} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.4} />
                <T x={x + 51} y={y + 16} size={12} bold color={TPAL.accent}>
                  {s}
                </T>
              </Press>
            );
          })}
          <SpecRow x={256} y={282} w={208} label="tablas de 20 y 40 mm" value={!tested ? "sin probar" : res.ok ? "bien" : "mal"} status={mark(tested, res.ok)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L42Secuencias() {
  const [state, setState] = useNotebookState("tec4-42", INITIAL, validate);
  const result = state.checked ? checkProgram(state) : null;
  const pages: NotebookPage[] = [
    { title: "Etapas y transiciones", beats: 2, tutor: { say: ["Una etapa hace algo; una transición espera una señal."], doubts: [{ id: "grafcet", label: "¿Tiene nombre este dibujo?", message: "Se llama GRAFCET y está normalizado. El mismo automatismo se puede programar en un PLC, en C++ o en Python." }] } },
    { title: "Mejor una señal que un tiempo", beats: 2, tutor: { say: ["El tiempo supone que todo va bien; el sensor lo comprueba."], doubts: [{ id: "tiempos", label: "¿Nunca se usan tiempos?", message: "Sí, cuando no hay nada que medir: dejar secar una pintura, por ejemplo." }] } },
    { title: "Impedir lo peligroso", beats: 2, tutor: { say: ["Prueba la secuencia etapa a etapa antes de dejarla en marcha."] } },
    { title: "Programa una taladradora", done: result?.ok === true, tutor: { say: ["Antes de cada etapa, piensa en cómo está la tabla y dónde está la broca."], doubts: [{ id: "pista", label: "Dame una pista", message: "Las dos tablas tienen grosores distintos. ¿Qué puede saber cuándo está atravesada cada una?" }] } },
  ];
  return (
    <Notebook lessonId="tec4-42" title="Programar una secuencia" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; máquina de estados"
              title="Etapas y transiciones"
              beat={beat}
              steps={[
                <p key="a">Una máquina automática trabaja por <strong>etapas</strong>. En cada momento solo hay una activa y ella decide qué motores funcionan.</p>,
                <p key="b">Para cambiar de etapa se tiene que cumplir una <strong>transición</strong>: una señal que confirma que ya se puede seguir.</p>,
              ]}
            >
              <StagesScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; transiciones"
              title="Mejor una señal que un tiempo"
              beat={beat}
              steps={[
                <p key="a">Esta llenadora corta a los 3&nbsp;s. Va bien con el bote pequeño, pero el grande queda a medias.</p>,
                <p key="b">Con un <strong>sensor de nivel</strong>, cada bote recibe lo que necesita. En los movimientos, esa señal la da un <strong>final de carrera</strong>.</p>,
              ]}
            >
              <EndScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; seguridad"
              title="Impedir lo peligroso"
              beat={beat}
              steps={[
                <p key="a">Un <strong>enclavamiento</strong> impide una acción mientras otra está activa. Aquí la broca solo baja si la cinta está parada.</p>,
                <div key="b">
                  <p>La <strong>parada de emergencia</strong> corta las salidas peligrosas en cualquier etapa.</p>
                  <Note tone="red">La máquina también debe quedar segura si se va la luz.</Note>
                </div>,
              ]}
            >
              <SafeScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="una taladradora automática"
            title="Programa una taladradora"
            lead={<>La máquina debe atravesar una tabla de {BOARDS[0]}&nbsp;mm y otra de {BOARDS[1]}, sin romper nada, y expulsarlas.</>}
            hint="Pulsa las etapas en el orden en que deben ocurrir y elige cuándo deja de bajar la broca. Baja 20 mm por segundo."
            action="Taladrar dos tablas"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <DrillScene state={state} onChange={(v) => setState({ ...v, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}

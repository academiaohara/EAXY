"use client";

import { GATES, GateSymbol, combinations, gateOut, type Gate } from "../interactivos/Puertas";
import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { TruthTable } from "./control";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press } from "./piezas";

/** Tecnología 3.º ESO · 05 Control y automatización · 4. Puertas lógicas. */

/** Circuito de dos puertas: primero A con B y después el resultado con C. `inv` invierte cada entrada. */
export type Logic = { g1: number; g2: number; inv: [boolean, boolean, boolean] };

export const ROWS = combinations(3);
/** El horno calienta con la puerta cerrada (A) y la marcha pulsada (B), si no hay sobrecalentamiento (C). */
export const wanted = ([a, b, c]: boolean[]) => a && b && !c;
export function output(l: Logic, bits: boolean[]) {
  const [a, b, c] = bits.map((v, k) => v !== l.inv[k]);
  return gateOut(GATES[l.g2], gateOut(GATES[l.g1], a, b), c);
}

export function checkLogic(l: Logic) {
  const wrong = ROWS.filter((r) => output(l, r) !== wanted(r));
  if (wrong.length === 0) return { ok: true, message: "Las ocho filas coinciden: solo calienta con la puerta cerrada, la marcha pulsada y sin sobrecalentarse." };
  const danger = wrong.find((r) => output(l, r));
  if (danger) {
    const [a, b] = danger;
    const why = !a ? "con la puerta abierta" : !b ? "sin pulsar la marcha" : "aunque esté sobrecalentado";
    return { ok: false, message: `Fallan ${wrong.length} de 8 filas. En la ${danger.map(Number).join("")}, el horno calienta ${why}.` };
  }
  return { ok: false, message: "En la fila 110 todo está en orden y, aun así, el horno no calienta." };
}

type State = Logic & { checked: boolean };
const INITIAL: State = { g1: 1, g2: 1, inv: [false, false, false], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const inv = Array.isArray(s.inv) ? s.inv : [];
  return { g1: index(s.g1, 5, 1), g2: index(s.g2, 5, 1), inv: [inv[0] === true, inv[1] === true, inv[2] === true], checked: s.checked === true };
};

const table2 = (gate: Gate) => combinations(2).map((bits) => ({ bits, want: gateOut(gate, bits[0], bits[1]) }));

/** Una puerta con sus cables, su nombre y su tabla en una columna. */
function GateColumn({ cx, gate, rule }: { cx: number; gate: Gate | "NOT"; rule: string }) {
  const rows = gate === "NOT" ? [{ bits: [false], want: true }, { bits: [true], want: false }] : table2(gate);
  return (
    <g>
      <T x={cx} y={42} size={17} bold color={TPAL.accent}>
        {gate}
      </T>
      <path d={gate === "NOT" ? `M${cx - 56},92 H${cx + 56}` : `M${cx - 56},79 H${cx} M${cx - 56},105 H${cx} M${cx},92 H${cx + 56}`} stroke={TPAL.ink} strokeWidth={2} />
      <GateSymbol x={cx} y={92} gate={gate} k={1.4} />
      <T x={cx} y={146} size={13.5} color={TPAL.muted}>
        {rule}
      </T>
      <TruthTable x={cx - 54} y={164} w={108} rowH={24} heads={gate === "NOT" ? ["A"] : ["A", "B"]} rows={rows} />
    </g>
  );
}

function BasicScene({ beat, set }: { beat: number; set: readonly { gate: Gate | "NOT"; rule: string }[] }) {
  return (
    <Lienzo label={`Puertas ${set.map((s) => s.gate).join(", ")} con su símbolo y su tabla de verdad`}>
      {() => set.map((s, k) => (beat >= k ? <GateColumn key={s.gate} cx={84 + k * 156} gate={s.gate} rule={s.rule} /> : null))}
    </Lienzo>
  );
}

function RowsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Tabla de verdad con dos entradas y cuatro filas, y con tres entradas y ocho filas">
      {() => (
        <>
          <T x={110} y={34} size={15} bold color={TPAL.blueprint}>
            2 entradas; 4 filas
          </T>
          <TruthTable x={40} y={50} w={140} rowH={25} heads={["A", "B"]} rows={combinations(2).map((bits) => ({ bits, want: bits.every(Boolean) }))} />
          {beat >= 1 && (
            <g>
              <T x={346} y={34} size={15} bold color={TPAL.blueprint}>
                3 entradas; 8 filas
              </T>
              <TruthTable x={256} y={50} w={180} rowH={25} heads={["A", "B", "C"]} rows={ROWS.map((bits) => ({ bits, want: bits.every(Boolean) }))} />
            </g>
          )}
          <Badge x={110} y={204} text="solo una fila da 1" tone="ok" />
        </>
      )}
    </Lienzo>
  );
}

function MicrowaveScene({ state, onChange }: { state: State; onChange: (l: Logic) => void }) {
  const tested = state.checked;
  const res = checkLogic(state);
  const set = (d: Partial<Logic>) => onChange({ g1: state.g1, g2: state.g2, inv: state.inv, ...d });
  const inputs = [
    { y: 56, name: "A; puerta cerrada" },
    { y: 106, name: "B; en marcha" },
    { y: 176, name: "C; sobrecalentado" },
  ];
  const danger = ROWS.some((r) => output(state, r) && !wanted(r));
  return (
    <Lienzo label={`Circuito lógico: puerta 1 ${GATES[state.g1]}, puerta 2 ${GATES[state.g2]}`}>
      {() => (
        <>
          <path d="M10,56 H100 V72 H134 M10,106 H100 V90 H134 M134,81 H172 V116 H200 M10,176 H172 V134 H200 M200,125 H238" fill="none" stroke={TPAL.ink} strokeWidth={2} />
          {inputs.map((p, k) => (
            <g key={p.name}>
              <T x={10} y={p.y - 17} size={12.5} bold anchor="start" color={TPAL.blueprint}>
                {p.name}
              </T>
              <Press label={`entrada ${"ABC"[k]}: ${state.inv[k] ? "invertida" : "directa"}`} pressed={state.inv[k]} onPress={() => set({ inv: state.inv.map((v, i) => (i === k ? !v : v)) as Logic["inv"] })}>
                <rect x={42} y={p.y - 13} width={36} height={26} rx={5} fill={state.inv[k] ? "#ffffff" : TPAL.accentSoft} fillOpacity={state.inv[k] ? 1 : 0.55} stroke={TPAL.accent} strokeWidth={1.2} strokeDasharray="4 3" />
                <path d={`M42,${p.y} H78`} stroke={TPAL.ink} strokeWidth={2} />
                {state.inv[k] && <GateSymbol x={58} y={p.y} gate="NOT" k={0.75} />}
              </Press>
            </g>
          ))}
          <GateSymbol x={134} y={81} gate={GATES[state.g1]} />
          <T x={134} y={52} size={12.5} bold color={TPAL.accent}>
            1
          </T>
          <GateSymbol x={200} y={125} gate={GATES[state.g2]} />
          <T x={200} y={96} size={12.5} bold color={TPAL.accent}>
            2
          </T>
          <T x={238} y={157} size={13} bold anchor="end" color={TPAL.ok}>
            calor
          </T>
          <rect x={48} y={208} width={140} height={68} rx={6} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2} />
          <rect x={57} y={217} width={88} height={50} rx={4} fill={!tested ? "#334155" : res.ok ? "#fde68a" : danger ? "#fca5a5" : "#334155"} stroke={TPAL.ink} strokeWidth={1.4} />
          <path d="M84,256 h34 M88,256 v-14 h26 v14" fill="none" stroke={tested ? TPAL.ink : "#94a3b8"} strokeWidth={2} />
          <circle cx={166} cy={230} r={7} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.4} />
          <circle cx={166} cy={254} r={7} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.4} />
          {tested && <Badge x={118} y={298} text={res.ok ? "calienta cuando debe" : danger ? "calienta con peligro" : "no calienta nunca"} tone={res.ok ? "ok" : "warn"} />}

          <Caption x={256} y={20} text="Puerta 1" />
          {GATES.map((g, k) => (
            <Chip key={g} x={256 + k * 42} y={26} w={40} text={g} label={`puerta 1: ${g}`} active={state.g1 === k} onPress={() => set({ g1: k })} />
          ))}
          <Caption x={256} y={70} text="Puerta 2" />
          {GATES.map((g, k) => (
            <Chip key={g} x={256 + k * 42} y={76} w={40} text={g} label={`puerta 2: ${g}`} active={state.g2 === k} onPress={() => set({ g2: k })} />
          ))}
          <TruthTable x={256} y={114} w={208} rowH={21} heads={["A", "B", "C"]} out="debe" got="sale" rows={ROWS.map((bits) => ({ bits, want: wanted(bits), got: tested ? output(state, bits) : undefined }))} />
        </>
      )}
    </Lienzo>
  );
}

const BASIC = [
  { gate: "AND", rule: "todas a 1" },
  { gate: "OR", rule: "basta con una" },
  { gate: "NOT", rule: "invierte" },
] as const;
const DERIVED = [
  { gate: "NAND", rule: "AND invertida" },
  { gate: "NOR", rule: "OR invertida" },
  { gate: "XOR", rule: "solo si son distintas" },
] as const;

export default function L32Puertas() {
  const [state, setState] = useNotebookState("tec3-32", INITIAL, validate);
  const result = state.checked ? checkLogic(state) : null;
  const pages: NotebookPage[] = [
    { title: "Decidir con ceros y unos", beats: 3, tutor: { say: ["Lee cada tabla fila a fila: las entradas a la izquierda y la salida a la derecha."] } },
    { title: "Todas las combinaciones", beats: 2, tutor: { say: ["La tabla no deja ningún caso sin pensar."], doubts: [{ id: "orden", label: "¿En qué orden van las filas?", message: "Contando en binario: 00, 01, 10 y 11. Así no se olvida ni se repite ninguna." }] } },
    { title: "Tres puertas derivadas", beats: 3, tutor: { say: ["El circulito de la salida significa «al revés»."], doubts: [{ id: "xor", label: "¿Dónde se usa una XOR?", message: "En una luz con dos interruptores, por ejemplo: cambiar cualquiera de los dos cambia la luz." }] } },
    { title: "Protege un microondas", done: result?.ok === true, tutor: { say: ["Compara la columna «debe» con la columna «sale»."], doubts: [{ id: "pista", label: "Dame una pista", message: "Hacen falta la puerta cerrada y la marcha. El sobrecalentamiento cuenta al revés: tiene que valer 0." }] } },
  ];
  return (
    <Notebook lessonId="tec3-32" title="Puertas lógicas" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; puertas"
              title="Decidir con ceros y unos"
              beat={beat}
              steps={[
                <p key="a">Una <strong>puerta lógica</strong> recibe ceros y unos y da una salida según una regla. La <strong>AND</strong> da 1 si todas las entradas son 1.</p>,
                <p key="b">La <strong>OR</strong> da 1 en cuanto alguna entrada es 1.</p>,
                <p key="c">La <strong>NOT</strong> tiene una sola entrada y la invierte.</p>,
              ]}
            >
              <BasicScene beat={beat} set={BASIC} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; tabla de verdad"
              title="Todas las combinaciones"
              beat={beat}
              steps={[
                <div key="a">
                  <p>La <strong>tabla de verdad</strong> recoge la salida en todos los casos. Con dos entradas hay cuatro:</p>
                  <Formula tex={String.raw`2^2 = 4`} />
                </div>,
                <div key="b">
                  <p>Cada entrada nueva duplica las filas. Con tres:</p>
                  <Formula tex={String.raw`2^3 = 8`} />
                  <p>Una AND de tres entradas también da 1 en una sola fila.</p>
                </div>,
              ]}
            >
              <RowsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; otras puertas"
              title="Tres puertas derivadas"
              beat={beat}
              steps={[
                <p key="a">La <strong>NAND</strong> es una AND seguida de una NOT. Su tabla sale al revés.</p>,
                <p key="b">La <strong>NOR</strong> es una OR invertida: solo da 1 si las dos entradas son 0.</p>,
                <div key="c">
                  <p>La <strong>XOR</strong> da 1 cuando las entradas son distintas.</p>
                  <Note tone="blue">Combinando puertas se construye cualquier decisión, y con millones de ellas, un procesador.</Note>
                </div>,
              ]}
            >
              <BasicScene beat={beat} set={DERIVED} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="montar con puertas"
            title="Protege un microondas"
            lead={<>Debe calentar con la puerta cerrada y la marcha pulsada, siempre que no esté sobrecalentado.</>}
            hint="Elige las dos puertas. Pulsa el recuadro de una entrada para invertirla."
            action="Probar los ocho casos"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <MicrowaveScene state={state} onChange={(l) => setState({ ...l, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}

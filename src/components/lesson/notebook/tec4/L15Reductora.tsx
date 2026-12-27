"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 03 Sistemas mecánicos · 2. Par, potencia y reductoras. */

/** Par en N·m, velocidad en rpm y precio en €. */
export const MOTORS = [
  { par: 0.1, rpm: 3000, cost: 12 },
  { par: 0.2, rpm: 1500, cost: 18 },
  { par: 0.3, rpm: 3000, cost: 40 },
] as const;
/** Relación de cada etapa; 1 es sin etapa. */
export const RATIOS = [1, 4, 6, 8] as const;
export const ETA = 0.9;
export const STAGE_COST = 8;
export const MIN_PAR = 18;
export const MIN_RPM = 10;
export const BUDGET = 50;
export type Gearbox = { motor: number; stages: readonly number[] };
/** Velocidad y par a la salida del motor y de cada etapa. */
export const chain = (g: Gearbox) =>
  g.stages.reduce(
    (acc, s) => {
      const p = acc[acc.length - 1];
      return [...acc, { rpm: p.rpm / RATIOS[s], par: s ? p.par * RATIOS[s] * ETA : p.par }];
    },
    [{ rpm: MOTORS[g.motor].rpm as number, par: MOTORS[g.motor].par as number }],
  );
export const outOf = (g: Gearbox) => chain(g)[g.stages.length];
export const costOf = (g: Gearbox) => MOTORS[g.motor].cost + STAGE_COST * g.stages.filter((s) => s > 0).length;

export function checkGearbox(g: Gearbox) {
  const o = outOf(g);
  const count = g.stages.filter((s) => s > 0).length;
  if (o.par < MIN_PAR) return { ok: false, message: `El toldo no se mueve. Llegan ${n(o.par, 1)} N·m y hacen falta ${MIN_PAR}. ${count < 3 ? "Hay que reducir más la velocidad." : "Sube la relación de alguna etapa."}` };
  if (o.rpm < MIN_RPM) return { ok: false, message: `Hay par de sobra, ${n(o.par, 1)} N·m, pero el eje gira a ${n(o.rpm, 1)} rpm y el toldo tarda demasiado. Reduce menos.` };
  if (costOf(g) > BUDGET) return { ok: false, message: `Funciona, pero cuesta ${costOf(g)} € y hay ${BUDGET}. Este motor tiene más potencia de la necesaria.` };
  return { ok: true, message: `Salen ${n(o.par, 1)} N·m a ${n(o.rpm, 1)} rpm por ${costOf(g)} €. El toldo se enrolla sin esfuerzo.` };
}

type State = { motor: number; stages: number[]; checked: boolean };
const INITIAL: State = { motor: 0, stages: [0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { motor: index(s.motor, 3, 0), stages: [0, 1, 2].map((k) => index(Array.isArray(s.stages) ? s.stages[k] : 0, 4, 0)), checked: s.checked === true };
};

function ParScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El par es la fuerza por el radio" : "La potencia es el par por la velocidad angular"}>
      {() => (
        <>
          <circle cx={200} cy={150} r={72} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={3} />
          <path d="M200,150 H272" stroke={TPAL.accent} strokeWidth={3.4} />
          <T x={234} y={142} size={16} bold color={TPAL.accent}>
            0,05 m
          </T>
          <circle cx={200} cy={150} r={5} fill={TPAL.ink} />
          <Flecha x1={272} y1={150} x2={272} y2={226} color={TPAL.warn} width={4} head={9} />
          <T x={286} y={200} size={18} bold color={TPAL.warn} anchor="start">
            2 N
          </T>
          <T x={200} y={266} size={19} bold color={TPAL.blueprint}>
            {beat === 0 ? "par; 0,1 N·m" : "0,1 N·m a 3000 rpm; 31,4 W"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function TradeScene({ beat }: { beat: number }) {
  const rows = beat === 0 ? [["velocidad", 280, 70], ["par", 60, 240]] as const : [["velocidad", 280, 70], ["par", 60, 216]] as const;
  return (
    <Lienzo label={beat === 0 ? "Sin pérdidas: la velocidad se divide entre 4 y el par se multiplica por 4" : "Con un rendimiento del 90 por ciento, el par sube algo menos"}>
      {() => (
        <>
          {rows.map(([t, a, b], k) => (
            <g key={t}>
              <T x={70} y={52 + k * 122} size={18} bold anchor="start">
                {t}
              </T>
              <rect x={70} y={62 + k * 122} width={a} height={26} rx={3} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.2} />
              <T x={80 + a} y={81 + k * 122} size={15} bold color={TPAL.blueprint} anchor="start">
                entra
              </T>
              <rect x={70} y={94 + k * 122} width={b} height={26} rx={3} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.2} />
              <T x={(beat === 1 && k === 1 ? 104 : 80) + b} y={113 + k * 122} size={15} bold color={TPAL.accent} anchor="start">
                sale
              </T>
            </g>
          ))}
          {beat === 1 && <rect x={286} y={216} width={24} height={26} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.8} strokeDasharray="4 3" />}
          {beat === 1 && (
            <T x={298} y={268} size={15} bold color={TPAL.warn}>
              se pierde en calor
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function StagesScene({ beat }: { beat: number }) {
  const boxes = beat === 0 ? ["i = 4", "i = 4"] : ["90 %", "90 %"];
  return (
    <Lienzo label={beat === 0 ? "Dos etapas de relación 4 dan una relación total de 16" : "Dos etapas del 90 por ciento dan un rendimiento total del 81 por ciento"}>
      {() => (
        <>
          {boxes.map((b, k) => (
            <g key={k}>
              <Flecha x1={40 + k * 150} y1={130} x2={84 + k * 150} y2={130} color={TPAL.ink} width={3} head={8} />
              <rect x={90 + k * 150} y={96} width={96} height={68} rx={8} fill={beat ? TPAL.okSoft : TPAL.blueprintSoft} stroke={beat ? TPAL.ok : TPAL.blueprint} strokeWidth={2.6} />
              <T x={138 + k * 150} y={137} size={20} bold color={beat ? TPAL.ok : TPAL.blueprint}>
                {b}
              </T>
            </g>
          ))}
          <Flecha x1={340} y1={130} x2={390} y2={130} color={TPAL.ink} width={3} head={8} />
          <T x={215} y={218} size={20} bold color={TPAL.accent}>
            {beat === 0 ? "en total; i = 16" : "en total; 81 %"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function AwningScene({ state, onChange }: { state: State; onChange: (g: { motor: number; stages: number[] }) => void }) {
  const tested = state.checked;
  const g = { motor: state.motor, stages: state.stages };
  const res = checkGearbox(g);
  const steps = chain(g);
  const o = steps[3];
  const moves = tested && o.par >= MIN_PAR;
  const names = ["1.ª etapa", "2.ª etapa", "3.ª etapa"];
  const cloth = moves ? 26 : 96;
  return (
    <Lienzo label={`Motor de ${n(MOTORS[g.motor].par)} newtons metro y etapas ${g.stages.map((s) => (s ? RATIOS[s] : "sin etapa")).join(", ")}`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Del motor al toldo" />
          {steps.map((s, k) => {
            const y = 44 + k * 42;
            const on = k === 0 || g.stages[k - 1] > 0;
            const r = k ? 5 + RATIOS[g.stages[k - 1]] * 1.4 : 0;
            return (
              <g key={k} opacity={on ? 1 : 0.3} pointerEvents="none">
                {k === 0 ? (
                  <rect x={16} y={y - 13} width={52} height={26} rx={5} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.8} />
                ) : (
                  <g>
                    <circle cx={28} cy={y} r={5} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.8} />
                    <circle cx={q(33 + r)} cy={y} r={q(r)} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.8} />
                  </g>
                )}
                {k === 0 && (
                  <T x={42} y={y + 4} size={12} bold>
                    motor
                  </T>
                )}
                {on && (k === 0 || tested) && (
                  <T x={84} y={y + 4} size={12.5} bold color={k ? TPAL.accent : TPAL.ink} anchor="start">
                    {`${n(s.rpm, s.rpm < 100 ? 1 : 0)} rpm; ${n(s.par, k ? 1 : 2)} N·m`}
                  </T>
                )}
              </g>
            );
          })}
          <circle cx={34} cy={214} r={moves ? 15 : 10} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={2} />
          <path d={`M34,${moves ? 199 : 204} L${34 + cloth * 1.7},${moves ? 210 : 238} v14`} fill="none" stroke={tested && !res.ok ? TPAL.warn : TPAL.blueprint} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />
          <T x={34} y={250} size={12} bold color={TPAL.muted}>
            toldo
          </T>
          {tested && <Badge x={122} y={282} text={res.ok ? "toldo recogido" : o.par < MIN_PAR ? "no puede con él" : o.rpm < MIN_RPM ? "demasiado lento" : "demasiado caro"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={22} title="Motor; par y velocidad" options={["0,1; 3000", "0,2; 1500", "0,3; 3000"]} active={g.motor} name="motor" onPick={(motor) => onChange({ ...g, motor })} />
          {names.map((t, k) => (
            <Fila key={t} y={68 + k * 46} title={t} options={RATIOS.map((r, i) => (i ? `i = ${r}` : "sin ella"))} active={g.stages[k]} name={t} onPick={(v) => onChange({ ...g, stages: g.stages.map((s, j) => (j === k ? v : s)) })} />
          ))}
          <SpecRow x={256} y={208} w={208} label={`par ≥ ${MIN_PAR} N·m`} value={tested ? `${n(o.par, 1)} N·m` : "sin probar"} status={mark(tested, o.par >= MIN_PAR)} />
          <SpecRow x={256} y={234} w={208} label={`velocidad ≥ ${MIN_RPM} rpm`} value={!tested ? "sin probar" : moves ? `${n(o.rpm, 1)} rpm` : "parado"} status={mark(tested, moves && o.rpm >= MIN_RPM)} />
          <SpecRow x={256} y={260} w={208} label={`precio ≤ ${BUDGET} €`} value={`${costOf(g)} €`} status={mark(tested, costOf(g) <= BUDGET)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L15Reductora() {
  const [state, setState] = useNotebookState("tec4-15", INITIAL, validate);
  const result = state.checked ? checkGearbox(state) : null;
  const pages: NotebookPage[] = [
    { title: "Par y potencia", beats: 2, tutor: { say: ["El par es fuerza de giro. La potencia dice, además, lo rápido que se entrega."] } },
    { title: "Menos velocidad, más par", beats: 2, tutor: { say: ["Una reductora no crea potencia: cambia velocidad por par."], doubts: [{ id: "lento", label: "¿Por qué no usar un motor lento?", message: "Un motor lento y con mucho par es grande, pesado y caro. Sale mejor uno pequeño y rápido con reductora." }] } },
    { title: "Varias etapas", beats: 2, tutor: { say: ["Las relaciones se multiplican, y los rendimientos también."], doubts: [{ id: "una", label: "¿Por qué no una sola etapa enorme?", message: "Una relación de 100 en una etapa pediría una rueda gigantesca. Con varias etapas cabe en una caja pequeña." }] } },
    { title: "Enrolla un toldo", done: result?.ok === true, tutor: { say: ["Cada etapa pierde un 10 % y cuesta 8 €."], doubts: [{ id: "pista", label: "Dame una pista", message: "Prueba con las tres etapas y mira qué falta. Si falta par, reduce más; si falta velocidad, reduce menos." }] } },
  ];
  return (
    <Notebook lessonId="tec4-15" title="Par, potencia y reductoras" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; magnitudes"
              title="Par y potencia"
              beat={beat}
              steps={[
                <div key="a">
                  <p>El <strong>par</strong>, M, mide el efecto de giro de una fuerza:</p>
                  <Formula tex={String.raw`M = F \cdot r = 2 \cdot 0{,}05 = 0{,}1\ \text{N·m}`} />
                </div>,
                <div key="b">
                  <p>La <strong>potencia</strong> es el par por la velocidad angular. A 3000&nbsp;rpm, ω ≈ 314&nbsp;rad/s:</p>
                  <Formula tex={String.raw`P = M \cdot \omega \approx 0{,}1 \cdot 314 = 31{,}4\ \text{W}`} />
                </div>,
              ]}
            >
              <ParScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; reductora"
              title="Menos velocidad, más par"
              beat={beat}
              steps={[
                <p key="a">Con una relación de 4 y sin pérdidas, la velocidad se divide entre 4 y el par se multiplica por 4.</p>,
                <div key="b">
                  <p>En la realidad hay rozamiento. Con un <strong>rendimiento</strong> del 90&nbsp;%, un par de 0,1&nbsp;N·m pasa a:</p>
                  <Formula tex={String.raw`0{,}1 \cdot 4 \cdot 0{,}9 = 0{,}36\ \text{N·m}`} />
                </div>,
              ]}
            >
              <TradeScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; etapas"
              title="Varias etapas"
              beat={beat}
              steps={[
                <div key="a">
                  <p>En una reductora de varias <strong>etapas</strong>, las relaciones se multiplican:</p>
                  <Formula tex={String.raw`4 \cdot 4 = 16`} />
                </div>,
                <div key="b">
                  <p>Los rendimientos también:</p>
                  <Formula tex={String.raw`0{,}9 \cdot 0{,}9 = 0{,}81`} />
                  <Note tone="blue">Pon solo las etapas necesarias.</Note>
                </div>,
              ]}
            >
              <StagesScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="una reductora"
            title="Enrolla un toldo"
            lead={<>El eje del toldo necesita {MIN_PAR}&nbsp;N·m y girar a {MIN_RPM}&nbsp;rpm o más. Hay {BUDGET}&nbsp;€ para el motor y la reductora.</>}
            hint="Elige el motor y la relación de cada etapa. El par va en N·m y la velocidad, en rpm."
            action="Recoger el toldo"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <AwningScene state={state} onChange={(g) => setState({ ...g, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}

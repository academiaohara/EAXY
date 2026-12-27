"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet } from "../tec3/hoja";
import { Caption, SpecRow, TrayCard, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";

/** Tecnología e Ingeniería I · 01 Proyectos · 5. Planificación y gestión de proyectos. */

/** Riesgos del proyecto: probabilidad e impacto (días) antes y después de aplicar su medida. */
export const RISKS = [
  { id: "P", name: "el proveedor se retrasa", from: [0.4, 10], to: [0.1, 10], fix: "Pedir el material antes", cost: 30, color: TPAL.blueprint },
  { id: "B", name: "se rompe la broca", from: [0.5, 2], to: [0.5, 0], fix: "Comprar otra broca", cost: 10, color: TPAL.copperMid },
  { id: "M", name: "se avería la única máquina", from: [0.1, 30], to: [0.1, 3], fix: "Reservar otra máquina", cost: 40, color: TPAL.warn },
  { id: "C", name: "hay una cota mal", from: [0.3, 5], to: [0.2, 5], fix: "Revisar los planos", cost: 15, color: TPAL.ok },
] as const;
export const LIMIT = { days: 3.5, cost: 85 } as const;
/** Retraso esperado de cada riesgo: probabilidad por impacto. */
export const delays = (on: boolean[]) => RISKS.map((r, k) => (on[k] ? r.to[0] * r.to[1] : r.from[0] * r.from[1]));
export const totalDelay = (on: boolean[]) => delays(on).reduce((a, b) => a + b, 0);
export const spent = (on: boolean[]) => RISKS.reduce((s, r, k) => s + (on[k] ? r.cost : 0), 0);

export function checkRisks(on: boolean[]) {
  const total = totalDelay(on);
  if (spent(on) > LIMIT.cost) return { ok: false, message: `Las medidas cuestan ${spent(on)} € y el margen es de ${LIMIT.cost} €.` };
  if (total > LIMIT.days + 1e-9) {
    const d = delays(on);
    const worst = RISKS[d.indexOf(Math.max(...d))];
    return { ok: false, message: `El retraso esperado es de ${n(total)} días. Lo que más pesa es que ${worst.name}: ${n(Math.max(...d))} días.` };
  }
  return { ok: true, message: `El retraso esperado baja de 9,5 a ${n(total)} días con ${spent(on)} €. El riesgo que dejas sin cubrir pesa poco.` };
}

type State = { on: boolean[]; checked: boolean };
const INITIAL: State = { on: RISKS.map(() => false), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { on: RISKS.map((_, k) => Array.isArray(s.on) && s.on[k] === true), checked: s.checked === true };
};

function GanttScene({ beat }: { beat: number }) {
  const px = (d: number) => 66 + d * 31;
  const bars = [
    ["A", 0, 3], ["B", 3, 4], ["C", 3, 2], ["D", 7, 5],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Diagrama de Gantt de cuatro tareas; dura 12 días" : "Camino crítico A, B, D y holgura de 2 días en C"}>
      {() => (
        <>
          {Array.from({ length: 13 }, (_, d) => (
            <path key={d} d={`M${px(d)},34 V252`} stroke={TPAL.panelBorder} strokeWidth={1} />
          ))}
          {[0, 3, 7, 12].map((d) => (
            <T key={d} x={px(d)} y={274} size={16} bold>
              {String(d)}
            </T>
          ))}
          <T x={252} y={300} size={15} color={TPAL.muted}>
            días
          </T>
          {bars.map(([id, from, len], k) => {
            const crit = beat >= 1 && id !== "C";
            return (
              <g key={id}>
                <T x={40} y={68 + k * 52} size={20} bold>
                  {id}
                </T>
                <rect x={px(from)} y={44 + k * 52} width={len * 31} height={34} rx={5} fill={crit ? TPAL.warnSoft : TPAL.blueprintSoft} stroke={crit ? TPAL.warn : TPAL.blueprint} strokeWidth={2.2} />
                <T x={px(from + len / 2)} y={67 + k * 52} size={16} bold color={crit ? TPAL.warn : TPAL.blueprint}>
                  {`${len} d`}
                </T>
              </g>
            );
          })}
          {beat >= 1 && (
            <g>
              <rect x={px(5)} y={148} width={62} height={34} rx={5} fill="#ffffff" stroke={TPAL.ok} strokeWidth={2} strokeDasharray="5 4" />
              <T x={px(7) + 8} y={171} size={16} bold anchor="start" color={TPAL.ok}>
                holgura; 2 d
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function BudgetScene({ beat }: { beat: number }) {
  const px = 0.98;
  const parts = [
    [85, "materiales", "85 €", TPAL.blueprint, TPAL.blueprintSoft],
    [240, "20 h a 12 €", "240 €", TPAL.accent, TPAL.accentSoft],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Coste previsto de 325 €" : "Presupuesto de 357,50 € con un margen del 10 %"}>
      {() => (
        <>
          {parts.map(([v, name, text, color, soft], k) => {
            const x = 58 + (k ? 85 * px : 0);
            return (
              <g key={name}>
                <rect x={q(x)} y={120} width={q(v * px)} height={64} fill={soft} stroke={color} strokeWidth={2.2} />
                <T x={x + (v * px) / 2} y={158} size={19} bold color={color}>
                  {text}
                </T>
                <T x={x + (v * px) / 2} y={104} size={16} bold>
                  {name}
                </T>
              </g>
            );
          })}
          <T x={58} y={220} size={18} bold anchor="start">
            coste previsto; 325 €
          </T>
          {beat >= 1 && (
            <g>
              <rect x={q(58 + 325 * px)} y={120} width={q(32.5 * px)} height={64} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2.2} />
              <T x={58 + 341 * px} y={104} size={16} bold color={TPAL.ok}>
                margen
              </T>
              <T x={58} y={256} size={20} bold anchor="start" color={TPAL.ok}>
                presupuesto; 357,50 €
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

const X = (days: number, x0: number, w: number) => q(x0 + (days / 32) * w);
const Y = (p: number, y0: number, h: number) => q(y0 - (p / 0.6) * h);

function MatrixAxes({ x0, y0, w, h, size }: { x0: number; y0: number; w: number; h: number; size: number }) {
  return (
    <g>
      <Flecha x1={x0} y1={y0} x2={x0 + w + 10} y2={y0} width={2} />
      <Flecha x1={x0} y1={y0} x2={x0} y2={y0 - h - 10} width={2} />
      {[10, 20, 30].map((d) => (
        <T key={d} x={X(d, x0, w)} y={y0 + size + 3} size={size}>
          {String(d)}
        </T>
      ))}
      {[0.2, 0.4].map((p) => (
        <T key={p} x={x0 - 6} y={Y(p, y0, h) + 4} size={size} anchor="end">
          {n(p)}
        </T>
      ))}
    </g>
  );
}

function RiskScene({ beat }: { beat: number }) {
  const pts = [
    [0.5, 2, "broca", "1 día", TPAL.copperMid],
    [0.1, 30, "única máquina", "3 días", TPAL.warn],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Dos riesgos según su probabilidad y su impacto" : "La avería de la única máquina pesa más que la broca: 3 días frente a 1"}>
      {() => (
        <>
          <MatrixAxes x0={66} y0={250} w={360} h={196} size={15} />
          <T x={246} y={296} size={16} bold>
            impacto (días)
          </T>
          <T x={80} y={42} size={16} bold anchor="start">
            probabilidad
          </T>
          {pts.map(([p, d, name, days, color]) => {
            const x = X(d, 66, 360);
            const y = Y(p, 250, 196);
            const left = d > 15;
            return (
              <g key={name}>
                {beat >= 1 && <rect x={66} y={y} width={q(x - 66)} height={q(250 - y)} fill={color} fillOpacity={0.18} stroke={color} strokeWidth={1.4} />}
                <circle cx={x} cy={y} r={9} fill={color} stroke="#ffffff" strokeWidth={2} />
                <T x={left ? x - 4 : x + 16} y={left ? y - 18 : y + 5} size={17} bold anchor={left ? "end" : "start"} color={color}>
                  {beat >= 1 ? `${name}; ${days}` : name}
                </T>
              </g>
            );
          })}
        </>
      )}
    </Lienzo>
  );
}

function PlanScene({ state, onChange }: { state: State; onChange: (on: boolean[]) => void }) {
  const { on, checked } = state;
  const ok = checked && checkRisks(on).ok;
  return (
    <Lienzo label={`Medidas aplicadas: ${RISKS.filter((_, k) => on[k]).map((r) => r.fix).join(", ") || "ninguna"}`}>
      {() => (
        <>
          <Caption x={12} y={22} text="Probabilidad" />
          <MatrixAxes x0={36} y0={196} w={192} h={150} size={11.5} />
          <T x={132} y={228} size={12.5} bold>
            impacto (días)
          </T>
          {RISKS.map((r, k) => {
            const [p, d] = on[k] ? r.to : r.from;
            const x = X(d, 36, 192);
            const y = Y(p, 196, 150);
            return (
              <g key={r.id}>
                {on[k] && <path d={`M${X(r.from[1], 36, 192)},${Y(r.from[0], 196, 150)} L${x},${y}`} stroke={r.color} strokeWidth={1.8} strokeDasharray="4 3" />}
                {on[k] && <circle cx={X(r.from[1], 36, 192)} cy={Y(r.from[0], 196, 150)} r={4} fill="#ffffff" stroke={r.color} strokeWidth={1.6} />}
                <circle cx={x} cy={y} r={9} fill={r.color} stroke="#ffffff" strokeWidth={1.4} />
                <T x={x} y={y + 4} size={11.5} bold color="#ffffff">
                  {r.id}
                </T>
              </g>
            );
          })}
          <SpecRow x={10} y={240} w={226} label="retraso esperado; 3,5 días" value={checked ? `${n(totalDelay(on))} días` : "sin calcular"} status={mark(checked, totalDelay(on) <= LIMIT.days + 1e-9)} />
          <SpecRow x={10} y={266} w={226} label="gasto; hasta 85 €" value={checked ? `${spent(on)} €` : "sin calcular"} status={mark(checked, spent(on) <= LIMIT.cost)} />
          {checked && <Badge x={362} y={290} text={ok ? "plan protegido" : "plan en peligro"} tone={ok ? "ok" : "warn"} />}
          <Caption x={256} y={22} text="Riesgos y medidas" />
          {RISKS.map((r, k) => (
            <g key={r.id}>
              <T x={256} y={44 + k * 62} size={12.5} bold anchor="start" color={r.color}>
                {`${r.id}; ${r.name}`}
              </T>
              <TrayCard x={256} y={50 + k * 62} w={212} h={30} title={`${r.fix}; ${r.cost} €`} swatch={r.color} active={on[k]} label={`medida: ${r.fix}`} onPress={() => onChange(on.map((v, i) => (i === k ? !v : v)))} />
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

export default function L05Riesgos() {
  const [state, setState] = useNotebookState("tec1b-05", INITIAL, validate);
  const result = state.checked ? checkRisks(state.on) : null;
  const pages: NotebookPage[] = [
    { title: "El camino más largo", beats: 2, tutor: { say: ["B y C empiezan a la vez, cuando acaba A. D espera a las dos."], doubts: [{ id: "hito", label: "¿Qué es un hito?", message: "Un punto de control que no dura nada, como aprobar el diseño o entregar el prototipo. En el Gantt se dibuja con un rombo." }] } },
    { title: "El margen de imprevistos", beats: 2, tutor: { say: ["El margen se calcula sobre la suma de materiales y horas."] } },
    { title: "Probabilidad por impacto", beats: 2, tutor: { say: ["El área del rectángulo es el retraso esperado."], doubts: [{ id: "medio", label: "¿Qué significa 3 días?", message: "Es una media. La máquina casi nunca se avería, pero cuando ocurre se pierden 30 días. Sirve para comparar riesgos entre sí." }] } },
    { title: "Protege el plan", done: result?.ok === true, tutor: { say: ["Calcula probabilidad por impacto en cada riesgo antes de gastar."], doubts: [{ id: "pista", label: "Dame una pista", message: "Al principio, el proveedor pesa 4 días y la máquina 3. Con lo que sobra puedes cubrir uno más." }] } },
  ];
  return (
    <Notebook lessonId="tec1b-05" title="Planificación y riesgos" level="Tecnología e Ingeniería I; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; el tiempo"
              title="El camino más largo"
              beat={beat}
              steps={[
                <p key="a">El <strong>diagrama de Gantt</strong> dibuja cada tarea como una barra sobre el calendario. Algunas tareas tienen que esperar a otras.</p>,
                <div key="b">
                  <p>El <strong>camino crítico</strong> es el más largo y fija la duración.</p>
                  <Formula tex={String.raw`3 + 4 + 5 = 12\ \text{días}`} />
                  <p>La tarea C puede retrasarse 2 días sin mover el final. Esa es su <strong>holgura</strong>.</p>
                </div>,
              ]}
            >
              <GanttScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; el dinero"
              title="El margen de imprevistos"
              beat={beat}
              steps={[
                <div key="a">
                  <p>El coste previsto suma los materiales y las horas de trabajo.</p>
                  <Formula tex={String.raw`85 + 20 \cdot 12 = 325\ \text{€}`} />
                </div>,
                <div key="b">
                  <p>Se añade un <strong>margen</strong>, aquí del 10&nbsp;%, para lo que no se puede prever.</p>
                  <Formula tex={String.raw`325 \cdot 1{,}10 = 357{,}50\ \text{€}`} />
                </div>,
              ]}
            >
              <BudgetScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; los riesgos"
              title="Probabilidad por impacto"
              beat={beat}
              steps={[
                <p key="a">Un <strong>riesgo</strong> es algo que puede salir mal. Se sitúa según su probabilidad y los días que haría perder.</p>,
                <div key="b">
                  <Formula tex={String.raw`0{,}5 \cdot 2 = 1 \qquad 0{,}1 \cdot 30 = 3`} />
                  <Note tone="blue">Un fallo raro pero grave puede pesar más que uno frecuente y leve.</Note>
                </div>,
              ]}
            >
              <RiskScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="gastar bien el margen"
            title="Protege el plan"
            lead={<>Tienes 85&nbsp;€ de margen. Deja el retraso esperado en 3,5&nbsp;días como máximo.</>}
            hint="Activa las medidas que elijas. Cada una mueve su riesgo en el gráfico. No hay dinero para todas."
            action="Calcular el riesgo"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <PlanScene state={state} onChange={(on) => setState({ on, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}

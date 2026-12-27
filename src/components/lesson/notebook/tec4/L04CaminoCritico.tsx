"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, Press, SpecRow } from "../tec3/piezas";

/** Tecnología 4.º ESO · 01 Proyectos de ingeniería · 4. Planificación: tareas dependientes y camino crítico. */

/** Tareas del proyecto: días normales, días que se pueden recortar y precio de cada día recortado. */
export const TASKS = [
  { name: "diseño", days: 3, cut: 1, cost: 60, after: [] },
  { name: "compra", days: 2, cut: 1, cost: 20, after: [0] },
  { name: "estructura", days: 4, cut: 2, cost: 30, after: [1] },
  { name: "electrónica", days: 5, cut: 2, cost: 40, after: [0] },
  { name: "montaje", days: 2, cut: 1, cost: 50, after: [2, 3] },
  { name: "pruebas", days: 2, cut: 0, cost: 0, after: [4] },
] as const;
export const DEADLINE = 10;
export const BUDGET = 160;
export type Cuts = readonly number[];
export const daysOf = (c: Cuts, k: number) => TASKS[k].days - c[k];
/** Principio y fin más tempranos de cada tarea, y holgura. */
export function schedule(c: Cuts) {
  const start: number[] = [];
  const end: number[] = [];
  TASKS.forEach((t, k) => {
    start[k] = Math.max(0, ...t.after.map((a) => end[a]));
    end[k] = start[k] + daysOf(c, k);
  });
  const total = end[5];
  const late: number[] = TASKS.map(() => total);
  for (let k = TASKS.length - 1; k >= 0; k -= 1) for (const a of TASKS[k].after) late[a] = Math.min(late[a], late[k] - daysOf(c, k));
  return { start, end, total, slack: late.map((l, k) => l - end[k]) };
}
export const spent = (c: Cuts) => TASKS.reduce((s, t, k) => s + t.cost * c[k], 0);

export function checkPlan(c: Cuts) {
  const { total, slack } = schedule(c);
  const money = spent(c);
  if (total > DEADLINE) {
    const wasted = TASKS.findIndex((_, k) => c[k] > 0 && slack[k] > 0);
    if (wasted >= 0) return { ok: false, message: `El proyecto dura ${total} días. Has pagado por acortar ${wasted === 0 || wasted === 4 ? "el" : "la"} ${TASKS[wasted].name}, que tiene holgura: eso no adelanta la entrega.` };
    const both = slack[2] === 0 && slack[3] === 0;
    return { ok: false, message: both ? `El proyecto dura ${total} días. Ahora los dos caminos son críticos: hay que acortar en los dos a la vez o en una tarea común.` : `El proyecto dura ${total} días y hay ${DEADLINE}. Las tareas rojas son las críticas: solo ellas adelantan la entrega.` };
  }
  if (money > BUDGET) return { ok: false, message: `Llegas en ${total} días, pero los refuerzos cuestan ${money} € y hay ${BUDGET}. Busca los días más baratos de cada camino.` };
  return { ok: true, message: `La entrega baja de 13 a ${total} días por ${money} €. Los dos caminos se han acortado lo justo.` };
}

type State = { cuts: number[]; checked: boolean };
const INITIAL: State = { cuts: [0, 0, 0, 0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const c = Array.isArray(s.cuts) ? s.cuts : [];
  return { cuts: TASKS.map((t, k) => index(c[k], t.cut + 1, 0)), checked: s.checked === true };
};

const days = (d: number) => `${d} ${d === 1 ? "día" : "días"}`;
const BOX_W = 80;
const POS: readonly [number, number][] = [
  [6, 62],
  [100, 24],
  [194, 24],
  [147, 114],
  [294, 62],
  [388, 62],
];
/** Red de tareas: cajas unidas por flechas de izquierda a derecha. */
function Links({ red }: { red?: readonly boolean[] }) {
  const link = (a: number, b: number, d: string, x2: number, y2: number) => {
    const c = red?.[a] && red?.[b] ? TPAL.warn : TPAL.steelStroke;
    return (
      <g key={`${a}-${b}`}>
        <path d={d} fill="none" stroke={c} strokeWidth={2.2} strokeLinejoin="round" />
        <Flecha x1={x2 - 9} y1={y2} x2={x2} y2={y2} color={c} width={2.2} />
      </g>
    );
  };
  return (
    <g pointerEvents="none">
      {link(0, 1, "M86,82 H92 V56 H94", 99, 56)}
      {link(0, 3, "M86,102 H92 V146 H140", 146, 146)}
      {link(1, 2, "M180,56 H188", 193, 56)}
      {link(2, 4, "M274,56 H283 V82 H288", 293, 82)}
      {link(3, 4, "M227,146 H283 V102 H288", 293, 102)}
      {link(4, 5, "M374,92 H382", 387, 92)}
    </g>
  );
}

function OrderScene({ beat }: { beat: number }) {
  const s = schedule(INITIAL.cuts);
  const red = TASKS.map((_, k) => beat >= 1 && s.slack[k] === 0);
  return (
    <Lienzo label={beat === 0 ? "Red de tareas de un proyecto con sus dependencias" : "El camino crítico suma 13 días"}>
      {() => (
        <g transform="translate(0 40)">
          <Links red={red} />
          {TASKS.map((t, k) => (
            <g key={t.name}>
              <rect x={POS[k][0]} y={POS[k][1]} width={BOX_W} height={60} rx={7} fill={red[k] ? TPAL.warnSoft : "#ffffff"} stroke={red[k] ? TPAL.warn : TPAL.steelStroke} strokeWidth={2.2} />
              <T x={POS[k][0] + BOX_W / 2} y={POS[k][1] + 25} size={14.5} bold>
                {t.name}
              </T>
              <T x={POS[k][0] + BOX_W / 2} y={POS[k][1] + 47} size={14.5} color={red[k] ? TPAL.warn : TPAL.muted}>
                {days(t.days)}
              </T>
            </g>
          ))}
          {beat >= 1 && (
            <T x={240} y={226} size={17} bold color={TPAL.warn}>
              camino crítico; 13 días
            </T>
          )}
        </g>
      )}
    </Lienzo>
  );
}

function SlackScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="La electrónica tarda 5 días y el otro camino 6: hay 1 día de holgura">
      {() => (
        <>
          <T x={60} y={62} size={15.5} bold anchor="start" color={TPAL.warn}>
            camino crítico
          </T>
          <rect x={60} y={74} width={120} height={46} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2.2} />
          <T x={120} y={102} size={15.5} bold>
            compra; 2
          </T>
          <rect x={180} y={74} width={240} height={46} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2.2} />
          <T x={300} y={102} size={15.5} bold>
            estructura; 4
          </T>
          <T x={60} y={166} size={15.5} bold anchor="start" color={TPAL.blueprint}>
            a la vez
          </T>
          <rect x={60} y={178} width={300} height={46} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.2} />
          <T x={210} y={206} size={15.5} bold>
            electrónica; 5
          </T>
          {beat >= 1 && (
            <g>
              <rect x={360} y={178} width={60} height={46} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2.2} strokeDasharray="5 4" />
              <T x={390} y={206} size={16} bold color={TPAL.ok}>
                1
              </T>
              <T x={390} y={246} size={15.5} bold color={TPAL.ok}>
                holgura
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function CutScene({ beat }: { beat: number }) {
  const bars: [string, number, string, string][] = beat === 0 ? [["por la estructura", 13, TPAL.warn, TPAL.warnSoft], ["por la electrónica", 12, TPAL.blueprint, TPAL.blueprintSoft]] : [["por la estructura", 11, TPAL.blueprint, TPAL.blueprintSoft], ["por la electrónica", 12, TPAL.warn, TPAL.warnSoft]];
  return (
    <Lienzo label={beat === 0 ? "Un camino dura 13 días y el otro 12" : "Tras recortar 2 días de estructura, manda el otro camino, de 12 días"}>
      {() => (
        <>
          {bars.map(([name, d, c, soft], k) => (
            <g key={name}>
              <T x={60} y={78 + k * 94} size={16} bold anchor="start" color={c}>
                {name}
              </T>
              <rect x={60} y={90 + k * 94} width={d * 26} height={42} fill={soft} stroke={c} strokeWidth={2.2} />
              <T x={60 + d * 13} y={117 + k * 94} size={17} bold color={c}>
                {`${d} días`}
              </T>
            </g>
          ))}
          <T x={229} y={268} size={16.5} bold>
            {beat === 0 ? "el proyecto dura 13 días" : "el proyecto dura 12, no 11"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function PlanScene({ state, onChange }: { state: State; onChange: (cuts: number[]) => void }) {
  const tested = state.checked;
  const s = schedule(state.cuts);
  const ok = tested && checkPlan(state.cuts).ok;
  const money = spent(state.cuts);
  const red = TASKS.map((_, k) => tested && s.slack[k] === 0);
  const paths: [string, number[]][] = [
    ["por la estructura", [0, 1, 2, 4, 5]],
    ["por la electrónica", [0, 3, 4, 5]],
  ];
  return (
    <Lienzo label={`Días de cada tarea: ${TASKS.map((t, k) => `${t.name} ${daysOf(state.cuts, k)}`).join(", ")}`}>
      {() => (
        <>
          <Links red={red} />
          {TASKS.map((t, k) => {
            const [x, y] = POS[k];
            const c = red[k] ? TPAL.warn : state.cuts[k] > 0 ? TPAL.accent : TPAL.steelStroke;
            return (
              <Press key={t.name} label={`${t.name}: ${days(daysOf(state.cuts, k))}`} disabled={t.cut === 0} onPress={() => onChange(state.cuts.map((v, i) => (i === k ? (v + 1) % (t.cut + 1) : v)))}>
                <rect x={x} y={y} width={BOX_W} height={64} rx={7} fill={red[k] ? TPAL.warnSoft : state.cuts[k] > 0 ? TPAL.accentSoft : "#ffffff"} stroke={c} strokeWidth={2} />
                <T x={x + BOX_W / 2} y={y + 19} size={13.5} bold>
                  {t.name}
                </T>
                <T x={x + BOX_W / 2} y={y + 38} size={13.5} bold color={c}>
                  {days(daysOf(state.cuts, k))}
                </T>
                <T x={x + BOX_W / 2} y={y + 56} size={11.5} color={TPAL.muted}>
                  {t.cut === 0 ? "fija" : `${t.cost} € por día`}
                </T>
              </Press>
            );
          })}
          <Caption x={12} y={206} text="Duración de cada camino" />
          {paths.map(([name, ks], k) => {
            const d = ks.reduce((v, i) => v + daysOf(state.cuts, i), 0);
            const c = d > DEADLINE ? TPAL.warn : TPAL.ok;
            return (
              <g key={name} pointerEvents="none">
                <T x={12} y={228 + k * 27} size={12} bold anchor="start">
                  {name}
                </T>
                <rect x={110} y={216 + k * 27} width={104} height={16} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
                {tested && <rect x={110} y={216 + k * 27} width={q(d * 8)} height={16} fill={d > DEADLINE ? TPAL.warnSoft : TPAL.okSoft} stroke={c} strokeWidth={1.6} />}
                {tested && (
                  <T x={236} y={229 + k * 27} size={12.5} bold color={c} anchor="end">
                    {String(d)}
                  </T>
                )}
              </g>
            );
          })}
          <path d="M190,210 V264" stroke={TPAL.ink} strokeWidth={1.8} strokeDasharray="4 3" pointerEvents="none" />
          <T x={190} y={278} size={11.5} bold>
            día 10
          </T>
          <SpecRow x={256} y={212} w={208} label={`entrega ≤ ${DEADLINE} días`} value={tested ? days(s.total) : "sin probar"} status={!tested ? "pending" : s.total <= DEADLINE ? "ok" : "fail"} />
          <SpecRow x={256} y={240} w={208} label={`refuerzos ≤ ${BUDGET} €`} value={`${money} €`} status={!tested ? "pending" : money <= BUDGET ? "ok" : "fail"} />
          {tested && <Badge x={360} y={288} text={ok ? "entrega a tiempo" : s.total > DEADLINE ? "llega tarde" : "demasiado caro"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

export default function L04CaminoCritico() {
  const [state, setState] = useNotebookState("tec4-04", INITIAL, validate);
  const result = state.checked ? checkPlan(state.cuts) : null;
  const pages: NotebookPage[] = [
    { title: "El camino más largo", beats: 2, tutor: { say: ["Este método se llama PERT o del camino crítico."], doubts: [{ id: "largo", label: "¿Por qué manda el más largo?", message: "Porque el montaje espera a que lleguen los dos caminos. Aunque uno termine antes, no puede empezar sin el otro." }] } },
    { title: "Tareas con holgura", beats: 2, tutor: { say: ["Una tarea crítica tiene holgura cero."] } },
    { title: "Acortar cambia el camino", beats: 2, tutor: { say: ["Cada vez que acortas una tarea, vuelve a mirar qué camino es el más largo."] } },
    { title: "Adelanta la entrega", done: result?.ok === true, tutor: { say: ["Acortar cuesta dinero: horas extra, un envío urgente o más personas."], doubts: [{ id: "pista", label: "Dame una pista", message: "Hay que quitar 3 días a un camino y 2 al otro. Una tarea común los quita de los dos, así que compara su precio con la suma de las otras dos." }] } },
  ];
  return (
    <Notebook lessonId="tec4-04" title="Planificación y camino crítico" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; dependencias"
              title="El camino más largo"
              beat={beat}
              steps={[
                <p key="a">Cada flecha indica que una tarea no puede empezar hasta que acabe la anterior.</p>,
                <div key="b">
                  <p>El <strong>camino crítico</strong> es el más largo y marca lo que dura el proyecto:</p>
                  <Formula tex={String.raw`3 + 2 + 4 + 2 + 2 = 13\ \text{días}`} />
                </div>,
              ]}
            >
              <OrderScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; holgura"
              title="Tareas con holgura"
              beat={beat}
              steps={[
                <p key="a">La electrónica se hace mientras se compra y se monta la estructura.</p>,
                <div key="b">
                  <p>La <strong>holgura</strong> es lo que puede retrasarse sin mover la entrega:</p>
                  <Formula tex={String.raw`(2 + 4) - 5 = 1\ \text{día}`} />
                </div>,
              ]}
            >
              <SlackScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; recortar"
              title="Acortar cambia el camino"
              beat={beat}
              steps={[
                <p key="a">Para adelantar la entrega hay que acortar una tarea crítica.</p>,
                <div key="b">
                  <p>Si quitas 2 días a la estructura, ese camino baja a 11. Entonces pasa a mandar el otro.</p>
                  <Note tone="blue">Pagas 2 días y solo ganas 1.</Note>
                </div>,
              ]}
            >
              <CutScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="acortar un proyecto"
            title="Adelanta la entrega"
            lead={<>El proyecto dura 13 días. Entrégalo en {DEADLINE} sin gastar más de {BUDGET}&nbsp;€ en refuerzos.</>}
            hint="Pulsa una tarea para quitarle un día. Al llegar a su mínimo, vuelve a la duración inicial."
            action="Ejecutar el plan"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <PlanScene state={state} onChange={(cuts) => setState({ cuts, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}

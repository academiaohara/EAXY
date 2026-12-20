"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";

/** Química 2.º Bachillerato · 5 Cinética química · 2. Orden de reacción a partir de datos. */

/** 2 NO + O₂ → 2 NO₂: experimentos de velocidad inicial. Concentraciones en mol/L; v en 10⁻⁵ mol/(L·s). v = 25·[NO]²·[O₂]. */
export const EXPERIMENTS = [
  { no: 0.01, o2: 0.01, v: 2.5 },
  { no: 0.02, o2: 0.01, v: 10 },
  { no: 0.01, o2: 0.02, v: 5 },
  { no: 0.03, o2: 0.02, v: 45 },
];
/** Reto: órdenes m = 2 (NO) y n = 1 (O₂). */
export const TARGET = { m: 2, n: 1 };

type State = { m: number; n: number; checked: boolean };
const INITIAL: State = { m: 0, n: 0, checked: false };
const ord = (x: unknown) => typeof x === "number" && Number.isInteger(x) && x >= 0 && x <= 2;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { m: ord(s.m) ? (s.m as number) : 0, n: ord(s.n) ? (s.n as number) : 0, checked: s.checked === true };
};

/** Velocidades predichas con k ajustada al experimento 1. */
export const predicted = (m: number, n: number) => {
  const e0 = EXPERIMENTS[0];
  return EXPERIMENTS.map((e) => Math.round(e0.v * (e.no / e0.no) ** m * (e.o2 / e0.o2) ** n * 100) / 100);
};

export function checkOrders(m: number, n: number) {
  const p = predicted(m, n);
  const bad = EXPERIMENTS.map((e, i) => (Math.abs(p[i] - e.v) < 1e-6 ? 0 : i + 1)).filter(Boolean);
  if (!bad.length) return { ok: true, message: "Conseguido: v = k [NO]² [O₂], con k = 25 L²·mol⁻²·s⁻¹ y orden total 3. Al doblar [NO] la velocidad se multiplica por 4; al doblar [O₂], por 2." };
  return { ok: false, message: `Con m = ${m} y n = ${n}, la predicción no coincide en el experimento ${bad.join(" y ")}. Compara pares de experimentos donde solo cambia una concentración.` };
}

const SUP = ["⁰", "¹", "²"];

export default function L21Orden() {
  const [state, setState] = useNotebookState("qui2b-21", INITIAL, validate);
  const result = state.checked ? checkOrders(state.m, state.n) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;
  const p = predicted(state.m, state.n);
  const H = 3.6;

  const pages: NotebookPage[] = [
    {
      title: "Método de las velocidades iniciales",
      beats: 3,
      tutor: {
        say: ["Se mide la velocidad al principio, variando una concentración cada vez y dejando fijas las demás."],
        doubts: [{ id: "inicial", label: "¿Por qué la velocidad inicial?", message: "Al principio se conocen exactamente las concentraciones (las que se han puesto) y todavía no hay productos que puedan interferir." }],
      },
    },
    {
      title: "Del factor al orden",
      beats: 3,
      tutor: {
        say: ["Si la concentración se multiplica por un factor f, la velocidad se multiplica por f elevado al orden."],
        doubts: [{ id: "fracc", label: "¿Puede ser un orden fraccionario?", message: "Sí, en reacciones complejas aparecen órdenes como ½ o 1,5. En los problemas de bachillerato suelen ser 0, 1 o 2." }],
      },
    },
    {
      title: "La oxidación del NO",
      done: solved,
      tutor: {
        say: ["Ajusta los órdenes de NO y O₂ hasta que las barras predichas coincidan con las medidas en los cuatro experimentos."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Entre los experimentos 1 y 2 solo cambia [NO], que se duplica. ¿Por cuánto se multiplica v?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-21" title="Orden de reacción" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; una concentración cada vez">Método de las velocidades iniciales</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Para A + B → productos se preparan varias mezclas y se mide la velocidad inicial de cada una.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Entre el experimento 1 y el 2 solo se duplica [A]: la velocidad se cuadruplica.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Entre el 1 y el 3 solo se duplica [B]: la velocidad no cambia. La reacción es de orden 2 en A y 0 en B.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de tres experimentos de velocidad inicial">
                    {["exp.", "[A]", "[B]", "v"].map((h, j) => (
                      <text key={h} x={90 + j * 100} y={60} textAnchor="middle" fontSize={13} fill={C.muted}>{h}</text>
                    ))}
                    {[
                      ["1", "0,1", "0,1", "3"],
                      ["2", "0,2", "0,1", "12"],
                      ["3", "0,1", "0,2", "3"],
                    ].map((r, i) => (
                      <g key={i} opacity={i === 0 || beat >= i ? 1 : 0.25}>
                        {r.map((c, j) => (
                          <text key={j} x={90 + j * 100} y={110 + i * 50} textAnchor="middle" fontSize={15} fill={(i === 1 && (j === 1 || j === 3)) || (i === 2 && j === 2) ? C.curve : C.ink}>{c}</text>
                        ))}
                      </g>
                    ))}
                    {beat >= 1 && <text x={420} y={160} fontSize={12} fill={C.curve}>×4</text>}
                    {beat >= 2 && <text x={420} y={210} fontSize={12} fill={C.curve}>×1</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Demostrar; factor y exponente">Del factor al orden</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\dfrac{v_2}{v_1} = \left(\dfrac{[\text{A}]_2}{[\text{A}]_1}\right)^{m}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al duplicar la concentración: ×1 si el orden es 0; ×2 si es 1; ×4 si es 2.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Conocidos los órdenes, <em>k</em> se despeja de cualquier experimento: k = v / ([A]<sup>m</sup>[B]<sup>n</sup>).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Factor de velocidad al duplicar la concentración según el orden">
                    <line x1={60} y1={260} x2={420} y2={260} stroke={C.muted} />
                    {[1, 2, 4].map((f, m) =>
                      m === 0 || beat >= 1 ? (
                        <g key={m}>
                          <rect x={100 + m * 110} y={260 - f * 45} width={60} height={f * 45} fill={[C.muted, C.secant, C.curve][m]} opacity={0.7} />
                          <text x={130 + m * 110} y={252 - f * 45} textAnchor="middle" fontSize={13} fill={C.ink}>{`×${f}`}</text>
                          <text x={130 + m * 110} y={280} textAnchor="middle" fontSize={11} fill={C.ink}>{`orden ${m}`}</text>
                        </g>
                      ) : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">La oxidación del NO</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Para 2 NO + O₂ → 2 NO₂ se han medido cuatro velocidades iniciales. Ajusta los órdenes de NO y de O₂ para que la ecuación de velocidad prediga los cuatro valores.</p>
                <p className="nb-caption">Arrastra los puntos de las dos escalas. Barra con borde: medida; barra rellena: predicha.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: órdenes de reacción del NO y el O₂">
                  <line x1={40} y1={200} x2={460} y2={200} stroke={C.muted} />
                  {EXPERIMENTS.map((e, i) => {
                    const x = 60 + i * 102;
                    const hp = Math.min(p[i], 50) * H;
                    return (
                      <g key={i}>
                        <rect x={x} y={200 - hp} width={34} height={hp} fill={`${color}88`} />
                        <rect x={x + 38} y={200 - e.v * H} width={34} height={e.v * H} fill="none" stroke={C.ink} strokeWidth={1.4} strokeDasharray="4 2" />
                        <text x={x + 36} y={216} textAnchor="middle" fontSize={10} fill={C.ink}>{`[NO] ${num(e.no)}`}</text>
                        <text x={x + 36} y={230} textAnchor="middle" fontSize={10} fill={C.ink}>{hsub(`[O₂] ${num(e.o2)}`)}</text>
                        {p[i] > 50 && <text x={x + 17} y={14} textAnchor="middle" fontSize={10} fill={color}>↑</text>}
                      </g>
                    );
                  })}
                  <text x={460} y={14} textAnchor="end" fontSize={12} fill={color}>{hsub(`v = k [NO]${SUP[state.m]} [O₂]${SUP[state.n]}`)}</text>
                  <Scale x0={200} y={264} width={120} min={0} max={2} step={1} value={state.m} label="orden NO" unit="" color={C.point} onChange={(v) => setState((s) => (s.m === v ? s : { ...s, m: v, checked: false }))} />
                  <Scale x0={200} y={300} width={120} min={0} max={2} step={1} value={state.n} label="orden O₂" unit="" color={C.point} onChange={(v) => setState((s) => (s.n === v ? s : { ...s, n: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

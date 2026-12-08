"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { LEVEL, Toggle, q } from "./dibujo";
import { T630, checkL6, lineCurrent, windingCurrent, windingVoltage, type Conn } from "./transformador";

/** Máquinas Eléctricas · Tema 1 · 6. Trifásicos: conexiones y cortocircuito en bornes. */

type State = { hv: Conn; lv: Conn; checked: boolean };
const INITIAL: State = { hv: "Y", lv: "D", checked: false };
const conn = (v: unknown, d: Conn): Conn => (v === "Y" || v === "D" ? v : d);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { hv: conn(s.hv, "Y"), lv: conn(s.lv, "D"), checked: s.checked === true };
};

/** Bobina corta entre dos puntos. */
function Winding({ x1, y1, x2, y2, color }: { x1: number; y1: number; x2: number; y2: number; color: string }) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const a = q((Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI);
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={1.6} />
      <rect x={mx - 18} y={my - 7} width={36} height={14} rx={4} fill="#fffef7" stroke={color} strokeWidth={2} transform={`rotate(${a} ${mx} ${my})`} />
    </g>
  );
}

/** Estrella o triángulo centrado en (cx, cy), con los bornes de línea arriba. */
export function Connection({ cx, cy, kind, color, neutral = false }: { cx: number; cy: number; kind: Conn; color: string; neutral?: boolean }) {
  const R = 52;
  const pts = [-90, 30, 150].map((d) => [q(cx + R * Math.cos((d * Math.PI) / 180)), q(cy + R * Math.sin((d * Math.PI) / 180))] as const);
  return (
    <g>
      {kind === "Y"
        ? pts.map(([x, y], k) => <Winding key={k} x1={cx} y1={cy} x2={x} y2={y} color={color} />)
        : pts.map(([x, y], k) => {
            const [x2, y2] = pts[(k + 1) % 3]!;
            return <Winding key={k} x1={x} y1={y} x2={x2} y2={y2} color={color} />;
          })}
      {pts.map(([x, y], k) => (
        <circle key={k} cx={x} cy={y} r={4} fill={color} />
      ))}
      {kind === "Y" && neutral && (
        <g>
          <circle cx={cx} cy={cy} r={4} fill={C.ink} />
          <line x1={cx} y1={cy} x2={cx} y2={cy + 70} stroke={C.ink} strokeDasharray="4 3" />
          <text x={cx + 6} y={cy + 66} fontSize={12} fill={C.ink}>N</text>
        </g>
      )}
    </g>
  );
}

const fmt = (v: number, d = 1) => plainRelation(v, d);

export default function L06Trifasico() {
  const [state, setState] = useNotebookState("me1-06", INITIAL, validate);
  const result = state.checked ? checkL6(state.hv, state.lv) : null;
  const solved = result?.ok === true;
  const i1 = lineCurrent(T630.sn, T630.u1);
  const i2 = lineCurrent(T630.sn, T630.u2);
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    { title: "Línea y bobina: estrella y triángulo", beats: 2 },
    { title: "Cortocircuito en bornes", beats: 2 },
    { title: "Cómo se calcula: corrientes de línea y de bobina" },
    { title: "Reto: conecta el Dyn", done: solved },
  ];

  return (
    <Notebook lessonId="me1-06" title="Trifásicos: conexiones y cortocircuito" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · lo que ve cada bobina">Línea y bobina: estrella y triángulo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Estrella (Y, y):</strong> cada bobina va entre una fase y el neutro. Su corriente es la de línea y su tensión, la de línea entre √3.</p>
                    <Formula tex={String.raw`I_{bob} = I_L,\quad U_{bob} = \frac{U_L}{\sqrt 3}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Triángulo (D, d):</strong> cada bobina va entre dos fases. Su tensión es la de línea y su corriente, la de línea entre √3.</p>
                    <Formula tex={String.raw`U_{bob} = U_L,\quad I_{bob} = \frac{I_L}{\sqrt 3}`} />
                    <Note tone="blue">La potencia es la misma con las dos: S = √3·U<sub>L</sub>·I<sub>L</sub>.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Conexión en estrella y conexión en triángulo">
                    <Connection cx={130} cy={150} kind="Y" color={C.curve} neutral />
                    <text x={130} y={290} textAnchor="middle" fontSize={14} fill={C.curve}>estrella</text>
                    {beat >= 1 && <Connection cx={350} cy={160} kind="D" color={C.point} />}
                    {beat >= 1 && <text x={350} y={290} textAnchor="middle" fontSize={14} fill={C.point}>triángulo</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · solo la impedancia de cortocircuito limita la corriente">Cortocircuito en bornes</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si el secundario se cortocircuita con la tensión nominal en el primario, solo Z<sub>cc</sub> limita la corriente. Como U<sub>cc</sub> hace circular I<sub>n</sub>:</p>
                    <Formula tex={String.raw`I_{cc} = \frac{U_n}{Z_{cc}} = \frac{I_n}{\varepsilon_{cc}}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Vale para las corrientes de línea de los dos lados. Para la corriente que soporta cada bobina, se aplica después la conexión de ese lado.</p>
                    <Note tone="red">Con ε<sub>cc</sub> = 6 %, la corriente de cortocircuito es casi 17 veces la nominal.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Corriente de cortocircuito frente a la nominal">
                    <line x1={60} y1={270} x2={440} y2={270} stroke={C.muted} />
                    <rect x={120} y={270 - 12} width={60} height={12} fill={C.curve} />
                    <text x={150} y={292} textAnchor="middle" fontSize={13} fill={C.curve}>Iₙ</text>
                    {beat >= 1 && <rect x={280} y={270 - 12 / 0.06} width={60} height={12 / 0.06} fill={C.derivative} opacity={0.8} />}
                    {beat >= 1 && <text x={310} y={292} textAnchor="middle" fontSize={13} fill={C.derivative}>Iₙ / 0,06</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
<PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: corrientes de línea y de bobina</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: potencia, tensiones de línea, conexión y tensión de cortocircuito. Se pide la corriente de línea o la de cada bobina, en servicio o en un cortocircuito.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me1-06-calculo"
                  steps={[
                    { tex: String.raw`I_{n} = \frac{S_n}{\sqrt3\,U_{n}}`, reason: "Corriente nominal de línea en cada lado, siempre con la tensión de línea." },
                    { tex: String.raw`I_{cc} = \frac{I_n}{\varepsilon_{cc}}`, reason: "Cortocircuito en bornes con red de potencia infinita: solo limita la impedancia de cortocircuito." },
                    { tex: String.raw`\text{triángulo: } I_{bob} = \frac{I_{L}}{\sqrt3},\quad U_{bob} = U_{L}`, reason: "En triángulo la bobina ve la tensión de línea y lleva la corriente de línea entre raíz de 3." },
                    { tex: String.raw`\text{estrella: } I_{bob} = I_{L},\quad U_{bob} = \frac{U_{L}}{\sqrt3}`, reason: "En estrella la bobina lleva la corriente de línea y ve la tensión de fase." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: conecta el Dyn</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El transformador de 630 kVA, 20 kV/400 V, tiene las bobinas de alta aisladas para 20 kV. En baja tiene que alimentar motores a 400 V y alumbrado a 230 V. Elige la conexión de cada lado.</p>
                <p className="nb-caption">Pulsa Y o D en cada devanado.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: conexión de alta y de baja">
                  <text x={120} y={30} textAnchor="middle" fontSize={14} fill={C.curve}>alta · 20 kV</text>
                  <text x={360} y={30} textAnchor="middle" fontSize={14} fill={C.point}>baja · 400 V</text>
                  <Toggle x={70} y={42} w={44} label="Y" on={state.hv === "Y"} color={C.curve} onPress={() => set({ hv: "Y" })} />
                  <Toggle x={126} y={42} w={44} label="D" on={state.hv === "D"} color={C.curve} onPress={() => set({ hv: "D" })} />
                  <Toggle x={310} y={42} w={44} label="y" on={state.lv === "Y"} color={C.point} onPress={() => set({ lv: "Y" })} />
                  <Toggle x={366} y={42} w={44} label="d" on={state.lv === "D"} color={C.point} onPress={() => set({ lv: "D" })} />
                  <Connection cx={120} cy={150} kind={state.hv} color={C.curve} />
                  <Connection cx={360} cy={150} kind={state.lv} color={C.point} neutral />
                  <text x={120} y={262} textAnchor="middle" fontSize={13} fill={state.hv === "D" ? C.tangent : C.derivative}>{`bobina: ${fmt(windingVoltage(T630.u1, state.hv) / 1000, 2)} kV`}</text>
                  <text x={120} y={282} textAnchor="middle" fontSize={13} fill={C.curve}>{`${fmt(windingCurrent(i1, state.hv))} A nominales`}</text>
                  <text x={360} y={262} textAnchor="middle" fontSize={13} fill={state.lv === "Y" ? C.tangent : C.derivative}>{state.lv === "Y" ? "con neutro: 230 V" : "sin neutro"}</text>
                  <text x={360} y={282} textAnchor="middle" fontSize={13} fill={C.point}>{`${fmt(windingCurrent(i2, state.lv), 0)} A nominales`}</text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";

/** Química 2.º Bachillerato · 2 Sistema periódico · 2. Energías de ionización. */

/** Primera energía de ionización (kJ/mol) de Z = 1 a 20. */
export const FIRST_IE = [1312, 2372, 520, 900, 801, 1086, 1402, 1314, 1681, 2081, 496, 738, 578, 786, 1012, 1000, 1251, 1521, 419, 590];
export const FIRST_SYMBOLS = ["H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne", "Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar", "K", "Ca"];

/** Reto: energías sucesivas de un elemento X del periodo 3 (aluminio). El salto está tras la tercera → 3 electrones de valencia, grupo 13. */
export const MYSTERY = [578, 1817, 2745, 11577, 14842];
export const VALENCE = 3;

type State = { cut: number; checked: boolean };
const INITIAL: State = { cut: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.cut === "number" && Number.isInteger(s.cut) && s.cut >= 1 && s.cut <= 4;
  return { cut: ok ? (s.cut as number) : 1, checked: s.checked === true };
};

/** Cociente entre la energía que hay justo después del corte y la de justo antes. */
export const jumpAt = (cut: number) => MYSTERY[cut] / MYSTERY[cut - 1];

export function checkJump(cut: number) {
  if (cut === VALENCE)
    return { ok: true, message: `Conseguido: de la 3.ª a la 4.ª energía hay un salto de ×${num(jumpAt(3), 1)}. El cuarto electrón saldría de la capa interna (2p). X tiene 3 electrones de valencia: grupo 13, el aluminio.` };
  return { ok: false, message: `En ese corte la energía solo se multiplica por ${num(jumpAt(cut), 1)}: los dos electrones siguen siendo de la misma capa. Busca el salto grande.` };
}

const LOG0 = Math.log10(300);
const LOG1 = Math.log10(30000);
const toY = (kj: number, y0: number, h: number) => y0 - ((Math.log10(kj) - LOG0) / (LOG1 - LOG0)) * h;

export default function L06Ionizacion() {
  const [state, setState] = useNotebookState("qui2b-06", INITIAL, validate);
  const result = state.checked ? checkJump(state.cut) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;

  const pages: NotebookPage[] = [
    {
      title: "Primera energía de ionización",
      beats: 3,
      tutor: {
        say: ["La energía de ionización mide lo que cuesta arrancar el electrón más externo de un átomo en estado gaseoso."],
        doubts: [{ id: "picos", label: "¿Por qué el B está por debajo del Be?", message: "El electrón del boro está en un 2p, algo más alejado y apantallado por los 2s. En el oxígeno pasa algo parecido: su cuarto electrón 2p entra en un orbital ya ocupado y la repulsión lo hace más fácil de arrancar que el del nitrógeno." }],
      },
    },
    {
      title: "Energías sucesivas",
      beats: 3,
      tutor: {
        say: ["Cada electrón que sale cuesta más que el anterior, pero hay un momento en que el coste se dispara."],
        doubts: [{ id: "por-que", label: "¿Por qué crecen siempre?", message: "Cada electrón se arranca de un ion cada vez más positivo, que lo atrae más." }],
      },
    },
    {
      title: "El elemento X",
      done: solved,
      tutor: {
        say: ["Coloca el corte donde está el salto entre electrones de valencia y electrones internos."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Compara cada barra con la anterior: en un mismo nivel crecen poco; al cambiar de capa, se multiplican por más de 4." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-06" title="Energías de ionización" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; de H a Ca">Primera energía de ionización</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="X(g) \to X^{+}(g) + e^-;\quad \Delta H = EI_1" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Crece a lo largo de un periodo (sube Z<sub>ef</sub>) y disminuye al bajar en un grupo (el electrón está más lejos).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Los gases nobles marcan los máximos; los alcalinos, los mínimos.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Primera energía de ionización de los elementos 1 a 20">
                    <line x1={40} y1={270} x2={460} y2={270} stroke={C.muted} />
                    {FIRST_IE.map((e, i) => {
                      const h = (e / 2400) * 220;
                      const noble = [1, 9, 17].includes(i);
                      const alk = [2, 10, 18].includes(i);
                      const fill = beat >= 2 && noble ? C.curve : beat >= 2 && alk ? C.secant : beat >= 1 && i >= 10 && i <= 17 ? C.point : `${C.muted}66`;
                      return (
                        <g key={i}>
                          <rect x={46 + i * 20.5} y={270 - h} width={14} height={h} fill={fill} />
                          <text x={53 + i * 20.5} y={284} textAnchor="middle" fontSize={8} fill={C.ink}>{FIRST_SYMBOLS[i]}</text>
                        </g>
                      );
                    })}
                    <text x={40} y={30} fontSize={10} fill={C.muted}>{hsub("EI₁ (kJ/mol)")}</text>
                    {[1000, 2000].map((e) => (
                      <text key={e} x={36} y={274 - (e / 2400) * 220} textAnchor="end" fontSize={9} fill={C.muted}>{e}</text>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Demostrar; el magnesio">Energías sucesivas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El magnesio es [Ne] 3s². Arrancar sus dos electrones 3s cuesta 738 y 1451 kJ/mol.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El tercero sale de la capa 2p, mucho más cerca del núcleo: 7733 kJ/mol, más de cinco veces más.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">El número de energías antes del gran salto es el número de electrones de valencia. Por eso el magnesio forma Mg²⁺ y nunca Mg³⁺.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Energías de ionización sucesivas del magnesio">
                    <line x1={80} y1={260} x2={420} y2={260} stroke={C.muted} />
                    {[738, 1451, 7733].map((e, i) =>
                      i < 2 || beat >= 1 ? (
                        <g key={i}>
                          <rect x={120 + i * 100} y={260 - (e / 8000) * 200} width={50} height={(e / 8000) * 200} fill={i === 2 ? C.curve : C.point} />
                          <text x={145 + i * 100} y={252 - (e / 8000) * 200} textAnchor="middle" fontSize={11} fill={C.ink}>{e}</text>
                          <text x={145 + i * 100} y={278} textAnchor="middle" fontSize={11} fill={C.ink}>{hsub(`EI${["₁", "₂", "₃"][i]}`)}</text>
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">El elemento X</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">X es un elemento del periodo 3. Estas son sus cinco primeras energías de ionización. Coloca el corte justo donde se pasa de electrones de valencia a electrones internos.</p>
                <p className="nb-caption">Arrastra el punto de la escala del corte. La escala vertical es logarítmica.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: salto en las energías de ionización del elemento X">
                  <line x1={60} y1={240} x2={440} y2={240} stroke={C.muted} />
                  {[1000, 10000].map((e) => (
                    <g key={e}>
                      <line x1={56} y1={toY(e, 240, 200)} x2={440} y2={toY(e, 240, 200)} stroke={C.muted} strokeDasharray="2 4" />
                      <text x={52} y={toY(e, 240, 200) + 4} textAnchor="end" fontSize={9} fill={C.muted}>{e}</text>
                    </g>
                  ))}
                  {MYSTERY.map((e, i) => (
                    <g key={i}>
                      <rect x={84 + i * 72} y={toY(e, 240, 200)} width={40} height={240 - toY(e, 240, 200)} fill={i < state.cut ? `${color}cc` : `${C.muted}77`} />
                      <text x={104 + i * 72} y={toY(e, 240, 200) - 6} textAnchor="middle" fontSize={10} fill={C.ink}>{e}</text>
                      <text x={104 + i * 72} y={256} textAnchor="middle" fontSize={11} fill={C.ink}>{hsub(`EI${["₁", "₂", "₃", "₄", "₅"][i]}`)}</text>
                    </g>
                  ))}
                  <line x1={84 + state.cut * 72 - 16} y1={30} x2={84 + state.cut * 72 - 16} y2={244} stroke={color} strokeWidth={2} strokeDasharray="6 4" />
                  <text x={84 + state.cut * 72 - 16} y={24} textAnchor="middle" fontSize={11} fill={color}>{`×${num(jumpAt(state.cut), 1)}`}</text>
                  <text x={440} y={24} textAnchor="end" fontSize={12} fill={color}>{`${state.cut} e⁻ de valencia`}</text>
                  <Scale x0={200} y={296} width={140} min={1} max={4} step={1} value={state.cut} label="corte" unit="" color={C.point} onChange={(c) => setState((s) => (s.cut === c ? s : { cut: c, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

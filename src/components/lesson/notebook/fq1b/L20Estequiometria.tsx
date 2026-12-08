"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";

/** Física y Química 1.º Bachillerato · 05 Cantidad de sustancia · 4. Estequiometría de partida. */

/** CaCO₃ → CaO + CO₂. Masas molares con Ca = 40, C = 12, O = 16. */
export const M_CACO3 = 100;
export const M_CAO = 56;
/** Reto: caliza del 80 % para obtener 56 g de CaO → 125 g. */
export const PURITY = 0.8;
export const TARGET_CAO = 56;
export const G_MAX = 200;
export const G_STEP = 5;

type State = { g: number; checked: boolean };
const INITIAL: State = { g: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.g === "number" && Number.isInteger(s.g) && s.g % G_STEP === 0 && s.g >= 0 && s.g <= G_MAX;
  return { g: ok ? (s.g as number) : 0, checked: s.checked === true };
};

export const pureMass = (g: number) => g * PURITY;
export const molesCaCO3 = (g: number) => pureMass(g) / M_CACO3;
export const limeFrom = (g: number) => molesCaCO3(g) * M_CAO;

export function checkLimestone(g: number) {
  const cao = limeFrom(g);
  if (g === 0) return { ok: false, message: "Sin caliza no se obtiene cal. Pon mineral en el horno." };
  if (Math.abs(cao - TARGET_CAO) < 1e-9) return { ok: true, message: "Conseguido: 56 g de CaO son 1 mol, que sale de 1 mol de CaCO₃ (100 g puros). Con un 80 % de pureza: 100 / 0,8 = 125 g de caliza." };
  return { ok: false, message: `${g} g de caliza llevan 0,8 · ${g} ${plainRelation(pureMass(g))} g de CaCO₃ y dan ${plainRelation(cao)} g de CaO. ${cao < TARGET_CAO ? "Falta caliza." : "Sobra caliza."}` };
}

/** Horno con la masa de caliza como montón. */
function Kiln({ x, y, level, color }: { x: number; y: number; level: number; color: string }) {
  const h = Math.min(1, level) * 70;
  return (
    <g>
      <path d={`M${x - 60},${y} L${x - 60},${y + 90} L${x + 60},${y + 90} L${x + 60},${y}`} fill="none" stroke={C.ink} strokeWidth={2} />
      {level > 0 && <rect x={x - 56} y={y + 86 - h} width={112} height={h} fill={`${color}55`} stroke={color} />}
      <text x={x} y={y + 112} textAnchor="middle" fontSize={12} fill={C.muted}>
        horno
      </text>
    </g>
  );
}

const METHOD = [
  { a: "1. masa pura", b: "m · pureza" },
  { a: "2. moles", b: "n = m / M" },
  { a: "3. proporción", b: "coeficientes" },
  { a: "4. masa", b: "m = n · M" },
];

export default function L20Estequiometria() {
  const [state, setState] = useNotebookState("fq1b-20", INITIAL, validate);
  const result = state.checked ? checkLimestone(state.g) : null;
  const solved = result?.ok === true;
  const g = state.g;
  const cao = limeFrom(g);

  const pages: NotebookPage[] = [
    {
      title: "La ecuación ajustada",
      beats: 2,
      tutor: {
        say: ["Los coeficientes de una ecuación ajustada son proporciones entre moles, no entre gramos."],
        doubts: [{ id: "masa", label: "¿Se conserva la masa?", message: "Sí: 100 g de CaCO₃ dan 56 g de CaO y 44 g de CO₂. Lo que no se conserva es el número de moles." }],
      },
    },
    {
      title: "Reactivos impuros",
      beats: 4,
      tutor: {
        say: ["Si el reactivo no es puro, solo reacciona la parte pura. Se calcula primero esa masa y luego se pasa a moles."],
        doubts: [{ id: "rendimiento", label: "¿Y si la reacción no es completa?", message: "Eso es el rendimiento: se multiplica lo teórico por el porcentaje que de verdad se obtiene." }],
      },
    },
    {
      title: "Carga el horno de cal",
      done: solved,
      tutor: {
        say: ["Quieres 56 g de cal viva, CaO, con una caliza del 80 % de CaCO₃. Carga el horno con la masa justa."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "56 g de CaO son 1 mol. Hace falta 1 mol de CaCO₃, 100 g puros. ¿Cuánta caliza lleva 100 g puros?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-20" title="Estequiometría de partida" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · proporción en moles">La ecuación ajustada</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Al calentar la caliza se descompone en cal viva y dióxido de carbono. La ecuación está ajustada: hay los mismos átomos a cada lado.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>1 mol de CaCO₃ da 1 mol de CaO y 1 mol de CO₂. En masa: 100 g → 56 g + 44 g.</p>
                    <Note tone="blue">Los coeficientes relacionan moles; para hablar de gramos hay que pasar por las masas molares.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Descomposición del carbonato de calcio en óxido de calcio y dióxido de carbono">
                    <text x={80} y={140} textAnchor="middle" fontSize={24} fill={C.ink}>
                      CaCO₃
                    </text>
                    <Arrow x1={140} y1={132} x2={200} y2={132} color={C.derivative} />
                    <text x={170} y={118} textAnchor="middle" fontSize={11} fill={C.muted}>
                      calor
                    </text>
                    <text x={270} y={140} textAnchor="middle" fontSize={24} fill={C.ink}>
                      CaO
                    </text>
                    <text x={320} y={140} textAnchor="middle" fontSize={24} fill={C.ink}>
                      +
                    </text>
                    <text x={385} y={140} textAnchor="middle" fontSize={24} fill={C.ink}>
                      CO₂
                    </text>
                    {beat >= 1 &&
                      [
                        { x: 80, a: "1 mol", b: "100 g" },
                        { x: 270, a: "1 mol", b: "56 g" },
                        { x: 385, a: "1 mol", b: "44 g" },
                      ].map((t) => (
                        <g key={t.x}>
                          <text x={t.x} y={180} textAnchor="middle" fontSize={14} fill={C.derivative}>
                            {t.a}
                          </text>
                          <text x={t.x} y={205} textAnchor="middle" fontSize={14} fill={C.curve}>
                            {t.b}
                          </text>
                        </g>
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · el método">Reactivos impuros</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una caliza del 80 % lleva 80 g de CaCO₃ por cada 100 g de roca. El resto no reacciona.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con la masa pura se calculan los moles.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Los coeficientes dan los moles del producto.</p>
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <Formula tex="m_{\text{producto}} = n \cdot M" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro pasos del cálculo estequiométrico con pureza">
                    {METHOD.slice(0, beat + 1).map((st, i) => (
                      <g key={st.a}>
                        <rect x={90} y={50 + i * 62} width={300} height={44} rx={10} fill={`${C.curve}18`} stroke={C.curve} />
                        <text x={110} y={77 + i * 62} fontSize={14} fill={C.ink}>
                          {st.a}
                        </text>
                        <text x={370} y={77 + i * 62} textAnchor="end" fontSize={14} fill={C.derivative}>
                          {st.b}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Carga el horno de cal</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Quieres obtener 56 g de cal viva, CaO, calentando una caliza que tiene un 80 % de CaCO₃. ¿Qué masa de caliza cargas? (Ca = 40, C = 12, O = 16)</p>
                <p className="nb-caption">Arrastra el punto de la escala: debajo se ven la masa pura, los moles y la cal que sale.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: masa de caliza para obtener 56 gramos de cal viva">
                  <Kiln x={130} y={40} level={g / G_MAX} color={solved ? C.tangent : C.point} />
                  <text x={330} y={70} textAnchor="middle" fontSize={13} fill={C.ink}>
                    {`CaCO₃ puro: 0,8 · ${g} ${plainRelation(pureMass(g))} g`}
                  </text>
                  <text x={330} y={100} textAnchor="middle" fontSize={13} fill={C.ink}>
                    {`n ${plainRelation(molesCaCO3(g), 2)} mol`}
                  </text>
                  <text x={330} y={140} textAnchor="middle" fontSize={16} fill={solved ? C.tangent : C.derivative}>
                    {`CaO ${plainRelation(cao)} g`}
                  </text>
                  <text x={330} y={165} textAnchor="middle" fontSize={11} fill={C.muted}>
                    objetivo: 56 g
                  </text>
                  <Scale x0={150} y={250} width={220} min={0} max={G_MAX} step={G_STEP} value={g} label="caliza" unit="g" color={C.point} onChange={(v) => setState((s) => (s.g === v ? s : { g: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

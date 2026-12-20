"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { CajaTallerSketch, HornoCalSketch } from "./tema5-sketches";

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

/** Horno con la masa de caliza (80 % pura y 20 % impurezas). */
function Kiln({ x, y, level, color }: { x: number; y: number; level: number; color: string }) {
  const totalH = Math.min(1, level) * 84;
  const pureH = totalH * PURITY;
  const inertH = totalH - pureH;
  return (
    <g>
      <path d={`M${x - 56},${y} L${x - 56},${y + 104} L${x + 56},${y + 104} L${x + 56},${y}`} fill="#fffef7" stroke={C.ink} strokeWidth={2.2} strokeLinejoin="round" />
      {level > 0 && (
        <g>
          <rect x={x - 52} y={y + 100 - pureH} width={104} height={pureH} fill={`${color}55`} stroke={color} />
          <rect x={x - 52} y={y + 100 - totalH} width={104} height={inertH} fill={`${C.muted}44`} stroke={C.muted} />
        </g>
      )}
      <text x={x} y={y + 122} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
        80 % pura · 20 % ganga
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
  const exactCao = Math.abs(cao - TARGET_CAO) < 1e-9;
  const ratio = Math.min(1, cao / TARGET_CAO);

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
    <Notebook lessonId="fq1b-20" title="Estequiometría de partida" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; proporción en moles">La ecuación ajustada</PageHeading>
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
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={24} width={220} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={142} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      Conservación de la masa
                    </text>
                    <HornoCalSketch x={418} y={50} w={48} />

                    <rect x={38} y={96} width={104} height={54} rx={10} fill="#fffef7" stroke="#d9d0be" />
                    <text x={90} y={130} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.ink}>
                      {hsub("CaCO₃")}
                    </text>
                    <Arrow x1={152} y1={124} x2={208} y2={124} color={C.derivative} />
                    <text x={180} y={110} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                      calor
                    </text>

                    <rect x={216} y={96} width={86} height={54} rx={10} fill="#fffef7" stroke="#d9d0be" />
                    <text x={259} y={130} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.ink}>
                      CaO
                    </text>
                    <text x={322} y={130} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.ink}>
                      +
                    </text>
                    <rect x={342} y={96} width={96} height={54} rx={10} fill="#fffef7" stroke="#d9d0be" />
                    <text x={390} y={130} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.ink}>
                      {hsub("CO₂")}
                    </text>

                    {beat >= 1 &&
                      [
                        { x: 90, a: "1 mol", b: "100 g" },
                        { x: 259, a: "1 mol", b: "56 g" },
                        { x: 390, a: "1 mol", b: "44 g" },
                      ].map((t) => (
                        <g key={t.x}>
                          <rect x={t.x - 38} y={168} width={76} height={52} rx={9} fill="#fffef7" stroke="#d9d0be" />
                          <text x={t.x} y={189} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                            {t.a}
                          </text>
                          <text x={t.x} y={209} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.curve}>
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
              <PageHeading eyebrow="Explicar; el método">Reactivos impuros</PageHeading>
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
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <CajaTallerSketch x={420} y={50} w={44} />

                    {METHOD.slice(0, beat + 1).map((st, i) => (
                      <g key={st.a}>
                        {i > 0 && <line x1={210} x2={210} y1={42 + (i - 1) * 60 + 42} y2={42 + i * 60} stroke={C.curve} strokeDasharray="3 3" />}
                        <rect x={44} y={42 + i * 60} width={332} height={42} rx={10} fill="#fffef7" stroke={C.curve} strokeWidth={1.4} />
                        <text x={64} y={68 + i * 60} fontSize={14} fontWeight={600} fill={C.ink}>
                          {st.a}
                        </text>
                        <text x={356} y={68 + i * 60} textAnchor="end" fontSize={14} fontWeight={700} fill={C.derivative}>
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Carga el horno de cal</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Quieres obtener 56 g de cal viva, CaO, calentando una caliza que tiene un 80 % de CaCO₃. ¿Qué masa de caliza cargas? (Ca = 40, C = 12, O = 16)</p>
                <p className="nb-caption">Arrastra el punto de la escala: debajo se ven la masa pura, los moles y la cal que sale.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: masa de caliza para obtener 56 gramos de cal viva">
                  <rect x={14} y={10} width={204} height={240} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.3} />
                  <HornoCalSketch x={46} y={38} w={38} />
                  <text x={136} y={36} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
                    {`${g} g de caliza`}
                  </text>
                  <Kiln x={116} y={76} level={g / G_MAX} color={solved ? C.tangent : C.point} />

                  <rect x={226} y={10} width={240} height={240} rx={12} fill="#faf6ec" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.5} />
                  <text x={240} y={32} fontSize={11.5} fontWeight={600} fill={C.muted}>
                    Estación estequiométrica
                  </text>

                  {[
                    { y: 42, label: "CaCO₃ puro (80 %)", val: `0,8 · ${g} ${plainRelation(pureMass(g))} g`, col: C.ink },
                    { y: 92, label: "Moles que reaccionan", val: `n ${plainRelation(molesCaCO3(g), 2)} mol`, col: C.secant },
                    { y: 142, label: "Cal viva obtenida (CaO)", val: `CaO ${plainRelation(cao)} g`, col: solved ? C.tangent : C.derivative },
                  ].map((row) => (
                    <g key={row.label}>
                      <rect x={238} y={row.y} width={216} height={42} rx={9} fill="#fffef7" stroke="#d9d0be" />
                      <text x={250} y={row.y + 16} fontSize={10.5} fill={C.muted}>
                        {row.label}
                      </text>
                      <text x={250} y={row.y + 34} fontSize={13} fontWeight={700} fill={row.col}>
                        {hsub(row.val)}
                      </text>
                    </g>
                  ))}

                  <rect x={238} y={194} width={216} height={14} rx={7} fill="#fffef7" stroke="#d9d0be" />
                  {ratio > 0 && (
                    <rect x={238} y={194} width={ratio * 216} height={14} rx={7} fill={exactCao ? C.tangent : cao > TARGET_CAO ? C.curve : C.derivative} />
                  )}
                  <text x={346} y={230} textAnchor="middle" fontSize={11} fontWeight={600} fill={exactCao ? C.tangent : C.muted}>
                    {exactCao ? "56 g de CaO exactos ✓" : "objetivo: 56 g de CaO"}
                  </text>

                  <Scale x0={150} y={288} width={220} min={0} max={G_MAX} step={G_STEP} value={g} label="caliza" unit="g" color={C.point} onChange={(v) => setState((s) => (s.g === v ? s : { g: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

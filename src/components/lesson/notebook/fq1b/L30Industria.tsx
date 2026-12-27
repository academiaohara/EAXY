"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { ChimeneaIndustriaSketch, CocheVelocidadSketch, TierraSketch } from "./tema7-sketches";

/** Física y Química 1.º Bachillerato · 07 Reacciones químicas · 5. Aplicaciones industriales y ambientales. */

/** Haber: N₂ + 3 H₂ → 2 NH₃. Con 1000 kg de N₂, la teoría da 1000 · 34 / 28 kg de NH₃. */
export const N2_KG = 1000;
export const THEORETICAL_KG = (N2_KG * 34) / 28;
/** Reto: rendimiento con el que salen 850 kg de NH₃ → 70 %. */
export const TARGET_KG = 850;
export const TARGET_YIELD = 70;
export const Y_STEP = 5;

type State = { y: number; checked: boolean };
const INITIAL: State = { y: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.y === "number" && Number.isInteger(s.y) && s.y % Y_STEP === 0 && s.y >= 0 && s.y <= 100;
  return { y: ok ? (s.y as number) : 0, checked: s.checked === true };
};

export const realKg = (y: number) => (N2_KG * 34 * y) / (28 * 100);
/** Economía atómica: masa del producto deseado entre la masa de todos los reactivos. */
export const atomEconomy = (product: number, reactants: number) => (product / reactants) * 100;

export function checkPlant(y: number) {
  const kg = realKg(y);
  if (y === TARGET_YIELD) return { ok: true, message: "Conseguido: la teoría da 1000 · 34 / 28 ≈ 1214 kg; 850 / 1214 ≈ 0,70, un rendimiento del 70 %." };
  return { ok: false, message: `Con un ${y} % salen ${plainRelation(kg, 0)} kg de NH₃. ${kg < TARGET_KG ? "Faltan." : "Sobran."}` };
}

export default function L30Industria() {
  const [state, setState] = useNotebookState("fq1b-30", INITIAL, validate);
  const result = state.checked ? checkPlant(state.y) : null;
  const solved = result?.ok === true;
  const y = state.y;
  const kg = realKg(y);
  const exactY = y === TARGET_YIELD;
  const PX = 148 / THEORETICAL_KG;

  const pages: NotebookPage[] = [
    {
      title: "Rendimiento y economía atómica",
      beats: 3,
      tutor: {
        say: ["Una industria no solo mira cuánto producto saca, también cuánto de lo que pone acaba en el producto."],
        doubts: [{ id: "verde", label: "¿Qué es la química verde?", message: "Diseñar procesos con alta economía atómica, menos residuos, menos energía y reactivos menos peligrosos." }],
      },
    },
    {
      title: "Química y medio ambiente",
      beats: 3,
      tutor: {
        say: ["Los mismos cálculos estequiométricos dicen cuánto contaminante se emite."],
        doubts: [{ id: "catalizador", label: "¿Qué aporta un catalizador?", message: "Acelera la reacción sin gastarse; permite trabajar a menos temperatura y ahorrar energía." }],
      },
    },
    {
      title: "Ajusta la planta de amoníaco",
      done: solved,
      tutor: {
        say: ["La planta trata 1000 kg de N₂ con H₂ en exceso. Ajusta el rendimiento para que salgan 850 kg de NH₃."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "28 kg de N₂ dan 34 kg de NH₃. Calcula lo teórico y compáralo con 850." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-30" title="Aplicaciones industriales y ambientales" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; aprovechar los átomos">Rendimiento y economía atómica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El rendimiento compara el producto real con el teórico.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\text{EA} = \dfrac{M_{\text{producto deseado}}}{\sum M_{\text{reactivos}}} \cdot 100" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Haber: todo acaba en NH₃, EA = 100 %. Cal viva desde caliza: CaCO₃ → CaO + CO₂, EA = 56 / 100 = 56 %; el resto sale como CO₂.</p>
                    <Note tone="blue">Un proceso puede tener buen rendimiento y mala economía atómica.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Economía atómica del proceso Haber y de la calcinación de la caliza">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <TierraSketch x={418} y={50} w={48} />
                    <rect x={32} y={24} width={226} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={145} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      Economía atómica de dos procesos
                    </text>

                    {[
                      { name: "Síntesis Haber · NH₃", ea: atomEconomy(34, 34), waste: "sin subproductos" },
                      { name: "Caliza · CaO (+ CO₂)", ea: atomEconomy(56, 100), waste: "44 % sale como CO₂" },
                    ].map((r, i) => (
                      <g key={r.name} opacity={beat >= 2 || (beat >= 1 && i === 0) ? 1 : 0.25}>
                        <rect x={34} y={76 + i * 98} width={412} height={82} rx={10} fill="#fffef7" stroke="#d9d0be" />
                        <text x={50} y={98 + i * 98} fontSize={13.5} fontWeight={700} fill={C.ink}>
                          {hsub(r.name)}
                        </text>
                        <rect x={50} y={110 + i * 98} width={320} height={24} rx={5} fill={`${C.muted}22`} stroke={C.muted} />
                        <rect x={50} y={110 + i * 98} width={3.2 * r.ea} height={24} rx={5} fill={`${C.tangent}55`} />
                        <text x={382} y={127 + i * 98} fontSize={13.5} fontWeight={700} fill={C.tangent}>
                          {`${Math.round(r.ea)} %`}
                        </text>
                        <text x={50} y={149 + i * 98} fontSize={11} fill={C.muted}>
                          {hsub(r.waste)}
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
              <PageHeading eyebrow="Explicar; lo que sale por la chimenea">Química y medio ambiente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Quemar combustibles fósiles libera CO₂: cada 12 g de carbono quemado dan 44 g de CO₂.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El azufre del carbón da SO₂, que en la atmósfera forma ácido sulfúrico: lluvia ácida.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Los NOx de los motores dan ácido nítrico y ozono troposférico. Los catalizadores de los coches los reducen a N₂.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Contaminantes que salen de una chimenea">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <ChimeneaIndustriaSketch x={86} y={248} w={58} />
                    <CocheVelocidadSketch x={414} y={258} w={54} />

                    {[
                      { t: "CO₂ · efecto invernadero", y: 84 },
                      { t: "SO₂ → H₂SO₄ · lluvia ácida", y: 140 },
                      { t: "NOx → HNO₃ · smog", y: 196 },
                    ]
                      .filter((_, i) => i <= beat)
                      .map((r) => (
                        <g key={r.t}>
                          <line x1={114} y1={222} x2={162} y2={r.y} stroke={C.muted} strokeDasharray="3 3" strokeWidth={1.5} />
                          <rect x={164} y={r.y - 20} width={272} height={40} rx={10} fill="#fffef7" stroke={C.derivative} strokeWidth={1.4} />
                          <text x={300} y={r.y + 5} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.derivative}>
                            {hsub(r.t)}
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ajusta la planta de amoníaco</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una planta Haber trata 1000 kg de N₂ con H₂ en exceso: N₂ + 3 H₂ → 2 NH₃. ¿Con qué rendimiento salen 850 kg de amoníaco? (N = 14, H = 1)</p>
                <p className="nb-caption">Arrastra el punto de la escala de rendimiento. La barra gris es el amoníaco teórico; la de color, el real.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: rendimiento de la planta para obtener 850 kilos de amoníaco">
                  <rect x={14} y={10} width={452} height={244} rx={12} fill="#faf6ec" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.5} />
                  <ChimeneaIndustriaSketch x={428} y={42} w={42} />
                  <rect x={28} y={20} width={256} height={22} rx={10} fill="#fffef7" stroke="#d9d0be" />
                  <text x={156} y={35} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                    {hsub("1000 kg N₂ → máx. 1214 kg NH₃")}
                  </text>

                  <line x1={60} x2={394} y1={212} y2={212} stroke={C.muted} />
                  <rect x={96} y={212 - THEORETICAL_KG * PX} width={88} height={THEORETICAL_KG * PX} rx={4} fill={`${C.muted}33`} stroke={C.muted} strokeWidth={1.5} />
                  <text x={140} y={232} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                    teórico (100 %)
                  </text>
                  <text x={140} y={58} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.muted}>
                    ≈ 1214 kg
                  </text>

                  {kg > 0 && (
                    <rect x={244} y={212 - kg * PX} width={88} height={kg * PX} rx={4} fill={`${solved ? C.tangent : C.derivative}55`} stroke={solved ? C.tangent : C.derivative} strokeWidth={1.6} />
                  )}
                  <line x1={226} x2={352} y1={212 - TARGET_KG * PX} y2={212 - TARGET_KG * PX} stroke={C.ink} strokeDasharray="4 4" strokeWidth={1.6} />
                  <rect x={356} y={212 - TARGET_KG * PX - 11} width={66} height={22} rx={7} fill="#fffef7" stroke="#d9d0be" />
                  <text x={389} y={212 - TARGET_KG * PX + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.ink}>
                    850 kg
                  </text>
                  <text x={288} y={232} textAnchor="middle" fontSize={12} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {`real ${plainRelation(kg, 0)} kg`}
                  </text>
                  <text x={288} y={248} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={exactY ? C.tangent : C.muted}>
                    {exactY ? "850 kg exactos ✓" : kg < TARGET_KG ? "sube el rendimiento" : "baja el rendimiento"}
                  </text>

                  <Scale x0={150} y={288} width={220} min={0} max={100} step={Y_STEP} value={y} label="rendimiento" unit="%" color={C.point} onChange={(v) => setState((s) => (s.y === v ? s : { y: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { arrowHeadPath, C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Piece } from "../fq2/atomo";
import { Beaker } from "../fq2/energia";
import { AtomBall, pow10 } from "./ciencia";
import { scientific } from "./L02Notacion";
import { BalanzaPesas, GotaAgua } from "./materiales";
import { hsub } from "../svg-sub";

/** Física y Química 3.º ESO · 03 Elementos y compuestos químicos · 5. Fórmulas, masa molecular y mol. */

export const MASS: Record<string, number> = { H: 1, C: 12, N: 14, O: 16, Na: 23, Cl: 35.5 };
export const AVOGADRO = 6.022e23;
/** Reto: pesar 1,5 mol de agua (M = 18 g/mol). */
export const TARGET_MOL = 1.5;

type State = { m: number; checked: boolean };
const INITIAL: State = { m: 18, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.m === "number" && Number.isInteger(s.m / 9) && s.m >= 0 && s.m <= 72;
  return { m: ok ? (s.m as number) : 18, checked: s.checked === true };
};

/** Masa molecular (u) a partir de [elemento, átomos]. */
export const molecularMass = (parts: [string, number][]) => parts.reduce((a, [el, n]) => a + MASS[el] * n, 0);
export const M_WATER = molecularMass([
  ["H", 2],
  ["O", 1],
]);

/** Moléculas en n moles, escritas como «9,03 · 10²³». */
export function molecules(n: number) {
  if (n === 0) return "0";
  const s = scientific(n * AVOGADRO);
  return `${num(s.mant)} · ${pow10(s.exp)}`;
}

export function checkMoles(m: number) {
  const n = m / M_WATER;
  if (n === TARGET_MOL) return { ok: true, message: `Conseguido: n = 27 / 18 = 1,5 mol, unas ${molecules(1.5)} moléculas de agua.` };
  return { ok: false, message: `${m} g de agua son n = ${m} / 18 = ${num(n)} mol; tienen que ser 1,5 mol.` };
}

export default function L14Mol() {
  const [state, setState] = useNotebookState("fq3-14", INITIAL, validate);
  const result = state.checked ? checkMoles(state.m) : null;
  const solved = result?.ok === true;
  const n = state.m / M_WATER;

  const pages: NotebookPage[] = [
    {
      title: "Leer una fórmula",
      beats: 2,
      tutor: {
        say: ["La fórmula dice qué elementos hay y cuántos átomos de cada uno."],
        doubts: [{ id: "coef", label: "¿Subíndice o coeficiente?", message: "El subíndice afecta solo al símbolo de delante. El coeficiente, delante de todo, multiplica la fórmula entera: 3 H₂O son 3 moléculas." }],
      },
    },
    {
      title: "El mol",
      beats: 2,
      tutor: {
        say: ["Los átomos no se pueden contar de uno en uno: se cuentan por moles."],
        doubts: [{ id: "docena", label: "¿Es como una docena?", message: "Sí: una docena son 12 cosas; un mol son 6,022 · 10²³ partículas." }],
      },
    },
    {
      title: "Pesa 1,5 mol de agua",
      done: solved,
      tutor: {
        say: ["Echa en el vaso de la balanza 1,5 mol de agua."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Despeja la masa de n = m / M, con M = 18 g/mol." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-14" title="Fórmulas, masa molecular y mol" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; subíndices y masas">Leer una fórmula</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En la glucosa, C₆H₁₂O₆, hay 6 C, 12 H y 6 O: 24 átomos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La <strong>masa molecular</strong> suma las masas atómicas de todos los átomos (H = 1 u, O = 16 u):</p>
                    <Formula tex="M(\text{H}_2\text{O}) = 2 \cdot 1 + 16 = 18\ \text{u}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fórmula de la glucosa y molécula de agua">
                    {/* Tarjeta glucosa */}
                    <g pointerEvents="none">
                      <rect x={22} y={14} width={436} height={102} rx={11} fill="#fffef7" stroke="#264e8238" strokeWidth={1.3} />
                      <text x={144} y={72} textAnchor="middle" fontSize={36} fontWeight={700} fill={C.ink}>
                        {hsub("C₆H₁₂O₆")}
                      </text>
                      {[
                        { y: 24, txt: "6 C", col: C.ink },
                        { y: 52, txt: "12 H", col: C.muted },
                        { y: 80, txt: "6 O", col: C.derivative },
                      ].map((b) => (
                        <g key={b.txt}>
                          <rect x={274} y={b.y} width={66} height={24} rx={12} fill={`${b.col}16`} stroke={b.col} strokeOpacity={0.45} />
                          <text x={307} y={b.y + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={b.col}>
                            {b.txt}
                          </text>
                        </g>
                      ))}
                      <text x={398} y={69} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.curve}>
                        = 24 átomos
                      </text>
                    </g>

                    {/* Tarjeta H2O */}
                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <rect x={22} y={130} width={436} height={174} rx={11} fill="#fffef7" stroke={C.tangent} strokeOpacity={0.4} strokeWidth={1.3} />
                        <line x1={174} y1={178} x2={136} y2={216} stroke={C.ink} strokeWidth={2.6} />
                        <line x1={174} y1={178} x2={212} y2={216} stroke={C.ink} strokeWidth={2.6} />
                        <AtomBall x={174} y={178} el="O" r={23} />
                        <AtomBall x={136} y={216} el="H" r={16} />
                        <AtomBall x={212} y={216} el="H" r={16} />
                        <text x={134} y={182} textAnchor="end" fontSize={13} fontWeight={600} fill={C.derivative}>
                          16 u
                        </text>
                        <text x={242} y={220} fontSize={13} fontWeight={600} fill={C.muted}>
                          1 u + 1 u
                        </text>
                        <BalanzaPesas x={402} y={194} w={58} h={50} />
                        <rect x={92} y={258} width={296} height={32} rx={16} fill={`${C.tangent}18`} stroke={C.tangent} strokeOpacity={0.5} />
                        <text x={240} y={279} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.tangent}>
                          {hsub("M(H₂O) = 2 · 1 + 16 = 18 u")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; contar por montones">El mol</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un <strong>mol</strong> son 6,022 · 10²³ partículas (número de Avogadro). Su masa en gramos, la <strong>masa molar</strong> M, vale lo mismo que la masa molecular en u.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="n = \dfrac{m}{M} \qquad 36\ \text{g de agua} = \dfrac{36}{18} = 2\ \text{mol}" />
                    <Note tone="blue">Agua: M = 18 g/mol · CO₂: M = 44 g/mol</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un mol de agua pesa 18 gramos">
                    <g pointerEvents="none">
                      <rect x={22} y={14} width={436} height={36} rx={18} fill={`${C.curve}12`} stroke={C.curve} strokeOpacity={0.35} />
                      <text x={240} y={37} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.curve}>
                        {hsub("1 mol = 6,022 · 10²³ partículas")}
                      </text>

                      <rect x={92} y={74} width={88} height={28} rx={14} fill={`${C.curve}1a`} stroke={C.curve} strokeOpacity={0.5} />
                      <text x={136} y={93} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>
                        1 mol
                      </text>
                      <Beaker x={136} y={244} fill={0.32} color={C.curve} label="18 g de H₂O" />
                      <text x={136} y={288} textAnchor="middle" fontSize={12} fill={C.muted}>
                        {hsub("6,022 · 10²³ moléculas")}
                      </text>
                    </g>

                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <line x1={212} y1={194} x2={264} y2={194} stroke={C.tangent} strokeWidth={1.8} />
                        <path d={arrowHeadPath(212, 194, 268, 194, 7)} fill={C.tangent} />
                        <text x={240} y={184} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                          × 2
                        </text>

                        <rect x={300} y={74} width={88} height={28} rx={14} fill={`${C.tangent}1a`} stroke={C.tangent} strokeOpacity={0.5} />
                        <text x={344} y={93} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                          2 mol
                        </text>
                        <Beaker x={344} y={244} fill={0.64} color={C.curve} label="36 g de H₂O" />
                        <text x={344} y={288} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {hsub("1,20 · 10²⁴ moléculas")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Pesa 1,5 mol de agua</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El agua tiene una masa molar de 18 g/mol. Echa en el vaso 1,5 mol de agua.</p>
                <p className="nb-caption">Elige una dosis para verterla en el vaso. Si te pasas, vacíalo y combina otras dosis.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: masa de agua para tener 1,5 moles">
                  <g pointerEvents="none">
                    <GotaAgua x={70} y={92} w={28} h={36} opacity={0.85} />
                    <Beaker x={166} y={168} fill={state.m / 80} color={C.curve} label="" />
                    <rect x={106} y={168} width={120} height={6} rx={3} fill={C.muted} />
                    <rect x={86} y={174} width={160} height={44} rx={8} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
                    <rect x={122} y={182} width={88} height={28} rx={4} fill={`${C.curve}12`} stroke={C.curve} strokeOpacity={0.35} />
                    <text x={166} y={202} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.ink}>
                      {`${state.m} g`}
                    </text>

                    {/* Tarjeta lectura en moles */}
                    <rect
                      x={272}
                      y={28}
                      width={188}
                      height={190}
                      rx={11}
                      fill={solved ? `${C.tangent}10` : "#fffef7"}
                      stroke={solved ? C.tangent : "#264e8238"}
                      strokeWidth={1.4}
                    />
                    <text x={366} y={54} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.muted}>
                      Agua · M = 18 g/mol
                    </text>
                    <rect x={294} y={68} width={144} height={38} rx={19} fill={`${solved ? C.tangent : C.curve}16`} />
                    <text x={366} y={93} textAnchor="middle" fontSize={19} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                      {`n = ${num(n)} mol`}
                    </text>
                    <text x={366} y={134} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.muted}>
                      {hsub(state.m > 0 ? `≈ ${molecules(n)} moléculas` : "sin moléculas")}
                    </text>
                    <rect x={296} y={162} width={140} height={12} rx={6} fill="#e3e5f3" />
                    <rect x={296} y={162} width={Math.min(140, (n / 4) * 140)} height={12} rx={6} fill={solved ? C.tangent : C.curve} />
                    <text x={296} y={190} fontSize={10.5} fill={C.muted}>
                      0
                    </text>
                    <text x={436} y={190} textAnchor="end" fontSize={10.5} fill={C.muted}>
                      4 mol
                    </text>
                  </g>
                  {[9, 18, 36, 0].map((dose, i) => {
                    const disabled = dose ? state.m + dose > 72 : !state.m;
                    const color = dose ? C.curve : C.derivative;
                    return (
                      <Piece key={dose} label={dose ? `Verter ${dose} g` : "Vaciar vaso"} disabled={disabled}
                        act={() => setState({ m: dose ? state.m + dose : 0, checked: false })}>
                        <g transform={`translate(${18 + 113*i} 238)`} opacity={disabled ? 0.38 : 1}>
                          <rect width={104} height={64} rx={12} fill="#fffef7" stroke={color} strokeWidth={1.5} />
                          {dose ? <>
                            <rect x={16} y={14} width={18} height={34} rx={6} fill="#e1f4ff" stroke={color} strokeWidth={1.6} />
                            <rect x={18} y={46-dose*0.7} width={14} height={dose*0.7} rx={3} fill="#58b9e8" />
                            <path d="M13 14h24 M24 48v6h2v-6 M16 24h6 M16 31h6 M16 38h6" stroke={color} strokeWidth={2} />
                          </> : <path d="M12 25l14-10 14 20-14 10z M11 28v12m5-9v14" fill="none" stroke={color} strokeWidth={2} />}
                          <text x={69} y={37} textAnchor="middle" fill={color} fontSize={15} fontWeight={700}>{dose ? `${dose} g` : "Vaciar"}</text>
                        </g>
                      </Piece>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

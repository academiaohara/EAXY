"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { arrowHeadPath, C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { MOL, ReactionBench, type Species } from "../interactivos/Reaccion";

/** Física y Química 2.º ESO · 05 Cambios físicos y químicos · 3. Conservación de la masa y ajuste de ecuaciones. */

/** Reto: ajustar a N₂ + b H₂ → c NH₃. */
type State = { a: number; b: number; c: number; checked: boolean };
const INITIAL: State = { a: 1, b: 1, c: 1, checked: false };
const MAX_MOLECULES = 6;
const k = (v: unknown) => (typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= MAX_MOLECULES ? v : 1);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: k(s.a), b: k(s.b), c: k(s.c), checked: s.checked === true };
};

/** Átomos de N y de H a cada lado. */
export const tally = (a: number, b: number, c: number) => ({ nL: 2 * a, hL: 2 * b, nR: c, hR: 3 * c });

const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));

export function checkBalance(a: number, b: number, c: number) {
  if (a === 0 || b === 0 || c === 0) return { ok: false, message: "Ningún coeficiente puede ser 0: todas las sustancias de la ecuación participan." };
  const t = tally(a, b, c);
  if (t.nL !== t.nR) return { ok: false, message: `Hay ${t.nL} átomos de N a la izquierda y ${t.nR} a la derecha.` };
  if (t.hL !== t.hR) return { ok: false, message: `El nitrógeno cuadra, pero hay ${t.hL} átomos de H a la izquierda y ${t.hR} a la derecha.` };
  if (gcd(gcd(a, b), c) > 1) return { ok: false, message: "Está ajustada, pero se puede simplificar: se usan los coeficientes enteros más pequeños posibles." };
  return { ok: true, message: "Conseguido: N₂ + 3 H₂ → 2 NH₃. Dos átomos de N y seis de H a cada lado." };
}

const AMMONIA: Species[] = [
  { key: "a", side: "R", label: "N₂", mol: MOL.N2 },
  { key: "b", side: "R", label: "H₂", mol: MOL.H2 },
  { key: "c", side: "P", label: "NH₃", mol: MOL.NH3 },
];

export default function L23Ajuste() {
  const [state, setState] = useNotebookState("fq2-23", INITIAL, validate);
  const result = state.checked ? checkBalance(state.a, state.b, state.c) : null;
  const counts = { a: state.a, b: state.b, c: state.c };
  const co = (v: number) => (v === 1 ? "" : `${v}\\,`);

  const pages: NotebookPage[] = [
    {
      title: "La masa se conserva",
      beats: 2,
      tutor: {
        say: ["Lavoisier pesó reacciones en recipientes cerrados: la masa no cambia."],
        doubts: [{ id: "abierto", label: "¿Y si se quema algo al aire?", message: "Parece que pierde masa porque los gases se escapan. Si se recogen, la masa total es la misma." }],
      },
    },
    {
      title: "Ajustar una ecuación",
      beats: 3,
      tutor: {
        say: ["Ajustar es poner coeficientes para que haya los mismos átomos de cada elemento a los dos lados."],
        doubts: [{ id: "subindices", label: "¿Puedo cambiar los subíndices?", message: "No: cambiaría la sustancia. H₂O₂ no es agua, es agua oxigenada. Solo se tocan los coeficientes." }],
      },
    },
    {
      title: "Ajusta el amoniaco",
      done: result?.ok === true,
      tutor: {
        say: ["Ajusta la ecuación de formación del amoniaco."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Empieza por el nitrógeno: N₂ tiene dos átomos, NH₃ uno. Luego cuadra el hidrógeno." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-23" title="Conservación de la masa y ajuste de ecuaciones" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; la ley de Lavoisier">La masa se conserva</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La balanza se ha puesto a cero con el matraz vacío. Dentro reaccionan 4 g de hidrógeno y 32 g de oxígeno. El matraz está cerrado.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Después se ha formado agua y la balanza sigue marcando 36 g: <strong>la masa de los reactivos es igual a la de los productos</strong>.</p>
                    <Formula tex="4\ \text{g} + 32\ \text{g} = 36\ \text{g}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Matraz cerrado sobre una balanza antes y después de reaccionar">
                    {/* Balanza digital */}
                    <rect x={150} y={225} width={180} height={8} rx={3} fill="#cbd5e1" stroke={C.ink} strokeWidth={1.3} />
                    <rect x={126} y={233} width={228} height={46} rx={10} fill="#f8fafc" stroke={C.ink} strokeWidth={2} />
                    <rect x={196} y={242} width={88} height={28} rx={5} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={1.4} />
                    <text x={240} y={262} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.tangent}>
                      36 g
                    </text>

                    {/* Matraz Erlenmeyer con tapón */}
                    <path d="M214,88 h52 v28 l44,98 a8,8 0 0,1 -7,11 h-126 a8,8 0 0,1 -7,-11 l44,-98 z" fill="#fffef7" stroke={C.ink} strokeWidth={2} strokeLinejoin="round" />
                    <path d="M210,74 h60 l-4,16 h-52 z" fill="#475569" stroke={C.ink} strokeWidth={1.5} />
                    <line x1={222} y1={126} x2={192} y2={194} stroke="#cbd5e1" strokeWidth={2.5} strokeLinecap="round" opacity={0.65} />

                    {/* Rótulo tapón cerrado */}
                    <line x1={154} x2={200} y1={78} y2={82} stroke={C.muted} strokeWidth={1.2} />
                    <path d={arrowHeadPath(154, 78, 206, 82, 6.5)} fill={C.muted} />
                    <text x={148} y={82} textAnchor="end" fontSize={12} fill={C.muted}>
                      tapón cerrado
                    </text>

                    {beat === 0 ? (
                      <g>
                        {/* Moléculas de H₂ (azul) y O₂ (rojo) */}
                        <line x1={212} y1={154} x2={224} y2={154} stroke="#6b5a45" strokeWidth={2.5} />
                        <circle cx={212} cy={154} r={5.5} fill={C.curve} stroke="#123a7a" />
                        <circle cx={224} cy={154} r={5.5} fill={C.curve} stroke="#123a7a" />
                        <line x1={250} y1={194} x2={262} y2={194} stroke="#6b5a45" strokeWidth={2.5} />
                        <circle cx={250} cy={194} r={5.5} fill={C.curve} stroke="#123a7a" />
                        <circle cx={262} cy={194} r={5.5} fill={C.curve} stroke="#123a7a" />

                        <line x1={246} y1={164} x2={264} y2={164} stroke="#6b5a45" strokeWidth={3} />
                        <circle cx={246} cy={164} r={8.5} fill="#d0482f" stroke="#8f2918" />
                        <circle cx={264} cy={164} r={8.5} fill="#d0482f" stroke="#8f2918" />

                        <text x={324} y={142} fontSize={13} fontWeight={600} fill={C.ink}>
                          {hsub("4 g H₂ + 32 g O₂")}
                        </text>
                        <line x1={320} x2={282} y1={146} y2={160} stroke={C.muted} strokeWidth={1.2} />
                        <path d={arrowHeadPath(320, 146, 278, 162, 6.5)} fill={C.muted} />
                        <text x={240} y={302} textAnchor="middle" fontSize={13} fill={C.muted}>
                          Antes · 4 átomos de H y 2 de O en el modelo
                        </text>
                      </g>
                    ) : (
                      <g>
                        {/* Agua formada en el fondo del matraz */}
                        <path d="M185,186 Q240,191 295,186 L308,221 L172,221 Z" fill={`${C.curve}44`} />
                        <path d="M185,186 Q240,191 295,186" fill="none" stroke={C.curve} strokeWidth={1.5} />
                        {[214, 266].map((x) => (
                          <g key={x} transform={`translate(${x} 208)`}>
                            <path d="M-13 -10 L0 0 L13 -10" fill="none" stroke={C.ink} strokeWidth={3} />
                            <circle r={8.5} fill="#d0482f" stroke="#8f2918" />
                            <circle cx={-13} cy={-10} r={5.5} fill={C.curve} stroke="#123a7a" />
                            <circle cx={13} cy={-10} r={5.5} fill={C.curve} stroke="#123a7a" />
                          </g>
                        ))}

                        <text x={324} y={182} fontSize={13.5} fontWeight={600} fill={C.curve}>
                          {hsub("36 g de H₂O")}
                        </text>
                        <line x1={320} x2={296} y1={182} y2={196} stroke={C.curve} strokeWidth={1.2} />
                        <path d={arrowHeadPath(320, 182, 291, 198, 6.5)} fill={C.curve} />
                        <text x={240} y={302} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.tangent}>
                          Después · los mismos 4 H y 2 O forman dos moléculas de agua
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
              <PageHeading eyebrow="Explicar; contar átomos">Ajustar una ecuación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\mathrm{CH_4} + \mathrm{O_2} \to \mathrm{CO_2} + \mathrm{H_2O}" />
                    <p>Sin ajustar: hay 4 H a la izquierda y 2 a la derecha.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\mathrm{CH_4} + \mathrm{O_2} \to \mathrm{CO_2} + 2\,\mathrm{H_2O}" />
                    <p>Con un 2 delante del agua cuadra el hidrógeno, pero ahora hay 4 O a la derecha.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\mathrm{CH_4} + 2\,\mathrm{O_2} \to \mathrm{CO_2} + 2\,\mathrm{H_2O}" />
                    <Note tone="green">1 C, 4 H y 4 O a cada lado: ajustada.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Átomos de cada lado de la combustión del metano">
                    {(() => {
                      const left = [{ c: 1, h: 4, o: 2 }, { c: 1, h: 4, o: 2 }, { c: 1, h: 4, o: 4 }][beat]!;
                      const right = [{ c: 1, h: 2, o: 3 }, { c: 1, h: 4, o: 4 }, { c: 1, h: 4, o: 4 }][beat]!;
                      const eqs = ["CH₄ + O₂ → CO₂ + H₂O", "CH₄ + O₂ → CO₂ + 2 H₂O", "CH₄ + 2 O₂ → CO₂ + 2 H₂O"];
                      const col = (x: number, v: { c: number; h: number; o: number }, label: string, accent: string) => (
                        <g>
                          <rect x={x - 16} y={48} width={154} height={206} rx={10} fill="#fffef7" stroke={`${accent}55`} strokeWidth={1.2} />
                          <text x={x + 61} y={70} textAnchor="middle" fontSize={14} fontWeight={700} fill={accent}>
                            {label}
                          </text>
                          {(["c", "h", "o"] as const).map((e, r) => {
                            const rowY = 110 + r * 54;
                            const fill = e === "c" ? "#1e293b" : e === "o" ? "#d0482f" : C.curve;
                            const stroke = e === "c" ? "#0f172a" : e === "o" ? "#8f2918" : "#123a7a";
                            const rad = e === "h" ? 7.5 : 10;
                            return (
                              <g key={e}>
                                {Array.from({ length: v[e] }, (_, i) => {
                                  const cx = x + 10 + i * 24;
                                  return (
                                    <g key={`${e}${i}`}>
                                      <circle cx={cx} cy={rowY} r={rad} fill={fill} stroke={stroke} strokeWidth={1.1} />
                                      <circle cx={cx - rad * 0.3} cy={rowY - rad * 0.3} r={rad * 0.28} fill="#ffffff" opacity={0.45} />
                                    </g>
                                  );
                                })}
                                <text x={x + 122} y={rowY + 5} textAnchor="end" fontSize={14} fontWeight={700} fill={C.ink}>
                                  {v[e]}
                                </text>
                              </g>
                            );
                          })}
                        </g>
                      );
                      return (
                        <>
                          <text x={240} y={28} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={beat === 2 ? C.tangent : C.ink}>
                            {hsub(eqs[beat]!)}
                          </text>
                          {col(64, left, "Reactivos", C.curve)}
                          {col(276, right, "Productos", C.derivative)}
                          {(["C", "H", "O"] as const).map((t, r) => {
                            const key = t.toLowerCase() as "c" | "h" | "o";
                            const ok = left[key] === right[key];
                            const y = 115 + r * 54;
                            return (
                              <g key={t}>
                                <text x={28} y={y} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.muted}>
                                  {t}
                                </text>
                                <circle cx={240} cy={y - 5} r={12} fill={ok ? `${C.tangent}22` : `${C.derivative}22`} stroke={ok ? C.tangent : C.derivative} strokeWidth={1.2} />
                                <text x={240} y={y} textAnchor="middle" fontSize={15} fontWeight={700} fill={ok ? C.tangent : C.derivative}>
                                  {ok ? "=" : "≠"}
                                </text>
                              </g>
                            );
                          })}
                          {beat === 2 && (
                            <g>
                              <rect x={176} y={272} width={128} height={28} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.2} />
                              <text x={240} y={291} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.tangent}>
                                ¡Ajustada! ✓
                              </text>
                            </g>
                          )}
                        </>
                      );
                    })()}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ajusta el amoniaco</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Ajusta la ecuación: nitrógeno e hidrógeno forman amoniaco.</p>
                <p className="nb-caption">Pulsa «+» para añadir una molécula o pulsa una del dibujo para quitarla. Busca la combinación más pequeña con los mismos átomos a cada lado.</p>
                <Formula tex={`${co(state.a)}\\mathrm{N_2} + ${co(state.b)}\\mathrm{H_2} \\to ${co(state.c)}\\mathrm{NH_3}`} />
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Banco de reacción del amoniaco">
                  <ReactionBench
                    species={AMMONIA}
                    counts={counts}
                    max={MAX_MOLECULES}
                    done={solved}
                    onChange={({ a, b, c }) => setState((s) => (s.a === a && s.b === b && s.c === c ? s : { a, b, c, checked: false }))}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

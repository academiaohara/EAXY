"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";

/** Química 2.º Bachillerato · 6 Equilibrio químico · 2. Kp y su relación con Kc. */

/** C(s) + CO₂(g) ⇌ 2 CO(g) a 1000 K; Kc = 0,023. */
export const KC = 0.023;
export const T = 1000;
export const R = 0.082;
/** Reto: moles de gas a cada lado → 1 y 2 (el carbono sólido no cuenta); Δn = 1, Kp ≈ 1,9. */
export const TARGET = { left: 1, right: 2 };

type State = { left: number; right: number; checked: boolean };
const INITIAL: State = { left: 0, right: 0, checked: false };
const intIn = (x: unknown) => typeof x === "number" && Number.isInteger(x) && x >= 0 && x <= 3;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { left: intIn(s.left) ? (s.left as number) : 0, right: intIn(s.right) ? (s.right as number) : 0, checked: s.checked === true };
};

export const kp = (dn: number) => KC * (R * T) ** dn;

const POW = ["⁻³", "⁻²", "⁻¹", "⁰", "", "²", "³"];
const SUPD: Record<string, string> = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
/** Número con coma decimal; en notación científica si es muy pequeño. */
export const sci = (v: number) => {
  if (v >= 0.01) return num(v, 2);
  const e = Math.floor(Math.log10(v));
  return `${num(v / 10 ** e, 1)}·10${String(e).split("").map((c) => SUPD[c]).join("")}`;
};

export function checkGasMoles(left: number, right: number) {
  if (left === 2) return { ok: false, message: "El carbono es un sólido: no aparece en K ni cuenta en Δn. Solo se cuentan los moles de gas." };
  if (left === TARGET.left && right === TARGET.right)
    return { ok: true, message: `Conseguido: 1 mol de gas a la izquierda (CO₂) y 2 a la derecha (CO), Δn = +1. Kp = Kc·RT = 0,023 · 0,082 · 1000 ≈ ${num(kp(1), 1)}.` };
  return { ok: false, message: `Con ${left} a la izquierda y ${right} a la derecha, Δn = ${right - left}. Cuenta los coeficientes de las especies gaseosas de la ecuación.` };
}

export default function L25Kp() {
  const [state, setState] = useNotebookState("qui2b-25", INITIAL, validate);
  const result = state.checked ? checkGasMoles(state.left, state.right) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;
  const dn = state.right - state.left;

  const pages: NotebookPage[] = [
    {
      title: "Equilibrios entre gases",
      beats: 3,
      tutor: {
        say: ["Con gases es más cómodo trabajar con presiones parciales que con concentraciones."],
        doubts: [{ id: "parcial", label: "¿Qué es la presión parcial?", message: "La que haría cada gas si ocupara él solo el recipiente. Se calcula multiplicando su fracción molar por la presión total." }],
      },
    },
    {
      title: "De Kc a Kp",
      beats: 3,
      tutor: {
        say: ["Como p = (n/V)·RT = [X]·RT, las dos constantes se relacionan con RT elevado a Δn."],
        doubts: [{ id: "R", label: "¿Qué R uso?", message: "R = 0,082 atm·L/(mol·K), con las presiones en atmósferas y las concentraciones en mol/L." }],
      },
    },
    {
      title: "Contar moles de gas",
      done: solved,
      tutor: {
        say: ["Para C(s) + CO₂(g) ⇌ 2 CO(g), ajusta los moles de gas de cada lado para obtener Δn y Kp."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Fíjate en el estado de cada sustancia: (s), (l) y (g)." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-25" title="Kp y su relación con Kc" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; presiones parciales">Equilibrios entre gases</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En una mezcla de gases, cada uno aporta su <strong>presión parcial</strong>; la suma es la presión total (ley de Dalton).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para N₂O₄(g) ⇌ 2 NO₂(g):</p>
                    <Formula tex="K_p = \dfrac{p_{\text{NO}_2}^{\,2}}{p_{\text{N}_2\text{O}_4}}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Igual que Kc, solo depende de la temperatura.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Presiones parciales que suman la presión total">
                    <rect x={120} y={40} width={110} height={220} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
                    {[[140, 70], [200, 100], [160, 150], [210, 200], [140, 230], [185, 60]].map(([cx, cy], i) => (
                      <circle key={i} cx={cx} cy={cy} r={8} fill={i < 4 ? `${C.curve}88` : `${C.secant}88`} stroke={i < 4 ? C.curve : C.secant} />
                    ))}
                      <g>
                        <rect x={300} y={260 - 160} width={50} height={160} fill="none" stroke={C.ink} />
                        <rect x={300} y={260 - 107} width={50} height={107} fill={`${C.curve}88`} />
                        <rect x={300} y={260 - 160} width={50} height={53} fill={`${C.secant}88`} />
                        <text x={360} y={200} fontSize={11} fill={C.curve}>{hsub("p(NO₂)")}</text>
                        <text x={360} y={130} fontSize={11} fill={C.secant}>{hsub("p(N₂O₄)")}</text>
                        <text x={325} y={90} textAnchor="middle" fontSize={11} fill={C.ink}>p total</text>
                      </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Demostrar; relación entre constantes">De Kc a Kp</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="K_p = K_c\,(RT)^{\Delta n}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Δ<em>n</em> = moles de gas de los productos − moles de gas de los reactivos.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si Δ<em>n</em> = 0, como en H₂ + I₂ ⇌ 2 HI, Kp = Kc.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ejemplos de variación de moles de gas">
                    {[
                      ["N₂O₄ ⇌ 2 NO₂", "Δn = +1"],
                      ["N₂ + 3 H₂ ⇌ 2 NH₃", "Δn = −2"],
                      ["H₂ + I₂ ⇌ 2 HI", "Δn = 0"],
                    ].map(([eq, d], i) =>
                      i === 0 || beat >= i ? (
                        <g key={eq}>
                          <rect x={60} y={50 + i * 70} width={360} height={48} rx={6} fill="#fffef7" stroke={C.muted} />
                          <text x={80} y={80 + i * 70} fontSize={14} fill={C.ink}>{hsub(eq)}</text>
                          <text x={400} y={80 + i * 70} textAnchor="end" fontSize={13} fill={C.point}>{d}</text>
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Contar moles de gas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En un gasógeno, a 1000 K, se establece C(s) + CO₂(g) ⇌ 2 CO(g) con Kc = 0,023. Ajusta cuántos moles de gas hay a cada lado para calcular Δn y Kp.</p>
                <p className="nb-caption">Arrastra los puntos de las dos escalas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: moles de gas de cada lado y Kp">
                  <text x={240} y={50} textAnchor="middle" fontSize={16} fill={C.ink}>{hsub("C(s) + CO₂(g) ⇌ 2 CO(g)")}</text>
                  {Array.from({ length: state.left }, (_, i) => (
                    <circle key={`l${i}`} cx={120 + i * 30} cy={100} r={11} fill={`${C.secant}66`} stroke={C.secant} />
                  ))}
                  {Array.from({ length: state.right }, (_, i) => (
                    <circle key={`r${i}`} cx={300 + i * 30} cy={100} r={11} fill={`${C.curve}66`} stroke={C.curve} />
                  ))}
                  <text x={150} y={140} textAnchor="middle" fontSize={11} fill={C.muted}>gas a la izquierda</text>
                  <text x={330} y={140} textAnchor="middle" fontSize={11} fill={C.muted}>gas a la derecha</text>
                  <text x={240} y={180} textAnchor="middle" fontSize={14} fill={color}>{`Δn = ${dn > 0 ? "+" : ""}${dn}`}</text>
                  <text x={240} y={206} textAnchor="middle" fontSize={14} fill={color}>{hsub(`Kp = Kc·(RT)${POW[dn + 3]} ≈ ${sci(kp(dn))}`)}</text>
                  <Scale x0={200} y={256} width={120} min={0} max={3} step={1} value={state.left} label="izquierda" unit="mol" color={C.secant} onChange={(v) => setState((s) => (s.left === v ? s : { ...s, left: v, checked: false }))} />
                  <Scale x0={200} y={296} width={120} min={0} max={3} step={1} value={state.right} label="derecha" unit="mol" color={C.curve} onChange={(v) => setState((s) => (s.right === v ? s : { ...s, right: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

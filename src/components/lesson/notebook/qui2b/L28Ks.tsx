"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { sci } from "./L25Kp";

/** Química 2.º Bachillerato · 6 Equilibrio químico · 5. Equilibrios de solubilidad (Ks) y efecto del ion común. */

/** AgCl(s) ⇌ Ag⁺ + Cl⁻; Ks = 1,8·10⁻¹⁰ a 25 °C. */
export const KS = 1.8e-10;
/** Límite de plata disuelta pedido: 10⁻⁶ mol/L. */
export const LIMIT = 1e-6;
/** Reto: la menor concentración de NaCl (potencia de 10) que deja la plata por debajo del límite → 10⁻³ mol/L. */
export const TARGET = -3;

const SUPE: Record<number, string> = { [-1]: "⁻¹", [-2]: "⁻²", [-3]: "⁻³", [-4]: "⁻⁴", [-5]: "⁻⁵", [-6]: "⁻⁶", [-7]: "⁻⁷", [-8]: "⁻⁸" };

type State = { e: number; checked: boolean };
const INITIAL: State = { e: -6, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.e === "number" && Number.isInteger(s.e) && s.e >= -6 && s.e <= -1;
  return { e: ok ? (s.e as number) : -6, checked: s.checked === true };
};

/** Solubilidad de AgCl con c mol/L de Cl⁻ añadido: s(s + c) = Ks. */
export const solubility = (c: number) => (-c + Math.sqrt(c * c + 4 * KS)) / 2;

export function checkCommonIon(e: number) {
  const s = solubility(10 ** e);
  if (e === TARGET) return { ok: true, message: `Conseguido: con 10⁻³ mol/L de NaCl, la solubilidad baja a ${sci(s)} mol/L, por debajo del límite. En agua pura era 1,3·10⁻⁵: el ion común Cl⁻ desplaza el equilibrio hacia el sólido.` };
  if (s > LIMIT) return { ok: false, message: `Con 10${SUPE[e]} mol/L de NaCl, todavía se disuelven ${sci(s)} mol/L de plata: más que el límite.` };
  return { ok: false, message: `Con 10${SUPE[e]} mol/L ya está por debajo del límite (${sci(s)} mol/L), pero hay una concentración menor que también lo consigue.` };
}

/** Altura en el dibujo de una concentración en escala logarítmica (10⁻⁸ a 10⁻⁴). */
const H = (v: number) => Math.max(0, (Math.log10(v) + 8) * 45);

export default function L28Ks() {
  const [state, setState] = useNotebookState("qui2b-28", INITIAL, validate);
  const result = state.checked ? checkCommonIon(state.e) : null;
  const solved = result?.ok === true;
  const s = solubility(10 ** state.e);
  const color = solved ? C.tangent : s > LIMIT ? C.curve : C.secant;

  const pages: NotebookPage[] = [
    {
      title: "Sales poco solubles",
      beats: 3,
      tutor: {
        say: ["Una disolución saturada está en equilibrio con el sólido que queda en el fondo."],
        doubts: [{ id: "solido", label: "¿Por qué el sólido no aparece en Ks?", message: "Su concentración es constante, como en cualquier equilibrio heterogéneo; queda incluida en la constante." }],
      },
    },
    {
      title: "Solubilidad y precipitación",
      beats: 3,
      tutor: {
        say: ["De Ks se obtiene la solubilidad s, y comparando Q con Ks se sabe si se forma precipitado."],
        doubts: [{ id: "comparar", label: "¿Puedo comparar Ks de sales distintas?", message: "Solo si tienen la misma estequiometría. Para AgCl y Ag₂CrO₄, hay que calcular s de cada una." }],
      },
    },
    {
      title: "Plata fuera del agua",
      done: solved,
      tutor: {
        say: ["Añade cloruro de sodio para que la plata disuelta baje de 10⁻⁶ mol/L, usando la menor cantidad posible."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Con mucho Cl⁻ añadido, s ≈ Ks / [Cl⁻]." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-28" title="Equilibrios de solubilidad" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; disolución saturada">Sales poco solubles</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El cloruro de plata apenas se disuelve: casi todo queda como sólido blanco en el fondo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los pocos iones disueltos están en equilibrio con el sólido:</p>
                    <Formula tex="\text{AgCl}(s) \rightleftharpoons \text{Ag}^+(aq) + \text{Cl}^-(aq)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="K_s = [\text{Ag}^+]\,[\text{Cl}^-] = 1{,}8\cdot 10^{-10}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Vaso con cloruro de plata sólido en el fondo">
                    <path d="M150,50 V260 H330 V50" fill="none" stroke={C.ink} strokeWidth={2} />
                    <rect x={152} y={100} width={176} height={158} fill={`${C.secant}18`} />
                    <path d="M152,258 Q200,232 240,240 Q290,230 328,258 Z" fill="#f4f4f5" stroke={C.muted} />
                    <text x={240} y={284} textAnchor="middle" fontSize={11} fill={C.ink}>AgCl sólido</text>
                    {beat >= 1 &&
                      [[190, 140, "+"], [280, 170, "−"], [220, 200, "+"], [300, 130, "−"]].map(([x, y, q], i) => (
                        <g key={i}>
                          <circle cx={x as number} cy={y as number} r={9} fill={q === "+" ? `${C.point}55` : `${C.curve}55`} stroke={q === "+" ? C.point : C.curve} />
                          <text x={x as number} y={(y as number) + 4} textAnchor="middle" fontSize={11} fill={C.ink}>{q}</text>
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
              <PageHeading eyebrow="Demostrar; s y Q frente a Ks">Solubilidad y precipitación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si se disuelven <em>s</em> mol/L de AgCl, [Ag⁺] = [Cl⁻] = <em>s</em>:</p>
                    <Formula tex="s = \sqrt{K_s} = 1{,}3\cdot 10^{-5}\ \text{mol/L}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al mezclar disoluciones: si Q &gt; Ks, precipita sólido hasta que Q = Ks.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Ion común: si ya hay Cl⁻ en el agua, la sal se disuelve mucho menos.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cociente de reacción frente al producto de solubilidad">
                    {[
                      ["Q < Ks", "se disuelve más", C.secant],
                      ["Q = Ks", "saturada", C.tangent],
                      ["Q > Ks", "precipita", C.curve],
                    ].map(([a, b, c], i) =>
                      i === 0 || beat >= 1 ? (
                        <g key={a}>
                          <rect x={60} y={50 + i * 70} width={360} height={48} rx={6} fill="#fffef7" stroke={C.muted} />
                          <text x={80} y={80 + i * 70} fontSize={14} fill={C.ink}>{a}</text>
                          <text x={400} y={80 + i * 70} textAnchor="end" fontSize={13} fill={c}>{b}</text>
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Plata fuera del agua</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un agua de laboratorio está saturada de AgCl. Para que la plata disuelta baje de 10⁻⁶ mol/L se le añade NaCl. Busca la menor concentración de NaCl que lo consigue.</p>
                <p className="nb-caption">Arrastra el punto de la escala: cada marca multiplica el NaCl por 10. La barra está en escala logarítmica.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ion común y solubilidad del cloruro de plata">
                  <line x1={120} y1={210} x2={360} y2={210} stroke={C.muted} />
                  {[-8, -7, -6, -5, -4].map((e) => (
                    <g key={e}>
                      <line x1={116} y1={210 - (e + 8) * 45} x2={124} y2={210 - (e + 8) * 45} stroke={C.muted} />
                      <text x={110} y={214 - (e + 8) * 45} textAnchor="end" fontSize={10} fill={C.muted}>{hsub(`10${SUPE[e]}`)}</text>
                    </g>
                  ))}
                  <line x1={120} y1={210 - H(LIMIT)} x2={360} y2={210 - H(LIMIT)} stroke={C.curve} strokeDasharray="5 4" />
                  <text x={360} y={204 - H(LIMIT)} textAnchor="end" fontSize={11} fill={C.curve}>límite</text>
                  <rect x={160} y={210 - H(solubility(0))} width={60} height={H(solubility(0))} fill="none" stroke={C.ink} strokeDasharray="4 2" />
                  <text x={190} y={228} textAnchor="middle" fontSize={11} fill={C.ink}>agua pura</text>
                  <rect x={260} y={210 - H(s)} width={60} height={H(s)} fill={`${color}99`} />
                  <text x={290} y={228} textAnchor="middle" fontSize={11} fill={C.ink}>con NaCl</text>
                  <text x={440} y={40} textAnchor="end" fontSize={14} fill={color}>{hsub(`[Ag⁺] = ${sci(s)}`)}</text>
                  <Scale x0={200} y={280} width={150} min={-6} max={-1} step={1} value={state.e} label="log [NaCl]" unit="" color={C.point} onChange={(v) => setState((st) => (st.e === v ? st : { e: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

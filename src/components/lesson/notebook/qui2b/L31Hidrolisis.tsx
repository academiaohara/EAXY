"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";

/** Química 2.º Bachillerato · 7 Ácidos y bases · 3. Hidrólisis de sales. */

/** Sales y su carácter: 0 ácida, 1 neutra, 2 básica. */
export const SALTS = [
  { f: "NaCl", kind: 1 },
  { f: "NH₄Cl", kind: 0 },
  { f: "CH₃COONa", kind: 2 },
  { f: "KNO₃", kind: 1 },
  { f: "Na₂CO₃", kind: 2 },
];
const COLS = ["ácida", "neutra", "básica"];

type State = { place: number[]; checked: boolean };
const INITIAL: State = { place: [1, 1, 1, 1, 1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.place) && s.place.length === SALTS.length && s.place.every((p) => p === 0 || p === 1 || p === 2);
  return { place: ok ? (s.place as number[]) : INITIAL.place, checked: s.checked === true };
};

const WHY: Record<string, string> = {
  NaCl: "el Na⁺ y el Cl⁻ vienen de una base y un ácido fuertes: ninguno reacciona con el agua",
  "NH₄Cl": "el NH₄⁺ es el ácido conjugado de una base débil (NH₃) y cede protones al agua",
  "CH₃COONa": "el CH₃COO⁻ es la base conjugada de un ácido débil y capta protones del agua",
  "KNO₃": "K⁺ y NO₃⁻ vienen de KOH y HNO₃, fuertes: no se hidrolizan",
  "Na₂CO₃": "el CO₃²⁻ es la base conjugada del HCO₃⁻, débil, y capta protones",
};

export function checkSalts(place: number[]) {
  const wrong = SALTS.filter((s, i) => place[i] !== s.kind);
  if (!wrong.length) return { ok: true, message: "Conseguido: NH₄Cl ácida; NaCl y KNO₃ neutras; CH₃COONa y Na₂CO₃ básicas. Solo se hidroliza el ion que procede de un ácido o una base débiles." };
  const w = wrong[0];
  return { ok: false, message: `Revisa el ${w.f}: ${WHY[w.f]}.` };
}

export default function L31Hidrolisis() {
  const [state, setState] = useNotebookState("qui2b-31", INITIAL, validate);
  const result = state.checked ? checkSalts(state.place) : null;
  const solved = result?.ok === true;
  const colColor = [C.curve, C.muted, C.secant];

  const pages: NotebookPage[] = [
    {
      title: "Sales que no son neutras",
      beats: 3,
      tutor: {
        say: ["Al disolver algunas sales, uno de sus iones reacciona con el agua y cambia el pH: es la hidrólisis."],
        doubts: [{ id: "neutra", label: "¿Una sal no es siempre neutra?", message: "Se forma al neutralizar un ácido con una base, pero si uno de los dos era débil, su ion conjugado tiene carácter ácido o básico." }],
      },
    },
    {
      title: "Qué ion se hidroliza",
      beats: 3,
      tutor: {
        say: ["Mira de qué ácido y de qué base procede cada ion de la sal."],
        doubts: [{ id: "ambos", label: "¿Y si los dos son débiles?", message: "Como el NH₄CH₃COO: se hidrolizan los dos y el pH depende de comparar Ka del catión con Kb del anión." }],
      },
    },
    {
      title: "Clasifica las sales",
      done: solved,
      tutor: {
        say: ["Coloca cada sal en la columna de su disolución: ácida, neutra o básica."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Fuertes: HCl, HNO₃, NaOH y KOH. El NH₃, el ácido acético y el HCO₃⁻ son débiles." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-31" title="Hidrólisis de sales" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; tres vasos">Sales que no son neutras</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se disuelven tres sales, 0,1 M cada una, y se mide su pH.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>NaCl da pH 7, pero NH₄Cl da pH 5,1 y CH₃COONa, pH 8,9.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\text{CH}_3\text{COO}^- + \text{H}_2\text{O} \rightleftharpoons \text{CH}_3\text{COOH} + \text{OH}^-" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="pH de tres disoluciones de sales">
                    {[
                      ["NH₄Cl", 5.1, C.curve],
                      ["NaCl", 7, C.muted],
                      ["CH₃COONa", 8.9, C.secant],
                    ].map(([f, ph, col], i) => (
                      <g key={f as string}>
                        <path d={`M${70 + i * 130},90 V230 H${170 + i * 130} V90`} fill="none" stroke={C.ink} strokeWidth={1.8} />
                        <rect x={72 + i * 130} y={130} width={96} height={98} fill={beat >= 1 ? `${col}33` : `${C.secant}14`} />
                        <text x={120 + i * 130} y={256} textAnchor="middle" fontSize={13} fill={C.ink}>{hsub(f as string)}</text>
                        {beat >= 1 && <text x={120 + i * 130} y={180} textAnchor="middle" fontSize={14} fill={col as string}>{`pH ${String(ph).replace(".", ",")}`}</text>}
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
              <PageHeading eyebrow="Demostrar; de dónde viene cada ion">Qué ion se hidroliza</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los iones que vienen de ácidos o bases <strong>fuertes</strong> no reaccionan con el agua.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El catión de una base débil es ácido: NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">El anión de un ácido débil es básico. Su constante: Kb = Kw / Ka del ácido.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla del carácter de la sal según su ácido y su base">
                    <text x={160} y={60} textAnchor="middle" fontSize={12} fill={C.muted}>base fuerte</text>
                    <text x={340} y={60} textAnchor="middle" fontSize={12} fill={C.muted}>base débil</text>
                    <text x={60} y={125} textAnchor="middle" fontSize={12} fill={C.muted}>ácido</text>
                    <text x={60} y={141} textAnchor="middle" fontSize={12} fill={C.muted}>fuerte</text>
                    <text x={60} y={215} textAnchor="middle" fontSize={12} fill={C.muted}>ácido</text>
                    <text x={60} y={231} textAnchor="middle" fontSize={12} fill={C.muted}>débil</text>
                    {[
                      [0, 0, "neutra", C.muted, 0],
                      [1, 0, "ácida", C.curve, 1],
                      [0, 1, "básica", C.secant, 2],
                      [1, 1, "compara Ka y Kb", C.point, 2],
                    ].map(([c, r, t, col, at]) =>
                      beat >= (at as number) ? (
                        <g key={t as string}>
                          <rect x={90 + (c as number) * 180} y={90 + (r as number) * 90} width={160} height={70} rx={8} fill={`${col}22`} stroke={col as string} />
                          <text x={170 + (c as number) * 180} y={130 + (r as number) * 90} textAnchor="middle" fontSize={13} fill={C.ink}>{t as string}</text>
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Clasifica las sales</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Se preparan disoluciones de cinco sales. Lleva cada una a la columna de su pH: ácida, neutra o básica.</p>
                <p className="nb-caption">Pulsa una sal para moverla a la columna siguiente.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: clasificar sales por el pH de su disolución">
                  {COLS.map((c, k) => (
                    <g key={c}>
                      <rect x={20 + k * 150} y={30} width={140} height={270} rx={10} fill={`${colColor[k]}12`} stroke={colColor[k]} strokeDasharray="5 4" />
                      <text x={90 + k * 150} y={54} textAnchor="middle" fontSize={14} fill={colColor[k]}>{c}</text>
                    </g>
                  ))}
                  {SALTS.map((s, i) => {
                    const k = state.place[i];
                    const row = state.place.slice(0, i).filter((p) => p === k).length;
                    const press = () => setState((st) => ({ place: st.place.map((p, j) => (j === i ? (p + 1) % 3 : p)), checked: false }));
                    return (
                      <g
                        key={s.f}
                        role="button"
                        tabIndex={0}
                        aria-label={`${s.f}: ${COLS[k]}`}
                        style={{ cursor: "pointer" }}
                        onClick={press}
                        onKeyDown={(ev) => {
                          if (ev.key === "Enter" || ev.key === " ") {
                            ev.preventDefault();
                            press();
                          }
                        }}
                      >
                        <rect x={30 + k * 150} y={72 + row * 44} width={120} height={36} rx={18} fill="#fff" stroke={solved ? C.tangent : C.ink} strokeWidth={1.4} />
                        <text x={90 + k * 150} y={95 + row * 44} textAnchor="middle" fontSize={14} fill={C.ink}>{hsub(s.f)}</text>
                      </g>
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

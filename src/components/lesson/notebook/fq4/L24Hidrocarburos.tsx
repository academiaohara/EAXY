"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";
import { sub } from "../fq3/ciencia";

/** Física y Química 4.º ESO · 06 Química del carbono · 2. Hidrocarburos. */

const PREFIX = ["", "met", "et", "prop", "but", "pent", "hex"];
export const MAX_C = 6;

type State = { n: number; p: number; checked: boolean };
const INITIAL: State = { n: 3, p: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const okN = typeof s.n === "number" && Number.isInteger(s.n) && s.n >= 1 && s.n <= MAX_C;
  const n = okN ? (s.n as number) : 3;
  const okP = typeof s.p === "number" && Number.isInteger(s.p) && s.p >= 0 && s.p <= n - 1;
  return okN && okP ? { n, p: s.p as number, checked: s.checked === true } : INITIAL;
};

/** Nombre de la cadena lineal de n carbonos con un doble enlace tras el carbono p (p = 0: sin doble enlace). */
export function chainName(n: number, p: number) {
  if (p === 0) return `${PREFIX[n]}ano`;
  const loc = Math.min(p, n - p);
  return n >= 4 ? `${PREFIX[n]}-${loc}-eno` : `${PREFIX[n]}eno`;
}
/** Fórmula molecular: CₙH₂ₙ₊₂ (alcano) o CₙH₂ₙ (alqueno). */
export const chainFormula = (n: number, p: number) => `C${n === 1 ? "" : sub(n)}H${sub(p === 0 ? 2 * n + 2 : 2 * n)}`;

export function checkButene(n: number, p: number) {
  const name = chainName(n, p);
  if (name === "but-2-eno") return { ok: true, message: "Conseguido: but-2-eno, CH₃−CH=CH−CH₃ (C₄H₈). Cuatro carbonos y el doble enlace entre el 2 y el 3." };
  if (n !== 4) return { ok: false, message: `Has formado ${name}: «but-» indica 4 carbonos.` };
  if (p === 0) return { ok: false, message: "Has formado el butano: la terminación «-eno» pide un doble enlace." };
  return { ok: false, message: `Has formado ${name}: el doble enlace tiene que empezar en el carbono 2, contando desde el extremo más cercano.` };
}

/** Cadena en zigzag con el doble enlace tras el carbono p y los carbonos numerados. */
function Chain({ n, p, color }: { n: number; p: number; color: string }) {
  const dx = 64;
  const x0 = 240 - ((n - 1) * dx) / 2;
  const pt = (i: number) => ({ x: x0 + i * dx, y: i % 2 === 0 ? 140 : 100 });
  return (
    <g>
      {Array.from({ length: n - 1 }, (_, i) => {
        const a = pt(i);
        const b = pt(i + 1);
        const double = i + 1 === p;
        return (
          <g key={i}>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={double ? color : C.ink} strokeWidth={2.4} />
            {double && <line x1={a.x} y1={a.y + 9} x2={b.x} y2={b.y + 9} stroke={color} strokeWidth={2.4} />}
          </g>
        );
      })}
      {Array.from({ length: n }, (_, i) => (
        <g key={i}>
          <circle cx={pt(i).x} cy={pt(i).y} r={15} fill="#3b3b3b" />
          <text x={pt(i).x} y={pt(i).y + 5} textAnchor="middle" fontSize={13} fill="#fff">
            C
          </text>
          <text x={pt(i).x} y={i % 2 === 0 ? pt(i).y + 34 : pt(i).y - 22} textAnchor="middle" fontSize={11} fill={C.muted}>
            {i + 1}
          </text>
        </g>
      ))}
    </g>
  );
}

export default function L24Hidrocarburos() {
  const [state, setState] = useNotebookState("fq4-24", INITIAL, validate);
  const result = state.checked ? checkButene(state.n, state.p) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Alcanos, alquenos y alquinos",
      beats: 3,
      tutor: {
        say: ["Los hidrocarburos solo tienen carbono e hidrógeno. Se clasifican por el enlace más fuerte de la cadena."],
        doubts: [{ id: "saturado", label: "¿Qué es un hidrocarburo saturado?", message: "El que solo tiene enlaces simples: cada carbono lleva todos los hidrógenos posibles. Los alcanos son saturados." }],
      },
    },
    {
      title: "Cómo se nombran",
      beats: 2,
      tutor: {
        say: ["El nombre dice cuántos carbonos tiene la cadena y qué enlaces lleva."],
        doubts: [{ id: "localizador", label: "¿Por qué el número?", message: "Desde 4 carbonos el doble enlace puede estar en sitios distintos. El número indica el carbono donde empieza, contando desde el extremo más cercano." }],
      },
    },
    {
      title: "Forma el but-2-eno",
      done: solved,
      tutor: {
        say: ["Alarga la cadena y coloca el doble enlace hasta formar el but-2-eno."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "«but-» son 4 carbonos; «-2-eno», un doble enlace que empieza en el carbono 2." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-24" title="Hidrocarburos" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · simple, doble, triple">Alcanos, alquenos y alquinos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Alcanos</strong>: solo enlaces simples. CₙH₂ₙ₊₂: el propano es C₃H₈.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Alquenos</strong>: un doble enlace. CₙH₂ₙ: el propeno es C₃H₆.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Alquinos</strong>: un triple enlace. CₙH₂ₙ₋₂: el propino es C₃H₄.</p>
                    <Note tone="blue">Los hidrocarburos son apolares: no se disuelven en agua y arden con facilidad.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Propano, propeno y propino">
                    {["C−C−C", "C=C−C", "C≡C−C"].map((t, i) => (
                      <g key={t} opacity={beat >= i ? 1 : 0.15}>
                        <text x={150} y={90 + i * 70} textAnchor="middle" fontSize={24} fill={i === beat ? C.tangent : C.ink}>
                          {t}
                        </text>
                        <text x={330} y={90 + i * 70} textAnchor="middle" fontSize={16} fill={C.ink}>
                          {["propano · C₃H₈", "propeno · C₃H₆", "propino · C₃H₄"][i]}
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
              <PageHeading eyebrow="Explicar · prefijo y terminación">Cómo se nombran</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Prefijo por el número de carbonos: met- (1), et- (2), prop- (3), but- (4), pent- (5), hex- (6).</p>
                    <Formula tex="\text{-ano}\quad\text{-eno}\quad\text{-ino}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se numera desde el extremo más cercano al enlace múltiple: CH₂=CH−CH₂−CH₃ es el but-1-eno.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cadena del but-1-eno numerada">
                    <Chain n={4} p={beat >= 1 ? 1 : 0} color={C.tangent} />
                    <text x={240} y={230} textAnchor="middle" fontSize={18} fill={beat >= 1 ? C.tangent : C.ink}>
                      {beat >= 1 ? "but-1-eno · C₄H₈" : "butano · C₄H₁₀"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Forma el but-2-eno</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Forma la cadena del but-2-eno.</p>
                <p className="nb-caption">Arrastra el punto del carril C para cambiar el número de carbonos, y el del carril «=» para mover el doble enlace (0: sin doble enlace).</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: formar la cadena del but-2-eno">
                  <Chain n={state.n} p={state.p} color={solved ? C.tangent : C.derivative} />
                  <text x={240} y={205} textAnchor="middle" fontSize={15} fill={C.muted}>
                    {chainFormula(state.n, state.p)}
                  </text>
                  <Rail x0={150} y={250} width={200} value={state.n} max={MAX_C} label="C" color={C.ink} onChange={(v) => {
                    const n = Math.max(1, v);
                    setState((s) => (s.n === n ? s : { n, p: Math.min(s.p, n - 1), checked: false }));
                  }} />
                  <Rail x0={150} y={290} width={200} value={state.p} max={MAX_C - 1} label="=" color={C.derivative} onChange={(v) => {
                    setState((s) => {
                      const p = Math.min(v, s.n - 1);
                      return s.p === p ? s : { ...s, p, checked: false };
                    });
                  }} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

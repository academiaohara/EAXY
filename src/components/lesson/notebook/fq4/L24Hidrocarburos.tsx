"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Control } from "./laboratorio";
import { sub } from "../fq3/ciencia";

import { hsub } from "../svg-sub";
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
    <g pointerEvents="none">
      {Array.from({ length: n - 1 }, (_, i) => {
        const a = pt(i);
        const b = pt(i + 1);
        const double = i + 1 === p;
        return (
          <g key={i}>
            {double && <line x1={a.x} y1={a.y + 4} x2={b.x} y2={b.y + 4} stroke={color} strokeOpacity={0.2} strokeWidth={12} strokeLinecap="round" />}
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={double ? color : C.ink} strokeWidth={2.8} strokeLinecap="round" />
            {double && <line x1={a.x} y1={a.y + 8} x2={b.x} y2={b.y + 8} stroke={color} strokeWidth={2.8} strokeLinecap="round" />}
          </g>
        );
      })}
      {Array.from({ length: n }, (_, i) => {
        const pos = pt(i);
        const badgeY = i % 2 === 0 ? pos.y + 34 : pos.y - 26;
        return (
          <g key={i}>
            <circle cx={pos.x} cy={pos.y} r={16} fill="#363b45" stroke="#fffef7" strokeWidth={2} />
            <text x={pos.x} y={pos.y + 5} textAnchor="middle" fontSize={13} fontWeight={600} fill="#fff">
              C
            </text>
            <circle cx={pos.x} cy={badgeY} r={9} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
            <text x={pos.x} y={badgeY + 4} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={C.muted}>
              {p > n / 2 ? n - i : i + 1}
            </text>
          </g>
        );
      })}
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
        say: ["Los hidrocarburos solo tienen carbono e hidrógeno. Fíjate en si hay enlaces simples, dobles o triples entre carbonos."],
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
    <Notebook lessonId="fq4-24" title="Hidrocarburos" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; simple, doble, triple">Alcanos, alquenos y alquinos</PageHeading>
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
                    {[
                      { sym: "C−C−C", label: "propano · C₃H₈", kind: "simple", bonds: 1 },
                      { sym: "C=C−C", label: "propeno · C₃H₆", kind: "doble =", bonds: 2 },
                      { sym: "C≡C−C", label: "propino · C₃H₄", kind: "triple ≡", bonds: 3 },
                    ].map((row, i) => {
                      const y = 32 + i * 88;
                      const active = i === beat;
                      const color = active ? C.tangent : C.ink;
                      return (
                        <g key={row.sym} opacity={beat >= i ? 1 : 0.2} pointerEvents="none">
                          <rect
                            x={26}
                            y={y}
                            width={428}
                            height={74}
                            rx={13}
                            fill={active ? "#fffef7" : "#faf6ec"}
                            stroke={active ? C.tangent : "#d9d0be"}
                            strokeWidth={active ? 1.8 : 1.3}
                          />
                          <line x1={82} y1={y + 37} x2={132} y2={y + 37} stroke={color} strokeWidth={2.4} strokeLinecap="round" />
                          {row.bonds >= 2 && <line x1={82} y1={y + 30} x2={132} y2={y + 30} stroke={color} strokeWidth={2.2} strokeLinecap="round" />}
                          {row.bonds >= 3 && <line x1={82} y1={y + 44} x2={132} y2={y + 44} stroke={color} strokeWidth={2.2} strokeLinecap="round" />}
                          <line x1={132} y1={y + 37} x2={182} y2={y + 37} stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
                          {[82, 132, 182].map((cx) => (
                            <g key={cx}>
                              <circle cx={cx} cy={y + 37} r={12} fill="#363b45" stroke="#fffef7" strokeWidth={1.6} />
                              <text x={cx} y={y + 41} textAnchor="middle" fontSize={11} fontWeight={600} fill="#fff">
                                C
                              </text>
                            </g>
                          ))}
                          <text x={218} y={y + 34} fontSize={16} fontWeight={600} fill={color}>
                            {hsub(row.label)}
                          </text>
                          <text x={218} y={y + 53} fontSize={12} fill={C.muted}>
                            {row.sym}
                          </text>
                          <rect x={372} y={y + 24} width={68} height={24} rx={12} fill={active ? `${C.tangent}1f` : "#fffef7"} stroke={active ? C.tangent : "#d9d0be"} strokeWidth={1.1} />
                          <text x={406} y={y + 40} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={active ? C.tangent : C.muted}>
                            {row.kind}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; prefijo y terminación">Cómo se nombran</PageHeading>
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
                    <rect x={24} y={24} width={432} height={258} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} pointerEvents="none" />
                    <rect x={144} y={38} width={192} height={24} rx={12} fill="#fffef7" stroke={beat >= 1 ? C.tangent : "#d9d0be"} strokeWidth={1.1} pointerEvents="none" />
                    <text x={240} y={54} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={beat >= 1 ? C.tangent : C.muted} pointerEvents="none">
                      {beat >= 1 ? "doble enlace entre C1 y C2" : "4 carbonos · enlaces simples"}
                    </text>
                    <Chain n={4} p={beat >= 1 ? 1 : 0} color={C.tangent} />
                    <rect x={128} y={222} width={224} height={32} rx={16} fill="#fffef7" stroke={beat >= 1 ? C.tangent : "#d9d0be"} strokeWidth={1.3} pointerEvents="none" />
                    <text x={240} y={243} textAnchor="middle" fontSize={16} fontWeight={600} fill={beat >= 1 ? C.tangent : C.ink} pointerEvents="none">
                      {hsub(beat >= 1 ? "but-1-eno · C₄H₈" : "butano; C₄H₁₀")}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Forma el but-2-eno</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Forma la cadena del but-2-eno.</p>
                <p className="nb-caption">Añade o retira carbonos en el extremo de la cadena. Pulsa un enlace para hacerlo doble y vuelve a pulsarlo para dejarlo simple.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" data-notebook-interactive aria-label="Reto: formar la cadena del but-2-eno">
                  <rect x={24} y={18} width={432} height={206} rx={14} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} pointerEvents="none" />
                  <Chain n={state.n} p={state.p} color={solved ? C.tangent : C.derivative} />
                  <rect x={144} y={186} width={192} height={26} rx={13} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} pointerEvents="none" />
                  <text x={240} y={204} textAnchor="middle" fontSize={14} fontWeight={600} fill={solved ? C.tangent : C.ink} pointerEvents="none">
                    {hsub(chainFormula(state.n, state.p))}
                  </text>
                  <text x={240} y={46} fontSize={17} fill={C.ink} fontWeight={700} textAnchor="middle">{chainName(state.n,state.p)}</text>
                  {Array.from({length:state.n-1},(_,i) => {
                    const x = 240+(i+1-state.n/2)*64;
                    const position = i+1;
                    return <Control key={i} label={`Enlace ${state.p > state.n/2 ? state.n-position : position} con ${(state.p > state.n/2 ? state.n-position : position)+1}`} act={()=>setState(s=>({...s, p:s.p===position?0:position,checked:false}))}>
                      <circle cx={x} cy={120} r={20} fill="#2899c50b" stroke={C.curve} strokeDasharray="3 3" />
                    </Control>
                  })}
                  {[-1,1].map(d=><Control key={d} label={d===1?"Añadir carbono":"Retirar carbono"} disabled={d===1?state.n===MAX_C:state.n===1}
                    act={()=>setState(s=>({n:s.n+d,p:s.p>=s.n+d?0:s.p,checked:false}))}>
                    <rect x={d===1?252:48} y={248} width={180} height={48} rx={13} fill={d===1?"#e1f4ec":"#ffebda"} stroke={d===1?C.tangent:C.derivative}/>
                    <text x={d===1?342:138} y={278} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.ink}>{d===1?"+ Añadir carbono":"− Retirar carbono"}</text>
                  </Control>)}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

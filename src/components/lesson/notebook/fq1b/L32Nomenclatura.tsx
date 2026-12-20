"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";
import { PREFIX, SkeletalChain } from "./cadena";
import { hsub } from "../svg-sub";
import { EtiquetaNombreSketch, SurtidorHidrocarburoSketch } from "./tema8-sketches";

/** Física y Química 1.º Bachillerato · 08 Química orgánica · 2. Hidrocarburos y su nomenclatura. */

/** Reto: 4-metilpent-2-eno. */
export const TARGET_NAME = "4-metilpent-2-eno";
export const N_MIN = 3;
export const N_MAX = 6;

type State = { n: number; d: number; m: number; checked: boolean };
const INITIAL: State = { n: 4, d: 0, m: 0, checked: false };
const int = (v: unknown, lo: number, hi: number) => typeof v === "number" && Number.isInteger(v) && v >= lo && v <= hi;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  if (!int(s.n, N_MIN, N_MAX)) return INITIAL;
  const n = s.n as number;
  return int(s.d, 0, n - 1) && int(s.m, 0, n) ? { n, d: s.d as number, m: s.m as number, checked: s.checked === true } : INITIAL;
};

/**
 * Nombre con localizadores mínimos: primero el doble enlace y, si empata, el
 * metilo. Devuelve null si el metilo está en un extremo (la cadena principal
 * sería más larga).
 */
export function hydrocarbonName(n: number, d: number, m: number): string | null {
  if (m === 1 || m === n) return null;
  const left = { d, m };
  const right = { d: d === 0 ? 0 : n - d, m: m === 0 ? 0 : n + 1 - m };
  const useRight = d > 0 ? right.d < left.d || (right.d === left.d && m > 0 && right.m < left.m) : m > 0 && right.m < left.m;
  const loc = useRight ? right : left;
  const branch = m > 0 ? `${loc.m}-metil` : "";
  if (d === 0) return `${branch}${PREFIX[n]}ano`;
  return `${branch}${PREFIX[n]}-${loc.d}-eno`;
}

export function checkHydrocarbon(n: number, d: number, m: number) {
  const name = hydrocarbonName(n, d, m);
  if (name === null) return { ok: false, message: "Un metilo en el extremo alarga la cadena principal: no es una ramificación. Muévelo hacia dentro." };
  if (name === TARGET_NAME) return { ok: true, message: "Conseguido: cadena de 5 carbonos, doble enlace en el 2 y metilo en el 4. Se numera desde el lado que da el localizador más bajo al doble enlace." };
  return { ok: false, message: `Has construido el ${name}. Compara cadena, posición del doble enlace y del metilo con el nombre pedido.` };
}

export default function L32Nomenclatura() {
  const [state, setState] = useNotebookState("fq1b-32", INITIAL, validate);
  const result = state.checked ? checkHydrocarbon(state.n, state.d, state.m) : null;
  const solved = result?.ok === true;
  const name = hydrocarbonName(state.n, state.d, state.m);
  const setN = (v: number) =>
    setState((s) => {
      const n = Math.max(N_MIN, v);
      return s.n === n ? s : { n, d: Math.min(s.d, n - 1), m: Math.min(s.m, n), checked: false };
    });
  const setD = (v: number) => setState((s) => { const d = Math.min(v, s.n - 1); return s.d === d ? s : { ...s, d, checked: false }; });
  const setM = (v: number) => setState((s) => { const m = Math.min(v, s.n); return s.m === m ? s : { ...s, m, checked: false }; });

  const pages: NotebookPage[] = [
    {
      title: "Alcanos, alquenos y alquinos",
      beats: 3,
      tutor: {
        say: ["El nombre dice cuántos carbonos tiene la cadena (prefijo) y qué enlaces hay (sufijo)."],
        doubts: [{ id: "formula", label: "¿Cómo sé la fórmula?", message: "Alcanos CₙH₂ₙ₊₂, alquenos CₙH₂ₙ y alquinos CₙH₂ₙ₋₂: cada enlace múltiple quita dos hidrógenos." }],
      },
    },
    {
      title: "Numerar y nombrar",
      beats: 3,
      tutor: {
        say: ["Se elige la cadena más larga que contenga el enlace múltiple y se numera para que este tenga el localizador más bajo."],
        doubts: [{ id: "varios", label: "¿Y si hay dos ramificaciones iguales?", message: "Se indica con di-, tri-…: 2,3-dimetilbutano. Los localizadores se separan con comas." }],
      },
    },
    {
      title: "Construye el 4-metilpent-2-eno",
      done: solved,
      tutor: {
        say: ["Construye la cadena del 4-metilpent-2-eno: número de carbonos, posición del doble enlace y del metilo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "«pent» son 5 carbonos; «2-eno», doble enlace entre el C2 y el C3; «4-metil», un CH₃ en el C4." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-32" title="Hidrocarburos y su nomenclatura" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        const formulaExample = beat === 0 ? "Alcano · C₄H₁₀" : beat === 1 ? "Alqueno · C₄H₈" : "Alqueno ramificado · C₅H₁₀";
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; prefijo y sufijo">Alcanos, alquenos y alquinos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Prefijo según los carbonos: met-, et-, prop-, but-, pent-, hex-…</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Sufijo según el enlace: -ano (sencillos), -eno (doble), -ino (triple).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Las ramificaciones se nombran como radicales delante: metil-, etil-…</p>
                    <Note tone="blue">En el dibujo de esqueleto cada vértice es un carbono y los H no se dibujan.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Butano, but-1-eno y metilpropano en esqueleto">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={236} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={146} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      {hsub(formulaExample)}
                    </text>
                    <SurtidorHidrocarburoSketch x={428} y={46} w={44} />
                    <rect x={32} y={62} width={416} height={152} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <SkeletalChain n={4} double={beat >= 1 ? 1 : 0} doubleColor={C.curve} groups={beat >= 2 ? [{ at: 3, label: "CH₃" }] : []} numbered={false} cy={138} />
                    <rect x={44} y={228} width={392} height={62} rx={10} fill="#fffef7" stroke={`${C.derivative}66`} />
                    <text x={240} y={252} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.derivative}>
                      {beat === 0 ? "butano" : beat === 1 ? "but-1-eno" : "3-metilbut-1-eno"}
                    </text>
                    <text x={240} y={274} textAnchor="middle" fontSize={12} fill={C.muted}>
                      {beat === 0 ? "prefijo but- (4 C) + sufijo -ano (enlaces sencillos)" : beat === 1 ? "but- (4 C) + -1-eno (doble enlace en C1–C2)" : "3-metil (radical en C3) + but- (4 C) + -1-eno"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; localizadores mínimos">Numerar y nombrar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Hex-2-eno: el doble enlace está entre el C2 y el C3.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Numerado desde el otro extremo saldría 4: se elige el número más bajo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si el doble enlace empata, decide la ramificación.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Numeración del hex-2-eno desde los dos extremos">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={220} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={138} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Localizadores mínimos (IUPAC)
                    </text>
                    <EtiquetaNombreSketch x={428} y={44} w={44} />
                    <rect x={30} y={60} width={420} height={138} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <line x1={76} y1={78} x2={182} y2={78} stroke={C.tangent} strokeWidth={2.2} strokeLinecap="round" />
                    <polygon points="182,74 190,78 182,82" fill={C.tangent} />
                    <text x={132} y={73} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.tangent}>
                      orden correcto →
                    </text>
                    <SkeletalChain n={6} double={2} doubleColor={C.tangent} cy={136} step={58} />
                    <rect x={40} y={210} width={400} height={82} rx={10} fill="#fffef7" stroke={`${C.tangent}66`} />
                    <text x={240} y={233} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.tangent}>
                      hex-2-eno (2 &lt; 4)
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={256} textAnchor="middle" fontSize={12.5} fill={C.curve}>
                        desde la derecha sería hex-4-eno → descartado
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={240} y={278} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                        Si el doble enlace empata en posición, decide el radical con número menor
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Construye el 4-metilpent-2-eno</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Construye la cadena del 4-metilpent-2-eno.</p>
                <p className="nb-caption">Arrastra los puntos de los carriles: carbonos de la cadena, carbono donde empieza el doble enlace (0, ninguno) y carbono del metilo (0, ninguno). Debajo se escribe el nombre de lo que construyes.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: cadena del 4-metilpent-2-eno">
                  <rect x={14} y={8} width={452} height={186} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                  <rect x={24} y={16} width={174} height={22} rx={8} fill="#efe6d2" stroke="#c8b896" />
                  <text x={111} y={31} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                    Objetivo: 4-metilpent-2-eno
                  </text>
                  <rect x={274} y={16} width={182} height={22} rx={8} fill="#fffef7" stroke="#d8ccb4" />
                  <text x={365} y={31} textAnchor="middle" fontSize={11} fill={C.muted}>
                    {hsub(`${state.n} C · ${state.d > 0 ? `C=C en ${state.d}` : "sin C=C"} · ${state.m > 0 ? `CH₃ en ${state.m}` : "sin CH₃"}`)}
                  </text>
                  <SkeletalChain
                    n={state.n}
                    double={state.d}
                    doubleColor={solved ? C.tangent : C.curve}
                    groups={state.m > 0 ? [{ at: state.m, label: "CH₃" }] : []}
                    color={solved ? C.tangent : C.ink}
                    cy={92}
                    step={56}
                  />
                  <rect
                    x={56}
                    y={156}
                    width={368}
                    height={30}
                    rx={9}
                    fill="#fffef7"
                    stroke={name === null ? C.curve : solved ? C.tangent : `${C.derivative}66`}
                  />
                  <text x={240} y={176} textAnchor="middle" fontSize={15} fontWeight={700} fill={name === null ? C.curve : solved ? C.tangent : C.derivative}>
                    {name ?? "cadena principal mal elegida"}
                  </text>
                  <Rail x0={150} y={216} width={180} value={state.n} max={N_MAX} label="carbonos" color={C.ink} onChange={setN} />
                  <Rail x0={150} y={254} width={180} value={state.d} max={N_MAX - 1} label="doble enlace" color={C.curve} onChange={setD} />
                  <Rail x0={150} y={292} width={180} value={state.m} max={N_MAX} label="metilo" color={C.derivative} onChange={setM} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";
import { SvgToggle } from "./ondas";

/** Física 2.º Bachillerato · 10 Física nuclear y de partículas · 2. Radiactividad. */

/** Reto: llevar el ²²⁰Rn (Z = 86, N = 134) por desintegraciones α y β⁻ hasta el ²⁰⁸Pb estable (Z = 82, N = 126).
 *  Hacen falta tres α y dos β⁻. */
export const START = { z: 86, n: 134 };
export const TARGET = { z: 82, n: 126 };
const Z_MIN = 80;
const Z_MAX = 88;
const N_MIN = 124;
const N_MAX = 136;

export const SYMBOLS: Record<number, string> = { 80: "Hg", 81: "Tl", 82: "Pb", 83: "Bi", 84: "Po", 85: "At", 86: "Rn", 87: "Fr", 88: "Ra" };
const SUP = ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶", "⁷", "⁸", "⁹"];
export const nuclide = (z: number, n: number) => `${String(z + n).split("").map((d) => SUP[Number(d)]).join("")}${SYMBOLS[z] ?? "?"}`;

type Step = "a" | "b";
type State = { path: Step[]; checked: boolean };
const INITIAL: State = { path: [], checked: false };

export function apply(path: Step[]) {
  let { z, n } = START;
  for (const s of path) {
    if (s === "a") {
      z -= 2;
      n -= 2;
    } else {
      z += 1;
      n -= 1;
    }
  }
  return { z, n };
}
const inMap = ({ z, n }: { z: number; n: number }) => z >= Z_MIN && z <= Z_MAX && n >= N_MIN && n <= N_MAX;

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const path = Array.isArray(s.path) ? s.path.filter((x): x is Step => x === "a" || x === "b").slice(0, 12) : [];
  return { path: inMap(apply(path)) ? path : [], checked: s.checked === true };
};

export function checkChain(path: Step[]) {
  const { z, n } = apply(path);
  const alphas = path.filter((s) => s === "a").length;
  const betas = path.length - alphas;
  if (z === TARGET.z && n === TARGET.n)
    return { ok: true, message: `Conseguido: ²²⁰Rn → ²⁰⁸Pb con ${alphas} α y ${betas} β⁻. Cada α resta 4 a A y 2 a Z; cada β⁻ deja A igual y suma 1 a Z. El ²⁰⁸Pb, con 82 protones y 126 neutrones, es estable.` };
  if (path.length === 0) return { ok: false, message: "Aún no ha pasado nada: elige qué emite el núcleo." };
  return { ok: false, message: `Has llegado al ${nuclide(z, n)} (Z = ${z}; N = ${n}), que no es el ²⁰⁸Pb. Para A = 208 hacen falta tres α; ajusta Z con β⁻.` };
}

/** Mapa N–Z: N de 124 a 136 en x; Z de 80 (abajo) a 88 (arriba). */
const CW = 28;
const CH = 24;
const cx = (n: number) => 76 + (n - N_MIN) * CW;
const cy = (z: number) => 44 + (Z_MAX - z) * CH;

export default function L48Radiactividad() {
  const [state, setState] = useNotebookState("fis2b-48", INITIAL, validate);
  const result = state.checked ? checkChain(state.path) : null;
  const solved = result?.ok === true;
  const pos = apply(state.path);
  const color = solved ? C.tangent : C.point;
  const visited = [START, ...state.path.map((_, i) => apply(state.path.slice(0, i + 1)))];

  const push = (s: Step) =>
    setState((st) => {
      const next = [...st.path, s];
      return inMap(apply(next)) ? { path: next, checked: false } : st;
    });

  const pages: NotebookPage[] = [
    {
      title: "Tipos de desintegración",
      beats: 3,
      tutor: {
        say: ["Un núcleo inestable se transforma emitiendo radiación. Cada tipo cambia Z y A de una forma fija."],
        doubts: [{ id: "electron", label: "¿De dónde sale el electrón de la β⁻ si no hay electrones en el núcleo?", message: "Se crea en el momento: un neutrón se convierte en protón, electrón y antineutrino. Por eso Z sube 1 y A no cambia." }],
      },
    },
    {
      title: "El mapa de núcleos",
      beats: 2,
      tutor: {
        say: ["Los núcleos estables forman un valle en el mapa N–Z. Los demás se desintegran hacia él."],
        doubts: [{ id: "neutrones", label: "¿Por qué los pesados tienen más neutrones?", message: "Los neutrones aportan atracción fuerte sin repulsión eléctrica. Con muchos protones hace falta un exceso de neutrones para compensar." }],
      },
    },
    {
      title: "Hasta el plomo",
      done: solved,
      tutor: {
        say: ["Lleva el radón-220 por desintegraciones α y β⁻ hasta el plomo-208, que es estable."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "A pasa de 220 a 208: solo las α cambian A, 4 cada vez. Después cuenta cuánto ha bajado Z y compénsalo con β⁻." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-48" title="Radiactividad" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; leyes de Soddy y Fajans">Tipos de desintegración</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>α</strong>: sale un núcleo de helio. A baja 4 y Z baja 2.</p>
                    <Formula tex="{}^{A}_{Z}\text{X} \to {}^{A-4}_{Z-2}\text{Y} + {}^{4}_{2}\text{He}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>β⁻</strong>: un neutrón se convierte en protón y sale un electrón. A no cambia y Z sube 1.</p>
                    <Formula tex="{}^{A}_{Z}\text{X} \to {}^{A}_{Z+1}\text{Y} + {}^{0}_{-1}e + \bar\nu" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>γ</strong>: el núcleo excitado emite un fotón muy energético; no cambian ni A ni Z.</p>
                    <Note tone="blue">También existe la β⁺: un protón pasa a neutrón y sale un positrón; Z baja 1.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Núcleo que emite una partícula alfa, un electrón y un fotón gamma">
                    <circle cx={140} cy={160} r={40} fill={`${C.curve}44`} stroke={C.ink} />
                    <text x={140} y={164} textAnchor="middle" fontSize={13} fill={C.ink}>núcleo</text>
                    <Arrow x1={182} y1={130} x2={330} y2={70} color={C.curve} width={2} />
                    <circle cx={350} cy={62} r={13} fill={`${C.curve}aa`} stroke={C.ink} />
                    <text x={372} y={66} fontSize={13} fill={C.curve}>α</text>
                    {beat >= 1 && (
                      <g>
                        <Arrow x1={184} y1={160} x2={330} y2={160} color={C.secant} width={2} />
                        <circle cx={342} cy={160} r={6} fill={C.secant} />
                        <text x={358} y={165} fontSize={13} fill={C.secant}>β⁻</text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <Arrow x1={182} y1={190} x2={330} y2={250} color={C.point} width={2} dashed />
                        <text x={346} y={262} fontSize={13} fill={C.point}>γ</text>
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
              <PageHeading eyebrow="Explicar; el valle de estabilidad">El mapa de núcleos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En un mapa con N en horizontal y Z en vertical, los núcleos estables siguen una franja: N ≈ Z en los ligeros y N &gt; Z en los pesados.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por encima de la franja (pocos neutrones) se emite β⁺; por debajo (demasiados), β⁻. Los muy pesados bajan con α.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Mapa N-Z con la franja de estabilidad curvada por debajo de la diagonal N = Z">
                    <line x1={60} y1={280} x2={440} y2={280} stroke={C.muted} />
                    <line x1={60} y1={30} x2={60} y2={280} stroke={C.muted} />
                    <text x={440} y={298} textAnchor="end" fontSize={11} fill={C.muted}>N</text>
                    <text x={48} y={40} textAnchor="end" fontSize={11} fill={C.muted}>Z</text>
                    <line x1={60} y1={280} x2={300} y2={40} stroke={C.muted} strokeDasharray="4 4" />
                    <text x={300} y={34} fontSize={11} fill={C.muted}>N = Z</text>
                    <path d="M60,280 Q150,190 240,150 T430,80" fill="none" stroke={C.secant} strokeWidth={10} opacity={0.4} strokeLinecap="round" />
                    <text x={380} y={120} fontSize={11} fill={C.secant}>estables</text>
                    {beat >= 1 && (
                      <g>
                        <Arrow x1={200} y1={110} x2={222} y2={140} color={C.point} label="β⁺" labelSide="left" width={1.5} />
                        <Arrow x1={300} y1={185} x2={280} y2={150} color={C.curve} label="β⁻" labelSide="right" width={1.5} />
                        <Arrow x1={440} y1={50} x2={410} y2={80} color={C.ink} label="α" labelSide="right" width={1.5} />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Hasta el plomo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El radón-220 es radiactivo. Elige, paso a paso, qué emite el núcleo hasta llegar al plomo-208, que es estable.</p>
                <p className="nb-caption">Pulsa α o β⁻ en el dibujo; «Restablecer» vuelve al radón.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: cadena de desintegraciones del radón-220 al plomo-208">
                  {Array.from({ length: Z_MAX - Z_MIN + 1 }, (_, i) => Z_MIN + i).map((z) => (
                    <text key={z} x={60} y={cy(z) + 4} textAnchor="end" fontSize={10} fill={C.muted}>{`${SYMBOLS[z]} ${z}`}</text>
                  ))}
                  {[124, 128, 132, 136].map((n) => (
                    <text key={n} x={cx(n)} y={cy(Z_MIN) + 22} textAnchor="middle" fontSize={10} fill={C.muted}>{n}</text>
                  ))}
                  <text x={cx(N_MAX) + 10} y={cy(Z_MIN) + 22} fontSize={10} fill={C.muted}>N</text>
                  {Array.from({ length: Z_MAX - Z_MIN + 1 }, (_, i) => Z_MIN + i).map((z) =>
                    Array.from({ length: N_MAX - N_MIN + 1 }, (_, j) => N_MIN + j).map((n) => <circle key={`${z}-${n}`} cx={cx(n)} cy={cy(z)} r={1.5} fill={`${C.muted}88`} />),
                  )}
                  <rect x={cx(TARGET.n) - CW / 2} y={cy(TARGET.z) - CH / 2} width={CW} height={CH} fill={`${C.tangent}33`} stroke={C.tangent} strokeWidth={2} />
                  <text x={cx(TARGET.n)} y={cy(TARGET.z) + CH / 2 + 12} textAnchor="middle" fontSize={10} fill={C.tangent}>estable</text>
                  {visited.slice(1).map((p, i) => (
                    <line key={i} x1={cx(visited[i].n)} y1={cy(visited[i].z)} x2={cx(p.n)} y2={cy(p.z)} stroke={state.path[i] === "a" ? C.curve : C.secant} strokeWidth={2.5} />
                  ))}
                  {visited.map((p, i) => (
                    <circle key={i} cx={cx(p.n)} cy={cy(p.z)} r={i === visited.length - 1 ? 9 : 4} fill={i === visited.length - 1 ? color : C.muted} />
                  ))}
                  <text x={cx(pos.n)} y={cy(pos.z) - 14} textAnchor="middle" fontSize={12} fill={color}>{nuclide(pos.z, pos.n)}</text>
                  <SvgToggle x={180} y={282} label="emitir" value="α" text="α" color={C.curve} onToggle={() => push("a")} />
                  <SvgToggle x={300} y={282} label="emitir" value="β⁻" text="β⁻" color={C.secant} onToggle={() => push("b")} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Atom, ELEMENTS, ELEMENT_NAMES, Rail } from "../fq2/atomo";

/** Física y Química 1.º Bachillerato · 01 Estructura atómica · 1. Modelos atómicos y partículas subatómicas. */

/** Reto: construir el ion ³⁵Cl⁻ → 17 protones, 18 neutrones y 18 electrones. */
export const TARGET = { p: 17, n: 18, e: 18 } as const;
export const MAX_P = 18;
export const MAX_NE = 20;

type State = { p: number; n: number; e: number; checked: boolean };
const INITIAL: State = { p: 1, n: 0, e: 1, checked: false };
const inRange = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  if (!inRange(s.p, MAX_P) || !inRange(s.n, MAX_NE) || !inRange(s.e, MAX_NE)) return INITIAL;
  return { p: s.p as number, n: s.n as number, e: s.e as number, checked: s.checked === true };
};

const SUP: Record<string, string> = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
const sup = (n: number) => String(n).split("").map((c) => SUP[c]).join("");

/** Carga escrita como superíndice: 0 → «», −1 → «⁻», +2 → «²⁺». */
export function chargeSup(q: number) {
  if (q === 0) return "";
  const mag = Math.abs(q) === 1 ? "" : sup(Math.abs(q));
  return `${mag}${q > 0 ? "⁺" : "⁻"}`;
}
/** Notación de la especie construida, p. ej. «³⁵Cl⁻». */
export function notation(p: number, n: number, e: number) {
  if (p === 0) return "—";
  return `${sup(p + n)}${ELEMENTS[p]}${chargeSup(p - e)}`;
}
const signed = (q: number) => (q > 0 ? `+${q}` : q < 0 ? `−${-q}` : "0");

export function checkChloride(p: number, n: number, e: number) {
  if (p !== TARGET.p) {
    if (p === 0) return { ok: false, message: "Sin protones no hay elemento: el número atómico Z cuenta los protones." };
    return { ok: false, message: `Con ${p} protones el núcleo es de ${ELEMENT_NAMES[p]}: Z define el elemento. El cloro tiene Z = 17.` };
  }
  if (p + n !== 35) return { ok: false, message: `A = ${p} + ${n} = ${p + n}. El número másico cuenta protones y neutrones, y tiene que ser 35.` };
  if (e !== TARGET.e) return { ok: false, message: `Carga = ${p} − ${e} = ${signed(p - e)}. El ion cloruro tiene carga 1−: le sobra un electrón respecto a los protones.` };
  return { ok: true, message: "Conseguido: 17 protones, 35 − 17 = 18 neutrones y 18 electrones. Un electrón más que protones: carga 1−." };
}

export default function L01Particulas() {
  const [state, setState] = useNotebookState("fq1b-01", INITIAL, validate);
  const result = state.checked ? checkChloride(state.p, state.n, state.e) : null;
  const solved = result?.ok === true;
  const set = (key: "p" | "n" | "e") => (v: number) => setState((s) => (s[key] === v ? s : { ...s, [key]: v, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "De Thomson a Rutherford",
      beats: 2,
      tutor: {
        say: ["Cada modelo atómico nació de un experimento que el anterior no podía explicar."],
        doubts: [{ id: "oro", label: "¿Por qué casi todas las partículas α atravesaban el oro?", message: "Porque el átomo es casi vacío: el núcleo mide unos 10⁻¹⁵ m y el átomo unos 10⁻¹⁰ m." }],
      },
    },
    {
      title: "Número atómico y número másico",
      beats: 2,
      tutor: {
        say: ["Z cuenta los protones y decide el elemento; A suma protones y neutrones."],
        doubts: [{ id: "isotopo", label: "¿Qué tienen en común dos isótopos?", message: "El mismo Z, luego son el mismo elemento, con distinto número de neutrones y por tanto distinto A." }],
      },
    },
    {
      title: "Construye el ion ³⁵Cl⁻",
      done: solved,
      tutor: {
        say: ["Monta el ion cloruro-35 eligiendo cuántos protones, neutrones y electrones tiene."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El cloro tiene Z = 17. Neutrones = A − Z. Carga = protones − electrones." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-01" title="Modelos atómicos y partículas subatómicas" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · del pudín al núcleo">De Thomson a Rutherford</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Thomson (1897) descubre el electrón y propone una esfera de carga positiva con los electrones incrustados.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Rutherford (1911) lanza partículas α contra una lámina de oro: casi todas pasan, pero unas pocas rebotan. Hay un núcleo pequeño, denso y positivo.</p>
                    <Note tone="blue">Su modelo no explica por qué el electrón no cae al núcleo ni los espectros de rayas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Modelo de Thomson y experimento de Rutherford">
                    {beat === 0 && (
                      <g>
                        <circle cx={240} cy={160} r={90} fill={`${C.derivative}22`} stroke={C.derivative} />
                        {[
                          [200, 120],
                          [270, 115],
                          [230, 170],
                          [290, 185],
                          [190, 200],
                          [250, 225],
                        ].map(([x, y], i) => (
                          <circle key={i} cx={x} cy={y} r={7} fill={C.curve} />
                        ))}
                      </g>
                    )}
                    {beat >= 1 && (
                      <g>
                        <rect x={280} y={50} width={10} height={220} fill="#e3c35a" stroke={C.ink} />
                        {[90, 130, 190, 230].map((y) => (
                          <line key={y} x1={60} x2={440} y1={y} y2={y} stroke={C.secant} strokeWidth={2} />
                        ))}
                        <path d="M60,160 H280 L120,110" fill="none" stroke={C.derivative} strokeWidth={2} />
                        <circle cx={285} cy={160} r={4} fill={C.derivative} />
                        <text x={295} y={40} fontSize={12} fill={C.muted}>
                          lámina de oro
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
              <PageHeading eyebrow="Explicar · Z, A y carga">Número atómico y número másico</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Protón: carga +e, masa ≈ 1 u. Neutrón: sin carga, ≈ 1 u. Electrón: carga −e, unas 1836 veces más ligero.</p>
                    <Formula tex="{}^{A}_{Z}\mathrm{X}^{q}\qquad A = Z + N" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si el átomo pierde electrones queda un catión (+); si los gana, un anión (−). La carga es protones menos electrones.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Notación de un núcleo con Z, A y carga">
                    <text x={240} y={185} textAnchor="middle" fontSize={84} fill={C.ink}>
                      C
                    </text>
                    <text x={196} y={120} textAnchor="end" fontSize={28} fill={C.secant}>
                      12
                    </text>
                    <text x={196} y={195} textAnchor="end" fontSize={28} fill={C.derivative}>
                      6
                    </text>
                    <text x={100} y={110} textAnchor="end" fontSize={13} fill={C.secant}>
                      A = p + n
                    </text>
                    <text x={100} y={195} textAnchor="end" fontSize={13} fill={C.derivative}>
                      Z = p
                    </text>
                    {beat >= 1 && (
                      <g>
                        <text x={290} y={120} fontSize={28} fill={C.curve}>
                          2+
                        </text>
                        <text x={345} y={110} fontSize={13} fill={C.curve}>
                          carga = p − e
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Construye el ion ³⁵Cl⁻</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Monta el ion ³⁵Cl⁻ (cloruro-35): elige cuántos protones, neutrones y electrones tiene.</p>
                <p className="nb-caption">Arrastra el punto de cada carril; el átomo y su símbolo cambian contigo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: protones, neutrones y electrones del ion cloruro">
                  <Atom cx={200} cy={112} protons={state.p} neutrons={state.n} electrons={state.e} scale={0.8} />
                  <text x={400} y={124} textAnchor="middle" fontSize={34} fill={solved ? C.tangent : C.ink}>
                    {notation(state.p, state.n, state.e)}
                  </text>
                  <Rail x0={150} y={240} width={216} value={state.p} max={MAX_P} label="protones" color={C.derivative} onChange={set("p")} />
                  <Rail x0={150} y={268} width={216} value={state.n} max={MAX_NE} label="neutrones" color={C.muted} onChange={set("n")} />
                  <Rail x0={150} y={296} width={216} value={state.e} max={MAX_NE} label="electrones" color={C.curve} onChange={set("e")} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { dec } from "./shared";
import { Ball, Coin, seeded } from "./azar";
import { plane } from "./graficas";

/** 20 lanzamientos de la explicación: 12 caras. */
const TOSSES = "CXCCXCCXCXCCXCCXCXXC".split("") as ("C" | "X")[];

/** Frecuencia relativa de cara tras cada lanzamiento de una serie de 1000 (siempre la misma). */
const RUN = (() => {
  const rnd = seeded(7);
  let heads = 0;
  const out: [number, number][] = [];
  for (let n = 1; n <= 1000; n++) {
    if (rnd() < 0.5) heads++;
    if (n <= 60 || n % 10 === 0) out.push([n, Math.round((heads / n) * 1000) / 1000]);
  }
  return out;
})();

/** Bombo con bolas del 0 al 9: frecuencias absolutas en 100 extracciones. */
export const BOMBO = [9, 11, 10, 8, 12, 9, 10, 11, 9, 11];

const N = 20;
type State = { side: ("C" | "X")[]; checked: boolean };
const INITIAL: State = { side: Array.from({ length: N }, (_, i) => (i % 2 ? "X" : "C")), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const side = Array.isArray(s.side) && s.side.length === N ? s.side.map((v) => (v === "C" ? "C" : "X")) : INITIAL.side;
  return { side, checked: s.checked === true };
};

/** Reto: 20 lanzamientos con frecuencia relativa de cruz 0,65. */
export function checkCoins(side: ("C" | "X")[]) {
  const x = side.filter((v) => v === "X").length;
  if (x === 13) return { ok: true, message: "Conseguido: 13 cruces de 20, h(X) = 13/20 = 0,65. Y 7 caras: h(C) = 0,35. Suman 1." };
  return { ok: false, message: `Hay ${x} cruces de ${N}: h(X) = ${x}/${N} = ${dec(x / N, 2)}.` };
}

export default function N70Frecuencias() {
  const [state, setState] = useNotebookState("n1e-70", INITIAL, validate);
  const result = state.checked ? checkCoins(state.side) : null;

  const pages: NotebookPage[] = [
    {
      title: "Frecuencias",
      beats: 2,
      tutor: {
        say: ["Se repite el experimento n veces y se cuenta cuántas veces ocurre cada resultado."],
        doubts: [
          {
            id: "suma",
            label: "¿Cuánto suman?",
            message: "Las absolutas suman n, las veces que se repitió. Las relativas suman 1.",
          },
        ],
      },
    },
    {
      title: "Las frecuencias se estabilizan",
      beats: 2,
      tutor: {
        say: ["Con pocos lanzamientos, la frecuencia relativa salta mucho. Con muchos, se acerca a la probabilidad."],
        doubts: [
          {
            id: "exacto",
            label: "¿Llega a ser 0,5 exacto?",
            message: "No tiene por qué. Se acerca cada vez más, pero el azar sigue ahí.",
          },
        ],
      },
    },
    {
      title: "Un suceso compuesto",
      beats: 2,
      tutor: {
        say: ["La frecuencia de un suceso es la suma de las frecuencias de sus sucesos elementales."],
        doubts: [
          {
            id: "reemplazo",
            label: "¿Qué es con reemplazo?",
            message: "Que la bola se devuelve al bombo después de cada extracción: todas pueden volver a salir.",
          },
        ],
      },
    },
    {
      title: "Reto: 20 lanzamientos",
      done: result?.ok === true,
      tutor: {
        say: ["Pulsa las monedas para darles la vuelta hasta que la frecuencia relativa de cruz sea 0,65."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "h(X) = f(X) / 20. ¿Qué número entre 20 da 0,65?",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-70"
      title="Frecuencia absoluta y relativa"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · contar y dividir">Frecuencias</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Una moneda, 20 lanzamientos. La <strong>frecuencia absoluta</strong> de cara es cuántas veces salió: f(C) = 12.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      La <strong>frecuencia relativa</strong> divide entre el número de lanzamientos:
                    </p>
                    <Formula tex="h(C) = \dfrac{12}{20} = 0{,}6 \qquad h(X) = \dfrac{8}{20} = 0{,}4" />
                    <Note tone="green">0,6 + 0,4 = 1.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Veinte lanzamientos de una moneda">
                    {TOSSES.map((s, i) => (
                      <Coin key={i} x={60 + (i % 5) * 70} y={50 + Math.floor(i / 5) * 66} r={24} side={s} color={beat >= 1 ? C.secant : C.curve} />
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const max = beat >= 1 ? 1000 : 60;
          const P = { ux: 360 / max, uy: 220, ox: 70, oy: 270 };
          const pp = plane(P.ux, P.uy, P.ox, P.oy);
          const pts = RUN.filter(([n]) => beat >= 1 || n <= 60);
          return (
            <>
              <PageHeading eyebrow="Explicar · repetir muchas veces">Las frecuencias se estabilizan</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Frecuencia relativa de cara tras cada lanzamiento. Al principio da grandes saltos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Con cientos de lanzamientos se queda cerca de 0,5. Ese número al que se acerca es la <strong>probabilidad</strong>.
                    </p>
                    <Note tone="green">Por eso la probabilidad, como la frecuencia relativa, está entre 0 y 1.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Frecuencia relativa de cara según el número de lanzamientos">
                    <line x1={pp.px(0)} x2={pp.px(max)} y1={pp.py(1)} y2={pp.py(1)} stroke="#bed0e3" />
                    <line x1={pp.px(0)} x2={pp.px(max)} y1={pp.py(0.5)} y2={pp.py(0.5)} stroke={C.secant} strokeWidth={1.6} strokeDasharray="6 4" />
                    <line x1={pp.px(0)} x2={pp.px(max) + 10} y1={pp.py(0)} y2={pp.py(0)} stroke={C.ink} strokeWidth={1.8} />
                    <line x1={pp.px(0)} x2={pp.px(0)} y1={pp.py(0)} y2={pp.py(1) - 10} stroke={C.ink} strokeWidth={1.8} />
                    {[0, 0.5, 1].map((v) => (
                      <text key={v} x={pp.px(0) - 8} y={pp.py(v) + 4} textAnchor="end" fontSize={12} fill={C.muted}>
                        {dec(v, v % 1 ? 1 : 0)}
                      </text>
                    ))}
                    {(beat >= 1 ? [250, 500, 750, 1000] : [20, 40, 60]).map((v) => (
                      <text key={v} x={pp.px(v)} y={pp.py(0) + 18} textAnchor="middle" fontSize={12} fill={C.muted}>
                        {v}
                      </text>
                    ))}
                    <text x={pp.px(max)} y={pp.py(0) + 36} textAnchor="end" fontSize={13} fill={C.ink}>
                      lanzamientos
                    </text>
                    <polyline points={pts.map(([n, h]) => `${pp.px(n)},${pp.py(h)}`).join(" ")} fill="none" stroke={C.curve} strokeWidth={2.2} />
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const A = [3, 6, 9];
          return (
            <>
              <PageHeading eyebrow="Explicar · sumar frecuencias">Un suceso compuesto</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un bombo con bolas del 0 al 9. Se saca una bola, se apunta y se devuelve; así 100 veces.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para A = «múltiplo de 3» = {"{3, 6, 9}"}, se suman las frecuencias de sus bolas:</p>
                    <Formula tex="h(A) = \dfrac{8 + 10 + 11}{100} = \dfrac{29}{100} = 0{,}29" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Frecuencias de las bolas del bombo">
                    {BOMBO.map((f, b) => {
                      const on = beat >= 1 && A.includes(b);
                      return (
                        <g key={b}>
                          <rect x={34 + b * 43} y={250 - f * 15} width={30} height={f * 15} fill={on ? `${C.secant}77` : `${C.curve}33`} stroke={on ? C.secant : C.curve} strokeWidth={1.8} />
                          <text x={49 + b * 43} y={242 - f * 15} textAnchor="middle" fontSize={12} fill={C.muted}>
                            {f}
                          </text>
                          <Ball x={49 + b * 43} y={276} r={13} color={on ? C.secant : C.curve} label={String(b)} />
                        </g>
                      );
                    })}
                    <line x1={24} x2={466} y1={250} y2={250} stroke={C.ink} strokeWidth={1.6} />
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const solved = result?.ok === true;
        const flip = (k: number) => setState((s) => ({ side: s.side.map((v, j) => (j === k ? (v === "C" ? "X" : "C") : v)), checked: false }));
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">20 lanzamientos</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una moneda se lanzó 20 veces y la frecuencia relativa de cruz fue 0,65. Pulsa las monedas para que la serie dé ese resultado.</p>
                <p className="nb-caption">Pulsar una moneda le da la vuelta.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: veinte monedas">
                  <g data-notebook-interactive>
                    {state.side.map((s, k) => (
                      <g
                        key={k}
                        role="button"
                        aria-label={`Lanzamiento ${k + 1}: ${s === "C" ? "cara" : "cruz"}`}
                        tabIndex={0}
                        style={{ cursor: "pointer" }}
                        onClick={() => flip(k)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            flip(k);
                          }
                        }}
                      >
                        <Coin x={60 + (k % 5) * 90} y={48 + Math.floor(k / 5) * 72} r={27} side={s} color={solved ? C.tangent : C.curve} />
                      </g>
                    ))}
                  </g>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

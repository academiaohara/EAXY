"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { checkLog } from "./complejos";
import { es, sup } from "./reales";

/** Redondeo a centésimas: servidor y navegador dibujan exactamente el mismo trazo. */
const r2 = (v: number) => Math.round(v * 100) / 100;

export { checkLog };

type State = { x: number; checked: boolean };
const INITIAL: State = { x: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: Math.round(num(s.x, 1, -4, 3)), checked: s.checked === true };
};

const X0 = 240,
  UX = 45,
  Y0 = 290,
  UY = 32;
const px = (x: number) => X0 + x * UX;
const py = (y: number) => Y0 - y * UY;

/** Gráfica de y = baseˣ entre x = −4 y x = 3, con el punto en `x` y sus proyecciones. */
function ExpGraph({ base = 2, x, color = C.point, yLabel }: { base?: number; x?: number; color?: string; yLabel?: string }) {
  const pts = Array.from({ length: 141 }, (_, k) => -4 + k * 0.05)
    .filter((t) => base ** t <= 8.6)
    .map((t) => `${r2(px(t))},${r2(py(base ** t))}`)
    .join(" ");
  return (
    <g pointerEvents="none">
      <line x1={px(-4) - 10} x2={px(4) + 10} y1={Y0} y2={Y0} stroke={C.ink} strokeWidth={1.4} />
      <line x1={X0} x2={X0} y1={Y0 + 8} y2={py(8.6)} stroke={C.ink} strokeWidth={1.4} />
      {[-4, -3, -2, -1, 1, 2, 3].map((t) => (
        <g key={t}>
          <line x1={px(t)} x2={px(t)} y1={Y0 - 4} y2={Y0 + 4} stroke={C.ink} />
          <text x={px(t)} y={Y0 + 18} textAnchor="middle" fontSize={11} fill={C.muted}>
            {es(t)}
          </text>
        </g>
      ))}
      {[1, 2, 4, 8].map((v) => (
        <g key={v}>
          <line x1={X0 - 4} x2={X0 + 4} y1={py(v)} y2={py(v)} stroke={C.ink} />
          <text x={X0 - 8} y={py(v) + 4} textAnchor="end" fontSize={11} fill={C.muted}>
            {v}
          </text>
        </g>
      ))}
      <polyline points={pts} fill="none" stroke={C.curve} strokeWidth={2.4} />
      <text x={px(2.6)} y={py(7.6)} fontSize={13} fontWeight={700} fill={C.curve}>
        {`y = ${base}ˣ`}
      </text>
      {x !== undefined && (
        <>
          <line x1={px(x)} x2={px(x)} y1={Y0} y2={py(base ** x)} stroke={color} strokeDasharray="4 3" />
          <line x1={X0} x2={px(x)} y1={py(base ** x)} y2={py(base ** x)} stroke={color} strokeDasharray="4 3" />
          <circle cx={px(x)} cy={py(base ** x)} r={5} fill={color} />
          <text x={px(x) + 10} y={py(base ** x) - 10} fontSize={13} fontWeight={700} fill={color}>
            {yLabel ?? `${base}${sup(x)} = ${es(base ** x, 4)}`}
          </text>
        </>
      )}
    </g>
  );
}

export default function R14Logaritmos() {
  const [state, setState] = useNotebookState("n1b-14", INITIAL, validate);
  const result = state.checked ? checkLog(state.x) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "El logaritmo es un exponente",
      beats: 3,
      tutor: {
        say: ["log₂ 8 pregunta: ¿a qué exponente hay que elevar 2 para obtener 8? La respuesta es 3."],
        doubts: [{ id: "base", label: "¿Qué bases valen?", message: "Números positivos distintos de 1. Y solo hay logaritmos de números positivos." }],
      },
    },
    {
      title: "Los dos logaritmos de la calculadora",
      beats: 3,
      tutor: {
        say: ["log es el logaritmo en base 10 (decimal) y ln, en base e ≈ 2,718 (neperiano)."],
        doubts: [{ id: "e", label: "¿Por qué el número e?", message: "Aparece al estudiar crecimientos continuos, como el interés compuesto; lo verás en funciones." }],
      },
    },
    {
      title: "Consecuencias inmediatas",
      beats: 3,
      tutor: {
        say: ["Como a⁰ = 1 y a¹ = a, siempre log_a 1 = 0 y log_a a = 1."],
        doubts: [{ id: "negativo", label: "¿Un logaritmo puede ser negativo?", message: "Sí: el de un número entre 0 y 1, porque el exponente es negativo." }],
      },
    },
    {
      title: "Reto: log₂ 0,25",
      done: solved,
      tutor: {
        say: ["Mueve el punto por la curva y = 2ˣ hasta que su altura sea 0,25. Su abscisa es log₂ 0,25."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "0,25 = 1/4 = 1/2²." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-14" title="Logaritmos: definición" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · un exponente">El logaritmo es un exponente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\log_a b = c \;\Leftrightarrow\; a^c = b" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\log_2 8 = 3 \quad \text{porque} \quad 2^3 = 8" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\log_3 81 = 4 \quad \text{porque} \quad 3^4 = 81" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La curva y = 2 elevado a x con el punto de altura 8">
                    <ExpGraph x={beat >= 1 ? 3 : undefined} yLabel="2³ = 8: log₂ 8 = 3" />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · log y ln">Los dos logaritmos de la calculadora</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\log 1000 = 3 \quad \text{porque} \quad 10^3 = 1000" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\log 0{,}01 = -2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\ln e^5 = 5 \qquad \ln 10 \approx 2{,}30" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Potencias de 10 y sus logaritmos">
                    {[0.01, 0.1, 1, 10, 100, 1000].map((v, i) => (
                      <g key={v}>
                        <text x={60 + i * 72} y={120} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.curve}>
                          {es(v, 2)}
                        </text>
                        <text x={60 + i * 72} y={140} textAnchor="middle" fontSize={20} fill={C.muted}>
                          ↓
                        </text>
                        <text x={60 + i * 72} y={170} textAnchor="middle" fontSize={18} fontWeight={700} fill={beat >= (i < 2 ? 1 : 0) ? C.point : "#ddd"}>
                          {es(Math.log10(v))}
                        </text>
                      </g>
                    ))}
                    <text x={240} y={220} textAnchor="middle" fontSize={13} fill={C.muted}>
                      log: el exponente de 10
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · casos fijos">Consecuencias inmediatas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\log_a 1 = 0 \qquad \log_a a = 1" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\log_a a^n = n \qquad a^{\log_a b} = b" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Toda curva y = aˣ pasa por (0, 1): por eso log_a 1 = 0.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La curva pasa por el punto (0, 1)">
                    <ExpGraph x={beat >= 2 ? 0 : beat >= 0 ? 1 : undefined} yLabel={beat >= 2 ? "2⁰ = 1" : "2¹ = 2"} />
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">log₂ 0,25</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Mueve el punto por la curva y = 2ˣ hasta que su altura sea <strong>0,25</strong>. Su abscisa será log₂ 0,25.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: logaritmo en base 2 de 0,25" data-notebook-interactive="true">
                  <ExpGraph x={state.x} color={ink} />
                  <DraggablePoint
                    x={px(state.x)}
                    y={py(2 ** state.x)}
                    label="Punto de la curva"
                    color={ink}
                    step={UX}
                    onMove={(mx) => setState(() => ({ x: Math.max(-4, Math.min(3, Math.round((mx - X0) / UX))), checked: false }))}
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

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { IntervalLine } from "./IntervalLine";
import { checkSistema } from "./ecuaciones";
import type { Interval } from "./intervalos";

export { checkSistema };

type State = { iv: Interval; checked: boolean };
const INITIAL: State = { iv: { a: 0, b: 1, ca: true, cb: true }, checked: false };
const end = (v: unknown, fb: number | null) => (v === null ? null : typeof v === "number" && Number.isFinite(v) ? Math.max(-6, Math.min(6, Math.round(v * 2) / 2)) : fb);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const iv = (s.iv ?? {}) as Partial<Interval>;
  return { iv: { a: end(iv.a, 0), b: end(iv.b, 1), ca: iv.ca !== false, cb: iv.cb !== false }, checked: s.checked === true };
};

function Row({ y, label, iv, color }: { y: number; label: string; iv: Interval; color: string }) {
  return (
    <g>
      <text x={8} y={y - 30} fontSize={13} fontWeight={700} fill={color}>
        {label}
      </text>
      <IntervalLine iv={iv} y={y} color={color} showNotation={false} />
    </g>
  );
}

export default function B13SistemasInecuaciones() {
  const [state, setState] = useNotebookState("n4b-13", INITIAL, validate);
  const result = state.checked ? checkSistema(state.iv) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Soluciones comunes",
      beats: 3,
      tutor: {
        say: ["Se resuelve cada inecuación por separado y la solución del sistema es la parte común."],
        doubts: [{ id: "signo", label: "¿Cuándo cambia el sentido?", message: "Al multiplicar o dividir por un número negativo: −x < −3 pasa a x > 3." }],
      },
    },
    {
      title: "Sin solución o un solo punto",
      beats: 3,
      tutor: {
        say: ["Si las semirrectas no se solapan, no hay solución. Si solo comparten un extremo cerrado, la solución es ese punto."],
        doubts: [{ id: "abierto", label: "¿Y si el extremo es abierto?", message: "x > 2 y x ≤ 2 no comparten nada: el 2 no está en la primera." }],
      },
    },
    {
      title: "Un problema con dos condiciones",
      beats: 3,
      tutor: {
        say: ["Cada dato del enunciado es una inecuación; la respuesta tiene que cumplirlas todas."],
        doubts: [{ id: "redondeo", label: "¿Por qué 3,74 y no 3,75?", message: "Porque 8 · 3,75 = 30, y hoy gastaron menos de 30 €. Con céntimos exactos, el mayor precio es 3,74 €." }],
      },
    },
    {
      title: "Reto: resuelve el sistema",
      done: solved,
      tutor: {
        say: ["Resuelve cada inecuación y construye en la recta la parte común."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "3x + 2 ≤ 17 ⇒ x ≤ 5. 5 − x < 2 ⇒ x > 3 (cambia el sentido al pasar el signo menos)." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-13" title="Sistemas de inecuaciones" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · sistemas">Soluciones comunes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">2x − 1 ≥ 3 y x + 4 &lt; 9</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="2x \ge 4 \Rightarrow x \ge 2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="x < 5" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="2 \le x < 5 \quad \Leftrightarrow \quad [2, 5)" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Parte común de x ≥ 2 y x < 5">
                    <Row y={60} label="x ≥ 2" iv={{ a: 2, b: null, ca: true, cb: false }} color={C.curve} />
                    {beat >= 1 && <Row y={140} label="x < 5" iv={{ a: null, b: 5, ca: false, cb: false }} color={C.secant} />}
                    {beat >= 2 && <Row y={230} label="solución" iv={{ a: 2, b: 5, ca: true, cb: false }} color={C.tangent} />}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · casos especiales">Sin solución o un solo punto</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">No siempre sale un intervalo.</p>
                  <Reveal at={0} beat={beat}>
                    <p>x &lt; −2 y x &gt; 1: las semirrectas no se tocan. Sin solución.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>x ≥ 2 y x ≤ 2: solo las cumple el 2.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">Fíjate en los corchetes: con x &gt; 2 y x ≤ 2 ya no hay solución.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Semirrectas que no se solapan y que comparten un punto">
                    {beat === 0 ? (
                      <>
                        <Row y={90} label="x < −2" iv={{ a: null, b: -2, ca: false, cb: false }} color={C.curve} />
                        <Row y={190} label="x > 1" iv={{ a: 1, b: null, ca: false, cb: false }} color={C.secant} />
                      </>
                    ) : (
                      <>
                        <Row y={90} label="x ≥ 2" iv={{ a: 2, b: null, ca: beat < 2, cb: false }} color={C.curve} />
                        <Row y={190} label="x ≤ 2" iv={{ a: null, b: 2, ca: false, cb: true }} color={C.secant} />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · un problema">Un problema con dos condiciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Ayer 6 personas gastaron más de 20 € en chocolate con churros; hoy, 8 personas gastaron menos de 30 €. ¿Precio por persona, x?</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="6x > 20 \Rightarrow x > 3{,}33\ldots \qquad 8x < 30 \Rightarrow x < 3{,}75" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El precio está entre 3,34 € y 3,74 € (céntimos exactos).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">El mayor precio posible es 3,74 €.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Precio entre 20/6 y 30/8">
                    <line x1={40} x2={440} y1={170} y2={170} stroke={C.ink} strokeWidth={1.6} />
                    {[3, 3.25, 3.5, 3.75, 4].map((v) => (
                      <g key={v}>
                        <line x1={40 + (v - 3) * 400} x2={40 + (v - 3) * 400} y1={164} y2={176} stroke={C.ink} />
                        <text x={40 + (v - 3) * 400} y={196} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {v.toLocaleString("es-ES")}
                        </text>
                      </g>
                    ))}
                    {beat >= 0 && (
                      <>
                        <line x1={40 + (20 / 6 - 3) * 400} x2={40 + 0.75 * 400} y1={170} y2={170} stroke={C.tangent} strokeWidth={7} strokeOpacity={0.5} />
                        <circle cx={40 + (20 / 6 - 3) * 400} cy={170} r={7} fill="#fffef7" stroke={C.tangent} strokeWidth={2.6} />
                        <circle cx={40 + 0.75 * 400} cy={170} r={7} fill="#fffef7" stroke={C.tangent} strokeWidth={2.6} />
                      </>
                    )}
                    {beat >= 2 && (
                      <text x={40 + 0.74 * 400} y={140} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.point}>
                        3,74 €
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Resuelve el sistema</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Construye en la recta la solución del sistema:</p>
                <Formula tex="\begin{cases} 3x + 2 \le 17 \\ 5 - x < 2 \end{cases}" />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: solución del sistema de inecuaciones" data-notebook-interactive="true">
                  <IntervalLine iv={state.iv} color={solved ? C.tangent : C.point} onChange={(iv) => setState(() => ({ iv, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

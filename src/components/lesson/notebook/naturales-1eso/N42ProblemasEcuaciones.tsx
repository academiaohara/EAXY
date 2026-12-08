"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";

/** Reto: tres números consecutivos que suman 84. */
type State = { x: number; checked: boolean };
const INITIAL: State = { x: 15, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: Math.round(num(s.x, 15, 0, 30)), checked: s.checked === true };
};

export function checkConsecutive(x: number) {
  const sum = 3 * x + 3;
  if (sum === 84) return { ok: true, message: "Conseguido: x + (x + 1) + (x + 2) = 84 → 3x + 3 = 84 → x = 27. Los números son 27, 28 y 29." };
  return { ok: false, message: `${x} + ${x + 1} + ${x + 2} = ${sum}. ${sum < 84 ? "Falta" : "Te pasas"}.` };
}

export default function N42ProblemasEcuaciones() {
  const [state, setState] = useNotebookState("n1e-42", INITIAL, validate);
  const result = state.checked ? checkConsecutive(state.x) : null;

  const pages: NotebookPage[] = [
    {
      title: "Cuatro pasos",
      beats: 3,
      tutor: {
        say: ["Nombrar la incógnita, plantear la ecuación, resolverla y comprobar que la respuesta tiene sentido."],
        doubts: [
          {
            id: "x",
            label: "¿Qué cantidad llamo x?",
            message: "La que hace que las demás se escriban fácil: aquella de la que dependen.",
          },
        ],
      },
    },
    {
      title: "Un número y su triple",
      beats: 3,
      tutor: {
        say: ["«Si a un número le sumas 7, obtienes el triple que si le restas 5»."],
        doubts: [
          {
            id: "parentesis",
            label: "¿Por qué el paréntesis?",
            message: "El triple afecta a todo x − 5: 3(x − 5), no 3x − 5.",
          },
        ],
      },
    },
    {
      title: "La parcela",
      beats: 3,
      tutor: {
        say: ["Una parcela es 15 m más larga que ancha y su valla mide 150 m."],
        doubts: [
          {
            id: "sentido",
            label: "¿Y si sale negativo?",
            message: "Una medida negativa no tiene sentido: habría que revisar el planteamiento.",
          },
        ],
      },
    },
    {
      title: "Reto: tres consecutivos",
      done: result?.ok === true,
      tutor: {
        say: ["Tres números consecutivos suman 84. Mueve x, el primero, hasta que las tres barras lleguen a 84."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "x + (x + 1) + (x + 2) = 3x + 3. Quita los 3 de más y reparte en tres.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-42"
      title="Problemas con ecuaciones"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · el método">Cuatro pasos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>1. Nombrar:</strong> ¿qué no sé? Eso es x.
                    </p>
                    <p>
                      <strong>2. Plantear:</strong> traducir el enunciado a una igualdad.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>3. Resolver</strong> la ecuación.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>4. Comprobar</strong> en el enunciado y ver si tiene sentido.
                    </p>
                    <Note tone="green">Edades, medidas o personas no pueden salir negativas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Los cuatro pasos">
                    {["Nombrar", "Plantear", "Resolver", "Comprobar"].map((t, i) => {
                      const on = i < 2 ? beat >= 0 : beat >= i - 1;
                      return (
                        <g key={t} opacity={on ? 1 : 0.15}>
                          <rect x={30 + i * 110} y={120} width={96} height={60} rx={10} fill="#7e3fa014" stroke={C.point} />
                          <text x={78 + i * 110} y={156} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.point}>
                            {t}
                          </text>
                          {i < 3 && <path d={`M${126 + i * 110},150 h12`} stroke={C.point} strokeWidth={2} />}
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
              <PageHeading eyebrow="Ejemplo · un número">Un número y su triple</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Si a un número le sumas 7, obtienes el triple que si le restas 5.</p>
                  {[
                    [String.raw`x + 7 = 3(x - 5)`, "Nombrar y plantear: x es el número."],
                    [String.raw`x + 7 = 3x - 15 \;\Rightarrow\; 22 = 2x`, "Resolver: se quita x y se suman 15."],
                    [String.raw`x = 11`, "Comprobar: 11 + 7 = 18 y 3 · (11 − 5) = 18."],
                  ].map(([tex, why], i) => (
                    <Reveal key={i} at={i} beat={beat}>
                      <div className="nb-step" data-current={i === beat || undefined}>
                        <Formula tex={tex!} />
                        <p className="nb-caption">{why}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de x + 7 y del triple de x − 5">
                    <rect x={30} y={80} width={11 * 14} height={40} fill={`${C.curve}44`} stroke={C.curve} />
                    <rect x={30 + 11 * 14} y={80} width={7 * 14} height={40} fill={`${C.secant}55`} stroke={C.secant} />
                    <text x={30 + 77} y={106} textAnchor="middle" fontSize={15} fill={C.ink}>
                      x
                    </text>
                    <text x={30 + 154 + 49} y={106} textAnchor="middle" fontSize={15} fill={C.ink}>
                      7
                    </text>
                    {[0, 1, 2].map((k) => (
                      <rect key={k} x={30 + k * 6 * 14} y={170} width={6 * 14} height={40} fill={`${C.point}33`} stroke={C.point} />
                    ))}
                    <text x={30 + 126} y={232} textAnchor="middle" fontSize={14} fill={C.point}>
                      3 · (x − 5)
                    </text>
                    {beat >= 2 && (
                      <text x={30 + 252 + 20} y={150} fontSize={18} fontWeight={600} fill={C.tangent}>
                        18 = 18
                      </text>
                    )}
                  </svg>
                  <p className="nb-caption">{beat >= 2 ? "Con x = 11, las dos barras miden lo mismo." : "Dos formas de llegar al mismo valor."}</p>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Ejemplo · una figura">La parcela</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Una parcela rectangular es 15 m más larga que ancha. Su valla mide 150 m.</p>
                  {[
                    [String.raw`x + (x + 15) + x + (x + 15) = 150`, "Ancho x, largo x + 15."],
                    [String.raw`4x + 30 = 150 \;\Rightarrow\; 4x = 120`, "Se reduce y se transpone."],
                    [String.raw`x = 30`, "30 m de ancho y 45 m de largo."],
                  ].map(([tex, why], i) => (
                    <Reveal key={i} at={i} beat={beat}>
                      <div className="nb-step" data-current={i === beat || undefined}>
                        <Formula tex={tex!} />
                        <p className="nb-caption">{why}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Parcela de x por x + 15">
                    <rect x={80} y={80} width={45 * 6.5} height={30 * 6.5} fill={`${C.tangent}22`} stroke={C.ink} strokeWidth={3} />
                    <text x={80 + 146} y={70} textAnchor="middle" fontSize={17} fill={C.ink}>
                      {beat >= 2 ? "45 m" : "x + 15"}
                    </text>
                    <text x={70} y={80 + 100} textAnchor="end" fontSize={17} fill={C.ink}>
                      {beat >= 2 ? "30 m" : "x"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        const x = state.x;
        const k = 4.4,
          x0 = 30;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Tres consecutivos</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Tres números consecutivos suman 84. Arrastra X, el primero, hasta que las tres barras lleguen justo a 84.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: tres barras consecutivas">
                  {[0, 1, 2].map((i) => {
                    const start = i === 0 ? 0 : i === 1 ? x : 2 * x + 1;
                    const bw = Math.round((x + i) * k * 100) / 100;
                    const bx = Math.round((x0 + start * k) * 100) / 100;
                    return (
                      <g key={i}>
                        <rect x={bx} y={140} width={bw} height={44} fill={`${[C.curve, C.secant, C.point][i]}44`} stroke={[C.curve, C.secant, C.point][i]} />
                        {bw >= 34 && (
                          <text x={Math.round((bx + bw / 2) * 100) / 100} y={168} textAnchor="middle" fontSize={13} fill={C.ink}>
                            {i === 0 ? "x" : `x + ${i}`}
                          </text>
                        )}
                      </g>
                    );
                  })}
                  <line x1={x0 + 84 * k} x2={x0 + 84 * k} y1={110} y2={210} stroke={C.tangent} strokeWidth={3} />
                  <text x={x0 + 84 * k} y={102} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                    84
                  </text>
                  <line x1={x0} x2={x0 + 30 * k} y1={70} y2={70} stroke={C.muted} />
                  {[0, 5, 10, 15, 20, 25, 30].map((v) => (
                    <g key={v}>
                      <line x1={x0 + v * k} x2={x0 + v * k} y1={64} y2={76} stroke={C.muted} />
                      <text x={x0 + v * k} y={56} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {v}
                      </text>
                    </g>
                  ))}
                  <text x={x0 + x * k} y={96} textAnchor="middle" fontSize={13} fontWeight={600} fill={solved ? C.tangent : C.point} pointerEvents="none">
                    X
                  </text>
                  <DraggablePoint
                    x={x0 + x * k}
                    y={70}
                    label="X"
                    color={solved ? C.tangent : C.point}
                    step={k}
                    onMove={(px) => {
                      const v = Math.max(0, Math.min(30, Math.round((px - x0) / k)));
                      setState((s) => ({ ...s, x: v, checked: false }));
                    }}
                  />
                  <text x={240} y={250} textAnchor="middle" fontSize={16} fill={solved ? C.tangent : C.ink}>
                    {x} + {x + 1} + {x + 2}
                  </text>
                </svg>
                <p className="nb-caption">Arriba, la regla para elegir x. Raya verde: el 84.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

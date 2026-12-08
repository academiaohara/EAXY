"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { nat } from "./shared";

type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { a: 1, b: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    a: Math.round(num(s.a, 1, 0, 9)),
    b: Math.round(num(s.b, 1, 0, 9)),
    checked: s.checked === true,
  };
};

/** Reto: 73ab tiene que ser divisible entre 4 y entre 9. */
export function checkDigits(a: number, b: number) {
  const n = 7300 + 10 * a + b;
  const last = 10 * a + b;
  const sum = 7 + 3 + a + b;
  const by4 = last % 4 === 0;
  const by9 = sum % 9 === 0;
  if (by4 && by9)
    return {
      ok: true,
      message: `Conseguido: ${nat(n)}. Sus dos últimas cifras, ${String(last).padStart(2, "0")}, son múltiplo de 4, y sus cifras suman ${sum}, múltiplo de 9.`,
    };
  if (!by4 && !by9)
    return {
      ok: false,
      message: `${nat(n)} falla los dos criterios: ${String(last).padStart(2, "0")} no es múltiplo de 4 y las cifras suman ${sum}.`,
    };
  if (!by4)
    return { ok: false, message: `Entre 9, sí (las cifras suman ${sum}). Pero ${String(last).padStart(2, "0")} no es múltiplo de 4.` };
  return { ok: false, message: `Entre 4, sí. Pero las cifras suman ${sum}, que no es múltiplo de 9.` };
}

/** Cifras de un número en casillas; `lit` marca las que se miran. */
function Digits({ digits, lit, y = 80, color = C.secant }: { digits: number[]; lit: number[]; y?: number; color?: string }) {
  const w = 62;
  const x0 = 240 - (digits.length * w) / 2;
  return (
    <g>
      {digits.map((d, i) => (
        <g key={i}>
          <rect x={x0 + i * w} y={y} width={w - 6} height={70} rx={6} fill={lit.includes(i) ? "#f5d85a66" : "#264e8210"} stroke={lit.includes(i) ? "#e7c749" : "#264e8233"} />
          <text x={x0 + i * w + (w - 6) / 2} y={y + 49} textAnchor="middle" fontSize={36} fill={lit.includes(i) ? color : C.ink}>
            {d}
          </text>
        </g>
      ))}
    </g>
  );
}

export default function N08Criterios() {
  const [state, setState] = useNotebookState("n1e-08", INITIAL, validate);
  const result = state.checked ? checkDigits(state.a, state.b) : null;

  const pages: NotebookPage[] = [
    {
      title: "Entre 2, 5 y 10: la última cifra",
      beats: 3,
      tutor: {
        say: ["Un criterio decide si un número es divisible sin dividir, mirando solo algunas cifras."],
        doubts: [
          {
            id: "porque",
            label: "¿Por qué basta la última cifra?",
            message: "Las decenas, centenas… son múltiplos de 10, y 10 ya es divisible entre 2 y entre 5.",
            detail: ["1 236 = 1 230 + 6: solo hay que mirar el 6."],
          },
        ],
      },
    },
    {
      title: "Entre 3 y 9: la suma de las cifras",
      beats: 3,
      tutor: {
        say: ["Para el 3 y el 9 se suman las cifras. Si la suma es múltiplo, el número también."],
        doubts: [
          {
            id: "grande",
            label: "¿Y si la suma es grande?",
            message: "Vuelve a sumar sus cifras: 9 873 → 27 → 9.",
          },
        ],
      },
    },
    {
      title: "Entre 4, 6, 11 y 12",
      beats: 3,
      tutor: {
        say: ["El 4 mira las dos últimas cifras. El 6 y el 12 combinan dos criterios. El 11 alterna sumas y restas."],
        doubts: [
          {
            id: "seis",
            label: "¿Por qué el 6 es «el 2 y el 3»?",
            message: "Porque 6 = 2 · 3, y 2 y 3 no tienen factores comunes.",
            detail: ["Por eso el 12 es «el 3 y el 4», y no «el 2 y el 6»."],
          },
        ],
      },
    },
    {
      title: "Reto: completa el número",
      done: result?.ok === true,
      tutor: {
        say: ["Gira las dos últimas cifras para que 7 3□□ sea divisible entre 4 y entre 9."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "7 + 3 = 10. Las dos cifras que faltan tienen que sumar 8 o 17.",
            detail: ["Y el número que forman tiene que ser múltiplo de 4."],
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-08"
      title="Criterios de divisibilidad"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · mirar sin dividir">Entre 2, 5 y 10: la última cifra</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">1 236 = 1 230 + 6. La parte 1 230 es múltiplo de 10, así que de 2 y de 5.</p>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Entre 2:</strong> acaba en cifra par (0, 2, 4, 6, 8). 1 236 sí.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Entre 5:</strong> acaba en 0 o en 5. 1 236 no.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>Entre 10:</strong> acaba en 0. 1 236 no.
                    </p>
                    <Note tone="green">Para 2, 5 y 10 basta con mirar la última cifra.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El número 1 236 con la última cifra marcada">
                    <Digits digits={[1, 2, 3, 6]} lit={[3]} />
                    {[
                      { d: ": 2", ok: true },
                      { d: ": 5", ok: false },
                      { d: ": 10", ok: false },
                    ].map((r, i) => (
                      <g key={r.d} opacity={beat >= i ? 1 : 0.12}>
                        <text x={170} y={210 + i * 34} fontSize={20} fill={C.ink}>
                          {r.d}
                        </text>
                        <text x={290} y={210 + i * 34} fontSize={22} fontWeight={600} fill={r.ok ? C.tangent : C.derivative}>
                          {r.ok ? "sí" : "no"}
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
              <PageHeading eyebrow="Explicar · sumar cifras">Entre 3 y 9: la suma de las cifras</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">¿Es 4 152 divisible entre 3? ¿Y entre 9?</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="4 + 1 + 5 + 2 = 12" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>12 es múltiplo de 3: 4 152 es divisible entre 3.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>12 no es múltiplo de 9: 4 152 no es divisible entre 9.</p>
                    <Note tone="green">Entre 3 o entre 9: si la suma de las cifras lo es.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Suma de las cifras de 4 152">
                    <Digits digits={[4, 1, 5, 2]} lit={[0, 1, 2, 3]} y={50} />
                    {beat >= 0 && (
                      <>
                        <path d="M155,130 Q240,180 325,130" fill="none" stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" />
                        <text x={240} y={200} textAnchor="middle" fontSize={26} fontWeight={600} fill={C.secant}>
                          12
                        </text>
                      </>
                    )}
                    {beat >= 1 && (
                      <text x={150} y={260} textAnchor="middle" fontSize={20} fill={C.tangent}>
                        : 3 sí
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={330} y={260} textAnchor="middle" fontSize={20} fill={C.derivative}>
                        : 9 no
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · más criterios">Entre 4, 6, 11 y 12</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Entre 4:</strong> las dos últimas cifras forman un múltiplo de 4. En 4 928, 28 = 4 · 7: sí.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Entre 6:</strong> entre 2 y entre 3. <strong>Entre 12:</strong> entre 3 y entre 4.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>Entre 11:</strong> desde la derecha, las cifras de lugar impar menos las de lugar par dan 0
                      o un múltiplo de 11.
                    </p>
                    <Formula tex="(8 + 9) - (2 + 4) = 11" />
                    <Note tone="green">4 928 es divisible entre 11.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El número 4 928 con las cifras que mira cada criterio">
                    <Digits digits={[4, 9, 2, 8]} lit={beat === 2 ? [1, 3] : [2, 3]} y={60} color={beat === 2 ? C.curve : C.secant} />
                    {beat === 2 && (
                      <>
                        <text x={240} y={170} textAnchor="middle" fontSize={15} fill={C.curve}>
                          amarillo: lugares impares (8 y 9) · gris: pares (2 y 4)
                        </text>
                        <text x={240} y={230} textAnchor="middle" fontSize={24} fontWeight={600} fill={C.tangent}>
                          17 − 6 = 11
                        </text>
                      </>
                    )}
                    {beat < 2 && (
                      <text x={240} y={200} textAnchor="middle" fontSize={22} fill={C.secant}>
                        28 = 4 · 7
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const { a, b } = state;
        const solved = result?.ok === true;
        const dial = (x: number, value: number, name: string, key: "a" | "b") => (
          <g>
            {Array.from({ length: 10 }, (_, k) => (
              <text key={k} x={x} y={36 + k * 26} textAnchor="middle" fontSize={value === k ? 22 : 15} fontWeight={value === k ? 700 : 400} fill={value === k ? C.point : C.muted}>
                {k}
              </text>
            ))}
            <DraggablePoint
              x={x + 30}
              y={30 + value * 26}
              label={name}
              color={C.point}
              step={26}
              onMove={(_, py) => {
                const v = Math.max(0, Math.min(9, Math.round((py - 30) / 26)));
                setState((s) => ({ ...s, [key]: v, checked: false }));
              }}
            />
          </g>
        );
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Completa el número</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra las dos ruedas para elegir las dos últimas cifras de 7 3□□. El número tiene que ser divisible entre
                  4 y entre 9.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ruedas de las dos últimas cifras">
                  <rect x={250} y={12} width={156} height={270} rx={10} fill="#7e3fa008" stroke="#7e3fa033" />
                  {dial(280, a, "Decenas", "a")}
                  {dial(350, b, "Unidades", "b")}
                  <text x={36} y={170} fontSize={44} fill={solved ? C.tangent : C.ink}>
                    7 3<tspan fill={solved ? C.tangent : C.point}>{a}{b}</tspan>
                  </text>
                  <text x={328} y={305} textAnchor="middle" fontSize={13} fill={C.muted}>
                    decenas · unidades
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

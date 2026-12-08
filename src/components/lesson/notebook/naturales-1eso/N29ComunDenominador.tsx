"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { FractionBar, lcm } from "./shared";

type State = { d: number; checked: boolean };
const INITIAL: State = { d: 5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { d: Math.round(num(s.d, 5, 1, 24)), checked: s.checked === true };
};

/** Reto: partir dos barras (1/4 y 1/6) en el mismo número de trozos, el menor posible. */
export function checkCommon(d: number) {
  const ok4 = d % 4 === 0,
    ok6 = d % 6 === 0;
  if (d === lcm(4, 6)) return { ok: true, message: "Conseguido: 1/4 = 3/12 y 1/6 = 2/12. m.c.m.(4, 6) = 12." };
  if (ok4 && ok6) return { ok: false, message: `${d} también sirve, pero los trozos son más pequeños de lo necesario. Busca el menor.` };
  if (!ok4 && !ok6) return { ok: false, message: `Con ${d} trozos, ni 1/4 ni 1/6 acaban en un corte.` };
  return { ok: false, message: `Con ${d} trozos, ${ok4 ? "1/6" : "1/4"} no acaba en un corte: ${d} no es múltiplo de ${ok4 ? 6 : 4}.` };
}

/** Barra con una porción continua (valor `v`) y una rejilla de `d` partes; el borde de la porción en rojo si no cae en un corte. */
function GridBar({ x, y, w, h, v, d, color }: { x: number; y: number; w: number; h: number; v: number; d: number; color: string }) {
  const fits = Math.abs(v * d - Math.round(v * d)) < 1e-9;
  return (
    <g>
      <rect x={x} y={y} width={w * v} height={h} fill={`${color}66`} />
      {Array.from({ length: d - 1 }, (_, k) => (
        <line key={k} x1={x + ((k + 1) * w) / d} x2={x + ((k + 1) * w) / d} y1={y} y2={y + h} stroke={color} strokeWidth={1} />
      ))}
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={color} strokeWidth={2} />
      <line x1={x + w * v} x2={x + w * v} y1={y - 6} y2={y + h + 6} stroke={fits ? C.tangent : C.derivative} strokeWidth={3} />
    </g>
  );
}

export default function N29ComunDenominador() {
  const [state, setState] = useNotebookState("n1e-29", INITIAL, validate);
  const result = state.checked ? checkCommon(state.d) : null;

  const pages: NotebookPage[] = [
    {
      title: "Trozos del mismo tamaño",
      beats: 3,
      tutor: {
        say: ["Con el mismo denominador, los trozos son iguales y basta con contarlos."],
        doubts: [
          {
            id: "solo",
            label: "¿Puedo multiplicar solo el denominador?",
            message: "No: 2/3 y 2/9 no valen lo mismo. Hay que multiplicar los dos términos.",
          },
        ],
      },
    },
    {
      title: "Con el m.c.m.",
      beats: 3,
      tutor: {
        say: ["El denominador común más cómodo es el m.c.m. de los denominadores."],
        doubts: [
          {
            id: "otro",
            label: "¿Vale otro múltiplo común?",
            message: "Sí, 24 también sirve. Pero el m.c.m. da números más pequeños.",
          },
        ],
      },
    },
    {
      title: "Ordenar varias fracciones",
      beats: 2,
      tutor: {
        say: ["Se reducen todas al mismo denominador y se comparan los numeradores."],
        doubts: [
          {
            id: "uno",
            label: "¿Un denominador para cada pareja?",
            message: "No: uno solo para todas, el m.c.m. de todos los denominadores.",
          },
        ],
      },
    },
    {
      title: "Reto: iguala los trozos",
      done: result?.ok === true,
      tutor: {
        say: ["Parte las dos barras en el mismo número de trozos. Cada porción tiene que acabar justo en un corte."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "El número de trozos tiene que ser múltiplo de 4 y de 6. ¿Cuál es el menor?",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-29"
      title="Reducción a común denominador"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · contar trozos iguales">Trozos del mismo tamaño</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>2/7 y 5/7: trozos iguales. Se cuentan: 2 &lt; 5.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>2/3 y 4/9: trozos de distinto tamaño. Contar no sirve.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Cada tercio se parte en 3: 2/3 = 6/9. Ahora sí: 6/9 &gt; 4/9.</p>
                    <Formula tex="\frac{2}{3} = \frac{2\cdot3}{3\cdot3} = \frac{6}{9}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparar fracciones con trozos iguales y distintos">
                    {beat === 0 ? (
                      <>
                        <FractionBar x={40} y={70} w={360} h={44} d={7} n={2} />
                        <FractionBar x={40} y={160} w={360} h={44} d={7} n={5} color={C.secant} />
                        <text x={412} y={98} fontSize={16} fill={C.curve}>2/7</text>
                        <text x={412} y={188} fontSize={16} fill={C.secant}>5/7</text>
                      </>
                    ) : (
                      <>
                        <FractionBar x={40} y={70} w={360} h={44} d={beat >= 2 ? 9 : 3} n={beat >= 2 ? 6 : 2} />
                        <FractionBar x={40} y={160} w={360} h={44} d={9} n={4} color={C.secant} />
                        <text x={412} y={98} fontSize={16} fill={C.curve}>{beat >= 2 ? "6/9" : "2/3"}</text>
                        <text x={412} y={188} fontSize={16} fill={C.secant}>4/9</text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · el método">Con el m.c.m.</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">1/4 y 1/6</p>
                  <Reveal at={0} beat={beat}>
                    <p>m.c.m.(4, 6) = 12: el menor número de trozos en que caben cuartos y sextos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se divide 12 entre cada denominador y se multiplica por el numerador:</p>
                    <Formula tex="\frac{1}{4} = \frac{3}{12} \qquad \frac{1}{6} = \frac{2}{12}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Mismo tamaño de trozo: ya se pueden comparar, sumar o restar.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un cuarto y un sexto partidos en doceavos">
                    <GridBar x={40} y={70} w={360} h={44} v={1 / 4} d={beat >= 1 ? 12 : 4} color={C.curve} />
                    <GridBar x={40} y={170} w={360} h={44} v={1 / 6} d={beat >= 1 ? 12 : 6} color={C.secant} />
                    <text x={412} y={98} fontSize={16} fill={C.curve}>{beat >= 1 ? "3/12" : "1/4"}</text>
                    <text x={412} y={198} fontSize={16} fill={C.secant}>{beat >= 1 ? "2/12" : "1/6"}</text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          const rows: [number, number, string][] = [
            [15, 24, "5/8"],
            [18, 24, "3/4"],
            [14, 24, "7/12"],
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · un solo denominador">Ordenar varias fracciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">5/8, 3/4 y 7/12</p>
                  <Reveal at={0} beat={beat}>
                    <p>m.c.m.(8, 4, 12) = 24:</p>
                    <Formula tex="\frac{15}{24},\quad \frac{18}{24},\quad \frac{14}{24}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\frac{7}{12} < \frac{5}{8} < \frac{3}{4}" />
                    <Note tone="green">Con el mismo denominador, gana el mayor numerador.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres fracciones en veinticuatroavos">
                    {rows.map(([n, d, label], i) => (
                      <g key={label}>
                        <FractionBar x={40} y={40 + i * 80} w={360} h={40} d={d} n={n} color={[C.curve, C.secant, C.point][i]} />
                        <text x={412} y={66 + i * 80} fontSize={16} fill={[C.curve, C.secant, C.point][i]}>
                          {label}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const d = state.d;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Iguala los trozos</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Las dos barras se parten en el mismo número de trozos. Busca el menor número con el que 1/4 y 1/6 acaben justo
                  en un corte.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" disabled={d <= 1} onClick={() => setState((s) => ({ ...s, d: s.d - 1, checked: false }))}>
                    Un trozo menos
                  </button>
                  <button type="button" disabled={d >= 24} onClick={() => setState((s) => ({ ...s, d: s.d + 1, checked: false }))}>
                    Un trozo más
                  </button>
                </div>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: dos barras partidas en el mismo número de trozos">
                  <GridBar x={40} y={60} w={360} h={50} v={1 / 4} d={d} color={solved ? C.tangent : C.curve} />
                  <GridBar x={40} y={170} w={360} h={50} v={1 / 6} d={d} color={solved ? C.tangent : C.secant} />
                  <text x={412} y={90} fontSize={16} fill={C.curve}>1/4</text>
                  <text x={412} y={200} fontSize={16} fill={C.secant}>1/6</text>
                  <text x={220} y={270} textAnchor="middle" fontSize={16} fill={C.ink}>
                    {d === 1 ? "1 trozo en cada barra" : `${d} trozos en cada barra`}
                  </text>
                </svg>
                <p className="nb-caption">Raya verde: la porción acaba en un corte. Raya roja: cae en medio de un trozo.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

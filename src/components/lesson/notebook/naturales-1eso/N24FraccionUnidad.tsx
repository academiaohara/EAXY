"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { FractionBar, NotebookFigure } from "./shared";

type State = { d: number; n: number; checked: boolean };
const INITIAL: State = { d: 3, n: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const d = Math.round(num(s.d, 3, 1, 10));
  return { d, n: Math.round(num(s.n, 1, 0, 2 * d)), checked: s.checked === true };
};

/** Reto: colorear 7/4 con dos barras unidad. */
export function checkSevenQuarters(d: number, n: number) {
  if (d === 4 && n === 7) return { ok: true, message: "Conseguido: 7/4 = 4/4 + 3/4. Una barra entera y tres cuartos de otra." };
  if (n * 4 === 7 * d)
    return { ok: true, message: `Conseguido: ${n}/${d} es lo mismo que 7/4. Has partido en trozos más pequeños, pero la cantidad es igual.` };
  if (d !== 4 && d !== 8) return { ok: false, message: `Has partido cada barra en ${d} partes. Para cuartos, cada barra tiene que tener 4 partes iguales.` };
  return { ok: false, message: `Hay ${n} partes coloreadas de ${d}. Para 7/4 hacen falta ${(7 * d) / 4}.` };
}

export default function N24FraccionUnidad() {
  const [state, setState] = useNotebookState("n1e-24", INITIAL, validate);
  const result = state.checked ? checkSevenQuarters(state.d, state.n) : null;

  const pages: NotebookPage[] = [
    {
      title: "Repartir exige fracciones",
      beats: 3,
      tutor: {
        say: ["Cuando lo que se reparte no llega a uno por persona, hace falta un número nuevo: la fracción."],
        doubts: [
          {
            id: "egipto",
            label: "¿Cómo lo hacían los egipcios?",
            message: "Solo usaban fracciones de numerador 1 y las sumaban: 4/7 = 1/2 + 1/14.",
          },
        ],
      },
    },
    {
      title: "Numerador y denominador",
      beats: 3,
      tutor: {
        say: ["El denominador dice en cuántas partes iguales se parte la unidad; el numerador, cuántas se toman."],
        doubts: [
          {
            id: "iguales",
            label: "¿Tienen que ser partes iguales?",
            message: "Sí. Si los trozos son distintos, contar cuántos se cogen no dice cuánto es.",
          },
        ],
      },
    },
    {
      title: "Menor, igual o mayor que 1",
      beats: 3,
      tutor: {
        say: ["Compara el numerador con el denominador: si coges más partes de las que tiene la unidad, te pasas de 1."],
        doubts: [
          {
            id: "pequenas",
            label: "¿Más partes es más grande?",
            message: "No: con el mismo numerador, más partes son trozos más pequeños. 3/8 es menos que 3/4.",
          },
        ],
      },
    },
    {
      title: "Reto: colorea 7/4",
      done: result?.ok === true,
      tutor: {
        say: ["Arrastra el primer corte para partir las barras y pulsa las partes para colorearlas. Tienes que colorear 7/4."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "7/4 es más que una unidad: llena una barra entera de cuartos y sigue en la segunda.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-24"
      title="La fracción como parte de la unidad"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · un número nuevo">Repartir exige fracciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Hay que repartir 4 panes entre 7 personas.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Cada pan se parte en 7 partes iguales.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada persona coge una parte de cada pan: 4 partes de 7.</p>
                    <Formula tex="\frac{4}{7}\ \text{de pan}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Los egipcios lo escribían como suma de fracciones de numerador 1: 4/7 = 1/2 + 1/14.</Note>
                  </Reveal>
                  <NotebookFigure src="/lesson/fracciones/panes-egipcios.png" alt="Escriba egipcio repartiendo panes sobre una mesa" />
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro panes partidos en séptimos">
                    {[0, 1, 2, 3].map((b) => (
                      <FractionBar key={b} x={60} y={30 + b * 62} w={360} h={40} d={beat >= 0 ? 7 : 1} n={beat >= 1 ? 1 : 0} color={C.secant} />
                    ))}
                    {beat >= 1 && (
                      <text x={60} y={300} fontSize={15} fill={C.secant}>
                        Coloreado: lo de una persona, 4 séptimos.
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · cuántas de cuántas">Numerador y denominador</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La barra está partida en 8 partes iguales: el <strong>denominador</strong> es 8.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Se toman 3: el <strong>numerador</strong> es 3.
                    </p>
                    <Formula tex="\frac{3}{8}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">Las partes tienen que ser iguales. En la barra de abajo, «1 de 3» no es 1/3.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres octavos y una barra mal partida">
                    <FractionBar x={60} y={60} w={360} h={44} d={8} n={beat >= 1 ? 3 : 0} />
                    {beat >= 2 && (
                      <g>
                        <rect x={60} y={190} width={220} height={44} fill={`${C.derivative}55`} stroke={C.derivative} strokeWidth={2} />
                        <rect x={280} y={190} width={80} height={44} fill="#fffef7" stroke={C.derivative} strokeWidth={2} />
                        <rect x={360} y={190} width={60} height={44} fill="#fffef7" stroke={C.derivative} strokeWidth={2} />
                        <line x1={60} y1={180} x2={420} y2={244} stroke={C.derivative} strokeWidth={2} />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          const rows = [
            { n: 3, label: "3/5 < 1", show: 0 },
            { n: 5, label: "5/5 = 1", show: 1 },
            { n: 8, label: "8/5 > 1", show: 2 },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · comparar con la unidad">Menor, igual o mayor que 1</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>3/5: menos partes de las que tiene la unidad. No llega a 1.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>5/5: todas las partes. Es la unidad entera.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>8/5: más partes de las que tiene una unidad. Hace falta otra barra.</p>
                    <Note tone="green">Numerador menor que el denominador: menos de 1. Igual: 1. Mayor: más de 1.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres quintos, cinco quintos y ocho quintos">
                    {rows.map((r, i) =>
                      beat >= r.show ? (
                        <g key={i}>
                          <FractionBar x={30} y={[20, 90, 160][i]!} w={200} h={30} d={5} n={r.n} gap={8} color={i === 2 ? C.secant : C.curve} />
                          <text x={250} y={[40, 110, 180][i]!} fontSize={17} fontWeight={600} fill={C.ink}>
                            {r.label}
                          </text>
                        </g>
                      ) : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const { d, n } = state;
        const x0 = 60,
          w = 360,
          y0 = 70;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Colorea 7/4</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Cada barra es una unidad. Arrastra C, el primer corte, para partirlas en partes iguales. Pulsa las partes para
                  colorearlas.
                </p>
                <p className="nb-caption">Al pulsar una parte se colorean todas las anteriores.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: dos barras unidad">
                  <g data-notebook-interactive>
                    <FractionBar
                      x={x0}
                      y={y0}
                      w={w}
                      h={50}
                      d={d}
                      n={n}
                      gap={40}
                      minBars={2}
                      color={solved ? C.tangent : C.curve}
                      onPart={(i) => setState((s) => ({ ...s, n: s.n === i + 1 ? i : i + 1, checked: false }))}
                    />
                  </g>
                  <text x={x0 - 10} y={y0 + 31} textAnchor="end" fontSize={14} fill={C.muted}>
                    1
                  </text>
                  <text x={x0 - 10} y={y0 + 121} textAnchor="end" fontSize={14} fill={C.muted}>
                    1
                  </text>
                  <text x={x0 + w / d} y={y0 - 38} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.point} pointerEvents="none">
                    C
                  </text>
                  <DraggablePoint
                    x={x0 + w / d}
                    y={y0 - 20}
                    label="C"
                    color={C.point}
                    step={8}
                    onMove={(px) => {
                      const cur = x0 + w / d;
                      const delta = px - cur;
                      let next = Math.max(1, Math.min(10, Math.round(w / Math.max(1, px - x0))));
                      if (next === d && Math.abs(delta) > 0 && Math.abs(delta) <= 9) {
                        next = Math.max(1, Math.min(10, d + (delta < 0 ? 1 : -1)));
                      }
                      setState((s) => ({ ...s, d: next, n: Math.min(s.n, 2 * next), checked: false }));
                    }}
                  />
                  <text x={240} y={280} textAnchor="middle" fontSize={16} fill={C.muted}>
                    cada barra en {d} {d === 1 ? "parte" : "partes"} · {n} {n === 1 ? "coloreada" : "coloreadas"}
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

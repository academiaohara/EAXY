"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Tap } from "../eso4a/probabilidad-dibujo";
import { checkCargos } from "./comb";

export { checkCargos };

const PEOPLE = ["A", "B", "C"];
const PEOPLE_COLORS = [C.curve, C.point, C.tangent];
const ROWS = 6;

type State = { rows: number[][]; checked: boolean };
const start = () => Array.from({ length: ROWS }, () => [0, 1]);
const INITIAL: State = { rows: start(), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const rows = start().map((r, i) => r.map((d, j) => {
    const v = s.rows?.[i]?.[j];
    return typeof v === "number" && v >= 0 && v < 3 ? Math.round(v) : d;
  }));
  return { rows, checked: s.checked === true };
};

/** Ficha redonda con la inicial de una persona. */
function Person({ x, y, who, r = 15 }: { x: number; y: number; who: number; r?: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={r} fill={`${PEOPLE_COLORS[who]}33`} stroke={PEOPLE_COLORS[who]} strokeWidth={2} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={PEOPLE_COLORS[who]}>
        {PEOPLE[who]}
      </text>
    </g>
  );
}

export default function B26CombVariaciones() {
  const [state, setState] = useNotebookState("n4b-26", INITIAL, validate);
  const result = state.checked ? checkCargos(state.rows) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Importa el orden, sin repetir",
      beats: 3,
      tutor: {
        say: ["Con m elementos se forman tiras ordenadas de n sin repetir ninguno: son las variaciones ordinarias."],
        doubts: [{ id: "factores", label: "¿Cuántos factores hay?", message: "Tantos como lugares: n factores, empezando en m y bajando de uno en uno." }],
      },
    },
    {
      title: "Cargos distintos",
      beats: 3,
      tutor: {
        say: ["Presidente, secretario y tesorero son cargos distintos: importa quién tiene cada uno."],
        doubts: [{ id: "repetir", label: "¿Y si alguien pudiera tener dos?", message: "Entonces sería con repetición: 8 · 8 · 8." }],
      },
    },
    {
      title: "Con o sin repetición",
      beats: 3,
      tutor: {
        say: ["La pregunta clave: lo elegido en un lugar, ¿puede volver a salir en otro?"],
        doubts: [{ id: "cifras", label: "¿Y el 33?", message: "Si las cifras se pueden repetir, 33 vale y es variación con repetición." }],
      },
    },
    {
      title: "Reto: delegado y subdelegado",
      done: solved,
      tutor: {
        say: ["Toca las fichas para cambiar de persona hasta tener todas las maneras distintas de repartir los dos cargos entre A, B y C."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Fija el delegado: con A de delegado, el subdelegado puede ser B o C." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-26" title="Variaciones ordinarias" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · variaciones">Importa el orden, sin repetir</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Tiras de 5 elementos tomados de 9, sin repetir.</p>
                  <Reveal at={0} beat={beat}>
                    <p>El primer lugar tiene 9 opciones, el segundo 8, el tercero 7…</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="V_{9,5} = 9 \cdot 8 \cdot 7 \cdot 6 \cdot 5 = 15\,120" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="V_{m,n} = m\,(m-1)\,(m-2) \cdots (m-n+1)" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cinco lugares con 9, 8, 7, 6 y 5 opciones">
                    {[9, 8, 7, 6, 5].map((n, i) => (
                      <g key={i}>
                        <rect x={30 + i * 86} y={110} width={70} height={70} rx={8} fill="#fff" stroke={C.curve} strokeWidth={2} />
                        <text x={65 + i * 86} y={155} textAnchor="middle" fontSize={26} fontWeight={700} fill={i <= beat * 2 ? C.point : "#ccc"}>
                          {n}
                        </text>
                        <text x={65 + i * 86} y={205} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {`${i + 1}.º`}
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
              <PageHeading eyebrow="Explicar · un ejemplo">Cargos distintos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">8 candidatos para presidente, secretario y tesorero.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Importa el orden: no es lo mismo ser presidente que tesorero.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Nadie puede tener dos cargos.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="V_{8,3} = 8 \cdot 7 \cdot 6 = 336" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres cargos con 8, 7 y 6 opciones">
                    {["Presidente", "Secretario", "Tesorero"].map((c, i) => (
                      <g key={c}>
                        <text x={90 + i * 150} y={100} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                          {c}
                        </text>
                        <rect x={40 + i * 150} y={115} width={100} height={70} rx={8} fill="#fff" stroke={C.curve} strokeWidth={2} />
                        <text x={90 + i * 150} y={160} textAnchor="middle" fontSize={28} fontWeight={700} fill={beat >= 2 ? C.point : "#ccc"}>
                          {8 - i}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · comparar">Con o sin repetición</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Números de dos cifras con los dígitos del 1 al 8.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\text{sin repetir: } V_{8,2} = 8 \cdot 7 = 56" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\text{repitiendo: } VR_{8,2} = 8^2 = 64" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">La diferencia son los 8 números de cifras iguales: 11, 22, …, 88.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de 8 por 8 con la diagonal marcada">
                    {Array.from({ length: 8 }, (_, i) =>
                      Array.from({ length: 8 }, (_, j) => (
                        <rect
                          key={`${i}${j}`}
                          x={130 + j * 30}
                          y={30 + i * 30}
                          width={28}
                          height={28}
                          rx={3}
                          fill={i === j ? (beat >= 2 ? `${C.secant}aa` : beat >= 1 ? `${C.point}55` : "#eee") : `${C.point}55`}
                        />
                      )),
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Delegado y subdelegado</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Toca las fichas para cambiar de persona. Consigue las <strong>6 parejas distintas</strong> de delegado y subdelegado entre A, B y C.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: parejas de delegado y subdelegado" data-notebook-interactive="true">
                  <text x={200} y={22} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.muted} pointerEvents="none">
                    delegado
                  </text>
                  <text x={290} y={22} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.muted} pointerEvents="none">
                    subdelegado
                  </text>
                  {state.rows.map((r, i) => (
                    <g key={i}>
                      <text x={130} y={52 + i * 46} textAnchor="end" fontSize={12} fill={C.muted} pointerEvents="none">
                        {i + 1}
                      </text>
                      {r.map((who, j) => (
                        <Tap
                          key={j}
                          label={`Fila ${i + 1}, ${j === 0 ? "delegado" : "subdelegado"}: ${PEOPLE[who]}`}
                          pressed={false}
                          onTap={() =>
                            setState((s) => ({
                              rows: s.rows.map((row, a) => (a === i ? row.map((v, b) => (b === j ? (v + 1) % 3 : v)) : row)),
                              checked: false,
                            }))
                          }
                        >
                          <rect x={200 + j * 90 - 22} y={30 + i * 46} width={44} height={36} fill="transparent" />
                          <Person x={200 + j * 90} y={48 + i * 46} who={who} />
                        </Tap>
                      ))}
                      {r[0] === r[1] && (
                        <text x={340} y={53 + i * 46} fontSize={12} fill={C.secant} pointerEvents="none">
                          ¡la misma persona!
                        </text>
                      )}
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

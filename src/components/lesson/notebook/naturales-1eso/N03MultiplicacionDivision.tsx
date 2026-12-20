"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, curvedArrow } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";

const TOTAL = 38;
const ROW = 5;

type State = { rows: number; checked: boolean };
const INITIAL: State = { rows: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { rows: Math.round(num(s.rows, 2, 0, 9)), checked: s.checked === true };
};

/** Reto: cuántas filas de 5 se llenan con 38 fichas (38 = 5 · 7 + 3). */
export function checkRows(rows: number) {
  const left = TOTAL - ROW * rows;
  if (rows === 7)
    return { ok: true, message: "Conseguido: 38 = 5 · 7 + 3. Cociente 7 y resto 3, que es menor que 5." };
  if (left < 0)
    return {
      ok: false,
      message: `Con ${rows} filas harían falta ${ROW * rows} fichas y solo hay ${TOTAL}. La última fila no se llena.`,
    };
  return {
    ok: false,
    message: `Sobran ${left} fichas: con ${left} todavía se llena otra fila de ${ROW}. El resto tiene que ser menor que 5.`,
  };
}

/** Rejilla de fichas: `rows` filas de `cols`, empezando en (x, y). */
function Dots({
  x,
  y,
  rows,
  cols,
  gap = 26,
  color = C.curve,
  r = 8,
}: {
  x: number;
  y: number;
  rows: number;
  cols: number;
  gap?: number;
  color?: string;
  r?: number;
}) {
  return (
    <g>
      {Array.from({ length: rows * cols }, (_, k) => (
        <circle key={k} cx={x + (k % cols) * gap} cy={y + Math.floor(k / cols) * gap} r={r} fill={color} />
      ))}
    </g>
  );
}

export default function N03MultiplicacionDivision() {
  const [state, setState] = useNotebookState("n1e-03", INITIAL, validate);
  const result = state.checked ? checkRows(state.rows) : null;

  const pages: NotebookPage[] = [
    {
      title: "Multiplicar es sumar repetido",
      beats: 3,
      tutor: {
        say: ["Cuando se suma muchas veces el mismo número, se multiplica."],
        doubts: [
          {
            id: "nombres",
            label: "¿Cómo se llaman los números?",
            message: "Los que se multiplican son los factores; el resultado, el producto.",
          },
        ],
      },
    },
    {
      title: "El orden de los factores",
      beats: 3,
      tutor: {
        say: ["Si giras el rectángulo, las filas pasan a ser columnas y el número de fichas no cambia."],
        doubts: [
          {
            id: "asociativa",
            label: "¿Y si hay tres factores?",
            message: "Da igual cómo se agrupen: (2 · 3) · 5 = 2 · (3 · 5) = 30. Es la propiedad asociativa.",
          },
        ],
      },
    },
    {
      title: "La propiedad distributiva",
      beats: 3,
      tutor: {
        say: ["Un rectángulo partido en dos tiene la misma área que la suma de sus dos trozos."],
        doubts: [
          {
            id: "atajo",
            label: "¿Para qué sirve?",
            message: "Para multiplicar de cabeza: 23 · 9 = 23 · 10 − 23 = 207.",
          },
        ],
      },
    },
    {
      title: "Dividir: repartir o agrupar",
      beats: 3,
      tutor: {
        say: ["La misma división responde a dos preguntas: cuánto toca a cada uno y cuántos grupos salen."],
        doubts: [
          {
            id: "comprobar",
            label: "¿Cómo compruebo una división?",
            message: "Multiplica: el divisor por el cociente tiene que dar el dividendo.",
          },
        ],
      },
    },
    {
      title: "Cuando sobra algo",
      beats: 3,
      tutor: {
        say: ["Si las fichas no llenan la última fila, la división es entera y lo que sobra es el resto."],
        doubts: [
          {
            id: "resto",
            label: "¿Por qué el resto es menor que el divisor?",
            message: "Si sobraran tantas como el divisor o más, todavía se llenaría otra fila.",
          },
        ],
      },
    },
    {
      title: "Reto: llena las filas",
      done: result?.ok === true,
      tutor: {
        say: ["Coloca 38 fichas en filas de 5. Baja la línea hasta llenar todas las filas que se puedan."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Cuenta de 5 en 5: 5, 10, 15… ¿Hasta dónde llegas sin pasar de 38?",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-03"
      title="Multiplicación y división"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; filas de fichas">Multiplicar es sumar repetido</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Una caja tiene 4 filas de 6 bombones.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Cada fila tiene 6.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="6 + 6 + 6 + 6" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="4 \cdot 6 = 24" />
                    <Note tone="green">Multiplicar es sumar el mismo número varias veces.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectángulo de 4 filas de 6 fichas">
                    <Dots x={120} y={70} rows={beat === 0 ? 1 : 4} cols={6} gap={40} r={13} />
                    {Array.from({ length: beat === 0 ? 1 : 4 }, (_, i) => (
                      <text key={i} x={380} y={75 + i * 40} fontSize={16} fill={C.muted}>
                        6
                      </text>
                    ))}
                    {beat >= 2 && (
                      <text x={240} y={270} textAnchor="middle" fontSize={22} fontWeight={600} fill={C.tangent}>
                        24 fichas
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
              <PageHeading eyebrow="Explicar; propiedad conmutativa">El orden de los factores</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">4 filas de 6 o 6 filas de 4: ¿cuántas fichas hay?</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="4 \cdot 6 = 24" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Girado, el mismo rectángulo tiene 6 filas de 4.</p>
                    <Formula tex="6 \cdot 4 = 24" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Conmutativa: el orden de los factores no cambia el producto.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un rectángulo de 4 por 6 y el mismo girado">
                    <Dots x={40} y={60} rows={4} cols={6} gap={28} r={9} />
                    <text x={110} y={200} textAnchor="middle" fontSize={16} fill={C.muted}>
                      4 filas de 6
                    </text>
                    {beat >= 1 && (
                      <>
                        <Dots x={320} y={40} rows={6} cols={4} gap={28} r={9} color={C.secant} />
                        <text x={362} y={232} textAnchor="middle" fontSize={16} fill={C.muted}>
                          6 filas de 4
                        </text>
                        {(() => {
                          const { arc, head } = curvedArrow(220, 130, 260, 90, 300, 130, { size: 9 });
                          return (
                            <>
                              <path d={arc} fill="none" stroke={C.muted} strokeWidth={2} strokeDasharray="4 4" />
                              <path d={head} fill={C.muted} />
                            </>
                          );
                        })()}
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          const W = 7,
            unit = 44;
          const x0 = 60,
            y0 = 60,
            h = 130;
          return (
            <>
              <PageHeading eyebrow="Explicar; partir un rectángulo">La propiedad distributiva</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Un fontanero trabaja 4 h por la mañana y 3 h por la tarde, a 15 € la hora.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="15 \cdot (4 + 3) = 15 \cdot 7 = 105" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Partiendo el rectángulo por la mañana y la tarde:</p>
                    <Formula tex="15 \cdot 4 + 15 \cdot 3 = 60 + 45 = 105" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Multiplicar por una suma es multiplicar por cada sumando y sumar los resultados.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectángulo de 15 por 7 partido en 15 por 4 y 15 por 3">
                    <rect x={x0} y={y0} width={(beat >= 1 ? 4 : W) * unit} height={h} fill="#1d5bbf1c" stroke={C.curve} strokeWidth={2} />
                    {beat >= 1 && (
                      <>
                        <rect x={x0 + 4 * unit} y={y0} width={3 * unit} height={h} fill="#b453091c" stroke={C.secant} strokeWidth={2} />
                        <text x={x0 + 2 * unit} y={y0 + h / 2 + 7} textAnchor="middle" fontSize={20} fontWeight={600} fill={C.curve}>
                          60
                        </text>
                        <text x={x0 + 5.5 * unit} y={y0 + h / 2 + 7} textAnchor="middle" fontSize={20} fontWeight={600} fill={C.secant}>
                          45
                        </text>
                      </>
                    )}
                    {beat === 0 && (
                      <text x={x0 + 3.5 * unit} y={y0 + h / 2 + 7} textAnchor="middle" fontSize={20} fontWeight={600} fill={C.curve}>
                        105
                      </text>
                    )}
                    <text x={x0 - 12} y={y0 + h / 2 + 5} textAnchor="end" fontSize={15} fill={C.muted}>
                      15 €
                    </text>
                    {beat >= 1 ? (
                      <>
                        <text x={x0 + 2 * unit} y={y0 + h + 26} textAnchor="middle" fontSize={15} fill={C.muted}>
                          4 h
                        </text>
                        <text x={x0 + 5.5 * unit} y={y0 + h + 26} textAnchor="middle" fontSize={15} fill={C.muted}>
                          3 h
                        </text>
                      </>
                    ) : (
                      <text x={x0 + 3.5 * unit} y={y0 + h + 26} textAnchor="middle" fontSize={15} fill={C.muted}>
                        7 h
                      </text>
                    )}
                  </svg>
                  <p className="nb-caption">El área del rectángulo es lo que cobra: 15 € por cada hora.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar; dos preguntas, una cuenta">Dividir: repartir o agrupar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Hay 24 bombones.</p>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Repartir</strong> en 6 cajas iguales: cada columna es una caja. Tocan 4 por caja.
                    </p>
                    <Formula tex="24 : 6 = 4" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Agrupar</strong> en cajas de 4: cada columna vuelve a ser una caja. Salen 6 cajas.
                    </p>
                    <Formula tex="24 : 4 = 6" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Dividir deshace multiplicar: en los dos casos, 6 · 4 = 24. Así se comprueba.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="24 fichas en 6 columnas de 4">
                    {Array.from({ length: 6 }, (_, c) => (
                      <g key={c}>
                        <rect x={60 + c * 62} y={50} width={50} height={190} rx={6} fill={beat === 0 ? "#1d5bbf10" : "#b4530910"} stroke={beat === 0 ? C.curve : C.secant} strokeOpacity={0.5} />
                        <Dots x={85 + c * 62} y={80} rows={4} cols={1} gap={44} r={11} color={beat === 0 ? C.curve : C.secant} />
                      </g>
                    ))}
                    <text x={240} y={280} textAnchor="middle" fontSize={16} fill={C.muted}>
                      {beat === 0 ? "6 cajas · 4 en cada una" : "cajas de 4 · salen 6"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 4)
          return (
            <>
              <PageHeading eyebrow="Explicar; división entera">Cuando sobra algo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">26 fichas en filas de 6.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Se llenan 4 filas: 24 fichas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Sobran 2, que no llenan otra fila. Es el resto.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`D = d \cdot c + r \qquad 26 = 6 \cdot 4 + 2`} />
                    <Note tone="green">El resto siempre es menor que el divisor. Si el resto es 0, la división es exacta.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="26 fichas: 4 filas de 6 y 2 sueltas">
                    <Dots x={100} y={60} rows={4} cols={6} gap={40} r={12} />
                    {beat >= 1 && <Dots x={100} y={220} rows={1} cols={2} gap={40} r={12} color={C.secant} />}
                    {beat >= 1 &&
                      Array.from({ length: 4 }, (_, k) => (
                        <circle key={k} cx={180 + k * 40} cy={220} r={11} fill="none" stroke={C.muted} strokeDasharray="3 3" />
                      ))}
                    <text x={360} y={125} fontSize={16} fill={C.muted}>
                      4 filas
                    </text>
                    {beat >= 1 && (
                      <text x={360} y={225} fontSize={16} fill={C.secant}>
                        resto 2
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const rows = state.rows;
        const used = Math.min(TOTAL, rows * ROW);
        const loose = TOTAL - used;
        const gap = 26;
        const x0 = 70,
          y0 = 30;
        const edge = y0 + rows * gap - gap / 2;
        return (
          <>
            <PageHeading eyebrow="Tu construcción; sin respuestas escritas">Llena las filas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Hay 38 fichas. Baja la línea L para formar filas de 5: llena todas las filas que se puedan.
                </p>
                <p className="nb-caption">Arriba de L, las filas; a la derecha, las fichas sueltas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: 38 fichas en filas de 5">
                  {Array.from({ length: rows }, (_, i) =>
                    Array.from({ length: ROW }, (_, k) => {
                      const filled = i * ROW + k < TOTAL;
                      return (
                        <circle
                          key={`${i}-${k}`}
                          cx={x0 + k * gap}
                          cy={y0 + i * gap}
                          r={9}
                          fill={filled ? C.curve : "none"}
                          stroke={filled ? "none" : C.derivative}
                          strokeDasharray={filled ? undefined : "3 3"}
                        />
                      );
                    }),
                  )}
                  <line x1={x0 - 30} x2={x0 + ROW * gap + 4} y1={edge} y2={edge} stroke={C.point} strokeWidth={2} strokeDasharray="6 4" />
                  <text x={x0 - 36} y={edge + 5} textAnchor="end" fontSize={15} fontWeight={600} fill={C.point}>
                    L
                  </text>
                  {Array.from({ length: Math.max(0, loose) }, (_, k) => (
                    <circle key={`s${k}`} cx={280 + (k % 6) * 26} cy={y0 + Math.floor(k / 6) * 26} r={9} fill={C.secant} />
                  ))}
                  <text x={240} y={300} textAnchor="middle" fontSize={15} fill={C.muted}>
                    {rows} filas; {Math.max(0, loose)} sueltas
                  </text>
                  <DraggablePoint
                    x={x0 + ROW * gap + 14}
                    y={edge}
                    label="L"
                    color={C.point}
                    step={gap}
                    onMove={(_, py) => {
                      const next = Math.round((py - y0 + gap / 2) / gap);
                      setState((s) => ({ ...s, rows: Math.max(0, Math.min(9, next)), checked: false }));
                    }}
                  />
                </svg>
                <p className="nb-caption">Rojo discontinuo: huecos de una fila que no se llena.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

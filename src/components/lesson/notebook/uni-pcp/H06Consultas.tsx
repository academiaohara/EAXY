"use client";

import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { P } from "./dibujo";
import { DbTable, LEVEL8, QueryGrid, Relation } from "./hojachart";
import { QUERY_COLUMNS, QUERY_START, TOTALS, checkQuery } from "./tema8-datos";
import { H06_DOUBTS } from "./tema8-dudas";

/** Planificación de la Producción; Tema 8; 6. Consultas en la vista Diseño: totales, criterios y comodines. */

const r = String.raw;

/** Patrones con comodines y si encajan con unos nombres de provincia. */
const PATTERNS = [
  {
    p: 'Como "A*"',
    what: "empieza por A",
    hits: ["Almería", "Asturias", "Ávila"],
  },
  { p: 'Como "*a"', what: "acaba en a", hits: ["Almería", "Ávila", "Coruña"] },
  {
    p: 'Como "*a?*"',
    what: "tiene una a que no es la última",
    hits: ["Almería", "Asturias", "Badajoz"],
  },
  {
    p: 'Como "?u*"',
    what: "la segunda letra es u",
    hits: ["Huesca", "Cuenca", "Burgos"],
  },
];

type State = { t: number[]; checked: boolean };
const INITIAL: State = { t: [...QUERY_START], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.t) &&
    s.t.length === QUERY_COLUMNS.length &&
    s.t.every((v) => Number.isInteger(v) && v >= 0 && v < TOTALS.length)
    ? { t: [...s.t], checked: s.checked === true }
    : INITIAL;
};

export default function H06Consultas() {
  const [state, setState] = useNotebookState("pcp8-06", INITIAL, validate);
  const result = state.checked ? checkQuery(state.t) : null;
  const solved = result?.ok === true;
  const next = (k: number) =>
    setState((s) => ({
      t: s.t.map((v, i) => (i === k ? (v + 1) % TOTALS.length : v)),
      checked: false,
    }));

  const pages: NotebookPage[] = [
    { title: "La vista Diseño", beats: 2, tutor: { doubts: H06_DOUBTS[0] } },
    {
      title: "Totales: agrupar y resumir",
      beats: 2,
      tutor: { doubts: H06_DOUBTS[1] },
    },
    {
      title: "Criterios y comodines",
      beats: 2,
      tutor: { doubts: H06_DOUBTS[2] },
    },
    {
      title: "Cómo se calcula: una consulta",
      tutor: { doubts: H06_DOUBTS[3] },
    },
    {
      title: "Reto: la consulta de totales",
      done: solved,
      tutor: { doubts: H06_DOUBTS[4] },
    },
  ];

  return (
    <Notebook
      lessonId="pcp8-06"
      title="Consultas en una base de datos"
      level={LEVEL8}
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; preguntar a varias tablas a la vez">
                La vista Diseño
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Una <strong>consulta</strong> responde a una pregunta con
                      los datos de varias tablas. En la vista Diseño se añaden
                      las tablas, unidas por sus relaciones.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Abajo, cada columna es un campo. Las filas dicen de qué
                      tabla sale, cómo se ordena, si se muestra y qué criterio
                      debe cumplir.
                    </p>
                    <Note tone="blue">
                      Criterios en la misma fila se cumplen a la vez (Y); en
                      filas distintas, basta uno (O).
                    </Note>
                  </Reveal>
                </div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="img"
                  aria-label="Tablas de tiendas y tickets y la cuadrícula de la consulta"
                >
                  <DbTable
                    x={30}
                    y={20}
                    w={140}
                    rh={22}
                    title="Tiendas"
                    fields={[
                      { name: "Id_tienda", pk: true },
                      { name: "Tienda" },
                      { name: "Provincia" },
                    ]}
                  />
                  <DbTable
                    x={300}
                    y={20}
                    w={150}
                    rh={22}
                    title="Tickets"
                    fields={[
                      { name: "Id_ticket", pk: true },
                      { name: "Id_tienda", fk: true },
                      { name: "Importe" },
                    ]}
                  />
                  <Relation x1={170} y1={53} x2={300} y2={75} />
                  {beat >= 1 && (
                    <QueryGrid
                      x={20}
                      y={150}
                      cw={128}
                      rh={26}
                      columns={[
                        {
                          field: "Tienda",
                          table: "Tiendas",
                          sort: "Ascendente",
                        },
                        {
                          field: "Importe",
                          table: "Tickets",
                          criteria: ">100",
                        },
                        {
                          field: "Provincia",
                          table: "Tiendas",
                          criteria: '"Asturias"',
                        },
                      ]}
                    />
                  )}
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; una fila por grupo">
                Totales: agrupar y resumir
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Con el botón Totales aparece la fila{" "}
                      <strong>Total</strong>. «Agrupar por» hace una fila por
                      cada valor distinto; Suma, Promedio y Cuenta resumen el
                      resto de las filas de cada grupo.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      «Donde» usa un campo solo para filtrar: no se agrupa por
                      él y no se muestra. Así se obtiene el total vendido por
                      cada tienda de Asturias.
                    </p>
                  </Reveal>
                </div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="img"
                  aria-label="Consulta de totales por tienda"
                >
                  <QueryGrid
                    x={20}
                    y={40}
                    cw={128}
                    rh={30}
                    columns={[
                      {
                        field: "Tienda",
                        table: "Tiendas",
                        total: "Agrupar por",
                      },
                      { field: "Importe", table: "Tickets", total: "Suma" },
                      ...(beat >= 1
                        ? [
                            {
                              field: "Provincia",
                              table: "Tiendas",
                              total: "Donde",
                              criteria: '"Asturias"',
                              show: false,
                            },
                          ]
                        : []),
                    ]}
                  />
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; buscar por un trozo de texto">
                Criterios y comodines
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Con <strong>Como</strong> el criterio admite comodines:
                      «*» vale por cualquier número de caracteres y «?» por uno
                      solo. Para lo contrario, <strong>No como</strong> o
                      &lt;&gt;.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Un criterio entre corchetes, como [Introduzca la zona], es
                      un <strong>parámetro</strong>: Access lo pregunta al abrir
                      la consulta.
                    </p>
                    <Note tone="blue">
                      «*a?*» pide una a seguida de al menos un carácter más: una
                      a que no es la última letra.
                    </Note>
                  </Reveal>
                </div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="img"
                  aria-label="Patrones con comodines y nombres que encajan"
                >
                  {PATTERNS.map((p, k) => {
                    const y = 24 + k * 70;
                    const on = k < 2 || beat >= 1;
                    return (
                      <g key={p.p} opacity={on ? 1 : 0.25}>
                        <rect
                          x={20}
                          y={y}
                          width={440}
                          height={58}
                          rx={10}
                          fill="#ffffff"
                          stroke={P.grid}
                        />
                        <text
                          x={36}
                          y={y + 24}
                          fontSize={14}
                          fontWeight={700}
                          fill={P.orange}
                          fontFamily="ui-monospace, monospace"
                        >
                          {p.p}
                        </text>
                        <text x={36} y={y + 45} fontSize={12} fill={P.muted}>
                          {p.what}
                        </text>
                        <text
                          x={444}
                          y={y + 35}
                          fontSize={12.5}
                          textAnchor="end"
                          fill={P.green}
                        >
                          {p.hits.join("; ")}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">
                Cómo se calcula: una consulta
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Datos: la pregunta y las tablas con sus campos.
                  </p>
                  <p className="nb-caption">
                    Se lee la pregunta buscando qué se muestra, por qué se
                    agrupa y qué filtra.
                  </p>
                </div>
                <WorkedSteps
                  id="pcp8-06-calculo"
                  steps={[
                    {
                      tex: r`\text{tablas que tienen los campos}`,
                      reason:
                        "Y las que las unen, aunque no se muestre nada de ellas.",
                    },
                    {
                      tex: r`\text{Agrupar por: lo que da una fila}`,
                      reason: "«Para cada tienda», «por artículo».",
                    },
                    {
                      tex: r`\text{Suma; Promedio; Cuenta}`,
                      reason: "Lo que se resume en cada grupo.",
                    },
                    {
                      tex: r`\text{Donde + criterio}`,
                      reason:
                        "Los campos que solo filtran; con Como y comodines si es un trozo de texto.",
                    },
                    {
                      tex: r`\text{Orden}`,
                      reason:
                        "Ascendente o descendente en los campos que se piden.",
                    },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">
              Reto: la consulta de totales
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  «El total de ventas de cada tienda ubicada en una provincia
                  que empiece por la letra A.» Elige el total de cada columna.
                </p>
                <p className="nb-caption">
                  Pulsa las casillas amarillas de la fila Total para cambiar de
                  opción.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton
                    onClick={() => setState((s) => ({ ...s, checked: true }))}
                  />
                </div>
                <Feedback result={result} />
              </div>
              <svg
                className="nb-graph"
                viewBox="0 0 480 320"
                role="img"
                aria-label="Cuadrícula de la consulta con la fila Total para elegir"
              >
                <QueryGrid
                  x={20}
                  y={60}
                  cw={128}
                  rh={32}
                  columns={QUERY_COLUMNS.map((c, k) => ({
                    field: c.field,
                    table: c.table,
                    criteria: c.criteria,
                    total: TOTALS[state.t[k]!],
                    show: TOTALS[state.t[k]!] !== "Donde",
                    onTotal: () => next(k),
                  }))}
                />
              </svg>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

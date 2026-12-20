"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { P } from "./dibujo";
import { FormulaBar, LEVEL8, Sheet } from "./hojachart";
import { lookupApprox } from "./hoja";
import { H02_DOUBTS } from "./tema8-dudas";

/** Planificación de la Producción; Tema 8; 2. Buscar en una tabla: BUSCARV exacta y por tramos, INDICE, COINCIDIR y DESREF. */

const r = String.raw;
const HI = "#fde7c7";
const PICK = "#dcefe2";

const POINTS = [
  ["A", 1, 1],
  ["B", 2, 3],
  ["C", 4, 2],
  ["D", 4, 4],
  ["E", 5, 0],
] as const;

const TRAMOS = [
  [0, "0 %"],
  [500, "5 %"],
  [1000, "8 %"],
  [2000, "12 %"],
] as const;
const BUY = 1350;
const ROW_TRAMO = TRAMOS.findIndex(
  ([l]) =>
    l ===
    lookupApprox(
      BUY,
      TRAMOS.map(([l]) => l),
      TRAMOS.map(([l]) => l),
    ),
);

const SELLERS = [
  ["Ana", 320],
  ["Luis", 410],
  ["Marta", 385],
  ["Pablo", 290],
  ["Sara", 405],
] as const;
const BEST = SELLERS.reduce((b, s, k) => (s[1] > SELLERS[b]![1] ? k : b), 0);

export default function H02Busqueda() {
  const pages: NotebookPage[] = [
    { title: "BUSCARV exacta", beats: 2, tutor: { doubts: H02_DOUBTS[0] } },
    { title: "BUSCARV por tramos", beats: 2, tutor: { doubts: H02_DOUBTS[1] } },
    {
      title: "INDICE, COINCIDIR y DESREF",
      beats: 2,
      tutor: { doubts: H02_DOUBTS[2] },
    },
    { title: "Cómo se calcula: búsquedas", tutor: { doubts: H02_DOUBTS[3] } },
  ];

  return (
    <Notebook
      lessonId="pcp8-02"
      title="Buscar en una tabla"
      level={LEVEL8}
      pages={pages}
      onReset={() => {}}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; traer un dato de otra tabla">
                BUSCARV exacta
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      BUSCARV busca un valor en la primera columna de una tabla
                      y devuelve el dato de otra columna de esa fila:
                    </p>
                    <Formula
                      tex={r`\text{BUSCARV(valor; tabla; columna; 0)}`}
                    />
                    <p>
                      El último argumento, 0, pide que el valor esté
                      exactamente.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Para la x del punto D: busca «D» en la primera columna de
                      «datos» y devuelve la columna 2.
                    </p>
                    <Note tone="blue">
                      Si el valor no está, devuelve #N/A. Se puede tapar con
                      SI.ERROR.
                    </Note>
                  </Reveal>
                </div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="img"
                  aria-label="Búsqueda exacta del punto D en la tabla datos"
                >
                  <FormulaBar
                    x={40}
                    y={24}
                    w={420}
                    cell="G2"
                    formula={'=BUSCARV("D";datos;2;0)'}
                  />
                  <Sheet
                    x={60}
                    y={70}
                    cols={3}
                    rows={6}
                    cw={90}
                    cell={(c, rr) => {
                      if (rr === 1)
                        return {
                          text: ["Punto", "x", "y"][c - 1]!,
                          bold: true,
                        };
                      const row = POINTS[rr - 2]!;
                      const isD = beat >= 1 && row[0] === "D";
                      return {
                        text: String(row[c - 1]),
                        fill:
                          isD && c === 2
                            ? PICK
                            : isD || (beat >= 1 && c === 1)
                              ? HI
                              : "#ffffff",
                        bold: isD && c === 2,
                      };
                    }}
                  />
                  {beat >= 1 && (
                    <text
                      x={240}
                      y={286}
                      fontSize={15}
                      textAnchor="middle"
                      fontWeight={700}
                      fill={P.green}
                    >
                      devuelve 4
                    </text>
                  )}
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; buscar el tramo de un valor">
                BUSCARV por tramos
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Con el último argumento a 1, la búsqueda es{" "}
                      <strong>aproximada</strong>: se queda con la última fila
                      cuya primera columna no pasa del valor. La primera columna
                      tiene que estar ordenada de menor a mayor.
                    </p>
                    <p>
                      Sirve para tramos: cada fila lleva el límite inferior de
                      su tramo.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Una compra de {BUY} € no está en la tabla, pero cae en el
                      tramo que empieza en 1000: descuento del 8 %.
                    </p>
                    <Formula
                      tex={r`\text{BUSCARV(1350; tramos; 2; 1)} \to 8\ \%`}
                    />
                  </Reveal>
                </div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="img"
                  aria-label="Tabla de descuentos por tramos"
                >
                  <FormulaBar
                    x={40}
                    y={24}
                    w={420}
                    cell="E2"
                    formula="=BUSCARV(D2;tramos;2;1)"
                  />
                  <Sheet
                    x={60}
                    y={70}
                    cols={2}
                    rows={5}
                    cw={110}
                    cell={(c, rr) => {
                      if (rr === 1)
                        return {
                          text: c === 1 ? "Desde (€)" : "Descuento",
                          bold: true,
                        };
                      const k = rr - 2;
                      const hit = beat >= 1 && k === ROW_TRAMO;
                      return {
                        text: String(TRAMOS[k]![c - 1]),
                        fill: hit ? (c === 2 ? PICK : HI) : "#ffffff",
                        bold: hit && c === 2,
                      };
                    }}
                  />
                  {beat >= 1 && (
                    <>
                      <text x={350} y={150} fontSize={13} fill={P.ink}>
                        {`compra: ${BUY} €`}
                      </text>
                      <line
                        x1={346}
                        y1={146}
                        x2={312}
                        y2={172}
                        stroke={P.orange}
                        strokeWidth={1.6}
                      />
                      <text x={350} y={172} fontSize={12} fill={P.muted}>
                        1000 ≤ 1350 &lt; 2000
                      </text>
                    </>
                  )}
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; buscar en cualquier dirección">
                INDICE, COINCIDIR y DESREF
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>INDICE</strong>(rango; fila; columna) devuelve la
                      celda de esa posición. <strong>COINCIDIR</strong>(valor;
                      rango; 0) dice en qué posición está un valor.
                    </p>
                    <p>
                      Juntas buscan en una columna y devuelven de otra, aunque
                      esté a la izquierda.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      El vendedor con más ventas: la posición del máximo en B, y
                      el nombre de esa posición en A.
                    </p>
                    <Note tone="blue">
                      DESREF(base; filas; columnas) hace algo parecido: la celda
                      que está tantas filas abajo y columnas a la derecha de la
                      base.
                    </Note>
                  </Reveal>
                </div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="img"
                  aria-label="Nombre del vendedor con más ventas con INDICE y COINCIDIR"
                >
                  <Sheet
                    x={60}
                    y={30}
                    cols={2}
                    rows={6}
                    cw={100}
                    cell={(c, rr) => {
                      if (rr === 1)
                        return {
                          text: c === 1 ? "Vendedor" : "Ventas",
                          bold: true,
                        };
                      const k = rr - 2;
                      const hit = beat >= 1 && k === BEST;
                      return {
                        text: String(SELLERS[k]![c - 1]),
                        fill: hit ? (c === 1 ? PICK : HI) : "#ffffff",
                        bold: hit,
                      };
                    }}
                  />
                  <text
                    x={40}
                    y={240}
                    fontSize={12}
                    fill={P.blue}
                    fontFamily="ui-monospace, monospace"
                  >
                    =INDICE(A2:A6;COINCIDIR(MAX(B2:B6);B2:B6;0))
                  </text>
                  {beat >= 1 && (
                    <>
                      <text x={40} y={266} fontSize={12.5} fill={P.ink}>
                        {`MAX = ${SELLERS[BEST]![1]}; COINCIDIR → ${BEST + 1}; INDICE → ${SELLERS[BEST]![0]}`}
                      </text>
                    </>
                  )}
                </svg>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">
              Cómo se calcula: búsquedas
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Datos: una tabla de referencia y el valor que se busca en
                  ella.
                </p>
                <p className="nb-caption">
                  La tabla de búsqueda va con referencia absoluta o con nombre,
                  para poder arrastrar.
                </p>
              </div>
              <WorkedSteps
                id="pcp8-02-calculo"
                steps={[
                  {
                    tex: r`\text{¿valor exacto o tramo?}`,
                    reason:
                      "Exacto: código, nombre. Tramo: límites de un intervalo.",
                  },
                  {
                    tex: r`\text{BUSCARV(v; tabla; k; 0)}`,
                    reason:
                      "Busca v en la primera columna y devuelve la columna k.",
                  },
                  {
                    tex: r`\text{BUSCARV(v; tramos; k; 1)}`,
                    reason:
                      "Primera columna ordenada, con el límite inferior de cada tramo.",
                  },
                  {
                    tex: r`\text{INDICE(r; COINCIDIR(v; c; 0))}`,
                    reason:
                      "Cuando hay que devolver una columna a la izquierda.",
                  },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { P, q } from "./dibujo";
import { DNI_LETTERS, dniLetter, dniRest } from "./hoja";
import { FormulaBar, LEVEL8, Sheet } from "./hojachart";
import { H04_DOUBTS } from "./tema8-dudas";

/** Planificación de la Producción; Tema 8; 4. Texto y cálculos de control: EXTRAE, VALOR, &, REDONDEAR.MENOS, SI.ERROR. */

const r = String.raw;
const CODE = "84123";
const DNI = 12345678;
const QUOT = Math.trunc(DNI / 23);
const REST = dniRest(DNI);

/** Barcos de un tablero de 5 × 5: coordenada «columna y fila» y tamaño. */
const SHIPS: Record<string, number> = {
  A1: 3,
  A2: 3,
  A3: 3,
  C4: 1,
  E2: 2,
  E3: 2,
};

export default function H04Texto() {
  const pages: NotebookPage[] = [
    {
      title: "Extraer y unir texto",
      beats: 2,
      tutor: { doubts: H04_DOUBTS[0] },
    },
    {
      title: "El resto sin RESIDUO",
      beats: 2,
      tutor: { doubts: H04_DOUBTS[1] },
    },
    {
      title: "SI.ERROR y formato condicional",
      beats: 2,
      tutor: { doubts: H04_DOUBTS[2] },
    },
    {
      title: "Cómo se calcula: texto y control",
      tutor: { doubts: H04_DOUBTS[3] },
    },
  ];

  return (
    <Notebook
      lessonId="pcp8-04"
      title="Texto y dígitos de control"
      level={LEVEL8}
      pages={pages}
      onReset={() => {}}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; un código, dígito a dígito">
                Extraer y unir texto
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      EXTRAE(texto; posición; n) saca n caracteres desde una
                      posición. Con una columna de posiciones 1; 2; 3…, se
                      descompone un código dígito a dígito. VALOR pasa cada
                      dígito de texto a número.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      El operador <strong>&amp;</strong> hace lo contrario: une
                      textos. =B3&amp;C3 con «C» y «5» da «C5», una sola celda
                      que sirve de clave para buscar.
                    </p>
                    <Note tone="blue">
                      Así se calculan dígitos de control: cada dígito por su
                      peso, y luego la suma.
                    </Note>
                  </Reveal>
                </div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="img"
                  aria-label="Código descompuesto dígito a dígito con EXTRAE"
                >
                  <FormulaBar
                    x={40}
                    y={20}
                    w={420}
                    cell="B2"
                    formula="=VALOR(EXTRAE($E$1;A2;1))"
                  />
                  <Sheet
                    x={40}
                    y={60}
                    cols={5}
                    rows={6}
                    cw={78}
                    cell={(c, rr) => {
                      if (rr === 1 && c === 5)
                        return { text: CODE, fill: "#fdf1c7", bold: true };
                      if (rr === 1 && c === 1)
                        return { text: "Pos.", bold: true };
                      if (rr === 1 && c === 2)
                        return { text: "Dígito", bold: true };
                      if (rr >= 2 && c === 1) return { text: String(rr - 1) };
                      if (rr >= 2 && c === 2)
                        return {
                          text: CODE[rr - 2]!,
                          fill: "#dcefe2",
                          bold: true,
                        };
                      return null;
                    }}
                  />
                  {beat >= 1 && (
                    <text
                      x={240}
                      y={262}
                      fontSize={14}
                      textAnchor="middle"
                      fill={P.blue}
                      fontFamily="ui-monospace, monospace"
                    >
                      =&quot;C&quot;&amp;&quot;5&quot; → &quot;C5&quot;
                    </text>
                  )}
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; el resto de una división">
                El resto sin RESIDUO
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La letra del DNI es la del resto de dividir el número
                      entre 23. Si no se puede usar RESIDUO, el resto es el
                      número menos 23 veces el cociente entero, que da
                      REDONDEAR.MENOS:
                    </p>
                    <Formula
                      tex={r`n - 23 \cdot \text{REDONDEAR.MENOS}(n/23;\ 0)`}
                    />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={r`${DNI} - 23 \cdot ${QUOT} = ${REST}`} />
                    <p>
                      Con el resto se busca la letra en una tabla de 0 a 22: el{" "}
                      {REST} es la {dniLetter(DNI)}.
                    </p>
                  </Reveal>
                </div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="img"
                  aria-label="Tabla de letras del DNI con el resto marcado"
                >
                  {DNI_LETTERS.split("").map((l, k) => {
                    const col = k % 8;
                    const row = Math.floor(k / 8);
                    const x = 48 + col * 50;
                    const y = 60 + row * 70;
                    const hit = beat >= 1 && k === REST;
                    return (
                      <g key={k}>
                        <rect
                          x={x}
                          y={y}
                          width={44}
                          height={56}
                          rx={6}
                          fill={hit ? "#dcefe2" : "#ffffff"}
                          stroke={hit ? P.green : P.grid}
                          strokeWidth={hit ? 2.2 : 1}
                        />
                        <text
                          x={q(x + 22)}
                          y={y + 20}
                          fontSize={11}
                          textAnchor="middle"
                          fill={P.muted}
                        >
                          {k}
                        </text>
                        <text
                          x={q(x + 22)}
                          y={y + 44}
                          fontSize={18}
                          textAnchor="middle"
                          fontWeight={700}
                          fill={hit ? P.green : P.ink}
                        >
                          {l}
                        </text>
                      </g>
                    );
                  })}
                  {beat >= 1 && (
                    <text
                      x={240}
                      y={290}
                      fontSize={15}
                      textAnchor="middle"
                      fontWeight={700}
                      fill={P.green}
                    >
                      {`${DNI}${dniLetter(DNI)}`}
                    </text>
                  )}
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; celdas vacías y celdas pintadas">
                SI.ERROR y formato condicional
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un tablero busca con BUSCARV la coordenada de cada celda
                      («A1», «C4») en una lista de barcos. Donde no hay barco,
                      BUSCARV da #N/A; SI.ERROR lo cambia por un texto vacío:
                    </p>
                    <Formula tex={r`\text{SI.ERROR(BUSCARV(...); "")}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      El <strong>formato condicional</strong> pinta las celdas
                      que cumplen una fórmula. Con =B2&lt;&gt;&quot;&quot; se
                      pintan las que tienen barco.
                    </p>
                    <Note tone="blue">
                      La fórmula del formato se escribe para la primera celda y
                      se aplica, movida, a todo el rango.
                    </Note>
                  </Reveal>
                </div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="img"
                  aria-label="Tablero con los barcos"
                >
                  {["A", "B", "C", "D", "E"].map((col, i) => (
                    <text
                      key={col}
                      x={q(140 + i * 52 + 26)}
                      y={50}
                      fontSize={13}
                      textAnchor="middle"
                      fontWeight={700}
                      fill={P.muted}
                    >
                      {col}
                    </text>
                  ))}
                  {[1, 2, 3, 4, 5].map((row) => (
                    <g key={row}>
                      <text
                        x={124}
                        y={q(60 + (row - 1) * 46 + 28)}
                        fontSize={13}
                        textAnchor="end"
                        fontWeight={700}
                        fill={P.muted}
                      >
                        {row}
                      </text>
                      {["A", "B", "C", "D", "E"].map((col, i) => {
                        const v = SHIPS[`${col}${row}`];
                        const x = 140 + i * 52;
                        const y = 60 + (row - 1) * 46;
                        return (
                          <g key={col}>
                            <rect
                              x={x}
                              y={y}
                              width={52}
                              height={46}
                              fill={
                                v !== undefined && beat >= 1
                                  ? "#c9cdd6"
                                  : "#ffffff"
                              }
                              stroke={P.grid}
                            />
                            <text
                              x={x + 26}
                              y={y + 28}
                              fontSize={v === undefined ? 11 : 15}
                              textAnchor="middle"
                              fontWeight={v === undefined ? 400 : 700}
                              fill={v === undefined ? P.red : P.ink}
                            >
                              {v === undefined
                                ? beat >= 1
                                  ? ""
                                  : "#N/A"
                                : String(v)}
                            </text>
                          </g>
                        );
                      })}
                    </g>
                  ))}
                </svg>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">
              Cómo se calcula: texto y control
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Datos: el código o número de entrada y la regla de control.
                </p>
                <p className="nb-caption">
                  Se trabaja por columnas auxiliares: posición, dígito, peso,
                  producto.
                </p>
              </div>
              <WorkedSteps
                id="pcp8-04-calculo"
                steps={[
                  {
                    tex: r`\text{VALOR(EXTRAE(\$E\$1; A2; 1))}`,
                    reason: "Un dígito por fila, como número.",
                  },
                  {
                    tex: r`n - k \cdot \text{REDONDEAR.MENOS}(n/k;\ 0)`,
                    reason: "Resto de dividir entre k.",
                  },
                  {
                    tex: r`\text{BUSCARV(resto; tabla; 2; 0)}`,
                    reason: "Letra o dígito que corresponde al resto.",
                  },
                  {
                    tex: r`\text{SI.ERROR(fórmula; "")}`,
                    reason: "Deja vacía la celda si la fórmula falla.",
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

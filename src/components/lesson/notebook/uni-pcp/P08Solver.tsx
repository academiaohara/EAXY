"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { M, Note, PageHeading, WorkedSteps } from "../primitives";
import { LEVEL7 } from "./dibujo";
import { P08_DOUBTS } from "./tema7-dudas";

/** Planificación de la Producción; Tema 1; 9. Resolver con un solver. */

const r = String.raw;

/**
 * Letra de ancho fijo. Va en `style` (no como atributo) porque `.nb-graph text`
 * en notebook.css pone la letra manuscrita y ganaría al atributo de presentación;
 * con letra proporcional las columnas de la salida del solver no cuadran.
 */
const MONO = { fontFamily: "ui-monospace, Consolas, 'Courier New', monospace", fontSizeAdjust: "none", whiteSpace: "pre" } as const;

/** Bloque de texto de ordenador (código o salida), con líneas resaltables. */
function Console({ lines, highlight = [], upTo = lines.length, title }: { lines: string[]; highlight?: number[]; upTo?: number; title: string }) {
  const lh = lines.length > 11 ? 19 : 21;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={title}>
      <rect x={10} y={10} width={460} height={300} rx={12} fill="#1f2433" />
      <text x={24} y={32} fontSize={11} fill="#9aa4b8" style={MONO}>
        {title}
      </text>
      {lines.map((line, k) => (
        <g key={k} opacity={k < upTo ? 1 : 0} style={{ transition: "opacity 400ms" }}>
          {highlight.includes(k) && <rect x={18} y={42 + k * lh} width={444} height={lh - 1} rx={4} fill="#3b4a6b" />}
          <text x={24} y={56 + k * lh} fontSize={11.5} fill={highlight.includes(k) ? "#ffe8a3" : "#e6e9f0"} style={MONO} xmlSpace="preserve">
            {line}
          </text>
        </g>
      ))}
    </svg>
  );
}

const CODE = [
  "set P;                      # productos",
  "param b{P};  param k{P};    # beneficio, horas",
  "param K;                    # horas disponibles",
  "var x{P} >= 0;",
  "maximize z: sum{i in P} b[i]*x[i];",
  "s.t. horas: sum{i in P} k[i]*x[i] <= K;",
  "solve;",
  "display x;",
  "data;",
  "set P := A B;",
  "param b := A 3  B 2;  param k := A 2  B 1;",
  "param K := 12;",
  "end;",
];

const OUT_VARS = [
  "   No. Column name  St   Activity   Lower bound   Marginal",
  "   --- -----------  --  ---------   -----------   --------",
  "     1 x            B           4             0",
  "     2 y            B           4             0",
];

const OUT_ROWS = [
  "   No.   Row name   St   Activity     Upper bound   Marginal",
  "   ---   --------   --  ---------     -----------   --------",
  "     1   z          B          20",
  "     2   montaje    NU          8               8          1",
  "     3   maquina    NU         12              12          1",
  "     4   mercado    B           4               6",
];

export default function P08Solver() {
  const pages: NotebookPage[] = [
    { title: "El modelo en GMPL", beats: 2, tutor: { doubts: P08_DOUBTS[0] } },
    { title: "La salida: variables", beats: 2, tutor: { doubts: P08_DOUBTS[1] } },
    { title: "La salida: restricciones", beats: 3, tutor: { doubts: P08_DOUBTS[2] } },
    { title: "Cómo se calcula: leer un informe", tutor: { doubts: P08_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="pcp7-08" title="Resolver con un solver" level={LEVEL7} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; escribir el modelo para el ordenador">El modelo en GMPL</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      GLPK lee los modelos en GMPL (MathProg), muy parecido a la forma implícita: conjuntos (<code>set</code>), parámetros (<code>param</code>),
                      variables (<code>var</code>), objetivo y restricciones (<code>s.t.</code>), cada sentencia acabada en punto y coma.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Los sumatorios se escriben <code>sum{"{i in P}"}</code>, los índices entre corchetes y el «para todo» como dominio de la restricción:{" "}
                      <code>s.t. cap{"{j in M}"}: …</code>. Los datos van aparte, detrás de <code>data;</code>.
                    </p>
                    <Note tone="purple">
                      Errores típicos: falta un «;», usar ≤ en lugar de <code>&lt;=</code>, un índice sin declarar o un parámetro que se usa antes de definirse.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <Console title="modelo.mod" lines={CODE} highlight={beat >= 1 ? [4, 5] : []} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; qué dice el informe de cada variable">La salida: variables</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El modelo de la lección 2 (<M tex={r`\max\ 3x + 2y`} />) resuelto con GLPK. <em>Activity</em> es el valor de cada variable en el óptimo: x = 4, y =
                      4.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <em>Marginal</em> de una variable es su <strong>coste reducido</strong>: cuánto empeoraría el objetivo por cada unidad que se forzase a fabricar
                      de algo que está a 0. Si la variable ya es positiva (B, básica), es 0.
                    </p>
                    <Note tone="blue">Un coste reducido 0 en una variable que vale 0 avisa de que puede haber infinitas soluciones.</Note>
                  </Reveal>
                </div>
                <div>
                  <Console title="Columns (variables)" lines={OUT_VARS} highlight={beat >= 1 ? [2, 3] : []} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; qué dice el informe de cada restricción">La salida: restricciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <em>Activity</em> de una restricción es lo que vale su lado izquierdo en el óptimo. La diferencia con el límite es la <strong>holgura</strong>:
                      el mercado usa 4 de 6, sobran 2.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <em>Marginal</em> es el <strong>precio sombra</strong>: montaje y máquina valen 1 cada una (NU: están en su límite superior). El mercado, con
                      holgura, vale 0: una unidad más de algo que sobra no sirve de nada.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Si el límite de una restricción cambia dentro de su rango, el nuevo óptimo es el viejo más precio sombra por cambio: con 7 horas de montaje,{" "}
                      <M tex={r`z = 20 + 1\cdot(7 - 8) = 19`} />.
                    </p>
                    <Note tone="purple">El rango no aparece en esta tabla: se pide aparte (informe de sensibilidad). Fuera de él, hay que volver a resolver.</Note>
                  </Reveal>
                </div>
                <div>
                  <Console title="Rows (restricciones)" lines={OUT_ROWS} highlight={beat >= 1 ? [3, 4] : beat >= 0 ? [5] : []} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: leer un informe</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: la salida de un solver. Se pide qué significa cada número y qué pasa si cambia un dato.</p>
                <p className="nb-caption">Las preguntas de este tipo están en el test del tema.</p>
              </div>
              <WorkedSteps
                id="pcp7-08-calculo"
                steps={[
                  { tex: r`x_j^*`, reason: "Activity de una columna: el valor de la variable en el óptimo." },
                  { tex: r`\text{holgura} = b_i - \sum_j a_{ij}\,x_j^*`, reason: "Activity de una fila: su lado izquierdo; la holgura es lo que falta hasta el límite." },
                  { tex: r`\lambda_i = \frac{\Delta z}{\Delta b_i}`, reason: "Marginal de una fila: el precio sombra. Es 0 si la restricción tiene holgura." },
                  { tex: r`z' = z^* + \lambda_i\,(b_i' - b_i)`, reason: "Nuevo objetivo si el límite cambia dentro de su rango." },
                  { tex: r`\bar c_j`, reason: "Marginal de una columna: el coste reducido; cuánto empeora z por unidad forzada de una variable que vale 0." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

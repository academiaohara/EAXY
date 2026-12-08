"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Curve, Dot, Ejes } from "../ejercicios/ejes";
import { decimalNumber } from "../format";

/** Física y Química 4.º ESO · 01 La actividad científica · 3. Análisis de datos y ajuste lineal. */

/** Longitud de un muelle (cm) con distintas fuerzas (N): L ≈ 10 + 2 · F, con error de medida. */
export const DATA: [number, number][] = [
  [1, 12.1],
  [2, 13.9],
  [3, 16.2],
  [4, 17.9],
  [5, 20.1],
];
export const BEST = { b: 10, y6: 22 };

type State = { b: number; y6: number; checked: boolean };
const INITIAL: State = { b: 12, y6: 19, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const okB = typeof s.b === "number" && Number.isInteger(s.b) && s.b >= 6 && s.b <= 14;
  const okY = typeof s.y6 === "number" && Number.isInteger(s.y6) && s.y6 >= 14 && s.y6 <= 25;
  return okB && okY ? { b: s.b as number, y6: s.y6 as number, checked: s.checked === true } : INITIAL;
};

/** Pendiente (cm/N) de la recta que pasa por (0, b) y (6, y6). */
export const slope = (b: number, y6: number) => (y6 - b) / 6;

/** Recta de mínimos cuadrados de los datos: y = a · x + b. */
export function leastSquares(data: [number, number][]) {
  const n = data.length;
  const mx = data.reduce((s, [x]) => s + x, 0) / n;
  const my = data.reduce((s, [, y]) => s + y, 0) / n;
  const sxy = data.reduce((s, [x, y]) => s + (x - mx) * (y - my), 0);
  const sxx = data.reduce((s, [x]) => s + (x - mx) ** 2, 0);
  const a = sxy / sxx;
  return { a, b: my - a * mx };
}

/** «L = 10 + 2 · F» o «L ≈ 12 + 1,17 · F» según la pendiente sea exacta o redondeada. */
export function lineText(b: number, y6: number) {
  const n = decimalNumber(slope(b, y6), 2);
  return `L ${n.exact ? "=" : "≈"} ${b} + ${n.plain} · F`;
}

/** Puntos por encima y por debajo de la recta. */
export function sides(b: number, y6: number) {
  const a = slope(b, y6);
  const above = DATA.filter(([x, y]) => y > a * x + b + 1e-9).length;
  return { above, below: DATA.length - above };
}

export function checkFit(b: number, y6: number) {
  if (b === BEST.b && y6 === BEST.y6) return { ok: true, message: "Conseguido: L = 10 + 2 · F. El muelle mide 10 cm sin peso y se alarga 2 cm por cada newton." };
  const s = sides(b, y6);
  const where = s.below === 0 ? "Todos los puntos quedan por encima de la recta." : s.above === 0 ? "Todos los puntos quedan por debajo de la recta." : `Quedan ${s.above} puntos por encima y ${s.below} por debajo, pero la recta se aleja de algunos.`;
  return { ok: false, message: `Tu recta: ${lineText(b, y6)}. ${where} Prolonga los datos hasta F = 0 para leer la ordenada.` };
}

export default function L03AjusteLineal() {
  const [state, setState] = useNotebookState("fq4-03", INITIAL, validate);
  const result = state.checked ? checkFit(state.b, state.y6) : null;
  const solved = result?.ok === true;
  const a = slope(state.b, state.y6);

  const pages: NotebookPage[] = [
    {
      title: "De los datos a la ley",
      beats: 2,
      tutor: {
        say: ["Si los puntos de una gráfica siguen una tendencia lineal, se ajusta una recta y = a · x + b."],
        doubts: [{ id: "extrapolar", label: "¿Puedo usar la recta fuera de los datos?", message: "Dentro del rango (interpolar), sí. Fuera (extrapolar), con cuidado: la ley puede dejar de cumplirse." }],
      },
    },
    {
      title: "Mínimos cuadrados",
      beats: 2,
      tutor: {
        say: ["El mejor ajuste es la recta que hace mínima la suma de los cuadrados de los residuos."],
        doubts: [{ id: "r2", label: "¿Qué es r²?", message: "Un número entre 0 y 1 que dice lo bien que la recta explica los datos: cerca de 1, muy bien." }],
      },
    },
    {
      title: "Ajusta la recta del muelle",
      done: solved,
      tutor: {
        say: ["Estas son las longitudes de un muelle con distintas fuerzas. Ajusta la recta L = L₀ + a · F."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Mueve primero la pendiente para que la recta vaya paralela a los puntos; luego sube o baja la ordenada hasta que pase entre ellos." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-03" title="Análisis de datos y ajuste lineal" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · pendiente y ordenada">De los datos a la ley</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cada pareja (x, y) de la tabla es un punto. Si siguen una recta, se ajusta y = a · x + b.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La pendiente a y la ordenada b suelen tener significado físico: en un muelle, b es la longitud sin peso y a, lo que se alarga por cada newton.</p>
                  </Reveal>
                </div>
                <div>
                  <Ejes x0={0} x1={6} y0={0} y1={25} sx={1} sy={5} label="Longitud del muelle frente a la fuerza">
                    {(ax) => (
                      <>
                        {DATA.map(([x, y]) => (
                          <Dot key={x} a={ax} x={x} y={y} color={C.derivative} />
                        ))}
                        {beat >= 1 && <Curve a={ax} f={(x) => 10 + 2 * x} from={0} to={6} color={C.curve} />}
                        {beat >= 1 && <Dot a={ax} x={0} y={10} color={C.curve} label="b = 10 cm" hollow />}
                        <text x={ax.X(4.6)} y={ax.Y(0) - 8} fontSize={12} fill={C.muted}>
                          F (N)
                        </text>
                        <text x={ax.X(0) + 8} y={ax.Y(24)} fontSize={12} fill={C.muted}>
                          L (cm)
                        </text>
                      </>
                    )}
                  </Ejes>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · residuos">Mínimos cuadrados</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El <strong>residuo</strong> de cada punto es lo que se separa de la recta. Unos quedan por encima y otros por debajo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\text{mejor recta: } \sum (y_i - a x_i - b)^2 \text{ mínima}" />
                    <Note tone="blue">Nunca se unen los puntos: cada uno tiene su error.</Note>
                  </Reveal>
                </div>
                <div>
                  <Ejes x0={0} x1={6} y0={0} y1={25} sx={1} sy={5} label="Residuos de los puntos respecto de la recta">
                    {(ax) => (
                      <>
                        <Curve a={ax} f={(x) => 10 + 2 * x} from={0} to={6} color={C.curve} />
                        {DATA.map(([x, y]) => (
                          <g key={x}>
                            {beat >= 0 && <line x1={ax.X(x)} x2={ax.X(x)} y1={ax.Y(y)} y2={ax.Y(10 + 2 * x)} stroke={C.derivative} strokeWidth={3} />}
                            <Dot a={ax} x={x} y={y} color={C.derivative} />
                          </g>
                        ))}
                      </>
                    )}
                  </Ejes>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Ajusta la recta del muelle</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Estas son las longitudes de un muelle con distintas fuerzas. Ajusta la recta L = L₀ + a · F que mejor los describe.</p>
                <p className="nb-caption">Arrastra arriba o abajo los dos puntos de la recta: el de F = 0 fija L₀ y el de F = 6 N, la pendiente.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <Ejes x0={0} x1={6} y0={0} y1={25} sx={1} sy={5} label="Reto: recta de ajuste de la longitud del muelle">
                  {(ax) => (
                    <>
                      <Curve a={ax} f={(x) => state.b + a * x} from={0} to={6} color={solved ? C.tangent : C.curve} />
                      {DATA.map(([x, y]) => (
                        <Dot key={x} a={ax} x={x} y={y} color={C.derivative} />
                      ))}
                      <text x={ax.X(0.3)} y={ax.Y(24)} fontSize={13} fill={solved ? C.tangent : C.ink}>
                        {lineText(state.b, state.y6)}
                      </text>
                      <DraggablePoint
                        x={ax.X(0)}
                        y={ax.Y(state.b)}
                        label={`Ordenada L₀ = ${state.b} cm`}
                        color={C.curve}
                        step={ax.Y(0) - ax.Y(1)}
                        onMove={(_, py) => {
                          const b = Math.max(6, Math.min(14, Math.round((ax.Y(0) - py) / (ax.Y(0) - ax.Y(1)))));
                          setState((s) => (s.b === b ? s : { ...s, b, checked: false }));
                        }}
                      />
                      <DraggablePoint
                        x={ax.X(6)}
                        y={ax.Y(state.y6)}
                        label={`Recta en F = 6 N: ${state.y6} cm`}
                        color={C.point}
                        step={ax.Y(0) - ax.Y(1)}
                        onMove={(_, py) => {
                          const y6 = Math.max(14, Math.min(25, Math.round((ax.Y(0) - py) / (ax.Y(0) - ax.Y(1)))));
                          setState((s) => (s.y6 === y6 ? s : { ...s, y6, checked: false }));
                        }}
                      />
                    </>
                  )}
                </Ejes>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

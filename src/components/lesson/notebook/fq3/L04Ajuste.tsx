"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Curve, Dot, Ejes } from "../ejercicios/ejes";
import { num } from "../fq2/movimiento";

/** Física y Química 3.º ESO · 01 El trabajo científico · 4. Gráficas, ajuste e informe. */

/** Medidas de un péndulo: longitud L (m) y cuadrado del periodo T² (s²), con su error. */
export const DATA: [number, number][] = [
  [0.2, 0.84],
  [0.4, 1.55],
  [0.6, 2.45],
  [0.8, 3.15],
  [1, 4.05],
];
export const BEST = 4;

type State = { k: number; checked: boolean };
const INITIAL: State = { k: 2.5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.k === "number" && Number.isInteger(s.k * 4) && s.k >= 2 && s.k <= 5;
  return { k: ok ? (s.k as number) : 2.5, checked: s.checked === true };
};

/** Puntos que quedan por encima y por debajo de la recta T² = k · L. */
export function sides(k: number) {
  const above = DATA.filter(([L, t2]) => t2 > k * L + 1e-9).length;
  return { above, below: DATA.length - above };
}

export function checkFit(k: number) {
  const s = sides(k);
  if (k === BEST) return { ok: true, message: "Conseguido: la recta T² = 4 · L pasa entre los puntos, con unos por encima y otros por debajo. Su pendiente es 4 s²/m." };
  if (s.below === 0) return { ok: false, message: `Con pendiente ${num(k)} s²/m los cinco puntos quedan por encima de la recta: tiene que subir.` };
  if (s.above === 0) return { ok: false, message: `Con pendiente ${num(k)} s²/m los cinco puntos quedan por debajo de la recta: tiene que bajar.` };
  return { ok: false, message: `Con pendiente ${num(k)} s²/m quedan ${s.above} puntos por encima y ${s.below} por debajo. Busca la recta que deja los puntos más cerca.` };
}

export default function L04Ajuste() {
  const [state, setState] = useNotebookState("fq3-04", INITIAL, validate);
  const result = state.checked ? checkFit(state.k) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "De la tabla a la gráfica",
      beats: 2,
      tutor: {
        say: ["Los datos se ordenan en una tabla y se dibujan en una gráfica con escala y unidades."],
        doubts: [{ id: "ejes", label: "¿Qué va en cada eje?", message: "La variable independiente (la que cambias) en el horizontal; la dependiente (la que mides) en el vertical." }],
      },
    },
    {
      title: "La recta que mejor se ajusta",
      beats: 2,
      tutor: {
        say: ["Los puntos no caen justo en una línea por el error de medida. Se traza la línea que mejor los ajusta, no se unen uno a uno."],
        doubts: [{ id: "informe", label: "¿Y después de la gráfica?", message: "El informe cierra con las conclusiones: si se cumple la hipótesis y qué fuentes de error han podido influir." }],
      },
    },
    {
      title: "Ajusta la recta",
      done: solved,
      tutor: {
        say: ["Inclina la recta que pasa por el origen hasta que se ajuste lo mejor posible a los cinco puntos."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Una buena recta deja puntos a los dos lados, y todos muy cerca. Fíjate en el último: L = 1 m." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-04" title="Gráficas, ajuste e informe" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · ordenar los datos">De la tabla a la gráfica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cada columna lleva la magnitud y su unidad:</p>
                    <table className="nb-table">
                      <thead>
                        <tr>
                          <th>L (m)</th>
                          {DATA.map(([L]) => (
                            <td key={L}>{num(L)}</td>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th>T² (s²)</th>
                          {DATA.map(([L, t2]) => (
                            <td key={L}>{num(t2)}</td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada pareja es un punto. L va en el eje horizontal y T², en el vertical.</p>
                  </Reveal>
                </div>
                <div>
                  <Ejes x0={0} x1={1.2} y0={0} y1={5} sx={0.2} sy={1} label="Medidas del péndulo: T² frente a L">
                    {(a) => (
                      <>
                        <text x={a.X(1.2) - 4} y={a.Y(0) - 8} textAnchor="end" fontSize={12} fill={C.muted}>
                          L (m)
                        </text>
                        <text x={a.X(0) + 8} y={a.Y(5) + 14} fontSize={12} fill={C.muted}>
                          T² (s²)
                        </text>
                        {beat >= 1 && DATA.map(([L, t2]) => <Dot key={L} a={a} x={L} y={t2} />)}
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
              <PageHeading eyebrow="Explicar · no se unen los puntos">La recta que mejor se ajusta</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Unir los puntos con segmentos copiaría también los errores. La línea de ajuste pasa entre ellos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si es una recta que pasa por el origen, las magnitudes son <strong>directamente proporcionales</strong>. Su pendiente es la constante:</p>
                    <Formula tex="k = \dfrac{\Delta (T^2)}{\Delta L}" />
                    <Note tone="blue">Con la recta se pueden predecir valores que no se han medido.</Note>
                  </Reveal>
                </div>
                <div>
                  <Ejes x0={0} x1={1.2} y0={0} y1={5} sx={0.2} sy={1} label="Puntos unidos frente a recta de ajuste">
                    {(a) => (
                      <>
                        {beat === 0 && <path d={DATA.map(([L, t2], i) => `${i ? "L" : "M"}${a.X(L)},${a.Y(t2)}`).join(" ")} fill="none" stroke={C.derivative} strokeDasharray="5 4" strokeWidth={1.6} />}
                        {beat >= 1 && <Curve a={a} f={(L) => 3 * L} from={0} to={1.2} color={C.muted} dashed />}
                        {DATA.map(([L, t2]) => (
                          <Dot key={L} a={a} x={L} y={t2} />
                        ))}
                        {beat >= 1 && (
                          <text x={a.X(1.18)} y={a.Y(3.6) + 18} textAnchor="end" fontSize={12} fill={C.muted}>
                            todos por encima: mal ajuste
                          </text>
                        )}
                      </>
                    )}
                  </Ejes>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Ajusta la recta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Estas son las medidas de un péndulo. Traza la recta que pasa por el origen y mejor se ajusta a los puntos.</p>
                <p className="nb-caption">Arrastra arriba o abajo el punto de la recta en L = 1 m.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <Ejes x0={0} x1={1.2} y0={0} y1={5} sx={0.2} sy={1} label="Reto: recta de ajuste de las medidas del péndulo">
                  {(a) => (
                    <>
                      <Curve a={a} f={(L) => state.k * L} from={0} to={Math.min(1.2, 5 / state.k)} color={solved ? C.tangent : C.curve} />
                      {DATA.map(([L, t2]) => (
                        <Dot key={L} a={a} x={L} y={t2} color={C.derivative} />
                      ))}
                      <text x={a.X(0) + 8} y={a.Y(5) + 14} fontSize={13} fill={solved ? C.tangent : C.curve}>
                        {`T² = ${num(state.k)} · L`}
                      </text>
                      <DraggablePoint
                        x={a.X(1)}
                        y={a.Y(state.k)}
                        label={`Recta: pendiente ${num(state.k)} s²/m`}
                        color={C.curve}
                        step={a.Y(0) - a.Y(0.25)}
                        onMove={(_, py) => {
                          const per = a.Y(0) - a.Y(1);
                          const k = Math.max(2, Math.min(5, Math.round(((a.Y(0) - py) / per) * 4) / 4));
                          setState((s) => (s.k === k ? s : { k, checked: false }));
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

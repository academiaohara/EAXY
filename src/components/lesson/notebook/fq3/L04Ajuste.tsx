"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { arrowHeadPath, C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Curve, Dot, Ejes, type Axes } from "../ejercicios/ejes";
import { num } from "../fq2/movimiento";
import { Regla } from "./instrumentos";
import { hsub } from "../svg-sub";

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

function AxisHeaders({ a }: { a: Axes }) {
  return (
    <g pointerEvents="none">
      <path d={arrowHeadPath(a.X(1.14), a.Y(0), a.X(1.2), a.Y(0), 6.5)} fill={C.ink} />
      <path d={arrowHeadPath(a.X(0), a.Y(4.75), a.X(0), a.Y(5), 6.5)} fill={C.ink} />
      <text x={a.X(1.2) - 4} y={a.Y(0) - 9} textAnchor="end" fontSize={12} fontWeight={600} fill={C.ink}>
        L (m)
      </text>
      <text x={a.X(0) + 10} y={a.Y(5) + 14} fontSize={12} fontWeight={600} fill={C.ink}>
        {hsub("T² (s²)")}
      </text>
    </g>
  );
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
    <Notebook lessonId="fq3-04" title="Gráficas, ajuste e informe" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; ordenar los datos">De la tabla a la gráfica</PageHeading>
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
                        <AxisHeaders a={a} />
                        <Regla x={a.X(1)} y={a.Y(0.85)} w={62} h={46} opacity={0.85} />
                        {beat >= 1 && (
                          <g pointerEvents="none">
                            <line x1={a.X(0.6)} y1={a.Y(0)} x2={a.X(0.6)} y2={a.Y(2.45)} stroke={C.curve} strokeOpacity={0.5} strokeDasharray="4 4" strokeWidth={1.4} />
                            <line x1={a.X(0)} y1={a.Y(2.45)} x2={a.X(0.6)} y2={a.Y(2.45)} stroke={C.curve} strokeOpacity={0.5} strokeDasharray="4 4" strokeWidth={1.4} />
                            <text x={a.X(0.6) + 10} y={a.Y(2.45) + 14} fontSize={12} fontWeight={600} fill={C.curve}>
                              (0,6 ; 2,45)
                            </text>
                            {DATA.map(([L, t2]) => (
                              <Dot key={L} a={a} x={L} y={t2} />
                            ))}
                          </g>
                        )}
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
              <PageHeading eyebrow="Explicar; no se unen los puntos">La recta que mejor se ajusta</PageHeading>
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
                        <AxisHeaders a={a} />
                        {beat === 0 && (
                          <g pointerEvents="none">
                            <path d={DATA.map(([L, t2], i) => `${i ? "L" : "M"}${a.X(L)},${a.Y(t2)}`).join(" ")} fill="none" stroke={C.derivative} strokeDasharray="5 4" strokeWidth={1.8} />
                            <rect x={a.X(0.42)} y={a.Y(1.0)} width={218} height={32} rx={16} fill={`${C.derivative}14`} stroke={C.derivative} strokeOpacity={0.5} />
                            <text x={a.X(0.42) + 109} y={a.Y(1.0) + 20} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.derivative}>
                              ✗ unir puntos copia el error
                            </text>
                          </g>
                        )}
                        {beat >= 1 && (
                          <g pointerEvents="none">
                            <Regla x={a.X(1.02)} y={a.Y(0.75)} w={54} h={40} opacity={0.85} />
                            <Curve a={a} f={(L) => 3 * L} from={0} to={1.2} color={C.muted} dashed />
                            <text x={a.X(1.18)} y={a.Y(3.55) + 18} textAnchor="end" fontSize={11.5} fill={C.muted}>
                              todos por encima: mal ajuste
                            </text>

                            <Curve a={a} f={(L) => 4 * L} from={0} to={1.2} color={C.curve} />
                            {DATA.map(([L, t2]) => (
                              <line key={`r${L}`} x1={a.X(L)} y1={a.Y(t2)} x2={a.X(L)} y2={a.Y(4 * L)} stroke={C.derivative} strokeOpacity={0.55} strokeWidth={1.5} />
                            ))}

                            {/* Triángulo de pendiente */}
                            <path
                              d={`M${a.X(0.4)},${a.Y(1.6)} H${a.X(0.8)} V${a.Y(3.2)}`}
                              fill="none"
                              stroke={C.tangent}
                              strokeDasharray="4 3"
                              strokeWidth={1.6}
                            />
                            <text x={(a.X(0.4) + a.X(0.8)) / 2} y={a.Y(1.6) + 15} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.tangent}>
                              ΔL
                            </text>
                            <text x={a.X(0.8) + 8} y={(a.Y(1.6) + a.Y(3.2)) / 2 + 4} fontSize={11.5} fontWeight={600} fill={C.tangent}>
                              {hsub("Δ(T²)")}
                            </text>
                          </g>
                        )}
                        {DATA.map(([L, t2]) => (
                          <Dot key={L} a={a} x={L} y={t2} />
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ajusta la recta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Estas son las medidas de un péndulo. Traza la recta que pasa por el origen y mejor se ajusta a los puntos.</p>
                <p className="nb-caption">Mueve el punto azul. Acorta los segmentos verticales y procura que queden medidas a ambos lados de la recta.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <Ejes x0={0} x1={1.2} y0={0} y1={5} sx={0.2} sy={1} interactive label="Reto: recta de ajuste de las medidas del péndulo">
                  {(a) => {
                    const col = solved ? C.tangent : C.curve;
                    const count = sides(state.k);
                    return (
                      <>
                        <AxisHeaders a={a} />
                        <g transform="translate(282 213)" pointerEvents="none">
                          <rect width={152} height={52} rx={9} fill="white" stroke="#bccfdf" />
                          {[count.above, count.below].map((n, i) => (
                            <g key={i} transform={`translate(12 ${16 + i*21})`}>
                              <text y={4} fontSize={12} fill={C.ink}>{i ? "Debajo" : "Encima"}</text>
                              {DATA.map(([L], j) => <circle key={L} cx={60+j*13} r={4.5}
                                fill={j < n ? (i ? C.point : C.derivative) : "#e2e9f2"} />)}
                              <text x={130} y={4} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>{n}</text>
                            </g>
                          ))}
                        </g>
                        <line x1={a.X(1)} y1={a.Y(2)} x2={a.X(1)} y2={a.Y(5)} stroke={C.muted} strokeOpacity={0.3} strokeDasharray="3 4" pointerEvents="none" />
                        {DATA.map(([L, t2]) => (
                          <line
                            key={`res${L}`}
                            x1={a.X(L)}
                            y1={a.Y(t2)}
                            x2={a.X(L)}
                            y2={a.Y(state.k * L)}
                            stroke={t2 > state.k * L ? C.derivative : C.point}
                            strokeOpacity={0.8}
                            strokeWidth={2.2}
                            pointerEvents="none"
                          />
                        ))}
                        <Curve a={a} f={(L) => state.k * L} from={0} to={Math.min(1.2, 5 / state.k)} color={col} />
                        {DATA.map(([L, t2]) => (
                          <Dot key={L} a={a} x={L} y={t2} color={t2 > state.k * L ? C.derivative : C.point} />
                        ))}
                        <g pointerEvents="none">
                          <rect x={a.X(0.06)} y={a.Y(4.45)} width={126} height={28} rx={14} fill={`${col}18`} stroke={col} strokeOpacity={0.5} />
                          <text x={a.X(0.06) + 63} y={a.Y(4.45) + 18} textAnchor="middle" fontSize={13} fontWeight={600} fill={col}>
                            {hsub(`T² = ${num(state.k)} · L`)}
                          </text>
                        </g>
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
                    );
                  }}
                </Ejes>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

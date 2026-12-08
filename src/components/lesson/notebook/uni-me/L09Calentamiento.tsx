"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow, LEVEL, q } from "./dibujo";
import { HEAT, checkL9, es, hottest, tempRise } from "./transformador";

/** Máquinas Eléctricas · Tema 1 · 9. Calentamiento y condiciones de servicio. */

const AMBIENT = 50;
type State = { c: number; checked: boolean };
const INITIAL: State = { c: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const c = typeof s.c === "number" && s.c >= 0.5 && s.c <= 1.3 ? Math.round(s.c * 100) / 100 : 1;
  return { c, checked: s.checked === true };
};

const CLASSES: [string, number][] = [["A", 105], ["E", 120], ["B", 130], ["F", 155], ["H", 180]];

/** Columna de temperaturas: ambiente + calentamiento medio + punto caliente, con la línea de la clase. */
const TY0 = 290;
const K = 1.25; // px por °C
function Column({ x, ambient, rise, limit = HEAT.classLimit }: { x: number; ambient: number; rise: number; limit?: number }) {
  const total = ambient + rise + HEAT.hotSpot;
  const over = total > limit + 1e-9;
  return (
    <g>
      <rect x={x} y={TY0 - ambient * K} width={70} height={ambient * K} fill={`${C.muted}55`} />
      <rect x={x} y={TY0 - (ambient + rise) * K} width={70} height={rise * K} fill={over ? `${C.derivative}aa` : `${C.secant}99`} />
      <rect x={x} y={TY0 - total * K} width={70} height={HEAT.hotSpot * K} fill={over ? C.derivative : C.secant} />
      <line x1={x - 20} x2={x + 90} y1={TY0 - limit * K} y2={TY0 - limit * K} stroke={C.tangent} strokeWidth={2} strokeDasharray="6 4" />
      <text x={x + 96} y={TY0 - limit * K + 4} fontSize={12} fill={C.tangent}>{`clase B: ${limit} °C`}</text>
      <text x={x + 96} y={TY0 - ambient * K / 2 + 4} fontSize={12} fill={C.muted}>{`ambiente ${ambient} °C`}</text>
      <text x={x + 96} y={TY0 - (ambient + rise / 2) * K + 4} fontSize={12} fill={C.secant}>{`calentamiento ${es(rise, 1)} K`}</text>
      <text x={x + 35} y={TY0 - total * K - 8} textAnchor="middle" fontSize={13} fill={over ? C.derivative : C.ink}>{`${es(total, 1)} °C`}</text>
    </g>
  );
}

const X0 = 60;
const X1 = 420;
const cx = (c: number) => X0 + ((c - 0.5) / 0.8) * (X1 - X0);

export default function L09Calentamiento() {
  const [state, setState] = useNotebookState("me1-09", INITIAL, validate);
  const result = state.checked ? checkL9(state.c, AMBIENT) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Lo que limita la potencia es la temperatura", beats: 3 },
    { title: "Ambiente, altitud y sobrecargas", beats: 2 },
    { title: "Refrigeración", beats: 2 },
    { title: "Cómo se calcula: carga admisible" },
    { title: "Reto: un verano de 50 °C", done: solved },
  ];

  return (
    <Notebook lessonId="me1-09" title="Calentamiento" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · el aislamiento manda">Lo que limita la potencia es la temperatura</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La potencia nominal no es un límite eléctrico: es la carga con la que el aislamiento llega a su temperatura máxima. Cada <strong>clase térmica</strong> tiene la suya.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`\theta_{\max} = \theta_{amb} + \Delta\theta + \Delta\theta_{pc}`} />
                    <p>La temperatura del punto más caliente es el ambiente, más el calentamiento medio, más un margen para el punto caliente.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El calentamiento crece con las pérdidas. En un modelo sencillo, en proporción a ellas:</p>
                    <Formula tex={String.raw`\Delta\theta = \Delta\theta_n\,\frac{P_0 + c^2 P_{cc}}{P_0 + P_{cc}}`} />
                    <Note tone="blue">Los valores nominales suponen 40 °C de ambiente y menos de 1 000 m de altitud.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Clases térmicas y temperatura de un transformador de clase B a plena carga">
                    {CLASSES.map(([name, t], k) => (
                      <g key={name}>
                        <rect x={30} y={40 + k * 30} width={(t / 180) * 140} height={20} fill={name === "B" ? `${C.tangent}55` : `${C.muted}33`} />
                        <text x={36} y={55 + k * 30} fontSize={12} fill={C.ink}>{`${name} · ${t} °C`}</text>
                      </g>
                    ))}
                    {beat >= 1 && <Column x={250} ambient={40} rise={tempRise(1)} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · cuándo hay que rebajar la potencia">Ambiente, altitud y sobrecargas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Más ambiente:</strong> queda menos margen para el calentamiento, así que hay que reducir la carga. Con ambiente frío, se puede cargar algo por encima de la nominal.</p>
                    <p><strong>Más de 1 000 m:</strong> el aire es menos denso y refrigera peor; se reduce la potencia aunque el ambiente sea el normal.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Sobrecargas cortas:</strong> la máquina tarda en calentarse (su constante de tiempo térmica es de minutos u horas), así que admite sobrecargas breves sin llegar al límite.</p>
                    <Note tone="red">Cada 6–10 °C por encima de la temperatura de su clase, el aislamiento dura aproximadamente la mitad.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Calentamiento de la máquina tras una sobrecarga">
                    <line x1={60} y1={270} x2={450} y2={270} stroke={C.muted} />
                    <line x1={60} y1={270} x2={60} y2={40} stroke={C.muted} />
                    <text x={450} y={290} textAnchor="end" fontSize={12} fill={C.muted}>tiempo</text>
                    <text x={66} y={40} fontSize={12} fill={C.muted}>temperatura</text>
                    <line x1={60} x2={450} y1={80} y2={80} stroke={C.tangent} strokeDasharray="6 4" />
                    <text x={450} y={72} textAnchor="end" fontSize={12} fill={C.tangent}>límite de la clase</text>
                    <path d={Array.from({ length: 81 }, (_, k) => `${k ? "L" : "M"}${q(60 + k * 4.8)},${q(270 - 150 * (1 - Math.exp(-k / 18)))}`).join(" ")} fill="none" stroke={C.curve} strokeWidth={3} />
                    <text x={440} y={112} textAnchor="end" fontSize={12} fill={C.curve}>carga nominal</text>
                    {beat >= 1 && (
                      <path
                        d={Array.from({ length: 81 }, (_, k) => {
                          const t = k / 18;
                          const target = 270 - 240 * (1 - Math.exp(-t));
                          return `${k ? "L" : "M"}${q(60 + k * 4.8)},${q(target)}`;
                        }).join(" ")}
                        fill="none"
                        stroke={C.derivative}
                        strokeWidth={2.5}
                        strokeDasharray="7 4"
                      />
                    )}
                    {beat >= 1 && <line x1={60 + 4.8 * 14} x2={60 + 4.8 * 14} y1={80} y2={270} stroke={C.derivative} strokeDasharray="3 3" />}
                    {beat >= 1 && <text x={60 + 4.8 * 14 + 6} y={250} fontSize={12} fill={C.derivative}>sobrecarga admisible hasta aquí</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · sacar el calor">Refrigeración</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El calor de las pérdidas hay que sacarlo. En los de aceite se indica con cuatro letras: el refrigerante interior y cómo circula, y el exterior y cómo circula. <strong>ONAN</strong>: aceite y aire, los dos en convección natural.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con ventiladores en los radiadores (<strong>ONAF</strong>) se evacua más calor con el mismo calentamiento, así que admite más corriente. Por eso una misma máquina puede llevar dos potencias en placa: la de ONAN y otra mayor con la ventilación forzada.</p>
                    <Note tone="red">Si la ventilación forzada falla, hay que bajar a la potencia de refrigeración natural o se pasa de la temperatura de su clase.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuba con radiadores y, después, ventiladores">
                    <rect x={90} y={70} width={150} height={180} rx={6} fill="#f1efe6" stroke={C.ink} strokeWidth={2} />
                    <text x={165} y={165} textAnchor="middle" fontSize={13} fill={C.muted}>aceite</text>
                    {[0, 1, 2, 3, 4, 5].map((k) => (
                      <rect key={k} x={262 + k * 16} y={86} width={9} height={148} rx={3} fill="#fffef7" stroke={C.curve} strokeWidth={1.5} />
                    ))}
                    <line x1={240} y1={96} x2={262} y2={96} stroke={C.curve} strokeWidth={2} />
                    <line x1={240} y1={224} x2={262} y2={224} stroke={C.curve} strokeWidth={2} />
                    <text x={305} y={60} textAnchor="middle" fontSize={13} fill={C.curve}>radiadores</text>
                    {beat >= 1 && (
                      <g>
                        {[0, 1].map((k) => (
                          <g key={k}>
                            <circle cx={285 + k * 48} cy={270} r={16} fill="none" stroke={C.tangent} strokeWidth={2} />
                            <path d={`M${285 + k * 48},${270} l10,-10 M${285 + k * 48},${270} l-10,-10 M${285 + k * 48},${270} l0,14`} stroke={C.tangent} strokeWidth={2} />
                            <Arrow x1={285 + k * 48} y1={250} x2={285 + k * 48} y2={200} color={C.tangent} />
                          </g>
                        ))}
                        <text x={400} y={275} fontSize={13} fill={C.tangent}>ONAF</text>
                      </g>
                    )}
                    <text x={165} y={290} textAnchor="middle" fontSize={13} fill={C.ink}>{beat >= 1 ? "más calor fuera: más potencia" : "ONAN"}</text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: carga admisible</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: clase térmica, calentamiento nominal y del punto caliente, pérdidas y temperatura ambiente (o altitud). Se pide la carga que admite.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me1-09-calculo"
                  steps={[
                    { tex: String.raw`\Delta\theta_{adm} = \theta_{clase} - \theta_{amb} - \Delta\theta_{pc}`, reason: "Margen de calentamiento: la temperatura de la clase menos el ambiente y el exceso del punto caliente." },
                    { tex: String.raw`\Delta\theta = \Delta\theta_n\,\frac{P_0 + c^2 P_{cc}}{P_0 + P_{cc}}`, reason: "El calentamiento es proporcional a las pérdidas totales." },
                    { tex: String.raw`\Delta\theta \le \Delta\theta_{adm} \;\Rightarrow\; c_{\max}`, reason: "Se despeja el índice de carga máximo." },
                    { tex: String.raw`S_{adm} = c_{\max}\,S_n`, reason: "Potencia que admite en esas condiciones." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: un verano de 50 °C</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El mismo transformador de clase B está en una caseta que llega a 50 °C. Lleva su carga a la máxima que puede dar sin pasar de la temperatura de su clase.</p>
                <p className="nb-caption">Arrastra el punto del índice de carga.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: temperatura del punto caliente según la carga">
                  <g transform="translate(-160 -20)">
                    <Column x={250} ambient={AMBIENT} rise={tempRise(state.c)} />
                  </g>
                  <line x1={X0} x2={X1} y1={300} y2={300} stroke={C.muted} strokeWidth={2} />
                  <text x={X0 - 8} y={304} textAnchor="end" fontSize={12} fill={C.ink}>c</text>
                  <text x={X1 + 8} y={304} fontSize={13} fill={solved ? C.tangent : hottest(state.c, AMBIENT) > HEAT.classLimit ? C.derivative : C.point}>{es(state.c, 2)}</text>
                  <DraggablePoint
                    x={cx(state.c)}
                    y={300}
                    label={`índice de carga: ${es(state.c, 2)}`}
                    color={C.point}
                    step={(X1 - X0) / 80}
                    onMove={(mx) => {
                      const c = Math.max(0.5, Math.min(1.3, Math.round(0.5 * 100 + ((mx - X0) / (X1 - X0)) * 80) / 100));
                      setState((s) => (s.c === c ? s : { c, checked: false }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

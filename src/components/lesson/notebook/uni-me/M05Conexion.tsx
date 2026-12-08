"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Bar, Toggle } from "./dibujo";
import { Connection } from "./L06Trifasico";
import { LEVEL3 } from "./motor";
import { checkM5, type Conn } from "./asincrona";

/** Máquinas Eléctricas · Tema 3 · 5. Estrella, triángulo, arranque y cambios de placa. */

type State = { start: Conn; run: Conn; checked: boolean };
const INITIAL: State = { start: "D", run: "Y", checked: false };
const conn = (v: unknown, d: Conn): Conn => (v === "Y" || v === "D" ? v : d);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { start: conn(s.start, "D"), run: conn(s.run, "Y"), checked: s.checked === true };
};
const NAME: Record<Conn, string> = { Y: "estrella", D: "triángulo" };

export default function M05Conexion() {
  const [state, setState] = useNotebookState("me3-05", INITIAL, validate);
  const result = state.checked ? checkM5(state.start, state.run) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));
  /** Corriente y par de arranque relativos al arranque directo en triángulo. */
  const startShare = state.start === "Y" ? 1 / 3 : 1;
  /** Tensión de cada bobina en marcha, relativa a sus 400 V. */
  const runShare = state.run === "D" ? 1 : 1 / Math.sqrt(3);

  const pages: NotebookPage[] = [
    { title: "Dos tensiones en la placa", beats: 2 },
    { title: "Arranque estrella-triángulo", beats: 2 },
    { title: "Otros cambios de placa", beats: 3 },
    { title: "Cómo se calcula: arranque directo y estrella-triángulo" },
    { title: "Reto: conecta el motor", done: solved },
  ];

  return (
    <Notebook lessonId="me3-05" title="Estrella, triángulo y arranque" level={LEVEL3} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · cada bobina tiene su tensión">Dos tensiones en la placa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una placa «230/400 V» significa que cada bobina está hecha para 230 V. En triángulo recibe la tensión de línea; en estrella, la de línea entre √3.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Así que en una red de 400 V ese motor va en estrella, y uno de «400/690 V» va en triángulo. La conexión se elige para que cada bobina reciba la tensión menor de la placa.</p>
                    <Note tone="blue">La potencia, el par y la velocidad son los mismos con las dos conexiones bien elegidas: solo cambia cómo se reparte la tensión.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Conexiones en estrella y en triángulo">
                    <Connection cx={130} cy={150} kind="Y" color={C.curve} />
                    <text x={130} y={250} textAnchor="middle" fontSize={13} fill={C.curve}>estrella: 400/√3 ≈ 231 V</text>
                    {beat >= 1 && <Connection cx={350} cy={150} kind="D" color={C.tangent} />}
                    {beat >= 1 && <text x={350} y={250} textAnchor="middle" fontSize={13} fill={C.tangent}>triángulo: 400 V</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · arrancar con menos corriente">Arranque estrella-triángulo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si el motor trabaja en triángulo, se puede arrancar en estrella: cada bobina recibe √3 veces menos tensión.</p>
                    <Formula tex={String.raw`I_{a,Y} = \frac{I_{a,\Delta}}{3},\qquad M_{a,Y} = \frac{M_{a,\Delta}}{3}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La corriente de línea cae a un tercio; el par también, porque va con el cuadrado de la tensión. Cuando el motor se acerca a su velocidad, se pasa a triángulo.</p>
                    <Note tone="red">Solo sirve si la carga pide en el arranque menos de un tercio del par de arranque directo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Corriente y par de arranque en estrella y en triángulo">
                    <Bar x={150} y={90} w={220} value={1} max={1} color={C.derivative} label="corriente, Δ" text="100 %" />
                    <Bar x={150} y={130} w={220} value={1} max={1} color={C.curve} label="par, Δ" text="100 %" />
                    {beat >= 1 && <Bar x={150} y={190} w={220} value={1 / 3} max={1} color={C.derivative} label="corriente, Y" text="33 %" />}
                    {beat >= 1 && <Bar x={150} y={230} w={220} value={1 / 3} max={1} color={C.curve} label="par, Y" text="33 %" />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · lo que también sale en los problemas">Otros cambios de placa</PageHeading>
              <Reveal at={0} beat={beat}>
                <p><strong>De 60 Hz a 50 Hz con el mismo flujo.</strong> El flujo va con U/f: hay que bajar la tensión en la misma proporción (× 5/6). La velocidad y la potencia también bajan a 5/6; el par y la corriente nominales no cambian.</p>
              </Reveal>
              <Reveal at={1} beat={beat}>
                <p><strong>Más entrehierro.</strong> El aire es lo que más cuesta magnetizar: con más entrehierro hace falta más corriente magnetizante, sube la corriente de vacío y empeora el factor de potencia.</p>
              </Reveal>
              <Reveal at={2} beat={beat}>
                <p><strong>Cambio de sentido.</strong> Basta con intercambiar dos fases cualesquiera: el campo giratorio cambia de sentido.</p>
                <Note tone="purple">Con la placa de un motor, su corriente a media carga se estima con la potencia útil, el rendimiento y el factor de potencia de ese punto, que el catálogo da aparte.</Note>
              </Reveal>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: arranque directo y estrella-triángulo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: placa del motor (potencia, tensiones, velocidad, corriente) y relaciones de arranque del catálogo; par que pide la carga. Se comparan los arranques.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me3-05-calculo"
                  steps={[
                    { tex: String.raw`M_n = \frac{P_n}{2\pi\,n_n/60}`, reason: "Par nominal desde la placa." },
                    { tex: String.raw`I_{a} = k_I\,I_n,\quad M_a = k_M\,M_n`, reason: "Arranque directo: k_I y k_M son las relaciones I_a/I_n y M_a/M_n del catálogo." },
                    { tex: String.raw`I_{aY} = \frac{I_{a\Delta}}{3},\quad M_{aY} = \frac{M_{a\Delta}}{3}`, reason: "En estrella cada bobina tiene √3 menos tensión: la corriente de línea y el par bajan a un tercio." },
                    { tex: String.raw`M_{aY} > M_{carga}`, reason: "Se puede arrancar en estrella si ese par sigue venciendo al de la carga." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: conecta el motor</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El motor del ejemplo, de 400/690 V, se instala en una red de 400 V con un arrancador estrella-triángulo. Elige cómo arranca y cómo trabaja.</p>
                <p className="nb-caption">Pulsa sobre cada esquema para cambiar su conexión.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: conexión de arranque y de marcha">
                  <text x={120} y={30} textAnchor="middle" fontSize={13} fill={C.ink}>arranque</text>
                  <Connection cx={120} cy={110} kind={state.start} color={C.curve} />
                  <Toggle x={40} y={180} w={160} label={`arranque en ${NAME[state.start]}`} on color={C.curve} onPress={() => set({ start: state.start === "Y" ? "D" : "Y" })} />
                  <text x={360} y={30} textAnchor="middle" fontSize={13} fill={C.ink}>marcha</text>
                  <Connection cx={360} cy={110} kind={state.run} color={C.tangent} />
                  <Toggle x={280} y={180} w={160} label={`marcha en ${NAME[state.run]}`} on color={C.tangent} onPress={() => set({ run: state.run === "Y" ? "D" : "Y" })} />
                  <Bar x={190} y={240} w={180} value={startShare} max={1} color={C.derivative} label="corriente al arrancar" text={startShare < 1 ? "1/3" : "directa"} />
                  <Bar x={190} y={272} w={180} value={runShare} max={1} color={runShare < 1 ? C.derivative : C.tangent} label="tensión por bobina" text={runShare < 1 ? "231 V" : "400 V"} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

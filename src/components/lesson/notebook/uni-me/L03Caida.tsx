"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { LEVEL } from "./dibujo";
import {
  FerrantiCurveFigure,
  KappTriangleFigure,
  LeakageFluxFigure,
  ZeroDropChallengeFigure,
} from "./L03CaidaFiguras";
import { L03_DOUBTS } from "./tema1-dudas";
import { checkL3, voltageDrop } from "./transformador";

/** Máquinas Eléctricas · Tema 1 · 3. Caída de tensión y efecto Ferranti. */

type State = { phi: number; checked: boolean };
const INITIAL: State = { phi: 37, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const phi = typeof s.phi === "number" && Number.isInteger(s.phi) && s.phi >= -90 && s.phi <= 90 ? s.phi : 37;
  return { phi, checked: s.checked === true };
};

export default function L03Caida() {
  const [state, setState] = useNotebookState("me1-03", INITIAL, validate);
  const result = state.checked ? checkL3(state.phi) : null;
  const solved = result?.ok === true;
  const du = voltageDrop(1, state.phi);
  const u2 = 400 * (1 - du / 100);

  const pages: NotebookPage[] = [
    { title: "El triángulo de Kapp", beats: 3, tutor: { doubts: L03_DOUBTS[0] } },
    { title: "Carga capacitiva: efecto Ferranti", beats: 2, tutor: { doubts: L03_DOUBTS[1] } },
    { title: "El flujo de dispersión", beats: 2, tutor: { doubts: L03_DOUBTS[2] } },
    { title: "Cómo se calcula: tensión en carga", tutor: { doubts: L03_DOUBTS[3] } },
    { title: "Reto: sin caída a plena carga", done: solved, tutor: { doubts: L03_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="me1-03" title="Caída de tensión y efecto Ferranti" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; por qué baja la tensión en carga">El triángulo de Kapp</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con carga, la corriente atraviesa R<sub>cc</sub> y X<sub>cc</sub>. Dibujamos U′₂ sobre el eje y la corriente retrasada un ángulo φ (carga inductiva).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><M tex={String.raw`R_{cc}\,I`} /> va en la dirección de la corriente y <M tex={String.raw`X_{cc}\,I`} />, 90° por delante. Juntas forman el triángulo de Kapp.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>U₁ es la suma. Como el triángulo es pequeño, la diferencia de módulos es su proyección sobre el eje:</p>
                    <Formula tex={String.raw`\Delta u \approx c\,(\varepsilon_{Rcc}\cos\varphi + \varepsilon_{Xcc}\sin\varphi)`} />
                    <p>con <M tex={String.raw`c = I/I_n`} />, el índice de carga.</p>
                  </Reveal>
                </div>
                <div>
                  <KappTriangleFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuando la tensión sube en carga">Carga capacitiva: efecto Ferranti</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con carga capacitiva la corriente va adelantada: sen φ es negativo y el término de la reactancia resta.</p>
                    <Formula tex={String.raw`\Delta u \approx c\,(\varepsilon_{Rcc}\cos\varphi - \varepsilon_{Xcc}\,|\sin\varphi|)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si ese término gana, Δu es negativa: el secundario en carga da <strong>más</strong> tensión que en vacío. Es el efecto Ferranti.</p>
                    <Note tone="red">Pasa, por ejemplo, con baterías de condensadores conectadas cuando hay poca carga.</Note>
                  </Reveal>
                </div>
                <div>
                  <FerrantiCurveFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; de dónde sale la reactancia de cortocircuito">El flujo de dispersión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>No todo el flujo que crea un devanado pasa por el otro: una parte se cierra por el aire alrededor de sus propias espiras. Es el <strong>flujo de dispersión</strong>, y se comporta como una reactancia en serie con cada devanado.</p>
                    <Formula tex={String.raw`X_{cc} = X_1 + X_2'`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Más dispersión es más X<sub>cc</sub>: más caída de tensión en carga, pero menos corriente de cortocircuito. Por eso ε<sub>cc</sub> no se hace ni muy pequeña (el cortocircuito sería destructivo) ni muy grande (la tensión caería demasiado).</p>
                    <Note tone="blue">La dispersión limita la corriente de cortocircuito; el flujo común, el del núcleo, no influye en ella.</Note>
                  </Reveal>
                </div>
                <div>
                  <LeakageFluxFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: tensión en carga</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: tensiones de cortocircuito relativas, potencia de la carga y su factor de potencia. Se pide la tensión en el secundario o la que hay que dar en el primario.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me1-03-calculo"
                  steps={[
                    { tex: String.raw`c = \frac{S}{S_n}`, reason: "Índice de carga: la fracción de la potencia nominal que se entrega." },
                    { tex: String.raw`\Delta u = c\,(\varepsilon_{Rcc}\cos\varphi + \varepsilon_{Xcc}\sin\varphi)`, reason: "Caída relativa con el triángulo de Kapp, para carga inductiva." },
                    { tex: String.raw`\Delta u = c\,(\varepsilon_{Rcc}\cos\varphi - \varepsilon_{Xcc}\sin\varphi)`, reason: "Con carga capacitiva el término de la reactancia resta; si gana, la caída sale negativa." },
                    { tex: String.raw`U_2 = U_{20}\,(1 - \Delta u)`, reason: "Tensión en carga. Con caída negativa sube por encima de la de vacío: efecto Ferranti." },
                    { tex: String.raw`U_1 = U_{1n}\,(1 + \Delta u)`, reason: "Si se pide la tensión nominal en la carga, el primario tiene que compensar la caída." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: sin caída a plena carga</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El mismo transformador funciona a plena carga (<M tex="c = 1" />). Gira la corriente hasta que el secundario dé exactamente los 400 V de vacío.</p>
                <p className="nb-caption">Arrastra la punta de la corriente I. Con ángulo positivo la carga es inductiva; con negativo, capacitiva.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <ZeroDropChallengeFigure
                  phi={state.phi}
                  du={du}
                  u2={u2}
                  solved={solved}
                  onChangePhi={(phi) => setState((s) => (s.phi === phi ? s : { phi, checked: false }))}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

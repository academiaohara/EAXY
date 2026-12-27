"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { LEVEL } from "./dibujo";
import { L01_DOUBTS } from "./tema1-dudas";
import {
  AirVsIronCoreFigure,
  InrushCurrentFigure,
  SaturationKneeFigure,
  TapChallengeFigure,
  TransformerPrincipleFigure,
} from "./L01FlujoFiguras";
import { L1, checkL1, l1FluxRatio, l1NoLoadCurrent, l1Secondary } from "./transformador";

/** Máquinas Eléctricas · Tema 1 · 1. Flujo, tensión y espiras. */

type State = { n1: number; checked: boolean };
const INITIAL: State = { n1: 600, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    n1: (L1.taps as readonly number[]).includes(s.n1 as number) ? (s.n1 as number) : 600,
    checked: s.checked === true,
  };
};

export default function L01Flujo() {
  const [state, setState] = useNotebookState("me1-01", INITIAL, validate);
  const result = state.checked ? checkL1(state.n1) : null;
  const solved = result?.ok === true;
  const ratio = l1FluxRatio(state.n1);
  const i0 = l1NoLoadCurrent(ratio);
  const u2 = l1Secondary(state.n1);

  const pages: NotebookPage[] = [
    { title: "La tensión fija el flujo", beats: 3, tutor: { doubts: L01_DOUBTS[0] } },
    { title: "El codo de saturación", beats: 2, tutor: { doubts: L01_DOUBTS[1] } },
    { title: "Por qué el núcleo es de hierro", beats: 2, tutor: { doubts: L01_DOUBTS[2] } },
    { title: "La corriente de conexión", beats: 2, tutor: { doubts: L01_DOUBTS[3] } },
    { title: "Cómo se calcula: flujo y espiras", tutor: { doubts: L01_DOUBTS[4] } },
    { title: "Reto: elige la toma", done: solved, tutor: { doubts: L01_DOUBTS[5] } },
  ];

  const pick = (n1: number) => setState({ n1, checked: false });

  return (
    <Notebook lessonId="me1-01" title="Flujo, tensión y espiras" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; de la tensión al flujo y del flujo a la tensión">La tensión fija el flujo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Al conectar el primario a una tensión alterna U₁, por él circula la corriente justa para crear un flujo Φ que, al variar, induce en sus espiras una tensión igual a U₁.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`U_1 \approx 4{,}44\, f\, N_1\, \Phi_{\max}`} />
                    <p>Es decir, el flujo lo impone la tensión, no la carga:</p>
                    <Formula tex={String.raw`\Phi_{\max} = \frac{U_1}{4{,}44\, f\, N_1}`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El mismo flujo atraviesa el secundario, así que cada espira tiene la misma tensión en los dos devanados; ese cociente es la <strong>relación de transformación</strong> (r<sub>t</sub>):</p>
                    <Formula tex={String.raw`\frac{U_1}{U_2} = \frac{N_1}{N_2} = r_t`} />
                  </Reveal>
                </div>
                <div>
                  <TransformerPrincipleFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; por qué no se sube la tensión sin más">El codo de saturación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El núcleo se diseña para trabajar justo antes del codo de su curva B–H. Hasta ahí, la corriente magnetizante crece en proporción al flujo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si el flujo sube por encima del nominal (más tensión, menos espiras o menos frecuencia), el núcleo se satura: para un poco más de flujo hace falta mucha más corriente de vacío, y además deformada.</p>
                    <Note tone="red">Un 5 % más de flujo puede doblar la corriente de vacío.</Note>
                  </Reveal>
                </div>
                <div>
                  <SaturationKneeFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; el material del núcleo">Por qué el núcleo es de hierro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El núcleo es de chapa de acero al silicio, un material <strong>ferromagnético</strong>: su permeabilidad es miles de veces la del aire. Para crear el flujo que impone la tensión basta una corriente magnetizante muy pequeña.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Además, el hierro guía el flujo: casi todo recorre el núcleo y abraza los dos devanados. Sin él, la mayor parte del flujo se cerraría por el aire sin llegar al secundario.</p>
                    <Note tone="blue">La chapa va laminada y aislada para frenar las corrientes de Foucault; y con grano orientado, para trabajar con más inducción antes del codo.</Note>
                  </Reveal>
                </div>
                <div>
                  <AirVsIronCoreFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar; lo que pasa al cerrar el interruptor">La corriente de conexión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Al conectar el transformador en vacío, el flujo no empieza en su régimen. Si se cierra cuando la tensión pasa por cero, el flujo parte del que quedó en el núcleo al desconectarlo (<strong>flujo remanente</strong>, Φ<sub>r</sub>) y medio ciclo después llega a casi 2·Φ<sub>máx</sub> + Φ<sub>r</sub>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Ese flujo está muy por encima del codo: el núcleo se satura y la <strong>corriente de conexión</strong> llega a ser varias veces la nominal, con picos solo en un sentido. Se amortigua en décimas de segundo o pocos segundos.</p>
                    <Note tone="blue">Depende del instante de cierre y del remanente, no de la carga. No es una avería: las protecciones tienen que dejarla pasar.</Note>
                  </Reveal>
                </div>
                <div>
                  <InrushCurrentFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 4)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: flujo y espiras</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos habituales: tensiones nominales, frecuencia, espiras de un devanado y sección del núcleo. Se pide el flujo, la inducción o las espiras del otro devanado.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me1-01-calculo"
                  steps={[
                    { tex: String.raw`\Phi_{\max} = \frac{U_1}{4{,}44\, f\, N_1}`, reason: "El flujo máximo sale de la tensión del primario, la frecuencia y sus espiras. No depende de la carga." },
                    { tex: String.raw`B_{\max} = \frac{\Phi_{\max}}{S_{Fe}}`, reason: "La inducción es el flujo entre la sección neta de hierro. Se compara con el codo de la chapa para ver si satura." },
                    { tex: String.raw`N_2 = N_1\,\frac{U_2}{U_1}`, reason: "Los dos devanados tienen la misma tensión por espira." },
                    { tex: String.raw`U_2 = N_2\,\frac{U_1}{N_1}`, reason: "Las espiras son enteras: se redondea N₂ hacia arriba y se recalcula la tensión que da de verdad." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: elige la toma</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un transformador de 6 kV/230 V (600 espiras y 23 espiras) se instala en una red que da 6,3 kV. Elige la toma del primario para que el secundario dé 230 V sin que el núcleo pase de su flujo nominal.</p>
                <p className="nb-caption">Pulsa un contacto del primario para conectar ahí la red.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <TapChallengeFigure
                  n1={state.n1}
                  ratio={ratio}
                  i0={i0}
                  u2={u2}
                  solved={solved}
                  onPick={pick}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

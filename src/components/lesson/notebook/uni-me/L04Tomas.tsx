"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { LEVEL } from "./dibujo";
import { TapChangerChallengeFigure, TapPrincipleFigure } from "./L04TomasFiguras";
import { L04_DOUBTS } from "./tema1-dudas";
import { L4, checkL4, l4Load, l4NoLoad } from "./transformador";

/** Máquinas Eléctricas · Tema 1 · 4. Tomas de regulación. */

type State = { tap: number; checked: boolean };
const INITIAL: State = { tap: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    tap: (L4.taps as readonly number[]).includes(s.tap as number) ? (s.tap as number) : 0,
    checked: s.checked === true,
  };
};

export default function L04Tomas() {
  const [state, setState] = useNotebookState("me1-04", INITIAL, validate);
  const result = state.checked ? checkL4(state.tap) : null;
  const solved = result?.ok === true;
  const u0 = l4NoLoad(state.tap);
  const u = l4Load(state.tap);

  const pages: NotebookPage[] = [
    { title: "Cambiar espiras para corregir la tensión", beats: 2, tutor: { doubts: L04_DOUBTS[0] } },
    { title: "Cómo se calcula: toma y corriente", tutor: { doubts: L04_DOUBTS[1] } },
    { title: "Reto: 400 V en la carga", done: solved, tutor: { doubts: L04_DOUBTS[2] } },
  ];

  return (
    <Notebook lessonId="me1-04" title="Tomas de regulación" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; las tomas cambian la relación de transformación">Cambiar espiras para corregir la tensión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El devanado de alta lleva <strong>varias salidas (tomas)</strong>, normalmente a ±2,5 % y ±5 % de sus espiras. Se eligen con el transformador sin tensión.</p>
                    <Formula tex={String.raw`U_{20} = U_1\,\frac{N_2}{N_1\,(1 + t)}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si la red da más tensión de la nominal, se usa <strong>una toma positiva (más espiras en alta)</strong>: baja la tensión del secundario y el flujo no se pasa del nominal.</p>
                    <Note tone="blue">Toma positiva → menos tensión en baja. Toma negativa → más tensión en baja.</Note>
                  </Reveal>
                </div>
                <div>
                  <TapPrincipleFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
      <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: toma y corriente</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: tensiones nominales, tomas disponibles y tensión real de la red. Se pide la toma y, a veces, la corriente con una carga.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me1-04-calculo"
                  steps={[
                    { tex: String.raw`1 + t = \frac{U_{red}}{U_{1n}}`, reason: "La toma ideal es la que adapta las espiras de alta a la tensión real de la red." },
                    { tex: String.raw`U_{20} = U_{red}\,\frac{U_{2n}}{U_{1n}\,(1 + t)}`, reason: "Se prueban las tomas existentes más cercanas y se elige la que deja el secundario más cerca de su tensión." },
                    { tex: String.raw`U_2 = U_{20}\,(1 - \Delta u)`, reason: "Si la tensión pedida es con carga, se descuenta la caída de tensión." },
                    { tex: String.raw`I_2 = \frac{P}{U_2\cos\varphi},\quad I_1 = I_2\,\frac{U_{20}}{U_{red}}`, reason: "Despreciando pérdidas, la potencia es la misma en los dos lados." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: 400 V en la carga</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un transformador de 20 kV/400 V está en una red que da 21 kV. Con la carga habitual, su caída de tensión es del 3 %. Elige la toma para que la carga reciba 400 V ± 1 %.</p>
                <p className="nb-caption">Pulsa un contacto del conmutador de tomas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <TapChangerChallengeFigure
                  tap={state.tap}
                  u0={u0}
                  u={u}
                  solved={solved}
                  onPick={(tap) => setState({ tap, checked: false })}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

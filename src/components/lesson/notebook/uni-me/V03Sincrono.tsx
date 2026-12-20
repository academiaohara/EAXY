"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { LEVEL5, V53, checkV3, v53Ey, v53I, v53Q } from "./motores2";
import { V03_DOUBTS } from "./tema5-dudas";
import {
  NoSelfStartFigure,
  SyncMotorQChallengeFigure,
  SyncMotorV03PhasorFigure,
  VCurvesFigure,
} from "./tema5-figuras";

/** Máquinas Eléctricas · Tema 5 · 3. Motor síncrono en la red: P, δ, Q y curvas en V. */

type State = { ex: number; checked: boolean };
const INITIAL: State = { ex: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.ex === "number" && s.ex >= V53.min && s.ex <= V53.max ? { ex: s.ex, checked: s.checked === true } : INITIAL;
};

export default function V03Sincrono() {
  const [state, setState] = useNotebookState("me5-03", INITIAL, validate);
  const result = state.checked ? checkV3(state.ex) : null;
  const solved = result?.ok === true;
  const qv = v53Q(state.ex);
  const e = Math.hypot(state.ex, v53Ey);
  const delta = (Math.atan2(v53Ey, state.ex) * 180) / Math.PI;

  const pages: NotebookPage[] = [
    { title: "El motor síncrono en la red", beats: 2, tutor: { doubts: V03_DOUBTS[0] } },
    { title: "La excitación decide la reactiva", beats: 2, tutor: { doubts: V03_DOUBTS[1] } },
    { title: "Por qué no arranca solo", beats: 2, tutor: { doubts: V03_DOUBTS[2] } },
    { title: "Cómo se calcula: el motor síncrono en la red", tutor: { doubts: V03_DOUBTS[3] } },
    { title: "Reto: que ceda reactiva", done: solved, tutor: { doubts: V03_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="me5-03" title="Motor síncrono" level={LEVEL5} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; la misma máquina, el eje al revés">El motor síncrono en la red</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Conectado a una red de frecuencia fija, el rotor gira exactamente a la velocidad del campo, cargue lo que cargue. Si la carga del eje pide más par, E₀ se retrasa más respecto a U.</p>
                    <Formula tex={String.raw`n = \frac{60\,f}{p},\qquad P = -\frac{E_0\,U}{X_s}\sin\delta\quad(\delta < 0)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La potencia absorbida fija la altura de la punta de E₀, por debajo del eje: <M tex={String.raw`jX\cdot I`} /> tiene que bajar hasta ahí. Como en el generador, el límite está en <M tex={String.raw`\delta = -90^\circ`} />.</p>
                    <Note tone="red">No arranca solo: se lleva cerca del sincronismo con una jaula de arranque o un variador y luego se excita.</Note>
                  </Reveal>
                </div>
                <div>
                  <SyncMotorV03PhasorFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; curvas en V">La excitación decide la reactiva</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con la carga fija, la excitación mueve la punta de E₀ en horizontal. La reactiva que cede depende de cuánto pasa <M tex={String.raw`E_0\cos\delta`} /> de U.</p>
                    <Formula tex={String.raw`Q = \frac{E_0\,U\cos\delta - U^2}{X_s}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La corriente es mínima con factor de potencia unidad. Subexcitado absorbe reactiva (inductivo); sobreexcitado la cede (capacitivo). Al dibujar |I| frente a E₀ salen las <strong>curvas en V</strong>.</p>
                  </Reveal>
                </div>
                <div>
                  <VCurvesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; par medio nulo con el rotor parado">Por qué no arranca solo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con el rotor parado y excitado, el campo del estátor pasa por delante de sus polos a la velocidad de sincronismo: medio ciclo los empuja hacia un lado y medio ciclo hacia el otro. El par medio es nulo y el rotor, con su inercia, solo vibra.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Hay que llevarlo cerca del sincronismo: como motor de inducción, con la jaula amortiguadora y sin excitar; con un variador que sube la frecuencia desde cero; o con un motor auxiliar. Cerca del sincronismo se excita y el rotor se engancha al campo.</p>
                    <Note tone="blue">Durante el arranque asíncrono el devanado de excitación se cierra sobre una resistencia: abierto, el campo giratorio induciría en él una tensión peligrosa.</Note>
                  </Reveal>
                </div>
                <div>
                  <NoSelfStartFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: el motor síncrono en la red</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: tensión de red, reactancia síncrona, potencia absorbida y excitación. Se piden el ángulo, la reactiva, la corriente y el factor de potencia.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me5-03-calculo"
                  steps={[
                    { tex: String.raw`\sin\delta = -\frac{P\,X_s}{E_0\,U}`, reason: "Como motor la potencia se absorbe: el ángulo de carga es negativo." },
                    { tex: String.raw`Q = \frac{E_0\,U\cos\delta - U^2}{X_s}`, reason: "Q positiva: cede reactiva (sobreexcitado). Negativa: la absorbe." },
                    { tex: String.raw`I = \frac{\sqrt{P^2 + Q^2}}{U},\quad \cos\varphi = \frac{P}{\sqrt{P^2 + Q^2}}`, reason: "Corriente y factor de potencia: capacitivo si cede reactiva." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: que ceda reactiva</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un motor síncrono con <M tex="X_s = 1{,}2" /> p.u. absorbe <M tex="P = 0{,}6" /> de una red de 1 p.u. Ajusta la excitación para que ceda a la red <M tex="Q = 0{,}3" />.</p>
                <p className="nb-caption">Arrastra la punta de E₀ sobre la recta de potencia constante.</p>
                <p className="nb-caption">{`E₀ ${plainRelation(e, 3)}; δ ${plainRelation(delta, 1)}° · Q ${plainRelation(qv, 3)}; |I| ${plainRelation(v53I(state.ex), 3)}`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <SyncMotorQChallengeFigure
                  ex={state.ex}
                  solved={solved}
                  onChangeEx={(ex) => setState((s) => (s.ex === ex ? s : { ex, checked: false }))}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

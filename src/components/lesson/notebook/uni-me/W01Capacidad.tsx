"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { LEVEL4 } from "./capacidad";
import { W41, armatureQ, checkW1, excitation, fieldQ, w41Emax } from "./generadores2";
import { W01_DOUBTS } from "./tema4-dudas";
import {
  CapabilityChartFigure,
  CapabilityZonesFigure,
  MaxReactiveChallengeFigure,
} from "./tema4-figuras";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 4 · 1. Diagrama de capacidad: límites del inducido y del inductor. */

type State = { q: number; checked: boolean };
const INITIAL: State = { q: 0.2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.q === "number" && s.q >= W41.min && s.q <= W41.max ? { q: s.q, checked: s.checked === true } : INITIAL;
};

export default function W01Capacidad() {
  const [state, setState] = useNotebookState("me4-01", INITIAL, validate);
  const result = state.checked ? checkW1(state.q) : null;
  const solved = result?.ok === true;
  const e = excitation(W41.p, state.q, W41.xs);
  const over = state.q > fieldQ(W41.p) + 1e-9 || state.q > armatureQ(W41.p) + 1e-9;

  const pages: NotebookPage[] = [
    { title: "Dos límites que se calientan", beats: 3, tutor: { doubts: W01_DOUBTS[0] } },
    { title: "Dónde manda cada uno", beats: 2, tutor: { doubts: W01_DOUBTS[1] } },
    { title: "Cómo se calcula: Q máxima con los dos límites", tutor: { doubts: W01_DOUBTS[2] } },
    { title: "Reto: toda la reactiva posible", done: solved, tutor: { doubts: W01_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="me4-01" title="Diagrama de capacidad" level={LEVEL4} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuánto puede dar el generador">Dos límites que se calientan</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En el plano P–Q, cada punto es una forma de trabajar. El estátor (inducido) no puede pasar de su corriente nominal: como la tensión es fija, <M tex={String.raw`|S| \le S_n`} />, una circunferencia centrada en el origen.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El rotor (inductor) no puede pasar de su corriente de excitación nominal: <M tex={String.raw`E_0 \le E_{0,\text{máx}}`} />. Es otra circunferencia, centrada en <M tex={String.raw`Q = -U^2/X_s`} /> y de radio <M tex={String.raw`E_{0,\text{máx}}\,U/X_s`} />.</p>
                    <Formula tex={String.raw`P^2 + \left(Q + \frac{U^2}{X_s}\right)^2 = \left(\frac{E_0\,U}{X_s}\right)^2`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>E₀<sub>máx</sub> sale del punto nominal de la placa: S<sub>n</sub> con su factor de potencia. Las dos circunferencias se cortan justo ahí.</p>
                  </Reveal>
                </div>
                <div>
                  <CapabilityChartFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; leer el diagrama">Dónde manda cada uno</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con poca potencia activa y mucha reactiva cedida (por encima del punto nominal), el límite es el <strong>inductor</strong>: hace falta demasiada excitación.</p>
                    <p>Con mucha potencia activa, el límite pasa a ser el <strong>inducido</strong>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con <M tex="Q < 0" /> (subexcitado) hay que bajar mucho la excitación: <M tex="E_0" /> es pequeña y <M tex="\delta" /> se acerca a 90° (<strong>límite de estabilidad</strong>). Como en <M tex="\delta = 90^\circ" /> se anula <M tex="\cos\delta" />, ese límite cae siempre en la vertical <M tex={String.raw`Q = -U^2/X_s`} />, valga lo que valga <M tex="P" />.</p>
                    <Note tone="blue">A la izquierda de esa vertical el rotor pierde el sincronismo. La Q máxima cedida para una P dada es la menor de las que permiten los dos círculos.</Note>
                  </Reveal>
                </div>
                <div>
                  <CapabilityZonesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: Q máxima con los dos límites</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: reactancia síncrona, potencia y factor de potencia nominales y tensión de red. Se pide la reactiva máxima que puede ceder con una potencia activa dada.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me4-01-calculo"
                  steps={[
                    { tex: String.raw`E_{0,\max} = \left|U + jX_s\,(\cos\varphi_n - j\sin\varphi_n)\right|`, reason: "La excitación máxima es la del punto nominal: corriente 1 con su factor de potencia nominal." },
                    { tex: String.raw`\text{inducido: } P^2 + Q^2 \le S_n^2`, reason: "Límite del estátor: circunferencia de centro el origen y radio la potencia nominal." },
                    { tex: String.raw`\text{inductor: } P^2 + \left(Q + \frac{U^2}{X_s}\right)^2 \le \left(\frac{E_{0,\max}\,U}{X_s}\right)^2`, reason: "Límite del rotor: circunferencia de centro −U²/X_s en el eje de reactiva y radio E₀máx·U/X_s." },
                    { tex: String.raw`Q_{\max} = \min\left(\sqrt{S_n^2 - P^2},\ \sqrt{r^2 - P^2} - \frac{U^2}{X_s}\right)`, reason: "Para cada P manda el límite más restrictivo: con poca P suele ser el inductor; cerca de la nominal, el inducido." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: toda la reactiva posible</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El generador del ejemplo (<M tex="X_s = 1{,}2" /> p.u., placa de 1 p.u. con fp 0,85) da <M tex="P = 0{,}6" />. La red pide toda la reactiva que pueda ceder sin sobrecargar nada.</p>
                <p className="nb-caption">Arrastra el punto de trabajo sobre la recta de <M tex="P = 0{,}6" />.</p>
                <p className="nb-caption">{`Q\u00A0=\u00A0${es(state.q)}; E₀\u00A0${plainRelation(e, 3)} (máx. ${es(w41Emax, 3)}) · S\u00A0${plainRelation(Math.hypot(W41.p, state.q), 3)}`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <MaxReactiveChallengeFigure
                  qVal={state.q}
                  e={e}
                  over={over}
                  solved={solved}
                  onChangeQ={(qv) => setState((s) => (s.q === qv ? s : { q: qv, checked: false }))}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

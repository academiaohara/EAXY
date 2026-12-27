"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, Lectura, n } from "../uni-calc/dibujo";
import { Punto, Rotulo } from "../uni-calc/grafica";
import { Arco, ArrastrePolar, Circulo, Plano, Poligono, Vector, conSub, principalK, type Cx } from "./plano";
import { A05_DOUBTS } from "./tema1-dudas";
import { LEVEL, R5, binomica, checkR5, cuboR5, piLabel, polar } from "./tema1";

/** Álgebra Lineal · Tema 1 · 5. Raíces n-ésimas de un complejo: el polígono regular. */

type State = { r: number; k: number; checked: boolean };
const INITIAL: State = { r: R5.r, k: R5.k, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const r = typeof s.r === "number" && s.r >= 0.5 && s.r <= 3 && Number.isInteger(s.r * 2) ? s.r : R5.r;
  const k = typeof s.k === "number" && Number.isInteger(s.k) && s.k > -12 && s.k <= 12 ? s.k : R5.k;
  return { r, k, checked: s.checked === true };
};

const PI = Math.PI;
/** Las n raíces de módulo `r` a partir del ángulo `t0`. */
const raices = (r: number, t0: number, nn: number): Cx[] => Array.from({ length: nn }, (_, k) => polar(r, t0 + (2 * PI * k) / nn));

function CubicasFigure({ beat }: { beat: number }) {
  const w = raices(2, PI / 3, 3);
  const labels = ["2_{π/3}", "2_{π} = −2", "2_{−π/3}"];
  return (
    <Plano label="Raíces cúbicas de −8: módulo 2 y ángulos π/3, π y −π/3" centro={[-3, 0]} alto={7.4}>
      {(e) => (
        <>
          <Punto e={e} x={-8} y={0} color={CAL.g} />
          <Rotulo e={e} x={-8} y={0} dy={-10} color={CAL.g}>−8</Rotulo>
          <Circulo e={e} r={2} />
          {w.slice(0, beat >= 1 ? 3 : 1).map((p, k) => (
            <g key={k}>
              <Vector e={e} b={p} color={CAL.f} />
              <Rotulo e={e} x={p[0]} y={p[1]} dx={p[0] > 0 ? 8 : -8} dy={p[1] > 0.1 ? -6 : p[1] < -0.1 ? 16 : -8} color={CAL.f} anchor={p[0] > 0 ? "start" : "end"}>
                {conSub(labels[k]!)}
              </Rotulo>
            </g>
          ))}
          {beat >= 1 && <Arco e={e} desde={PI / 3} hasta={PI} radio={30} color={CAL.p} flecha />}
        </>
      )}
    </Plano>
  );
}

function PoligonoFigure({ beat }: { beat: number }) {
  const w = raices(2, 0, 4);
  return (
    <Plano label="Raíces cuartas de 16: el cuadrado de vértices 2, 2i, −2 y −2i" alto={5.4}>
      {(e) => (
        <>
          <Circulo e={e} r={2} />
          {beat >= 1 && <Poligono e={e} pts={w} />}
          {w.map((p, k) => (
            <g key={k}>
              <Punto e={e} x={p[0]} y={p[1]} color={CAL.f} />
              <Rotulo e={e} x={p[0]} y={p[1]} dx={p[0] > 0.1 ? 10 : p[0] < -0.1 ? -10 : 8} dy={p[1] > 0.1 ? -8 : p[1] < -0.1 ? 18 : -8} color={CAL.f} anchor={p[0] < -0.1 ? "end" : "start"}>
                {binomica(p)}
              </Rotulo>
            </g>
          ))}
          {beat >= 2 && (
            <>
              <Punto e={e} x={0} y={0} color={CAL.ok} r={5} />
              <Rotulo e={e} x={0} y={0} dx={10} dy={16} color={CAL.ok} anchor="start">suma = 0</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function CuadradasFigure({ beat }: { beat: number }) {
  const w = raices(1, PI / 4, 2);
  return (
    <Plano label="z² = i: dos raíces opuestas, de ángulos π/4 y −3π/4" alto={3}>
      {(e) => (
        <>
          <Circulo e={e} r={1} />
          <Punto e={e} x={0} y={1} color={CAL.g} />
          <Rotulo e={e} x={0} y={1} dx={8} dy={-6} color={CAL.g} anchor="start">i</Rotulo>
          <Vector e={e} b={w[0]!} />
          <Rotulo e={e} x={w[0]![0]} y={w[0]![1]} dx={8} dy={4} color={CAL.f} anchor="start">{conSub("1_{π/4}")}</Rotulo>
          {beat >= 1 && (
            <>
              <Vector e={e} b={w[1]!} color={CAL.p} />
              <Rotulo e={e} x={w[1]![0]} y={w[1]![1]} dx={-8} dy={14} color={CAL.p} anchor="end">{conSub("1_{−3π/4}")}</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function RetoFigure({ r, k, solved, onChange }: { r: number; k: number; solved: boolean; onChange: (r: number, k: number) => void }) {
  const t = (k * PI) / 12;
  const pts = raices(r, t, 3);
  const c = cuboR5(r, k);
  return (
    <Plano
      label="Reto: las raíces cúbicas de 8i"
      centro={[0, 2.5]}
      alto={12}
      interactive
      overlay={() => (
        <Lectura x={302} y={14} w={158} lines={[conSub(`w = ${n(r)}_{${piLabel(principalK(k))}}`), conSub(`w³ = ${n(c.r)}_{${piLabel(c.k)}}`)]} tone={solved ? "ok" : "neutral"} />
      )}
    >
      {(e) => (
        <>
          <Punto e={e} x={0} y={8} color={CAL.g} hueco r={7} />
          <Rotulo e={e} x={0} y={8} dx={12} dy={4} color={CAL.g} anchor="start">8i</Rotulo>
          <Circulo e={e} r={r} />
          <Poligono e={e} pts={pts} color={solved ? CAL.ok : CAL.g} fill={solved ? CAL.okTint : CAL.gTint} />
          {pts.slice(1).map((p, j) => (
            <Punto key={j} e={e} x={p[0]} y={p[1]} color={solved ? CAL.ok : CAL.g} r={4} />
          ))}
          <Vector e={e} b={pts[0]!} color={solved ? CAL.ok : CAL.f} />
          <ArrastrePolar e={e} r={r} k={k} label={`Raíz w: módulo ${n(r)} y argumento ${piLabel(principalK(k))}`} color={solved ? CAL.ok : CAL.p} onChange={onChange} />
        </>
      )}
    </Plano>
  );
}

export default function A05Raices() {
  const [state, setState] = useNotebookState("alg1-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.r, state.k) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Las n raíces de un complejo", beats: 2, tutor: { doubts: A05_DOUBTS[0] } },
    { title: "El polígono regular de las raíces", beats: 3, tutor: { doubts: A05_DOUBTS[1] } },
    { title: "Raíces cuadradas y ecuaciones", beats: 2, tutor: { doubts: A05_DOUBTS[2] } },
    { title: "Cómo se calcula: raíces cúbicas y argumento principal", tutor: { doubts: A05_DOUBTS[3] } },
    { title: "Reto: el triángulo de las raíces de 8i", done: solved, tutor: { doubts: A05_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg1-05" title="Raíces n-ésimas" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; deshacer una potencia">Las n raíces de un complejo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Buscamos w con <M tex="w^n = z" />. Si <M tex="z = r e^{i\theta}" />, el módulo de w tiene que ser <M tex="\sqrt[n]{r}" />, y n veces su ángulo tiene que dar θ más alguna vuelta entera:</p>
                    <Formula tex={String.raw`w_k = \sqrt[n]{r}\; e^{i\frac{\theta + 2k\pi}{n}}, \qquad k = 0, 1, \dots, n - 1`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Salen exactamente <strong>n raíces distintas</strong>: con k = n se vuelve a la primera. Las cúbicas de −8 = 8e^(iπ) tienen módulo 2 y ángulos π/3, π y 5π/3, que es −π/3.</p>
                  </Reveal>
                </div>
                <div>
                  <CubicasFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; todas a la misma distancia">El polígono regular de las raíces</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Todas las raíces tienen el mismo módulo: están en una circunferencia de radio <M tex="\sqrt[n]{r}" />.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Dos seguidas se separan <M tex="\frac{2\pi}{n}" />: son los vértices de un <strong>polígono regular de n lados</strong>. Basta calcular una y girar.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Para n ≥ 2, las n raíces <strong>suman 0</strong>: el polígono está centrado en el origen.</p>
                    <Note tone="blue">Las raíces cuartas de cualquier complejo suman 0: es una afirmación de examen que es cierta.</Note>
                  </Reveal>
                </div>
                <div>
                  <PoligonoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; ecuaciones del tipo zⁿ = c">Raíces cuadradas y ecuaciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Resolver <M tex="z^n = c" /> es calcular las raíces n-ésimas de c. Para <M tex="z^2 = i" />: i tiene módulo 1 y ángulo π/2, así que una raíz es <M tex="e^{i\pi/4}" />.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La otra está girada π: es la opuesta. Toda raíz cuadrada viene con su opuesta.</p>
                    <Formula tex={String.raw`z = \pm\left(\frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{2}\,i\right)`} />
                    <Note tone="blue">Si un ángulo sale fuera de (−π; π], se le resta 2π para dar el argumento principal: 5π/4 pasa a −3π/4.</Note>
                  </Reveal>
                </div>
                <div>
                  <CuadradasFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: raíces cúbicas y argumento principal</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se calculan las raíces cúbicas de <M tex="z = -4\sqrt{2} - 4\sqrt{2}\,i" />, con el módulo y el argumento principal de cada una.</p>
                  <p className="nb-caption">El paso a exponencial está en la lección 3: z = 8e^(−3πi/4).</p>
                </div>
                <WorkedSteps
                  id="alg1-05-calculo"
                  steps={[
                    { tex: String.raw`z = 8\,e^{-3\pi i/4}`, reason: "Partimos de la forma exponencial." },
                    { tex: String.raw`\sqrt[3]{8} = 2; \quad \frac{-\frac{3\pi}{4} + 2k\pi}{3} = \frac{-3\pi + 8k\pi}{12}`, reason: "Sacamos la raíz del módulo y dividimos entre 3 el ángulo más las vueltas." },
                    { tex: String.raw`k = 0:\ -\frac{\pi}{4}; \quad k = 1:\ \frac{5\pi}{12}; \quad k = 2:\ \frac{13\pi}{12}`, reason: "Damos a k los valores 0, 1 y 2." },
                    { tex: String.raw`\frac{13\pi}{12} - 2\pi = -\frac{11\pi}{12}`, reason: "El último se pasa de π: le restamos una vuelta para el argumento principal." },
                    { tex: String.raw`2\,e^{-i\pi/4},\ 2\,e^{5\pi i/12},\ 2\,e^{-11\pi i/12}`, reason: "Las tres raíces tienen módulo 2 y forman un triángulo equilátero." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el triángulo de las raíces de 8i</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Arrastra w hasta que el triángulo tenga por vértices las tres raíces cúbicas de 8i.</p>
                <p className="nb-caption">Los otros dos vértices se dibujan girando w 2π/3. El módulo salta de 0,5 en 0,5 y el ángulo de π/12 en π/12; con el teclado, ← y → giran y ↑ y ↓ cambian el módulo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure r={state.r} k={state.k} solved={solved} onChange={(r, k) => setState({ r, k, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

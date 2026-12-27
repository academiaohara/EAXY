"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, Lectura, n } from "../uni-calc/dibujo";
import { Punto, Rotulo, Segmento } from "../uni-calc/grafica";
import { Arco, ArrastrePolar, Circulo, Plano, Vector, conSub, principalK, type Cx } from "./plano";
import { A03_DOUBTS } from "./tema1-dudas";
import { LEVEL, R3, binomica, checkR3, piLabel, polar } from "./tema1";

/** Álgebra Lineal · Tema 1 · 3. Módulo, argumento y formas trigonométrica, polar y exponencial. */

type State = { r: number; k: number; checked: boolean };
const INITIAL: State = { r: R3.r, k: R3.k, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const r = typeof s.r === "number" && s.r >= 0.5 && s.r <= 3 && Number.isInteger(s.r * 2) ? s.r : R3.r;
  const k = typeof s.k === "number" && Number.isInteger(s.k) && s.k > -12 && s.k <= 12 ? s.k : R3.k;
  return { r, k, checked: s.checked === true };
};

const PI = Math.PI;
const Z: Cx = [Math.sqrt(3), 1];

function ModuloFigure({ beat }: { beat: number }) {
  return (
    <Plano label="Módulo y argumento de √3 + i: distancia 2 al origen y ángulo π/6" centro={[1, 0.6]} alto={3}>
      {(e) => (
        <>
          <Segmento e={e} a={[Z[0], 0]} b={Z} color={CAL.muted} dashed width={1.3} />
          <Vector e={e} b={Z} />
          <Punto e={e} x={Z[0]} y={Z[1]} color={CAL.f} />
          <Rotulo e={e} x={Z[0]} y={Z[1]} dx={10} dy={-6} color={CAL.f} anchor="start">√3 + i</Rotulo>
          <Rotulo e={e} x={Z[0] / 2} y={Z[1] / 2} dx={-8} dy={-10} color={CAL.g} anchor="end">|z| = 2</Rotulo>
          {beat >= 1 && (
            <>
              <Arco e={e} desde={0} hasta={PI / 6} radio={48} flecha />
              <Rotulo e={e} x={0} y={0} dx={58} dy={-8} color={CAL.p} anchor="start">π/6</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

const CUADRANTES: { z: Cx; t: number; label: string }[] = [
  { z: [1, 1], t: PI / 4, label: "π/4" },
  { z: [-1, 1], t: (3 * PI) / 4, label: "3π/4" },
  { z: [-1, -1], t: (-3 * PI) / 4, label: "−3π/4" },
];

function CuadrantesFigure({ beat }: { beat: number }) {
  return (
    <Plano label="Argumentos principales de 1 + i, −1 + i y −1 − i" alto={3.4}>
      {(e) => (
        <>
          {CUADRANTES.slice(0, beat + 1).map(({ z, t, label }, k) => {
            const color = [CAL.f, CAL.g, CAL.p][k]!;
            return (
              <g key={label}>
                <Vector e={e} b={z} color={color} />
                <Arco e={e} desde={0} hasta={t} radio={22 + 12 * k} color={color} flecha />
                <Rotulo e={e} x={z[0]} y={z[1]} dx={z[0] > 0 ? 8 : -8} dy={z[1] > 0 ? -6 : 16} color={color} anchor={z[0] > 0 ? "start" : "end"}>
                  {`${binomica(z)}; ${label}`}
                </Rotulo>
              </g>
            );
          })}
        </>
      )}
    </Plano>
  );
}

function EulerFigure({ beat }: { beat: number }) {
  const t = (2 * PI) / 3;
  const p = polar(1, t);
  return (
    <Plano label="e elevado a iθ recorre la circunferencia de radio 1" alto={3}>
      {(e) => (
        <>
          <Circulo e={e} r={1} />
          <Vector e={e} b={p} />
          <Arco e={e} desde={0} hasta={t} radio={24} flecha />
          <Rotulo e={e} x={p[0]} y={p[1]} dx={-8} dy={-8} color={CAL.f} anchor="end">{conSub("1_{θ}")}</Rotulo>
          {beat >= 1 && (
            <>
              <Segmento e={e} a={[p[0], 0]} b={p} color={CAL.g} dashed width={1.3} />
              <Rotulo e={e} x={p[0]} y={0} dy={16} color={CAL.g}>cos θ</Rotulo>
              <Rotulo e={e} x={p[0]} y={p[1] / 2} dx={6} color={CAL.g} anchor="start">sen θ</Rotulo>
            </>
          )}
          {beat >= 2 && (
            <>
              <Punto e={e} x={-1} y={0} color={CAL.p} />
              <Rotulo e={e} x={-1} y={0} dx={-6} dy={16} color={CAL.p} anchor="end">{conSub("1_{π} = −1")}</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function RetoFigure({ r, k, solved, onChange }: { r: number; k: number; solved: boolean; onChange: (r: number, k: number) => void }) {
  const t = (k * PI) / 12;
  const z = polar(r, t);
  return (
    <Plano
      label="Reto: el complejo de módulo 2 y argumento principal −2π/3"
      alto={8}
      interactive
      overlay={() => (
        <Lectura x={302} y={14} w={158} lines={[`|z| = ${n(r)}`, `arg z = ${piLabel(principalK(k))}`]} tone={solved ? "ok" : "neutral"} />
      )}
    >
      {(e) => (
        <>
          {[1, 2, 3].map((rr) => (
            <Circulo key={rr} e={e} r={rr} color={CAL.grid} width={1} />
          ))}
          {k !== 0 && <Arco e={e} desde={0} hasta={t} radio={28} flecha />}
          <Vector e={e} b={z} color={solved ? CAL.ok : CAL.f} />
          <ArrastrePolar e={e} r={r} k={k} label={`Punto z: módulo ${n(r)} y argumento ${piLabel(principalK(k))}`} color={solved ? CAL.ok : CAL.p} onChange={onChange} />
        </>
      )}
    </Plano>
  );
}

export default function A03Polar() {
  const [state, setState] = useNotebookState("alg1-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.r, state.k) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Módulo y argumento", beats: 2, tutor: { doubts: A03_DOUBTS[0] } },
    { title: "El argumento principal según el cuadrante", beats: 3, tutor: { doubts: A03_DOUBTS[1] } },
    { title: "Formas trigonométrica, polar y exponencial", beats: 3, tutor: { doubts: A03_DOUBTS[2] } },
    { title: "Cómo se calcula: de binómica a exponencial", tutor: { doubts: A03_DOUBTS[3] } },
    { title: "Reto: un complejo en el tercer cuadrante", done: solved, tutor: { doubts: A03_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg1-03" title="Módulo, argumento y forma exponencial" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; distancia y ángulo">Módulo y argumento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El <strong>módulo</strong> de z = a + bi es su distancia al origen, por Pitágoras:</p>
                    <Formula tex={String.raw`|z| = \sqrt{a^2 + b^2}; \qquad |z_1 z_2| = |z_1|\,|z_2|; \qquad |\overline{z}| = |z|`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un <strong>argumento</strong> es el ángulo que forma el vector con el semieje real positivo. Hay infinitos (se puede dar la vuelta); el que cae en (−π; π] es el <strong>argumento principal</strong>.</p>
                    <Formula tex={String.raw`\cos\theta = \frac{a}{|z|}, \qquad \operatorname{sen}\theta = \frac{b}{|z|}`} />
                  </Reveal>
                </div>
                <div>
                  <ModuloFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; la arcotangente no basta">El argumento principal según el cuadrante</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En el primer y el cuarto cuadrante, <M tex="\theta = \operatorname{arctg}(b/a)" />.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el segundo, la arcotangente da un ángulo del cuarto: hay que sumarle π. Para −1 + i: −π/4 + π = 3π/4.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En el tercero se le resta π, para quedar en (−π; π]: para −1 − i, π/4 − π = −3π/4.</p>
                    <Note tone="blue">Mira siempre el signo de a y de b antes de dar el ángulo: 1 + i y −1 − i tienen el mismo cociente b/a.</Note>
                  </Reveal>
                </div>
                <div>
                  <CuadrantesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; el mismo número escrito de otras formas">Formas trigonométrica, polar y exponencial</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con el módulo r y un argumento θ, el complejo es <M tex="r(\cos\theta + i\operatorname{sen}\theta)" />: la <strong>forma trigonométrica</strong>. Abreviada, <M tex="r_\theta" /> es la <strong>forma polar</strong>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La <strong>fórmula de Euler</strong> resume el paréntesis en una exponencial; así llegamos a la <strong>forma exponencial</strong>:</p>
                    <Formula tex={String.raw`e^{i\theta} = \cos\theta + i\operatorname{sen}\theta; \qquad z = r\,e^{i\theta}`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con exponente complejo, la parte real da el módulo y la imaginaria el ángulo:</p>
                    <Formula tex={String.raw`e^{a + bi} = e^a\,e^{bi}; \qquad e^{i\pi} + 1 = 0`} />
                  </Reveal>
                </div>
                <div>
                  <EulerFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: de binómica a exponencial</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pasa <M tex="z = -4\sqrt{2} - 4\sqrt{2}\,i" /> a forma exponencial: módulo, cuadrante y argumento principal.</p>
                  <p className="nb-caption">Es el primer paso de cualquier potencia o raíz.</p>
                </div>
                <WorkedSteps
                  id="alg1-03-calculo"
                  steps={[
                    { tex: String.raw`|z| = \sqrt{32 + 32} = 8`, reason: "Calculamos el módulo con las dos partes." },
                    { tex: String.raw`a < 0,\ b < 0 \Rightarrow \text{tercer cuadrante}`, reason: "Miramos los signos: las dos partes son negativas." },
                    { tex: String.raw`\operatorname{arctg}\frac{-4\sqrt{2}}{-4\sqrt{2}} = \frac{\pi}{4}`, reason: "La arcotangente da un ángulo del primer cuadrante, que no es el nuestro." },
                    { tex: String.raw`\theta = \frac{\pi}{4} - \pi = -\frac{3\pi}{4}`, reason: "Restamos π para quedar en el tercer cuadrante y dentro de (−π; π]." },
                    { tex: String.raw`z = 8\,e^{-3\pi i/4}`, reason: "Escribimos módulo y argumento en la exponencial." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: un complejo en el tercer cuadrante</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Coloca z con módulo 2 y argumento principal <M tex="-\frac{2\pi}{3}" />.</p>
                <p className="nb-caption">Arrastra el punto: el módulo salta de 0,5 en 0,5 y el ángulo de π/12 en π/12. Con el teclado, ← y → giran y ↑ y ↓ cambian el módulo.</p>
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

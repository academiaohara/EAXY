"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, Lectura, n } from "../uni-calc/dibujo";
import { ArrastreX, Punto, Rotulo, Segmento } from "../uni-calc/grafica";
import { AnguloRecto, Circulo, Plano, Vector, type Cx } from "./plano";
import { A06_DOUBTS } from "./tema1-dudas";
import { LEVEL, R6, binomica, checkR6, cociente, polar, resta } from "./tema1";

/** Álgebra Lineal · Tema 1 · 6. Cuándo un complejo es real o imaginario puro; regiones del plano. */

type State = { a: number; checked: boolean };
const INITIAL: State = { a: R6.a, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const a = typeof s.a === "number" && s.a >= R6.min && s.a <= R6.max && Number.isInteger(s.a / R6.step) ? s.a : R6.a;
  return { a, checked: s.checked === true };
};

const PI = Math.PI;

function EjesFigure({ beat }: { beat: number }) {
  return (
    <Plano label="Los reales son el eje horizontal y los imaginarios puros, el vertical" alto={4}>
      {(e) => (
        <>
          <Segmento e={e} a={[e.vista.xMin, 0]} b={[e.vista.xMax, 0]} color={CAL.ok} width={4} />
          <Rotulo e={e} x={2.4} y={0} dy={-10} color={CAL.ok}>Im z = 0</Rotulo>
          {beat >= 1 && (
            <>
              <Segmento e={e} a={[0, e.vista.yMin]} b={[0, e.vista.yMax]} color={CAL.p} width={4} />
              <Rotulo e={e} x={0} y={1.5} dx={10} color={CAL.p} anchor="start">Re z = 0</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function TalesFigure({ beat }: { beat: number }) {
  const z = polar(1, (2 * PI) / 5);
  return (
    <Plano label="Si |z| = 1, los vectores de −1 a z y de 1 a z forman un ángulo recto" alto={2.8}>
      {(e) => (
        <>
          <Circulo e={e} r={1} />
          <Punto e={e} x={1} y={0} color={CAL.muted} r={3.5} />
          <Punto e={e} x={-1} y={0} color={CAL.muted} r={3.5} />
          <Rotulo e={e} x={1} y={0} dx={6} dy={16} color={CAL.muted} anchor="start">1</Rotulo>
          <Rotulo e={e} x={-1} y={0} dx={-6} dy={16} color={CAL.muted} anchor="end">−1</Rotulo>
          <Punto e={e} x={z[0]} y={z[1]} color={CAL.f} />
          <Rotulo e={e} x={z[0]} y={z[1]} dx={8} dy={-6} color={CAL.f} anchor="start">z</Rotulo>
          {beat >= 1 && (
            <>
              <Vector e={e} a={[-1, 0]} b={z} color={CAL.g} />
              <Vector e={e} a={[1, 0]} b={z} color={CAL.p} />
            </>
          )}
          {beat >= 2 && <AnguloRecto e={e} c={z} u={resta([-1, 0], z)} v={resta([1, 0], z)} />}
        </>
      )}
    </Plano>
  );
}

function RegionFigure({ beat }: { beat: number }) {
  const c: Cx = [1, -1];
  return (
    <Plano label="|z − 1 + i| = 2: circunferencia de centro 1 − i y radio 2" centro={[1, -0.5]} alto={5.6}>
      {(e) => (
        <>
          {beat >= 1 && <Circulo e={e} c={c} r={2} color={CAL.f} dashed={false} fill={CAL.fTint} fillOpacity={0.8} />}
          <Circulo e={e} c={c} r={2} color={CAL.f} dashed={false} width={2.2} />
          <Punto e={e} x={1} y={-1} color={CAL.f} />
          <Rotulo e={e} x={1} y={-1} dx={8} dy={14} color={CAL.f} anchor="start">1 − i</Rotulo>
          <Segmento e={e} a={c} b={[3, -1]} color={CAL.g} dashed width={1.4} />
          <Rotulo e={e} x={2} y={-1} dy={-8} color={CAL.g}>2</Rotulo>
          {beat >= 2 && (
            <>
              <Segmento e={e} a={[-1.5, e.vista.yMin]} b={[-1.5, e.vista.yMax]} color={CAL.p} width={1.6} />
              <Rotulo e={e} x={-1.5} y={1.4} dx={-6} color={CAL.p} anchor="end">Re z = −1,5</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function RetoFigure({ a, solved, onChange }: { a: number; solved: boolean; onChange: (a: number) => void }) {
  const z2: Cx = [a, R6.b];
  const c = cociente(R6.z1, z2);
  return (
    <Plano
      label="Reto: elegir a para que (1 − 3i)/(a + 2i) sea imaginario puro"
      centro={[3, -0.4]}
      alto={6.6}
      interactive
      overlay={() => (
        <Lectura x={302} y={244} w={158} lines={[`z₂ = ${binomica(z2)}`, `z₁/z₂ = ${binomica(c)}`]} tone={solved ? "ok" : "neutral"} />
      )}
    >
      {(e) => (
        <>
          <Segmento e={e} a={[e.vista.xMin, R6.b]} b={[e.vista.xMax, R6.b]} color={CAL.grid} width={1.4} />
          <Vector e={e} b={R6.z1} color={CAL.g} />
          <Rotulo e={e} x={1} y={-3} dx={10} dy={4} color={CAL.g} anchor="start">z₁ = 1 − 3i</Rotulo>
          <Vector e={e} b={z2} color={solved ? CAL.ok : CAL.f} />
          {solved && <AnguloRecto e={e} u={R6.z1} v={z2} />}
          <ArrastreX
            e={e}
            x={a}
            f={() => R6.b}
            label={`Punto z₂ = a + 2i: a = ${n(a)}`}
            min={R6.min}
            max={R6.max}
            paso={R6.step}
            color={solved ? CAL.ok : CAL.p}
            onChange={onChange}
          />
        </>
      )}
    </Plano>
  );
}

export default function A06Condiciones() {
  const [state, setState] = useNotebookState("alg1-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.a) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Real o imaginario puro", beats: 2, tutor: { doubts: A06_DOUBTS[0] } },
    { title: "Con el argumento: ángulos rectos", beats: 3, tutor: { doubts: A06_DOUBTS[1] } },
    { title: "Regiones del plano", beats: 3, tutor: { doubts: A06_DOUBTS[2] } },
    { title: "Cómo se calcula: un cociente con z y su conjugado", tutor: { doubts: A06_DOUBTS[3] } },
    { title: "Reto: un cociente imaginario puro", done: solved, tutor: { doubts: A06_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg1-06" title="Real, imaginario puro y regiones" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; anular una de las dos partes">Real o imaginario puro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>z es <strong>real</strong> si su parte imaginaria es 0: está en el eje horizontal. Equivale a ser igual a su conjugado.</p>
                    <Formula tex={String.raw`z \in \mathbb{R} \iff \operatorname{Im} z = 0 \iff z = \overline{z}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>z es <strong>imaginario puro</strong> si su parte real es 0: está en el eje vertical.</p>
                    <Formula tex={String.raw`\operatorname{Re} z = 0 \iff \overline{z} = -z`} />
                    <Note tone="blue">Con un cociente: se multiplica por el conjugado del denominador y se iguala a 0 la parte que sobra.</Note>
                  </Reveal>
                </div>
                <div>
                  <EjesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; la condición mirada como ángulo">Con el argumento: ángulos rectos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El argumento de un cociente es la diferencia de argumentos. <M tex="z_1/z_2" /> es real si los dos vectores están en la misma recta, y es imaginario puro si forman un <strong>ángulo recto</strong>.</p>
                    <Formula tex={String.raw`\frac{z_1}{z_2} \ \text{imaginario puro} \iff \arg z_1 - \arg z_2 = \pm\frac{\pi}{2}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un ejemplo de la hoja: <M tex="\frac{1 + z}{1 - z}" /> es imaginario puro si y solo si |z| = 1. Los vectores z + 1 y z − 1 van de −1 a z y de 1 a z.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Forman ángulo recto justo cuando z está en la circunferencia de diámetro de −1 a 1: es el teorema de Tales.</p>
                  </Reveal>
                </div>
                <div>
                  <TalesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; condiciones que dibujan figuras">Regiones del plano</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><M tex="|z - c|" /> es la distancia de z a c. Por eso <M tex="|z - c| = r" /> es la circunferencia de centro c y radio r. Escrita como <M tex="|z - 1 + i| = 2" />, el centro es 1 − i.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con <M tex="\le" /> se rellena el círculo, y con <M tex="\ge" />, su exterior.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Las condiciones sobre la parte real o la imaginaria dan rectas y semiplanos: <M tex="\operatorname{Re} z > -1{,}5" /> es todo lo que queda a la derecha de la recta vertical.</p>
                    <Note tone="blue">Si la condición mezcla cosas, se escribe z = x + yi y se opera hasta reconocer la figura.</Note>
                  </Reveal>
                </div>
                <div>
                  <RegionFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: un cociente con z y su conjugado</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Con <M tex="z = x + yi" /> e <M tex="y \ne 0" />, se buscan los x para los que <M tex="w = \frac{z + 1}{\overline{z} + 1}" /> es real.</p>
                  <p className="nb-caption">El denominador es el conjugado del numerador: al multiplicar por él sale un cuadrado.</p>
                </div>
                <WorkedSteps
                  id="alg1-06-calculo"
                  steps={[
                    { tex: String.raw`\overline{z} + 1 = \overline{z + 1}`, reason: "Reconocemos el denominador como el conjugado del numerador." },
                    { tex: String.raw`w = \frac{(z + 1)^2}{(\overline{z + 1})(z + 1)} = \frac{(z + 1)^2}{|z + 1|^2}`, reason: "Multiplicamos arriba y abajo por z + 1: abajo queda un real positivo." },
                    { tex: String.raw`(z + 1)^2 = (x + 1)^2 - y^2 + 2(x + 1)\,y\,i`, reason: "Desarrollamos el cuadrado con z + 1 = (x + 1) + yi." },
                    { tex: String.raw`2(x + 1)\,y = 0,\ y \ne 0 \Rightarrow x = -1`, reason: "Anulamos la parte imaginaria; como y no es 0, tiene que serlo x + 1." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: un cociente imaginario puro</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Mueve z₂ = a + 2i por su recta hasta que <M tex="\frac{1 - 3i}{a + 2i}" /> sea imaginario puro.</p>
                <p className="nb-caption">a avanza de 0,5 en 0,5. Fíjate en el ángulo entre los dos vectores.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure a={state.a} solved={solved} onChange={(a) => setState({ a, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

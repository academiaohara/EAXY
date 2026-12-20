"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, LEVEL, Lectura, n, rel } from "./dibujo";
import { ArrastreY, Curva, Grafica, Horizontal, Punto, Rotulo } from "./grafica";
import { L05_DOUBTS } from "./tema1-dudas";
import { L5, checkL5, cosResto } from "./tema1";

/** Cálculo · Tema 1 · 5. Cálculo de límites: indeterminaciones e infinitésimos equivalentes. */

type State = { k: number; checked: boolean };
const INITIAL: State = { k: L5.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const k = typeof s.k === "number" && s.k >= L5.kMin && s.k <= L5.kMax ? s.k : L5.initial;
  return { k, checked: s.checked === true };
};

function IndeterminacionFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Dos funciones que tienden a 0 a distinta velocidad" vista={{ xMin: -0.2, xMax: 1.6, yMin: -0.2, yMax: 2.4 }}>
      {(e) => (
        <>
          <Curva e={e} f={(x) => x} />
          <Rotulo e={e} x={1.45} y={1.45} dx={-4} dy={-10} color={CAL.f}>
            x
          </Rotulo>
          <Curva e={e} f={(x) => x * x} color={CAL.g} />
          <Rotulo e={e} x={1.45} y={2.1} dx={-14} color={CAL.g}>
            x²
          </Rotulo>
          {beat >= 1 && (
            <>
              <Punto e={e} x={0.3} y={0.3} color={CAL.f} r={3.6} />
              <Punto e={e} x={0.3} y={0.09} color={CAL.g} r={3.6} />
              <Rotulo e={e} x={0.3} y={0.3} dx={8} dy={-8} color={CAL.f} anchor="start">
                0,3
              </Rotulo>
              <Rotulo e={e} x={0.3} y={0.09} dx={8} dy={14} color={CAL.g} anchor="start">
                0,09: x² llega antes a 0
              </Rotulo>
              <Punto e={e} x={0} y={0} color={CAL.ink} />
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function EquivalentesFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Cerca de 0, sen x y x casi coinciden" vista={{ xMin: -2.2, xMax: 2.2, yMin: -1.6, yMax: 1.6 }}>
      {(e) => (
        <>
          <Curva e={e} f={(x) => x} color={CAL.g} dashed />
          <Curva e={e} f={Math.sin} />
          <Rotulo e={e} x={1.9} y={0.9} color={CAL.f}>
            sen x
          </Rotulo>
          <Rotulo e={e} x={1.35} y={1.45} color={CAL.g}>
            x
          </Rotulo>
          {beat >= 1 && (
            <>
              <Curva e={e} f={(x) => Math.log(1 + x)} color={CAL.ok} />
              <Rotulo e={e} x={-0.9} y={-1.35} color={CAL.ok}>
                ln(1 + x)
              </Rotulo>
            </>
          )}
          {beat >= 2 && (
            <>
              <Curva e={e} f={(x) => 1 - Math.cos(x)} color={CAL.p} />
              <Curva e={e} f={(x) => (x * x) / 2} color={CAL.p} dashed width={1.6} />
              <Rotulo e={e} x={-1.6} y={0.95} color={CAL.p}>
                1 − cos x ~ x²/2
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function NumeroEFigure({ beat }: { beat: number }) {
  const g = (x: number) => (1 + 1 / x) ** x;
  return (
    <Grafica label="(1 + 1/x) elevado a x tiende al número e" vista={{ xMin: 0, xMax: 20, yMin: 1.6, yMax: 3 }} yMarcas={[{ v: 2, label: "2" }, { v: Math.E, label: "e" }]}>
      {(e) => (
        <>
          <Horizontal e={e} y={Math.E} color={CAL.ok} />
          <Curva e={e} f={(x) => (x > 0.05 ? g(x) : NaN)} />
          <Rotulo e={e} x={14} y={2.45} color={CAL.f}>
            (1 + 1/x)ˣ
          </Rotulo>
          {beat >= 1 &&
            [1, 2, 5, 10].map((x) => <Punto key={x} e={e} x={x} y={g(x)} color={CAL.p} r={3.6} />)}
          {beat >= 1 && (
            <Rotulo e={e} x={18} y={Math.E} dy={-10} color={CAL.ok} anchor="end" bold>
              {`e ${rel(Math.E, 4)}`}
            </Rotulo>
          )}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ k, solved, onChange }: { k: number; solved: boolean; onChange: (k: number) => void }) {
  const ratio = cosResto(0.1) / (k * 0.01);
  return (
    <Grafica
      label="Reto: parábola k·x² que se pega a 1 − cos x cerca de 0"
      vista={{ xMin: -2.5, xMax: 2.5, yMin: -0.4, yMax: 2.6 }}
      interactive
      overlay={() => (
        <Lectura
          x={160}
          y={18}
          w={160}
          lines={[`k = ${n(k)}`, `cociente en 0,1 ${rel(ratio, 2)}`]}
          tone={solved ? "ok" : "neutral"}
        />
      )}
    >
      {(e) => (
        <>
          <Curva e={e} f={cosResto} />
          <Rotulo e={e} x={2.1} y={1.95} color={CAL.f}>
            1 − cos x
          </Rotulo>
          <Curva e={e} f={(x) => k * x * x} color={solved ? CAL.ok : CAL.p} />
          <ArrastreY
            e={e}
            x={1}
            y={k}
            label={`Altura de la parábola en x = 1: k = ${n(k)}`}
            min={L5.kMin}
            max={L5.kMax}
            paso={L5.step}
            color={solved ? CAL.ok : CAL.p}
            onChange={onChange}
          />
          <Rotulo e={e} x={1} y={k} dx={12} dy={4} color={CAL.p} anchor="start">
            k·x²
          </Rotulo>
        </>
      )}
    </Grafica>
  );
}

export default function L05Infinitesimos() {
  const [state, setState] = useNotebookState("cal1-05", INITIAL, validate);
  const result = state.checked ? checkL5(state.k) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Las indeterminaciones", beats: 2, tutor: { doubts: L05_DOUBTS[0] } },
    { title: "Infinitésimos equivalentes", beats: 3, tutor: { doubts: L05_DOUBTS[1] } },
    { title: "El número e y los límites 1 elevado a infinito", beats: 2, tutor: { doubts: L05_DOUBTS[2] } },
    { title: "Cómo se calcula: un límite con equivalencias", tutor: { doubts: L05_DOUBTS[3] } },
    { title: "Reto: el equivalente de 1 − cos x", done: solved, tutor: { doubts: L05_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal1-05" title="Cálculo de límites: indeterminaciones e infinitésimos" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuando sustituir no basta">Las indeterminaciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Casi siempre el límite se calcula sustituyendo. Pero hay siete formas que no dicen nada por sí solas:</p>
                    <Formula tex={String.raw`\tfrac{0}{0},\ \ \tfrac{\infty}{\infty},\ \ \infty - \infty,\ \ 0 \cdot \infty,\ \ 1^{\infty},\ \ 0^0,\ \ \infty^0`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En un 0/0 lo que importa es <strong>cuál de los dos va más rápido a cero</strong>: x/x² se dispara, x²/x se va a 0 y sen x/x tiende a 1.</p>
                    <Note tone="blue">Las herramientas para deshacerlas: simplificar, multiplicar por el conjugado, infinitésimos equivalentes, L&apos;Hôpital y Taylor.</Note>
                  </Reveal>
                </div>
                <div>
                  <IndeterminacionFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cambiar una función por otra más sencilla">Infinitésimos equivalentes</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>f es un <strong>infinitésimo</strong> en x₀ si tiende a 0. Dos infinitésimos son <strong>equivalentes</strong> si su cociente tiende a 1: <M tex={String.raw`f \sim g`} />.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los de siempre, con u → 0:</p>
                    <Formula tex={String.raw`\operatorname{sen} u \sim u,\ \ \operatorname{tg} u \sim u,\ \ \ln(1+u) \sim u,\ \ e^u - 1 \sim u`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`1 - \cos u \sim \tfrac{u^2}{2},\ \ \arctan u \sim u,\ \ (1+u)^a - 1 \sim a\,u`} />
                    <Note tone="red">Solo se sustituyen factores (productos y cocientes). En una suma o una resta pueden dar un resultado falso.</Note>
                  </Reveal>
                </div>
                <div>
                  <EquivalentesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; una base que va a 1 y un exponente que se dispara">El número e y los límites 1 elevado a infinito</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La base se acerca a 1 y el exponente crece: compiten. El caso modelo define el número e:</p>
                    <Formula tex={String.raw`\lim_{x \to \infty}\left(1 + \tfrac{1}{x}\right)^{x} = e`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En general, si f → 1 y g → ∞, se usa la fórmula (sale de ln(1 + u) ∼ u):</p>
                    <Formula tex={String.raw`\lim f^{\,g} = e^{\,\lim g\,(f - 1)}`} />
                  </Reveal>
                </div>
                <div>
                  <NumeroEFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: un límite con equivalencias</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide un límite 0/0 en el que aparecen senos, logaritmos, exponenciales o cosenos de algo que tiende a 0.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal1-05-calculo"
                  steps={[
                    { tex: String.raw`\lim_{x \to x_0} \frac{A(x)\,B(x)}{C(x)} = \frac{0}{0}`, reason: "Sustituimos y vemos la indeterminación." },
                    { tex: String.raw`u(x) \to 0`, reason: "En cada factor buscamos el argumento que tiende a 0 (no tiene por qué ser x)." },
                    { tex: String.raw`A(x) \sim a(x),\ \ B(x) \sim b(x),\ \ C(x) \sim c(x)`, reason: "Cambiamos cada factor por su equivalente de la tabla." },
                    { tex: String.raw`\lim_{x \to x_0} \frac{a(x)\,b(x)}{c(x)}`, reason: "Simplificamos: suelen quedar potencias de x que se van." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el equivalente de 1 − cos x</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Ajusta la parábola k·x² hasta que, cerca de 0, se pegue a 1 − cos x. Es decir, hasta que el cociente tienda a 1.</p>
                <p className="nb-caption">Arrastra el punto de la parábola en x = 1: su altura es k.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure k={state.k} solved={solved} onChange={(k) => setState({ k, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

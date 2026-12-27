"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Punto, Rotulo } from "../uni-calc/grafica";
import { ArrastreRejilla, Plano, Poligono, Vector, type Cx } from "./plano";
import { Hoja, Linea } from "./matriz";
import { D01_DOUBTS } from "./tema4-dudas";
import { LEVEL, R1, checkR1 } from "./tema4";

/** Álgebra Lineal · Tema 4 · 1. Aplicación lineal: definición, ejemplos y propiedades básicas. */

type State = { p: Cx; checked: boolean };
const INITIAL: State = { p: R1.p, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const v = s.p;
  const ok =
    Array.isArray(v) && v.length === 2 && Number.isInteger(v[0]) && Number.isInteger(v[1]) && v[0] >= R1.min[0] && v[0] <= R1.max[0] && v[1] >= R1.min[1] && v[1] <= R1.max[1];
  return { p: ok ? (v as Cx) : R1.p, checked: s.checked === true };
};

/** T(x; y) = (x − y; x + y): gira 45° y estira. Lleva el paralelogramo de u y v a otro paralelogramo. */
function DefinicionFigure({ beat }: { beat: number }) {
  const u: Cx = [2, 0];
  const v: Cx = [0, 1];
  const tu: Cx = [2, 2];
  const tv: Cx = [-1, 1];
  return (
    <Plano label="Una aplicación lineal lleva u, v y u + v a T(u), T(v) y T(u) + T(v): el paralelogramo de la suma se conserva" centro={[0.6, 1.3]} alto={4.4} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Poligono e={e} pts={[[0, 0], u, [2, 1], v]} color={CAL.muted} fill={CAL.card} dashed />
          <Vector e={e} b={u} color={beat >= 1 ? CAL.muted : CAL.f} />
          <Vector e={e} b={v} color={beat >= 1 ? CAL.muted : CAL.g} />
          <Vector e={e} b={[2, 1]} color={CAL.muted} />
          <Rotulo e={e} x={2} y={0} dx={0} dy={18} color={beat >= 1 ? CAL.muted : CAL.f}>u</Rotulo>
          <Rotulo e={e} x={0} y={1} dx={8} dy={-6} color={beat >= 1 ? CAL.muted : CAL.g} anchor="start">v</Rotulo>
          <Rotulo e={e} x={2} y={1} dx={8} dy={10} color={CAL.muted} anchor="start">u + v</Rotulo>
          {beat >= 1 && (
            <>
              <Poligono e={e} pts={[[0, 0], tu, [1, 3], tv]} color={CAL.p} fill={CAL.pTint} />
              <Vector e={e} b={tu} color={CAL.f} width={2.6} />
              <Vector e={e} b={tv} color={CAL.g} width={2.6} />
              <Vector e={e} b={[1, 3]} color={CAL.p} width={2.6} />
              <Rotulo e={e} x={2} y={2} dx={8} dy={4} color={CAL.f} anchor="start">T(u)</Rotulo>
              <Rotulo e={e} x={-1} y={1} dx={-8} dy={4} color={CAL.g} anchor="end">T(v)</Rotulo>
              <Rotulo e={e} x={1} y={3} dx={8} dy={4} color={CAL.p} anchor="start">T(u + v)</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function EjemplosFigure({ beat }: { beat: number }) {
  const fila = (y: number, texto: string, veredicto: string, ok: boolean) => (
    <g>
      <text x={24} y={y} fontSize={14} fill={CAL.ink}>
        {texto}
      </text>
      <text x={456} y={y} textAnchor="end" fontSize={14} fontWeight={700} fill={ok ? CAL.ok : CAL.bad}>
        {veredicto}
      </text>
    </g>
  );
  return (
    <Hoja label="Ejemplos de aplicaciones lineales y de aplicaciones que no lo son">
      <text x={24} y={30} fontSize={13} fill={CAL.muted}>
        Componentes de primer grado y sin término suelto
      </text>
      {fila(64, "T(x; y) = (x + y; 2x)", "lineal", true)}
      {fila(94, "D(p) = p′ en ℝ₂[x]", "lineal", true)}
      {fila(124, "T(A) = Aᵗ en M₂", "lineal", true)}
      {beat >= 1 && (
        <>
          <line x1={24} y1={144} x2={456} y2={144} stroke={CAL.cardBorder} strokeWidth={1.4} />
          {fila(176, "T(x; y) = (x + 1; y)", "T(0) no es 0", false)}
          {fila(206, "T(x; y) = (xy; y)", "producto xy", false)}
          {fila(236, "T(A) = det A en M₂", "det 2A = 4 det A", false)}
          <text x={240} y={282} textAnchor="middle" fontSize={13} fill={CAL.muted}>
            Un solo contraejemplo basta para decir que no.
          </text>
        </>
      )}
    </Hoja>
  );
}

/** La recta U = ⟨(2; 1)⟩ y su imagen por T(x; y) = (x − y; x + y), la recta ⟨(1; 3)⟩. */
function PropiedadesFigure({ beat }: { beat: number }) {
  return (
    <Plano label="T(0) = 0 y la imagen de una recta por el origen es otra recta por el origen" centro={[0.5, 1]} alto={5} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Linea e={e} a={1} b={-2} c={0} color={CAL.f} width={2.2} />
          <Rotulo e={e} x={3.6} y={1.8} dx={-4} dy={-10} color={CAL.f} anchor="end">U</Rotulo>
          <Punto e={e} x={0} y={0} color={CAL.bad} r={5.5} />
          <Rotulo e={e} x={0} y={0} dx={10} dy={18} color={CAL.bad} anchor="start">T(0) = 0</Rotulo>
          {beat >= 1 && (
            <>
              <Linea e={e} a={3} b={-1} c={0} color={CAL.p} width={2.4} />
              <Rotulo e={e} x={1.1} y={3.3} dx={8} dy={4} color={CAL.p} anchor="start">T(U)</Rotulo>
              <Vector e={e} b={[2, 1]} color={CAL.f} />
              <Vector e={e} b={[1, 3]} color={CAL.p} />
              <Rotulo e={e} x={2} y={1} dx={8} dy={14} color={CAL.f} anchor="start">(2; 1)</Rotulo>
              <Rotulo e={e} x={1} y={3} dx={12} dy={16} color={CAL.p} anchor="start">(1; 3)</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function RetoFigure({ p, solved, onChange }: { p: Cx; solved: boolean; onChange: (p: Cx) => void }) {
  return (
    <Plano
      label="Reto: colocar T(2u − v) conociendo solo T(u) y T(v)"
      centro={[0, 0.3]}
      alto={6.6}
      ejes={["x", "y"]}
      interactive
      overlay={() => <Lectura x={320} y={240} w={146} lines={["T(2u − v)", `(${p[0]}; ${p[1]})`]} tone={solved ? "ok" : "neutral"} />}
    >
      {(e) => (
        <>
          <Vector e={e} b={R1.tu} color={CAL.f} />
          <Vector e={e} b={R1.tv} color={CAL.g} />
          <Rotulo e={e} x={R1.tu[0]} y={R1.tu[1]} dx={8} dy={4} color={CAL.f} anchor="start">T(u)</Rotulo>
          <Rotulo e={e} x={R1.tv[0]} y={R1.tv[1]} dx={-8} dy={4} color={CAL.g} anchor="end">T(v)</Rotulo>
          {(p[0] !== 0 || p[1] !== 0) && <Vector e={e} b={p} color={solved ? CAL.ok : CAL.p} dashed />}
          <ArrastreRejilla e={e} z={p} label={`Punto T(2u − v): (${p[0]}; ${p[1]})`} min={R1.min} max={R1.max} color={solved ? CAL.ok : CAL.p} onChange={onChange} />
        </>
      )}
    </Plano>
  );
}

export default function D01Lineal() {
  const [state, setState] = useNotebookState("alg4-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.p) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Qué es una aplicación lineal", beats: 2, tutor: { doubts: D01_DOUBTS[0] } },
    { title: "Ejemplos y contraejemplos", beats: 2, tutor: { doubts: D01_DOUBTS[1] } },
    { title: "Propiedades inmediatas", beats: 2, tutor: { doubts: D01_DOUBTS[2] } },
    { title: "Cómo se calcula: ¿es lineal?", tutor: { doubts: D01_DOUBTS[3] } },
    { title: "Reto: la imagen de 2u − v", done: solved, tutor: { doubts: D01_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg4-01" title="Aplicaciones lineales" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; respetar sumas y productos">Qué es una aplicación lineal</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Una <strong>aplicación lineal</strong> <M tex="T: V \to W" /> entre dos espacios vectoriales transforma la suma en suma y el producto por un número en producto:
                    </p>
                    <Formula tex={String.raw`T(u + v) = T(u) + T(v) \qquad T(\lambda u) = \lambda\,T(u)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las dos condiciones caben en una sola: la imagen de una combinación lineal es la misma combinación de las imágenes.</p>
                    <Formula tex={String.raw`T(\lambda u + \mu v) = \lambda\,T(u) + \mu\,T(v)`} />
                    <Note tone="blue">Si V = W se llama endomorfismo.</Note>
                  </Reveal>
                </div>
                <div>
                  <DefinicionFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; reconocerlas a simple vista">Ejemplos y contraejemplos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      En <M tex="\mathbb{R}^n" />, T es lineal cuando cada componente de T(x) es una combinación de las coordenadas, sin términos sueltos ni productos. También lo son derivar un polinomio o trasponer una matriz.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un término independiente, un producto de coordenadas, un cuadrado o un determinante rompen la linealidad.</p>
                    <Note tone="blue">La prueba más rápida es T(0): si no da 0, no es lineal.</Note>
                  </Reveal>
                </div>
                <div>
                  <EjemplosFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; lo que sale de la definición">Propiedades inmediatas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Tomando λ = 0 sale que el vector nulo va al nulo, y con λ = −1, que el opuesto va al opuesto.</p>
                    <Formula tex={String.raw`T(0) = 0 \qquad T(-u) = -T(u)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      La imagen de un subespacio es otro subespacio: <M tex="T(\langle u_1, \dots, u_k \rangle) = \langle T(u_1), \dots, T(u_k) \rangle" />. Una recta por el origen va a una recta por el origen o al 0.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <PropiedadesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: ¿es lineal?</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    ¿Es lineal <M tex="T: \mathbb{R}_2[x] \to \mathbb{R}^2" />, <M tex="T(p) = (p(0),\ p(1))" />? ¿Y <M tex="S(x, y) = (x + 1,\ y)" />?
                  </p>
                  <p className="nb-caption">Para el sí se prueba con vectores genéricos; para el no basta un ejemplo.</p>
                </div>
                <WorkedSteps
                  id="alg4-01-calculo"
                  steps={[
                    { tex: String.raw`T(\lambda p + \mu q) = \big(\lambda p(0) + \mu q(0),\ \lambda p(1) + \mu q(1)\big)`, reason: "Evaluamos la combinación en 0 y en 1." },
                    { tex: String.raw`= \lambda\,(p(0), p(1)) + \mu\,(q(0), q(1)) = \lambda T(p) + \mu T(q)`, reason: "Separamos los dos sumandos: T es lineal." },
                    { tex: String.raw`S(0, 0) = (1, 0) \ne (0, 0)`, reason: "Probamos S en el vector nulo." },
                    { tex: String.raw`S \text{ no es lineal}`, reason: "Una aplicación lineal siempre lleva el 0 al 0." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: la imagen de 2u − v</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">De T solo sabemos dónde van dos vectores: T(u) = (1, 1) y T(v) = (−1, 1). Coloca el punto T(2u − v).</p>
                <p className="nb-caption">No hace falta saber quiénes son u y v. El punto salta de nudo en nudo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure p={state.p} solved={solved} onChange={(p) => setState({ p, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

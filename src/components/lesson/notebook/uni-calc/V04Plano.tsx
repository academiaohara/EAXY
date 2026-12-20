"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { BotonSvg, CAL, LEVEL_4, Lectura, n } from "./dibujo";
import { Escena3D, Flecha3D, Linea3D, muestras, Plano3D, Punto3D, Superficie } from "./superficie";
import { V04_DOUBTS } from "./tema4-dudas";
import { V4, checkV4, fV4 } from "./tema4";

/** Cálculo · Tema 4 · 4. Diferenciabilidad, diferencial y plano tangente. */

type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { a: V4.initialA, b: V4.initialB, checked: false };
const inRange = (v: unknown, fallback: number) => (typeof v === "number" && v >= V4.min && v <= V4.max ? v : fallback);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: inRange(s.a, V4.initialA), b: inRange(s.b, V4.initialB), checked: s.checked === true };
};

const CAJA = { xMin: -2, xMax: 2, yMin: -2, yMax: 2, zMin: -2.5, zMax: 4.5 };
const Z0 = fV4(V4.x0, V4.y0);

/** Superficie y su plano tangente en P. */
function TangenteFigure({ beat, normal = false }: { beat: number; normal?: boolean }) {
  return (
    <Escena3D label="Superficie z = 4 − x² − y²/2 y su plano tangente en P(−1; −1; 2,5), que la toca sin cortarla alrededor de P" caja={CAJA} alturaZ={0.8}>
      {(p) => (
        <>
          <Superficie p={p} f={fV4} n={18} opacity={0.85} />
          {(beat >= 1 || normal) && <Plano3D p={p} x0={V4.x0} y0={V4.y0} z0={Z0} a={V4.a} b={V4.b} r={0.9} color={CAL.ok} opacity={0.35} />}
          <Punto3D p={p} x={V4.x0} y={V4.y0} z={Z0} color={CAL.bad} />
          {normal && beat >= 1 && <Flecha3D p={p} de={[V4.x0, V4.y0, Z0]} a={[V4.x0 - 0.6 * 2, V4.y0 - 0.6 * 1, Z0 + 0.6]} color={CAL.p} />}
        </>
      )}
    </Escena3D>
  );
}

/** De cerca, la superficie y el plano casi coinciden: eso es la diferenciabilidad. */
function CercaFigure({ beat }: { beat: number }) {
  const caja = { xMin: -1.3, xMax: -0.7, yMin: -1.3, yMax: -0.7, zMin: 1.7, zMax: 3.3 };
  return (
    <Escena3D label="Vista de cerca alrededor de P: la superficie y el plano tangente casi coinciden" caja={caja} alturaZ={0.7}>
      {(p) => (
        <>
          <Superficie p={p} f={fV4} n={12} opacity={0.85} />
          {beat >= 1 && <Plano3D p={p} x0={V4.x0} y0={V4.y0} z0={Z0} a={V4.a} b={V4.b} r={0.3} color={CAL.ok} opacity={0.4} />}
          <Punto3D p={p} x={V4.x0} y={V4.y0} z={Z0} color={CAL.bad} />
        </>
      )}
    </Escena3D>
  );
}

function RetoFigure({ a, b, solved, onChange }: { a: number; b: number; solved: boolean; onChange: (a: number, b: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const clamp = (v: number) => Math.min(V4.max, Math.max(V4.min, v));
  return (
    <Escena3D
      label="Reto: plano por P(−1; −1; 2,5) con pendientes a en x y b en y, sobre la superficie z = 4 − x² − y²/2"
      caja={CAJA}
      alturaZ={0.8}
      interactive
      overlay={() => (
        <g>
          <Lectura x={14} y={14} w={118} lines={[`a = ${n(a)}`, `b = ${n(b)}`]} tone={solved ? "ok" : "neutral"} align="start" />
          <BotonSvg x={14} y={70} label="Bajar a" text="a −" w={50} onPress={() => onChange(clamp(a - V4.step), b)} disabled={a <= V4.min} />
          <BotonSvg x={70} y={70} label="Subir a" text="a +" w={50} onPress={() => onChange(clamp(a + V4.step), b)} disabled={a >= V4.max} />
          <BotonSvg x={14} y={102} label="Bajar b" text="b −" w={50} onPress={() => onChange(a, clamp(b - V4.step))} disabled={b <= V4.min} />
          <BotonSvg x={70} y={102} label="Subir b" text="b +" w={50} onPress={() => onChange(a, clamp(b + V4.step))} disabled={b >= V4.max} />
        </g>
      )}
    >
      {(p) => (
        <>
          <Superficie p={p} f={fV4} n={18} opacity={0.8} />
          <Linea3D p={p} puntos={muestras((x) => [x, V4.y0, fV4(x, V4.y0)], -2, 2)} color={CAL.f} width={2} />
          <Linea3D p={p} puntos={muestras((y) => [V4.x0, y, fV4(V4.x0, y)], -2, 2)} color={CAL.f} width={2} />
          <Plano3D p={p} x0={V4.x0} y0={V4.y0} z0={Z0} a={a} b={b} r={0.9} color={color} opacity={0.3} />
          <Linea3D p={p} puntos={[[V4.x0 - 0.9, V4.y0, Z0 - 0.9 * a], [V4.x0 + 0.9, V4.y0, Z0 + 0.9 * a]]} color={color} width={2.6} />
          <Linea3D p={p} puntos={[[V4.x0, V4.y0 - 0.9, Z0 - 0.9 * b], [V4.x0, V4.y0 + 0.9, Z0 + 0.9 * b]]} color={color} width={2.6} />
          <Punto3D p={p} x={V4.x0} y={V4.y0} z={Z0} color={CAL.bad} />
        </>
      )}
    </Escena3D>
  );
}

export default function V04Plano() {
  const [state, setState] = useNotebookState("cal4-04", INITIAL, validate);
  const result = state.checked ? checkV4(state.a, state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Diferenciabilidad", beats: 2, tutor: { doubts: V04_DOUBTS[0] } },
    { title: "La diferencial", beats: 2, tutor: { doubts: V04_DOUBTS[1] } },
    { title: "Plano tangente", beats: 2, tutor: { doubts: V04_DOUBTS[2] } },
    { title: "Cómo se calcula: el plano tangente", tutor: { doubts: V04_DOUBTS[3] } },
    { title: "Reto: el plano que solo toca", done: solved, tutor: { doubts: V04_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal4-04" title="Diferenciabilidad y plano tangente" level={LEVEL_4} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; parecerse a un plano">Diferenciabilidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>f es diferenciable en (x₀; y₀) si, cerca del punto, se parece a un plano hasta el primer orden:</p>
                    <Formula tex={String.raw`E(h, k) = f(x_0 + h, y_0 + k) - f(x_0, y_0) - f_x h - f_y k`} />
                    <Formula tex={String.raw`\lim_{(h, k) \to (0, 0)} \frac{E(h, k)}{\sqrt{h^2 + k^2}} = 0`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Diferenciable implica continua. Basta con que existan las parciales y una sea continua cerca del punto.</p>
                    <Note tone="red">Al revés no: puede haber parciales sin ser diferenciable, e incluso sin ser continua.</Note>
                  </Reveal>
                </div>
                <div>
                  <TangenteFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; el cambio, a primer orden">La diferencial</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La diferencial es la aplicación lineal que da el cambio aproximado de f al moverse (h; k):</p>
                    <Formula tex={String.raw`df(x_0, y_0)(h, k) = f_x(x_0, y_0)\,h + f_y(x_0, y_0)\,k`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por eso, cerca del punto:</p>
                    <Formula tex={String.raw`f(x_0 + h, y_0 + k) \approx f(x_0, y_0) + f_x h + f_y k`} />
                    <Note tone="blue">Su matriz es la fila (fx; fy): para funciones de varias salidas será la matriz jacobiana.</Note>
                  </Reveal>
                </div>
                <div>
                  <CercaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; las dos tangentes juntas">Plano tangente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El plano que contiene las tangentes de los dos cortes es el plano tangente:</p>
                    <Formula tex={String.raw`z = f(x_0, y_0) + f_x(x_0, y_0)(x - x_0) + f_y(x_0, y_0)(y - y_0)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un vector perpendicular al plano es (fx; fy; −1), o su opuesto, que es la flecha dibujada.</p>
                  </Reveal>
                </div>
                <div>
                  <TangenteFigure beat={beat} normal />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: el plano tangente</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide el plano tangente a z = f(x; y) en el punto de abscisas (x₀; y₀).</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal4-04-calculo"
                  steps={[
                    { tex: String.raw`z_0 = f(x_0, y_0)`, reason: "Se calcula la altura del punto." },
                    { tex: String.raw`f_x(x_0, y_0),\ f_y(x_0, y_0)`, reason: "Se calculan las dos parciales en el punto." },
                    { tex: String.raw`z = z_0 + f_x (x - x_0) + f_y (y - y_0)`, reason: "Se sustituye en la ecuación del plano." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el plano que solo toca</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  El plano pasa por P(−1; −1; 2,5) de <M tex={String.raw`z = 4 - x^2 - \frac{y^2}{2}`} /> con pendiente a en x y b en y. Ajusta las dos hasta que el plano sea tangente: que sus rectas sigan a las curvas azules en P.
                </p>
                <p className="nb-caption">Usa los botones del dibujo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure a={state.a} b={state.b} solved={solved} onChange={(a, b) => setState({ a, b, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

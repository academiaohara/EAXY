"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { CAL, LEVEL_4, Lectura } from "./dibujo";
import { Grafica, Punto } from "./grafica";
import { Escena3D, FlechaPx, Linea3D, muestras, Niveles, Punto3D, Rotulo3D, Superficie } from "./superficie";
import { V06_DOUBTS } from "./tema4-dudas";

/**
 * Cálculo · Tema 4 · 6. Derivadas segundas, teorema de Schwarz y matriz hessiana. Sin reto: el contenido es de
 * cálculo, no hay nada que construir en el dibujo; se practica en los ejercicios del tema.
 */

const silla = (x: number, y: number) => x * x - y * y;

/** Silla x² − y²: el corte en x es cóncavo hacia arriba (fxx > 0) y el corte en y hacia abajo (fyy < 0). */
function CurvaturaFigure({ beat }: { beat: number }) {
  const caja = { xMin: -1.5, xMax: 1.5, yMin: -1.5, yMax: 1.5, zMin: -2.4, zMax: 2.4 };
  return (
    <Escena3D label="Superficie z = x² − y²: el corte por y = 0 se curva hacia arriba (fxx = 2) y el corte por x = 0 hacia abajo (fyy = −2)" caja={caja} alturaZ={0.75}>
      {(p) => (
        <>
          <Superficie p={p} f={silla} n={18} opacity={0.82} />
          {beat >= 1 && (
            <>
              <Linea3D p={p} puntos={muestras((x) => [x, 0, x * x], -1.5, 1.5)} color={CAL.ok} width={3} />
              <Linea3D p={p} puntos={muestras((y) => [0, y, -y * y], -1.5, 1.5)} color={CAL.bad} width={3} />
              <Rotulo3D p={p} x={1.5} y={0} z={2.25} dx={8} anchor="start" color={CAL.ok}>
                fxx = 2
              </Rotulo3D>
              <Rotulo3D p={p} x={0} y={1.5} z={-2.25} dy={18} color={CAL.bad}>
                fyy = −2
              </Rotulo3D>
            </>
          )}
          <Punto3D p={p} x={0} y={0} z={0} color={CAL.p} />
        </>
      )}
    </Escena3D>
  );
}

/** Árbol de derivadas: f → fx, fy → las cuatro segundas, con las cruzadas iguales. */
function ArbolFigure({ beat }: { beat: number }) {
  const card = (x: number, y: number, text: string, tone: "neutral" | "ok" | "p" = "neutral") => <Lectura x={x} y={y} w={92} lines={[text]} tone={tone} />;
  const cruzada = beat >= 1 ? "ok" : "neutral";
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="De f salen fx y fy; de cada una, dos derivadas segundas. Las cruzadas fxy y fyx coinciden si son continuas">
      <title>Árbol de derivadas segundas</title>
      <FlechaPx from={[240, 58]} to={[140, 112]} color={CAL.muted} width={1.6} />
      <FlechaPx from={[240, 58]} to={[340, 112]} color={CAL.muted} width={1.6} />
      <FlechaPx from={[124, 150]} to={[70, 222]} color={CAL.muted} width={1.6} />
      <FlechaPx from={[156, 150]} to={[190, 222]} color={CAL.muted} width={1.6} />
      <FlechaPx from={[324, 150]} to={[290, 222]} color={CAL.muted} width={1.6} />
      <FlechaPx from={[356, 150]} to={[410, 222]} color={CAL.muted} width={1.6} />
      {card(194, 22, "f")}
      {card(94, 116, "fx", "p")}
      {card(294, 116, "fy", "p")}
      {card(24, 226, "fxx")}
      {card(144, 226, "fxy", cruzada)}
      {card(244, 226, "fyx", cruzada)}
      {card(364, 226, "fyy")}
      {beat >= 1 && (
        <text x={240} y={292} textAnchor="middle" fontSize={15} fontWeight={700} fill={CAL.ok}>
          =
        </text>
      )}
    </svg>
  );
}

/** Mapa de la silla: hipérbolas de nivel y la hessiana en el origen. */
function HessianaFigure({ beat }: { beat: number }) {
  return (
    <Grafica
      label="Curvas de nivel de x² − y²: hipérbolas alrededor del origen, donde la hessiana tiene determinante −4"
      vista={{ xMin: -2.6, xMax: 2.6, yMin: -1.7, yMax: 1.7 }}
      overlay={() => beat >= 1 && <Lectura x={300} y={18} w={160} lines={["H = (2  0; 0  −2)", "det H = −4"]} tone="p" align="start" />}
    >
      {(e) => (
        <>
          <Niveles e={e} f={silla} niveles={[-2, -1, -0.4, 0.4, 1, 2]} color={CAL.f} />
          <Niveles e={e} f={silla} niveles={[0]} color={CAL.muted} width={1} />
          <Punto e={e} x={0} y={0} color={CAL.p} />
        </>
      )}
    </Grafica>
  );
}

export default function V06Segundas() {
  const pages: NotebookPage[] = [
    { title: "Derivadas segundas", beats: 2, tutor: { doubts: V06_DOUBTS[0] } },
    { title: "Teorema de Schwarz", beats: 2, tutor: { doubts: V06_DOUBTS[1] } },
    { title: "Matriz hessiana", beats: 2, tutor: { doubts: V06_DOUBTS[2] } },
    { title: "Cómo se calcula: la hessiana", tutor: { doubts: V06_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="cal4-06" title="Derivadas segundas y hessiana" level={LEVEL_4} pages={pages} onReset={() => undefined}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; derivar otra vez">Derivadas segundas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las parciales son otra vez funciones de (x; y), y se pueden volver a derivar. Salen cuatro:</p>
                    <Formula tex={String.raw`f_{xx} = \frac{\partial^2 f}{\partial x^2},\quad f_{xy} = \frac{\partial^2 f}{\partial y\,\partial x},\quad f_{yx} = \frac{\partial^2 f}{\partial x\,\partial y},\quad f_{yy} = \frac{\partial^2 f}{\partial y^2}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>fxx mide cómo se curva el corte en la dirección x, como f″ en una variable: positiva, hacia arriba; negativa, hacia abajo.</p>
                    <Note tone="blue">fxy: primero se deriva respecto de x y después respecto de y.</Note>
                  </Reveal>
                </div>
                <div>
                  <CurvaturaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; el orden no importa">Teorema de Schwarz</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con f = x³y²:</p>
                    <Formula tex={String.raw`f_x = 3x^2y^2 \Rightarrow f_{xy} = 6x^2y;\qquad f_y = 2x^3y \Rightarrow f_{yx} = 6x^2y`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Schwarz: si existen fx, fy y fxy cerca del punto, y fxy es continua en él, las cruzadas coinciden.</p>
                    <Formula tex={String.raw`f_{xy}(x_0, y_0) = f_{yx}(x_0, y_0)`} />
                  </Reveal>
                </div>
                <div>
                  <ArbolFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; las segundas en una matriz">Matriz hessiana</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La matriz hessiana reúne las cuatro segundas; con Schwarz es simétrica:</p>
                    <Formula tex={String.raw`H f(x_0, y_0) = \begin{pmatrix} f_{xx} & f_{xy} \\ f_{yx} & f_{yy} \end{pmatrix}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Su determinante es el hessiano. Para x² − y² en el origen vale 2 · (−2) − 0 = −4: lo usaremos para clasificar extremos.</p>
                  </Reveal>
                </div>
                <div>
                  <HessianaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: la hessiana</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Se pide la matriz hessiana de f en un punto.</p>
                <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
              </div>
              <WorkedSteps
                id="cal4-06-calculo"
                steps={[
                  { tex: String.raw`f_x,\ f_y`, reason: "Se calculan las parciales primeras." },
                  { tex: String.raw`f_{xx},\ f_{xy},\ f_{yy}`, reason: "Se derivan otra vez; con Schwarz basta una cruzada." },
                  { tex: String.raw`H(x_0, y_0)`, reason: "Se sustituye el punto y se ordenan en la matriz." },
                  { tex: String.raw`\det H = f_{xx}f_{yy} - f_{xy}^2`, reason: "Si se pide, se calcula el hessiano." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Punto, Rotulo } from "../uni-calc/grafica";
import { ArrastreRejilla, Plano, Vector, type Cx } from "./plano";
import { FlechaPaso, Hoja } from "./matriz";
import { D02_DOUBTS } from "./tema4-dudas";
import { LEVEL, R2, checkR2, derivadasR2 } from "./tema4";

/** Álgebra Lineal · Tema 4 · 2. Una aplicación lineal queda determinada por las imágenes de una base; sistemas libres y ligados. */

type State = { c1: Cx; c2: Cx; checked: boolean };
const INITIAL: State = { c1: R2.c1, c2: R2.c2, checked: false };
const enRejilla = (v: unknown, fallback: Cx): Cx =>
  Array.isArray(v) && v.length === 2 && Number.isInteger(v[0]) && Number.isInteger(v[1]) && v[0] >= R2.min[0] && v[0] <= R2.max[0] && v[1] >= R2.min[1] && v[1] <= R2.max[1]
    ? (v as Cx)
    : fallback;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { c1: enRejilla(s.c1, R2.c1), c2: enRejilla(s.c2, R2.c2), checked: s.checked === true };
};

/** Base u₁ = (1; 0), u₂ = (0; 1) con imágenes T(u₁) = (2; 1), T(u₂) = (−1; 1); v = u₁ + 2u₂ va a T(u₁) + 2T(u₂). */
function ImagenesFigure({ beat }: { beat: number }) {
  return (
    <Plano label="Conocidas las imágenes de una base, la de cualquier vector sale con sus coordenadas: v = u₁ + 2u₂ va a T(u₁) + 2T(u₂)" centro={[0.6, 1.3]} alto={4.4} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Vector e={e} b={[1, 0]} color={CAL.f} />
          <Vector e={e} b={[0, 1]} color={CAL.g} />
          <Vector e={e} b={[1, 2]} color={CAL.muted} dashed />
          <Rotulo e={e} x={1} y={0} dx={0} dy={18} color={CAL.f}>u₁</Rotulo>
          <Rotulo e={e} x={0} y={1} dx={-8} dy={-4} color={CAL.g} anchor="end">u₂</Rotulo>
          <Rotulo e={e} x={1} y={2} dx={8} dy={4} color={CAL.muted} anchor="start">v = u₁ + 2u₂</Rotulo>
          {beat >= 1 && (
            <>
              <Vector e={e} b={[2, 1]} color={CAL.f} width={2.6} />
              <Vector e={e} b={[-1, 1]} color={CAL.g} width={2.6} />
              <Vector e={e} b={[0, 3]} color={CAL.p} width={2.6} />
              <Rotulo e={e} x={2} y={1} dx={8} dy={6} color={CAL.f} anchor="start">T(u₁)</Rotulo>
              <Rotulo e={e} x={-1} y={1} dx={-8} dy={4} color={CAL.g} anchor="end">T(u₂)</Rotulo>
              <Rotulo e={e} x={0} y={3} dx={10} dy={6} color={CAL.p} anchor="start">T(v) = T(u₁) + 2T(u₂)</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

/** Proyección sobre el eje x: e₁ y e₂ son libres, sus imágenes (1; 0) y (0; 0) no. */
function LibresFigure({ beat }: { beat: number }) {
  return (
    <Plano label="La proyección sobre el eje x lleva la base e₁, e₂ a (1; 0) y (0; 0): un sistema libre puede ir a uno ligado" centro={[0.8, 0.8]} alto={3.6} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Vector e={e} b={[1, 0]} color={CAL.f} />
          <Vector e={e} b={[1, 2]} color={CAL.g} />
          <Rotulo e={e} x={1} y={0} dx={0} dy={18} color={CAL.f}>u = (1; 0)</Rotulo>
          <Rotulo e={e} x={1} y={2} dx={8} dy={6} color={CAL.g} anchor="start">v = (1; 2)</Rotulo>
          {beat >= 1 && (
            <>
              <line x1={e.X(1)} y1={e.Y(2)} x2={e.X(1)} y2={e.Y(0)} stroke={CAL.muted} strokeWidth={1.4} strokeDasharray="5 4" />
              <Punto e={e} x={1} y={0} color={CAL.p} r={5.5} />
              <Rotulo e={e} x={1.2} y={0.9} dx={8} dy={0} color={CAL.p} anchor="start">T(u) = T(v) = (1; 0)</Rotulo>
              <Rotulo e={e} x={2.4} y={-0.4} dx={0} dy={14} color={CAL.bad}>ligado</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function DatosSueltosFigure({ beat }: { beat: number }) {
  const linea = (y: number, texto: string, color: string = CAL.ink) => (
    <text x={30} y={y} fontSize={15} fill={color}>
      {texto}
    </text>
  );
  return (
    <Hoja label="Datos que no vienen en una base: se despejan las imágenes de los vectores de la base canónica">
      <text x={30} y={30} fontSize={13} fill={CAL.muted}>
        Datos de un examen; T de ℝ³ en ℝ⁴
      </text>
      {linea(60, "e₁ + e₃ en Ker T")}
      {linea(86, "T(e₁ + e₂) = (0; 1; 1; 0);   T(e₃) = (0; 1; 0; 1)")}
      {beat >= 1 && (
        <>
          <FlechaPaso x={30} y={116} w={40} color={CAL.p} />
          <text x={84} y={122} fontSize={15} fill={CAL.p}>
            T(e₁) + T(e₃) = 0
          </text>
          {linea(156, "T(e₁) = −T(e₃) = (0; −1; 0; −1)", CAL.f)}
          {linea(186, "T(e₂) = T(e₁ + e₂) − T(e₁) = (0; 2; 1; 1)", CAL.g)}
          {linea(216, "T(e₃) = (0; 1; 0; 1)", CAL.p)}
          <text x={240} y={262} textAnchor="middle" fontSize={13} fill={CAL.muted}>
            Con las tres imágenes de la base, T queda fijada del todo.
          </text>
        </>
      )}
    </Hoja>
  );
}

function RetoFigure({ c1, c2, solved, onChange }: { c1: Cx; c2: Cx; solved: boolean; onChange: (c1: Cx, c2: Cx) => void }) {
  const { ta, tb } = derivadasR2(c1, c2);
  return (
    <Plano
      label="Reto: colocar T(e₁) y T(e₂) para que T(1; 1) = (3; 1) y T(1; −1) = (1; −1)"
      centro={[0.5, 0]}
      alto={6.4}
      ejes={["x", "y"]}
      interactive
      overlay={() => (
        <Lectura x={316} y={14} w={152} lines={[`T(1; 1) = (${ta[0]}; ${ta[1]})`, `T(1; −1) = (${tb[0]}; ${tb[1]})`]} tone={solved ? "ok" : "neutral"} />
      )}
    >
      {(e) => (
        <>
          <Punto e={e} x={R2.ta[0]} y={R2.ta[1]} color={CAL.muted} hueco r={6} />
          <Punto e={e} x={R2.tb[0]} y={R2.tb[1]} color={CAL.muted} hueco r={6} />
          <Rotulo e={e} x={R2.ta[0]} y={R2.ta[1]} dx={10} dy={4} color={CAL.muted} anchor="start">(3; 1)</Rotulo>
          <Rotulo e={e} x={R2.tb[0]} y={R2.tb[1]} dx={10} dy={14} color={CAL.muted} anchor="start">(1; −1)</Rotulo>
          {(ta[0] !== 0 || ta[1] !== 0) && <Vector e={e} b={ta} color={solved ? CAL.ok : CAL.p} dashed />}
          {(tb[0] !== 0 || tb[1] !== 0) && <Vector e={e} b={tb} color={solved ? CAL.ok : CAL.bad} dashed />}
          <Vector e={e} b={c1} color={CAL.f} />
          <Vector e={e} b={c2} color={CAL.g} />
          <ArrastreRejilla e={e} z={c1} label={`Imagen de e₁: (${c1[0]}; ${c1[1]})`} min={R2.min} max={R2.max} color={CAL.f} onChange={(z) => onChange(z, c2)} />
          <ArrastreRejilla e={e} z={c2} label={`Imagen de e₂: (${c2[0]}; ${c2[1]})`} min={R2.min} max={R2.max} color={CAL.g} onChange={(z) => onChange(c1, z)} />
        </>
      )}
    </Plano>
  );
}

export default function D02Base() {
  const [state, setState] = useNotebookState("alg4-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.c1, state.c2) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Basta con las imágenes de una base", beats: 2, tutor: { doubts: D02_DOUBTS[0] } },
    { title: "Sistemas libres y ligados", beats: 2, tutor: { doubts: D02_DOUBTS[1] } },
    { title: "Datos que no vienen en una base", beats: 2, tutor: { doubts: D02_DOUBTS[2] } },
    { title: "Cómo se calcula: T desde tres imágenes", tutor: { doubts: D02_DOUBTS[3] } },
    { title: "Reto: las imágenes de e₁ y e₂", done: solved, tutor: { doubts: D02_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg4-02" title="Imágenes de una base" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; pocos datos lo fijan todo">Basta con las imágenes de una base</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Si <M tex="B = \{u_1, \dots, u_n\}" /> es base de V, cada vector es <M tex="v = x_1 u_1 + \dots + x_n u_n" />, y por linealidad:
                    </p>
                    <Formula tex={String.raw`T(v) = x_1\,T(u_1) + \dots + x_n\,T(u_n)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Así, dando n vectores cualesquiera <M tex="w_1, \dots, w_n" /> de W hay <strong>una única</strong> aplicación lineal con <M tex="T(u_i) = w_i" />.
                    </p>
                    <Note tone="blue">Los datos tienen que ir sobre una base: sobre un sistema ligado pueden contradecirse.</Note>
                  </Reveal>
                </div>
                <div>
                  <ImagenesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; lo que se conserva y lo que no">Sistemas libres y ligados</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La imagen de un sistema <strong>ligado</strong> es ligada: la relación <M tex="\sum \lambda_i u_i = 0" /> pasa a <M tex="\sum \lambda_i T(u_i) = 0" /> con los mismos coeficientes.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La imagen de un sistema <strong>libre</strong> no tiene por qué ser libre: una proyección aplasta dos vectores libres en uno solo.</p>
                    <Note tone="blue">Las aplicaciones inyectivas sí conservan los sistemas libres.</Note>
                  </Reveal>
                </div>
                <div>
                  <LibresFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; despejar como en un sistema">Datos que no vienen en una base</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En los exámenes, T se da con frases sueltas: «tal vector está en el núcleo» o «la imagen de tal suma es…». Cada frase es una ecuación entre imágenes.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si los vectores de los datos forman base, se despejan las imágenes de la base canónica sumando y restando, como en un sistema.</p>
                    <Note tone="blue">«v en Ker T» quiere decir T(v) = 0.</Note>
                  </Reveal>
                </div>
                <div>
                  <DatosSueltosFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: T desde tres imágenes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    <M tex="T: \mathbb{R}^3 \to \mathbb{R}^2" /> cumple <M tex="T(1,1,0) = (1,2)" />, <M tex="T(0,1,1) = (0,1)" /> y <M tex="T(1,0,1) = (1,1)" />. Halla <M tex="T(x, y, z)" />.
                  </p>
                  <p className="nb-caption">Los tres vectores son base. Sumándolos sale (2, 2, 2), y de ahí todo lo demás.</p>
                </div>
                <WorkedSteps
                  id="alg4-02-calculo"
                  steps={[
                    { tex: String.raw`T(2,2,2) = (1,2) + (0,1) + (1,1) = (2,4) \Rightarrow T(1,1,1) = (1,2)`, reason: "Sumamos los tres datos y dividimos entre 2." },
                    { tex: String.raw`T(e_3) = T(1,1,1) - T(1,1,0) = (0,0)`, reason: "Restamos para aislar e₃." },
                    { tex: String.raw`T(e_1) = T(1,1,1) - T(0,1,1) = (1,1)`, reason: "Restamos para aislar e₁." },
                    { tex: String.raw`T(e_2) = T(1,1,1) - T(1,0,1) = (0,1)`, reason: "Restamos para aislar e₂." },
                    { tex: String.raw`T(x,y,z) = x(1,1) + y(0,1) + z(0,0) = (x,\ x + y)`, reason: "Combinamos las imágenes de la base canónica." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: las imágenes de e₁ y e₂</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">T es lineal, T(1, 1) = (3, 1) y T(1, −1) = (1, −1). Mueve las imágenes de e₁ (azul) y de e₂ (amarilla) hasta que las flechas discontinuas caigan en los puntos huecos.</p>
                <p className="nb-caption">Como (1, 1) = e₁ + e₂ y (1, −1) = e₁ − e₂, las discontinuas son T(e₁) + T(e₂) y T(e₁) − T(e₂).</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure c1={state.c1} c2={state.c2} solved={solved} onChange={(c1, c2) => setState({ c1, c2, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

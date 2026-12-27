"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { hsub } from "../svg-sub";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Rotulo, type Ejes } from "../uni-calc/grafica";
import { ArrastreRejilla, Plano, Vector, type Cx } from "./plano";
import { FlechaPaso, Hoja, Linea } from "./matriz";
import { D04_DOUBTS } from "./tema4-dudas";
import { LEVEL, R4, checkR4 } from "./tema4";

/** Álgebra Lineal · Tema 4 · 4. Matriz asociada y cambio de base: matrices equivalentes y semejantes; composición. */

type State = { p: Cx; checked: boolean };
const INITIAL: State = { p: R4.p, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const v = s.p;
  const ok =
    Array.isArray(v) && v.length === 2 && Number.isInteger(v[0]) && Number.isInteger(v[1]) && v[0] >= R4.min[0] && v[0] <= R4.max[0] && v[1] >= R4.min[1] && v[1] <= R4.max[1];
  return { p: ok ? (v as Cx) : R4.p, checked: s.checked === true };
};

/** Rejilla inclinada de B = {u = (1; 1), v = (−1; 1)}: rectas x + y = 2k (paralelas a v) e y − x = 2k (paralelas a u). */
function RejillaB({ e }: { e: Ejes }) {
  const ks = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
  return (
    <>
      {ks.map((k) => (
        <g key={k} opacity={0.28}>
          <Linea e={e} a={1} b={1} c={2 * k} color={CAL.g} width={1.2} />
          <Linea e={e} a={-1} b={1} c={2 * k} color={CAL.f} width={1.2} />
        </g>
      ))}
    </>
  );
}

const caja = (x: number, y: number, w: number, texto: string, color: string, fill: string) => (
  <g>
    <rect x={x} y={y} width={w} height={42} rx={10} fill={fill} stroke={color} strokeWidth={1.6} />
    <text x={x + w / 2} y={y + 27} textAnchor="middle" fontSize={15} fill={color}>
      {hsub(texto)}
    </text>
  </g>
);

/** Diagrama del cambio de base: arriba las bases canónicas con A; abajo las nuevas con M; P y Q en vertical. */
function CambioFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Diagrama del cambio de base: A en las bases de partida, M en las nuevas; P cambia la base de salida y Q la de llegada">
      {caja(40, 30, 130, "V con base B", CAL.ink, CAL.card)}
      {caja(310, 30, 130, "W con base C", CAL.ink, CAL.card)}
      <FlechaPaso x={176} y={51} w={128} label="A" color={CAL.ink} />
      {beat >= 1 && (
        <>
          {caja(40, 170, 130, "V con base B′", CAL.f, CAL.fTint)}
          {caja(310, 170, 130, "W con base C′", CAL.g, CAL.gTint)}
          <FlechaPaso x={176} y={191} w={128} label="M" color={CAL.p} />
          <line x1={105} y1={166} x2={105} y2={80} stroke={CAL.f} strokeWidth={1.8} />
          <path d="M105,74 l-5,9 h10 z" fill={CAL.f} />
          <text x={115} y={128} fontSize={14} fill={CAL.f}>
            P
          </text>
          <line x1={375} y1={166} x2={375} y2={80} stroke={CAL.g} strokeWidth={1.8} />
          <path d="M375,74 l-5,9 h10 z" fill={CAL.g} />
          <text x={385} y={128} fontSize={14} fill={CAL.g}>
            Q
          </text>
          <text x={240} y={128} textAnchor="middle" fontSize={17} fill={CAL.ok}>
            {hsub("Q M = A P")}
          </text>
          <text x={240} y={270} textAnchor="middle" fontSize={16} fill={CAL.ok}>
            {"M = Q⁻¹ A P"}
          </text>
        </>
      )}
    </Hoja>
  );
}

/** Endomorfismo con T(u) = 2u y T(v) = −v: en la canónica A = ½(1 3; 3 1); en B, diagonal. */
function SemejanteFigure({ beat }: { beat: number }) {
  return (
    <Plano label="En la base B = {u; v} el endomorfismo solo estira: T(u) = 2u y T(v) = −v; su matriz en B es diagonal" centro={[0, 1]} alto={4.8} ejes={["x", "y"]}>
      {(e) => (
        <>
          <RejillaB e={e} />
          <Vector e={e} b={R4.u} color={CAL.f} />
          <Vector e={e} b={R4.v} color={CAL.g} />
          <Rotulo e={e} x={1} y={1} dx={8} dy={12} color={CAL.f} anchor="start">u</Rotulo>
          <Rotulo e={e} x={-1} y={1} dx={-8} dy={12} color={CAL.g} anchor="end">v</Rotulo>
          {beat >= 1 && (
            <>
              <Vector e={e} b={[2, 2]} color={CAL.f} width={2.6} dashed />
              <Vector e={e} b={[1, -1]} color={CAL.g} width={2.6} dashed />
              <Rotulo e={e} x={2} y={2} dx={8} dy={4} color={CAL.f} anchor="start">T(u) = 2u</Rotulo>
              <Rotulo e={e} x={1} y={-1} dx={8} dy={4} color={CAL.g} anchor="start">T(v) = −v</Rotulo>
              <Rotulo e={e} x={-3.3} y={3.1} color={CAL.ok} anchor="start">en B: (2 0; 0 −1)</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function ComposicionFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Composición: primero T y después S; la matriz de S ∘ T es el producto de la de S por la de T, en ese orden">
      {caja(20, 40, 110, "ℝⁿ", CAL.f, CAL.fTint)}
      {caja(185, 40, 110, "ℝᵐ", CAL.ink, CAL.card)}
      {caja(350, 40, 110, "ℝᵖ", CAL.g, CAL.gTint)}
      <FlechaPaso x={134} y={61} w={46} label="T; A" color={CAL.f} />
      <FlechaPaso x={299} y={61} w={46} label="S; C" color={CAL.g} />
      {beat >= 1 && (
        <>
          <text x={240} y={150} textAnchor="middle" fontSize={17} fill={CAL.ink}>
            {"(S ∘ T)(v) = S(T(v)) = C (A X)"}
          </text>
          <text x={240} y={190} textAnchor="middle" fontSize={17} fill={CAL.ok}>
            matriz de S ∘ T = C A
          </text>
          <text x={240} y={240} textAnchor="middle" fontSize={13} fill={CAL.muted}>
            {"Se lee de derecha a izquierda: la que actúa primero va a la derecha."}
          </text>
          <text x={240} y={262} textAnchor="middle" fontSize={13} fill={CAL.muted}>
            {"C es p × m y A es m × n: el producto es p × n."}
          </text>
        </>
      )}
    </Hoja>
  );
}

function RetoFigure({ p, solved, onChange }: { p: Cx; solved: boolean; onChange: (p: Cx) => void }) {
  return (
    <Plano
      label="Reto: colocar T(w) para w = (2; 0) sabiendo que T(u) = 2u y T(v) = −v"
      centro={[0, 1]}
      alto={6.6}
      ejes={["x", "y"]}
      interactive
      overlay={() => <Lectura x={316} y={240} w={150} lines={["T(w)", `(${p[0]}; ${p[1]})`]} tone={solved ? "ok" : "neutral"} />}
    >
      {(e) => (
        <>
          <RejillaB e={e} />
          <Vector e={e} b={R4.u} color={CAL.f} />
          <Vector e={e} b={R4.v} color={CAL.g} />
          <Vector e={e} b={R4.w} color={CAL.ink} />
          <Rotulo e={e} x={1} y={1} dx={8} dy={12} color={CAL.f} anchor="start">u</Rotulo>
          <Rotulo e={e} x={-1} y={1} dx={-8} dy={12} color={CAL.g} anchor="end">v</Rotulo>
          <Rotulo e={e} x={2} y={0} dx={4} dy={18} color={CAL.ink}>w</Rotulo>
          {(p[0] !== 0 || p[1] !== 0) && <Vector e={e} b={p} color={solved ? CAL.ok : CAL.p} dashed />}
          <ArrastreRejilla e={e} z={p} label={`Punto T(w): (${p[0]}; ${p[1]})`} min={R4.min} max={R4.max} color={solved ? CAL.ok : CAL.p} onChange={onChange} />
        </>
      )}
    </Plano>
  );
}

export default function D04CambioBase() {
  const [state, setState] = useNotebookState("alg4-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.p) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Cambiar las bases de la matriz", beats: 2, tutor: { doubts: D04_DOUBTS[0] } },
    { title: "Matrices equivalentes y semejantes", beats: 2, tutor: { doubts: D04_DOUBTS[1] } },
    { title: "Composición de aplicaciones", beats: 2, tutor: { doubts: D04_DOUBTS[2] } },
    { title: "Cómo se calcula: otra base en la llegada", tutor: { doubts: D04_DOUBTS[3] } },
    { title: "Reto: T(w) con la matriz diagonal", done: solved, tutor: { doubts: D04_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg4-04" title="Cambio de base y composición" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; la misma aplicación con otras bases">Cambiar las bases de la matriz</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      A es la matriz de T respecto de B y C. Con bases nuevas B′ en V y C′ en W, P es la matriz de cambio de B′ a B y Q la de C′ a C.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por los dos caminos del diagrama se llega igual, así que QM = AP y la matriz nueva es:</p>
                    <Formula tex={String.raw`M = Q^{-1} A\, P`} />
                    <Note tone="blue">Si solo cambia la base de salida, Q = I y M = AP. Si solo cambia la de llegada, M = Q⁻¹A.</Note>
                  </Reveal>
                </div>
                <div>
                  <CambioFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; matrices de una misma aplicación">Matrices equivalentes y semejantes</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Dos matrices son <strong>equivalentes</strong> si <M tex="M = Q^{-1}AP" /> con P y Q inversibles: representan la misma aplicación en otras bases. Tienen el mismo rango.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      En un endomorfismo se usa la misma base a la salida y a la llegada, así que Q = P. Las matrices son <strong>semejantes</strong>:
                    </p>
                    <Formula tex={String.raw`M = P^{-1} A\, P`} />
                    <Note tone="blue">Las semejantes tienen el mismo determinante y la misma traza: det M = det A.</Note>
                  </Reveal>
                </div>
                <div>
                  <SemejanteFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; una aplicación detrás de otra">Composición de aplicaciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Si <M tex="T: V \to W" /> y <M tex="S: W \to U" /> son lineales, <M tex="S \circ T" />, que aplica primero T y después S, también lo es.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Su matriz es el producto de las matrices, con la de S a la izquierda:</p>
                    <Formula tex={String.raw`M(S \circ T) = M(S)\, M(T)`} />
                    <Note tone="blue">El producto de matrices no es conmutativo: S ∘ T y T ∘ S suelen ser distintas.</Note>
                  </Reveal>
                </div>
                <div>
                  <ComposicionFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: otra base en la llegada</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    La T de la hoja anterior tiene, en las canónicas, <M tex="A" /> con columnas <M tex="(0,-1,0,-1)" />, <M tex="(0,2,1,1)" /> y <M tex="(0,1,0,1)" />. Halla su matriz respecto de la canónica de ℝ³ y <M tex="C_1 = \{e'_1, e'_1 + e'_2, e'_1 + e'_3, e'_1 + e'_4\}" />.
                  </p>
                  <p className="nb-caption">Solo cambia la base de llegada: M = Q⁻¹A. Se pasa cada columna a coordenadas en C₁.</p>
                </div>
                <WorkedSteps
                  id="alg4-04-calculo"
                  steps={[
                    { tex: String.raw`a\,e'_1 + b(e'_1 + e'_2) + c(e'_1 + e'_3) + d(e'_1 + e'_4) = (a + b + c + d,\ b,\ c,\ d)`, reason: "Escribimos un vector genérico en la base C₁." },
                    { tex: String.raw`(y_1, y_2, y_3, y_4) \to (y_1 - y_2 - y_3 - y_4,\ y_2,\ y_3,\ y_4)_{C_1}`, reason: "Despejamos: así se pasan coordenadas canónicas a C₁." },
                    { tex: String.raw`(0,-1,0,-1) \to (2,-1,0,-1),\quad (0,2,1,1) \to (-4,2,1,1),\quad (0,1,0,1) \to (-2,1,0,1)`, reason: "Pasamos las tres columnas de A." },
                    { tex: String.raw`M = \begin{pmatrix} 2 & -4 & -2 \\ -1 & 2 & 1 \\ 0 & 1 & 0 \\ -1 & 1 & 1 \end{pmatrix}`, reason: "Las ponemos en columnas: es Q⁻¹A." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: T(w) con la matriz diagonal</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En la base B = {"{u, v}"} de la rejilla, T tiene matriz diagonal: T(u) = 2u y T(v) = −v. Coloca el punto T(w) para w = (2, 0).</p>
                <p className="nb-caption">Escribe w con los pasos de la rejilla, aplica la diagonal a esas coordenadas y vuelve al dibujo.</p>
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

"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Punto, Rotulo, type Ejes } from "../uni-calc/grafica";
import { ArrastreRejilla, Plano, Vector, type Cx } from "./plano";
import { Hoja, Linea } from "./matriz";
import { C04_DOUBTS } from "./tema3-dudas";
import { LEVEL, R4, checkR4, combinacion } from "./tema3";

/** Álgebra Lineal · Tema 3 · 4. Base, dimensión, coordenadas y teorema de la base incompleta. */

type State = { p: Cx; checked: boolean };
const INITIAL: State = { p: R4.p, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const v = s.p;
  const ok =
    Array.isArray(v) && v.length === 2 && Number.isInteger(v[0]) && Number.isInteger(v[1]) && v[0] >= R4.min[0] && v[0] <= R4.max[0] && v[1] >= R4.min[1] && v[1] <= R4.max[1];
  return { p: ok ? (v as Cx) : R4.p, checked: s.checked === true };
};

/** Rejilla inclinada de la base u = (1; 1), v = (−1; 1): rectas x + y = 2k (paralelas a v) e y − x = 2k (paralelas a u). */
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

function BaseFigure({ beat }: { beat: number }) {
  return (
    <Plano label="La base canónica de ℝ² y otra base formada por dos vectores no alineados" centro={[0.5, 0.8]} alto={5} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Vector e={e} b={[1, 0]} color={CAL.f} />
          <Vector e={e} b={[0, 1]} color={CAL.g} />
          <Rotulo e={e} x={1} y={0} dx={4} dy={18} color={CAL.f}>e₁</Rotulo>
          <Rotulo e={e} x={0} y={1} dx={-10} dy={4} color={CAL.g} anchor="end">e₂</Rotulo>
          {beat >= 1 && (
            <>
              <Vector e={e} b={[2, 1]} color={CAL.p} />
              <Vector e={e} b={[-1, 2]} color={CAL.p} />
              <Rotulo e={e} x={2} y={1} dx={8} dy={4} color={CAL.p} anchor="start">(2; 1)</Rotulo>
              <Rotulo e={e} x={-1} y={2} dx={-8} dy={-2} color={CAL.p} anchor="end">(−1; 2)</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function DimensionFigure({ beat }: { beat: number }) {
  const fila = (y: number, esp: string, base: string, dim: string) => (
    <g>
      <text x={24} y={y} fontSize={15} fill={CAL.ink}>
        {esp}
      </text>
      <text x={110} y={y} fontSize={14} fill={CAL.f}>
        {base}
      </text>
      <text x={456} y={y} textAnchor="end" fontSize={15} fontWeight={700} fill={CAL.ok}>
        {dim}
      </text>
    </g>
  );
  return (
    <Hoja label="Base canónica y dimensión de ℝⁿ, de los polinomios de grado como mucho n y de las matrices">
      <text x={24} y={30} fontSize={12} fill={CAL.muted}>
        espacio
      </text>
      <text x={110} y={30} fontSize={12} fill={CAL.muted}>
        base canónica
      </text>
      <text x={456} y={30} textAnchor="end" fontSize={12} fill={CAL.muted}>
        dimensión
      </text>
      {fila(66, "ℝⁿ", "e₁ = (1, 0, …, 0), …, eₙ", "n")}
      {beat >= 1 && fila(112, "ℝₙ[x]", "1, x, x², …, xⁿ", "n + 1")}
      {beat >= 1 && fila(158, "M₂", "las cuatro con un solo 1", "4")}
      {beat >= 2 && (
        <>
          <text x={24} y={220} fontSize={14} fill={CAL.ink}>
            Base incompleta: unos vectores libres se completan
          </text>
          <text x={24} y={244} fontSize={14} fill={CAL.ink}>
            hasta una base añadiendo vectores de otra base.
          </text>
          <text x={24} y={284} fontSize={13} fill={CAL.muted}>
            (1, 2, 0), (0, 1, 1) más e₃ = (0, 0, 1): base de ℝ³.
          </text>
        </>
      )}
    </Hoja>
  );
}

function CoordenadasFigure({ beat }: { beat: number }) {
  const u = R4.u;
  const v = R4.v;
  const p = combinacion(2, u, -1, v);
  return (
    <Plano label="El punto (3; 1) tiene coordenadas (2; −1) en la base u = (1; 1), v = (−1; 1)" centro={[0.8, 0.6]} alto={5.4} ejes={["x", "y"]}>
      {(e) => (
        <>
          {beat >= 1 && <RejillaB e={e} />}
          <Vector e={e} b={u} color={CAL.f} />
          <Vector e={e} b={v} color={CAL.g} />
          <Rotulo e={e} x={u[0]} y={u[1]} dx={8} dy={10} color={CAL.f} anchor="start">u</Rotulo>
          <Rotulo e={e} x={v[0]} y={v[1]} dx={-8} dy={-2} color={CAL.g} anchor="end">v</Rotulo>
          <Punto e={e} x={p[0]} y={p[1]} color={CAL.p} />
          <Rotulo e={e} x={p[0]} y={p[1]} dx={8} dy={-8} color={CAL.p} anchor="start">(3; 1)</Rotulo>
          {beat >= 1 && (
            <>
              <Vector e={e} b={[2, 2]} color={CAL.f} dashed />
              <Vector e={e} a={[2, 2]} b={p} color={CAL.g} dashed />
              <Rotulo e={e} x={p[0]} y={p[1]} dx={8} dy={14} color={CAL.p} anchor="start">= 2u − v: (2; −1) en B</Rotulo>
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
      label="Reto: colocar el punto que tiene coordenadas (2; −1) en la base B"
      centro={[0, 0]}
      alto={6.6}
      ejes={["x", "y"]}
      interactive
      overlay={() => <Lectura x={30} y={14} w={150} lines={["B = {u; v}", `canónica: (${p[0]}; ${p[1]})`]} tone={solved ? "ok" : "neutral"} />}
    >
      {(e) => (
        <>
          <RejillaB e={e} />
          <Vector e={e} b={R4.u} color={CAL.f} />
          <Vector e={e} b={R4.v} color={CAL.g} />
          <Rotulo e={e} x={R4.u[0]} y={R4.u[1]} dx={8} dy={10} color={CAL.f} anchor="start">u</Rotulo>
          <Rotulo e={e} x={R4.v[0]} y={R4.v[1]} dx={-8} dy={-2} color={CAL.g} anchor="end">v</Rotulo>
          <ArrastreRejilla e={e} z={p} label={`Punto P: (${p[0]}; ${p[1]}) en la canónica`} min={R4.min} max={R4.max} color={solved ? CAL.ok : CAL.p} onChange={onChange} />
        </>
      )}
    </Plano>
  );
}

export default function C04Base() {
  const [state, setState] = useNotebookState("alg3-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.p) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Base: libre y generador", beats: 2, tutor: { doubts: C04_DOUBTS[0] } },
    { title: "Dimensión y base incompleta", beats: 3, tutor: { doubts: C04_DOUBTS[1] } },
    { title: "Coordenadas en una base", beats: 2, tutor: { doubts: C04_DOUBTS[2] } },
    { title: "Cómo se calcula: base y dimensión de un subespacio", tutor: { doubts: C04_DOUBTS[3] } },
    { title: "Reto: el punto de coordenadas (2; −1)", done: solved, tutor: { doubts: C04_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg3-04" title="Base, dimensión y coordenadas" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; ni sobra ni falta ningún vector">Base: libre y generador</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una <strong>base</strong> de V es un sistema que a la vez es libre y generador de V: genera todo V y no tiene ningún vector de sobra.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un espacio tiene muchas bases. En el plano, dos vectores cualesquiera que no estén alineados forman una base.</p>
                    <Note tone="blue">Un sistema generador con vectores de sobra se convierte en base quitando los que son combinación de los demás.</Note>
                  </Reveal>
                </div>
                <div>
                  <BaseFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; el número de vectores de una base">Dimensión y base incompleta</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Todas las bases de V tienen el mismo número de vectores: es la <strong>dimensión</strong>, dim V. El subespacio {"{0}"} tiene dimensión 0.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Polinomios y matrices: <M tex="\dim \mathbb{R}_n[x] = n + 1" /> y <M tex="\dim M_{m \times n} = mn" />. Si dim V = n, n vectores libres ya son base, y n vectores generadores también.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El <strong>teorema de la base incompleta</strong> dice que todo sistema libre se puede completar hasta una base. Se añaden vectores de una base conocida y se comprueba el rango.</p>
                  </Reveal>
                </div>
                <div>
                  <DimensionFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; las cifras que describen un vector">Coordenadas en una base</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si B = {"{u₁, …, uₙ}"} es base, cada vector se escribe de <strong>una sola forma</strong> como combinación de ella. Los coeficientes son sus coordenadas en B:</p>
                    <Formula tex={String.raw`w = x_1 u_1 + \dots + x_n u_n \ \Rightarrow\ w = (x_1, \dots, x_n)_B`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La base dibuja una rejilla inclinada. Las coordenadas cuentan cuántos pasos se dan en cada dirección de la base para llegar al punto.</p>
                    <Note tone="blue">El mismo vector tiene coordenadas distintas en cada base: hay que decir siempre en cuál.</Note>
                  </Reveal>
                </div>
                <div>
                  <CoordenadasFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: base y dimensión de un subespacio</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Base y dimensión de <M tex="U = \{p \in \mathbb{R}_2[x] : p(1) = 0\}" />.
                  </p>
                  <p className="nb-caption">Se escribe la condición sobre los coeficientes, se despeja y se separa por parámetros.</p>
                </div>
                <WorkedSteps
                  id="alg3-04-calculo"
                  steps={[
                    { tex: String.raw`p = a + bx + cx^2,\quad p(1) = a + b + c = 0`, reason: "Escribimos un polinomio genérico y aplicamos la condición." },
                    { tex: String.raw`a = -b - c`, reason: "Despejamos un coeficiente: los otros dos quedan libres." },
                    { tex: String.raw`p = -b - c + bx + cx^2 = b(x - 1) + c(x^2 - 1)`, reason: "Agrupamos lo que va con cada parámetro." },
                    { tex: String.raw`B_U = \{x - 1,\ x^2 - 1\},\quad \dim U = 2`, reason: "Generan U y son libres (tienen distinto grado): son base." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el punto de coordenadas (2; −1)</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La base es B = {"{u, v}"}, con la rejilla inclinada que dibuja. Lleva P al punto cuyas coordenadas en B son (2; −1).</p>
                <p className="nb-caption">La tarjeta solo da las coordenadas en la base canónica. P salta de nudo en nudo de la cuadrícula.</p>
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

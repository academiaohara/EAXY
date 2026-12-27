"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { BotonSvg, CAL, Lectura } from "../uni-calc/dibujo";
import { Punto, Rotulo } from "../uni-calc/grafica";
import { Plano, Poligono, Vector, type Cx } from "./plano";
import { Hoja, Linea, MatrizSvg } from "./matriz";
import { C02_DOUBTS } from "./tema3-dudas";
import { LEVEL, R2, checkR2, combinacion } from "./tema3";

/** Álgebra Lineal · Tema 3 · 2. Combinación lineal, subespacio generado y sistema generador. */

type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { a: R2.a, b: R2.b, checked: false };
const enRango = (v: unknown, fb: number) => (Number.isInteger(v) && (v as number) >= R2.min && (v as number) <= R2.max ? (v as number) : fb);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: enRango(s.a, R2.a), b: enRango(s.b, R2.b), checked: s.checked === true };
};

const U: Cx = [2, 0];
const V: Cx = [1, 1.5];

function CombinacionFigure({ beat }: { beat: number }) {
  const w = combinacion(1, U, 2, V);
  return (
    <Plano label="La combinación lineal w = u + 2v, encadenando los vectores" centro={[2, 1.6]} alto={5.4} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Vector e={e} b={U} color={CAL.f} />
          <Vector e={e} b={V} color={CAL.g} />
          <Rotulo e={e} x={U[0]} y={U[1]} dx={0} dy={18} color={CAL.f}>u</Rotulo>
          <Rotulo e={e} x={V[0]} y={V[1]} dx={-10} dy={-2} color={CAL.g} anchor="end">v</Rotulo>
          {beat >= 1 && (
            <>
              <Vector e={e} a={U} b={combinacion(1, U, 1, V)} color={CAL.g} />
              <Vector e={e} a={combinacion(1, U, 1, V)} b={w} color={CAL.g} />
              <Vector e={e} b={w} color={CAL.ok} width={2.6} />
              <Rotulo e={e} x={w[0]} y={w[1]} dx={8} dy={4} color={CAL.ok} anchor="start">w = u + 2v</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function GeneradoFigure({ beat }: { beat: number }) {
  return (
    <Plano label="Un vector genera una recta por el origen; dos no alineados generan todo el plano" centro={[0, 0]} alto={6} ejes={["x", "y"]}>
      {(e) => (
        <>
          {beat === 0 && (
            <>
              <Linea e={e} a={1} b={-2} c={0} color={CAL.f} width={2.6} />
              <Vector e={e} b={[2, 1]} color={CAL.f} />
              <Rotulo e={e} x={2} y={1} dx={6} dy={-8} color={CAL.f} anchor="start">u</Rotulo>
              <Rotulo e={e} x={-3.6} y={-1.8} dy={-10} color={CAL.f} anchor="start">⟨u⟩: recta</Rotulo>
            </>
          )}
          {beat >= 1 && (
            <>
              <Poligono e={e} pts={[[-6, -4], [6, -4], [6, 4], [-6, 4]]} color={CAL.ok} fill={CAL.okTint} fillOpacity={0.7} />
              <Vector e={e} b={[2, 1]} color={CAL.f} />
              <Vector e={e} b={[-1, 1.5]} color={CAL.g} />
              <Rotulo e={e} x={2} y={1} dx={6} dy={-8} color={CAL.f} anchor="start">u</Rotulo>
              <Rotulo e={e} x={-1} y={1.5} dx={-6} dy={-6} color={CAL.g} anchor="end">v</Rotulo>
              <Rotulo e={e} x={1.2} y={-2.2} color={CAL.ok} anchor="start">⟨u, v⟩ = ℝ²</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function SistemaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="w es combinación de u y v si el sistema con columnas u, v y término independiente w es compatible">
      <text x={30} y={40} fontSize={16} fill={CAL.ink}>
        a·u + b·v = w
      </text>
      <MatrizSvg x={30} y={60} filas={[["u₁", "v₁", "w₁"], ["u₂", "v₂", "w₂"], ["u₃", "v₃", "w₃"]]} sep={2} cw={44} marca={(_, j) => (j === 2 ? CAL.gTint : CAL.fTint)} />
      {beat >= 1 && (
        <>
          <text x={220} y={88} fontSize={15} fill={CAL.ok}>
            rg (u v) = rg (u v | w)
          </text>
          <text x={220} y={112} fontSize={13} fill={CAL.ok}>
            w está en ⟨u, v⟩
          </text>
          <text x={220} y={160} fontSize={15} fill={CAL.bad}>
            rg (u v) {"<"} rg (u v | w)
          </text>
          <text x={220} y={184} fontSize={13} fill={CAL.bad}>
            w no es combinación
          </text>
          <text x={240} y={250} textAnchor="middle" fontSize={13} fill={CAL.muted}>
            Los vectores van en columnas; los coeficientes son las incógnitas.
          </text>
        </>
      )}
    </Hoja>
  );
}

function RetoFigure({ a, b, solved, onChange }: { a: number; b: number; solved: boolean; onChange: (a: number, b: number) => void }) {
  const au = combinacion(a, R2.u, 0, R2.v);
  const p = combinacion(a, R2.u, b, R2.v);
  return (
    <Plano
      label="Reto: llegar a w combinando u y v"
      centro={[0.6, 1.8]}
      alto={8.4}
      ejes={["x", "y"]}
      interactive
      overlay={() => (
        <g>
          <Lectura x={316} y={196} w={150} lines={[`a = ${a};  b = ${b}`, `a·u + b·v = (${p[0]}; ${p[1]})`]} tone={solved ? "ok" : "neutral"} />
          <text x={318} y={266} fontSize={12} fill={CAL.f} fontWeight={700}>
            Veces u; a
          </text>
          <BotonSvg x={398} y={250} w={30} label="Disminuir a" text="−" color={CAL.f} disabled={a <= R2.min} onPress={() => onChange(a - 1, b)} />
          <BotonSvg x={434} y={250} w={30} label="Aumentar a" text="+" color={CAL.f} disabled={a >= R2.max} onPress={() => onChange(a + 1, b)} />
          <text x={318} y={296} fontSize={12} fill={CAL.g} fontWeight={700}>
            Veces v; b
          </text>
          <BotonSvg x={398} y={280} w={30} label="Disminuir b" text="−" color={CAL.g} disabled={b <= R2.min} onPress={() => onChange(a, b - 1)} />
          <BotonSvg x={434} y={280} w={30} label="Aumentar b" text="+" color={CAL.g} disabled={b >= R2.max} onPress={() => onChange(a, b + 1)} />
        </g>
      )}
    >
      {(e) => (
        <>
          <Punto e={e} x={R2.w[0]} y={R2.w[1]} color={CAL.bad} hueco r={7} />
          <Rotulo e={e} x={R2.w[0]} y={R2.w[1]} dx={10} dy={-8} color={CAL.bad} anchor="start">w</Rotulo>
          <Vector e={e} b={R2.u} color={CAL.f} width={1.6} />
          <Vector e={e} b={R2.v} color={CAL.g} width={1.6} />
          <Rotulo e={e} x={R2.u[0]} y={R2.u[1]} dx={8} dy={12} color={CAL.f} anchor="start">u</Rotulo>
          <Rotulo e={e} x={R2.v[0]} y={R2.v[1]} dx={-8} dy={-4} color={CAL.g} anchor="end">v</Rotulo>
          {a !== 0 && <Vector e={e} b={au} color={CAL.f} dashed />}
          {b !== 0 && <Vector e={e} a={au} b={p} color={CAL.g} dashed />}
          <Punto e={e} x={p[0]} y={p[1]} color={solved ? CAL.ok : CAL.p} />
        </>
      )}
    </Plano>
  );
}

export default function C02Combinacion() {
  const [state, setState] = useNotebookState("alg3-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.a, state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Combinación lineal", beats: 2, tutor: { doubts: C02_DOUBTS[0] } },
    { title: "Subespacio generado y sistema generador", beats: 2, tutor: { doubts: C02_DOUBTS[1] } },
    { title: "¿Es combinación lineal? Un sistema", beats: 2, tutor: { doubts: C02_DOUBTS[2] } },
    { title: "Cómo se calcula: un vector que no es combinación", tutor: { doubts: C02_DOUBTS[3] } },
    { title: "Reto: llegar a w con u y v", done: solved, tutor: { doubts: C02_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg3-02" title="Combinación lineal y sistema generador" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; multiplicar y sumar">Combinación lineal</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una <strong>combinación lineal</strong> de los vectores u₁, …, uₖ es cualquier vector que se obtiene multiplicándolos por números y sumando:</p>
                    <Formula tex={String.raw`w = \lambda_1 u_1 + \lambda_2 u_2 + \dots + \lambda_k u_k`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el dibujo se recorre u una vez y v dos veces, una flecha tras otra. Los números λᵢ son los <strong>coeficientes</strong> de la combinación.</p>
                    <Note tone="blue">El vector nulo es combinación de cualquier sistema: basta tomar todos los coeficientes 0.</Note>
                  </Reveal>
                </div>
                <div>
                  <CombinacionFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; todas las combinaciones a la vez">Subespacio generado y sistema generador</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El conjunto de todas las combinaciones lineales de u₁, …, uₖ es el <strong>subespacio generado</strong>, <M tex="\langle u_1, \dots, u_k \rangle" />. Un solo vector no nulo genera una recta por el origen.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si las combinaciones llenan todo V, el sistema es un <strong>sistema generador</strong> de V. Dos vectores del plano que no están alineados generan ℝ².</p>
                    <Note tone="blue">Un sistema generador puede tener vectores de sobra: añadir uno no quita nada de lo que ya se generaba.</Note>
                  </Reveal>
                </div>
                <div>
                  <GeneradoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; del vector al sistema de ecuaciones">¿Es combinación lineal? Un sistema</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Decidir si w es combinación de u y v es decidir si hay números a y b con a·u + b·v = w. Componente a componente, es un sistema lineal con incógnitas a y b.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por Rouché-Frobenius, w es combinación si añadir la columna w no aumenta el rango. Si el sistema es determinado, los coeficientes son únicos.</p>
                    <Note tone="blue">Con polinomios o matrices se hace igual, usando sus coordenadas.</Note>
                  </Reveal>
                </div>
                <div>
                  <SistemaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: un vector que no es combinación</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    ¿Es <M tex="w = (1, 0, 3)" /> combinación lineal de <M tex="u = (1, 1, 1)" /> y <M tex="v = (0, 1, -1)" />?
                  </p>
                  <p className="nb-caption">Se ponen u, v y w en columnas y se escalona la ampliada.</p>
                </div>
                <WorkedSteps
                  id="alg3-02-calculo"
                  steps={[
                    { tex: String.raw`\left(\begin{array}{cc|c} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 1 & -1 & 3 \end{array}\right)`, reason: "Escribimos u y v en columnas y w como término independiente." },
                    { tex: String.raw`F_2 - F_1,\ F_3 - F_1:\ \left(\begin{array}{cc|c} 1 & 0 & 1 \\ 0 & 1 & -1 \\ 0 & -1 & 2 \end{array}\right)`, reason: "Hacemos ceros en la primera columna." },
                    { tex: String.raw`F_3 + F_2:\ (0\ \ 0 \mid 1)`, reason: "Hacemos cero bajo el segundo pivote." },
                    { tex: String.raw`\operatorname{rg} (u\ v) = 2 < 3 = \operatorname{rg} (u\ v \mid w)`, reason: "La última fila dice 0 = 1: el sistema es incompatible." },
                    { tex: String.raw`w \notin \langle u, v \rangle`, reason: "No hay coeficientes que den w." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: llegar a w con u y v</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Cambia cuántas veces se recorren u y v hasta que la flecha acabe en el punto w.</p>
                <p className="nb-caption">Primero se recorre a veces u y, desde ahí, b veces v. Los coeficientes van de −2 a 3.</p>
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

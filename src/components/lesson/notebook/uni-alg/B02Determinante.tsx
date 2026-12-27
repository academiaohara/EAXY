"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Rotulo } from "../uni-calc/grafica";
import { Arco, ArrastreRejilla, Plano, Poligono, Vector, type Cx } from "./plano";
import { Hoja, MatrizSvg } from "./matriz";
import { B02_DOUBTS } from "./tema2-dudas";
import { LEVEL, R2, checkR2, det2 } from "./tema2";

/** Álgebra Lineal · Tema 2 · 2. Determinante: área con signo (orden 2) y regla de Sarrus (orden 3). */

type State = { c2: Cx; checked: boolean };
const INITIAL: State = { c2: R2.c2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.c2) && s.c2.length === 2 && s.c2.every((t) => Number.isInteger(t) && t >= -3 && t <= 4);
  return { c2: ok ? (s.c2 as Cx) : R2.c2, checked: s.checked === true };
};

const ang = (v: Cx) => Math.atan2(v[1], v[0]);

function Paralelogramo({ c1, c2, beat, signo = false }: { c1: Cx; c2: Cx; beat: number; signo?: boolean }) {
  const d = det2(c1, c2);
  const color = d > 0 ? CAL.ok : d < 0 ? CAL.bad : CAL.muted;
  return (
    <Plano label={`Columnas (${c1[0]}; ${c1[1]}) y (${c2[0]}; ${c2[1]}): determinante ${d}`} centro={[1.2, 0.6]} alto={4.6} ejes={["x", "y"]}>
      {(e) => (
        <>
          {beat >= 1 && <Poligono e={e} pts={[[0, 0], c1, [c1[0] + c2[0], c1[1] + c2[1]], c2]} color={color} fill={d > 0 ? CAL.okTint : CAL.badTint} />}
          <Vector e={e} b={c1} color={CAL.f} />
          <Vector e={e} b={c2} color={CAL.g} />
          <Rotulo e={e} x={c1[0]} y={c1[1]} dx={8} dy={12} color={CAL.f} anchor="start">{`(${c1[0]}; ${c1[1]})`}</Rotulo>
          <Rotulo e={e} x={c2[0]} y={c2[1]} dx={-6} dy={-6} color={CAL.g} anchor="end">{`(${c2[0]}; ${c2[1]})`}</Rotulo>
          {signo && beat >= 1 && <Arco e={e} desde={ang(c1)} hasta={ang(c2)} radio={34} color={color} flecha />}
          {beat >= 1 && (
            <Rotulo e={e} x={(c1[0] + c2[0]) / 2} y={(c1[1] + c2[1]) / 2} dy={5} color={color}>
              {`det = ${d}`}
            </Rotulo>
          )}
        </>
      )}
    </Plano>
  );
}

function SarrusFigure({ beat }: { beat: number }) {
  const x0 = 120;
  const y0 = 60;
  const cw = 60;
  const ch = 50;
  const P = (i: number, j: number) => [x0 + 10 + (j + 0.5) * cw, y0 + (i + 0.5) * ch] as const;
  const linea = (pts: (readonly [number, number])[], color: string, key: string) => (
    <polyline key={key} points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={color} strokeWidth={2.2} strokeOpacity={0.75} strokeLinejoin="round" />
  );
  const mas = [
    [P(0, 0), P(1, 1), P(2, 2)],
    [P(0, 1), P(1, 2), P(2, 0)],
    [P(0, 2), P(1, 0), P(2, 1)],
  ];
  const menos = [
    [P(0, 2), P(1, 1), P(2, 0)],
    [P(0, 0), P(1, 2), P(2, 1)],
    [P(0, 1), P(1, 0), P(2, 2)],
  ];
  return (
    <Hoja label="Regla de Sarrus: tres productos con signo más y tres con signo menos">
      <MatrizSvg x={x0} y={y0} filas={[["a_11", "a_12", "a_13"], ["a_21", "a_22", "a_23"], ["a_31", "a_32", "a_33"]]} cw={cw} ch={ch} />
      {mas.map((pts, k) => linea(pts, CAL.ok, `m${k}`))}
      {beat >= 1 && menos.map((pts, k) => linea(pts, CAL.bad, `n${k}`))}
      <text x={240} y={250} textAnchor="middle" fontSize={15} fill={CAL.ok}>
        + : la diagonal y los dos triángulos que la acompañan
      </text>
      {beat >= 1 && (
        <text x={240} y={278} textAnchor="middle" fontSize={15} fill={CAL.bad}>
          − : la otra diagonal y sus dos triángulos
        </text>
      )}
    </Hoja>
  );
}

function RetoFigure({ c2, solved, onChange }: { c2: Cx; solved: boolean; onChange: (c2: Cx) => void }) {
  const c1 = R2.c1;
  const d = det2(c1, c2);
  const color = solved ? CAL.ok : d > 0 ? CAL.f : d < 0 ? CAL.bad : CAL.muted;
  return (
    <Plano
      label="Reto: segunda columna para un determinante −4"
      centro={[0.5, 0]}
      alto={6.4}
      ejes={["x", "y"]}
      interactive
      overlay={() => <Lectura x={318} y={244} w={150} lines={[`det = 2·${c2[1]} − 1·${c2[0]} = ${d}`]} tone={solved ? "ok" : "neutral"} />}
    >
      {(e) => (
        <>
          <Poligono e={e} pts={[[0, 0], c1, [c1[0] + c2[0], c1[1] + c2[1]], c2]} color={color} fill={d >= 0 ? CAL.fTint : CAL.badTint} />
          {d !== 0 && <Arco e={e} desde={ang(c1)} hasta={ang(c1) + Math.sign(d) * Math.abs(Math.atan2(d, c1[0] * c2[0] + c1[1] * c2[1]))} radio={30} color={color} flecha />}
          <Vector e={e} b={c1} color={CAL.f} />
          <Rotulo e={e} x={2} y={1} dx={8} dy={12} color={CAL.f} anchor="start">(2; 1)</Rotulo>
          <Vector e={e} b={c2} color={CAL.g} />
          <ArrastreRejilla e={e} z={c2} label={`Segunda columna: (${c2[0]}; ${c2[1]})`} min={R2.min} max={R2.max} color={CAL.g} onChange={onChange} />
        </>
      )}
    </Plano>
  );
}

export default function B02Determinante() {
  const [state, setState] = useNotebookState("alg2-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.c2) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Determinante de orden 2: un área", beats: 2, tutor: { doubts: B02_DOUBTS[0] } },
    { title: "El signo: la orientación", beats: 2, tutor: { doubts: B02_DOUBTS[1] } },
    { title: "Orden 3: la regla de Sarrus", beats: 2, tutor: { doubts: B02_DOUBTS[2] } },
    { title: "Cómo se calcula: un determinante 3 × 3", tutor: { doubts: B02_DOUBTS[3] } },
    { title: "Reto: un determinante negativo", done: solved, tutor: { doubts: B02_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg2-02" title="Determinante" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; un número para cada matriz cuadrada">Determinante de orden 2: un área</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>A cada matriz cuadrada se le asocia un número, su <strong>determinante</strong>. En orden 2:</p>
                    <Formula tex={String.raw`\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Su valor absoluto es el <strong>área</strong> del paralelogramo de las dos columnas: lo que la matriz estira las áreas. Con (3; 1) y (1; 2): 3·2 − 1·1 = 5.</p>
                  </Reveal>
                </div>
                <div>
                  <Paralelogramo c1={[3, 1]} c2={[1, 2]} beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; área con signo">El signo: la orientación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si para ir de la primera columna a la segunda se gira en sentido antihorario, el determinante es positivo; en sentido horario, negativo. Cambiar el orden de las columnas cambia el signo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si las columnas están alineadas, el paralelogramo se aplasta: <strong>det = 0</strong>. Pasa justo cuando una columna es múltiplo de la otra.</p>
                    <Note tone="blue">det A ≠ 0 quiere decir que las columnas no están alineadas: la matriz no aplasta el plano y se puede deshacer.</Note>
                  </Reveal>
                </div>
                <div>
                  <Paralelogramo c1={[1, 2]} c2={[3, 1]} beat={beat} signo />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; seis productos de tres">Orden 3: la regla de Sarrus</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En orden 3 el determinante mide el volumen del paralelepípedo de las tres columnas. Se calcula con seis productos de tres elementos, uno de cada fila y de cada columna. Tres van con signo más:</p>
                    <Formula tex={String.raw`a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Y tres con signo menos, los de la otra diagonal:</p>
                    <Formula tex={String.raw`- a_{13}a_{22}a_{31} - a_{11}a_{23}a_{32} - a_{12}a_{21}a_{33}`} />
                    <Note tone="blue">Sarrus solo vale en orden 3. Para órdenes mayores se usan los adjuntos o se hacen ceros (lección siguiente).</Note>
                  </Reveal>
                </div>
                <div>
                  <SarrusFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: un determinante 3 × 3</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se calcula por Sarrus el determinante de <M tex="A = \begin{pmatrix} 1 & 2 & -1 \\ 2 & 5 & 1 \\ -1 & 1 & 4 \end{pmatrix}" />.</p>
                  <p className="nb-caption">En la lección siguiente sale lo mismo haciendo ceros.</p>
                </div>
                <WorkedSteps
                  id="alg2-02-calculo"
                  steps={[
                    { tex: String.raw`1 \cdot 5 \cdot 4 + 2 \cdot 1 \cdot (-1) + (-1) \cdot 2 \cdot 1 = 20 - 2 - 2 = 16`, reason: "Sumamos los tres productos con signo más." },
                    { tex: String.raw`(-1) \cdot 5 \cdot (-1) + 1 \cdot 1 \cdot 1 + 2 \cdot 2 \cdot 4 = 5 + 1 + 16 = 22`, reason: "Calculamos los tres productos de la otra diagonal." },
                    { tex: String.raw`\det A = 16 - 22 = -6`, reason: "Restamos el segundo bloque del primero." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: un determinante negativo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La primera columna es (2; 1). Coloca la segunda para que el determinante valga −4.</p>
                <p className="nb-caption">El área del paralelogramo es el valor absoluto; el giro de la azul a la amarilla da el signo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure c2={state.c2} solved={solved} onChange={(c2) => setState({ c2, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Punto, Rotulo } from "../uni-calc/grafica";
import { ArrastreRejilla, Plano, type Cx } from "./plano";
import { Hoja, Linea, MatrizSvg, ecuacion } from "./matriz";
import { B05_DOUBTS } from "./tema2-dudas";
import { LEVEL, R5, R5_RECTA1, TIPO_NOMBRE, checkR5, rectaPorDos, sistemaR5 } from "./tema2";

/** Álgebra Lineal · Tema 2 · 5. Sistemas lineales: forma matricial, los tres casos y el teorema de Rouché-Frobenius. */

type State = { p: Cx; q: Cx; checked: boolean };
const INITIAL: State = { p: R5.p, q: R5.qq, checked: false };
const enRejilla = (v: unknown, fb: Cx): Cx =>
  Array.isArray(v) && v.length === 2 && Number.isInteger(v[0]) && Number.isInteger(v[1]) && v[0] >= R5.min[0] && v[0] <= R5.max[0] && v[1] >= R5.min[1] && v[1] <= R5.max[1]
    ? (v as Cx)
    : fb;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { p: enRejilla(s.p, R5.p), q: enRejilla(s.q, R5.qq), checked: s.checked === true };
};

function MatricialFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Un sistema de tres ecuaciones escrito como A·X = B y como matriz ampliada">
      <text x={30} y={40} fontSize={16} fill={CAL.ink}>x − 2y + z = 7</text>
      <text x={30} y={66} fontSize={16} fill={CAL.ink}>2x − 5y + 2z = 6</text>
      <text x={30} y={92} fontSize={16} fill={CAL.ink}>3x + 2y − z = 1</text>
      {beat >= 1 && (
        <>
          <text x={250} y={40} fontSize={13} fill={CAL.muted}>
            A·X = B
          </text>
          <MatrizSvg x={196} y={52} filas={[[1, -2, 1], [2, -5, 2], [3, 2, -1]]} cw={34} ch={26} fontSize={15} color={CAL.f} />
          <MatrizSvg x={328} y={52} filas={[["x"], ["y"], ["z"]]} cw={26} ch={26} fontSize={15} />
          <text x={384} y={98} fontSize={16} fill={CAL.ink}>=</text>
          <MatrizSvg x={398} y={52} filas={[[7], [6], [1]]} cw={30} ch={26} fontSize={15} color={CAL.g} />
        </>
      )}
      {beat >= 1 && (
        <>
          <text x={150} y={176} fontSize={13} fill={CAL.muted}>
            Ampliada A* = (A | B)
          </text>
          <MatrizSvg x={140} y={188} filas={[[1, -2, 1, 7], [2, -5, 2, 6], [3, 2, -1, 1]]} cw={40} ch={28} sep={3} marca={(_, j) => (j === 3 ? CAL.gTint : CAL.fTint)} />
        </>
      )}
    </Hoja>
  );
}

function CasosFigure({ beat }: { beat: number }) {
  const casos = [
    { a: 1, b: -1, c: 1, nombre: "SCD: se cortan en un punto", color: CAL.ok },
    { a: 1, b: 1, c: -1, nombre: "SI: paralelas, no se tocan", color: CAL.bad },
    { a: 2, b: 2, c: 4, nombre: "SCI: la misma recta", color: CAL.p },
  ];
  const caso = casos[Math.min(beat, 2)]!;
  return (
    <Plano label={`Dos ecuaciones con dos incógnitas: ${caso.nombre}`} centro={[0.5, 0.5]} alto={6} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Linea e={e} a={1} b={1} c={2} color={CAL.f} />
          <Linea e={e} a={caso.a} b={caso.b} c={caso.c} color={caso.color} dashed={beat === 2} width={beat === 2 ? 3 : 2.2} />
          {beat === 0 && <Punto e={e} x={1.5} y={0.5} color={CAL.ok} />}
          <Rotulo e={e} x={0.5} y={3.1} color={CAL.f} anchor="start">x + y = 2</Rotulo>
          <Rotulo e={e} x={-1.8} y={-2} color={caso.color} anchor="start">{`${ecuacion(caso.a, caso.b, caso.c)}; ${caso.nombre}`}</Rotulo>
        </>
      )}
    </Plano>
  );
}

function RoucheFigure({ beat }: { beat: number }) {
  const caja = (x: number, y: number, w: number, texto: string, color: string, fill: string) => (
    <g>
      <rect x={x} y={y} width={w} height={38} rx={9} fill={fill} stroke={color} strokeWidth={1.6} />
      <text x={x + w / 2} y={y + 24} textAnchor="middle" fontSize={14} fill={color}>
        {texto}
      </text>
    </g>
  );
  return (
    <Hoja label="Rouché-Frobenius: comparar el rango de A, el de la ampliada y el número de incógnitas">
      {caja(130, 16, 220, "¿rg A = rg A*?", CAL.ink, CAL.card)}
      <line x1={190} y1={54} x2={110} y2={98} stroke={CAL.muted} strokeWidth={1.4} />
      <line x1={290} y1={54} x2={370} y2={98} stroke={CAL.muted} strokeWidth={1.4} />
      <text x={130} y={80} fontSize={12} fill={CAL.muted}>no</text>
      <text x={340} y={80} fontSize={12} fill={CAL.muted}>sí</text>
      {caja(20, 100, 180, "Incompatible (SI)", CAL.bad, CAL.badTint)}
      {caja(280, 100, 180, "Compatible", CAL.ok, CAL.okTint)}
      {beat >= 1 && (
        <>
          <line x1={330} y1={138} x2={260} y2={186} stroke={CAL.muted} strokeWidth={1.4} />
          <line x1={410} y1={138} x2={420} y2={186} stroke={CAL.muted} strokeWidth={1.4} />
          <text x={284} y={160} textAnchor="end" fontSize={12} fill={CAL.muted}>rango = n</text>
          <text x={424} y={160} fontSize={12} fill={CAL.muted}>rango {"<"} n</text>
          {caja(170, 188, 170, "Determinado (SCD)", CAL.ok, CAL.okTint)}
          {caja(350, 188, 124, "Indeterminado", CAL.p, CAL.pTint)}
          <text x={412} y={250} textAnchor="middle" fontSize={12} fill={CAL.p}>n − rango parámetros</text>
        </>
      )}
    </Hoja>
  );
}

function RetoFigure({ p, q, solved, onChange }: { p: Cx; q: Cx; solved: boolean; onChange: (p: Cx, q: Cx) => void }) {
  const r = rectaPorDos(p, q);
  const iguales = p[0] === q[0] && p[1] === q[1];
  const s = iguales ? null : sistemaR5(p, q);
  return (
    <Plano
      label="Reto: una segunda recta que deje el sistema incompatible"
      centro={[0, 0]}
      alto={6.4}
      ejes={["x", "y"]}
      interactive
      overlay={() => (
        <Lectura
          x={30}
          y={250}
          w={170}
          lines={s ? [`rg A = ${s.rA};  rg A* = ${s.rAmp}`, TIPO_NOMBRE[s.tipo]] : ["P y Q coinciden"]}
          tone={solved ? "ok" : "neutral"}
        />
      )}
    >
      {(e) => (
        <>
          <Linea e={e} a={R5_RECTA1.a} b={R5_RECTA1.b} c={R5_RECTA1.c} color={CAL.f} />
          <Rotulo e={e} x={-1.4} y={2.9} color={CAL.f} anchor="end">x + y = 2</Rotulo>
          {!iguales && <Linea e={e} a={r.a} b={r.b} c={r.c} color={solved ? CAL.ok : CAL.p} />}
          <ArrastreRejilla e={e} z={p} label={`Punto P de la segunda recta: (${p[0]}; ${p[1]})`} min={R5.min} max={R5.max} onChange={(z) => onChange(z, q)} />
          <ArrastreRejilla e={e} z={q} label={`Punto Q de la segunda recta: (${q[0]}; ${q[1]})`} min={R5.min} max={R5.max} onChange={(z) => onChange(p, z)} />
        </>
      )}
    </Plano>
  );
}

export default function B05Sistemas() {
  const [state, setState] = useNotebookState("alg2-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.p, state.q) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Un sistema es una matriz ampliada", beats: 2, tutor: { doubts: B05_DOUBTS[0] } },
    { title: "Tres casos posibles", beats: 3, tutor: { doubts: B05_DOUBTS[1] } },
    { title: "Teorema de Rouché-Frobenius", beats: 2, tutor: { doubts: B05_DOUBTS[2] } },
    { title: "Cómo se calcula: resolver por Gauss", tutor: { doubts: B05_DOUBTS[3] } },
    { title: "Reto: un sistema sin solución", done: solved, tutor: { doubts: B05_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg2-05" title="Sistemas y Rouché-Frobenius" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; coeficientes, incógnitas y términos independientes">Un sistema es una matriz ampliada</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un sistema de m ecuaciones lineales con n incógnitas tiene en cada ecuación las incógnitas multiplicadas por números y sumadas, igualadas a un término independiente.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se escribe <M tex="AX = B" />: A es la matriz de coeficientes, X la columna de incógnitas y B la de términos independientes. Al poner B junto a A sale la <strong>ampliada</strong> <M tex="A^* = (A \mid B)" />.</p>
                    <Note tone="blue">Las operaciones de fila sobre la ampliada no cambian las soluciones: son combinar ecuaciones.</Note>
                  </Reveal>
                </div>
                <div>
                  <MatricialFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; dos rectas en el plano">Tres casos posibles</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con dos incógnitas, cada ecuación es una recta y las soluciones son los puntos comunes. Si se cortan, hay una sola: <strong>compatible determinado</strong>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si son paralelas y distintas, no hay ninguna: <strong>incompatible</strong>. Los coeficientes son proporcionales, pero el término independiente no.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si son la misma recta, hay infinitas: <strong>compatible indeterminado</strong>. No hay más casos: nunca salen exactamente dos soluciones.</p>
                  </Reveal>
                </div>
                <div>
                  <CasosFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; decidir con rangos">Teorema de Rouché-Frobenius</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El sistema tiene solución si y solo si la columna B no añade rango:</p>
                    <Formula tex={String.raw`\text{compatible} \iff \operatorname{rg} A = \operatorname{rg} A^*`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si es compatible y el rango es el número de incógnitas n, la solución es única. Si es menor, hay infinitas con <M tex="n - \operatorname{rg} A" /> parámetros.</p>
                    <Note tone="blue">Un sistema homogéneo (B = 0) siempre es compatible: X = 0 es solución.</Note>
                  </Reveal>
                </div>
                <div>
                  <RoucheFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: resolver por Gauss</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se resuelve <M tex="x - 2y + z = 7,\ 2x - 5y + 2z = 6,\ 3x + 2y - z = 1" />.</p>
                  <p className="nb-caption">Se escalona la ampliada, se comparan rangos y se despeja de abajo arriba.</p>
                </div>
                <WorkedSteps
                  id="alg2-05-calculo"
                  steps={[
                    { tex: String.raw`\left(\begin{array}{ccc|c} 1 & -2 & 1 & 7 \\ 2 & -5 & 2 & 6 \\ 3 & 2 & -1 & 1 \end{array}\right)`, reason: "Escribimos la matriz ampliada." },
                    { tex: String.raw`F_2 - 2F_1,\ F_3 - 3F_1:\ \left(\begin{array}{ccc|c} 1 & -2 & 1 & 7 \\ 0 & -1 & 0 & -8 \\ 0 & 8 & -4 & -20 \end{array}\right)`, reason: "Hacemos ceros en la primera columna." },
                    { tex: String.raw`F_3 + 8F_2:\ \left(\begin{array}{ccc|c} 1 & -2 & 1 & 7 \\ 0 & -1 & 0 & -8 \\ 0 & 0 & -4 & -84 \end{array}\right)`, reason: "Hacemos cero bajo el segundo pivote." },
                    { tex: String.raw`\operatorname{rg} A = \operatorname{rg} A^* = 3 = n`, reason: "Contamos pivotes: es compatible determinado." },
                    { tex: String.raw`z = 21,\quad y = 8,\quad x = 7 + 16 - 21 = 2`, reason: "Despejamos de abajo arriba." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: un sistema sin solución</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La primera ecuación es x + y = 2. Mueve P y Q, que fijan la segunda recta, para que el sistema sea incompatible.</p>
                <p className="nb-caption">La tarjeta compara el rango de A con el de la ampliada. Los puntos saltan de nudo en nudo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure p={state.p} q={state.q} solved={solved} onChange={(p, q) => setState({ p, q, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow, Block } from "../fq2/fuerzas";
import { plainRelation } from "../format";

/** Física y Química 1.º Bachillerato · 11 Trabajo, energía y potencia · 1. Trabajo de una fuerza. */

/** Reto: comprimir un muelle de k = 400 N/m haciendo 8 J de trabajo. W = ½·k·x² → x = 0,2 m. */
export const K = 400;
export const TARGET_W = 8;
export const X_MAX = 0.3;
export const X_STEP = 0.02;

type State = { x: number; checked: boolean };
const INITIAL: State = { x: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.x === "number" && s.x >= 0 && s.x <= X_MAX && Math.abs(s.x / X_STEP - Math.round(s.x / X_STEP)) < 1e-9;
  return { x: ok ? (s.x as number) : 0, checked: s.checked === true };
};

export const springWork = (x: number) => Math.round(0.5 * K * x * x * 1e9) / 1e9;

export function checkSpring(x: number) {
  const w = springWork(x);
  if (w === TARGET_W) return { ok: true, message: "Conseguido: el área del triángulo es ½ · 0,2 m · 80 N = 8 J. La fuerza crece con x, por eso el trabajo no es F · x sino la mitad." };
  return { ok: false, message: `Comprimido ${num(x)} m, el área bajo F–x vale W ${plainRelation(w)} J. ${w < TARGET_W ? "Comprime más." : "Te has pasado."}` };
}

/** Ejes F–x del reto: x de 0 a 0,3 m, F de 0 a 120 N. */
const XP = (x: number) => 70 + x * 1200;
const FP = (f: number) => 250 - f * 1.5;

export default function L46Trabajo() {
  const [state, setState] = useNotebookState("fq1b-46", INITIAL, validate);
  const result = state.checked ? checkSpring(state.x) : null;
  const solved = result?.ok === true;
  const f = K * state.x;

  const pages: NotebookPage[] = [
    {
      title: "Qué es el trabajo",
      beats: 3,
      tutor: {
        say: ["Una fuerza trabaja cuando el cuerpo se desplaza y la fuerza tiene componente en esa dirección."],
        doubts: [{ id: "cansado", label: "Si sostengo una maleta quieto, ¿no hago trabajo?", message: "Sobre la maleta, no: no se desplaza. Tus músculos sí gastan energía, pero se convierte en calor, no en trabajo sobre la maleta." }],
      },
    },
    {
      title: "Fuerzas variables",
      beats: 3,
      tutor: {
        say: ["Si la fuerza cambia por el camino, el trabajo es el área bajo la gráfica F–x."],
        doubts: [{ id: "integral", label: "¿Y si la gráfica es una curva?", message: "Se suma el área de muchos rectángulos estrechos: es la integral W = ∫ F dx." }],
      },
    },
    {
      title: "Comprime el muelle",
      done: solved,
      tutor: {
        say: ["Comprime un muelle de 400 N/m hasta que el trabajo hecho sea 8 J."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El trabajo es el área del triángulo bajo F = k·x: ½·k·x²." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-46" title="Trabajo de una fuerza" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · W = F·d·cos α">Qué es el trabajo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se arrastra un baúl con una cuerda inclinada. Solo la componente de la fuerza a lo largo del suelo lo desplaza.</p>
                    <Formula tex="W = F\,d\cos\alpha" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si α &lt; 90°, la fuerza ayuda: W &gt; 0. El rozamiento, a 180°, hace trabajo negativo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Peso y normal son perpendiculares al suelo: no trabajan en un desplazamiento horizontal.</p>
                    <Note tone="blue">1 J = 1 N · 1 m.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Baúl arrastrado con una fuerza inclinada">
                    <line x1={20} x2={460} y1={220} y2={220} stroke={C.ink} />
                    <Block x={180} y={220} w={90} h={60} label="baúl" />
                    <Arrow x1={225} y1={190} x2={225 + 120 * 0.5} y2={190 - 120 * 0.866} color={C.curve} label="F" />
                    <line x1={225} x2={340} y1={190} y2={190} stroke={C.muted} strokeDasharray="4 4" />
                    <text x={250} y={182} fontSize={12} fill={C.muted}>
                      α
                    </text>
                    <Arrow x1={200} y1={250} x2={360} y2={250} color={C.ink} label="d" width={2} />
                    <Arrow x1={225} y1={204} x2={285} y2={204} color={C.tangent} label="F·cos α" width={2} />
                    {beat >= 1 && <Arrow x1={135} y1={210} x2={80} y2={210} color={C.derivative} label="Fr" width={2} />}
                    {beat >= 2 && <Arrow x1={160} y1={160} x2={160} y2={110} color={C.point} label="N" width={2} />}
                    {beat >= 2 && <Arrow x1={160} y1={222} x2={160} y2={272} color={C.point} label="P" width={2} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · área bajo F–x">Fuerzas variables</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con una fuerza constante, el trabajo es el rectángulo F·d de la gráfica F–x.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un muelle empuja más cuanto más se comprime: F = k·x es una recta que sale del origen.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El trabajo para comprimirlo es el área del triángulo.</p>
                    <Formula tex="W = \tfrac12 k x^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Área bajo la gráfica fuerza-desplazamiento">
                    <line x1={70} x2={440} y1={250} y2={250} stroke={C.muted} />
                    <line x1={70} x2={70} y1={250} y2={50} stroke={C.muted} />
                    <text x={440} y={270} textAnchor="end" fontSize={12} fill={C.muted}>
                      x
                    </text>
                    <text x={56} y={60} fontSize={12} fill={C.muted}>
                      F
                    </text>
                    {beat === 0 && <rect x={70} y={150} width={280} height={100} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />}
                    {beat === 0 && (
                      <text x={210} y={205} textAnchor="middle" fontSize={14} fill={C.curve}>
                        W = F · d
                      </text>
                    )}
                    {beat >= 1 && <line x1={70} y1={250} x2={400} y2={70} stroke={C.derivative} strokeWidth={3} />}
                    {beat >= 2 && <polygon points="70,250 330,250 330,108" fill={`${C.tangent}33`} stroke={C.tangent} />}
                    {beat >= 2 && (
                      <text x={250} y={236} textAnchor="middle" fontSize={14} fill={C.tangent}>
                        W = ½ · k · x²
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Comprime el muelle</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un muelle tiene k = 400 N/m. Comprímelo hasta que el trabajo que haces sobre él sea 8 J.</p>
                <p className="nb-caption">Arrastra el punto de la escala de compresión. El área sombreada bajo F–x es el trabajo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: compresión del muelle para hacer 8 julios de trabajo">
                  <line x1={70} x2={440} y1={250} y2={250} stroke={C.muted} />
                  <line x1={70} x2={70} y1={250} y2={50} stroke={C.muted} />
                  <text x={440} y={282} textAnchor="end" fontSize={12} fill={C.muted}>
                    x (m)
                  </text>
                  <text x={62} y={54} textAnchor="end" fontSize={12} fill={C.muted}>
                    F (N)
                  </text>
                  {[0.1, 0.2, 0.3].map((v) => (
                    <text key={v} x={XP(v)} y={266} textAnchor="middle" fontSize={11} fill={C.muted}>
                      {num(v, 1)}
                    </text>
                  ))}
                  {[40, 80, 120].map((v) => (
                    <text key={v} x={62} y={FP(v) + 4} textAnchor="end" fontSize={11} fill={C.muted}>
                      {v}
                    </text>
                  ))}
                  <line x1={XP(0)} y1={FP(0)} x2={XP(X_MAX)} y2={FP(K * X_MAX)} stroke={C.muted} strokeDasharray="5 5" />
                  {state.x > 0 && <polygon points={`${XP(0)},${FP(0)} ${XP(state.x)},${FP(0)} ${XP(state.x)},${FP(f)}`} fill={`${solved ? C.tangent : C.derivative}33`} stroke={solved ? C.tangent : C.derivative} strokeWidth={2} />}
                  <text x={110} y={80} fontSize={14} fill={solved ? C.tangent : C.ink}>
                    {`W ${plainRelation(springWork(state.x))} J`}
                  </text>
                  <Scale x0={180} y={296} width={180} min={0} max={X_MAX} step={X_STEP} value={state.x} label="compresión" unit="m" color={C.point} onChange={(v) => setState((s) => { const x = Math.round(v / X_STEP) * X_STEP; const r = Math.round(x * 100) / 100; return s.x === r ? s : { x: r, checked: false }; })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

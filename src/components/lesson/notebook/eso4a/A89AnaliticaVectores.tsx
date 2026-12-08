"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Arrow, Dot, GridHandle, Plane, PText } from "./analitica-dibujo";
import { checkVectorIgual, V89, type V } from "./analitica";

export { checkVectorIgual };

type State = { d: V; checked: boolean };
const INITIAL: State = { d: [8, 2], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const d = Array.isArray(s.d) ? s.d : INITIAL.d;
  return { d: [Math.round(num(d[0], 8, -3, 10)), Math.round(num(d[1], 2, -1, 6))], checked: s.checked === true };
};

export default function A89AnaliticaVectores() {
  const [state, setState] = useNotebookState("n4a-89", INITIAL, validate);
  const result = state.checked ? checkVectorIgual(state.d) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Una flecha entre dos puntos",
      beats: 3,
      tutor: {
        say: ["Las coordenadas de un vector dicen cuánto se avanza en horizontal y en vertical para ir del origen al extremo."],
        doubts: [{ id: "orden", label: "¿Es B − A o A − B?", message: "Siempre extremo menos origen: AB = B − A." }],
      },
    },
    {
      title: "Sentido contrario",
      beats: 3,
      tutor: {
        say: ["AB y BA son la misma flecha recorrida al revés: sus coordenadas son opuestas."],
        doubts: [{ id: "modulo", label: "¿Miden lo mismo?", message: "Sí: tienen el mismo módulo y la misma dirección. Solo cambia el sentido." }],
      },
    },
    {
      title: "Vectores iguales",
      beats: 3,
      tutor: {
        say: ["Dos vectores son iguales si tienen las mismas coordenadas, aunque empiecen en puntos distintos."],
        doubts: [{ id: "traslado", label: "¿Entonces un vector se puede mover?", message: "Sí: al trasladarlo sin girarlo ni estirarlo sigue siendo el mismo vector." }],
      },
    },
    {
      title: "Reto: un vector igual",
      done: solved,
      tutor: {
        say: ["Arrastra D para que el vector CD sea igual a AB."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "AB = (4, 2): desde C hay que avanzar 4 a la derecha y subir 2." }],
      },
    },
  ];

  const A: V = [1, 1];
  const B: V = [6, 3];

  return (
    <Notebook lessonId="n4a-89" title="Vectores en el plano" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · coordenadas de un vector">Una flecha entre dos puntos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    El <strong>vector</strong> AB es la flecha que va del origen A al extremo B.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <p>De A(1, 1) a B(6, 3) se avanzan 5 hacia la derecha y se suben 2.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Esas son sus coordenadas: extremo menos origen.</p>
                    <Formula tex="\overrightarrow{AB} = B - A = (6 - 1,\ 3 - 1) = (5, 2)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Con A(1, 1) y B(−2, 7): AB = (−3, 6). Una coordenada negativa es avanzar hacia la izquierda o hacia abajo.</Note>
                  </Reveal>
                </div>
                <div>
                  <Plane label="Vector AB de A(1, 1) a B(6, 3)">
                    {(plot) => (
                      <>
                        {beat >= 0 && (
                          <>
                            <line x1={plot.x(1)} x2={plot.x(6)} y1={plot.y(1)} y2={plot.y(1)} stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" pointerEvents="none" />
                            <line x1={plot.x(6)} x2={plot.x(6)} y1={plot.y(1)} y2={plot.y(3)} stroke={C.tangent} strokeWidth={2} strokeDasharray="5 4" pointerEvents="none" />
                            <PText plot={plot} at={[3.5, 1]} dy={18} text="+5" color={C.secant} />
                            <PText plot={plot} at={[6, 2]} dx={10} dy={5} anchor="start" text="+2" color={C.tangent} />
                          </>
                        )}
                        <Arrow plot={plot} from={A} to={B} color={C.point} />
                        <Dot plot={plot} p={A} name="A" dx={-10} dy={-8} />
                        <Dot plot={plot} p={B} name="B" />
                        {beat >= 1 && <PText plot={plot} at={[3.5, 2]} dy={-12} text="(5, 2)" color={C.point} />}
                      </>
                    )}
                  </Plane>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · vector opuesto">Sentido contrario</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Si se recorre la flecha al revés, de B a A:</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\overrightarrow{BA} = A - B = (1 - 6,\ 1 - 3) = (-5, -2)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las coordenadas cambian de signo: BA es el <strong>opuesto</strong> de AB.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\overrightarrow{BA} = -\overrightarrow{AB}" />
                  </Reveal>
                </div>
                <div>
                  <Plane label="Vectores AB y BA">
                    {(plot) => (
                      <>
                        <Arrow plot={plot} from={A} to={B} color={C.point} />
                        {beat >= 0 && <Arrow plot={plot} from={[B[0], B[1] + 1.2]} to={[A[0], A[1] + 1.2]} color={C.derivative} />}
                        <Dot plot={plot} p={A} name="A" dx={-10} dy={14} />
                        <Dot plot={plot} p={B} name="B" dy={14} />
                        <PText plot={plot} at={[3.5, 2]} dy={20} text="AB = (5, 2)" color={C.point} />
                        {beat >= 0 && <PText plot={plot} at={[3.5, 3.2]} dy={-12} text="BA = (−5, −2)" color={C.derivative} />}
                      </>
                    )}
                  </Plane>
                </div>
              </div>
            </>
          );

        if (page === 2) {
          const starts: V[] = [
            [-2, 0],
            [2, 4],
            [5, -1],
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · vectores equipolentes">Vectores iguales</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Un vector no depende de dónde empiece: solo de cuánto avanza y cuánto sube.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Estas tres flechas tienen coordenadas (3, 2): son el mismo vector.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Tienen el mismo <strong>módulo</strong> (longitud), la misma <strong>dirección</strong> (son paralelas) y el mismo <strong>sentido</strong>.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Para dibujar un vector igual desde otro punto, se suman sus coordenadas al nuevo origen.</Note>
                  </Reveal>
                </div>
                <div>
                  <Plane label="Tres representantes del vector (3, 2)">
                    {(plot) => (
                      <>
                        {starts.map((s, i) => (
                          <g key={i}>
                            <Arrow plot={plot} from={s} to={[s[0] + 3, s[1] + 2]} color={C.point} />
                            <Dot plot={plot} p={s} color={C.point} />
                          </g>
                        ))}
                        <PText plot={plot} at={[3.5, 5]} dx={10} anchor="start" text="las tres: (3, 2)" color={C.point} />
                      </>
                    )}
                  </Plane>
                </div>
              </div>
            </>
          );
        }

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Un vector igual</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra D para que el vector <strong>CD</strong> sea igual al vector <strong>AB</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <Plane label="Reto: dibujar CD igual a AB">
                  {(plot) => (
                    <>
                      <Arrow plot={plot} from={V89.A} to={V89.B} color={C.curve} />
                      <Dot plot={plot} p={V89.A} name="A" color={C.curve} dx={-10} dy={14} />
                      <Dot plot={plot} p={V89.B} name="B" color={C.curve} />
                      <Arrow plot={plot} from={V89.C} to={state.d} color={ink} />
                      <Dot plot={plot} p={V89.C} name="C" dx={-10} dy={14} />
                      <PText plot={plot} at={state.d} dx={12} dy={-8} anchor="start" text="D" color={ink} />
                      <GridHandle plot={plot} p={state.d} label="Extremo D" color={ink} onChange={(d) => setState((s) => ({ ...s, d, checked: false }))} />
                    </>
                  )}
                </Plane>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

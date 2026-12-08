"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Scale } from "../fq2/movimiento";
import { Pendulum } from "./ciencia";

/** Física y Química 3.º ESO · 01 El trabajo científico · 1. Investigar: variables y control. */

/** Péndulo de referencia A: 1 m, 100 g, 10°. El alumno prepara el B para estudiar la masa. */
export const REF = { L: 1, m: 100, ang: 10 };

type State = { L: number; m: number; ang: number; checked: boolean };
const INITIAL: State = { L: 0.5, m: 100, ang: 20, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const okL = typeof s.L === "number" && Number.isInteger(s.L * 4) && s.L >= 0.25 && s.L <= 1.5;
  const okM = typeof s.m === "number" && Number.isInteger(s.m / 50) && s.m >= 50 && s.m <= 300;
  const okA = typeof s.ang === "number" && Number.isInteger(s.ang / 5) && s.ang >= 5 && s.ang <= 30;
  return { L: okL ? (s.L as number) : INITIAL.L, m: okM ? (s.m as number) : INITIAL.m, ang: okA ? (s.ang as number) : INITIAL.ang, checked: s.checked === true };
};

/** Periodo de un péndulo simple (s) de longitud L (m). No depende de la masa. */
export const period = (L: number) => 2 * Math.PI * Math.sqrt(L / 9.8);

export function checkFair(L: number, m: number, ang: number) {
  const changed = [L !== REF.L && "la longitud", ang !== REF.ang && "el ángulo"].filter(Boolean) as string[];
  if (changed.length > 0)
    return { ok: false, message: `Además de la masa has cambiado ${changed.join(" y ")}. Si los periodos salen distintos, no sabrás qué variable ha influido.` };
  if (m === REF.m) return { ok: false, message: "Los dos péndulos son iguales: así no estás probando nada. Cambia la masa del B." };
  return { ok: true, message: `Conseguido: solo cambia la masa (${m} g frente a 100 g). Los dos tardan lo mismo, T ${plainRelation(period(1), 1)} s: la masa no influye en el periodo.` };
}

const PXM = 120;
const bob = (m: number) => 6 + m / 30;

export default function L01Pendulo() {
  const [state, setState] = useNotebookState("fq3-01", INITIAL, validate);
  const result = state.checked ? checkFair(state.L, state.m, state.ang) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Variables de una investigación",
      beats: 3,
      tutor: {
        say: ["Una investigación parte de una pregunta y de una hipótesis que se puede comprobar con un experimento."],
        doubts: [{ id: "repetir", label: "¿Por qué repetir la medida?", message: "Toda medida tiene error. Repetirla y hacer la media reduce el efecto de los errores al azar." }],
      },
    },
    {
      title: "Qué influye en el periodo",
      beats: 2,
      tutor: {
        say: ["El periodo es el tiempo que tarda el péndulo en hacer una oscilación completa, ida y vuelta."],
        doubts: [{ id: "angulo", label: "¿Y el ángulo?", message: "Para ángulos pequeños, de pocos grados, el periodo casi no depende del ángulo." }],
      },
    },
    {
      title: "Diseña un experimento justo",
      done: solved,
      tutor: {
        say: ["Quieres saber si la masa influye en el periodo. Prepara el péndulo B para compararlo con el A."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Solo puede cambiar la variable que estudias. Todo lo demás tiene que ser igual que en el A." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-01" title="Investigar: variables y control" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · qué se cambia y qué se mide">Variables de una investigación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Pregunta: ¿de qué depende lo que tarda un péndulo en oscilar? Hipótesis: de su longitud.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La <strong>variable independiente</strong> es la que cambias a propósito (la longitud). La <strong>dependiente</strong>, la que mides (el periodo).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Las <strong>variables controladas</strong> se mantienen fijas (la masa, el ángulo) para que la comparación sea justa.</p>
                    <Note tone="green">Una sola variable cambia cada vez.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Péndulo con sus variables">
                    <Pendulum x={200} y={40} length={180} angle={15} r={12} />
                    {beat >= 1 && (
                      <>
                        <text x={300} y={110} fontSize={13} fill={C.curve}>
                          longitud: la cambias
                        </text>
                        <text x={300} y={135} fontSize={13} fill={C.derivative}>
                          periodo: lo mides
                        </text>
                      </>
                    )}
                    {beat >= 2 && (
                      <text x={300} y={160} fontSize={13} fill={C.tangent}>
                        masa y ángulo: fijos
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · una variable cada vez">Qué influye en el periodo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con la misma masa, un péndulo de 1 m tarda más que uno de 0,25 m:</p>
                    <Formula tex="T = 2\pi\sqrt{\dfrac{L}{g}}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con la misma longitud y distinta masa, tardan lo mismo. La masa no influye; la longitud, sí.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Péndulos de distinta longitud y de distinta masa">
                    {beat === 0 ? (
                      <>
                        <Pendulum x={140} y={50} length={PXM} angle={10} r={10} label={`1 m · T ${plainRelation(period(1), 1)} s`} />
                        <Pendulum x={340} y={50} length={PXM / 4} angle={10} r={10} color={C.derivative} label={`0,25 m · T ${plainRelation(period(0.25), 1)} s`} />
                      </>
                    ) : (
                      <>
                        <Pendulum x={140} y={50} length={PXM} angle={10} r={bob(100)} label={`100 g · T ${plainRelation(period(1), 1)} s`} />
                        <Pendulum x={340} y={50} length={PXM} angle={10} r={bob(300)} color={C.derivative} label={`300 g · T ${plainRelation(period(1), 1)} s`} />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Diseña un experimento justo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El péndulo A mide 1 m, tiene 100 g y se suelta desde 10°. Prepara el B para averiguar si la masa influye en el periodo.</p>
                <p className="nb-caption">Arrastra los puntos de las tres escalas del péndulo B.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: preparar el péndulo B para estudiar la masa">
                  <Pendulum x={130} y={30} length={REF.L * PXM} angle={REF.ang} r={bob(REF.m)} label="A" />
                  <Pendulum x={340} y={30} length={state.L * PXM} angle={state.ang} r={bob(state.m)} color={solved ? C.tangent : C.derivative} label="B" />
                  <Scale x0={130} y={250} width={200} min={0.25} max={1.5} step={0.25} value={state.L} label="L" unit="m" color={C.ink} onChange={(L) => setState((s) => (s.L === L ? s : { ...s, L, checked: false }))} />
                  <Scale x0={130} y={275} width={200} min={50} max={300} step={50} value={state.m} label="m" unit="g" color={C.ink} onChange={(m) => setState((s) => (s.m === m ? s : { ...s, m, checked: false }))} />
                  <Scale x0={130} y={300} width={200} min={5} max={30} step={5} value={state.ang} label="ángulo" unit="°" color={C.ink} onChange={(ang) => setState((s) => (s.ang === ang ? s : { ...s, ang, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

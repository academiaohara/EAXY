"use client";

import type { ReactNode } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { AngleRay, CircleHandle, GCX, GCY, GR, GonioCircle } from "./trig1b-dibujo";
import { checkCosMedio, checkEcuacionSen, norm360 } from "./trig1b";

export { checkCosMedio, checkEcuacionSen };

const s15 = (v: number) => norm360(Math.round(v / 15) * 15);
const COLORS = [C.curve, C.point, C.secant];

/** Recta horizontal sen = v o vertical cos = v sobre la circunferencia. */
function Level({ v, kind, color = C.secant }: { v: number; kind: "sen" | "cos"; color?: string }) {
  return kind === "sen" ? (
    <line x1={GCX - GR - 20} x2={GCX + GR + 20} y1={GCY - v * GR} y2={GCY - v * GR} stroke={color} strokeDasharray="6 4" pointerEvents="none" />
  ) : (
    <line x1={GCX + v * GR} x2={GCX + v * GR} y1={GCY - GR - 16} y2={GCY + GR + 16} stroke={color} strokeDasharray="6 4" pointerEvents="none" />
  );
}

/** Reto con varios puntos sobre la circunferencia (lecciones 8 y 9). */
function MultiPointLesson({
  id,
  title,
  initial,
  check,
  pages,
  theory,
  prompt,
  aria,
}: {
  id: string;
  title: string;
  initial: number[];
  check: (a: number[]) => { ok: boolean; message: string };
  pages: NotebookPage[];
  theory: (page: number, beat: number) => ReactNode;
  prompt: ReactNode;
  aria: string;
}) {
  type State = { angles: number[]; checked: boolean };
  const INITIAL: State = { angles: initial, checked: false };
  const validate = (raw: unknown): State => {
    const s = (raw ?? {}) as Partial<State>;
    return { angles: initial.map((fb, i) => s15(num(s.angles?.[i], fb, 0, 359))), checked: s.checked === true };
  };
  const [state, setState] = useNotebookState(id, INITIAL, validate);
  const result = state.checked ? check(state.angles) : null;
  const solved = result?.ok === true;
  const allPages = pages.map((p, i) => (i === pages.length - 1 && typeof p !== "string" ? { ...p, done: solved } : p));

  return (
    <Notebook lessonId={id} title={title} level="1.º de Bachillerato" pages={allPages} onReset={() => setState(INITIAL)}>
      {(page, beat) =>
        page < pages.length - 1 ? (
          theory(page, beat)
        ) : (
          <>
            {prompt}
            <div className="nb-columns">
              <div>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label={aria} data-notebook-interactive="true">
                  <GonioCircle axisTicks marks="none" />
                  {state.angles.map((a, i) => (
                    <AngleRay key={`r${i}`} a={a} color={solved ? C.tangent : COLORS[i]!} arc={false} sin />
                  ))}
                  {state.angles.map((a, i) => (
                    <CircleHandle
                      key={i}
                      a={a}
                      label={`Solución ${i + 1}`}
                      color={solved ? C.tangent : COLORS[i]!}
                      snap={15}
                      onChange={(v) => setState((s) => ({ angles: s.angles.map((w, k) => (k === i ? v : w)), checked: false }))}
                    />
                  ))}
                </svg>
              </div>
            </div>
          </>
        )
      }
    </Notebook>
  );
}

const PAGES48: NotebookPage[] = [
  {
    title: "Infinitas soluciones por periodicidad",
    beats: 3,
    tutor: {
      say: ["Las razones se repiten cada vuelta: si x es solución, x + 360°k también. Basta buscar las de una vuelta."],
      doubts: [{ id: "radianes", label: "¿Y en radianes?", message: "Cada vuelta son 2π: x + 2πk." }],
    },
  },
  {
    title: "Dos soluciones por vuelta",
    beats: 3,
    tutor: {
      say: ["En una vuelta, cada valor del seno (o del coseno) entre −1 y 1 aparece dos veces: se ven cortando la circunferencia con una recta."],
      doubts: [{ id: "una", label: "¿Siempre dos?", message: "Salvo en ±1, donde la recta es tangente y hay una sola." }],
    },
  },
  {
    title: "¿Tiene solución?",
    beats: 3,
    tutor: {
      say: ["Si el valor es mayor que 1 o menor que −1, la recta no corta la circunferencia: no hay solución."],
      doubts: [{ id: "ejemplo", label: "¿Un ejemplo?", message: "sen x = 2 no tiene solución." }],
    },
  },
  {
    title: "Reto: cos x = −1/2",
    tutor: {
      say: ["Coloca (de 15° en 15°) las dos soluciones de cos x = −1/2 en una vuelta."],
      doubts: [{ id: "pista", label: "Dame una pista", message: "cos 60° = 1/2. El coseno es negativo en el segundo y en el tercer cuadrante." }],
    },
  },
];

function theory48(page: number, beat: number) {
  return (
    <>
      <PageHeading eyebrow={["Explicar · periodicidad", "Explicar · cortar la circunferencia", "Explicar · sin solución"][page]}>{(PAGES48[page] as { title: string }).title}</PageHeading>
      <div className="nb-columns">
        <div>
          {page === 0 && (
            <>
              <p className="nb-lead">sen x = 1/2</p>
              <Reveal at={0} beat={beat}>
                <p>En una vuelta: x = 30° y x = 150°.</p>
              </Reveal>
              <Reveal at={1} beat={beat}>
                <Formula tex="x = 30^\circ + 360^\circ k, \quad x = 150^\circ + 360^\circ k" />
              </Reveal>
              <Reveal at={2} beat={beat}>
                <Note tone="blue">k es cualquier entero: hay infinitas soluciones.</Note>
              </Reveal>
            </>
          )}
          {page === 1 && (
            <>
              <Reveal at={0} beat={beat}>
                <p>sen x = 1/2: recta horizontal a altura 1/2.</p>
              </Reveal>
              <Reveal at={1} beat={beat}>
                <p>Corta la circunferencia en dos puntos: 30° y 150°.</p>
              </Reveal>
              <Reveal at={2} beat={beat}>
                <p>Para el coseno, la recta es vertical.</p>
              </Reveal>
            </>
          )}
          {page === 2 && (
            <>
              <Reveal at={0} beat={beat}>
                <p>sen x = 2: la recta pasa por encima de la circunferencia.</p>
              </Reveal>
              <Reveal at={1} beat={beat}>
                <p>sen x = 1: la toca en un solo punto, 90°.</p>
              </Reveal>
              <Reveal at={2} beat={beat}>
                <Note tone="green">Antes de buscar, comprueba que el valor está entre −1 y 1.</Note>
              </Reveal>
            </>
          )}
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectas que cortan la circunferencia">
            <GonioCircle />
            {page < 2 && <Level v={0.5} kind="sen" />}
            {page < 2 && beat >= 1 && <AngleRay a={30} color={C.point} arc={false} />}
            {page < 2 && beat >= 1 && <AngleRay a={150} color={C.point} arc={false} />}
            {page === 2 && <Level v={beat >= 1 ? 1 : 1.25} kind="sen" />}
          </svg>
        </div>
      </div>
    </>
  );
}

export default function T48Ecuaciones() {
  return (
    <MultiPointLesson
      id="n1b-48"
      title="Ecuaciones trigonométricas sencillas"
      initial={[60, 300]}
      check={checkCosMedio}
      pages={PAGES48}
      theory={theory48}
      aria="Reto: soluciones de cos x = −1/2"
      prompt={
        <>
          <PageHeading eyebrow="Tu construcción · sin respuestas escritas">cos x = −1/2</PageHeading>
          <p className="nb-lead">
            Gira los dos puntos (de 15° en 15°) hasta las <strong>dos soluciones</strong> de cos x = −1/2 en una vuelta.
          </p>
        </>
      }
    />
  );
}

const PAGES49: NotebookPage[] = [
  {
    title: "Reducir a una sola razón",
    beats: 3,
    tutor: {
      say: ["Con las fórmulas (sen² + cos² = 1, ángulo doble…) se escribe la ecuación con una sola razón de un solo ángulo."],
      doubts: [{ id: "cual", label: "¿Qué razón elijo?", message: "La que más aparezca, o la que deje la ecuación más sencilla." }],
    },
  },
  {
    title: "Una ecuación de segundo grado",
    beats: 3,
    tutor: {
      say: ["Si aparece sen² x y sen x, se llama t = sen x y se resuelve la ecuación de segundo grado en t."],
      doubts: [{ id: "descartar", label: "¿Y si t sale 3?", message: "sen x = 3 no tiene solución: ese valor se descarta." }],
    },
  },
  {
    title: "Contar las soluciones",
    beats: 3,
    tutor: {
      say: ["Cada valor válido de la razón da una o dos soluciones por vuelta. Se juntan todas."],
      doubts: [{ id: "comprobar", label: "¿Hay que comprobar?", message: "Si se ha elevado al cuadrado, sí: pueden aparecer soluciones falsas." }],
    },
  },
  {
    title: "Reto: 2 sen² x − sen x − 1 = 0",
    tutor: {
      say: ["Coloca (de 15° en 15°) todas las soluciones en una vuelta."],
      doubts: [{ id: "pista", label: "Dame una pista", message: "Con t = sen x: 2t² − t − 1 = 0 da t = 1 y t = −1/2." }],
    },
  },
];

function theory49(page: number, beat: number) {
  return (
    <>
      <PageHeading eyebrow={["Explicar · estrategia", "Explicar · cambio t = sen x", "Explicar · contar"][page]}>{(PAGES49[page] as { title: string }).title}</PageHeading>
      <div className="nb-columns">
        <div>
          {page === 0 && (
            <>
              <p className="nb-lead">cos 2x + sen x = 0</p>
              <Reveal at={0} beat={beat}>
                <Formula tex="1 - 2\operatorname{sen}^2 x + \operatorname{sen} x = 0" />
              </Reveal>
              <Reveal at={1} beat={beat}>
                <p>Ya solo aparece sen x.</p>
              </Reveal>
              <Reveal at={2} beat={beat}>
                <Formula tex="2\operatorname{sen}^2 x - \operatorname{sen} x - 1 = 0" />
              </Reveal>
            </>
          )}
          {page === 1 && (
            <>
              <p className="nb-lead">2 cos² x − 3 cos x + 1 = 0</p>
              <Reveal at={0} beat={beat}>
                <Formula tex="2t^2 - 3t + 1 = 0 \;\Rightarrow\; t = 1,\; t = \tfrac12" />
              </Reveal>
              <Reveal at={1} beat={beat}>
                <p>cos x = 1: x = 0°.</p>
              </Reveal>
              <Reveal at={2} beat={beat}>
                <p>cos x = 1/2: x = 60° y x = 300°.</p>
              </Reveal>
            </>
          )}
          {page === 2 && (
            <>
              <Reveal at={0} beat={beat}>
                <p>Un valor en ±1: una solución por vuelta.</p>
              </Reveal>
              <Reveal at={1} beat={beat}>
                <p>Un valor entre −1 y 1 (sin ser ±1): dos.</p>
              </Reveal>
              <Reveal at={2} beat={beat}>
                <Note tone="blue">En el ejemplo anterior: 1 + 2 = 3 soluciones en [0°, 360°).</Note>
              </Reveal>
            </>
          )}
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Soluciones del ejemplo">
            <GonioCircle />
            {page >= 1 && <Level v={1} kind="cos" />}
            {page >= 1 && <Level v={0.5} kind="cos" color={C.curve} />}
            {page >= 1 && beat >= 1 && <AngleRay a={0} color={C.point} arc={false} />}
            {page >= 1 && beat >= 2 && <AngleRay a={60} color={C.point} arc={false} />}
            {page >= 1 && beat >= 2 && <AngleRay a={300} color={C.point} arc={false} />}
          </svg>
        </div>
      </div>
    </>
  );
}

export function T49Metodos() {
  return (
    <MultiPointLesson
      id="n1b-49"
      title="Resolver ecuaciones: métodos"
      initial={[0, 45, 180]}
      check={checkEcuacionSen}
      pages={PAGES49}
      theory={theory49}
      aria="Reto: soluciones de 2 sen² x − sen x − 1 = 0"
      prompt={
        <>
          <PageHeading eyebrow="Tu construcción · sin respuestas escritas">2 sen² x − sen x − 1 = 0</PageHeading>
          <p className="nb-lead">
            Gira los tres puntos (de 15° en 15°) hasta <strong>todas las soluciones</strong> en una vuelta.
          </p>
        </>
      }
    />
  );
}

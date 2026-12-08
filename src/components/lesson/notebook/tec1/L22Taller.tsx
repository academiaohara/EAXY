"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Card } from "./piezas";

/** Tecnología 1.º ESO · 03 Materiales de uso técnico · 8. Herramientas básicas y normas de seguridad en el taller. */

/** Reto: seis detalles de un puesto de trabajo, cada uno con dos estados. El estado seguro es el índice 0.
 *  Empiezan cuatro peligrosos y dos seguros; los guantes con el taladro son una trampa: con máquinas que giran, sin guantes. */
export const ITEMS = [
  { name: "gafas", states: ["puestas", "en la mesa"] },
  { name: "pieza", states: ["en el tornillo de banco", "sujeta con la mano"] },
  { name: "cúter", states: ["corta hacia fuera", "corta hacia ti"] },
  { name: "pelo", states: ["recogido", "suelto"] },
  { name: "cable del taladro", states: ["recogido", "cruza el pasillo"] },
  { name: "manos en el taladro", states: ["sin guantes", "con guantes"] },
] as const;
export const START = [1, 1, 1, 0, 1, 0];

type State = { s: number[]; checked: boolean };
const INITIAL: State = { s: START, checked: false };
const validate = (raw: unknown): State => {
  const v = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(v.s) && v.s.length === ITEMS.length && v.s.every((x) => x === 0 || x === 1);
  return { s: ok ? (v.s as number[]) : START, checked: v.checked === true };
};

export function checkWorkshop(s: number[]) {
  const left = s.filter((x) => x === 1).length;
  if (left === 0) return { ok: true, message: "Conseguido: gafas puestas, pieza sujeta, corte hacia fuera, pelo recogido, cable fuera del paso y sin guantes junto a la broca, que podría enganchar la tela." };
  return { ok: false, message: left === 1 ? "Queda una situación peligrosa en el puesto." : `Quedan ${left} situaciones peligrosas en el puesto.` };
}

const TOOLS = [
  { label: "medir y marcar", sub: "regla, escuadra, granete", color: C.curve },
  { label: "cortar", sub: "serrucho, cúter, tijeras", color: C.derivative },
  { label: "perforar", sub: "taladro, punzón", color: C.point },
  { label: "alisar", sub: "lima, escofina, lija", color: C.secant },
  { label: "unir y sujetar", sub: "martillo, destornillador, tornillo de banco", color: C.tangent },
];

const PROTECTION = [
  { label: "gafas", sub: "al cortar, taladrar o lijar", color: C.curve },
  { label: "guantes", sub: "con chapas, nunca con máquinas que giran", color: C.secant },
  { label: "mascarilla", sub: "al lijar o pintar", color: C.point },
  { label: "ropa ajustada", sub: "pelo recogido, sin colgantes", color: C.tangent },
];

export default function L22Taller() {
  const [state, setState] = useNotebookState("tec1-22", INITIAL, validate);
  const result = state.checked ? checkWorkshop(state.s) : null;
  const solved = result?.ok === true;
  const toggle = (i: number) => setState((st) => ({ s: st.s.map((x, j) => (j === i ? 1 - x : x)), checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Cada trabajo, su herramienta",
      beats: 2,
      tutor: {
        say: ["Las herramientas se agrupan por lo que hacen: medir, cortar, perforar, alisar o unir."],
        doubts: [{ id: "granete", label: "¿Para qué sirve el granete?", message: "Marca un punto con un golpe de martillo para que la broca no resbale al empezar a taladrar." }],
      },
    },
    {
      title: "Equipo de protección",
      beats: 2,
      tutor: {
        say: ["La protección depende del trabajo: gafas si saltan virutas, mascarilla si hay polvo."],
        doubts: [{ id: "guantes", label: "¿Por qué no guantes con el taladro?", message: "La broca puede enganchar la tela y arrastrar la mano. Con máquinas que giran, manos desnudas y lejos." }],
      },
    },
    {
      title: "Pon el puesto en orden",
      done: solved,
      tutor: {
        say: ["Pulsa cada detalle del puesto para cambiarlo hasta que todo el trabajo sea seguro."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Hay dos detalles que ya están bien. Si los cambias, los vuelves peligrosos." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-22" title="Herramientas básicas y normas de seguridad en el taller" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · cinco familias">Cada trabajo, su herramienta</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se mide y se marca antes de cortar; se corta, se perfora y se alisa; por último se une.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Antes de usar una herramienta, se comprueba que está en buen estado: mango firme y filo limpio.</p>
                    <Note tone="blue">Cada herramienta, solo para lo suyo: un destornillador no es una palanca.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Herramientas para medir, cortar, perforar, alisar y unir">
                    {TOOLS.map((t, i) => (
                      <Card key={t.label} x={240} y={40 + i * 58} w={330} h={46} label={t.label} sub={t.sub} color={t.color} active={i < 3 || beat >= 1} />
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · proteger ojos, manos y pulmones">Equipo de protección</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Gafas siempre que puedan saltar virutas, polvo o chispas. Mascarilla al lijar o pintar.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Orden y limpieza en el puesto, atención al trabajo y, ante cualquier accidente, avisar enseguida.</p>
                    <Note tone="blue">Los guantes protegen de los bordes cortantes, pero no se usan con máquinas que giran.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Gafas, guantes, mascarilla y ropa ajustada">
                    {PROTECTION.map((p, i) => (
                      <Card key={p.label} x={240} y={60 + i * 66} w={330} h={50} label={p.label} sub={p.sub} color={p.color} active={i < 2 || beat >= 1} />
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Pon el puesto en orden</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En este puesto se va a cortar una plancha de cartón pluma con el cúter y después taladrarla. Cambia los detalles del puesto hasta que todo el trabajo sea seguro.</p>
                <p className="nb-caption">Pulsa un detalle para cambiarlo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((st) => ({ ...st, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: seis detalles del puesto de trabajo">
                  {ITEMS.map((it, i) => {
                    const x = 125 + (i % 2) * 230;
                    const y = 50 + Math.floor(i / 2) * 100;
                    return (
                      <g
                        key={it.name}
                        role="button"
                        tabIndex={0}
                        aria-label={`${it.name}: ${it.states[state.s[i]]}`}
                        style={{ cursor: "pointer" }}
                        onClick={() => toggle(i)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            toggle(i);
                          }
                        }}
                      >
                        <Card x={x} y={y} w={210} h={64} label={it.name} sub={it.states[state.s[i]]} color={solved ? C.tangent : C.curve} />
                        <text x={x} y={y + 46} textAnchor="middle" fontSize={10} fill={C.muted}>
                          pulsa para cambiar
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

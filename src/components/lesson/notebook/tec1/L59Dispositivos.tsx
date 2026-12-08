"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Card } from "./piezas";
import { raise } from "./L48Variables";

/** Tecnología 1.º ESO · 09 Digitalización del entorno personal · 1. Hardware y software. */

/** Capas de un dispositivo, de arriba (más cerca del usuario) abajo. */
export const LAYERS = [
  { name: "aplicaciones", sub: "navegador, juegos, editor", kind: "software" },
  { name: "sistema operativo", sub: "archivos, memoria, periféricos", kind: "software" },
  { name: "hardware", sub: "procesador, memoria, pantalla", kind: "hardware" },
] as const;

type State = { order: number[]; checked: boolean };
const INITIAL: State = { order: [1, 2, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.order) && s.order.length === 3 && [0, 1, 2].every((k) => (s.order as number[]).includes(k));
  return { order: ok ? (s.order as number[]) : INITIAL.order, checked: s.checked === true };
};

export function checkLayers(order: readonly number[]) {
  if (order.every((v, k) => v === k)) return { ok: true, message: "Conseguido: el usuario maneja las aplicaciones, estas piden lo que necesitan al sistema operativo y el sistema operativo controla el hardware." };
  if (order[2] !== 2) return { ok: false, message: `Abajo está ${LAYERS[order[2]].name}, pero todo el software necesita unas piezas físicas sobre las que funcionar.` };
  return { ok: false, message: "Las aplicaciones no hablan directamente con el hardware: piden lo que necesitan al sistema operativo." };
}

const onKey = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fn();
  }
};

export default function L59Dispositivos() {
  const [state, setState] = useNotebookState("tec1-59", INITIAL, validate);
  const result = state.checked ? checkLayers(state.order) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Hardware y software",
      beats: 2,
      tutor: {
        say: ["Un dispositivo digital tiene piezas que se tocan y programas que no se tocan."],
        doubts: [{ id: "archivo", label: "¿Un documento es software?", message: "Sí: los programas y los datos que guardan son software. El disco donde se guardan es hardware." }],
      },
    },
    {
      title: "Memoria RAM y disco",
      beats: 2,
      tutor: {
        say: ["La RAM guarda lo que se está usando ahora; el disco guarda los archivos aunque se apague el equipo."],
        doubts: [{ id: "lento", label: "¿Por qué va lento con muchas pestañas?", message: "Cada programa abierto ocupa RAM. Si se llena, el equipo tiene que usar el disco, mucho más lento. Cerrar lo que no usas libera memoria." }],
      },
    },
    {
      title: "Ordena las capas",
      done: solved,
      tutor: {
        say: ["El usuario no maneja el hardware directamente, sino a través de capas de software."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "¿Qué capa toca directamente las piezas? ¿Cuál ves tú en la pantalla?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-59" title="Dispositivos digitales: hardware y software" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · lo que se toca y lo que no">Hardware y software</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Hardware: las piezas físicas. Procesador, memoria, disco, pantalla, teclado, batería.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Software: los programas y los datos. Sistema operativo, aplicaciones, documentos. Le dicen al hardware qué hacer.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ejemplos de hardware y de software">
                    <text x={125} y={36} textAnchor="middle" fontSize={13} fill={C.secant}>
                      hardware
                    </text>
                    {["procesador", "memoria RAM", "pantalla", "teclado"].map((t, k) => (
                      <Card key={t} x={125} y={76 + k * 56} w={170} h={40} label={t} color={C.secant} />
                    ))}
                    {beat >= 1 && (
                      <text x={355} y={36} textAnchor="middle" fontSize={13} fill={C.curve}>
                        software
                      </text>
                    )}
                    {beat >= 1 && ["sistema operativo", "navegador", "un juego", "un documento"].map((t, k) => <Card key={t} x={355} y={76 + k * 56} w={170} h={40} label={t} color={C.curve} />)}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · temporal y permanente">Memoria RAM y disco</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La RAM es rápida y guarda lo que se está usando: el trabajo que escribes, las pestañas abiertas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al apagar, la RAM se borra. Lo que no se ha guardado en el disco se pierde.</p>
                    <Note tone="blue">Guardar es copiar de la RAM al disco.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La RAM se borra al apagar; el disco conserva los archivos">
                    <Card x={130} y={90} w={170} h={56} label="RAM" sub={beat >= 1 ? "apagado: vacía" : "trabajo sin guardar"} color={beat >= 1 ? C.derivative : C.secant} />
                    <Card x={350} y={90} w={170} h={56} label="disco" sub="archivos guardados" color={C.tangent} />
                    <path d="M215,90 L262,90" stroke={C.muted} strokeWidth={1.5} markerEnd="url(#ram-arrow)" />
                    <defs>
                      <marker id="ram-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                        <path d="M0,0 L10,5 L0,10 z" fill={C.muted} />
                      </marker>
                    </defs>
                    <text x={238} y={80} textAnchor="middle" fontSize={11} fill={C.muted}>
                      guardar
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={200} textAnchor="middle" fontSize={13} fill={C.derivative}>
                        se va la luz: lo que solo estaba en la RAM se pierde
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Ordena las capas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Coloca las tres capas de un dispositivo entre el usuario, arriba, y la mesa, abajo.</p>
                <p className="nb-caption">Pulsa una capa para subirla un puesto; la de arriba pasa abajo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: capas de un dispositivo digital">
                  <circle cx={240} cy={28} r={12} fill="none" stroke={C.ink} strokeWidth={2} />
                  <path d="M222,58 q18,-24 36,0" fill="none" stroke={C.ink} strokeWidth={2} />
                  <text x={272} y={44} fontSize={12} fill={C.ink}>
                    usuario
                  </text>
                  {state.order.map((layer, k) => {
                    const l = LAYERS[layer];
                    const color = solved ? C.tangent : l.kind === "hardware" ? C.secant : C.curve;
                    const press = () => setState((s) => ({ order: raise(s.order, k), checked: false }));
                    return (
                      <g key={l.name} role="button" tabIndex={0} aria-label={`capa ${k + 1}: ${l.name}`} onClick={press} onKeyDown={onKey(press)} style={{ cursor: "pointer" }}>
                        <rect x={100} y={70 + k * 70} width={280} height={58} rx={8} fill={`${color}22`} stroke={color} strokeWidth={1.8} />
                        <text x={240} y={95 + k * 70} textAnchor="middle" fontSize={14} fill={color}>
                          {l.name}
                        </text>
                        <text x={240} y={113 + k * 70} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {l.sub}
                        </text>
                      </g>
                    );
                  })}
                  <line x1={60} x2={420} y1={290} y2={290} stroke={C.muted} strokeWidth={3} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

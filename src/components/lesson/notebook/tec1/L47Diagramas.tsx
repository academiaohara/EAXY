"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

/** Tecnología 1.º ESO · 07 Pensamiento computacional · 3. Diagramas de flujo. */

/** Figuras del diagrama: óvalo (inicio y fin), rectángulo (proceso), rombo (decisión), paralelogramo (entrada y salida). */
export const SHAPES = ["óvalo", "rectángulo", "rombo", "paralelogramo"] as const;
export type Shape = 0 | 1 | 2 | 3;
const COLORS = [C.point, C.curve, C.secant, C.tangent];

/** Cajas del diagrama de la nota media, con la figura que les corresponde. */
export const BOXES = [
  { text: "leer las notas a y b", answer: 3, x: 240, y: 74 },
  { text: "m = (a + b) ÷ 2", answer: 1, x: 240, y: 124 },
  { text: "¿m ≥ 5?", answer: 2, x: 240, y: 180 },
  { text: "escribir «aprobado»", answer: 3, x: 120, y: 236 },
  { text: "escribir «suspenso»", answer: 3, x: 360, y: 236 },
  { text: "fin", answer: 0, x: 240, y: 292 },
] as const;

type State = { shapes: Shape[]; checked: boolean };
const INITIAL: State = { shapes: BOXES.map(() => 1 as Shape), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.shapes) && s.shapes.length === BOXES.length && s.shapes.every((v) => v === 0 || v === 1 || v === 2 || v === 3);
  return { shapes: ok ? (s.shapes as Shape[]) : INITIAL.shapes, checked: s.checked === true };
};

const WHY: Record<Shape, string> = {
  0: "el óvalo marca el inicio y el fin",
  1: "el rectángulo es una acción o un cálculo",
  2: "el rombo es una pregunta con dos salidas",
  3: "el paralelogramo es leer o escribir datos",
};

export function checkFlow(shapes: readonly Shape[]) {
  const wrong = BOXES.findIndex((b, k) => shapes[k] !== b.answer);
  if (wrong === -1) return { ok: true, message: "Conseguido: entrada y salida en paralelogramo, el cálculo en rectángulo, la pregunta en rombo y el fin en óvalo." };
  return { ok: false, message: `«${BOXES[wrong].text}» no va en ${SHAPES[shapes[wrong]]}: ${WHY[BOXES[wrong].answer as Shape]}.` };
}

/** Figura de diagrama de flujo centrada en (x, y). */
export function FlowShape({ shape, x, y, w = 150, h = 34, color = C.ink, text }: { shape: Shape; x: number; y: number; w?: number; h?: number; color?: string; text: string }) {
  const fill = `${color}18`;
  const body =
    shape === 0 ? (
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill={fill} stroke={color} strokeWidth={1.8} />
    ) : shape === 1 ? (
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} fill={fill} stroke={color} strokeWidth={1.8} />
    ) : shape === 2 ? (
      <polygon points={`${x},${y - h / 2 - 6} ${x + w / 2},${y} ${x},${y + h / 2 + 6} ${x - w / 2},${y}`} fill={fill} stroke={color} strokeWidth={1.8} />
    ) : (
      <polygon points={`${x - w / 2 + 12},${y - h / 2} ${x + w / 2},${y - h / 2} ${x + w / 2 - 12},${y + h / 2} ${x - w / 2},${y + h / 2}`} fill={fill} stroke={color} strokeWidth={1.8} />
    );
  return (
    <g>
      {body}
      <text x={x} y={y + 4} textAnchor="middle" fontSize={12} fill={C.ink}>
        {text}
      </text>
    </g>
  );
}

const onKey = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fn();
  }
};

/** Flechas del diagrama de la nota media. */
function Arrows({ color = C.muted }: { color?: string }) {
  const line = (d: string, k: number) => <path key={k} d={d} fill="none" stroke={color} strokeWidth={1.5} markerEnd="url(#flow-arrow)" />;
  return (
    <g>
      <defs>
        <marker id="flow-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={color} />
        </marker>
      </defs>
      {[
        "M240,40 L240,56",
        "M240,91 L240,106",
        "M240,141 L240,156",
        "M165,180 L120,180 L120,218",
        "M315,180 L360,180 L360,218",
        "M120,253 L120,292 L194,292",
        "M360,253 L360,292 L286,292",
      ].map(line)}
      <text x={150} y={174} fontSize={11} fill={C.tangent}>
        sí
      </text>
      <text x={322} y={174} fontSize={11} fill={C.derivative}>
        no
      </text>
    </g>
  );
}

export default function L47Diagramas() {
  const [state, setState] = useNotebookState("tec1-47", INITIAL, validate);
  const result = state.checked ? checkFlow(state.shapes) : null;
  const solved = result?.ok === true;
  const next = (k: number) => setState((s) => ({ shapes: s.shapes.map((v, i) => (i === k ? (((v + 1) % 4) as Shape) : v)), checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Cuatro figuras",
      beats: 2,
      tutor: {
        say: ["Un diagrama de flujo dibuja un algoritmo: cada paso es una figura y las flechas marcan el orden."],
        doubts: [{ id: "para", label: "¿Para qué sirve si luego hay que programar?", message: "Para pensar antes de programar: se ve de un vistazo dónde hay decisiones y repeticiones." }],
      },
    },
    {
      title: "Recorrer un diagrama",
      beats: 2,
      tutor: {
        say: ["Se recorre desde el inicio siguiendo las flechas; en cada rombo se toma solo uno de los dos caminos."],
        doubts: [{ id: "ambos", label: "¿Se pueden seguir las dos salidas?", message: "No: la pregunta tiene una única respuesta, así que solo se sigue una rama." }],
      },
    },
    {
      title: "Dibuja el diagrama",
      done: solved,
      tutor: {
        say: ["Cambia la figura de cada caja hasta que todas digan lo que hacen."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "¿Qué cajas leen o escriben datos? ¿Cuál hace una pregunta?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-47" title="Diagramas de flujo" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · cada figura, un tipo de paso">Cuatro figuras</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Óvalo: inicio y fin. Rectángulo: una acción o un cálculo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Rombo: una pregunta que se responde con sí o no; tiene dos salidas. Paralelogramo: leer o escribir datos.</p>
                    <Note tone="blue">La figura dice qué tipo de paso es antes de leer el texto.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Óvalo, rectángulo, rombo y paralelogramo">
                    <FlowShape shape={0} x={240} y={50} color={COLORS[0]} text="inicio · fin" />
                    <FlowShape shape={1} x={240} y={120} color={COLORS[1]} text="calcular el doble" />
                    {beat >= 1 && <FlowShape shape={2} x={240} y={196} color={COLORS[2]} text="¿hace frío?" />}
                    {beat >= 1 && <FlowShape shape={3} x={240} y={272} color={COLORS[3]} text="leer un número" />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · seguir las flechas">Recorrer un diagrama</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Este diagrama lee dos notas, calcula la media y decide si está aprobada.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con las notas 6 y 3, la media es m = (6 + 3) ÷ 2 = 4,5. La pregunta «¿m ≥ 5?» da no, y el camino sigue por la derecha: escribe «suspenso».</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagrama de la nota media recorrido con las notas 6 y 3">
                    <Arrows />
                    <FlowShape shape={0} x={240} y={24} w={90} h={30} color={COLORS[0]} text="inicio" />
                    {BOXES.map((b, k) => (
                      <FlowShape key={b.text} shape={b.answer as Shape} x={b.x} y={b.y} w={k === 5 ? 90 : 150} h={k === 5 ? 30 : 34} color={beat >= 1 && k !== 3 ? C.derivative : COLORS[b.answer]} text={b.text} />
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Dibuja el diagrama</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El diagrama de la nota media tiene todas las cajas dibujadas como rectángulos. Dale a cada una la figura que le corresponde.</p>
                <p className="nb-caption">Pulsa una caja para cambiar su figura.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: figuras del diagrama de flujo de la nota media">
                  <Arrows color={solved ? C.tangent : C.muted} />
                  <FlowShape shape={0} x={240} y={24} w={90} h={30} color={COLORS[0]} text="inicio" />
                  {BOXES.map((b, k) => {
                    const shape = state.shapes[k];
                    return (
                      <g key={b.text} role="button" tabIndex={0} aria-label={`caja «${b.text}»: ${SHAPES[shape]}`} onClick={() => next(k)} onKeyDown={onKey(() => next(k))} style={{ cursor: "pointer" }}>
                        <FlowShape shape={shape} x={b.x} y={b.y} w={k === 5 ? 90 : 150} h={k === 5 ? 30 : 34} color={COLORS[shape]} text={b.text} />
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

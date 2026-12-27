"use client";

import type { Dispatch, KeyboardEvent, SetStateAction } from "react";
import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, q, useTecId } from "./dibujo-tec";

/** Tecnología 1.º ESO · 07 Pensamiento computacional · 3. Diagramas de flujo. */

/** Figuras del diagrama: óvalo (inicio y fin), rectángulo (proceso), rombo (decisión), paralelogramo (entrada y salida). */
export const SHAPES = ["óvalo", "rectángulo", "rombo", "paralelogramo"] as const;
export type Shape = 0 | 1 | 2 | 3;
const COLORS = [TPAL.accent, TPAL.blueprint, TPAL.warn, TPAL.ok] as const;

/** Cajas del diagrama de la nota media, con la figura que les corresponde. */
export const BOXES = [
  { text: "leer las notas a y b", answer: 3, x: 240, y: 74 },
  { text: "m = (a + b) ÷ 2", answer: 1, x: 240, y: 124 },
  { text: "¿m ≥ 5?", answer: 2, x: 240, y: 180 },
  { text: "escribir «aprobado»", answer: 3, x: 120, y: 236 },
  { text: "escribir «suspenso»", answer: 3, x: 360, y: 236 },
  { text: "fin", answer: 0, x: 240, y: 290 },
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
export function FlowShape({
  shape,
  x,
  y,
  w = 150,
  h = 34,
  color = TPAL.ink,
  text,
}: {
  shape: Shape;
  x: number;
  y: number;
  w?: number;
  h?: number;
  color?: string;
  text: string;
}) {
  const fill = color;
  const body =
    shape === 0 ? (
      <>
        <rect x={q(x - w / 2)} y={q(y - h / 2)} width={q(w)} height={q(h)} rx={q(h / 2)} fill="#ffffff" />
        <rect x={q(x - w / 2)} y={q(y - h / 2)} width={q(w)} height={q(h)} rx={q(h / 2)} fill={fill} fillOpacity={0.14} stroke={color} strokeWidth={1.8} />
      </>
    ) : shape === 1 ? (
      <>
        <rect x={q(x - w / 2)} y={q(y - h / 2)} width={q(w)} height={q(h)} rx={3} fill="#ffffff" />
        <rect x={q(x - w / 2)} y={q(y - h / 2)} width={q(w)} height={q(h)} rx={3} fill={fill} fillOpacity={0.14} stroke={color} strokeWidth={1.8} />
      </>
    ) : shape === 2 ? (
      <>
        <polygon points={`${q(x)},${q(y - h / 2 - 6)} ${q(x + w / 2)},${q(y)} ${q(x)},${q(y + h / 2 + 6)} ${q(x - w / 2)},${q(y)}`} fill="#ffffff" />
        <polygon points={`${q(x)},${q(y - h / 2 - 6)} ${q(x + w / 2)},${q(y)} ${q(x)},${q(y + h / 2 + 6)} ${q(x - w / 2)},${q(y)}`} fill={fill} fillOpacity={0.14} stroke={color} strokeWidth={1.8} strokeLinejoin="round" />
      </>
    ) : (
      <>
        <polygon points={`${q(x - w / 2 + 12)},${q(y - h / 2)} ${q(x + w / 2)},${q(y - h / 2)} ${q(x + w / 2 - 12)},${q(y + h / 2)} ${q(x - w / 2)},${q(y + h / 2)}`} fill="#ffffff" />
        <polygon points={`${q(x - w / 2 + 12)},${q(y - h / 2)} ${q(x + w / 2)},${q(y - h / 2)} ${q(x + w / 2 - 12)},${q(y + h / 2)} ${q(x - w / 2)},${q(y + h / 2)}`} fill={fill} fillOpacity={0.14} stroke={color} strokeWidth={1.8} strokeLinejoin="round" />
      </>
    );
  return (
    <g>
      {body}
      <text x={q(x)} y={q(y + 4)} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={TPAL.ink}>
        {text}
      </text>
    </g>
  );
}

const onKey = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    e.stopPropagation();
    fn();
  }
};

/** Flechas del diagrama de la nota media con ID único y rama opcional iluminada. */
function Arrows({ id, color = TPAL.muted, activeBranch }: { id: string; color?: string; activeBranch?: "pass" | "fail" }) {
  const arrowId = `${id}-flow-arrow`;
  const activeArrowId = `${id}-flow-arrow-active`;
  const activeColor = activeBranch === "pass" ? TPAL.ok : TPAL.warn;

  const paths = [
    { d: "M240,42 L240,56", active: Boolean(activeBranch) },
    { d: "M240,91 L240,106", active: Boolean(activeBranch) },
    { d: "M240,141 L240,156", active: Boolean(activeBranch) },
    { d: "M165,180 L120,180 L120,218", active: activeBranch === "pass" },
    { d: "M315,180 L360,180 L360,218", active: activeBranch === "fail" },
    { d: "M120,253 L120,290 L194,290", active: activeBranch === "pass" },
    { d: "M360,253 L360,290 L286,290", active: activeBranch === "fail" },
  ];

  return (
    <g>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={color} />
        </marker>
        <marker id={activeArrowId} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={activeColor} />
        </marker>
      </defs>
      {paths.map((p, k) => (
        <path
          key={k}
          d={p.d}
          fill="none"
          stroke={p.active ? activeColor : color}
          strokeWidth={p.active ? 2.4 : 1.5}
          markerEnd={`url(#${p.active ? activeArrowId : arrowId})`}
        />
      ))}
      <text x={146} y={173} fontSize={11} fontWeight={700} fill={TPAL.ok}>
        sí
      </text>
      <text x={324} y={173} fontSize={11} fontWeight={700} fill={TPAL.warn}>
        no
      </text>
    </g>
  );
}

function L47Body({
  page,
  beat,
  state,
  setState,
}: {
  page: number;
  beat: number;
  state: State;
  setState: Dispatch<SetStateAction<State>>;
}) {
  const id = useTecId();
  const [passDemo, setPassDemo] = useState(false);

  if (page === 0) {
    const items = [
      { shape: 0 as Shape, y: 74, text: "inicio; fin", role: "Marca principio y fin", show: true },
      { shape: 1 as Shape, y: 138, text: "calcular el doble", role: "Acción o cálculo", show: true },
      { shape: 2 as Shape, y: 204, text: "¿hace frío?", role: "Pregunta sí / no", show: beat >= 1 },
      { shape: 3 as Shape, y: 270, text: "leer un número", role: "Entrada o salida de datos", show: beat >= 1 },
    ];
    return (
      <>
        <PageHeading eyebrow="Explicar; cada figura, un tipo de paso">Cuatro figuras</PageHeading>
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
              <TecDefs id={id} />
              <CadBackdrop id={id} title="SIMBOLOGÍA ISO DE DIAGRAMAS DE FLUJO" />

              {items.map(
                ({ shape, y, text, role, show }) =>
                  show && (
                    <g key={text}>
                      <rect x={24} y={y - 25} width={432} height={50} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                      <FlowShape shape={shape} x={132} y={y} w={162} h={32} color={COLORS[shape]} text={text} />
                      <Badge x={344} y={y} text={`${SHAPES[shape]} · ${role}`} tone={shape === 0 ? "accent" : shape === 1 ? "blue" : shape === 2 ? "warn" : "ok"} w={204} />
                    </g>
                  ),
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const activeBranch = beat >= 1 ? (passDemo ? "pass" : "fail") : undefined;
    return (
      <>
        <PageHeading eyebrow="Explicar; seguir las flechas">Recorrer un diagrama</PageHeading>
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
              <TecDefs id={id} />
              <CadBackdrop id={id} title="TRAZA DE DECISIÓN" />

              {beat >= 1 && (
                <ToggleChip
                  x={292}
                  y={16}
                  w={168}
                  h={22}
                  label={passDemo ? "Notas: 8 y 6 (m = 7)" : "Notas: 6 y 3 (m = 4,5)"}
                  ariaLabel="Probar con notas aprobadas o suspensas"
                  active={passDemo}
                  color={TPAL.ok}
                  onClick={() => setPassDemo((v) => !v)}
                />
              )}

              <Arrows id={id} activeBranch={activeBranch} />
              <FlowShape shape={0} x={240} y={29} w={88} h={26} color={COLORS[0]} text="inicio" />
              {BOXES.map((b, k) => {
                const isPath =
                  beat >= 1 &&
                  (k <= 2 || k === 5 || (passDemo && k === 3) || (!passDemo && k === 4));
                const boxColor = isPath ? (passDemo ? TPAL.ok : TPAL.warn) : COLORS[b.answer];
                return <FlowShape key={b.text} shape={b.answer as Shape} x={b.x} y={b.y} w={k === 5 ? 90 : 150} h={k === 5 ? 28 : 34} color={boxColor} text={b.text} />;
              })}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkFlow(state.shapes) : null;
  const solved = result?.ok === true;
  const next = (k: number) => setState((s) => ({ shapes: s.shapes.map((v, i) => (i === k ? (((v + 1) % 4) as Shape) : v)), checked: false }));

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Dibuja el diagrama</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">El diagrama de la nota media tiene todas las cajas dibujadas como rectángulos. Dale a cada una la figura que le corresponde.</p>
          <p className="nb-caption">Pulsa una caja para cambiar su figura.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: figuras del diagrama de flujo de la nota media">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="DIAGRAMA DE FLUJO" />
            <Arrows id={id} color={solved ? TPAL.ok : TPAL.muted} />
            <FlowShape shape={0} x={240} y={29} w={88} h={26} color={COLORS[0]} text="inicio" />
            {BOXES.map((b, k) => {
              const shape = state.shapes[k];
              return (
                <g
                  key={b.text}
                  role="button"
                  tabIndex={0}
                  aria-label={`caja «${b.text}»: ${SHAPES[shape]}`}
                  data-notebook-interactive="true"
                  onClick={(e) => {
                    e.stopPropagation();
                    next(k);
                  }}
                  onKeyDown={onKey(() => next(k))}
                  style={{ cursor: "pointer" }}
                >
                  <FlowShape shape={shape} x={b.x} y={b.y} w={k === 5 ? 90 : 150} h={k === 5 ? 28 : 34} color={COLORS[shape]} text={b.text} />
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L47Diagramas() {
  const [state, setState] = useNotebookState("tec1-47", INITIAL, validate);
  const solved = state.checked && checkFlow(state.shapes).ok;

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
    <Notebook lessonId="tec1-47" title="Diagramas de flujo" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L47Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}

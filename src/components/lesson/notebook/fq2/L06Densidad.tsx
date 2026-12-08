"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { decimalNumber } from "../format";

/** Física y Química 2.º ESO · 02 La materia y sus propiedades · 1. Masa, volumen y densidad. */

/** Reto: un bloque de aluminio de 270 g; se estira su largo y cambia su volumen (5 cm × 5 cm × largo). */
export const MASS = 270;
type State = { len: number; checked: boolean };
const INITIAL: State = { len: 6, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const l = typeof s.len === "number" && Number.isFinite(s.len) ? Math.max(2, Math.min(8, Math.round(s.len * 5) / 5)) : 6;
  return { len: l, checked: s.checked === true };
};
export const volumeOf = (len: number) => Math.round(25 * len);

export function checkBlock(len: number) {
  const v = volumeOf(len);
  const d = MASS / v;
  if (v === 100) return { ok: true, message: "Conseguido: 270 g / 100 cm³ = 2,7 g/cm³, la densidad del aluminio." };
  return {
    ok: false,
    message: `Con ${v} cm³ la densidad sería ${decimalNumber(d, 2).plain} g/cm³: ${d > 2.7 ? "demasiado pequeño, más denso que el aluminio" : "demasiado grande, menos denso que el aluminio"}.`,
  };
}

/** Cubo dibujado en perspectiva. */
function Cubo({ x, y, s, color, label }: { x: number; y: number; s: number; color: string; label?: string }) {
  const d = s * 0.35;
  return (
    <g>
      <path d={`M${x},${y} h${s} v${s} h${-s} Z`} fill={`${color}55`} stroke={color} strokeWidth={1.6} />
      <path d={`M${x},${y} l${d},${-d} h${s} l${-d},${d} Z`} fill={`${color}33`} stroke={color} strokeWidth={1.6} />
      <path d={`M${x + s},${y} l${d},${-d} v${s} l${-d},${d} Z`} fill={`${color}77`} stroke={color} strokeWidth={1.6} />
      {label && (
        <text x={x + s / 2} y={y + s + 22} textAnchor="middle" fontSize={14} fill={color}>
          {label}
        </text>
      )}
    </g>
  );
}

export default function L06Densidad() {
  const [state, setState] = useNotebookState("fq2-06", INITIAL, validate);
  const result = state.checked ? checkBlock(state.len) : null;
  const v = volumeOf(state.len);

  const pages: NotebookPage[] = [
    {
      title: "Masa y volumen",
      beats: 2,
      tutor: {
        say: ["Materia es todo lo que tiene masa y ocupa un volumen."],
        doubts: [{ id: "peso", label: "¿Masa y peso son lo mismo?", message: "No: la masa es la cantidad de materia (kg); el peso es la fuerza con que la Tierra la atrae (N)." }],
      },
    },
    {
      title: "La densidad",
      beats: 2,
      tutor: {
        say: ["La densidad dice cuánta masa hay en cada centímetro cúbico."],
        doubts: [{ id: "unidades", label: "¿En qué unidades?", message: "En g/cm³ o en kg/m³. El agua tiene 1 g/cm³, que son 1 000 kg/m³." }],
      },
    },
    {
      title: "¿Flota o se hunde?",
      beats: 2,
      tutor: {
        say: ["Un objeto macizo flota en un líquido si es menos denso que él."],
        doubts: [{ id: "barco", label: "¿Y los barcos de hierro?", message: "Un barco está hueco: el conjunto de hierro y aire que encierra es menos denso que el agua." }],
      },
    },
    {
      title: "Una propiedad característica",
      beats: 2,
      tutor: {
        say: ["La densidad no depende de cuánta sustancia haya: sirve para reconocerla."],
        doubts: [{ id: "temp", label: "¿Cambia con algo?", message: "Un poco con la temperatura: al calentar, casi todo se dilata y la densidad baja." }],
      },
    },
    {
      title: "¿Es de aluminio?",
      done: result?.ok === true,
      tutor: {
        say: ["El bloque pesa 270 g. Estíralo o acórtalo hasta que su densidad sea la del aluminio, 2,7 g/cm³."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Si d = m / V, entonces V = m / d: 270 entre 2,7." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-06" title="Masa, volumen y densidad" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · lo que tiene la materia">Masa y volumen</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La <strong>masa</strong> es la cantidad de materia; se mide con la balanza en kg o g. El <strong>volumen</strong> es el espacio que ocupa: m³, cm³ o L.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Dos cubos del mismo tamaño, uno de madera y otro de hierro, ocupan lo mismo pero no tienen la misma masa.</p>
                    <Note tone="blue">El mismo volumen no significa la misma masa.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Balanza con un cubo de madera y uno de hierro del mismo tamaño">
                    <path d="M240,100 L228,260 h24 z" fill={`${C.ink}22`} stroke={C.ink} />
                    <g transform={`rotate(${beat >= 1 ? 12 : 0} 240 100)`}>
                      <line x1={110} x2={370} y1={100} y2={100} stroke={C.ink} strokeWidth={3} />
                      <line x1={130} x2={130} y1={100} y2={170} stroke={C.ink} />
                      <line x1={350} x2={350} y1={100} y2={170} stroke={C.ink} />
                      <path d="M80,170 h100" stroke={C.ink} strokeWidth={3} />
                      <path d="M300,170 h100" stroke={C.ink} strokeWidth={3} />
                      <g transform={`rotate(${beat >= 1 ? -12 : 0} 130 170)`}>
                        <Cubo x={105} y={120} s={46} color={C.secant} />
                      </g>
                      <g transform={`rotate(${beat >= 1 ? -12 : 0} 350 170)`}>
                        <Cubo x={325} y={120} s={46} color={C.muted} />
                      </g>
                    </g>
                    <text x={130} y={290} textAnchor="middle" fontSize={14} fill={C.secant}>
                      madera
                    </text>
                    <text x={350} y={290} textAnchor="middle" fontSize={14} fill={C.ink}>
                      hierro
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · masa en cada cm³">La densidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un bloque de aluminio de 270 g ocupa 100 cm³. Si lo partimos en cubitos de 1 cm³, cada uno tiene la misma masa.</p>
                    <Formula tex="d = \dfrac{m}{V}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="d = \dfrac{270\ \text{g}}{100\ \text{cm}^3} = 2{,}7\ \text{g/cm}^3" />
                    <p>Despejando: <strong>m = d · V</strong> y <strong>V = m / d</strong>.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Bloque partido en cubitos de un centímetro cúbico">
                    {Array.from({ length: 20 }, (_, i) => (
                      <rect key={i} x={90 + (i % 10) * 30} y={110 + Math.floor(i / 10) * 30} width={28} height={28} fill={`${C.muted}55`} stroke={C.ink} strokeWidth={0.8} />
                    ))}
                    <text x={240} y={92} textAnchor="middle" fontSize={14} fill={C.muted}>
                      cada cubito: 1 cm³
                    </text>
                    {beat >= 1 && (
                      <>
                        <rect x={90} y={110} width={28} height={28} fill={`${C.derivative}55`} stroke={C.derivative} strokeWidth={2} />
                        <text x={104} y={196} textAnchor="middle" fontSize={15} fill={C.derivative}>
                          2,7 g
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          const items: [string, number, string][] = [
            ["corcho", 0.25, C.secant],
            ["hielo", 0.92, C.curve],
            ["hierro", 7.9, C.muted],
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · comparar densidades">¿Flota o se hunde?</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El agua tiene 1 g/cm³. El corcho (0,25) y el hielo (0,92) son menos densos: flotan.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El hierro (7,9 g/cm³) es mucho más denso: se hunde.</p>
                    <Note tone="blue">El hielo flota con casi todo su volumen bajo el agua: su densidad está muy cerca de 1.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Corcho, hielo y hierro en agua">
                    <rect x={60} y={110} width={360} height={170} fill={`${C.curve}22`} />
                    <path d="M60,60 V280 H420 V60" fill="none" stroke={C.ink} strokeWidth={2.4} />
                    {items.map(([t, d, col], i) => {
                      const x = 110 + i * 120;
                      const sink = beat >= (i === 2 ? 1 : 0);
                      const sub = d < 1 ? d * 50 : 50;
                      const y = d < 1 ? 110 - (50 - sub) : sink ? 230 : 60;
                      return (
                        <g key={t}>
                          <rect x={x} y={y} width={60} height={50} fill={`${col}aa`} stroke={col} />
                          <text x={x + 30} y={302} textAnchor="middle" fontSize={13} fill={col}>
                            {t}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar · la misma en cualquier trozo">Una propiedad característica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un cubo de hierro de 79 g ocupa 10 cm³: 7,9 g/cm³.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si lo cortamos por la mitad, cada trozo tiene la mitad de masa y la mitad de volumen. La densidad no cambia.</p>
                    <Formula tex="\dfrac{39{,}5\ \text{g}}{5\ \text{cm}^3} = 7{,}9\ \text{g/cm}^3" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un cubo de hierro cortado en dos mitades">
                    {beat === 0 ? (
                      <Cubo x={170} y={110} s={110} color={C.muted} label="79 g · 10 cm³" />
                    ) : (
                      <>
                        <Cubo x={110} y={140} s={78} color={C.muted} label="39,5 g · 5 cm³" />
                        <Cubo x={290} y={140} s={78} color={C.muted} label="39,5 g · 5 cm³" />
                      </>
                    )}
                    <text x={240} y={60} textAnchor="middle" fontSize={17} fill={C.derivative}>
                      7,9 g/cm³
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const px = 30;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">¿Es de aluminio?</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El bloque pesa 270 g y su base mide 5 cm × 5 cm. ¿Qué largo tiene que tener para ser de aluminio (2,7 g/cm³)?</p>
                <p className="nb-caption">Arrastra el punto morado para alargar o acortar el bloque.</p>
                <Formula tex={`V = 5 \\cdot 5 \\cdot ${decimalNumber(state.len, 1).tex} = ${v}\\ \\text{cm}^3`} />
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: bloque de 270 gramos que se alarga">
                  <path d={`M60,150 h${state.len * px} v${5 * 14} h${-state.len * px} Z`} fill={`${solved ? C.tangent : C.muted}55`} stroke={solved ? C.tangent : C.ink} strokeWidth={1.8} />
                  <path d={`M60,150 l24,-24 h${state.len * px} l-24,24 Z`} fill={`${C.muted}33`} stroke={C.ink} strokeWidth={1.4} />
                  <path d={`M${60 + state.len * px},150 l24,-24 v70 l-24,24 Z`} fill={`${C.muted}77`} stroke={C.ink} strokeWidth={1.4} />
                  <text x={60 + (state.len * px) / 2} y={250} textAnchor="middle" fontSize={14} fill={C.ink}>
                    {`${decimalNumber(state.len, 1).plain} cm`}
                  </text>
                  <text x={60 + (state.len * px) / 2} y={186} textAnchor="middle" fontSize={16} fill={C.ink}>
                    270 g
                  </text>
                  <DraggablePoint
                    x={60 + state.len * px + 12}
                    y={185}
                    label={`Largo del bloque: ${decimalNumber(state.len, 1).plain} cm`}
                    color={solved ? C.tangent : C.point}
                    step={px / 5}
                    onMove={(mx) => {
                      const l = Math.max(2, Math.min(8, Math.round(((mx - 72) / px) * 5) / 5));
                      setState((s) => (s.len === l ? s : { len: l, checked: false }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

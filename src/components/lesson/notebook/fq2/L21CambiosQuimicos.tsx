"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

/** Física y Química 2.º ESO · 05 Cambios físicos y químicos · 1. Cambios físicos y cambios químicos. */

/** Reto: los átomos de dos moléculas de agua se reordenan en dos de hidrógeno y una de oxígeno. */
export const ZONES = [
  { id: "h2a", label: "H₂", x: 280, y: 90, need: "H" },
  { id: "h2b", label: "H₂", x: 400, y: 90, need: "H" },
  { id: "o2", label: "O₂", x: 340, y: 230, need: "O" },
] as const;
export const ATOMS: ("H" | "O")[] = ["H", "H", "H", "H", "O", "O"];
const START: [number, number][] = [
  [60, 90],
  [120, 90],
  [60, 230],
  [120, 230],
  [90, 120],
  [90, 260],
];
type State = { pos: [number, number][]; checked: boolean };
const INITIAL: State = { pos: START, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.pos) && s.pos.length === 6 && s.pos.every((p) => Array.isArray(p) && p.length === 2 && p.every((v) => typeof v === "number" && Number.isFinite(v)));
  return { pos: ok ? (s.pos as [number, number][]) : START, checked: s.checked === true };
};

/** Qué átomos hay dentro de cada zona (círculo de radio 46). */
export function zoneContents(pos: [number, number][]) {
  return ZONES.map((z) => ATOMS.filter((_, i) => Math.hypot(pos[i]![0] - z.x, pos[i]![1] - z.y) <= 46));
}

export function checkRearrange(pos: [number, number][]) {
  const inside = zoneContents(pos);
  const bad = ZONES.findIndex((z, k) => !(inside[k]!.length === 2 && inside[k]!.every((a) => a === z.need)));
  if (bad < 0) return { ok: true, message: "Conseguido: los mismos seis átomos, ordenados de otra forma. Han desaparecido las moléculas de agua y han aparecido sustancias nuevas: es un cambio químico." };
  const z = ZONES[bad]!;
  const got = inside[bad]!;
  return { ok: false, message: `La zona ${z.label} tiene ${got.length ? got.join(" y ") : "nada"}; una molécula de ${z.label} son dos átomos de ${z.need}.` };
}

export default function L21CambiosQuimicos() {
  const [state, setState] = useNotebookState("fq2-21", INITIAL, validate);
  const result = state.checked ? checkRearrange(state.pos) : null;

  const pages: NotebookPage[] = [
    {
      title: "Físico o químico",
      beats: 2,
      tutor: {
        say: ["En un cambio físico la sustancia sigue siendo la misma; en uno químico, aparecen sustancias nuevas."],
        doubts: [{ id: "disolver", label: "¿Disolver azúcar es químico?", message: "No: el azúcar sigue ahí, disuelto. Si evaporas el agua, lo recuperas. Es un cambio físico." }],
      },
    },
    {
      title: "Señales de un cambio químico",
      beats: 2,
      tutor: {
        say: ["Hay pistas que delatan un cambio químico."],
        doubts: [{ id: "seguro", label: "¿Una señal basta?", message: "Es una pista, no una prueba: hervir agua también desprende gas. Lo seguro es comprobar que hay sustancias nuevas." }],
      },
    },
    {
      title: "Reordena los átomos",
      done: result?.ok === true,
      tutor: {
        say: ["Con los átomos de dos moléculas de agua, forma dos moléculas de hidrógeno y una de oxígeno."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Hay cuatro H y dos O. Cada H₂ necesita dos H, y el O₂, los dos O." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-21" title="Cambios físicos y cambios químicos" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · ¿la misma sustancia?">Físico o químico</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Cambio físico:</strong> el hielo se funde. Las moléculas de agua se separan, pero siguen siendo H₂O.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Cambio químico:</strong> el agua se descompone con electricidad. Sus átomos se reordenan y aparecen hidrógeno y oxígeno, sustancias nuevas.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fusión del hielo y descomposición del agua">
                    {[0, 1].map((row) => {
                      const y = 90 + row * 130;
                      const on = beat >= row;
                      const water = (x: number, yy: number) => (
                        <g>
                          <circle cx={x} cy={yy} r={13} fill={C.derivative} />
                          <circle cx={x - 13} cy={yy + 10} r={7} fill="#fffef7" stroke={C.ink} />
                          <circle cx={x + 13} cy={yy + 10} r={7} fill="#fffef7" stroke={C.ink} />
                        </g>
                      );
                      return (
                        <g key={row} opacity={on ? 1 : 0.2}>
                          {water(70, y)}
                          {water(120, y)}
                          <path d={`M170,${y + 4} h60 l-8,-6 m8,6 l-8,6`} stroke={C.muted} strokeWidth={2} fill="none" />
                          {row === 0 ? (
                            <>
                              {water(290, y - 14)}
                              {water(370, y + 18)}
                              <text x={330} y={y + 56} textAnchor="middle" fontSize={13} fill={C.ink}>
                                sigue siendo agua
                              </text>
                            </>
                          ) : (
                            <>
                              <circle cx={280} cy={y} r={7} fill="#fffef7" stroke={C.ink} />
                              <circle cx={294} cy={y} r={7} fill="#fffef7" stroke={C.ink} />
                              <circle cx={330} cy={y} r={7} fill="#fffef7" stroke={C.ink} />
                              <circle cx={344} cy={y} r={7} fill="#fffef7" stroke={C.ink} />
                              <circle cx={390} cy={y} r={13} fill={C.derivative} />
                              <circle cx={416} cy={y} r={13} fill={C.derivative} />
                              <text x={350} y={y + 46} textAnchor="middle" fontSize={13} fill={C.ink}>
                                hidrógeno y oxígeno
                              </text>
                            </>
                          )}
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const signs = ["cambia el color", "se desprende un gas", "se produce luz o calor", "aparece un sólido (precipitado)"];
          return (
            <>
              <PageHeading eyebrow="Explicar · pistas">Señales de un cambio químico</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cuando ocurre un cambio químico suele notarse algo: un color nuevo, burbujas, luz, calor o un sólido que aparece.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un clavo que se oxida cambia de color: el hierro se ha convertido en óxido de hierro, otra sustancia.</p>
                    <Note tone="blue">Los cambios químicos casi nunca se deshacen de forma sencilla.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Señales de un cambio químico">
                    {signs.map((t, i) => (
                      <g key={t}>
                        <rect x={60} y={40 + i * 62} width={360} height={46} rx={10} fill={`${C.secant}18`} stroke={C.secant} />
                        <text x={240} y={69 + i * 62} textAnchor="middle" fontSize={15} fill={C.ink}>
                          {t}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reordena los átomos</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">A la izquierda, los átomos de dos moléculas de agua. Llévalos a las zonas para formar dos moléculas de H₂ y una de O₂.</p>
                <p className="nb-caption">Arrastra cada átomo al círculo que le corresponda.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: reordenar átomos de hidrógeno y oxígeno">
                  {ZONES.map((z) => (
                    <g key={z.id}>
                      <circle cx={z.x} cy={z.y} r={46} fill={solved ? `${C.tangent}18` : "#fffef7"} stroke={C.muted} strokeDasharray="5 4" />
                      <text x={z.x} y={z.y + 64} textAnchor="middle" fontSize={14} fill={C.muted}>
                        {z.label}
                      </text>
                    </g>
                  ))}
                  {state.pos.map(([x, y], i) => (
                    <g key={i}>
                      <circle cx={x} cy={y} r={ATOMS[i] === "O" ? 17 : 11} fill={ATOMS[i] === "O" ? C.derivative : "#fffef7"} stroke={C.ink} pointerEvents="none" />
                      <text x={x} y={y + 5} textAnchor="middle" fontSize={12} fill={ATOMS[i] === "O" ? "#fffef7" : C.ink} pointerEvents="none">
                        {ATOMS[i]}
                      </text>
                      <DraggablePoint
                        x={x}
                        y={y + (ATOMS[i] === "O" ? 26 : 20)}
                        label={`Átomo ${ATOMS[i]} número ${i + 1}`}
                        color={C.point}
                        step={12}
                        onMove={(mx, my) => {
                          const ny = my - (ATOMS[i] === "O" ? 26 : 20);
                          setState((s) => ({
                            pos: s.pos.map((p, k) => (k === i ? [Math.max(20, Math.min(460, mx)), Math.max(20, Math.min(290, ny))] : p)) as [number, number][],
                            checked: false,
                          }));
                        }}
                      />
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

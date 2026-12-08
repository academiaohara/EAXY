"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";

/** Física y Química 4.º ESO · 03 Enlace químico · 3. Enlace metálico y propiedades de las sustancias. */

/** Reto: golpear un metal y un cristal iónico desplazando la capa de arriba, hasta que el iónico se rompa. */
type State = { offM: number; offI: number; checked: boolean };
const INITIAL: State = { offM: 0, offI: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = (v: unknown) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= 3;
  return ok(s.offM) && ok(s.offI) ? { offM: s.offM as number, offI: s.offI as number, checked: s.checked === true } : INITIAL;
};

/** En el cristal iónico, al desplazar la capa un número impar de posiciones se enfrentan cargas iguales. */
export const ionicBreaks = (off: number) => off % 2 === 1;

export function checkHammer(offM: number, offI: number) {
  if (offM === 0) return { ok: false, message: "Desliza también la capa del metal: comprueba si sigue unida." };
  if (!ionicBreaks(offI))
    return { ok: false, message: `Con la capa del cristal iónico desplazada ${offI} ${offI === 1 ? "posición" : "posiciones"}, cada ion sigue frente a uno de signo contrario. Busca la posición en que se enfrentan cargas iguales.` };
  return { ok: true, message: "Conseguido: en el metal, los cationes siguen rodeados por el mar de electrones y la capa desliza sin romperse (es maleable). En el iónico se enfrentan cargas iguales, se repelen y el cristal se rompe (es frágil)." };
}

const CELL = 34;
const COLS = 6;

/** Dos capas de partículas; la de arriba desplazada `off` posiciones. */
function Layers({ x0, y0, off, kind, color }: { x0: number; y0: number; off: number; kind: "metal" | "ionico"; color: string }) {
  const sign = (row: number, c: number) => ((c + row) % 2 === 0 ? "+" : "−");
  const bad = kind === "ionico" && ionicBreaks(off);
  return (
    <g>
      {kind === "metal" && <rect x={x0 - 18} y={y0 - 18} width={(COLS + 3) * CELL + 2} height={CELL + 36} rx={10} fill={`${C.curve}14`} />}
      {[0, 1].map((row) =>
        Array.from({ length: COLS }, (_, c) => {
          const x = x0 + (c + (row === 0 ? off : 0)) * CELL;
          const y = y0 + row * CELL;
          const s = kind === "metal" ? "+" : sign(row, c);
          const col = s === "+" ? C.derivative : C.curve;
          return (
            <g key={`${row}-${c}`}>
              <circle cx={x} cy={y} r={13} fill={`${col}33`} stroke={col} />
              <text x={x} y={y + 5} textAnchor="middle" fontSize={13} fill={col}>
                {s}
              </text>
            </g>
          );
        }),
      )}
      {kind === "metal" &&
        Array.from({ length: 8 }, (_, i) => <circle key={`e${i}`} cx={x0 + 16 + ((i * 47) % (COLS * CELL))} cy={y0 + (i % 2 ? CELL / 2 - 2 : CELL / 2 + 2)} r={3} fill={C.curve} />)}
      {bad && (
        <>
          <Arrow x1={x0 + 2 * CELL} y1={y0 - 4} x2={x0 + 2 * CELL} y2={y0 - 30} color="#d0342c" />
          <Arrow x1={x0 + 4 * CELL} y1={y0 - 4} x2={x0 + 4 * CELL} y2={y0 - 30} color="#d0342c" />
        </>
      )}
      <text x={x0 - 22} y={y0 + CELL / 2 + 5} textAnchor="end" fontSize={12} fill={color}>
        {kind === "metal" ? "metal" : "iónico"}
      </text>
    </g>
  );
}

export default function L09Metalico() {
  const [state, setState] = useNotebookState("fq4-09", INITIAL, validate);
  const result = state.checked ? checkHammer(state.offM, state.offI) : null;
  const solved = result?.ok === true;
  const X0 = 110;
  const handle = (off: number) => X0 + (COLS - 1 + off) * CELL + 26;

  const pages: NotebookPage[] = [
    {
      title: "El enlace metálico",
      beats: 2,
      tutor: {
        say: ["En un metal, los átomos ceden sus electrones de valencia a un mar de electrones que se mueve por todo el cristal."],
        doubts: [{ id: "brillo", label: "¿Por qué brillan los metales?", message: "Los electrones libres absorben y reemiten la luz que les llega: por eso reflejan tanto." }],
      },
    },
    {
      title: "Cuatro tipos de sustancias",
      beats: 2,
      tutor: {
        say: ["El tipo de enlace decide si una sustancia conduce, funde alto o bajo y si es frágil o maleable."],
        doubts: [{ id: "grafito", label: "¿Por qué conduce el grafito?", message: "Es covalente reticular, pero entre sus capas hay electrones deslocalizados que pueden moverse." }],
      },
    },
    {
      title: "Golpea los dos cristales",
      done: solved,
      tutor: {
        say: ["Un golpe desplaza una capa del cristal. Desliza la capa de arriba del metal y la del cristal iónico hasta que el iónico se rompa."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "En el cristal iónico se rompe cuando un + queda encima de otro + (y un − encima de otro −)." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-09" title="Enlace metálico y propiedades de las sustancias" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · mar de electrones">El enlace metálico</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una red de cationes fijos inmersa en electrones deslocalizados.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Explica sus propiedades: conducen el calor y la electricidad, son dúctiles y maleables, y brillan.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cationes metálicos en un mar de electrones">
                    <Layers x0={130} y0={130} off={0} kind="metal" color={C.curve} />
                    {beat >= 1 && (
                      <text x={240} y={240} textAnchor="middle" fontSize={13} fill={C.curve}>
                        los electrones se mueven por todo el cristal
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
              <PageHeading eyebrow="Explicar · el enlace decide">Cuatro tipos de sustancias</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Iónicas</strong> (NaCl): duras y frágiles, funden alto, conducen solo fundidas o disueltas. <strong>Metálicas</strong> (Cu): conducen en sólido, dúctiles y maleables.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Covalentes moleculares</strong> (H₂O, CO₂): funden y hierven bajo, no conducen. <strong>Covalentes reticulares</strong> (diamante, SiO₂): durísimas, funden altísimo, no conducen.</p>
                    <Note tone="blue">El grafito es la excepción: conduce.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de propiedades por tipo de enlace">
                    {[
                      ["iónica", "alto", "fundida"],
                      ["metálica", "variable", "sólida"],
                      ["molecular", "bajo", "no"],
                      ["reticular", "altísimo", "no"],
                    ].map(([t, f, c], i) => (
                      <g key={t} opacity={i < 2 || beat >= 1 ? 1 : 0.15}>
                        <text x={60} y={90 + i * 50} fontSize={14} fill={C.ink}>
                          {t}
                        </text>
                        <text x={220} y={90 + i * 50} fontSize={13} fill={C.muted}>
                          {`fusión ${f}`}
                        </text>
                        <text x={360} y={90 + i * 50} fontSize={13} fill={C.muted}>
                          {`conduce: ${c}`}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Golpea los dos cristales</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un golpe desplaza una capa del cristal sobre la de abajo. Desliza la capa superior del metal y la del cristal iónico, hasta que el cristal iónico se rompa.</p>
                <p className="nb-caption">Arrastra a la derecha o a la izquierda el asa de la capa de arriba de cada cristal.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: desplazar una capa de un metal y de un cristal iónico">
                  <Layers x0={X0} y0={70} off={state.offM} kind="metal" color={C.curve} />
                  <Layers x0={X0} y0={210} off={state.offI} kind="ionico" color={solved ? C.tangent : C.ink} />
                  <text x={240} y={300} textAnchor="middle" fontSize={13} fill={ionicBreaks(state.offI) ? "#d0342c" : C.muted}>
                    {ionicBreaks(state.offI) ? "cargas iguales enfrentadas: se repelen" : "el cristal iónico aguanta"}
                  </text>
                  <DraggablePoint
                    x={handle(state.offM)}
                    y={70}
                    label={`Capa del metal desplazada ${state.offM}`}
                    color={C.curve}
                    step={CELL}
                    onMove={(mx) => {
                      const offM = Math.max(0, Math.min(3, Math.round((mx - handle(0)) / CELL)));
                      setState((s) => (s.offM === offM ? s : { ...s, offM, checked: false }));
                    }}
                  />
                  <DraggablePoint
                    x={handle(state.offI)}
                    y={210}
                    label={`Capa del cristal iónico desplazada ${state.offI}`}
                    color={C.point}
                    step={CELL}
                    onMove={(mx) => {
                      const offI = Math.max(0, Math.min(3, Math.round((mx - handle(0)) / CELL)));
                      setState((s) => (s.offI === offI ? s : { ...s, offI, checked: false }));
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

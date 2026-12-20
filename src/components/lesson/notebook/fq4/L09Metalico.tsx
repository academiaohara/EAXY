"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";
import { hsub } from "../svg-sub";
import { Salt } from "./laboratorio";
import { Copper, Hammer } from "./enlaces";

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
    <g pointerEvents="none">
      {kind === "metal" && (
        <rect x={x0 - 18} y={y0 - 18} width={(COLS + 3) * CELL + 2} height={CELL + 36} rx={10} fill={`${C.curve}14`} stroke={`${C.curve}45`} strokeWidth={1.2} />
      )}
      {kind === "ionico" && (
        <line x1={x0 - 18} x2={x0 + (COLS + 2.4) * CELL} y1={y0 + CELL / 2} y2={y0 + CELL / 2} stroke={bad ? "#d0342c" : "#d9d0be"} strokeWidth={1.2} strokeDasharray="4 4" />
      )}
      {[0, 1].map((row) =>
        Array.from({ length: COLS }, (_, c) => {
          const x = x0 + (c + (row === 0 ? off : 0)) * CELL;
          const y = y0 + row * CELL + (bad ? (row ? 7 : -8) : 0);
          const s = kind === "metal" ? "+" : sign(row, c);
          const col = s === "+" ? C.derivative : C.curve;
          return (
            <g key={`${row}-${c}`}>
              {bad && row === 0 && c < COLS - off && <circle cx={x} cy={y} r={16} fill="#d0342c1a" stroke="#d0342c" strokeDasharray="3 2" strokeWidth={1} />}
              <circle cx={x} cy={y} r={13} fill="#fffef7" />
              <circle cx={x} cy={y} r={13} fill={`${col}30`} stroke={col} strokeWidth={1.5} />
              <text x={x} y={y + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={col}>
                {s}
              </text>
            </g>
          );
        }),
      )}
      {kind === "metal" &&
        Array.from({ length: 10 }, (_, i) => {
          const ex = x0 + (i + 0.5) * (COLS - 1 + off) * CELL / 10;
          const ey = y0 + CELL / 2;
          return (
            <g key={`e${i}`}>
              <line x1={ex - 8} x2={ex - 4} y1={ey} y2={ey} stroke={C.curve} strokeOpacity={0.55} strokeWidth={1.2} strokeLinecap="round" />
              <circle cx={ex} cy={ey} r={3.2} fill={C.curve} stroke="#fffef7" strokeWidth={0.8} />
            </g>
          );
        })}
      {bad && (
        <>
          {Array.from({length:COLS-off},(_,i) => {
            const x=x0+(off+i)*CELL;
            return <g key={i}>
              <Arrow x1={x} y1={y0+16} x2={x} y2={y0+6} color="#c6382b" />
              <Arrow x1={x} y1={y0+17} x2={x} y2={y0+27} color="#c6382b" />
            </g>;
          })}
        </>
      )}
      <text x={x0 - 24} y={y0 + CELL / 2 + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={color}>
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
    <Notebook lessonId="fq4-09" title="Enlace metálico y propiedades de las sustancias" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; mar de electrones">El enlace metálico</PageHeading>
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
                    <rect x={14} y={12} width={452} height={296} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={28} y={24} width={230} height={22} rx={11} fill={`${C.curve}1c`} stroke={`${C.curve}60`} />
                    <text x={143} y={39} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.curve}>
                      MAR DE ELECTRONES DESLOCALIZADOS
                    </text>
                    <Copper x={422} y={48} w={46} h={40} />

                    <Layers x0={132} y0={110} off={0} kind="metal" color={C.curve} />

                    <circle cx={126} cy={190} r={6} fill={`${C.derivative}30`} stroke={C.derivative} strokeWidth={1.3} />
                    <text x={138} y={194} fontSize={11.5} fontWeight={600} fill={C.ink}>
                      cationes fijos
                    </text>
                    <circle cx={268} cy={190} r={4} fill={C.curve} />
                    <text x={278} y={194} fontSize={11.5} fontWeight={600} fill={C.curve}>
                      {hsub("e⁻ libres en movimiento")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        {[
                          { x: 28, title: "Conducen", sub: "calor y corriente" },
                          { x: 174, title: "Maleables", sub: "capas deslizan" },
                          { x: 320, title: "Brillo", sub: "reflejan la luz" },
                        ].map((card) => (
                          <g key={card.title}>
                            <rect x={card.x} y={224} width={132} height={64} rx={9} fill="#faf6ec" stroke="#d9d0be" />
                            <text x={card.x + 66} y={250} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.curve}>
                              {card.title}
                            </text>
                            <text x={card.x + 66} y={270} textAnchor="middle" fontSize={11} fill={C.muted}>
                              {card.sub}
                            </text>
                          </g>
                        ))}
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; el enlace decide">Cuatro tipos de sustancias</PageHeading>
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
                    <rect x={14} y={10} width={452} height={300} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <text x={68} y={38} fontSize={11} fontWeight={700} fill={C.muted}>
                      SUSTANCIA
                    </text>
                    <text x={210} y={38} fontSize={11} fontWeight={700} fill={C.muted}>
                      EJEMPLO
                    </text>
                    <text x={312} y={38} fontSize={11} fontWeight={700} fill={C.muted}>
                      FUSIÓN
                    </text>
                    <text x={442} y={38} textAnchor="end" fontSize={11} fontWeight={700} fill={C.muted}>
                      CONDUCE
                    </text>
                    <line x1={26} x2={454} y1={48} y2={48} stroke="#d9d0be" />

                    {[
                      { t: "Iónica", ex: "NaCl", f: "alto", c: "fundida / dis.", col: C.derivative, icon: "sal" },
                      { t: "Metálica", ex: "Cu, Fe", f: "variable", c: "en sólido", col: C.curve, icon: "cable" },
                      { t: "Molecular", ex: "H₂O, CO₂", f: "bajo", c: "no conduce", col: C.secant, icon: "" },
                      { t: "Reticular", ex: "SiO₂, C", f: "altísimo", c: "no (grafito sí)", col: C.tangent, icon: "" },
                    ].map((row, i) => {
                      const y = 58 + i * 61;
                      return (
                        <g key={row.t} opacity={i < 2 || beat >= 1 ? 1 : 0.16}>
                          <rect x={24} y={y} width={432} height={51} rx={9} fill="#faf6ec" stroke={`${row.col}55`} strokeWidth={1.2} />
                          <rect x={24} y={y} width={5} height={51} rx={2} fill={row.col} />
                          {row.icon === "sal" && <Salt x={46} y={y + 25} w={28} h={28} />}
                          {row.icon === "cable" && <Copper x={46} y={y + 25} w={30} h={26} />}
                          <text x={68} y={y + 30} fontSize={13} fontWeight={700} fill={row.col}>
                            {row.t}
                          </text>
                          <text x={210} y={y + 30} fontSize={12.5} fontWeight={600} fill={C.ink}>
                            {hsub(row.ex)}
                          </text>
                          <text x={312} y={y + 30} fontSize={12} fill={C.ink}>
                            {row.f}
                          </text>
                          <text x={442} y={y + 30} textAnchor="end" fontSize={11.5} fontWeight={600} fill={C.muted}>
                            {row.c}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Golpea los dos cristales</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un golpe desplaza una capa del cristal sobre la de abajo. Desliza la capa superior del metal y la del cristal iónico, hasta que el cristal iónico se rompa.</p>
                <p className="nb-caption">Arrastra a la derecha o a la izquierda el asa de la capa de arriba de cada cristal.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" data-notebook-interactive aria-label="Reto: desplazar una capa de un metal y de un cristal iónico">
                  <g pointerEvents="none">
                    <rect x={14} y={14} width={452} height={116} rx={11} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                    <Hammer />
                    <text x={60} y={39} fontSize={10.5} fontWeight={700} fill={C.curve}>
                      {`METAL · capa deslizada ${state.offM} · sigue cohesionado`}
                    </text>

                    <rect
                      x={14}
                      y={144}
                      width={452}
                      height={124}
                      rx={11}
                      fill="#fffef7"
                      stroke={ionicBreaks(state.offI) ? "#d0342c" : "#d9d0be"}
                      strokeWidth={ionicBreaks(state.offI) ? 1.5 : 1.2}
                    />
                    <Salt x={38} y={166} w={26} h={26} />
                    <text x={60} y={169} fontSize={10.5} fontWeight={700} fill={ionicBreaks(state.offI) ? "#d0342c" : C.ink}>
                      {`CRISTAL IÓNICO · desplazamiento ${state.offI}`}
                    </text>
                  </g>

                  <Layers x0={X0} y0={70} off={state.offM} kind="metal" color={C.curve} />
                  <Layers x0={X0} y0={210} off={state.offI} kind="ionico" color={solved ? C.tangent : C.ink} />

                  <g pointerEvents="none">
                    <rect x={44} y={276} width={392} height={32} rx={8} fill="#faf6ec" stroke={ionicBreaks(state.offI) ? "#d0342c" : "#d9d0be"} />
                    <text x={240} y={297} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ionicBreaks(state.offI) ? "#d0342c" : C.muted}>
                      {ionicBreaks(state.offI) ? "cargas iguales enfrentadas: ¡se repelen y se rompe!" : "cargas opuestas enfrentadas: el cristal iónico aguanta"}
                    </text>
                  </g>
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
                    y={ionicBreaks(state.offI) ? 202 : 210}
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

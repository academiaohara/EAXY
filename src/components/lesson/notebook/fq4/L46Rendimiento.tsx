"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Control } from "./laboratorio";
import { EnergyBar } from "../fq2/energia";
import { plainRelation } from "../format";
import { BombillaLedSketch } from "./tema10-sketches";

/** Física y Química 4.º ESO · 10 Trabajo, energía y potencia · 5. Rendimiento. */

/** Reto (g = 10 m/s²): un motor sube 50 kg a 6 m (3000 J útiles) con un rendimiento del 75 %. ¿Cuánta energía consume? → 4000 J. */
export const USEFUL = 50 * 10 * 6;

type State = { cells: boolean[]; checked: boolean };
const INITIAL: State = { cells: Array(12).fill(true), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State> & { e?: number };
  const ok = typeof s.e === "number" && Number.isInteger(s.e / 500) && s.e >= 1000 && s.e <= 6000;
  const cells =
    Array.isArray(s.cells) && s.cells.length === 12 && s.cells.every((v) => typeof v === "boolean")
      ? s.cells
      : Array.from({ length: 12 }, (_, i) => !ok || i * 500 < (s.e as number));
  return { cells, checked: s.checked === true };
};

/** Rendimiento (%) con la energía consumida e, redondeado a milésimas. */
export const efficiency = (e: number, useful = USEFUL) => Math.round((useful / e) * 100 * 1000) / 1000;

export function checkEnergy(e: number) {
  if (e < USEFUL) return { ok: false, message: `Con ${e} J no se pueden sacar 3000 J útiles: ninguna máquina da más energía de la que consume.` };
  const eta = efficiency(e);
  if (eta === 75) return { ok: true, message: "Conseguido: η = 3000 / 4000 = 0,75 → 75 %. Los otros 1000 J se pierden como calor." };
  return { ok: false, message: `Con ${e} J consumidos, η = 3000 / ${e} ${plainRelation(eta)} %. Tiene que salir el 75 %.` };
}

export default function L46Rendimiento() {
  const [state, setState] = useNotebookState("fq4-46", INITIAL, validate);
  const energy = state.cells.filter(Boolean).length * 500;
  const useful = energy * 0.75;
  const height = useful / 500;
  const result = state.checked ? checkEnergy(energy) : null;
  const solved = result?.ok === true;
  const base = 266 - height * 19;

  const pages: NotebookPage[] = [
    {
      title: "Rendimiento de una máquina",
      beats: 2,
      tutor: {
        say: ["Ninguna máquina aprovecha toda la energía que consume. El rendimiento dice qué parte se convierte en energía útil."],
        doubts: [
          {
            id: "cien",
            label: "¿Puede haber un rendimiento del 100 %?",
            message: "No en una máquina real: siempre hay rozamientos y pérdidas de calor.",
          },
        ],
      },
    },
    {
      title: "La energía se degrada",
      beats: 2,
      tutor: {
        say: ["La energía que se pierde no desaparece: acaba como calor repartido en el entorno, difícil de aprovechar."],
        doubts: [
          {
            id: "ahorro",
            label: "¿Entonces por qué hay que ahorrar energía?",
            message: "Porque cada transformación deja energía menos útil. La cantidad se conserva, pero la calidad baja.",
          },
        ],
      },
    },
    {
      title: "Ajusta el consumo",
      done: solved,
      tutor: {
        say: ["Un motor sube 50 kg a 6 m de altura con un rendimiento del 75 %. Ajusta la energía que consume."],
        doubts: [
          { id: "pista", label: "Dame una pista", message: "Energía útil: m g h = 50 · 10 · 6. Esa energía tiene que ser el 75 % de la consumida." },
        ],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-46" title="Rendimiento" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; η = útil / consumida">Rendimiento de una máquina</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\eta = \dfrac{E_{\text{útil}}}{E_{\text{consumida}}} \cdot 100" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Una bombilla de filamento convierte en luz solo el 10 % de la energía; una LED, mucho más.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Energía consumida, útil y perdida de una bombilla">
                    <rect x={20} y={14} width={440} height={288} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} pointerEvents="none" />
                    <rect x={42} y={52} width={396} height={232} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} pointerEvents="none" />
                    <BombillaLedSketch x={80} y={96} w={50} opacity={0.85} />
                    <rect x={96} y={24} width={288} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} pointerEvents="none" />
                    <text
                      x={240}
                      y={40}
                      textAnchor="middle"
                      fontSize={11.5}
                      fontWeight={600}
                      fill={beat >= 1 ? C.derivative : C.ink}
                      pointerEvents="none"
                    >
                      {beat >= 1 ? "100 % consumida = 10 % luz + 90 % calor" : "Una bombilla de filamento aprovecha poco en luz"}
                    </text>
                    <EnergyBar x={150} y={250} value={100} max={100} label="consumida" height={170} color={C.ink} />
                    {beat >= 1 && <EnergyBar x={260} y={250} value={10} max={100} label="luz" height={170} color={C.tangent} />}
                    {beat >= 1 && <EnergyBar x={370} y={250} value={90} max={100} label="calor" height={170} color={C.derivative} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; conservación y degradación">La energía se degrada</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Consumida = útil + perdida. La energía no se crea ni se destruye.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pero el calor repartido en el aire ya no sirve para mover un motor: la energía se degrada.</p>
                    <Note tone="blue">Por eso conviene usar máquinas de rendimiento alto.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Energía útil y energía perdida">
                    <g pointerEvents="none">
                      <rect x={20} y={14} width={440} height={288} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <rect x={108} y={26} width={264} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                      <text x={240} y={42} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                        Energía consumida = útil + perdida
                      </text>
                      <path d="M52,130 H208" stroke={C.ink} strokeWidth={54} opacity={0.22} />
                      <text x={126} y={134} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                        consumida
                      </text>
                      <rect x={204} y={96} width={68} height={68} rx={10} fill="#fffef7" stroke={C.ink} strokeWidth={1.8} />
                      <text x={238} y={134} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.ink}>
                        máquina
                      </text>
                      <path d="M272,114 H406" stroke={C.tangent} strokeWidth={24} opacity={0.6} />
                      <rect x={410} y={103} width={40} height={22} rx={11} fill="#fffef7" stroke={C.tangent} strokeOpacity={0.5} strokeWidth={1.1} />
                      <text x={430} y={118} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.tangent}>
                        útil
                      </text>
                      {beat >= 1 && (
                        <>
                          <path
                            d="M272,148 C326,148 336,192 344,242"
                            fill="none"
                            stroke={C.derivative}
                            strokeWidth={30}
                            opacity={0.5}
                            strokeLinecap="butt"
                          />
                          <rect
                            x={364}
                            y={228}
                            width={52}
                            height={22}
                            rx={11}
                            fill="#fffef7"
                            stroke={C.derivative}
                            strokeOpacity={0.5}
                            strokeWidth={1.1}
                          />
                          <text x={390} y={243} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                            calor
                          </text>
                        </>
                      )}
                      <rect x={86} y={266} width={308} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                      <text x={240} y={282} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                        La energía total no desaparece, pero se degrada
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ajusta el consumo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Un motor sube una carga de 50 kg a 6 m de altura y tiene un rendimiento del 75 %. ¿Cuánta energía consume? (g = 10 m/s²)
                </p>
                <p className="nb-caption">
                  Pulsa las baterías para conectarlas o desconectarlas. Cada una aporta 500 J. Ajusta la energía para que la base de la carga llegue a
                  la marca de 6 m.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: energía consumida por el motor">
                  <rect x="14" y="8" width="452" height="304" rx="16" fill="#eff5f8" stroke="#bfd3de" />
                  <text x="127" y="40" fontSize="16" textAnchor="middle" fill={C.ink}>
                    Entrada · {energy} J
                  </text>
                  {state.cells.map((on, i) => (
                    <Control
                      key={i}
                      label={`${on ? "Desconectar" : "Conectar"} batería ${i + 1}`}
                      act={() => setState({ cells: state.cells.map((v, j) => (i === j ? !v : v)), checked: false })}
                    >
                      <g transform={`translate(${36 + (i % 4) * 48} ${59 + Math.floor(i / 4) * 51})`}>
                        <rect width="38" height="44" rx="8" fill={on ? "#ccede5" : "white"} stroke={on ? C.tangent : "#a5b6c4"} />
                        <rect x="14" y="5" width="10" height="4" rx="1" fill={C.ink} />
                        <rect x="8" y="9" width="22" height="29" rx="3" fill={on ? "#168476" : "#d4dfe7"} stroke={C.ink} />
                        <path d="M22 12L12 25H18L16 34L26 20H20Z" fill="white" />
                      </g>
                    </Control>
                  ))}
                  <rect x="31" y="221" width="193" height="70" rx="11" fill="white" stroke="#c6d3db" />
                  <text x="127" y="249" textAnchor="middle" fontSize="15" fill={C.tangent}>
                    Útil · {useful} J
                  </text>
                  <text x="127" y="273" textAnchor="middle" fontSize="15" fill={C.derivative}>
                    Calor · {energy - useful} J
                  </text>
                  <path d="M265 266V42H387M266 99L320 42" stroke={C.ink} fill="none" strokeWidth="5" />
                  <rect x="279" y="28" width="81" height="30" rx="7" fill="#ffcc73" stroke={C.ink} />
                  <text x="319" y="48" textAnchor="middle" fontSize="14" fill={C.ink}>
                    η = 75 %
                  </text>
                  <circle cx="387" cy="42" r="13" fill="white" stroke={C.ink} strokeWidth="3" />
                  <path d={`M387 55V${base - 36}`} stroke={C.ink} strokeWidth="2" />
                  <path d="M256 266H445" stroke={C.ink} strokeWidth="3" />
                  <g style={{ transform: `translateY(${base}px)`, transition: "transform .35s ease-out" }}>
                    <rect x="357" y="-36" width="60" height="36" rx="5" fill={solved ? "#94dbbf" : "#f5bb71"} stroke={C.ink} strokeWidth="2" />
                    <text x="387" y="-13" textAnchor="middle" fill={C.ink} fontSize="14">
                      50 kg
                    </text>
                  </g>
                  <path d="M320 152H447" stroke={C.tangent} strokeDasharray="5 4" strokeWidth="2" />
                  <text x="286" y="157" fill={C.tangent} fontSize="15">
                    6 m
                  </text>
                  <text x="360" y="292" textAnchor="middle" fontSize="16" fill={C.ink}>
                    h {plainRelation(height)} m
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

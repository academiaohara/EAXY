"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { decimalNumber } from "../format";

import { hsub } from "../svg-sub";
/** Física y Química 2.º ESO · 03 Sustancias puras y mezclas · 5. Mezclas en la vida cotidiana y la industria. */

/** Cada pieza representa la misma masa, independientemente del metal. */
export const PARTS = 24;
const tray = (gold: number) => Array.from({ length: PARTS }, (_, i) => i < gold);
type State = { pieces: boolean[]; checked: boolean };
const INITIAL: State = { pieces: tray(12), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State> & { gold?: number };
  const old = typeof s.gold === "number" && Number.isInteger(s.gold) && s.gold >= 0 && s.gold <= PARTS ? s.gold : 12;
  const pieces = Array.isArray(s.pieces) && s.pieces.length === PARTS && s.pieces.every((p) => typeof p === "boolean")
    ? s.pieces : tray(old);
  return { pieces, checked: s.checked === true };
};

export function checkKarat(gold: number) {
  if (gold === 18) return { ok: true, message: "Conseguido: 18 partes de 24 son oro, un 75 %. Las otras 6 son cobre y plata, que lo endurecen." };
  return { ok: false, message: `Has preparado ${gold} partes de oro de 24: eso es oro de ${gold} quilates, no de 18.` };
}

export default function L15MezclasCotidianas() {
  const [state, setState] = useNotebookState("fq2-15", INITIAL, validate);
  const gold = state.pieces.filter(Boolean).length;
  const result = state.checked ? checkKarat(gold) : null;

  const pages: NotebookPage[] = [
    {
      title: "El aire",
      beats: 2,
      tutor: {
        say: ["El aire es una mezcla homogénea de gases."],
        doubts: [{ id: "co2", label: "¿Y el dióxido de carbono?", message: "Está dentro de ese 1 % que queda, junto al argón y el vapor de agua: menos de un 0,05 %." }],
      },
    },
    {
      title: "Las aleaciones",
      beats: 2,
      tutor: {
        say: ["Una aleación es una mezcla homogénea de metales, o de un metal con otro elemento."],
        doubts: [{ id: "acero", label: "¿El acero es una aleación?", message: "Sí: hierro con un poco de carbono. Es más duro y resistente que el hierro solo." }],
      },
    },
    {
      title: "Agua potable y reciclaje",
      beats: 2,
      tutor: {
        say: ["Separar mezclas es también lo que hacen las potabilizadoras y las plantas de reciclaje."],
        doubts: [{ id: "porque", label: "¿Por qué reciclar?", message: "Se ahorran materias primas y energía y se generan menos residuos." }],
      },
    },
    {
      title: "Oro de 18 quilates",
      done: result?.ok === true,
      tutor: {
        say: ["El oro se mide en quilates: partes de oro de cada 24. Prepara una aleación de 18 quilates."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "18 quilates: 18 de las 24 partes de la barra son oro." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-15" title="Mezclas en la vida cotidiana y la industria" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; una mezcla de gases">El aire</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En el aire seco hay aproximadamente un 78 % de nitrógeno y un 21 % de oxígeno. El resto es sobre todo argón, junto con dióxido de carbono y otros gases.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En 200 L de aire hay:</p>
                    <Formula tex="200 \cdot \dfrac{21}{100} = 42\ \text{L de oxígeno}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Composición del aire en una cuadrícula de cien cuadros">
                    {Array.from({ length: 100 }, (_, i) => {
                      const color = i < 78 ? C.curve : i < 99 ? C.derivative : C.muted;
                      return <rect key={i} x={90 + (i % 10) * 30} y={30 + Math.floor(i / 10) * 26} width={28} height={24} fill={`${color}${beat >= 1 && i >= 78 && i < 99 ? "cc" : "55"}`} />;
                    })}
                    <text x={60} y={140} textAnchor="end" fontSize={13} fill={C.curve}>
                      {hsub("N₂")}
                    </text>
                    <text x={60} y={250} textAnchor="end" fontSize={13} fill={C.derivative}>
                      {hsub("O₂")}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; mezclas de metales">Las aleaciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El <strong>bronce</strong> es cobre con estaño: más duro que el cobre solo. El <strong>acero</strong>, hierro con algo de carbono.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Una estatua de bronce de 500 g con un 88 % de cobre tiene:</p>
                    <Formula tex="500 \cdot \dfrac{88}{100} = 440\ \text{g de cobre}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barra de bronce: cobre y estaño">
                    <rect x={40} y={130} width={400 * 0.88} height={60} fill={`${C.secant}aa`} />
                    <rect x={40 + 400 * 0.88} y={130} width={400 * 0.12} height={60} fill={`${C.muted}aa`} />
                    <rect x={40} y={130} width={400} height={60} fill="none" stroke={C.ink} strokeWidth={2} />
                    <text x={40 + 200 * 0.88} y={166} textAnchor="middle" fontSize={15} fill="#fffef7">
                      cobre 88 %
                    </text>
                    <text x={40 + 400 * 0.94} y={214} textAnchor="middle" fontSize={13} fill={C.muted}>
                      estaño
                    </text>
                    {beat >= 1 && (
                      <text x={40 + 200 * 0.88} y={116} textAnchor="middle" fontSize={15} fill={C.secant}>
                        440 g de 500 g
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          const steps = ["captación", "decantación", "filtración", "desinfección", "depósito"];
          return (
            <>
              <PageHeading eyebrow="Explicar; separar a gran escala">Agua potable y reciclaje</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En una potabilizadora, el agua del río pasa por decantadores y filtros y se desinfecta con cloro antes de llegar a casa.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el reciclaje se separan vidrio, papel, metales y plásticos para volver a usarlos. Con imanes, por ejemplo, se separan las latas de hierro.</p>
                    <Note tone="blue">Son las mismas técnicas del laboratorio, a lo grande.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Etapas de una potabilizadora">
                    {steps.map((t, i) => (
                      <g key={t}>
                        <g transform={`translate(${68 + i * 88} 120)`} stroke={C.ink} strokeWidth={1.8} fill="none" strokeLinejoin="round">
                          <path d="M-29 -32 V30 H29 V-32" />
                          <path d="M-28 -15 H28 V29 H-28 Z" fill={`${C.curve}33`} stroke="none" />
                          {i < 2 && Array.from({ length: 10 }, (_, j) => (
                            <circle key={j} cx={-22 + j % 5 * 11} cy={i ? 20 + j % 3 * 3 : -10 + (j * 17) % 35} r={2.2} stroke="none" fill={C.secant} />
                          ))}
                          {i === 2 && <path d="M-28 -4 H28 V8 H-28 Z M-27 2 H27" fill={`${C.muted}44`} strokeDasharray="3 2" />}
                          {i === 3 && <path d="M0 -46 Q-15 -28 0 -26 Q15 -28 0 -46 Z M-6 4 H6 M0 -2 V10" fill={C.tangent} stroke={C.tangent} />}
                          {i === 4 && <path d="M-32 -32 L0 -45 L32 -32 Z M29 10 H36 V20" fill="#fffef7" />}
                        </g>
                        <text x={68 + i * 88} y={179} textAnchor="middle" fontSize={13} fill={C.curve}>
                          {t}
                        </text>
                        {i < steps.length - 1 && <path d={`M${100 + i * 88},120 h24 m-5,-4 l5,4 l-5,4`} stroke={C.muted} fill="none" />}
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Oro de 18 quilates</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una joyería necesita oro de 18 quilates. Prepara la mezcla con 24 porciones de la misma masa.</p>
                <p className="nb-caption">Pulsa cada pieza para intercambiar oro y otros metales. Cada quilate representa una parte de oro de las 24.</p>
                <Formula tex={`\\dfrac{${gold}}{24} \\cdot 100 ${(gold * 100) % 24 === 0 ? "=" : "\\approx"} ${decimalNumber((gold / 24) * 100, 1).tex}\\,\\%`} />
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <div data-notebook-interactive>
                  <div role="group" aria-label="Bandeja de 24 porciones de igual masa"
                    style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 5, padding: 10, border: `2px solid ${solved ? C.tangent : C.muted}`, borderRadius: 12 }}>
                    {state.pieces.map((isGold, i) => (
                      <button key={i} type="button" aria-pressed={isGold} aria-label={`Oro en la posición ${i + 1}`}
                        style={{ background: "transparent", cursor: "pointer", border: 0, padding: 1 }}
                        onClick={() => setState((s) => ({ pieces: s.pieces.map((p, j) => i === j ? !p : p), checked: false }))}>
                        <svg viewBox="0 0 56 48" style={{ display: "block", width: "100%" }} aria-hidden="true">
                          <path d="M3 32 L9 10 H47 L53 32 V39 H3 Z" fill={isGold ? "#d29a24" : "#94a3b8"} stroke={C.ink} strokeWidth={1.5} />
                          <path d="M3 32 L9 10 H47 L53 32 Z" fill={isGold ? "#ffdf78" : "#e2e8f0"} stroke={C.ink} strokeWidth={1.5} />
                          <text x={28} y={26} textAnchor="middle" fontSize={13} fill={C.ink}>{isGold ? "Au" : "Cu/Ag"}</text>
                        </svg>
                      </button>
                    ))}
                  </div>
                  <p className="nb-caption" role="status">Oro (Au) · {gold} partes. Cobre y plata (Cu/Ag) · {PARTS - gold} partes.</p>
                </div>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

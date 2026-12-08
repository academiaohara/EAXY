"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { decimalNumber } from "../format";

/** Física y Química 2.º ESO · 03 Sustancias puras y mezclas · 5. Mezclas en la vida cotidiana y la industria. */

/** Reto: una barra de 24 partes; se pinta de oro hasta tener oro de 18 quilates. */
export const PARTS = 24;
const BX = 40;
const BW = 400;
const part = BW / PARTS;

type State = { gold: number; checked: boolean };
const INITIAL: State = { gold: 12, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const g = typeof s.gold === "number" && Number.isInteger(s.gold) && s.gold >= 0 && s.gold <= PARTS ? s.gold : 12;
  return { gold: g, checked: s.checked === true };
};

export function checkKarat(gold: number) {
  if (gold === 18) return { ok: true, message: "Conseguido: 18 partes de 24 son oro, un 75 %. Las otras 6 son cobre y plata, que lo endurecen." };
  return { ok: false, message: `Has pintado ${gold} partes de oro de 24: eso es oro de ${gold} quilates, no de 18.` };
}

export default function L15MezclasCotidianas() {
  const [state, setState] = useNotebookState("fq2-15", INITIAL, validate);
  const result = state.checked ? checkKarat(state.gold) : null;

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
        say: ["El oro se mide en quilates: partes de oro de cada 24. Pinta una barra de oro de 18 quilates."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "18 quilates: 18 de las 24 partes de la barra son oro." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-15" title="Mezclas en la vida cotidiana y la industria" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · una mezcla de gases">El aire</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El aire tiene un 78 % de nitrógeno y un 21 % de oxígeno. El 1 % restante es argón, dióxido de carbono y vapor de agua.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En 200 L de aire hay:</p>
                    <Formula tex="200 \cdot \dfrac{21}{100} = 42\ \text{L de oxígeno}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Composición del aire en una barra de cien cuadros">
                    {Array.from({ length: 100 }, (_, i) => {
                      const color = i < 78 ? C.curve : i < 99 ? C.derivative : C.muted;
                      return <rect key={i} x={90 + (i % 10) * 30} y={30 + Math.floor(i / 10) * 26} width={28} height={24} fill={`${color}${beat >= 1 && i >= 78 && i < 99 ? "cc" : "55"}`} />;
                    })}
                    <text x={60} y={140} textAnchor="end" fontSize={13} fill={C.curve}>
                      N₂
                    </text>
                    <text x={60} y={250} textAnchor="end" fontSize={13} fill={C.derivative}>
                      O₂
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · mezclas de metales">Las aleaciones</PageHeading>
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
              <PageHeading eyebrow="Explicar · separar a gran escala">Agua potable y reciclaje</PageHeading>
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
                        <rect x={30 + i * 88} y={130} width={76} height={50} rx={8} fill={`${C.curve}${beat >= 0 ? "22" : "11"}`} stroke={C.curve} />
                        <text x={68 + i * 88} y={160} textAnchor="middle" fontSize={11} fill={C.curve}>
                          {t}
                        </text>
                        {i < steps.length - 1 && <path d={`M${106 + i * 88},155 h12 m-5,-4 l5,4 l-5,4`} stroke={C.muted} fill="none" />}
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Oro de 18 quilates</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La barra tiene 24 partes. Pinta de oro las que hacen falta para tener oro de 18 quilates.</p>
                <p className="nb-caption">Arrastra el punto morado: el oro avanza parte a parte.</p>
                <Formula tex={`\\dfrac{${state.gold}}{24} \\cdot 100 ${(state.gold * 100) % 24 === 0 ? "=" : "\\approx"} ${decimalNumber((state.gold / 24) * 100, 1).tex}\\,\\%`} />
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: barra de 24 partes para pintar de oro">
                  {Array.from({ length: PARTS }, (_, i) => (
                    <rect key={i} x={BX + i * part} y={130} width={part} height={60} fill={i < state.gold ? (solved ? `${C.tangent}99` : "#e2b23c") : `${C.secant}55`} stroke={C.ink} strokeWidth={0.6} />
                  ))}
                  <rect x={BX} y={130} width={BW} height={60} fill="none" stroke={C.ink} strokeWidth={2} />
                  <text x={BX} y={118} fontSize={13} fill={C.ink}>
                    {`${state.gold} partes de oro`}
                  </text>
                  <text x={BX + BW} y={118} textAnchor="end" fontSize={13} fill={C.secant}>
                    {`${PARTS - state.gold} de otros metales`}
                  </text>
                  <DraggablePoint
                    x={BX + state.gold * part}
                    y={220}
                    label={`Partes de oro: ${state.gold}`}
                    color={solved ? C.tangent : C.point}
                    step={part}
                    onMove={(mx) => {
                      const g = Math.max(0, Math.min(PARTS, Math.round((mx - BX) / part)));
                      setState((s) => (s.gold === g ? s : { gold: g, checked: false }));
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

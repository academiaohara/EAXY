"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";

/** Física y Química 3.º ESO · 02 El átomo y el sistema periódico · 1. De Dalton a Bohr: los modelos atómicos. */

/** Energías de los cuatro primeros niveles del hidrógeno, en eV. */
export const LEVELS = [-13.6, -3.4, -1.51, -0.85];
export const START = 4;
export const TARGET_PHOTON = 2.55;

type State = { n: number; checked: boolean };
const INITIAL: State = { n: START, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.n === "number" && Number.isInteger(s.n) && s.n >= 1 && s.n <= 4;
  return { n: ok ? (s.n as number) : START, checked: s.checked === true };
};

/** Energía (eV) del fotón emitido al bajar del nivel `from` al `to` (redondeada a centésimas). */
export const photon = (from: number, to: number) => Math.round((LEVELS[from - 1] - LEVELS[to - 1]) * 100) / 100;

export function checkJump(n: number) {
  if (n === START) return { ok: false, message: "El electrón sigue en el nivel 4: si no salta, no emite nada." };
  const e = photon(START, n);
  if (e === TARGET_PHOTON) return { ok: true, message: "Conseguido: del nivel 4 al 2 el fotón lleva −0,85 − (−3,4) = 2,55 eV. Es luz visible, de color azul verdoso." };
  return { ok: false, message: `Del nivel 4 al ${n} el fotón lleva ${num(e)} eV; tiene que llevar 2,55 eV.` };
}

/** Escalera de niveles (no a escala): nivel n en y = 270 − 70 (n − 1). */
const LY = (n: number) => 270 - (n - 1) * 70;

function Ladder({ x0 = 200, x1 = 400 }: { x0?: number; x1?: number }) {
  return (
    <g>
      {LEVELS.map((e, i) => (
        <g key={i}>
          <line x1={x0} x2={x1} y1={LY(i + 1)} y2={LY(i + 1)} stroke={C.ink} strokeWidth={2} />
          <text x={x0 - 10} y={LY(i + 1) + 4} textAnchor="end" fontSize={12} fill={C.muted}>
            {`n = ${i + 1} · ${num(e)} eV`}
          </text>
        </g>
      ))}
    </g>
  );
}

/** Fotón: línea ondulada de (x, y) hacia la derecha. */
function Photon({ x, y, color }: { x: number; y: number; color: string }) {
  const d = Array.from({ length: 31 }, (_, i) => `${i ? "L" : "M"}${x + i * 2},${y - 6 * Math.sin(i / 2.5)}`).join(" ");
  return (
    <g>
      <path d={d} fill="none" stroke={color} strokeWidth={2} />
      <path d={`M${x + 70},${y} l-10,-5 v10 z`} fill={color} />
    </g>
  );
}

export default function L05Modelos() {
  const [state, setState] = useNotebookState("fq3-05", INITIAL, validate);
  const result = state.checked ? checkJump(state.n) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cuatro modelos, cuatro ideas",
      beats: 4,
      tutor: {
        say: ["Cada modelo atómico añadió una idea nueva para explicar un experimento que el anterior no explicaba."],
        doubts: [{ id: "actual", label: "¿Y el modelo actual?", message: "La mecánica cuántica no habla de órbitas sino de orbitales: zonas donde es probable encontrar al electrón. Para las capas y la tabla periódica, el de Bohr sigue sirviendo." }],
      },
    },
    {
      title: "Saltos entre niveles",
      beats: 2,
      tutor: {
        say: ["En el modelo de Bohr, el electrón solo puede estar en ciertos niveles de energía."],
        doubts: [{ id: "color", label: "¿Por qué cada elemento da colores distintos?", message: "Sus niveles tienen energías propias, así que sus saltos emiten fotones propios: es su espectro, como una huella." }],
      },
    },
    {
      title: "Emite el fotón",
      done: solved,
      tutor: {
        say: ["El electrón de un átomo de hidrógeno está en el nivel 4. Hazlo bajar para que emita un fotón de 2,55 eV."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El fotón lleva la diferencia de energía entre el nivel de salida (−0,85 eV) y el de llegada." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-05" title="De Dalton a Bohr: los modelos atómicos" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · un modelo mejora al anterior">Cuatro modelos, cuatro ideas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Dalton (1803)</strong>: esfera maciza e indivisible.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Thomson (1904)</strong>: descubre el electrón; esfera positiva con electrones incrustados.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Rutherford (1911)</strong>: núcleo pequeño, denso y positivo; el resto, casi vacío.</p>
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <p><strong>Bohr (1913)</strong>: los electrones giran en niveles de energía concretos.</p>
                    <Note tone="blue">Un modelo no es la realidad: es una explicación que se mejora con nuevos datos.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Modelos atómicos de Dalton, Thomson, Rutherford y Bohr">
                    {["Dalton", "Thomson", "Rutherford", "Bohr"].map((name, i) => (
                      <g key={name} opacity={beat >= i ? 1 : 0.12}>
                        <text x={i % 2 ? 360 : 120} y={i < 2 ? 40 : 190} textAnchor="middle" fontSize={13} fill={C.ink}>
                          {name}
                        </text>
                      </g>
                    ))}
                    <g opacity={beat >= 0 ? 1 : 0.12}>
                      <circle cx={120} cy={100} r={40} fill={`${C.muted}66`} stroke={C.ink} />
                    </g>
                    <g opacity={beat >= 1 ? 1 : 0.12}>
                      <circle cx={360} cy={100} r={40} fill={`${C.derivative}22`} stroke={C.ink} />
                      {[
                        [-18, -14],
                        [14, -20],
                        [20, 10],
                        [-10, 18],
                        [-24, 4],
                      ].map(([dx, dy], k) => (
                        <circle key={k} cx={360 + dx} cy={100 + dy} r={4} fill={C.curve} />
                      ))}
                    </g>
                    <g opacity={beat >= 2 ? 1 : 0.12}>
                      <circle cx={120} cy={250} r={4} fill={C.derivative} />
                      <ellipse cx={120} cy={250} rx={44} ry={16} fill="none" stroke={C.muted} strokeDasharray="3 3" />
                      <ellipse cx={120} cy={250} rx={16} ry={44} fill="none" stroke={C.muted} strokeDasharray="3 3" />
                      <circle cx={164} cy={250} r={4} fill={C.curve} />
                      <circle cx={120} cy={206} r={4} fill={C.curve} />
                    </g>
                    <g opacity={beat >= 3 ? 1 : 0.12}>
                      <circle cx={360} cy={250} r={5} fill={C.derivative} />
                      {[20, 34, 48].map((r) => (
                        <circle key={r} cx={360} cy={250} r={r} fill="none" stroke={C.muted} />
                      ))}
                      <circle cx={394} cy={250} r={4} fill={C.curve} />
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · energía que entra y sale">Saltos entre niveles</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si el electrón absorbe energía, sube a un nivel superior.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al bajar, emite un <strong>fotón</strong> de luz que lleva justo la diferencia de energía:</p>
                    <Formula tex="E_{\text{fotón}} = E_{3} - E_{2} = -1{,}51 - (-3{,}4) = 1{,}89\ \text{eV}" />
                    <Note tone="red">1,89 eV es luz roja.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Electrón que sube y baja entre niveles">
                    <Ladder />
                    {beat === 0 ? (
                      <>
                        <Arrow x1={300} y1={LY(2) - 6} x2={300} y2={LY(3) + 8} color={C.curve} label="absorbe" />
                        <circle cx={300} cy={LY(2)} r={7} fill={C.curve} />
                      </>
                    ) : (
                      <>
                        <Arrow x1={300} y1={LY(3) + 6} x2={300} y2={LY(2) - 8} color={C.derivative} />
                        <circle cx={300} cy={LY(3)} r={7} fill={C.curve} />
                        <Photon x={320} y={(LY(2) + LY(3)) / 2} color={C.derivative} />
                        <text x={400} y={(LY(2) + LY(3)) / 2 + 4} fontSize={13} fill={C.derivative}>
                          1,89 eV
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const e = state.n < START ? photon(START, state.n) : 0;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Emite el fotón</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El electrón de un átomo de hidrógeno está en el nivel 4. ¿A qué nivel tiene que bajar para emitir un fotón de 2,55 eV?</p>
                <p className="nb-caption">Arrastra el electrón a otro nivel. La escalera no está dibujada a escala.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: nivel de llegada para emitir un fotón de 2,55 electronvoltios">
                  <Ladder />
                  <circle cx={300} cy={LY(START)} r={7} fill="none" stroke={C.muted} strokeDasharray="3 3" />
                  {state.n < START && (
                    <>
                      <Arrow x1={280} y1={LY(START) + 4} x2={280} y2={LY(state.n) - 10} color={C.muted} />
                      <Photon x={330} y={LY(state.n) - 20} color={solved ? C.tangent : C.derivative} />
                      <text x={408} y={LY(state.n) - 16} fontSize={13} fill={solved ? C.tangent : C.derivative}>
                        {`${num(e)} eV`}
                      </text>
                    </>
                  )}
                  <DraggablePoint
                    x={300}
                    y={LY(state.n)}
                    label={`Electrón en el nivel ${state.n}`}
                    color={C.curve}
                    step={70}
                    onMove={(_, my) => {
                      const n = Math.max(1, Math.min(4, Math.round((270 - my) / 70) + 1));
                      setState((s) => (s.n === n ? s : { n, checked: false }));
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

"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { arrowHeadPath, C, curvedArrow } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { Prisma } from "./instrumentos";

/** Física y Química 3.º ESO · 02 El átomo y el sistema periódico · 1. De Dalton a Bohr: los modelos atómicos. */

/** Energías de los cuatro primeros niveles del hidrógeno, en eV. */
export const LEVELS = [-13.6, -3.4, -1.51, -0.85];
export const START = 4;
export const TARGET_PHOTON = 2.55;

const r2 = (n: number) => Math.round(n * 100) / 100;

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

function Ladder({ x0 = 176, x1 = 354 }: { x0?: number; x1?: number }) {
  return (
    <g pointerEvents="none">
      <line x1={34} y1={276} x2={34} y2={48} stroke={C.muted} strokeWidth={1.5} />
      <path d={arrowHeadPath(34, 62, 34, 40, 6.5)} fill={C.muted} />
      <text x={34} y={32} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.muted}>
        E
      </text>
      {LEVELS.map((e, i) => (
        <g key={i}>
          <line x1={x0} x2={x1} y1={LY(i + 1)} y2={LY(i + 1)} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
          <text x={x0 - 10} y={LY(i + 1) + 4} textAnchor="end" fontSize={12} fill={C.muted}>
            {`n = ${i + 1} · ${num(e)} eV`}
          </text>
        </g>
      ))}
      <text x={x0 - 10} y={LY(1) + 18} textAnchor="end" fontSize={10} fill={C.muted}>
        estado fundamental
      </text>
    </g>
  );
}

/** Fotón: línea ondulada de (x, y) hacia la derecha. */
function Photon({ x, y, color }: { x: number; y: number; color: string }) {
  const d = Array.from({ length: 29 }, (_, i) => `${i ? "L" : "M"}${r2(x + i * 2)},${r2(y - 5.5 * Math.sin(i / 2.2))}`).join(" ");
  return (
    <g pointerEvents="none">
      <path d={d} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" />
      <path d={arrowHeadPath(x + 48, y, x + 66, y, 7.5)} fill={color} />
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

  const jumpCurve = curvedArrow(382, 232, 392, 240, 375, 246, { size: 5.5 });

  return (
    <Notebook lessonId="fq3-05" title="De Dalton a Bohr: los modelos atómicos" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; un modelo mejora al anterior">Cuatro modelos, cuatro ideas</PageHeading>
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
                    {/* Tarjetas base */}
                    {[
                      { x: 18, y: 14, title: "Dalton · 1803", foot: "esfera maciza", col: C.muted },
                      { x: 254, y: 14, title: "Thomson · 1904", foot: "electrones en masa (+)", col: C.derivative },
                      { x: 18, y: 170, title: "Rutherford · 1911", foot: "núcleo (+) · casi vacío", col: C.curve },
                      { x: 254, y: 170, title: "Bohr · 1913", foot: "niveles de energía", col: C.tangent },
                    ].map((c, i) => (
                      <g key={c.title} opacity={beat >= i ? 1 : 0.14} pointerEvents="none">
                        <rect x={c.x} y={c.y} width={208} height={134} rx={10} fill="#fffef7" stroke={c.col} strokeOpacity={0.45} strokeWidth={1.3} />
                        <text x={c.x + 104} y={c.y + 18} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={c.col}>
                          {c.title}
                        </text>
                        <text x={c.x + 104} y={c.y + 126} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {c.foot}
                        </text>
                      </g>
                    ))}

                    {/* Flechas de evolución */}
                    <g opacity={beat >= 1 ? 1 : 0.14} pointerEvents="none">
                      <line x1={230} y1={80} x2={248} y2={80} stroke={C.muted} strokeWidth={1.6} />
                      <path d={arrowHeadPath(230, 80, 252, 80, 6)} fill={C.muted} />
                    </g>
                    <g opacity={beat >= 2 ? 1 : 0.14} pointerEvents="none">
                      <path d="M250,152 Q240,160 230,168" fill="none" stroke={C.muted} strokeWidth={1.5} strokeDasharray="3 3" />
                      <path d={arrowHeadPath(242, 158, 228, 170, 5.5)} fill={C.muted} />
                    </g>
                    <g opacity={beat >= 3 ? 1 : 0.14} pointerEvents="none">
                      <line x1={230} y1={238} x2={248} y2={238} stroke={C.muted} strokeWidth={1.6} />
                      <path d={arrowHeadPath(230, 238, 252, 238, 6)} fill={C.muted} />
                    </g>

                    {/* 1. Dalton */}
                    <g opacity={beat >= 0 ? 1 : 0.14} pointerEvents="none">
                      <circle cx={122} cy={82} r={34} fill={`${C.muted}44`} stroke={C.ink} strokeWidth={1.7} />
                      <path d="M100,66 A26,26 0 0 1 132,56" fill="none" stroke="#fffef7" strokeOpacity={0.7} strokeWidth={2.2} strokeLinecap="round" />
                    </g>

                    {/* 2. Thomson */}
                    <g opacity={beat >= 1 ? 1 : 0.14} pointerEvents="none">
                      <circle cx={358} cy={82} r={34} fill={`${C.derivative}20`} stroke={C.derivative} strokeWidth={1.7} />
                      <text x={358} y={70} textAnchor="middle" fontSize={12} fill={C.derivative} opacity={0.65}>
                        +
                      </text>
                      <text x={342} y={96} textAnchor="middle" fontSize={12} fill={C.derivative} opacity={0.65}>
                        +
                      </text>
                      <text x={374} y={96} textAnchor="middle" fontSize={12} fill={C.derivative} opacity={0.65}>
                        +
                      </text>
                      {[
                        [-16, -12],
                        [14, -14],
                        [18, 10],
                        [-10, 16],
                        [0, 2],
                      ].map(([dx, dy], k) => (
                        <circle key={k} cx={358 + dx} cy={82 + dy} r={4.2} fill={C.curve} stroke="#fffef7" strokeWidth={1} />
                      ))}
                    </g>

                    {/* 3. Rutherford */}
                    <g opacity={beat >= 2 ? 1 : 0.14} pointerEvents="none">
                      <circle cx={122} cy={238} r={10} fill={`${C.derivative}24`} />
                      <ellipse cx={122} cy={238} rx={38} ry={13} transform="rotate(28 122 238)" fill="none" stroke={C.muted} strokeDasharray="3 3" />
                      <ellipse cx={122} cy={238} rx={38} ry={13} transform="rotate(-28 122 238)" fill="none" stroke={C.muted} strokeDasharray="3 3" />
                      <ellipse cx={122} cy={238} rx={13} ry={38} fill="none" stroke={C.muted} strokeDasharray="3 3" />
                      <circle cx={122} cy={238} r={4.8} fill={C.derivative} stroke="#fffef7" strokeWidth={1} />
                      <circle cx={155} cy={222} r={3.8} fill={C.curve} />
                      <circle cx={89} cy={222} r={3.8} fill={C.curve} />
                      <circle cx={122} cy={276} r={3.8} fill={C.curve} />
                    </g>

                    {/* 4. Bohr */}
                    <g opacity={beat >= 3 ? 1 : 0.14} pointerEvents="none">
                      <circle cx={358} cy={238} r={4.8} fill={C.derivative} />
                      {[16, 27, 38].map((r) => (
                        <circle key={r} cx={358} cy={238} r={r} fill="none" stroke={C.muted} strokeWidth={1.1} />
                      ))}
                      <circle cx={374} cy={238} r={3.6} fill={C.curve} />
                      <circle cx={331} cy={238} r={3.6} fill={C.curve} />
                      <circle cx={396} cy={238} r={3.6} fill={C.tangent} />
                      <path d={jumpCurve.arc} fill="none" stroke={C.tangent} strokeWidth={1.4} />
                      <path d={jumpCurve.head} fill={C.tangent} />
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; energía que entra y sale">Saltos entre niveles</PageHeading>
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
                    <Prisma x={426} y={54} w={58} h={44} />
                    {beat === 0 ? (
                      <>
                        <Photon x={182} y={180} color={C.curve} />
                        <circle cx={274} cy={LY(3)} r={7} fill="none" stroke={C.muted} strokeDasharray="3 3" pointerEvents="none" />
                        <Arrow x1={274} y1={LY(2) - 6} x2={274} y2={LY(3) + 8} color={C.curve} label="absorbe" />
                        <circle cx={274} cy={LY(2)} r={7} fill={C.curve} stroke="#fffef7" strokeWidth={1.5} pointerEvents="none" />
                      </>
                    ) : (
                      <>
                        <circle cx={274} cy={LY(3)} r={7} fill="none" stroke={C.muted} strokeDasharray="3 3" pointerEvents="none" />
                        <Arrow x1={274} y1={LY(3) + 6} x2={274} y2={LY(2) - 8} color={C.derivative} />
                        <circle cx={274} cy={LY(2)} r={7} fill={C.curve} stroke="#fffef7" strokeWidth={1.5} pointerEvents="none" />
                        <Photon x={294} y={(LY(2) + LY(3)) / 2} color={C.derivative} />
                        <rect x={366} y={(LY(2) + LY(3)) / 2 - 15} width={104} height={30} rx={15} fill={`${C.derivative}18`} stroke={C.derivative} strokeOpacity={0.5} pointerEvents="none" />
                        <text x={418} y={(LY(2) + LY(3)) / 2 + 4} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.derivative} pointerEvents="none">
                          1,89 eV · rojo
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const e = state.n < START ? photon(START, state.n) : 0;
        const photonColor = state.n === 2 ? "#087e96" : state.n === 3 ? "#a34822" : C.point;
        const band = ["", "Ultravioleta", "Visible", "Infrarrojo", "Sin emisión"][state.n];
        const midY = state.n === 2 ? LY(3) - 23 : (LY(START) + LY(state.n)) / 2;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Emite el fotón</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El electrón de un átomo de hidrógeno está en el nivel 4. ¿A qué nivel tiene que bajar para emitir un fotón de 2,55 eV?</p>
                <p className="nb-caption">Baja el electrón desde el nivel 4 y observa qué radiación detecta el sensor. Los niveles se muestran sin escala.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: nivel de llegada para emitir un fotón de 2,55 electronvoltios">
                  <Ladder />
                  <Prisma x={426} y={50} w={54} h={40} opacity={0.85} />
                  <g transform="translate(362 210)" pointerEvents="none">
                    <rect width={112} height={86} rx={10} fill="#edf5fa" stroke="#92adc3" />
                    <text x={56} y={17} textAnchor="middle" fontSize={11} fill={C.ink}>Detector</text>
                    <rect x={8} y={24} width={96} height={30} rx={5} fill="#172c46" />
                    {[1,2,3].map(n => (
                      <g key={n}>
                        <path d={`M${n*30-4} 29 v10`} stroke={state.n === n ? ["", "#c79cff", "#53eafb", "#ff9478"][n] : "#607b96"} strokeWidth={4} />
                        <text x={n*30-4} y={50} fontSize={9} textAnchor="middle" fill="white">{["","UV","VIS","IR"][n]}</text>
                      </g>
                    ))}
                    <text x={56} y={74} textAnchor="middle" fontWeight={700} fontSize={12} fill={state.n === START ? C.muted : photonColor}>{band}</text>
                  </g>
                  <circle cx={280} cy={LY(START)} r={7} fill="none" stroke={C.muted} strokeDasharray="3 3" pointerEvents="none" />
                  <text x={296} y={LY(START) - 12} fontSize={11} fill={C.muted} pointerEvents="none">
                    salida
                  </text>
                  {state.n < START && (
                    <g pointerEvents="none">
                      <Arrow x1={256} y1={LY(START) + 4} x2={256} y2={LY(state.n) - 10} color={C.muted} />
                      <Photon x={298} y={midY} color={photonColor} />
                      <rect
                        x={366}
                        y={midY - 15}
                        width={106}
                        height={30}
                        rx={15}
                        fill={`${photonColor}18`}
                        stroke={photonColor}
                        strokeOpacity={0.55}
                      />
                      <text x={419} y={midY + 4} textAnchor="middle" fontSize={12} fontWeight={600} fill={photonColor}>
                        {`${num(e)} eV`}
                      </text>
                    </g>
                  )}
                  <DraggablePoint
                    x={280}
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

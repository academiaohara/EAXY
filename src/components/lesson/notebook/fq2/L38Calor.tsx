"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { hsub } from "../svg-sub";
import { Arrow } from "./fuerzas";
import { Beaker, PieceTray, restorePieces } from "./energia";

/** Física y Química 2.º ESO · 08 La energía · 4. Calor y temperatura. */

/** Agua caliente fija: 200 g a 80 °C. Se añade agua fría a 20 °C. */
export const HOT = { m: 200, t: 80 };
export const COLD_T = 20;
export const TARGET_T = 44;

type State = { pieces: boolean[]; cold: number; checked: boolean };
const INITIAL: State = { pieces: restorePieces(null, 10, 2), cold: 100, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.cold === "number" && Number.isInteger(s.cold / 50) && s.cold >= 0 && s.cold <= 500;
  const cold = ok ? (s.cold as number) : INITIAL.cold;
  return { cold, pieces: restorePieces(s.pieces, 10, cold / 50), checked: ok && s.checked === true };
};

/** Temperatura final al mezclar dos masas de agua: media ponderada por las masas. */
export const mixTemperature = (m1: number, t1: number, m2: number, t2: number) => (m1 * t1 + m2 * t2) / (m1 + m2);

export function checkMix(cold: number) {
  const tf = mixTemperature(HOT.m, HOT.t, cold, COLD_T);
  if (tf === TARGET_T) return { ok: true, message: "Conseguido: (200 · 80 + 300 · 20) / 500 = 22 000 / 500 = 44 °C." };
  return { ok: false, message: `Con ${cold} g de agua fría la mezcla queda a T ${plainRelation(tf, 1)} °C; tiene que quedar a 44 °C. ${tf > TARGET_T ? "Añade más agua fría." : "Sobra agua fría."}` };
}

/** Mini termómetro decorativo junto a una etiqueta. */
function MiniThermo({ x, y, high, color }: { x: number; y: number; high: boolean; color: string }) {
  return (
    <g>
      <rect x={x - 3} y={y - 14} width={6} height={18} rx={3} fill="#fffef7" stroke={C.ink} strokeWidth={1.1} />
      <rect x={x - 1.5} y={high ? y - 11 : y - 4} width={3} height={high ? 14 : 7} fill={color} />
      <circle cx={x} cy={y + 6} r={4.5} fill={color} stroke={C.ink} strokeWidth={1.1} />
    </g>
  );
}

/** Termómetro vertical graduado con la base en (x, y), de 0 a 100 °C. */
function Thermometer({ x, y, t, color }: { x: number; y: number; t: number; color: string }) {
  const h = 148;
  const clamped = Math.max(0, Math.min(100, t));
  const level = (clamped / 100) * h;
  return (
    <g>
      <rect x={x - 9} y={y - h - 8} width={18} height={h + 10} rx={9} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
      {[0, 20, 40, 60, 80, 100].map((v) => {
        const ty = y - (v / 100) * h;
        return (
          <g key={v}>
            <line x1={x + 9} x2={x + (v % 40 === 0 || v === 100 ? 17 : 13)} y1={ty} y2={ty} stroke={C.muted} strokeWidth={1.2} />
            {(v === 0 || v === 40 || v === 80 || v === 100) && (
              <text x={x + 20} y={ty + 4} fontSize={10.5} fill={C.muted}>
                {`${v} °C`}
              </text>
            )}
          </g>
        );
      })}
      <rect x={x - 4} y={y - level} width={8} height={level + 4} rx={3} fill={color} />
      <circle cx={x} cy={y + 10} r={12} fill={color} stroke={C.ink} strokeWidth={1.6} />
      <circle cx={x - 3} cy={y + 7} r={3} fill="#fffef7" fillOpacity={0.65} />
      <path d={`M${x - 18},${y - level - 4} l7,4 l-7,4 z`} fill={color} />
    </g>
  );
}

/** Partículas de un cuerpo: más agitadas (estelas dobles) cuanto más caliente. */
function Particles({ x, y, hot }: { x: number; y: number; hot: boolean }) {
  const pts = [
    [-34, -22],
    [4, -28],
    [32, -8],
    [-16, 4],
    [16, 24],
    [-34, 26],
  ];
  const fill = hot ? "#f8b9ae" : "#c5dcf8";
  const stroke = hot ? C.derivative : C.curve;
  return (
    <g>
      {pts.map(([dx, dy], i) => (
        <g key={i}>
          {hot && (
            <>
              <line x1={x + dx + 8} y1={y + dy - 2} x2={x + dx + 22} y2={y + dy - 10} stroke={stroke} strokeWidth={1.5} strokeLinecap="round" />
              <line x1={x + dx + 10} y1={y + dy + 4} x2={x + dx + 20} y2={y + dy - 1} stroke={stroke} strokeWidth={1.2} strokeLinecap="round" />
            </>
          )}
          <circle cx={x + dx} cy={y + dy} r={7} fill={fill} stroke={stroke} strokeWidth={1.6} />
          <circle cx={x + dx - 2} cy={y + dy - 2} r={2} fill="#fffef7" fillOpacity={0.75} />
        </g>
      ))}
    </g>
  );
}

export default function L38Calor() {
  const [state, setState] = useNotebookState("fq2-38", INITIAL, validate);
  const result = state.checked ? checkMix(state.cold) : null;
  const tf = mixTemperature(HOT.m, HOT.t, state.cold, COLD_T);

  const pages: NotebookPage[] = [
    {
      title: "Temperatura y calor",
      beats: 2,
      tutor: {
        say: ["La temperatura mide la agitación de las partículas; el calor es energía que pasa de un cuerpo a otro."],
        doubts: [{ id: "frio", label: "¿El frío también se transmite?", message: "No. Al tocar un metal frío, es el calor el que sale de tu mano hacia el metal." }],
      },
    },
    {
      title: "Cómo se transmite el calor",
      beats: 3,
      tutor: {
        say: ["El calor viaja por conducción, por convección o por radiación."],
        doubts: [{ id: "aislante", label: "¿Qué hace un aislante?", message: "Dificulta el paso del calor: corcho, lana o poliestireno conducen muy mal." }],
      },
    },
    {
      title: "Mezcla el agua",
      done: result?.ok === true,
      tutor: {
        say: ["Tienes 200 g de agua a 80 °C. Añade agua a 20 °C hasta que la mezcla quede a 44 °C."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Tf = (m₁·T₁ + m₂·T₂) / (m₁ + m₂). Prueba a acercarte poco a poco: cuanta más agua fría, más baja la temperatura." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-38" title="Calor y temperatura" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; no son lo mismo">Temperatura y calor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La <strong>temperatura</strong> mide lo agitadas que están las partículas. Se mide en °C o en kelvin (K = °C + 273).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El <strong>calor</strong> es la energía que pasa del cuerpo caliente al frío, hasta que los dos llegan a la misma temperatura: el <strong>equilibrio térmico</strong>.</p>
                    <Note tone="blue">Un cuerpo no «tiene calor»: tiene energía interna. El calor es la que se transfiere.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Partículas de un cuerpo caliente y de uno frío">
                    {/* Cuerpo caliente */}
                    <MiniThermo x={60} y={56} high color={C.derivative} />
                    <text x={112} y={62} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.derivative}>
                      Caliente
                    </text>
                    <rect x={36} y={76} width={140} height={134} rx={12} fill="#fdf2f0" stroke={C.derivative} strokeWidth={1.6} />
                    <Particles x={106} y={142} hot />
                    <text x={106} y={232} textAnchor="middle" fontSize={12} fill={C.muted}>
                      partículas muy agitadas
                    </text>

                    {/* Cuerpo frío */}
                    <MiniThermo x={338} y={56} high={false} color={C.curve} />
                    <text x={380} y={62} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>
                      Frío
                    </text>
                    <rect x={304} y={76} width={140} height={134} rx={12} fill="#eef5fc" stroke={C.curve} strokeWidth={1.6} />
                    <Particles x={374} y={142} hot={false} />
                    <text x={374} y={232} textAnchor="middle" fontSize={12} fill={C.muted}>
                      partículas más lentas
                    </text>

                    {beat >= 1 && (
                      <g>
                        <Arrow x1={186} y1={142} x2={294} y2={142} color={C.derivative} label="calor (energía)" labelSide="above" width={3.4} />
                        <rect x={92} y={266} width={296} height={30} rx={15} fill="#e7f5ec" stroke={`${C.tangent}77`} />
                        <text x={240} y={285} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                          Fluye hasta el equilibrio térmico (T iguales)
                        </text>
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
              <PageHeading eyebrow="Explicar; tres caminos">Cómo se transmite el calor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Conducción</strong>: por contacto, a través de un sólido. Una cuchara de metal se calienta en la sopa.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Convección</strong>: el fluido caliente sube y el frío baja, formando corrientes.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Radiación</strong>: por ondas, incluso en el vacío. Así llega el calor del Sol.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Conducción, convección y radiación">
                    {/* 1. Conducción */}
                    <rect x={16} y={28} width={140} height={256} rx={12} fill="#fffef7" stroke={`${C.secant}66`} strokeWidth={1.5} />
                    <text x={86} y={54} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.ink}>
                      Conducción
                    </text>
                    {/* Vapor sutil */}
                    <path d="M56,144 q-4,-7 0,-14 M72,140 q-4,-7 0,-14" fill="none" stroke={C.muted} strokeOpacity={0.55} strokeWidth={1.3} strokeLinecap="round" />
                    <path d="M36,166 q0,34 50,34 q50,0 50,-34 z" fill="#f7dfbd" stroke={C.ink} strokeWidth={1.6} />
                    <ellipse cx={86} cy={166} rx={50} ry={7} fill="#fde2b8" stroke={C.secant} strokeWidth={1.3} />
                    {/* Cuchara y flecha paralela al mango */}
                    <line x1={74} y1={174} x2={132} y2={92} stroke="#8a96a3" strokeWidth={6} strokeLinecap="round" />
                    <line x1={74} y1={174} x2={96} y2={143} stroke={C.derivative} strokeWidth={5} strokeLinecap="round" />
                    <Arrow x1={104} y1={154} x2={136} y2={108} color={C.derivative} width={2.2} />
                    <text x={86} y={232} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                      por contacto
                    </text>
                    <text x={86} y={248} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                      en sólidos
                    </text>

                    {/* 2. Convección */}
                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <rect x={170} y={28} width={140} height={256} rx={12} fill="#fffef7" stroke={`${C.curve}66`} strokeWidth={1.5} />
                      <text x={240} y={54} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.ink}>
                        Convección
                      </text>
                      <rect x={194} y={92} width={92} height={98} rx={5} fill="#eef5fc" stroke={C.ink} strokeWidth={1.6} />
                      <Arrow x1={216} y1={178} x2={216} y2={108} color={C.derivative} width={2.4} />
                      <Arrow x1={264} y1={108} x2={264} y2={178} color={C.curve} width={2.4} />
                      <path d="M216,104 q24,-10 48,0" fill="none" stroke={C.muted} strokeDasharray="3 2" strokeWidth={1.2} />
                      <text x={214} y={206} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={C.derivative}>
                        sube
                      </text>
                      <text x={266} y={206} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={C.curve}>
                        baja
                      </text>
                      <path d="M234,226 q6,-14 12,0 q-6,6 -12,0 z" fill="#fde2b8" stroke={C.derivative} strokeWidth={1.3} />
                      <text x={240} y={248} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                        fluidos en
                      </text>
                      <text x={240} y={264} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                        movimiento
                      </text>
                    </g>

                    {/* 3. Radiación */}
                    <g opacity={beat >= 2 ? 1 : 0.2}>
                      <rect x={324} y={28} width={140} height={256} rx={12} fill="#fffef7" stroke={`${C.derivative}66`} strokeWidth={1.5} />
                      <text x={394} y={54} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.ink}>
                        Radiación
                      </text>
                      <circle cx={394} cy={92} r={18} fill="#fce2a6" stroke={C.secant} strokeWidth={1.6} />
                      {/* Estrellitas indicando vacío */}
                      <circle cx={346} cy={86} r={1.4} fill={C.muted} />
                      <circle cx={444} cy={104} r={1.4} fill={C.muted} />
                      <circle cx={342} cy={156} r={1.4} fill={C.muted} />
                      {[0, 1, 2].map((i) => {
                        const wx = 368 + i * 26;
                        return (
                          <g key={i}>
                            <path d={`M${wx},118 q6,10 0,20 q-6,10 0,20 q6,10 0,20`} stroke={C.derivative} fill="none" strokeWidth={1.8} />
                            <path d={`M${wx - 3},176 l3,6 l3,-6 z`} fill={C.derivative} />
                          </g>
                        );
                      })}
                      <path d="M356,214 a46,24 0 0,1 76,0" fill="#dbeafe" stroke={C.curve} strokeWidth={1.5} />
                      <text x={394} y={242} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                        por ondas,
                      </text>
                      <text x={394} y={258} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                        incluso en el vacío
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Mezcla el agua</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Tienes 200 g de agua a 80 °C. ¿Cuánta agua a 20 °C tienes que añadir para que la mezcla quede a 44 °C?</p>
                <Formula tex="T_f = \dfrac{m_1 T_1 + m_2 T_2}{m_1 + m_2}" />
                <p className="nb-caption">Cada gota azul añade 50 g de agua fría. Pulsa una gota para añadirla o retirarla de la mezcla y observa el termómetro.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: masa de agua fría para que la mezcla quede a 44 grados">
                  <rect x={20} y={31} width={225} height={38} rx={10} fill="#e8f4fc" />
                  <text x={132} y={55} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>{state.cold / 50} × 50 g = {state.cold} g</text>
                  <path d="M325 149 H356" stroke={C.tangent} strokeWidth={2} strokeDasharray="4 2" />
                  <text x={337} y={141} fontSize={12} textAnchor="middle" fill={C.tangent}>44 °C</text>
                  {/* Vapor sutil sobre el vaso caliente */}
                  <path d="M62,110 q-4,-8 0,-16 M86,108 q-4,-8 0,-16" fill="none" stroke={C.derivative} strokeOpacity={0.5} strokeWidth={1.4} strokeLinecap="round" />
                  <Beaker x={74} y={222} fill={HOT.m / 500} color={C.derivative} label="200 g · 80 °C" />
                  <text x={144} y={176} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.muted}>
                    +
                  </text>
                  <Beaker x={214} y={222} fill={state.cold / 500} color={C.curve} label={`${state.cold} g · 20 °C`} />
                  <Arrow x1={266} y1={170} x2={304} y2={170} color={C.muted} width={2.4} />

                  <rect x={286} y={16} width={174} height={28} rx={14} fill={solved ? "#e7f5ec" : "#fffef7"} stroke={solved ? C.tangent : C.derivative} strokeWidth={1.5} />
                  <text x={373} y={35} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {hsub(`mezcla: T_f ${plainRelation(tf, 1)} °C`)}
                  </text>
                  <Thermometer x={368} y={214} t={tf} color={solved ? C.tangent : C.derivative} />

                  <PieceTray water pieces={state.pieces} onChange={pieces =>
                    setState({ pieces, cold: pieces.filter(Boolean).length * 50, checked: false })
                  } />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

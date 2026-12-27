"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { hsub } from "../svg-sub";
import { CamionMomentoSketch, CocheImpulsoSketch } from "./tema10-sketches";

/** Física y Química 1.º Bachillerato · 10 Estática y dinámica · 5. Momento lineal e impulso. */

/** Reto: un vagón de 2000 kg a 3 m/s se engancha a otro parado. ¿Qué masa debe tener el parado para que sigan juntos a 1 m/s?
 *  2000 · 3 = (2000 + m) · 1 → m = 4000 kg. */
export const M1 = 2000;
export const V1 = 3;
export const TARGET_V = 1;
export const M_MAX = 6000;

type State = { m: number; checked: boolean };
const INITIAL: State = { m: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.m === "number" && Number.isInteger(s.m) && s.m % 500 === 0 && s.m >= 0 && s.m <= M_MAX;
  return { m: ok ? (s.m as number) : 0, checked: s.checked === true };
};

export const finalSpeed = (m: number) => (M1 * V1) / (M1 + m);
/** Energía cinética perdida en el enganche, en J. */
export const lostEnergy = (m: number) => 0.5 * M1 * V1 * V1 - 0.5 * (M1 + m) * finalSpeed(m) ** 2;

export function checkCoupling(m: number) {
  const v = finalSpeed(m);
  if (v === TARGET_V) return { ok: true, message: "Conseguido: 6000 kg·m/s antes = 6000 kg · 1 m/s después. El momento se conserva, pero la energía cinética baja de 9000 J a 3000 J: se pierden 6000 J en el golpe." };
  if (m === 0) return { ok: false, message: "Sin segundo vagón no hay choque: el primero sigue a 3 m/s." };
  return { ok: false, message: `Con ${m} kg, 6000 = ${M1 + m} · v → v ${plainRelation(v)} m/s. ${v > TARGET_V ? "Hace falta más masa." : "Sobra masa."}` };
}

/** Vagón visto de lado: esquina inferior izquierda en (x, y). */
function Wagon({ x, y, w, label, color }: { x: number; y: number; w: number; label: string; color: string }) {
  return (
    <g>
      <rect x={x} y={y - 38} width={w} height={32} rx={5} fill={`${color}33`} stroke={color} strokeWidth={1.8} />
      <circle cx={x + 12} cy={y - 4} r={5} fill="#fffef7" stroke={C.ink} strokeWidth={1.5} />
      <circle cx={x + w - 12} cy={y - 4} r={5} fill="#fffef7" stroke={C.ink} strokeWidth={1.5} />
      <text x={x + w / 2} y={y - 17} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.ink}>
        {label}
      </text>
    </g>
  );
}

export default function L45Momento() {
  const [state, setState] = useNotebookState("fq1b-45", INITIAL, validate);
  const result = state.checked ? checkCoupling(state.m) : null;
  const solved = result?.ok === true;
  const v = finalSpeed(state.m);
  const w2 = 44 + state.m / 90;

  const pages: NotebookPage[] = [
    {
      title: "Momento lineal e impulso",
      beats: 3,
      tutor: {
        say: ["El momento lineal p = m·v mide cuánto movimiento lleva un cuerpo. Una fuerza lo cambia según el tiempo que actúa."],
        doubts: [{ id: "airbag", label: "¿Por qué protege un airbag?", message: "El cambio de momento al pararte es el mismo con o sin airbag. Con airbag dura más tiempo, así que la fuerza media es menor." }],
      },
    },
    {
      title: "Conservación del momento",
      beats: 3,
      tutor: {
        say: ["Si no hay fuerza externa neta, el momento total no cambia, por violento que sea el choque."],
        doubts: [{ id: "energia", label: "¿Y la energía cinética?", message: "Solo se conserva en los choques elásticos. Si los cuerpos se deforman o quedan unidos, parte se convierte en calor y deformación." }],
      },
    },
    {
      title: "Engancha los vagones",
      done: solved,
      tutor: {
        say: ["Elige la masa del vagón parado para que, tras engancharse, los dos sigan a 1 m/s."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El momento antes es 2000 · 3 = 6000 kg·m/s. Después, la masa total por 1 m/s tiene que dar lo mismo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-45" title="Momento lineal e impulso" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; p = m·v e I = F·Δt">Momento lineal e impulso</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El momento lineal es p = m·v, en kg·m/s. Un camión lento puede llevar más que un coche rápido.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El impulso de una fuerza es el área bajo su gráfica F–t, y es igual al cambio de momento.</p>
                    <Formula tex="I = F\,\Delta t = \Delta p" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El mismo Δp repartido en más tiempo exige menos fuerza: airbags, cascos, colchonetas.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Gráfica fuerza-tiempo de un golpe corto y uno largo con la misma área">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Impulso mecánico: I = F·Δt = Δp
                    </text>
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    {beat === 0 && (
                      <g>
                        <CamionMomentoSketch x={154} y={150} w={74} />
                        <CocheImpulsoSketch x={326} y={152} w={68} />
                        <text x={154} y={208} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
                          m grande · v baja
                        </text>
                        <text x={326} y={208} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.curve}>
                          m menor · v alta
                        </text>
                        <rect x={128} y={236} width={224} height={32} rx={9} fill={`${C.derivative}1a`} stroke={`${C.derivative}66`} />
                        <text x={240} y={257} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.derivative}>
                          p = m · v (kg·m/s)
                        </text>
                      </g>
                    )}
                    {beat >= 1 && (
                      <g>
                        <line x1={74} x2={420} y1={248} y2={248} stroke={C.ink} strokeWidth={1.6} />
                        <line x1={74} x2={74} y1={248} y2={76} stroke={C.ink} strokeWidth={1.6} />
                        <text x={420} y={268} textAnchor="end" fontSize={11.5} fill={C.muted}>
                          t
                        </text>
                        <text x={60} y={84} fontSize={11.5} fill={C.muted}>
                          F
                        </text>
                        <rect x={110} y={88} width={40} height={160} rx={4} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={2} />
                        <text x={130} y={80} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.curve}>
                          sin airbag
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <rect x={208} y={208} width={160} height={40} rx={4} fill={`${C.tangent}44`} stroke={C.tangent} strokeWidth={2} />
                        <text x={288} y={198} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.tangent}>
                          con airbag; misma área
                        </text>
                        <rect x={144} y={260} width={192} height={22} rx={7} fill={`${C.tangent}1c`} stroke={`${C.tangent}66`} />
                        <text x={240} y={275} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.tangent}>
                          Área = Δp → más Δt, menos F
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
              <PageHeading eyebrow="Explicar; Σp antes = Σp después">Conservación del momento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Antes del choque se suman los momentos de cada cuerpo, con su signo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el choque, las fuerzas internas son iguales y opuestas: lo que gana uno lo pierde el otro.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si quedan unidos, salen juntos con la velocidad que conserva el total.</p>
                    <Formula tex="v' = \dfrac{m_1 v_1 + m_2 v_2}{m_1 + m_2}" />
                    <Note tone="blue">También explica el retroceso de un cañón y el empuje de un cohete.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos carros antes y después de quedar unidos">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={228} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={142} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Choque inelástico (quedan unidos)
                    </text>
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <line x1={44} x2={436} y1={132} y2={132} stroke={C.ink} strokeWidth={1.8} />
                    <Wagon x={68} y={132} w={74} label="2 kg" color={C.curve} />
                    <Wagon x={262} y={132} w={74} label="2 kg" color={C.derivative} />
                    <Arrow x1={148} y1={84} x2={208} y2={84} color={C.curve} label="4 m/s" width={2.2} />
                    {beat >= 1 && (
                      <g>
                        <Arrow x1={144} y1={154} x2={100} y2={154} color={C.derivative} label="−F" width={2.2} />
                        <Arrow x1={262} y1={154} x2={306} y2={154} color={C.curve} label="F" width={2.2} />
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <line x1={44} x2={436} y1={246} y2={246} stroke={C.ink} strokeWidth={1.8} />
                        <Wagon x={156} y={246} w={74} label="2 kg" color={C.curve} />
                        <Wagon x={232} y={246} w={74} label="2 kg" color={C.derivative} />
                        <Arrow x1={314} y1={200} x2={346} y2={200} color={C.tangent} label="2 m/s" width={2.2} />
                        <rect x={106} y={258} width={268} height={24} rx={7} fill={`${C.tangent}1e`} stroke={`${C.tangent}66`} />
                        <text x={240} y={274} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.tangent}>
                          p = 2·4 = 4·2 = 8 kg·m/s (se conserva)
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Engancha los vagones</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un vagón de 2000 kg a 3 m/s choca con otro parado y quedan enganchados. Elige la masa del vagón parado para que los dos sigan juntos a 1 m/s.</p>
                <p className="nb-caption">Arrastra el punto de la escala de masa. Arriba, antes del choque; abajo, después.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: masa del vagón parado para que sigan juntos a 1 metro por segundo">
                  <rect x={14} y={6} width={452} height={252} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                  <rect x={24} y={13} width={174} height={22} rx={8} fill="#efe6d2" stroke="#c8b896" />
                  <text x={111} y={28} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                    p total = 6000 kg·m/s
                  </text>
                  <rect x={208} y={13} width={248} height={22} rx={8} fill={solved ? `${C.tangent}22` : "#fffef7"} stroke={solved ? C.tangent : "#d8ccb4"} />
                  <text x={332} y={28} textAnchor="middle" fontSize={11} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {hsub(`v ${plainRelation(v)} m/s · pérdida ${Math.round(lostEnergy(state.m))} J`)}
                  </text>

                  <rect x={24} y={42} width={432} height={96} rx={10} fill="#fffef7" stroke="#ddd0b8" />
                  <text x={36} y={60} fontSize={11} fontWeight={700} fill={C.muted}>
                    ANTES
                  </text>
                  <line x1={38} x2={442} y1={122} y2={122} stroke={C.ink} strokeWidth={1.6} />
                  <Wagon x={52} y={122} w={62} label="2000 kg" color={C.curve} />
                  <Arrow x1={52} y1={72} x2={136} y2={72} color={C.curve} label="3 m/s" width={2.2} />
                  {state.m > 0 && <Wagon x={260} y={122} w={w2} label={`${state.m} kg`} color={C.derivative} />}

                  <rect x={24} y={146} width={432} height={102} rx={10} fill="#fffef7" stroke={solved ? C.tangent : "#ddd0b8"} />
                  <text x={36} y={164} fontSize={11} fontWeight={700} fill={C.muted}>
                    DESPUÉS
                  </text>
                  <line x1={38} x2={442} y1={232} y2={232} stroke={C.ink} strokeWidth={1.6} />
                  <Wagon x={144} y={232} w={62} label="2000 kg" color={solved ? C.tangent : C.curve} />
                  {state.m > 0 && <Wagon x={208} y={232} w={w2} label={`${state.m} kg`} color={solved ? C.tangent : C.derivative} />}
                  <Arrow x1={144} y1={182} x2={144 + v * 28} y2={182} color={solved ? C.tangent : C.point} label={`v ${plainRelation(v)} m/s`} width={2.2} />

                  <Scale x0={180} y={290} width={180} min={0} max={M_MAX} step={500} value={state.m} label="vagón parado" unit="kg" color={C.point} onChange={(val) => setState((s) => (s.m === val ? s : { m: val, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

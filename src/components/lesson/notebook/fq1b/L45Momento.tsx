"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";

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
      <rect x={x} y={y - 40} width={w} height={34} rx={4} fill={`${color}33`} stroke={color} strokeWidth={1.6} />
      <circle cx={x + 12} cy={y - 4} r={5} fill="#fffef7" stroke={C.ink} />
      <circle cx={x + w - 12} cy={y - 4} r={5} fill="#fffef7" stroke={C.ink} />
      <text x={x + w / 2} y={y - 18} textAnchor="middle" fontSize={11} fill={C.ink}>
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
  const w2 = 30 + state.m / 100;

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
    <Notebook lessonId="fq1b-45" title="Momento lineal e impulso" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · p = m·v e I = F·Δt">Momento lineal e impulso</PageHeading>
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
                    <line x1={60} x2={440} y1={260} y2={260} stroke={C.muted} />
                    <line x1={60} x2={60} y1={260} y2={40} stroke={C.muted} />
                    <text x={440} y={280} textAnchor="end" fontSize={12} fill={C.muted}>
                      t
                    </text>
                    <text x={44} y={50} fontSize={12} fill={C.muted}>
                      F
                    </text>
                    {beat >= 1 && <rect x={100} y={60} width={40} height={200} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={2} />}
                    {beat >= 1 && (
                      <text x={120} y={52} textAnchor="middle" fontSize={12} fill={C.curve}>
                        sin airbag
                      </text>
                    )}
                    {beat >= 2 && <rect x={200} y={210} width={160} height={50} fill={`${C.tangent}44`} stroke={C.tangent} strokeWidth={2} />}
                    {beat >= 2 && (
                      <text x={280} y={202} textAnchor="middle" fontSize={12} fill={C.tangent}>
                        con airbag · misma área
                      </text>
                    )}
                    {beat === 0 && (
                      <text x={250} y={160} textAnchor="middle" fontSize={16} fill={C.derivative}>
                        p = m · v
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
              <PageHeading eyebrow="Explicar · Σp antes = Σp después">Conservación del momento</PageHeading>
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
                    <line x1={20} x2={460} y1={120} y2={120} stroke={C.ink} />
                    <Wagon x={60} y={120} w={70} label="2 kg" color={C.curve} />
                    <Wagon x={260} y={120} w={70} label="2 kg" color={C.derivative} />
                    <Arrow x1={135} y1={60} x2={195} y2={60} color={C.curve} label="4 m/s" width={2} />
                    {beat >= 1 && (
                      <g>
                        <Arrow x1={130} y1={150} x2={86} y2={150} color={C.derivative} label="−F" width={2} />
                        <Arrow x1={260} y1={150} x2={304} y2={150} color={C.curve} label="F" width={2} />
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <line x1={20} x2={460} y1={260} y2={260} stroke={C.ink} />
                        <Wagon x={160} y={260} w={70} label="2 kg" color={C.curve} />
                        <Wagon x={232} y={260} w={70} label="2 kg" color={C.derivative} />
                        <Arrow x1={310} y1={200} x2={340} y2={200} color={C.tangent} label="2 m/s" width={2} />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Engancha los vagones</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un vagón de 2000 kg a 3 m/s choca con otro parado y quedan enganchados. Elige la masa del vagón parado para que los dos sigan juntos a 1 m/s.</p>
                <p className="nb-caption">Arrastra el punto de la escala de masa. Arriba, antes del choque; abajo, después.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: masa del vagón parado para que sigan juntos a 1 metro por segundo">
                  <text x={20} y={40} fontSize={12} fill={C.muted}>
                    antes
                  </text>
                  <line x1={20} x2={460} y1={120} y2={120} stroke={C.ink} />
                  <Wagon x={40} y={120} w={50} label="2000 kg" color={C.curve} />
                  <Arrow x1={40} y1={66} x2={130} y2={66} color={C.curve} label="3 m/s" width={2} />
                  {state.m > 0 && <Wagon x={250} y={120} w={w2} label={`${state.m} kg`} color={C.derivative} />}
                  <text x={20} y={160} fontSize={12} fill={C.muted}>
                    después
                  </text>
                  <line x1={20} x2={460} y1={240} y2={240} stroke={C.ink} />
                  <Wagon x={150} y={240} w={50} label="2000 kg" color={solved ? C.tangent : C.curve} />
                  {state.m > 0 && <Wagon x={202} y={240} w={w2} label={`${state.m} kg`} color={solved ? C.tangent : C.derivative} />}
                  <Arrow x1={150} y1={186} x2={150 + v * 30} y2={186} color={solved ? C.tangent : C.point} label={`v ${plainRelation(v)} m/s`} width={2} />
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

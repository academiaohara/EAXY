"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { round6 } from "./gravedad";

/** Física 2.º Bachillerato · 4 Inducción electromagnética · 2. Leyes de Faraday y Lenz. */

/** Reto: al acercar el imán, el flujo en cada una de las 200 espiras pasa de 0 a 1 mWb.
 *  ε = N·ΔΦ / Δt = 0,2 / Δt → 0,5 V con Δt = 400 ms. Por Lenz, la cara que mira al imán se vuelve norte:
 *  en la parte delantera de las espiras (la que da hacia el alumno) la corriente sube. */
export const T_MIN = 100;
export const T_MAX = 1000;
export const T_STEP = 100;
export const TARGET = 0.5;

/** Sentido de la corriente en la parte delantera de las espiras: 0 sin elegir, 1 hacia arriba, −1 hacia abajo. */
export type Dir = 0 | 1 | -1;
type State = { t: number; dir: Dir; checked: boolean };
const INITIAL: State = { t: T_MAX, dir: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.t === "number" && Number.isInteger(s.t / T_STEP) && s.t >= T_MIN && s.t <= T_MAX;
  const dir: Dir = s.dir === 1 || s.dir === -1 ? s.dir : 0;
  return { t: ok ? (s.t as number) : T_MAX, dir, checked: s.checked === true };
};

/** Fem media (V) si el imán tarda `ms` milisegundos en acercarse. */
export const emf = (ms: number) => round6(0.2 / (ms / 1000));

export function checkInduction(ms: number, dir: Dir) {
  const e = emf(ms);
  if (e !== TARGET)
    return { ok: false, message: `Si tarda ${ms} ms, ε ${plainRelation(e)} V: ${e < TARGET ? "acércalo más deprisa" : "acércalo más despacio"}.` };
  if (dir === 0) return { ok: false, message: "La fem ya es 0,5 V. Falta el sentido: pulsa la flecha junto a la bobina." };
  if (dir === -1)
    return { ok: false, message: "Con la corriente hacia abajo, la cara que mira al imán sería un polo sur y lo atraería: ayudaría al cambio de flujo. Lenz dice que se opone." };
  return { ok: true, message: "Conseguido: ε = N·ΔΦ / Δt = 200 · 0,001 / 0,4 = 0,5 V. La corriente sube por delante: la cara que mira al imán se vuelve un polo norte y lo repele, oponiéndose a que el flujo aumente." };
}

/** Bobina vista de lado: espiras con la mitad trasera discontinua y la delantera continua. */
function Coil({ x0, y, n, color, dir }: { x0: number; y: number; n: number; color: string; dir: Dir }) {
  return (
    <g>
      {Array.from({ length: n }, (_, k) => {
        const cx = x0 + k * 24;
        return (
          <g key={k} fill="none" stroke={color} strokeWidth={2}>
            <path d={`M${cx},${y - 55} A10,55 0 0 0 ${cx},${y + 55}`} strokeDasharray="4 4" opacity={0.6} />
            <path d={`M${cx},${y - 55} A10,55 0 0 1 ${cx},${y + 55}`} />
            {dir !== 0 && <path d={dir > 0 ? `M${cx + 4},${y + 4} l6,-10 l6,10` : `M${cx + 4},${y - 4} l6,10 l6,-10`} strokeWidth={2.5} />}
          </g>
        );
      })}
    </g>
  );
}

function Magnet({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y - 18} width={50} height={36} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={2} />
      <rect x={x + 50} y={y - 18} width={50} height={36} fill={`${C.derivative}44`} stroke={C.derivative} strokeWidth={2} />
      <text x={x + 25} y={y + 5} textAnchor="middle" fontSize={14} fill={C.curve}>S</text>
      <text x={x + 75} y={y + 5} textAnchor="middle" fontSize={14} fill={C.derivative}>N</text>
    </g>
  );
}

export default function L18FaradayLenz() {
  const [state, setState] = useNotebookState("fis2b-18", INITIAL, validate);
  const result = state.checked ? checkInduction(state.t, state.dir) : null;
  const solved = result?.ok === true;
  const e = emf(state.t);
  const color = solved ? C.tangent : C.point;
  const cycle = () => setState((s) => ({ ...s, dir: s.dir === 0 ? 1 : s.dir === 1 ? -1 : 0, checked: false }));
  const dirText = state.dir === 0 ? "sin elegir" : state.dir === 1 ? "hacia arriba" : "hacia abajo";

  const pages: NotebookPage[] = [
    {
      title: "Ley de Faraday",
      beats: 3,
      tutor: {
        say: ["Faraday vio que un imán quieto junto a una bobina no hace nada; al moverlo, aparece corriente."],
        doubts: [{ id: "n", label: "¿Por qué se multiplica por N?", message: "Cada espira tiene su propia fem, y en una bobina están en serie: se suman." }],
      },
    },
    {
      title: "Ley de Lenz",
      beats: 2,
      tutor: {
        say: ["El signo menos de la ley de Faraday dice hacia dónde va la corriente: siempre en contra del cambio."],
        doubts: [{ id: "energia", label: "¿Y si se favoreciera el cambio?", message: "El imán se aceleraría solo hacia la bobina y la corriente crecería sin fin: energía de la nada. Lenz es la conservación de la energía." }],
      },
    },
    {
      title: "Induce la corriente",
      done: solved,
      tutor: {
        say: ["Elige cuánto tarda en acercarse el imán para obtener 0,5 V, y luego el sentido de la corriente inducida."],
        doubts: [
          { id: "pista", label: "Dame una pista", message: "ε = N·ΔΦ / Δt con N = 200 y ΔΦ = 0,001 Wb." },
          { id: "sentido", label: "¿Cómo veo el sentido?", message: "La cara de la bobina que mira al imán debe ser un polo norte, para repelerlo. Con la regla de la mano derecha, el pulgar apunta hacia el imán." },
        ],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-18" title="Leyes de Faraday y Lenz" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; ε = −N·dΦ / dt">Ley de Faraday</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una variación del flujo magnético a través de un circuito induce en él una fuerza electromotriz.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\varepsilon = -N\,\dfrac{d\Phi}{dt}" />
                    <p>Cuanto más rápido cambia el flujo, mayor es la fem.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Como Φ = B·S·cos θ, el flujo cambia si cambia el campo, la superficie o el ángulo.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Imán que se acerca a una bobina conectada a un amperímetro">
                    <Magnet x={40} y={150} />
                    {beat >= 1 && <Arrow x1={60} y1={196} x2={130} y2={196} color={C.ink} label="se acerca" labelSide="below" width={2} />}
                    <Coil x0={250} y={150} n={5} color={C.point} dir={0} />
                    <path d="M250,205 V270 H300 M346,205 V270 H300" fill="none" stroke={C.ink} strokeWidth={1.5} />
                    <circle cx={300} cy={270} r={18} fill="#fff" stroke={C.ink} strokeWidth={1.5} />
                    <line x1={300} y1={278} x2={beat >= 1 ? 310 : 300} y2={258} stroke={C.curve} strokeWidth={2} />
                    <text x={330} y={300} fontSize={11} fill={C.muted}>amperímetro</text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; la corriente se opone al cambio">Ley de Lenz</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La corriente inducida crea un campo que se opone a la variación del flujo que la produce.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si se acerca el polo norte de un imán, la cara de la bobina que lo mira se vuelve también un polo norte y lo repele. Si se aleja, se vuelve un polo sur y lo atrae.</p>
                    <Note tone="blue">Hay que hacer trabajo para mover el imán: esa energía es la que aparece en el circuito.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La bobina presenta un polo norte al imán que se acerca">
                    <Magnet x={40} y={150} />
                    <Arrow x1={60} y1={196} x2={130} y2={196} color={C.ink} label="se acerca" labelSide="below" width={2} />
                    <Coil x0={250} y={150} n={5} color={C.point} dir={beat >= 1 ? 1 : 0} />
                    {beat >= 1 && <text x={226} y={90} textAnchor="middle" fontSize={14} fill={C.derivative}>N</text>}
                    {beat >= 1 && <Arrow x1={240} y1={150} x2={160} y2={150} color={C.derivative} label="repele" labelSide="above" width={2} dashed />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Induce la corriente</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Al acercar el polo norte del imán, el flujo en cada una de las 200 espiras pasa de 0 a 1 mWb. Elige cuánto tarda en acercarse para inducir 0,5 V, y marca el sentido de la corriente.</p>
                <p className="nb-caption">Arrastra el punto de la escala de tiempo. Pulsa la flecha redonda para cambiar el sentido en la parte delantera de las espiras (trazo continuo).</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: tiempo de acercamiento y sentido de la corriente inducida">
                  <Magnet x={30} y={140} />
                  <Arrow x1={50} y1={186} x2={120} y2={186} color={C.ink} label="se acerca" labelSide="below" width={2} />
                  <Coil x0={230} y={140} n={5} color={color} dir={state.dir} />
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label={`sentido de la corriente: ${dirText}`}
                    style={{ cursor: "pointer" }}
                    onClick={cycle}
                    onKeyDown={(ev) => {
                      if (ev.key === "Enter" || ev.key === " ") {
                        ev.preventDefault();
                        cycle();
                      }
                    }}
                  >
                    <circle cx={420} cy={140} r={24} fill="#fff" stroke={color} strokeWidth={2} />
                    {state.dir === 0 ? (
                      <text x={420} y={146} textAnchor="middle" fontSize={18} fill={C.muted}>?</text>
                    ) : (
                      <path d={state.dir > 0 ? "M420,154 V128 M410,136 L420,126 L430,136" : "M420,126 V152 M410,144 L420,154 L430,144"} fill="none" stroke={color} strokeWidth={3} />
                    )}
                    <text x={420} y={182} textAnchor="middle" fontSize={11} fill={C.ink}>corriente</text>
                  </g>
                  <text x={460} y={24} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>{`ε ${plainRelation(e)} V`}</text>
                  <text x={460} y={44} textAnchor="end" fontSize={12} fill={C.muted}>{`Δt = ${num(state.t / 1000, 1)} s`}</text>
                  <Scale x0={180} y={300} width={180} min={T_MIN} max={T_MAX} step={T_STEP} value={state.t} label="tiempo" unit="ms" color={C.point} onChange={(n) => setState((s) => (s.t === n ? s : { ...s, t: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

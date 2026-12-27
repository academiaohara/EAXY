"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { round6 } from "./gravedad";
import { SvgToggle } from "./ondas";

/** Física 2.º Bachillerato · 6 El sonido · 3. Efecto Doppler. */

/** Reto: la sirena emite 640 Hz y el peatón, quieto, oye 680 Hz (v = 340 m/s). f' = f·v / (v − vF) → se acerca a 20 m/s. */
export const F0 = 640;
export const SOUND = 340;
export const V_MAX = 40;
export const V_STEP = 5;

/** dir = 1: la ambulancia se acerca al peatón; −1: se aleja. */
type State = { v: number; dir: 1 | -1; checked: boolean };
const INITIAL: State = { v: 0, dir: -1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger(s.v / V_STEP) && s.v >= 0 && s.v <= V_MAX;
  return { v: ok ? (s.v as number) : 0, dir: s.dir === 1 ? 1 : -1, checked: s.checked === true };
};

/** Frecuencia que oye el peatón quieto. */
export const heard = (v: number, dir: 1 | -1) => round6((F0 * SOUND) / (SOUND - dir * v));

export function checkDoppler(v: number, dir: 1 | -1) {
  const f = heard(v, dir);
  if (f === 680)
    return { ok: true, message: "Conseguido: f' = 640 · 340 / (340 − 20) = 680 Hz. La ambulancia se acerca a 20 m/s (72 km/h) y los frentes llegan más juntos." };
  if (v === 0) return { ok: false, message: "Parada, el peatón oye la misma frecuencia que emite: 640 Hz." };
  if (dir === -1) return { ok: false, message: `Alejándose, los frentes llegan más separados y el sonido es más grave: f' ${plainRelation(f)} Hz. Para oírlo más agudo tiene que acercarse.` };
  return { ok: false, message: `Se acerca, pero f' ${plainRelation(f)} Hz: ${f < 680 ? "más deprisa" : "más despacio"}.` };
}

/** Frentes de onda emitidos hace k unidades de tiempo (exagerado: la fuente se ve 3 veces más rápida). */
function Fronts({ x, y, v, dir, color, n = 5, step = 34 }: { x: number; y: number; v: number; dir: number; color: string; n?: number; step?: number }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const k = i + 1;
        const cx = x - dir * ((3 * v) / SOUND) * step * k;
        return <circle key={k} cx={cx} cy={y} r={step * k} fill="none" stroke={color} strokeWidth={1.5} opacity={0.85 - i * 0.13} />;
      })}
    </g>
  );
}

function Ambulance({ x, y, flip }: { x: number; y: number; flip: boolean }) {
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -1 : 1},1)`}>
      <rect x={-26} y={-16} width={44} height={24} rx={3} fill="#fff" stroke={C.ink} strokeWidth={1.5} />
      <rect x={18} y={-8} width={10} height={16} rx={2} fill="#fff" stroke={C.ink} strokeWidth={1.5} />
      <line x1={-10} y1={-4} x2={-10} y2={4} stroke={C.curve} strokeWidth={2} />
      <line x1={-14} y1={0} x2={-6} y2={0} stroke={C.curve} strokeWidth={2} />
      <rect x={-6} y={-22} width={8} height={6} fill={C.point} />
      <circle cx={-16} cy={10} r={4} fill={C.ink} />
      <circle cx={14} cy={10} r={4} fill={C.ink} />
    </g>
  );
}

function Walker({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <circle cx={x} cy={y - 26} r={7} fill="#fff" stroke={color} strokeWidth={2} />
      <line x1={x} y1={y - 19} x2={x} y2={y} stroke={color} strokeWidth={2} />
      <line x1={x} y1={y} x2={x - 6} y2={y + 14} stroke={color} strokeWidth={2} />
      <line x1={x} y1={y} x2={x + 6} y2={y + 14} stroke={color} strokeWidth={2} />
    </g>
  );
}

const Y = 150;
const AX = 170;
const WX = 420;

export default function L30Doppler() {
  const [state, setState] = useNotebookState("fis2b-30", INITIAL, validate);
  const result = state.checked ? checkDoppler(state.v, state.dir) : null;
  const solved = result?.ok === true;
  const f = heard(state.v, state.dir);
  const color = solved ? C.tangent : C.secant;

  const pages: NotebookPage[] = [
    {
      title: "Efecto Doppler",
      beats: 3,
      tutor: {
        say: ["La sirena suena más aguda cuando se acerca y más grave cuando se aleja, aunque emite siempre la misma nota."],
        doubts: [{ id: "luz", label: "¿Pasa también con la luz?", message: "Sí: la luz de las galaxias que se alejan llega desplazada al rojo. Así se descubrió la expansión del universo." }],
      },
    },
    {
      title: "Cálculo de la frecuencia",
      beats: 3,
      tutor: {
        say: ["La fórmula general sirve para fuente y observador en movimiento a lo largo de la misma recta."],
        doubts: [{ id: "signos", label: "¿Cómo recuerdo los signos?", message: "Piensa en el resultado: si se acercan, la frecuencia sube; elige el signo que haga más grande la fracción. Si se alejan, el que la haga más pequeña." }],
      },
    },
    {
      title: "La sirena",
      done: solved,
      tutor: {
        say: ["Ajusta la velocidad y el sentido de la ambulancia para que el peatón oiga 680 Hz."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Con el peatón quieto, f' = f·v / (v ∓ vF). Para que suba de 640 a 680 Hz, ¿se acerca o se aleja?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-30" title="Efecto Doppler" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; los frentes se apiñan">Efecto Doppler</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una fuente quieta emite frentes de onda concéntricos: en todas las direcciones llegan con la misma frecuencia.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si la fuente se mueve, cada frente sale desde un punto más adelantado. Delante, los frentes llegan más juntos: λ menor y <strong>frecuencia mayor</strong>.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Detrás, más separados: frecuencia menor. La velocidad del sonido no cambia; cambia la distancia entre frentes.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Frentes de onda de una fuente quieta y de una fuente en movimiento">
                    {beat === 0 ? <Fronts x={240} y={160} v={0} dir={1} color={C.secant} n={4} step={34} /> : <Fronts x={260} y={160} v={60} dir={1} color={C.secant} n={4} step={34} />}
                    <circle cx={beat === 0 ? 240 : 260} cy={160} r={6} fill={C.point} />
                    {beat >= 1 && <Arrow x1={268} y1={160} x2={310} y2={160} color={C.point} label="v" labelSide="above" width={2} />}
                    {beat >= 1 && <text x={420} y={300} textAnchor="middle" fontSize={12} fill={C.curve}>delante: más agudo</text>}
                    {beat >= 2 && <text x={80} y={300} textAnchor="middle" fontSize={12} fill={C.derivative}>detrás: más grave</text>}
                    {beat >= 1 && <text x={460} y={20} textAnchor="end" fontSize={10} fill={C.muted}>desplazamiento exagerado</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; f' = f·(v ± vO) / (v ∓ vF)">Cálculo de la frecuencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con v la velocidad del sonido, vO la del observador y vF la de la fuente:</p>
                    <Formula tex="f' = f\,\dfrac{v \pm v_O}{v \mp v_F}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Signos de arriba si se acercan; de abajo si se alejan.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Ejemplo: una moto a 30 m/s con un claxon de 500 Hz, observador quieto (v = 340 m/s).</p>
                    <Formula tex="f'_{\text{acerca}} = 500\cdot\dfrac{340}{310} \approx 548\ \text{Hz};\quad f'_{\text{aleja}} = 500\cdot\dfrac{340}{370} \approx 459\ \text{Hz}" />
                    <Note tone="blue">Al pasar, la nota cae de golpe: es el «niiiiaaau» característico.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fuente y observador sobre la misma recta">
                    <line x1={30} y1={200} x2={450} y2={200} stroke={C.muted} />
                    <circle cx={120} cy={170} r={10} fill={C.point} />
                    <text x={120} y={226} textAnchor="middle" fontSize={12} fill={C.point}>fuente</text>
                    <Walker x={360} y={176} color={C.ink} />
                    <text x={360} y={226} textAnchor="middle" fontSize={12} fill={C.ink}>observador</text>
                    {beat >= 1 && <Arrow x1={136} y1={140} x2={196} y2={140} color={C.curve} label="vF" labelSide="above" width={2} />}
                    {beat >= 1 && <Arrow x1={344} y1={120} x2={290} y2={120} color={C.curve} label="vO" labelSide="above" width={2} />}
                    {beat >= 1 && <text x={240} y={270} textAnchor="middle" fontSize={12} fill={C.curve}>{"se acercan: f' > f"}</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">La sirena</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La sirena de una ambulancia emite 640 Hz. Un peatón quieto la oye a 680 Hz. Ajusta la velocidad de la ambulancia y su sentido (v = 340 m/s).</p>
                <p className="nb-caption">Arrastra el punto de la escala y pulsa el botón de sentido.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: velocidad y sentido de la ambulancia">
                  <line x1={20} y1={Y + 22} x2={460} y2={Y + 22} stroke={C.muted} strokeWidth={2} />
                  <Fronts x={AX} y={Y - 10} v={state.v} dir={state.dir} color={color} n={4} step={30} />
                  <Ambulance x={AX} y={Y + 8} flip={state.dir === -1} />
                  {state.v > 0 && <Arrow x1={AX + state.dir * 34} y1={Y - 40} x2={AX + state.dir * (34 + state.v * 1.5)} y2={Y - 40} color={C.point} width={2} />}
                  <Walker x={WX} y={Y + 8} color={solved ? C.tangent : C.ink} />
                  <text x={WX} y={Y + 54} textAnchor="middle" fontSize={13} fill={solved ? C.tangent : C.ink}>{`oye ${plainRelation(f)} Hz`}</text>
                  <text x={460} y={20} textAnchor="end" fontSize={10} fill={C.muted}>desplazamiento exagerado</text>
                  <SvgToggle x={80} y={250} label="sentido" value={state.dir === 1 ? "se acerca" : "se aleja"} text={state.dir === 1 ? "→" : "←"} onToggle={() => setState((s) => ({ ...s, dir: s.dir === 1 ? -1 : 1, checked: false }))} />
                  <Scale x0={180} y={290} width={180} min={0} max={V_MAX} step={V_STEP} value={state.v} label="velocidad" unit="m/s" color={C.point} onChange={(n) => setState((s) => (s.v === n ? s : { ...s, v: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

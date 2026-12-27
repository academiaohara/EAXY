"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { round6 } from "./gravedad";
import { curvePath } from "./ondas";

/** Física 2.º Bachillerato · 5 Movimiento ondulatorio · 2. Energía del oscilador armónico. */

/** Reto: masa de 2 kg con amplitud 10 cm. Oscila con ω = 10 rad/s si k = m·ω² = 200 N/m; entonces E = ½·k·A² = 1 J. */
export const MASS = 2;
export const K_MIN = 50;
export const K_MAX = 400;
export const K_STEP = 50;

type State = { k: number; checked: boolean };
const INITIAL: State = { k: K_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.k === "number" && Number.isInteger(s.k / K_STEP) && s.k >= K_MIN && s.k <= K_MAX;
  return { k: ok ? (s.k as number) : K_MIN, checked: s.checked === true };
};

export const omega = (k: number) => round6(Math.sqrt(k / MASS));
/** Energía mecánica (J) con amplitud 0,1 m. */
export const energy = (k: number) => round6(0.5 * k * 0.01);

export function checkSpring(k: number) {
  const w = omega(k);
  if (w === 10)
    return { ok: true, message: "Conseguido: ω = √(k / m) = √(200 / 2) = 10 rad/s, y T = 2π / ω ≈ 0,63 s. La energía mecánica es ½·k·A² = ½ · 200 · 0,1² = 1 J." };
  return { ok: false, message: `Con k = ${k} N/m, ω ${plainRelation(w)} rad/s: ${w < 10 ? "el muelle es demasiado blando, endurécelo" : "el muelle es demasiado duro, ablándalo"}.` };
}

/** Muelle en zigzag de (x1, y) a (x2, y). */
function Spring({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  const n = 12;
  const pts = Array.from({ length: n + 1 }, (_, i) => `${(x1 + ((x2 - x1) * i) / n).toFixed(1)},${i === 0 || i === n ? y : y + (i % 2 ? -10 : 10)}`);
  return <polyline points={pts.join(" ")} fill="none" stroke={C.ink} strokeWidth={1.8} />;
}

/** Barras de energía cinética y potencial (fracción de la total). */
function EnergyBars({ x, y, ep, label, h = 100 }: { x: number; y: number; ep: number; label?: string; h?: number }) {
  return (
    <g>
      <rect x={x} y={y - h * ep} width={26} height={h * ep} fill={C.derivative} />
      <rect x={x + 34} y={y - h * (1 - ep)} width={26} height={h * (1 - ep)} fill={C.secant} />
      <line x1={x - 4} y1={y} x2={x + 64} y2={y} stroke={C.ink} />
      <text x={x + 13} y={y + 16} textAnchor="middle" fontSize={11} fill={C.derivative}>Ep</text>
      <text x={x + 47} y={y + 16} textAnchor="middle" fontSize={11} fill={C.secant}>Ec</text>
      {label && <text x={x + 30} y={y - h - 10} textAnchor="middle" fontSize={11} fill={C.ink}>{label}</text>}
    </g>
  );
}

export default function L23Oscilador() {
  const [state, setState] = useNotebookState("fis2b-23", INITIAL, validate);
  const result = state.checked ? checkSpring(state.k) : null;
  const solved = result?.ok === true;
  const w = omega(state.k);

  const pages: NotebookPage[] = [
    {
      title: "El muelle",
      beats: 2,
      tutor: {
        say: ["Un muelle tira con F = −k·x: una fuerza recuperadora, así que la masa hace un MAS."],
        doubts: [{ id: "masa", label: "¿Por qué no depende de la amplitud?", message: "Si se estira más, la fuerza también es mayor en la misma proporción: recorre más camino, pero más deprisa. El período es el mismo." }],
      },
    },
    {
      title: "Energía del oscilador",
      beats: 3,
      tutor: {
        say: ["Sin rozamiento, la energía va pasando de potencial elástica a cinética y vuelta, y la suma no cambia."],
        doubts: [{ id: "mitad", label: "¿Dónde son iguales?", message: "Donde ½·k·x² = ¼·k·A², es decir, en x = A / √2 ≈ 0,71·A." }],
      },
    },
    {
      title: "Elige el muelle",
      done: solved,
      tutor: {
        say: ["Elige la constante del muelle para que la masa de 2 kg oscile con ω = 10 rad/s."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "ω = √(k / m): despeja k = m·ω²." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-23" title="Energía del oscilador" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; ω = √(k / m)">El muelle</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Por la ley de Hooke, F = −k·x. Igualando a m·a = −m·ω²·x:</p>
                    <Formula tex="\omega = \sqrt{\dfrac{k}{m}} \qquad T = 2\pi\sqrt{\dfrac{m}{k}}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un muelle más duro o una masa menor hacen la oscilación más rápida. La amplitud no influye en el período.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Masa unida a un muelle sobre una mesa">
                    <line x1={60} y1={80} x2={60} y2={200} stroke={C.ink} strokeWidth={4} />
                    <line x1={60} y1={200} x2={440} y2={200} stroke={C.ink} strokeWidth={2} />
                    <Spring x1={60} x2={280} y={160} />
                    <rect x={280} y={130} width={60} height={60} fill={`${C.point}33`} stroke={C.point} strokeWidth={2} />
                    <text x={310} y={166} textAnchor="middle" fontSize={13} fill={C.point}>m</text>
                    <line x1={240} y1={210} x2={240} y2={240} stroke={C.muted} strokeDasharray="3 3" />
                    <text x={240} y={256} textAnchor="middle" fontSize={11} fill={C.muted}>equilibrio</text>
                    <path d="M280,110 H220 M228,104 L220,110 L228,116" fill="none" stroke={C.derivative} strokeWidth={2.5} />
                    <text x={250} y={100} textAnchor="middle" fontSize={12} fill={C.derivative}>F = −k·x</text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; E = ½·k·A²">Energía del oscilador</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En un extremo la masa está quieta: toda la energía es potencial elástica.</p>
                    <Formula tex="E = E_p + E_c = \tfrac12\,k\,x^2 + \tfrac12\,m\,v^2 = \tfrac12\,k\,A^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el centro, x = 0: toda es cinética, y la velocidad es máxima.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En x = A/2, la potencial es un cuarto de la total y la cinética, tres cuartos.</p>
                    <Note tone="blue">La energía crece con el cuadrado de la amplitud.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de energía cinética y potencial en tres posiciones">
                    <EnergyBars x={40} y={240} ep={1} label="x = A" />
                    {beat >= 1 && <EnergyBars x={190} y={240} ep={0} label="x = 0" />}
                    {beat >= 2 && <EnergyBars x={340} y={240} ep={0.25} label="x = A/2" />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Elige el muelle</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una masa de 2 kg oscila con 10 cm de amplitud. Elige la constante del muelle para que su frecuencia angular sea 10 rad/s.</p>
                <p className="nb-caption">Arrastra el punto de la escala. La gráfica muestra la elongación durante 2 s.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: constante del muelle para la frecuencia angular pedida">
                  <line x1={50} y1={110} x2={330} y2={110} stroke={C.muted} />
                  <line x1={50} y1={40} x2={50} y2={180} stroke={C.muted} />
                  {[0.5, 1, 1.5, 2].map((t) => (
                    <text key={t} x={50 + t * 140} y={200} textAnchor="middle" fontSize={10} fill={C.muted}>{`${num(t)} s`}</text>
                  ))}
                  <path d={curvePath((t) => Math.cos(w * t), 0, 2, (t) => 50 + t * 140, (v) => 110 - v * 60, 300)} fill="none" stroke={solved ? C.tangent : C.secant} strokeWidth={2.5} />
                  <EnergyBars x={380} y={190} ep={1} h={energy(state.k) * 60} label={`E = ${num(energy(state.k))} J`} />
                  <text x={460} y={24} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>{`ω ${plainRelation(w)} rad/s`}</text>
                  <Scale x0={180} y={290} width={180} min={K_MIN} max={K_MAX} step={K_STEP} value={state.k} label="constante k" unit="N/m" color={C.point} onChange={(n) => setState((s) => (s.k === n ? s : { k: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

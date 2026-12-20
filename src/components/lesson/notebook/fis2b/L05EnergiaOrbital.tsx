"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { GM_EARTH, miles, round6 } from "./gravedad";

/** Física 2.º Bachillerato · 1 Campo gravitatorio · 5. Energía de satélites y cambio de órbita. */

/** Reto (G·M = 4 · 10¹⁴ m³/s²): un satélite de 1000 kg en órbita circular a 10 000 km del centro.
 *  E = −G·M·m / 2r = −2 · 10¹⁰ J. Para subirlo a 20 000 km, E = −1 · 10¹⁰ J: hay que aportar 1 · 10¹⁰ J.
 *  La escala va en 10⁹ J: aportando x, la nueva órbita circular tiene r = G·M·m / (2·|E|) = 200 000 / (20 − x) km. */
export const SAT = 1000;
export const R1 = 10000;
export const R2 = 20000;
export const X_MIN = 0;
export const X_MAX = 20;
export const X_STEP = 2.5;

type State = { x: number; checked: boolean };
const INITIAL: State = { x: X_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.x === "number" && s.x >= X_MIN && s.x <= X_MAX && Number.isInteger(s.x / X_STEP);
  return { x: ok ? (s.x as number) : X_MIN, checked: s.checked === true };
};

/** Energía mecánica de la órbita circular de radio r km, en 10⁹ J. */
export const orbitEnergy = (rKm: number) => round6(-(GM_EARTH * SAT) / (2 * rKm * 1000) / 1e9);
/** Radio (km) de la órbita circular que queda tras aportar x · 10⁹ J; infinito si escapa. */
export const newRadius = (x: number) => {
  const e = orbitEnergy(R1) + x;
  return e >= 0 ? Infinity : round6((GM_EARTH * SAT) / (2 * -e * 1e9) / 1000);
};

export function checkTransfer(x: number) {
  const r = newRadius(x);
  if (r === R2)
    return { ok: true, message: "Conseguido: la energía pasa de −2 · 10¹⁰ J a −1 · 10¹⁰ J. Para doblar el radio hay que aportar la mitad de la energía (en valor absoluto) que tenía la órbita, 1 · 10¹⁰ J." };
  if (r === Infinity) return { ok: false, message: "Con esa energía la total llega a cero: el satélite escapa de la Tierra y no vuelve." };
  return { ok: false, message: `Con ${num(x)} · 10⁹ J la órbita queda a ${miles(r)} km: ${r < R2 ? "aporta más energía" : "te has pasado"}.` };
}

/** Dibujo del reto: Tierra en (170, 150), 1 px = 200 km. */
const E = { x: 170, y: 150 };
const S = 200;
/** Barras de energía: 1 · 10⁹ J = 5 px, cero en y = 150. */
const BAR = 5;

export default function L05EnergiaOrbital() {
  const [state, setState] = useNotebookState("fis2b-05", INITIAL, validate);
  const result = state.checked ? checkTransfer(state.x) : null;
  const solved = result?.ok === true;
  const r = newRadius(state.x);
  const escapes = r === Infinity;
  const total = orbitEnergy(R1) + state.x;

  const pages: NotebookPage[] = [
    {
      title: "Energía de un satélite",
      beats: 3,
      tutor: {
        say: ["En una órbita circular, la energía cinética es justo la mitad de la potencial, cambiada de signo. La suma es negativa: el satélite está ligado."],
        doubts: [{ id: "mas-alto", label: "¿Más alto, más energía?", message: "Sí, aunque vaya más despacio: E = −G·M·m / 2r es menos negativa cuanto mayor es r. Gana más energía potencial de la cinética que pierde." }],
      },
    },
    {
      title: "Qué órbita sale según la energía",
      beats: 3,
      tutor: {
        say: ["El signo de la energía mecánica dice si el cuerpo sigue ligado al astro o escapa."],
        doubts: [{ id: "hohmann", label: "¿Cómo se cambia de órbita en la práctica?", message: "Con dos encendidos del motor: uno para pasar a una elipse que toca las dos órbitas y otro en el punto más alto para circularizar. La energía total aportada es la diferencia entre las dos órbitas." }],
      },
    },
    {
      title: "Sube el satélite",
      done: solved,
      tutor: {
        say: ["Elige la energía que hay que aportar para que el satélite pase a una órbita circular del doble de radio."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "E = −G·M·m / 2r. Calcula la energía de cada órbita y réstalas." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-05" title="Energía de satélites y cambio de órbita" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; E = −G·M·m / 2r">Energía de un satélite</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En órbita circular, m·v² / r = G·M·m / r². De ahí sale la energía cinética.</p>
                    <Formula tex="E_c = \tfrac12\,m\,v^2 = \dfrac{G M m}{2r}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La energía potencial es el doble, con signo menos.</p>
                    <Formula tex="E_p = -\dfrac{G M m}{r}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La suma es la energía mecánica: negativa e igual a la mitad de Ep.</p>
                    <Formula tex="E = E_c + E_p = -\dfrac{G M m}{2r}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de energía cinética, potencial y mecánica de un satélite">
                    <line x1={80} y1={150} x2={420} y2={150} stroke={C.ink} />
                    <text x={74} y={154} textAnchor="end" fontSize={12} fill={C.muted}>0</text>
                    <rect x={120} y={90} width={60} height={60} fill={`${C.tangent}55`} stroke={C.tangent} />
                    <text x={150} y={80} textAnchor="middle" fontSize={13} fill={C.tangent}>Ec</text>
                    {beat >= 1 && <rect x={210} y={150} width={60} height={120} fill={`${C.curve}55`} stroke={C.curve} />}
                    {beat >= 1 && <text x={240} y={290} textAnchor="middle" fontSize={13} fill={C.curve}>Ep</text>}
                    {beat >= 2 && <rect x={300} y={150} width={60} height={60} fill={`${C.point}55`} stroke={C.point} />}
                    {beat >= 2 && <text x={330} y={230} textAnchor="middle" fontSize={13} fill={C.point}>E</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; el signo de E decide">Qué órbita sale según la energía</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>E &lt; 0:</strong> el cuerpo está ligado. Describe una circunferencia o una elipse.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>E = 0:</strong> llega al infinito con velocidad nula; la trayectoria es una parábola.</p>
                    <p><strong>E &gt; 0:</strong> escapa con velocidad sobrante; la trayectoria es una hipérbola.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Para cambiar de órbita, la energía que hay que aportar es la diferencia entre las dos.</p>
                    <Formula tex="\Delta E = \dfrac{G M m}{2}\left(\dfrac{1}{r_1} - \dfrac{1}{r_2}\right)" />
                    <Note tone="blue">El trabajo lo hacen los motores; la gravedad solo intercambia Ec y Ep.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Trayectorias cerrada, parabólica e hiperbólica">
                    <circle cx={140} cy={160} r={18} fill={`${C.curve}55`} stroke={C.curve} strokeWidth={2} />
                    <ellipse cx={180} cy={160} rx={90} ry={60} fill="none" stroke={C.tangent} strokeWidth={2.5} />
                    <text x={180} y={90} textAnchor="middle" fontSize={12} fill={C.tangent}>E &lt; 0</text>
                    {beat >= 1 && <path d="M270,160 Q270,40 460,20" fill="none" stroke={C.secant} strokeWidth={2.5} />}
                    {beat >= 1 && <text x={440} y={46} textAnchor="end" fontSize={12} fill={C.secant}>E = 0</text>}
                    {beat >= 1 && <path d="M270,160 Q290,120 460,100" fill="none" stroke={C.derivative} strokeWidth={2.5} />}
                    {beat >= 1 && <text x={440} y={124} textAnchor="end" fontSize={12} fill={C.derivative}>E &gt; 0</text>}
                    <circle cx={270} cy={160} r={6} fill={C.point} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Sube el satélite</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un satélite de 1000 kg gira en órbita circular a 10 000 km del centro de la Tierra (G·M = 4 · 10¹⁴ m³/s²). Elige la energía que hay que aportarle para que pase a una órbita circular de 20 000 km.</p>
                <p className="nb-caption">Arrastra el punto de la escala. La circunferencia de color es la órbita que sale; la barra, la energía mecánica.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: energía para pasar a una órbita del doble de radio">
                  <defs>
                    <clipPath id="fis2b05-clip">
                      <rect x={0} y={0} width={360} height={272} />
                    </clipPath>
                  </defs>
                  <circle cx={E.x} cy={E.y} r={R1 / S} fill="none" stroke={C.muted} strokeDasharray="4 4" />
                  <circle cx={E.x} cy={E.y} r={R2 / S} fill="none" stroke={C.muted} strokeDasharray="2 6" />
                  {!escapes && <circle cx={E.x} cy={E.y} r={r / S} fill="none" stroke={solved ? C.tangent : C.derivative} strokeWidth={2.5} clipPath="url(#fis2b05-clip)" />}
                  {escapes && <path d={`M${E.x + R1 / S},${E.y} Q${E.x + 140},${E.y - 20} 350,20`} fill="none" stroke={C.derivative} strokeWidth={2.5} />}
                  <circle cx={E.x} cy={E.y} r={6400 / S} fill={`${C.curve}55`} stroke={C.curve} strokeWidth={2} />
                  <text x={E.x} y={E.y - R2 / S - 6} textAnchor="middle" fontSize={11} fill={C.muted}>20 000 km</text>
                  <line x1={380} y1={150} x2={460} y2={150} stroke={C.ink} />
                  <text x={420} y={116} textAnchor="middle" fontSize={12} fill={C.ink}>energía mecánica</text>
                  <rect x={400} y={150} width={40} height={-total * BAR} fill={`${C.point}55`} stroke={C.point} />
                  <text x={420} y={140} textAnchor="middle" fontSize={11} fill={C.muted}>0</text>
                  <text x={420} y={Math.max(150, 150 - total * BAR) + 18} textAnchor="middle" fontSize={12} fill={C.point}>
                    {`${num(total)} · 10⁹ J`}
                  </text>
                  <text x={20} y={24} fontSize={13} fill={solved ? C.tangent : C.ink}>
                    {escapes ? "escapa" : `órbita de ${miles(r)} km`}
                  </text>
                  <Scale x0={180} y={300} width={180} min={X_MIN} max={X_MAX} step={X_STEP} value={state.x} label="energía aportada" unit="· 10⁹ J" color={C.point} onChange={(v) => setState((s) => { const n = Math.round(v / X_STEP) * X_STEP; return s.x === n ? s : { x: n, checked: false }; })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { round6 } from "./gravedad";
import { curvePath } from "./ondas";
import { wavelengthColor } from "./optica";

/** Física 2.º Bachillerato · 9 Física cuántica · 5. Modelo cuántico del átomo y aplicaciones. */

/** Hidrógeno: Eₙ = −13,6 / n² eV; λ (nm) = 1240 / ΔE (eV).
 *  Reto: luz roja de 656 nm → salto de n = 3 a n = 2. */
export const TARGET_NM = 656;
export const FROM_MIN = 2;
export const FROM_MAX = 4;
export const TO_MIN = 1;
export const TO_MAX = 3;

type State = { from: number; to: number; checked: boolean };
const INITIAL: State = { from: FROM_MIN, to: TO_MIN, checked: false };
const intIn = (x: unknown, min: number, max: number) => typeof x === "number" && Number.isInteger(x) && x >= min && x <= max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    from: intIn(s.from, FROM_MIN, FROM_MAX) ? (s.from as number) : FROM_MIN,
    to: intIn(s.to, TO_MIN, TO_MAX) ? (s.to as number) : TO_MIN,
    checked: s.checked === true,
  };
};

export const level = (n: number) => round6(-13.6 / (n * n));
/** Longitud de onda (nm) del fotón emitido al bajar de `from` a `to`; null si no baja. */
export const emittedNm = (from: number, to: number) => (from > to ? round6(1240 / (level(from) - level(to))) : null);

const band = (nm: number) => (nm < 400 ? "ultravioleta" : nm > 700 ? "infrarrojo" : "visible");

export function checkLaser(from: number, to: number) {
  const l = emittedNm(from, to);
  if (l === null) return { ok: false, message: "Así el electrón no baja de nivel: para emitir, el nivel de llegada tiene que estar por debajo del de partida." };
  if (Math.abs(l - TARGET_NM) < 2)
    return { ok: true, message: "Conseguido: E₃ − E₂ = −1,51 − (−3,40) ≈ 1,89 eV y λ = 1240 / 1,89 ≈ 656 nm. Es la línea roja Hα del hidrógeno." };
  return { ok: false, message: `De n = ${from} a n = ${to} sale un fotón de ${num(l, 0)} nm (${band(l)}); buscas rojo de 656 nm.` };
}

/** Diagrama de niveles: n = 1 abajo; n ≥ 2 con escala propia (eje partido). */
const levelY = (n: number) => (n === 1 ? 230 : 40 + (-level(n) / 3.4) * 130);
const LX0 = 70;
const LX1 = 250;

function Levels({ upTo = 4 }: { upTo?: number }) {
  return (
    <g>
      {Array.from({ length: upTo }, (_, i) => i + 1).map((n) => (
        <g key={n}>
          <line x1={LX0} y1={levelY(n)} x2={LX1} y2={levelY(n)} stroke={C.ink} strokeWidth={2} />
          <text x={LX0 - 8} y={levelY(n) + 4} textAnchor="end" fontSize={11} fill={C.ink}>{`n = ${n}`}</text>
          <text x={LX1 + 6} y={levelY(n) + 4} fontSize={10} fill={C.muted}>{`${num(level(n), 2)} eV`}</text>
        </g>
      ))}
      <line x1={LX0} y1={40} x2={LX1} y2={40} stroke={C.muted} strokeDasharray="4 4" />
      <text x={LX1 + 6} y={44} fontSize={10} fill={C.muted}>0 eV</text>
      <path d={`M${LX0 - 30},190 l6,-5 l-12,-6 l6,-5`} fill="none" stroke={C.muted} strokeWidth={1.5} />
    </g>
  );
}

function Photon({ x, y, nm }: { x: number; y: number; nm: number }) {
  const visible = nm >= 380 && nm <= 750;
  const col = visible ? wavelengthColor(nm) : C.muted;
  const wl = Math.max(8, Math.min(40, nm / 18));
  return <path d={curvePath((u) => Math.sin((2 * Math.PI * u) / wl), 0, 110, (u) => x + u, (v) => y - 8 * v)} fill="none" stroke={col} strokeWidth={2.5} strokeDasharray={visible ? undefined : "4 3"} />;
}

export default function L46AtomoCuantico() {
  const [state, setState] = useNotebookState("fis2b-46", INITIAL, validate);
  const result = state.checked ? checkLaser(state.from, state.to) : null;
  const solved = result?.ok === true;
  const l = emittedNm(state.from, state.to);
  const color = solved ? C.tangent : C.point;

  const pages: NotebookPage[] = [
    {
      title: "Niveles de energía",
      beats: 3,
      tutor: {
        say: ["En el átomo el electrón solo puede tener ciertas energías. Al saltar entre ellas emite o absorbe un fotón."],
        doubts: [{ id: "negativa", label: "¿Por qué la energía es negativa?", message: "Se toma 0 cuando el electrón está libre. Ligado al núcleo tiene menos: para arrancarlo desde n = 1 hay que darle 13,6 eV." }],
      },
    },
    {
      title: "El láser",
      beats: 3,
      tutor: {
        say: ["El láser aprovecha un tercer proceso, la emisión estimulada, que Einstein predijo en 1917."],
        doubts: [{ id: "inversion", label: "¿Qué es la inversión de población?", message: "Tener más átomos en el nivel alto que en el bajo. Normalmente pasa al revés; se consigue bombeando energía con luz o descargas eléctricas." }],
      },
    },
    {
      title: "La línea roja",
      done: solved,
      tutor: {
        say: ["Elige el nivel de partida y el de llegada para que el átomo de hidrógeno emita luz roja de 656 nm."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "656 nm corresponden a 1240 / 656 ≈ 1,89 eV. Busca dos niveles que se diferencien en eso." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-46" title="Modelo cuántico del átomo y aplicaciones" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; ΔE = h·f">Niveles de energía</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En el hidrógeno, el electrón solo puede ocupar niveles de energía:</p>
                    <Formula tex="E_n = -\dfrac{13{,}6\ \text{eV}}{n^2};\qquad n = 1, 2, 3\ldots" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al bajar de un nivel a otro, emite un fotón con la diferencia de energía:</p>
                    <Formula tex="h\,f = \dfrac{h\,c}{\lambda} = E_i - E_f" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Cada elemento tiene sus niveles y, por tanto, su espectro de líneas: una huella dactilar que permite saber de qué están hechas las estrellas.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Niveles de energía del hidrógeno con un salto que emite un fotón">
                    <Levels />
                    {beat >= 1 && (
                      <g>
                        <Arrow x1={160} y1={levelY(3)} x2={160} y2={levelY(2)} color={C.curve} width={2.5} />
                        <Photon x={180} y={(levelY(3) + levelY(2)) / 2 + 30} nm={656} />
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <rect x={80} y={270} width={360} height={22} fill="#111" />
                        {[410, 434, 486, 656].map((nm) => (
                          <line key={nm} x1={80 + ((nm - 380) / 370) * 360} y1={270} x2={80 + ((nm - 380) / 370) * 360} y2={292} stroke={wavelengthColor(nm)} strokeWidth={3} />
                        ))}
                        <text x={260} y={308} textAnchor="middle" fontSize={11} fill={C.ink}>espectro visible del hidrógeno</text>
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
              <PageHeading eyebrow="Explicar; emisión estimulada">El láser</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Absorción</strong>: un fotón de la energía justa sube el electrón. <strong>Emisión espontánea</strong>: baja solo, en cualquier dirección y momento.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Emisión estimulada</strong>: un fotón que pasa provoca la bajada, y sale otro fotón idéntico, en fase y en la misma dirección.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con más átomos arriba que abajo (inversión de población) y dos espejos, los fotones se multiplican: luz monocromática, coherente y muy concentrada.</p>
                    <Note tone="blue">Otras aplicaciones de la física cuántica: LED, células solares, microscopio electrónico, resonancia magnética.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Absorción, emisión espontánea y emisión estimulada">
                    {[
                      { x: 30, label: "absorción" },
                      { x: 180, label: "espontánea" },
                      { x: 330, label: "estimulada" },
                    ].map((p, i) =>
                      i <= beat ? (
                        <g key={p.label}>
                          <line x1={p.x + 30} y1={80} x2={p.x + 120} y2={80} stroke={C.ink} strokeWidth={2} />
                          <line x1={p.x + 30} y1={180} x2={p.x + 120} y2={180} stroke={C.ink} strokeWidth={2} />
                          <text x={p.x + 75} y={220} textAnchor="middle" fontSize={12} fill={C.ink}>{p.label}</text>
                          {i === 0 && (
                            <g>
                              <Arrow x1={p.x + 75} y1={176} x2={p.x + 75} y2={86} color={C.curve} width={2} />
                              <Photon x={p.x - 20} y={130} nm={600} />
                            </g>
                          )}
                          {i === 1 && (
                            <g>
                              <Arrow x1={p.x + 75} y1={84} x2={p.x + 75} y2={174} color={C.curve} width={2} />
                              <Photon x={p.x + 80} y={110} nm={600} />
                            </g>
                          )}
                          {i === 2 && (
                            <g>
                              <Arrow x1={p.x + 75} y1={84} x2={p.x + 75} y2={174} color={C.curve} width={2} />
                              <Photon x={p.x + 20} y={120} nm={600} />
                              <Photon x={p.x + 20} y={145} nm={600} />
                            </g>
                          )}
                        </g>
                      ) : null,
                    )}
                    {beat >= 2 && <text x={240} y={280} textAnchor="middle" fontSize={12} fill={C.ink}>dos fotones iguales donde había uno</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">La línea roja</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Elige el nivel del que parte el electrón y al que llega para que el átomo de hidrógeno emita luz roja de 656 nm.</p>
                <p className="nb-caption">Arrastra los puntos de las escalas de los dos niveles.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: salto entre niveles del hidrógeno que emite 656 nm">
                  <Levels />
                  {l !== null ? (
                    <g>
                      <Arrow x1={160} y1={levelY(state.from)} x2={160} y2={levelY(state.to)} color={color} width={2.5} />
                      <Photon x={300} y={150} nm={l} />
                      <text x={355} y={128} textAnchor="middle" fontSize={12} fill={color}>{`${num(l, 0)} nm; ${band(l)}`}</text>
                    </g>
                  ) : (
                    <text x={360} y={150} textAnchor="middle" fontSize={12} fill={C.muted}>no se emite</text>
                  )}
                  <Scale x0={200} y={264} width={140} min={FROM_MIN} max={FROM_MAX} step={1} value={state.from} label="parte de n" unit="" color={C.point} onChange={(n) => setState((s) => (s.from === n ? s : { ...s, from: n, checked: false }))} />
                  <Scale x0={200} y={300} width={140} min={TO_MIN} max={TO_MAX} step={1} value={state.to} label="llega a n" unit="" color={C.secant} onChange={(n) => setState((s) => (s.to === n ? s : { ...s, to: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

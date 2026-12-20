"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";

/** Química 2.º Bachillerato · 5 Cinética química · 3. Teoría de colisiones, Arrhenius y energía de activación. */

export const R = 8.314;
export const T1 = 298;
export const T2 = 308;

/** k(T₂)/k(T₁) para una energía de activación en kJ/mol. */
export const rateRatio = (ea: number, t1 = T1, t2 = T2) => Math.exp(((ea * 1000) / R) * (1 / t1 - 1 / t2));

/** Reto: la Ea con la que la velocidad se duplica al pasar de 25 °C a 35 °C → 55 kJ/mol (×2,06). */
export const TARGET = 55;

type State = { ea: number; checked: boolean };
const INITIAL: State = { ea: 20, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.ea === "number" && s.ea >= 20 && s.ea <= 100 && s.ea % 5 === 0;
  return { ea: ok ? (s.ea as number) : 20, checked: s.checked === true };
};

export function checkDoubling(ea: number) {
  const r = rateRatio(ea);
  if (ea === TARGET) return { ok: true, message: `Conseguido: con una energía de activación de 55 kJ/mol, k se multiplica por ${num(r, 2)} entre 25 °C y 35 °C. Es la vieja regla de que la velocidad se duplica cada 10 °C: vale para muchas reacciones porque su energía de activación ronda ese valor.` };
  return { ok: false, message: `Con ${ea} kJ/mol, k se multiplica por ${num(r, 2)}: ${r < 2 ? "se queda corta. Una barrera más alta hace la reacción más sensible a la temperatura." : "más del doble. Baja la barrera."}` };
}

/** Perfil de energía: reactivos en yR, barrera `ea` y variación `dh` (unidades de dibujo). */
export function profilePath(yR: number, ea: number, dh: number, x0 = 60, x1 = 420) {
  const peak = yR - ea;
  const yP = yR - dh;
  const w = (x1 - x0) / 6;
  return `M${x0},${yR} H${x0 + w} C${x0 + 2 * w},${yR} ${x0 + 2.3 * w},${peak} ${x0 + 3 * w},${peak} C${x0 + 3.7 * w},${peak} ${x0 + 4 * w},${yP} ${x0 + 5 * w},${yP} H${x1}`;
}

/** Fracción relativa de moléculas con energía E a temperatura T (forma de Maxwell-Boltzmann). */
const mb = (e: number, t: number) => Math.round((e / t ** 1.5) * Math.exp(-e / t) * 26000) / 10;

export default function L22Arrhenius() {
  const [state, setState] = useNotebookState("qui2b-22", INITIAL, validate);
  const result = state.checked ? checkDoubling(state.ea) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;
  const r = rateRatio(state.ea);

  const pages: NotebookPage[] = [
    {
      title: "La barrera de energía",
      beats: 3,
      tutor: {
        say: ["Para reaccionar, las moléculas deben chocar con orientación adecuada y con energía suficiente."],
        doubts: [{ id: "complejo", label: "¿Qué es el complejo activado?", message: "La disposición de átomos de máxima energía, a medio camino: los enlaces viejos se están rompiendo y los nuevos formando. Dura un instante y no se puede aislar." }],
      },
    },
    {
      title: "La ecuación de Arrhenius",
      beats: 3,
      tutor: {
        say: ["Al subir la temperatura, la fracción de choques con energía suficiente crece muchísimo."],
        doubts: [{ id: "A", label: "¿Qué es A?", message: "El factor de frecuencia: tiene en cuenta cuántos choques hay y qué fracción tienen buena orientación. Tiene las mismas unidades que k." }],
      },
    },
    {
      title: "La regla de los 10 °C",
      done: solved,
      tutor: {
        say: ["Ajusta la energía de activación para que la constante de velocidad se duplique al pasar de 25 °C a 35 °C."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cuanto mayor es la energía de activación, más crece k con la temperatura. Busca el valor que da un factor más cercano a 2." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-22" title="Energía de activación y Arrhenius" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; teoría de colisiones">La barrera de energía</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>No todos los choques son eficaces. Hay que superar una barrera: la <strong>energía de activación</strong>, <em>E</em><sub>a</sub>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En la cima está el <strong>complejo activado</strong>.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">ΔH es la diferencia entre productos y reactivos; no dice nada de la velocidad. Una reacción muy exotérmica puede ser lentísima si la barrera es alta.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Perfil de energía de una reacción exotérmica">
                    <line x1={50} y1={30} x2={50} y2={280} stroke={C.muted} />
                    <text x={56} y={28} fontSize={10} fill={C.muted}>energía</text>
                    <path d={profilePath(180, 130, -60)} fill="none" stroke={C.point} strokeWidth={2.4} />
                    <text x={80} y={172} fontSize={11} fill={C.ink}>reactivos</text>
                    <text x={420} y={258} textAnchor="end" fontSize={11} fill={C.ink}>productos</text>
                    <path d="M150,180 V56 m-5,8 l5,-8 l5,8" fill="none" stroke={C.curve} strokeWidth={2} />
                    <text x={140} y={120} textAnchor="end" fontSize={12} fill={C.curve}>{hsub("Eₐ")}</text>
                    {beat >= 1 && (
                      <g>
                        <circle cx={240} cy={50} r={5} fill={C.curve} />
                        <text x={250} y={40} fontSize={11} fill={C.curve}>complejo activado</text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <line x1={300} y1={180} x2={420} y2={180} stroke={C.muted} strokeDasharray="3 3" />
                        <path d="M380,180 V232 m-5,-8 l5,8 l5,-8" fill="none" stroke={C.secant} strokeWidth={2} />
                        <text x={388} y={210} fontSize={12} fill={C.secant}>ΔH</text>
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
              <PageHeading eyebrow="Demostrar; temperatura y velocidad">La ecuación de Arrhenius</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="k = A\,e^{-E_a/RT}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al subir T, la curva de energías de las moléculas se ensancha y muchas más superan <em>E</em><sub>a</sub>.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con dos temperaturas, A se elimina:</p>
                    <Formula tex="\ln\dfrac{k_2}{k_1} = \dfrac{E_a}{R}\left(\dfrac{1}{T_1} - \dfrac{1}{T_2}\right)" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Distribución de energías de las moléculas a dos temperaturas">
                    <line x1={50} y1={260} x2={440} y2={260} stroke={C.muted} />
                    <text x={440} y={278} textAnchor="end" fontSize={10} fill={C.muted}>energía</text>
                    <line x1={300} y1={40} x2={300} y2={260} stroke={C.curve} strokeDasharray="4 3" />
                    <text x={306} y={50} fontSize={12} fill={C.curve}>{hsub("Eₐ")}</text>
                    <path d={Array.from({ length: 78 }, (_, i) => `${i ? "L" : "M"}${50 + i * 5},${260 - mb(i * 5 + 1, 60)}`).join(" ")} fill="none" stroke={C.secant} strokeWidth={2.2} />
                    <path d={`M300,260 ${Array.from({ length: 29 }, (_, i) => `L${300 + i * 5},${260 - mb(250 + i * 5 + 1, 60)}`).join(" ")} L440,260 Z`} fill={`${C.secant}55`} />
                    <text x={120} y={70} fontSize={11} fill={C.secant}>T baja</text>
                    {beat >= 1 && (
                      <g>
                        <path d={Array.from({ length: 78 }, (_, i) => `${i ? "L" : "M"}${50 + i * 5},${260 - mb(i * 5 + 1, 90)}`).join(" ")} fill="none" stroke={C.curve} strokeWidth={2.2} />
                        <path d={`M300,260 ${Array.from({ length: 29 }, (_, i) => `L${300 + i * 5},${260 - mb(250 + i * 5 + 1, 90)}`).join(" ")} L440,260 Z`} fill={`${C.curve}44`} />
                        <text x={200} y={110} fontSize={11} fill={C.curve}>T alta</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">La regla de los 10 °C</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una regla práctica dice que muchas reacciones van el doble de rápido con 10 °C más. Ajusta la energía de activación para que k se duplique al pasar de 25 °C a 35 °C.</p>
                <p className="nb-caption">Arrastra el punto de la escala; la barrera y las dos constantes cambian a la vez.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: energía de activación que duplica la velocidad">
                  <path d={profilePath(200, state.ea * 1.6, -30, 40, 260)} fill="none" stroke={color} strokeWidth={2.4} />
                  <path d={`M95,200 V${206 - state.ea * 1.6} m-5,8 l5,-8 l5,8`} fill="none" stroke={C.curve} strokeWidth={1.8} />
                  <text x={88} y={200 - state.ea * 0.8} textAnchor="end" fontSize={11} fill={C.curve}>{hsub("Eₐ")}</text>
                  <line x1={300} y1={230} x2={450} y2={230} stroke={C.muted} />
                  <rect x={315} y={190} width={50} height={40} fill={`${C.secant}88`} />
                  <rect x={385} y={230 - Math.min(r, 5) * 40} width={50} height={Math.min(r, 5) * 40} fill={`${color}88`} />
                  <line x1={300} y1={150} x2={450} y2={150} stroke={C.muted} strokeDasharray="3 3" />
                  <text x={452} y={146} textAnchor="end" fontSize={10} fill={C.muted}>doble</text>
                  <text x={340} y={246} textAnchor="middle" fontSize={11} fill={C.ink}>k a 25 °C</text>
                  <text x={410} y={246} textAnchor="middle" fontSize={11} fill={C.ink}>k a 35 °C</text>
                  <text x={450} y={30} textAnchor="end" fontSize={14} fill={color}>{`× ${num(r, 2)}`}</text>
                  <Scale x0={180} y={292} width={180} min={20} max={100} step={5} value={state.ea} label="Eₐ" unit="kJ/mol" color={C.point} onChange={(v) => setState((s) => (s.ea === v ? s : { ea: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

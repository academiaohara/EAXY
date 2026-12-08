"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";

/** Física y Química 4.º ESO · 11 Calor y energía térmica · 3. Transmisión del calor y dilatación. */

/** Reto: tramo de puente de acero de 100 m (α = 12 · 10⁻⁶ K⁻¹) que se calienta 50 °C. ¿Qué junta hay que dejar? ΔL = 60 mm. */
export const ALPHA = 12e-6;
export const LENGTH = 100;
export const DT = 50;

type State = { gap: number; checked: boolean };
const INITIAL: State = { gap: 20, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.gap === "number" && Number.isInteger(s.gap / 10) && s.gap >= 0 && s.gap <= 100;
  return { gap: ok ? (s.gap as number) : 20, checked: s.checked === true };
};

/** Alargamiento (mm) de una barra: ΔL = α · L₀ · ΔT, redondeado a milésimas. */
export const expansion = (L = LENGTH, dT = DT, alpha = ALPHA) => Math.round(alpha * L * dT * 1000 * 1000) / 1000;

export function checkJoint(gap: number) {
  const dl = expansion();
  if (gap === dl) return { ok: true, message: "Conseguido: ΔL = 12 · 10⁻⁶ · 100 · 50 = 0,06 m = 60 mm. En verano el tramo cierra justo la junta." };
  if (gap < dl) return { ok: false, message: `Con ${gap} mm de junta, el tramo, que se alarga 60 mm, choca con el siguiente y se deforma.` };
  return { ok: false, message: `Con ${gap} mm de junta sobra hueco: el tramo solo se alarga 60 mm y queda una ranura de ${gap - dl} mm.` };
}

/** 1 mm = 2 px en la escena del reto. */
const MM = 2;

export default function L49Dilatacion() {
  const [state, setState] = useNotebookState("fq4-49", INITIAL, validate);
  const result = state.checked ? checkJoint(state.gap) : null;
  const solved = result?.ok === true;
  const dl = expansion();
  const edge = 200;
  const next = edge + state.gap * MM;

  const pages: NotebookPage[] = [
    {
      title: "Cómo viaja el calor",
      beats: 3,
      tutor: {
        say: ["El calor pasa de un sitio a otro de tres formas: conducción, convección y radiación."],
        doubts: [{ id: "vacio", label: "¿Cuál funciona en el vacío?", message: "Solo la radiación: así nos llega el calor del Sol." }],
      },
    },
    {
      title: "Dilatación",
      beats: 2,
      tutor: {
        say: ["Al calentarse, las partículas vibran más y se separan: el cuerpo se alarga."],
        doubts: [{ id: "agua", label: "¿Todo se dilata al calentarse?", message: "Casi todo. El agua entre 0 y 4 °C se contrae: por eso el hielo flota y los lagos se congelan por arriba." }],
      },
    },
    {
      title: "Deja la junta",
      done: solved,
      tutor: {
        say: ["Un tramo de puente de acero mide 100 m. Entre el invierno y el verano se calienta 50 °C. Ajusta la junta de dilatación."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "ΔL = α · L₀ · ΔT = 12 · 10⁻⁶ · 100 · 50, en metros. Pásalo a milímetros." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-49" title="Transmisión del calor y dilatación" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · conducción, convección, radiación">Cómo viaja el calor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Conducción: por contacto, en los sólidos. Los metales conducen bien; la madera y el plástico, mal.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Convección: en líquidos y gases. El fluido caliente sube y el frío baja.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Radiación: ondas infrarrojas, sin necesidad de materia.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres formas de transmitir el calor">
                    <rect x={40} y={200} width={120} height={14} fill="#9aa3ad" stroke={C.ink} />
                    <path d="M40,230 q10,-14 20,0 q10,-14 20,0" fill="none" stroke={C.derivative} strokeWidth={2} />
                    <Arrow x1={60} y1={186} x2={150} y2={186} color={C.derivative} />
                    {beat >= 1 && (
                      <g>
                        <path d="M190,120 V240 H290 V120" fill="none" stroke={C.ink} strokeWidth={2} />
                        <path d="M220,225 V150 M260,150 V225" fill="none" stroke={C.secant} strokeWidth={2} />
                        <Arrow x1={220} y1={200} x2={220} y2={150} color={C.derivative} />
                        <Arrow x1={260} y1={150} x2={260} y2={200} color={C.curve} />
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <circle cx={380} cy={90} r={26} fill="#f5c54266" stroke="#e0a400" />
                        <path d="M380,126 q6,10 0,20 q-6,10 0,20 q6,10 0,20 q-6,10 0,20" fill="none" stroke="#e0a400" strokeWidth={2} />
                        <rect x={350} y={220} width={60} height={20} fill={`${C.curve}33`} stroke={C.ink} />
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
              <PageHeading eyebrow="Explicar · ΔL = α L₀ ΔT">Dilatación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\Delta L = \alpha \cdot L_0 \cdot \Delta T" />
                    <p>En los metales, α es del orden de 10⁻⁵ K⁻¹.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por eso los puentes, las vías y las aceras llevan juntas de dilatación.</p>
                    <Note tone="blue">Sin junta, el material se dobla o se agrieta.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barra que se alarga al calentarse">
                    <rect x={80} y={120} width={260} height={24} fill="#9aa3ad" stroke={C.ink} />
                    <rect x={80} y={180} width={beat >= 1 ? 300 : 260} height={24} fill={`${C.derivative}55`} stroke={C.derivative} />
                    <line x1={340} x2={340} y1={110} y2={214} stroke={C.muted} strokeDasharray="4 4" />
                    {beat >= 1 && <Arrow x1={340} y1={232} x2={380} y2={232} color={C.derivative} label="ΔL" />}
                    <text x={70} y={137} textAnchor="end" fontSize={12} fill={C.muted}>
                      frío
                    </text>
                    <text x={70} y={197} textAnchor="end" fontSize={12} fill={C.derivative}>
                      caliente
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Deja la junta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un tramo de puente de acero mide 100 m (α = 12 · 10⁻⁶ K⁻¹). Del invierno al verano se calienta 50 °C. ¿Qué junta hay que dejar para que, en verano, el tramo llegue justo al siguiente?</p>
                <p className="nb-caption">Arrastra el punto de la escala de la junta (dibujada ampliada). Al comprobar, aparece el tramo en verano.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: junta de dilatación de un puente">
                  <text x={50} y={86} fontSize={12} fill={C.muted}>
                    invierno
                  </text>
                  <rect x={40} y={100} width={edge - 40} height={30} fill="#9aa3ad" stroke={C.ink} />
                  <rect x={next} y={100} width={440 - next} height={30} fill="#9aa3ad" stroke={C.ink} />
                  {state.checked && (
                    <g>
                      <text x={50} y={176} fontSize={12} fill={C.derivative}>
                        verano (+50 °C)
                      </text>
                      <rect x={40} y={190} width={edge - 40 + dl * MM} height={30} fill={`${C.derivative}55`} stroke={C.derivative} />
                      <rect x={next} y={190} width={440 - next} height={30} fill="#9aa3ad" stroke={solved ? C.tangent : C.ink} />
                      {state.gap < dl && <path d={`M${next - 6},184 l12,42 M${next + 6},184 l-12,42`} stroke={C.derivative} strokeWidth={2.5} />}
                    </g>
                  )}
                  <Scale x0={110} y={280} width={240} min={0} max={100} step={10} value={state.gap} label="junta" unit="mm" color={C.point} onChange={(gap) => setState((s) => (s.gap === gap ? s : { gap, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

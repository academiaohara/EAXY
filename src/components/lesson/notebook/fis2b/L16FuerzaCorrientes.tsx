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

/** Física 2.º Bachillerato · 3 Campo magnético · 5. Fuerza entre corrientes. */

/** Reto: dos hilos paralelos con 10 A en el mismo sentido.
 *  F / L = μ₀·I₁·I₂ / (2π·d) = 2 · 10⁻⁵ / d → para 1 · 10⁻⁴ N/m, d = 0,2 m = 20 cm. */
export const D_MIN = 5;
export const D_MAX = 40;
export const D_STEP = 5;

type State = { d: number; checked: boolean };
const INITIAL: State = { d: D_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.d === "number" && Number.isInteger(s.d / D_STEP) && s.d >= D_MIN && s.d <= D_MAX;
  return { d: ok ? (s.d as number) : D_MIN, checked: s.checked === true };
};

/** Fuerza por metro (en 10⁻⁴ N/m) con los hilos a d cm. */
export const forcePerMetre = (dcm: number) => round6(20 / dcm);

export function checkForce(dcm: number) {
  const f = forcePerMetre(dcm);
  if (f === 1)
    return { ok: true, message: "Conseguido: a 20 cm, F / L = 2 · 10⁻⁷ · 10 · 10 / 0,2 = 1 · 10⁻⁴ N/m. Como las corrientes van en el mismo sentido, los hilos se atraen." };
  const t = `${plainRelation(f).startsWith("=") ? "" : "unos "}${num(f)}`;
  return { ok: false, message: f > 1 ? `A ${dcm} cm la fuerza es de ${t} · 10⁻⁴ N/m, demasiado grande: sepáralos.` : `A ${dcm} cm la fuerza es de ${t} · 10⁻⁴ N/m, demasiado pequeña: acércalos.` };
}

/** Dibujo del reto: 1 cm = 8 px, centrado en x = 240. */
const CX = 240;
const PX = 8;

export default function L16FuerzaCorrientes() {
  const [state, setState] = useNotebookState("fis2b-16", INITIAL, validate);
  const result = state.checked ? checkForce(state.d) : null;
  const solved = result?.ok === true;
  const f = forcePerMetre(state.d);
  const x1 = CX - (state.d * PX) / 2;
  const x2 = CX + (state.d * PX) / 2;
  const color = solved ? C.tangent : C.point;
  const len = 30 * f;

  const pages: NotebookPage[] = [
    {
      title: "Corrientes paralelas",
      beats: 3,
      tutor: {
        say: ["Cada hilo está en el campo del otro, así que cada uno sufre una fuerza I·L × B."],
        doubts: [{ id: "tercera", label: "¿Las dos fuerzas son iguales?", message: "Sí, aunque las corrientes sean distintas: el producto I₁·I₂ es el mismo para los dos. Es un par de acción y reacción." }],
      },
    },
    {
      title: "El amperio",
      beats: 2,
      tutor: {
        say: ["La fuerza entre corrientes sirvió durante décadas para definir el amperio."],
        doubts: [{ id: "2019", label: "¿Y ahora cómo se define?", message: "Desde 2019, fijando el valor exacto de la carga elemental, e = 1,602176634 · 10⁻¹⁹ C. Un amperio es el flujo de 1/e cargas elementales por segundo." }],
      },
    },
    {
      title: "Separa los hilos",
      done: solved,
      tutor: {
        say: ["Elige la separación de los hilos para que la fuerza por metro sea 1 · 10⁻⁴ N/m."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "F / L = 2 · 10⁻⁷ · I₁ · I₂ / d. Con 10 A en cada uno, despeja d." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-16" title="Fuerza entre corrientes" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; F / L = μ₀·I₁·I₂ / (2π·d)">Corrientes paralelas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El hilo 1 crea en el hilo 2 un campo B₁ = μ₀·I₁ / (2π·d). Sobre cada metro del hilo 2 actúa I₂·B₁:</p>
                    <Formula tex="\dfrac{F}{L} = \dfrac{\mu_0\,I_1\,I_2}{2\pi\,d}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Corrientes en el mismo sentido se atraen.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Corrientes en sentidos opuestos se repelen.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pares de hilos que se atraen o se repelen">
                    {beat >= 1 && (
                      <g>
                        <line x1={80} y1={40} x2={80} y2={260} stroke={C.point} strokeWidth={3} />
                        <line x1={180} y1={40} x2={180} y2={260} stroke={C.point} strokeWidth={3} />
                        <Arrow x1={60} y1={200} x2={60} y2={120} color={C.point} label="I" labelSide="left" width={1.5} />
                        <Arrow x1={200} y1={200} x2={200} y2={120} color={C.point} label="I" labelSide="right" width={1.5} />
                        <Arrow x1={86} y1={150} x2={120} y2={150} color={C.derivative} width={2.5} />
                        <Arrow x1={174} y1={150} x2={140} y2={150} color={C.derivative} width={2.5} />
                        <text x={130} y={290} textAnchor="middle" fontSize={12} fill={C.derivative}>se atraen</text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <line x1={300} y1={40} x2={300} y2={260} stroke={C.point} strokeWidth={3} />
                        <line x1={400} y1={40} x2={400} y2={260} stroke={C.point} strokeWidth={3} />
                        <Arrow x1={320} y1={200} x2={320} y2={120} color={C.point} label="I" labelSide="right" width={1.5} />
                        <Arrow x1={380} y1={120} x2={380} y2={200} color={C.point} label="I" labelSide="left" width={1.5} />
                        <Arrow x1={294} y1={150} x2={260} y2={150} color={C.curve} width={2.5} />
                        <Arrow x1={406} y1={150} x2={440} y2={150} color={C.curve} width={2.5} />
                        <text x={350} y={290} textAnchor="middle" fontSize={12} fill={C.curve}>se repelen</text>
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
              <PageHeading eyebrow="Explicar; definición histórica">El amperio</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Hasta 2019, 1 A era la corriente que, en dos hilos paralelos separados 1 m en el vacío, produce una fuerza de 2 · 10⁻⁷ N por metro.</p>
                    <Formula tex="\dfrac{F}{L} = \dfrac{4\pi\cdot 10^{-7}\cdot 1\cdot 1}{2\pi\cdot 1} = 2\cdot 10^{-7}\ \mathrm{N/m}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Hoy se define fijando la carga del electrón, pero la fórmula sigue siendo la misma.</p>
                    <Note tone="blue">El valor 2 · 10⁻⁷ es μ₀ / 2π: por eso μ₀ tenía exactamente 4π · 10⁻⁷.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos hilos separados un metro">
                    <line x1={140} y1={40} x2={140} y2={260} stroke={C.point} strokeWidth={3} />
                    <line x1={340} y1={40} x2={340} y2={260} stroke={C.point} strokeWidth={3} />
                    <line x1={140} y1={280} x2={340} y2={280} stroke={C.muted} />
                    <text x={240} y={300} textAnchor="middle" fontSize={12} fill={C.muted}>1 m</text>
                    <text x={120} y={150} textAnchor="end" fontSize={12} fill={C.point}>1 A</text>
                    <text x={360} y={150} fontSize={12} fill={C.point}>1 A</text>
                    <Arrow x1={146} y1={160} x2={200} y2={160} color={C.derivative} width={2.5} />
                    <Arrow x1={334} y1={160} x2={280} y2={160} color={C.derivative} width={2.5} />
                    <text x={240} y={130} textAnchor="middle" fontSize={12} fill={C.derivative}>2 · 10⁻⁷ N por metro</text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Separa los hilos</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Dos hilos paralelos llevan 10 A cada uno, en el mismo sentido. Elige su separación para que se atraigan con 1 · 10⁻⁴ N por metro.</p>
                <p className="nb-caption">Arrastra el punto de la escala de separación. Las flechas son las fuerzas entre los hilos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: separación de dos hilos para la fuerza pedida">
                  <line x1={x1} y1={40} x2={x1} y2={240} stroke={color} strokeWidth={3} />
                  <line x1={x2} y1={40} x2={x2} y2={240} stroke={color} strokeWidth={3} />
                  <Arrow x1={x1 - 14} y1={220} x2={x1 - 14} y2={170} color={C.point} label="10 A" labelSide="left" width={1.5} />
                  <Arrow x1={x2 + 14} y1={220} x2={x2 + 14} y2={170} color={C.point} label="10 A" labelSide="right" width={1.5} />
                  <Arrow x1={x1 - 6 - len} y1={120} x2={x1 - 6} y2={120} color={C.derivative} width={2.5} />
                  <Arrow x1={x2 + 6 + len} y1={120} x2={x2 + 6} y2={120} color={C.derivative} width={2.5} />
                  <line x1={x1} y1={260} x2={x2} y2={260} stroke={C.muted} />
                  <text x={CX} y={276} textAnchor="middle" fontSize={11} fill={C.muted}>{`${state.d} cm`}</text>
                  <text x={460} y={24} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>{`F / L ${plainRelation(f)} · 10⁻⁴ N/m`}</text>
                  <Scale x0={180} y={300} width={180} min={D_MIN} max={D_MAX} step={D_STEP} value={state.d} label="separación" unit="cm" color={C.point} onChange={(n) => setState((s) => (s.d === n ? s : { d: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

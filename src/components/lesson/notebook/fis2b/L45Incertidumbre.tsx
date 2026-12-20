"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { C } from "../kit";
import { curvePath } from "./ondas";

/** Física 2.º Bachillerato · 9 Física cuántica · 4. Principio de incertidumbre.
 *  Lección de explicación: no lleva reto. */

/** Rendija de anchura w (px) en x = 200; el haz se abre más cuanto más estrecha es. */
function Slit({ y, w, spread }: { y: number; w: number; spread: number }) {
  return (
    <g>
      <line x1={40} y1={y - w / 2} x2={200} y2={y - w / 2} stroke={C.secant} strokeWidth={1.5} />
      <line x1={40} y1={y + w / 2} x2={200} y2={y + w / 2} stroke={C.secant} strokeWidth={1.5} />
      <line x1={200} y1={y - 60} x2={200} y2={y - w / 2} stroke={C.ink} strokeWidth={4} />
      <line x1={200} y1={y + w / 2} x2={200} y2={y + 60} stroke={C.ink} strokeWidth={4} />
      <path d={`M200,${y - w / 2} L400,${y - w / 2 - spread} L400,${y + w / 2 + spread} L200,${y + w / 2} Z`} fill={`${C.secant}33`} stroke="none" />
      <line x1={420} y1={y - 60} x2={420} y2={y + 60} stroke={C.muted} strokeWidth={3} />
    </g>
  );
}

export default function L45Incertidumbre() {
  const pages: NotebookPage[] = [
    {
      title: "Posición y momento",
      beats: 3,
      tutor: {
        say: ["Heisenberg (1927): hay pares de magnitudes que no se pueden conocer a la vez con precisión arbitraria."],
        doubts: [{ id: "aparato", label: "¿Es un problema de los aparatos?", message: "No. Aunque los aparatos fueran perfectos, la incertidumbre seguiría ahí: es una propiedad de la naturaleza, consecuencia de que las partículas tienen onda." }],
      },
    },
    {
      title: "Energía y tiempo",
      beats: 3,
      tutor: {
        say: ["La misma idea vale para la energía de un estado y el tiempo que dura."],
        doubts: [{ id: "orbita", label: "¿Por qué no hay órbitas en el átomo?", message: "Una órbita exige saber a la vez dónde está el electrón y con qué velocidad. La incertidumbre lo impide: solo se puede dar la probabilidad de encontrarlo en cada sitio, el orbital." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-45" title="Principio de incertidumbre" level="Física; 2.º Bachillerato" pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; Δx·Δp ≥ h / 4π">Posición y momento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un haz de electrones pasa por una rendija ancha: la posición vertical de cada electrón se conoce mal, pero el haz sigue recto.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si se estrecha la rendija para saber mejor dónde pasa, la difracción abre el haz: el momento vertical se vuelve incierto.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\Delta x\cdot\Delta p \ge \dfrac{h}{4\pi}" />
                    <Note tone="blue">h / 4π ≈ 5·10⁻³⁵ J·s: insignificante para un balón, decisivo para un electrón.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rendija ancha con haz recto y rendija estrecha con haz abierto">
                    <Slit y={80} w={60} spread={4} />
                    <text x={120} y={30} textAnchor="middle" fontSize={11} fill={C.ink}>Δx grande; Δp pequeño</text>
                    {beat >= 1 && (
                      <g>
                        <Slit y={230} w={10} spread={45} />
                        <text x={120} y={290} textAnchor="middle" fontSize={11} fill={C.ink}>Δx pequeño; Δp grande</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar; ΔE·Δt ≥ h / 4π">Energía y tiempo</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>Un estado que dura poco tiempo no tiene una energía bien definida:</p>
                  <Formula tex="\Delta E\cdot\Delta t \ge \dfrac{h}{4\pi}" />
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>Por eso las líneas de un espectro tienen anchura: un nivel excitado que se vacía deprisa da una línea ancha; uno que dura más, una línea fina.</p>
                </Reveal>
                <Reveal at={2} beat={beat}>
                  <p>En el átomo desaparecen las órbitas de Bohr: el electrón se describe con orbitales, zonas donde es probable encontrarlo.</p>
                </Reveal>
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Línea espectral fina de un estado de vida larga y línea ancha de uno de vida corta">
                  <line x1={40} y1={260} x2={440} y2={260} stroke={C.muted} />
                  <text x={440} y={280} textAnchor="end" fontSize={11} fill={C.muted}>energía del fotón</text>
                  {beat >= 1 && (
                    <g>
                      <path d={curvePath((x) => 1 / (1 + ((x - 140) / 6) ** 2), 50, 230, (x) => x, (v) => 260 - 190 * v)} fill="none" stroke={C.secant} strokeWidth={2.5} />
                      <text x={140} y={52} textAnchor="middle" fontSize={11} fill={C.secant}>Δt largo: línea fina</text>
                      <path d={curvePath((x) => 1 / (1 + ((x - 340) / 30) ** 2), 250, 440, (x) => x, (v) => 260 - 120 * v)} fill="none" stroke={C.curve} strokeWidth={2.5} />
                      <text x={340} y={122} textAnchor="middle" fontSize={11} fill={C.curve}>Δt corto: línea ancha</text>
                    </g>
                  )}
                  {beat >= 2 && (
                    <g>
                      {Array.from({ length: 160 }, (_, i) => {
                        const a = (i * 137.508 * Math.PI) / 180;
                        const r = Math.min(34, 11 * Math.sqrt(-2 * Math.log(1 - (i + 0.5) / 160)));
                        return <circle key={i} cx={410 + r * Math.cos(a)} cy={58 + r * Math.sin(a)} r={1.4} fill={C.point} opacity={0.7} />;
                      })}
                      <circle cx={410} cy={58} r={3} fill={C.ink} />
                      <text x={410} y={108} textAnchor="middle" fontSize={11} fill={C.point}>orbital: nube de probabilidad</text>
                    </g>
                  )}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

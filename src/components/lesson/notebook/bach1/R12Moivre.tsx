"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { AngleArc } from "../naturales-1eso/geo";
import { CX, CY, ComplexPlane, PolarHandle, ZPoint, fromPolar } from "./complejos-dibujo";
import { checkCuadradoPolar, norm, polar, type Polar } from "./complejos";

export { checkCuadradoPolar };

type State = { p: Polar; checked: boolean };
const INITIAL: State = { p: [1, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const p: Polar =
    Array.isArray(s.p) && s.p.length === 2 ? [Math.round(num(s.p[0], 1, 1, 5)), norm(Math.round(num(s.p[1], 0, -720, 720) / 15) * 15)] : INITIAL.p;
  return { p, checked: s.checked === true };
};

/** Complejo en forma polar con su arco de argumento. */
function PolarPoint({ p, color, name, arcR = 24 }: { p: Polar; color: string; name?: string; arcR?: number }) {
  return (
    <g pointerEvents="none">
      <AngleArc x={CX} y={CY} from={0} to={norm(p[1]) || 0.001} r={arcR} color={color} />
      <ZPoint z={fromPolar(p)} name={name ?? polar(p)} color={color} vector />
    </g>
  );
}

export default function R12Moivre() {
  const [state, setState] = useNotebookState("n1b-12", INITIAL, validate);
  const result = state.checked ? checkCuadradoPolar(state.p) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Producto en forma polar",
      beats: 3,
      tutor: {
        say: ["Al multiplicar dos complejos, los módulos se multiplican y los argumentos se suman."],
        doubts: [{ id: "por-que", label: "¿Por qué se suman los ángulos?", message: "Sale de las fórmulas del coseno y del seno de una suma al multiplicar en forma trigonométrica." }],
      },
    },
    {
      title: "Cociente e inverso",
      beats: 3,
      tutor: {
        say: ["Al dividir, los módulos se dividen y los argumentos se restan."],
        doubts: [{ id: "negativo", label: "¿Y si sale un ángulo negativo?", message: "Se le suman 360°: −60° y 300° son el mismo argumento." }],
      },
    },
    {
      title: "Potencias: fórmula de Moivre",
      beats: 3,
      tutor: {
        say: ["Elevar a n es multiplicar n veces: el módulo se eleva a n y el argumento se multiplica por n."],
        doubts: [{ id: "binomica", label: "¿No es más fácil en binómica?", message: "Para (1 + i)⁸ habría que desarrollar ocho factores; en polar es una línea." }],
      },
    },
    {
      title: "Reto: z² con z = 2₆₀°",
      done: solved,
      tutor: {
        say: ["Coloca z² sabiendo que z = 2₆₀°. El punto salta de 15° en 15° y el módulo de 1 en 1."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Módulo: 2². Argumento: 2 · 60°." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-12" title="Producto, cociente, potencias y Moivre" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · multiplicar">Producto en forma polar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="2_{30^\circ} \cdot 2_{45^\circ}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="= (2 \cdot 2)_{30^\circ + 45^\circ} = 4_{75^\circ}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="r_\alpha \cdot s_\beta = (r s)_{\alpha + \beta}" />
                    <Note tone="green">Multiplicar por un complejo es girar y estirar.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Producto en forma polar">
                    <ComplexPlane polarGrid>
                      <PolarPoint p={[2, 30]} color={C.curve} />
                      <PolarPoint p={[2, 45]} color={C.secant} arcR={34} name="" />
                      {beat >= 1 && <PolarPoint p={[4, 75]} color={C.point} arcR={44} />}
                    </ComplexPlane>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · dividir">Cociente e inverso</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">2 : (1 + √3 i)</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="2 = 2_{0^\circ} \qquad 1 + \sqrt{3}\,i = 2_{60^\circ}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{2_{0^\circ}}{2_{60^\circ}} = 1_{-60^\circ} = 1_{300^\circ}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="1_{300^\circ} = \dfrac{1}{2} - \dfrac{\sqrt{3}}{2}\,i" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cociente en forma polar">
                    <ComplexPlane polarGrid>
                      <ZPoint z={[2, 0]} name="2" color={C.curve} vector />
                      <PolarPoint p={[2, 60]} color={C.secant} />
                      {beat >= 1 && <PolarPoint p={[1, 300]} color={C.point} arcR={14} />}
                    </ComplexPlane>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · potencias">Potencias: fórmula de Moivre</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="(r_\alpha)^n = (r^n)_{n\alpha}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="1 + i = \sqrt{2}_{\,45^\circ}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="(1 + i)^8 = (\sqrt{2}^{\,8})_{360^\circ} = 16_{0^\circ} = 16" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Potencias de 1 + i girando 45 grados">
                    <ComplexPlane polarGrid>
                      {[1, 2, 3, 4].map((n) => (beat >= 1 || n === 1 ? <PolarPoint key={n} p={[Math.SQRT2 ** n, 45 * n]} color={[C.curve, C.secant, C.tangent, C.point][n - 1]} name={`(1 + i)${["", "²", "³", "⁴"][n - 1]}`} arcR={10 + 8 * n} /> : null))}
                    </ComplexPlane>
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">z² con z = 2₆₀°</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra el punto (o usa ↑↓ para el módulo y ←→ para girar) hasta <strong>z²</strong>, con z = 2₆₀°.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: z al cuadrado en forma polar" data-notebook-interactive="true">
                  <ComplexPlane polarGrid>
                    <PolarPoint p={[2, 60]} color={C.curve} name="z = 2₆₀°" arcR={18} />
                    <PolarPoint p={state.p} color={ink} arcR={30} />
                    <PolarHandle p={state.p} label="Punto z²" color={ink} onChange={(p) => setState(() => ({ p, checked: false }))} />
                  </ComplexPlane>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

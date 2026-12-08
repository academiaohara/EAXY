"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { ComplexPlane, PolarHandle, ZPoint, fromPolar, zx, zy } from "./complejos-dibujo";
import { checkRaicesCubicas, norm, polar, type Polar } from "./complejos";

export { checkRaicesCubicas };

type State = { roots: Polar[]; checked: boolean };
const INITIAL: State = {
  roots: [
    [1, 0],
    [1, 90],
    [1, 180],
  ],
  checked: false,
};
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const roots = INITIAL.roots.map((fb, i): Polar => {
    const p = s.roots?.[i];
    return Array.isArray(p) && p.length === 2 ? [Math.round(num(p[0], fb[0], 1, 5)), norm(Math.round(num(p[1], fb[1], -720, 720) / 15) * 15)] : fb;
  });
  return { roots, checked: s.checked === true };
};

const COLORS = [C.point, C.secant, C.curve];

/** Polígono que une las raíces, en el orden de sus argumentos. */
function RootPolygon({ roots, color }: { roots: Polar[]; color: string }) {
  const pts = [...roots]
    .sort((p, q) => norm(p[1]) - norm(q[1]))
    .map(fromPolar)
    .map(([a, b]) => `${zx(a)},${zy(b)}`)
    .join(" ");
  return <polygon points={pts} fill={`${color}14`} stroke={color} strokeDasharray="5 4" pointerEvents="none" />;
}

export default function R13RaicesComplejas() {
  const [state, setState] = useNotebookState("n1b-13", INITIAL, validate);
  const result = state.checked ? checkRaicesCubicas(state.roots) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Un complejo tiene n raíces n-ésimas",
      beats: 3,
      tutor: {
        say: ["Un complejo no nulo tiene exactamente n raíces n-ésimas, todas con el mismo módulo."],
        doubts: [{ id: "reales", label: "¿Y la raíz cúbica de 8 no es solo 2?", message: "En los reales sí; en los complejos hay otras dos, fuera del eje real." }],
      },
    },
    {
      title: "La fórmula de las raíces",
      beats: 3,
      tutor: {
        say: ["Módulo: la raíz n-ésima del módulo. Argumentos: (α + 360° · k) / n, con k = 0, 1, …, n − 1."],
        doubts: [{ id: "k", label: "¿Por qué hasta n − 1?", message: "Con k = n se vuelve a la primera raíz: el ángulo ha dado una vuelta entera." }],
      },
    },
    {
      title: "Ejemplo: la raíz cúbica de −1",
      beats: 3,
      tutor: {
        say: ["−1 = 1₁₈₀°. Sus raíces cúbicas tienen módulo 1 y argumentos 60°, 180° y 300°."],
        doubts: [{ id: "poligono", label: "¿Por qué forman un triángulo?", message: "Están a la misma distancia del origen y separadas 120°: vértices de un polígono regular." }],
      },
    },
    {
      title: "Reto: las raíces cúbicas de 8",
      done: solved,
      tutor: {
        say: ["Coloca las tres raíces cúbicas de 8. Cada punto se mueve de 15° en 15° y su módulo de 1 en 1."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "8 = 8₀°. Módulo ∛8 = 2; argumentos 0°, 0° + 120° y 0° + 240°." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-13" title="Raíces de un complejo" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · cuántas raíces">Un complejo tiene n raíces n-ésimas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Las raíces cuartas de 16:</p>
                  <Reveal at={0} beat={beat}>
                    <p>2 y −2, como en los reales…</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>…y también 2i y −2i: (2i)⁴ = 16i⁴ = 16.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Las cuatro tienen módulo 2 y forman un cuadrado.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Las cuatro raíces cuartas de 16">
                    <ComplexPlane polarGrid>
                      {beat >= 2 && (
                        <RootPolygon
                          roots={[
                            [2, 0],
                            [2, 90],
                            [2, 180],
                            [2, 270],
                          ]}
                          color={C.point}
                        />
                      )}
                      <ZPoint z={[2, 0]} name="2" color={C.curve} />
                      <ZPoint z={[-2, 0]} name="−2" color={C.curve} dx={-8} />
                      {beat >= 1 && <ZPoint z={[0, 2]} name="2i" color={C.point} />}
                      {beat >= 1 && <ZPoint z={[0, -2]} name="−2i" color={C.point} dy={18} />}
                    </ComplexPlane>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · fórmula">La fórmula de las raíces</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\sqrt[n]{r_\alpha} = \left(\sqrt[n]{r}\right)_{\frac{\alpha + 360^\circ k}{n}}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>k = 0, 1, …, n − 1: una raíz por cada valor.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Entre dos raíces consecutivas hay siempre 360° : n.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cinco raíces quintas formando un pentágono">
                    <ComplexPlane polarGrid>
                      {beat >= 2 && <RootPolygon roots={[0, 72, 144, 216, 288].map((t) => [3, t] as Polar)} color={C.secant} />}
                      {[0, 72, 144, 216, 288].map((t, k) => (beat >= 1 || k === 0 ? <ZPoint key={t} z={fromPolar([3, t])} color={C.secant} /> : null))}
                    </ComplexPlane>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · un ejemplo">Ejemplo: la raíz cúbica de −1</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="-1 = 1_{180^\circ}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{180^\circ + 360^\circ k}{3} = 60^\circ,\; 180^\circ,\; 300^\circ" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\tfrac{1}{2} + \tfrac{\sqrt{3}}{2}i,\quad -1,\quad \tfrac{1}{2} - \tfrac{\sqrt{3}}{2}i" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Raíces cúbicas de −1 escaladas">
                    <ComplexPlane polarGrid>
                      {beat >= 1 &&
                        (
                          [
                            [3, 60],
                            [3, 180],
                            [3, 300],
                          ] as Polar[]
                        ).map((p) => <ZPoint key={p[1]} z={fromPolar(p)} name={polar([1, p[1]])} color={C.point} dx={p[1] === 180 ? -8 : 8} />)}
                      {beat >= 2 && (
                        <RootPolygon
                          roots={[
                            [3, 60],
                            [3, 180],
                            [3, 300],
                          ]}
                          color={C.point}
                        />
                      )}
                    </ComplexPlane>
                  </svg>
                  <p className="nb-caption">Dibujadas con módulo 3 para que se vean mejor; su módulo es 1.</p>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Las raíces cúbicas de 8</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Coloca las <strong>tres raíces cúbicas de 8</strong>. Arrastra cada punto o usa ↑↓ para el módulo y ←→ para girar.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: raíces cúbicas de 8" data-notebook-interactive="true">
                  <ComplexPlane polarGrid>
                    <RootPolygon roots={state.roots} color={ink} />
                    {state.roots.map((p, i) => (
                      <ZPoint key={i} z={fromPolar(p)} name={polar(p)} color={COLORS[i]} />
                    ))}
                    {state.roots.map((p, i) => (
                      <PolarHandle
                        key={i}
                        p={p}
                        label={`Raíz ${i + 1}`}
                        color={COLORS[i]}
                        onChange={(q) => setState((s) => ({ roots: s.roots.map((r, k) => (k === i ? q : r)), checked: false }))}
                      />
                    ))}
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

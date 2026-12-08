"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { AngleArc } from "../naturales-1eso/geo";
import { CX, CY, ComplexPlane, U, ZHandle, ZPoint } from "./complejos-dibujo";
import { bin, checkModuloCuadrante, norm, type Z } from "./complejos";
import { es } from "./reales";

export { checkModuloCuadrante };

type State = { z: Z; checked: boolean };
const INITIAL: State = { z: [1, 1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const z: Z = Array.isArray(s.z) && s.z.length === 2 ? [Math.round(num(s.z[0], 1, -5, 5)), Math.round(num(s.z[1], 1, -5, 5))] : INITIAL.z;
  return { z, checked: s.checked === true };
};

/** Flecha de z con el círculo de su módulo y el arco de su argumento. */
function Polar({ z, color, name }: { z: Z; color: string; name?: string }) {
  const m = Math.hypot(z[0], z[1]);
  const arg = norm((Math.atan2(z[1], z[0]) * 180) / Math.PI);
  return (
    <g pointerEvents="none">
      {m > 0 && <circle cx={CX} cy={CY} r={m * U} fill="none" stroke={color} strokeOpacity={0.35} strokeDasharray="4 4" />}
      {m > 0 && <AngleArc x={CX} y={CY} from={0} to={arg} r={22} color={C.secant} />}
      <ZPoint z={z} name={name} color={color} vector />
    </g>
  );
}

export default function R11ModuloArgumento() {
  const [state, setState] = useNotebookState("n1b-11", INITIAL, validate);
  const result = state.checked ? checkModuloCuadrante(state.z) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Distancia y dirección",
      beats: 3,
      tutor: {
        say: ["El módulo es la longitud de la flecha y el argumento, el ángulo que forma con el semieje real positivo."],
        doubts: [{ id: "pitagoras", label: "¿De dónde sale el módulo?", message: "Es la hipotenusa de un triángulo de catetos |a| y |b|: √(a² + b²)." }],
      },
    },
    {
      title: "El argumento no es único",
      beats: 3,
      tutor: {
        say: ["Dar una vuelta completa lleva al mismo punto: α y α + 360° son el mismo argumento. Se elige uno entre 0° y 360°."],
        doubts: [{ id: "tangente", label: "¿Basta con arctg (b/a)?", message: "No: la calculadora da un ángulo entre −90° y 90°. Hay que mirar el cuadrante." }],
      },
    },
    {
      title: "Forma polar",
      beats: 3,
      tutor: {
        say: ["La forma polar r_α da el módulo y el argumento. Para volver a binómica: a = r cos α y b = r sen α."],
        doubts: [{ id: "cuando", label: "¿Cuándo conviene?", message: "Para multiplicar, dividir y hacer potencias y raíces, como se verá en las siguientes lecciones." }],
      },
    },
    {
      title: "Reto: módulo 5, segundo cuadrante",
      done: solved,
      tutor: {
        say: ["Coloca un complejo de coordenadas enteras con módulo 5 y argumento entre 90° y 180°."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El triángulo 3, 4, 5. En el segundo cuadrante, a < 0 y b > 0." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-11" title="Módulo, argumento y forma polar" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · módulo y argumento">Distancia y dirección</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">z = 3 + 4i</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="|z| = \sqrt{3^2 + 4^2} = 5" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\operatorname{tg}\alpha = \dfrac{4}{3} \;\Rightarrow\; \alpha \approx 53{,}13^\circ" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Primer cuadrante: el ángulo de la calculadora es el bueno.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Módulo y argumento de 3 + 4i">
                    <ComplexPlane>
                      <Polar z={[3, 4]} color={C.point} name="3 + 4i" />
                    </ComplexPlane>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · elegir el ángulo">El argumento no es único</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">z = −1 − i</p>
                  <Reveal at={0} beat={beat}>
                    <p>arctg (−1 / −1) = arctg 1 = 45°, pero z está en el tercer cuadrante.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\alpha = 180^\circ + 45^\circ = 225^\circ" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="|z| = \sqrt{2} \qquad z = \sqrt{2}_{\,225^\circ}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Argumento de −1 − i">
                    <ComplexPlane>
                      <Polar z={[-1, -1]} color={C.point} name="−1 − i" />
                    </ComplexPlane>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · r_α">Forma polar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">z = 4₁₅₀°</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="a = 4\cos 150^\circ = -2\sqrt{3} \approx -3{,}46" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="b = 4\operatorname{sen} 150^\circ = 2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="z = -2\sqrt{3} + 2i" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El complejo de módulo 4 y argumento 150 grados">
                    <ComplexPlane>
                      <Polar z={[-2 * Math.sqrt(3), 2]} color={C.point} name="4₁₅₀°" />
                    </ComplexPlane>
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const m = Math.hypot(state.z[0], state.z[1]);
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Módulo 5, segundo cuadrante</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra z (cae en coordenadas enteras) hasta que tenga <strong>módulo 5</strong> y argumento entre <strong>90° y 180°</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: módulo 5 en el segundo cuadrante" data-notebook-interactive="true">
                  <ComplexPlane>
                    <Polar z={state.z} color={ink} name={`${bin(state.z)}   |z| ${Number.isInteger(m) ? "=" : "≈"} ${es(m, 2)}`} />
                    <ZHandle z={state.z} label="Punto z" color={ink} onChange={(z) => setState(() => ({ z, checked: false }))} />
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

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { AngleArc } from "../naturales-1eso/geo";
import { AngleHandle, RightTri } from "./trig-dibujo";
import { checkMedida, es, rad } from "./trig";

export { checkMedida };

type State = { angle: number; checked: boolean };
const INITIAL: State = { angle: 60, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { angle: Math.round(num(s.angle, 60, 5, 85)), checked: s.checked === true };
};

const A = { x: 60, y: 280 };
const NEEDLE = 300;

export default function B20TrigDosLados() {
  const [state, setState] = useNotebookState("n4b-20", INITIAL, validate);
  const result = state.checked ? checkMedida(state.angle) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Conocidos los dos catetos",
      beats: 3,
      tutor: {
        say: ["Resolver un triángulo es hallar los tres lados y los tres ángulos. Con dos lados, el tercero sale de Pitágoras."],
        doubts: [{ id: "cual", label: "¿Qué ángulo calculo primero?", message: "Cualquiera de los agudos; el otro es 90° menos ese." }],
      },
    },
    {
      title: "Los ángulos con la tangente inversa",
      beats: 3,
      tutor: {
        say: ["Con los dos catetos se conoce tg α; con SHIFT tan sale el ángulo."],
        doubts: [{ id: "seno", label: "¿Podría usar el seno?", message: "Sí, con la hipotenusa ya calculada; pero usar los datos originales evita arrastrar redondeos." }],
      },
    },
    {
      title: "Conocidos un cateto y la hipotenusa",
      beats: 3,
      tutor: {
        say: ["Si el dato es la hipotenusa, el ángulo sale con el seno o el coseno."],
        doubts: [{ id: "cos", label: "¿Seno o coseno?", message: "Depende de si el cateto conocido es el opuesto o el contiguo al ángulo." }],
      },
    },
    {
      title: "Reto: mide α",
      done: solved,
      tutor: {
        say: ["Gira la aguja desde A hasta que pase justo por la hipotenusa del triángulo 4, 3."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La aguja tiene que pasar por el vértice B, el de arriba." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-20" title="Resolver un triángulo rectángulo: dos lados" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0 || page === 1)
          return (
            <>
              <PageHeading eyebrow={page === 0 ? "Explicar · el tercer lado" : "Explicar · los ángulos"}>
                {page === 0 ? "Conocidos los dos catetos" : "Los ángulos con la tangente inversa"}
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Catetos: 40 (contiguo a α) y 17 (opuesto).</p>
                  {page === 0 ? (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="c^2 = 40^2 + 17^2 = 1600 + 289 = 1889" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="c = \sqrt{1889} \approx 43{,}46" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="blue">Faltan los dos ángulos agudos.</Note>
                      </Reveal>
                    </>
                  ) : (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\operatorname{tg}\alpha = \dfrac{17}{40} = 0{,}425" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="\alpha = \operatorname{arctg} 0{,}425 \approx 23{,}03^\circ" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="\beta = 90^\circ - \alpha \approx 66{,}97^\circ" />
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo rectángulo de catetos 40 y 17">
                    <RightTri
                      b={40}
                      a={17}
                      u={9}
                      x0={40}
                      y0={270}
                      labels={{ b: "40", a: "17", c: page === 0 ? (beat >= 1 ? "≈ 43,46" : "c") : "≈ 43,46" }}
                    />
                    {page === 1 && beat >= 2 && (
                      <text x={40 + 360 - 30} y={270 - 153 + 40} textAnchor="end" fontSize={13} fontWeight={700} fill={C.secant}>
                        β
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · cateto e hipotenusa">Conocidos un cateto y la hipotenusa</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Hipotenusa 10 y cateto opuesto a α de 6.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\operatorname{sen}\alpha = \dfrac{6}{10} = 0{,}6 \;\Rightarrow\; \alpha = \operatorname{arcsen} 0{,}6 \approx 36{,}87^\circ" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="b = \sqrt{10^2 - 6^2} = 8" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\beta = 90^\circ - 36{,}87^\circ = 53{,}13^\circ" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo de hipotenusa 10 y cateto 6">
                    <RightTri b={8} a={6} u={36} x0={60} y0={280} labels={{ c: "10", a: "6", b: beat >= 1 ? "8" : "?" }} />
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const tip = { x: A.x + NEEDLE * Math.cos(rad(state.angle)), y: A.y - NEEDLE * Math.sin(rad(state.angle)) };
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Mide α</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Catetos 4 y 3. Gira la <strong>aguja</strong> desde A hasta que vaya por la hipotenusa: así mide α.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: medir el ángulo con la aguja" data-notebook-interactive="true">
                  <RightTri b={4} a={3} u={50} x0={A.x} y0={A.y} labels={{ b: "4", a: "3" }} />
                  <text x={A.x + 210} y={A.y - 158} fontSize={14} fontWeight={700} fill={C.curve} pointerEvents="none">
                    B
                  </text>
                  <text x={A.x - 16} y={A.y + 6} fontSize={14} fontWeight={700} fill={C.curve} pointerEvents="none">
                    A
                  </text>
                  <g pointerEvents="none">
                    <line x1={A.x} y1={A.y} x2={tip.x} y2={tip.y} stroke={ink} strokeWidth={2.4} />
                    <AngleArc x={A.x} y={A.y} from={0} to={state.angle} r={70} color={ink} />
                    <text x={A.x + 80} y={A.y - 30} fontSize={13} fontWeight={700} fill={ink}>
                      {`${es(state.angle, 0)}°`}
                    </text>
                  </g>
                  <AngleHandle origin={A} r={NEEDLE} angle={state.angle} min={5} max={85} label="Extremo de la aguja" color={ink} onChange={(angle) => setState(() => ({ angle, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

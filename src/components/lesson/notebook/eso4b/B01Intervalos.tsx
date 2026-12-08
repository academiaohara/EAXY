"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { IntervalLine } from "./IntervalLine";
import { checkIntervalo, contains, es, type Interval } from "./intervalos";

export { checkIntervalo };

type State = { iv: Interval; checked: boolean };
const INITIAL: State = { iv: { a: 0, b: 1, ca: true, cb: true }, checked: false };
const end = (v: unknown, fb: number | null) => (v === null ? null : typeof v === "number" && Number.isFinite(v) ? Math.max(-6, Math.min(6, Math.round(v * 2) / 2)) : fb);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const iv = (s.iv ?? {}) as Partial<Interval>;
  return {
    iv: { a: end(iv.a, 0), b: end(iv.b, 1), ca: iv.ca !== false, cb: iv.cb !== false },
    checked: s.checked === true,
  };
};

const TESTS = [-2, 0.5, 3];

export default function B01Intervalos() {
  const [state, setState] = useNotebookState("n4b-01", INITIAL, validate);
  const result = state.checked ? checkIntervalo(state.iv) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Un tramo de la recta",
      beats: 3,
      tutor: {
        say: ["Un intervalo son todos los números reales entre dos extremos: no solo los enteros, también 0,5, √2 o π − 3."],
        doubts: [{ id: "cuantos", label: "¿Cuántos números hay en (−2, 3)?", message: "Infinitos: entre dos números reales siempre hay otro." }],
      },
    },
    {
      title: "Corchete o paréntesis",
      beats: 3,
      tutor: {
        say: ["El corchete dice que el extremo entra; el paréntesis, que no."],
        doubts: [{ id: "dibujo", label: "¿Cómo se dibuja en la recta?", message: "Punto lleno si el extremo entra y punto vacío si no." }],
      },
    },
    {
      title: "¿Está o no está?",
      beats: 3,
      tutor: {
        say: ["Para saber si un número está en el intervalo, se mira la desigualdad, sobre todo en los extremos."],
        doubts: [{ id: "extremo", label: "¿Y si el número es un extremo?", message: "Depende del corchete: en [−2, 3) el −2 está y el 3 no." }],
      },
    },
    {
      title: "Reto: construye el intervalo",
      done: solved,
      tutor: {
        say: ["Arrastra los extremos y pulsa los corchetes hasta construir −2 < x ≤ 3."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "< no incluye el extremo (paréntesis); ≤ sí lo incluye (corchete)." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-01" title="Intervalos" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · intervalo abierto">Un tramo de la recta</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    El <strong>intervalo abierto</strong> (−2, 3) son todos los números reales entre −2 y 3.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="(-2,\ 3) = \{x \in \mathbb{R} : -2 < x < 3\}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Entran 0, 1,5, √2… infinitos números. Los extremos −2 y 3 no entran: puntos vacíos.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Entre dos números reales, por cerca que estén, siempre hay otro: el tramo no tiene huecos.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Intervalo abierto de −2 a 3">
                    <IntervalLine iv={{ a: -2, b: 3, ca: false, cb: false }} />
                    {beat >= 1 &&
                      [0, 1.5, Math.SQRT2].map((v) => (
                        <text key={v} x={50 + ((v + 6) / 12) * 380} y={130} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                          {v === Math.SQRT2 ? "√2" : es(v)}
                        </text>
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · cerrado y semiabierto">Corchete o paréntesis</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Según entren o no los extremos:</p>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Cerrado</strong> [−2, 3]: entran los dos. −2 ≤ x ≤ 3.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Semiabierto</strong> (−2, 3]: entra solo el 3. −2 &lt; x ≤ 3.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>Semiabierto</strong> [−2, 3): entra solo el −2. −2 ≤ x &lt; 3.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Intervalo cerrado y semiabiertos de −2 a 3">
                    <IntervalLine iv={beat === 0 ? { a: -2, b: 3, ca: true, cb: true } : beat === 1 ? { a: -2, b: 3, ca: false, cb: true } : { a: -2, b: 3, ca: true, cb: false }} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2) {
          const iv: Interval = { a: -2, b: 3, ca: true, cb: false };
          return (
            <>
              <PageHeading eyebrow="Explicar · pertenencia">¿Está o no está?</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Intervalo [−2, 3), es decir, −2 ≤ x &lt; 3.</p>
                  <Reveal at={0} beat={beat}>
                    <p>−2 está: ≤ incluye el extremo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>0,5 está: queda dentro del tramo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>3 no está: &lt; no incluye el extremo.</p>
                    <Note tone="red">Error frecuente: mirar solo los números y olvidar el corchete.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Números de prueba en [−2, 3)">
                    <IntervalLine iv={iv} color={C.curve} />
                    {TESTS.slice(0, beat + 1).map((v) => {
                      const inside = contains(iv, v);
                      const x = 50 + ((v + 6) / 12) * 380;
                      return (
                        <g key={v}>
                          <line x1={x} x2={x} y1={100} y2={160} stroke={inside ? C.tangent : C.derivative} strokeDasharray="4 3" />
                          <text x={x} y={92} textAnchor="middle" fontSize={14} fontWeight={700} fill={inside ? C.tangent : C.derivative}>
                            {es(v)} {inside ? "∈" : "∉"}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Construye el intervalo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra los extremos y pulsa los corchetes para construir el intervalo de los números que cumplen <strong>−2 &lt; x ≤ 3</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: construir el intervalo −2 < x ≤ 3" data-notebook-interactive="true">
                  <IntervalLine iv={state.iv} color={solved ? C.tangent : C.point} onChange={(iv) => setState(() => ({ iv, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

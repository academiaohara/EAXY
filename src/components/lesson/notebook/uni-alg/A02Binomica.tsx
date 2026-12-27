"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Punto, Rotulo, Segmento } from "../uni-calc/grafica";
import { ArrastreRejilla, Circulo, Plano, Vector, type Cx } from "./plano";
import { A02_DOUBTS } from "./tema1-dudas";
import { LEVEL, R2, binomica, checkR2, conjugado, producto, suma } from "./tema1";

/** Álgebra Lineal · Tema 1 · 2. El cuerpo de los complejos: forma binómica, operaciones y conjugado. */

type State = { w: Cx; checked: boolean };
const INITIAL: State = { w: R2.w, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const w = Array.isArray(s.w) && s.w.length === 2 && s.w.every((v) => Number.isInteger(v)) ? (s.w as unknown as Cx) : R2.w;
  const inside = w[0] >= R2.min[0] && w[0] <= R2.max[0] && w[1] >= R2.min[1] && w[1] <= R2.max[1];
  return { w: inside ? w : R2.w, checked: s.checked === true };
};

const Z: Cx = [3, 2];

function AfijoFigure({ beat }: { beat: number }) {
  return (
    <Plano label="El complejo 3 + 2i como el punto (3; 2) del plano" centro={[1.5, 1]} alto={5}>
      {(e) => (
        <>
          {beat >= 1 && (
            <>
              <Segmento e={e} a={[3, 0]} b={Z} color={CAL.muted} dashed width={1.3} />
              <Segmento e={e} a={[0, 2]} b={Z} color={CAL.muted} dashed width={1.3} />
              <Rotulo e={e} x={3} y={0} dy={-8} color={CAL.g}>Re z = 3</Rotulo>
              <Rotulo e={e} x={0} y={2} dx={-6} dy={-8} color={CAL.g} anchor="end">Im z = 2</Rotulo>
            </>
          )}
          <Vector e={e} b={Z} />
          <Punto e={e} x={3} y={2} color={CAL.f} />
          <Rotulo e={e} x={3} y={2} dx={10} dy={-8} color={CAL.f} anchor="start">z = 3 + 2i</Rotulo>
          {beat >= 2 && (
            <>
              <Punto e={e} x={0} y={1} color={CAL.p} />
              <Rotulo e={e} x={0} y={1} dx={8} dy={4} color={CAL.p} anchor="start">i</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

const ZS: Cx = [1, 2];
const WS: Cx = [3, -1];

function SumaFigure({ beat }: { beat: number }) {
  const s = suma(ZS, WS);
  return (
    <Plano label="Suma por la regla del paralelogramo y conjugado como reflejo en el eje real" centro={[2, 0.5]} alto={6}>
      {(e) => (
        <>
          <Vector e={e} b={ZS} />
          <Rotulo e={e} x={ZS[0]} y={ZS[1]} dx={-6} dy={-8} color={CAL.f} anchor="end">z</Rotulo>
          <Vector e={e} b={WS} color={CAL.g} />
          <Rotulo e={e} x={WS[0]} y={WS[1]} dx={8} dy={12} color={CAL.g} anchor="start">w</Rotulo>
          {beat >= 1 && (
            <>
              <Segmento e={e} a={ZS} b={s} color={CAL.muted} dashed width={1.3} />
              <Segmento e={e} a={WS} b={s} color={CAL.muted} dashed width={1.3} />
              <Vector e={e} b={s} color={CAL.ok} />
              <Rotulo e={e} x={s[0]} y={s[1]} dx={8} dy={-6} color={CAL.ok} anchor="start">z + w</Rotulo>
            </>
          )}
          {beat >= 2 && (
            <>
              <Vector e={e} b={conjugado(ZS)} color={CAL.p} dashed />
              <Rotulo e={e} x={ZS[0]} y={-ZS[1]} dx={-6} dy={14} color={CAL.p} anchor="end">z̄</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

const POTENCIAS: [Cx, string][] = [
  [[1, 0], "i⁰ = 1"],
  [[0, 1], "i¹ = i"],
  [[-1, 0], "i² = −1"],
  [[0, -1], "i³ = −i"],
];

function PotenciasFigure({ beat }: { beat: number }) {
  return (
    <Plano label="Las potencias de i dan la vuelta en cuatro pasos: 1, i, −1, −i" alto={3.2}>
      {(e) => (
        <>
          <Circulo e={e} r={1} />
          {POTENCIAS.slice(0, beat >= 1 ? 4 : 2).map(([p, label], k) => (
            <g key={label}>
              <Punto e={e} x={p[0]} y={p[1]} color={k % 2 ? CAL.p : CAL.f} />
              <Rotulo e={e} x={p[0]} y={p[1]} dx={p[0] === 0 ? 10 : p[0] > 0 ? 8 : -8} dy={p[1] === 0 ? -10 : p[1] > 0 ? -6 : 16} color={k % 2 ? CAL.p : CAL.f} anchor={p[0] < 0 ? "end" : "start"}>
                {label}
              </Rotulo>
            </g>
          ))}
        </>
      )}
    </Plano>
  );
}

function RetoFigure({ w, solved, onChange }: { w: Cx; solved: boolean; onChange: (w: Cx) => void }) {
  const p = producto(R2.z, w);
  return (
    <Plano
      label="Reto: elegir w para que (1 + i)·w = 1 + 5i"
      centro={[1, 2]}
      alto={6.6}
      interactive
      overlay={() => (
        <Lectura x={302} y={14} w={158} lines={[`w = ${binomica(w)}`, `(1 + i)w = ${binomica(p)}`]} tone={solved ? "ok" : "neutral"} />
      )}
    >
      {(e) => (
        <>
          <Vector e={e} b={R2.z} color={CAL.muted} width={1.6} />
          <Rotulo e={e} x={1} y={1} dx={-6} dy={-6} color={CAL.muted} anchor="end">1 + i</Rotulo>
          <Punto e={e} x={R2.objetivo[0]} y={R2.objetivo[1]} color={CAL.g} hueco r={7} />
          <Rotulo e={e} x={R2.objetivo[0]} y={R2.objetivo[1]} dx={12} dy={4} color={CAL.g} anchor="start">1 + 5i</Rotulo>
          {p[0] >= e.vista.xMin && p[0] <= e.vista.xMax && p[1] >= e.vista.yMin && p[1] <= e.vista.yMax && (
            <>
              <Vector e={e} b={p} color={solved ? CAL.ok : CAL.p} dashed />
              <Punto e={e} x={p[0]} y={p[1]} color={solved ? CAL.ok : CAL.p} />
            </>
          )}
          <Vector e={e} b={w} color={CAL.f} />
          <ArrastreRejilla e={e} z={w} label={`Punto w: ${binomica(w)}`} min={R2.min} max={R2.max} color={solved ? CAL.ok : CAL.f} onChange={onChange} />
        </>
      )}
    </Plano>
  );
}

export default function A02Binomica() {
  const [state, setState] = useNotebookState("alg1-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.w) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Los complejos como puntos del plano", beats: 3, tutor: { doubts: A02_DOUBTS[0] } },
    { title: "Suma, producto y conjugado", beats: 3, tutor: { doubts: A02_DOUBTS[1] } },
    { title: "División, igualdad y potencias de i", beats: 2, tutor: { doubts: A02_DOUBTS[2] } },
    { title: "Cómo se calcula: un cociente que sea real", tutor: { doubts: A02_DOUBTS[3] } },
    { title: "Reto: un producto con destino", done: solved, tutor: { doubts: A02_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg1-02" title="Forma binómica y operaciones" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; un número que es un punto">Los complejos como puntos del plano</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un complejo es un par de reales (a; b) con una suma y un producto propios. Lo dibujamos como el punto (a; b): su <strong>afijo</strong>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La primera coordenada es la <strong>parte real</strong> y la segunda, la <strong>parte imaginaria</strong>. Los complejos con b = 0 son los reales: el eje horizontal.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La <strong>unidad imaginaria</strong> es i = (0; 1), y cumple i² = −1. Con ella cada complejo se escribe en <strong>forma binómica</strong>:</p>
                    <Formula tex={String.raw`z = a + bi; \qquad a = \operatorname{Re} z,\ b = \operatorname{Im} z`} />
                  </Reveal>
                </div>
                <div>
                  <AfijoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; operar como con polinomios">Suma, producto y conjugado</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se opera como con polinomios en i, cambiando i² por −1:</p>
                    <Formula tex={String.raw`(a + bi)(c + di) = (ac - bd) + (ad + bc)\,i`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La suma es parte real con parte real e imaginaria con imaginaria: en el dibujo, la regla del paralelogramo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El <strong>conjugado</strong> cambia el signo de la parte imaginaria: es el reflejo en el eje real. Multiplicado por z da un real positivo:</p>
                    <Formula tex={String.raw`\overline{a + bi} = a - bi; \qquad z\,\overline{z} = a^2 + b^2`} />
                  </Reveal>
                </div>
                <div>
                  <SumaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; dividir y comparar">División, igualdad y potencias de i</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Para dividir se multiplican numerador y denominador por el <strong>conjugado del denominador</strong>: abajo queda un real.</p>
                    <Formula tex={String.raw`\frac{1 + i}{2 - i} = \frac{(1 + i)(2 + i)}{(2 - i)(2 + i)} = \frac{1 + 3i}{5}`} />
                    <p>Dos complejos son <strong>iguales</strong> si coinciden sus partes reales y sus partes imaginarias: una igualdad entre complejos son dos ecuaciones reales.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las potencias de i se repiten cada cuatro: basta el resto de dividir el exponente entre 4.</p>
                    <Formula tex={String.raw`i^{4c + r} = i^r; \qquad i^{1023} = i^3 = -i`} />
                  </Reveal>
                </div>
                <div>
                  <PotenciasFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: un cociente que sea real</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se busca el real α que hace real el cociente <M tex="\frac{3 - 2\alpha i}{4 - 3i}" />, y el valor que toma.</p>
                  <Note tone="blue">Es el esquema de todas las preguntas «real» o «imaginario puro»: dividir y anular la parte que sobra.</Note>
                </div>
                <WorkedSteps
                  id="alg1-02-calculo"
                  steps={[
                    { tex: String.raw`\frac{3 - 2\alpha i}{4 - 3i} = \frac{(3 - 2\alpha i)(4 + 3i)}{(4 - 3i)(4 + 3i)}`, reason: "Multiplicamos arriba y abajo por el conjugado del denominador." },
                    { tex: String.raw`= \frac{(12 + 6\alpha) + (9 - 8\alpha)\,i}{25}`, reason: "Operamos el numerador cambiando i² por −1; abajo queda 16 + 9 = 25." },
                    { tex: String.raw`9 - 8\alpha = 0 \Rightarrow \alpha = \frac{9}{8}`, reason: "Para que sea real, la parte imaginaria tiene que ser 0." },
                    { tex: String.raw`z = \frac{12 + 6 \cdot \frac{9}{8}}{25} = \frac{3}{4}`, reason: "Sustituimos α en la parte real." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: un producto con destino</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Mueve w hasta que el producto <M tex="(1 + i)\,w" /> caiga en el círculo verde, en 1 + 5i.</p>
                <p className="nb-caption">w salta de nudo en nudo de la cuadrícula; el punto morado es el producto.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure w={state.w} solved={solved} onChange={(w) => setState({ w, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

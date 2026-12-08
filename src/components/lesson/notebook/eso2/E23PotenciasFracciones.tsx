"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { FracText, fr, show } from "./frac";

/** Reto: construir (3/4)² en un cuadrado unidad partido en 12 × 12. */
const N = 12,
  S = 240,
  X0 = 150,
  Y0 = 40;
const u = S / N;

type State = { w: number; h: number; checked: boolean };
const INITIAL: State = { w: 3, h: 5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { w: Math.round(num(s.w, 3, 1, N)), h: Math.round(num(s.h, 5, 1, N)), checked: s.checked === true };
};

export function checkSquare(w: number, h: number) {
  if (w !== h) return { ok: false, message: `Es un rectángulo de ${show(fr(w, N))} por ${show(fr(h, N))}: para un cuadrado, los dos lados iguales.` };
  if (w !== 9) return { ok: false, message: `Es (${show(fr(w, N))})², no (3/4)²: el lado tiene que medir 3/4 de la unidad. ¿Cuántos doceavos son 3/4?` };
  return { ok: true, message: "Conseguido: lado 9/12 = 3/4. Ocupa 81 de las 144 casillas: 81/144 = 9/16 = (3/4)²." };
}

export default function E23PotenciasFracciones() {
  const [state, setState] = useNotebookState("n2e-23", INITIAL, validate);
  const result = state.checked ? checkSquare(state.w, state.h) : null;

  const pages: NotebookPage[] = [
    {
      title: "Potencia de una fracción",
      beats: 2,
      tutor: { say: ["Se elevan el numerador y el denominador."], doubts: [{ id: "menor", label: "¿Por qué sale más pequeña?", message: "Una fracción menor que 1 multiplicada por sí misma da menos: es una parte de una parte." }] },
    },
    {
      title: "Juntar antes de elevar",
      beats: 3,
      tutor: { say: ["Con el mismo exponente, el producto de potencias es la potencia del producto: (a/b)ⁿ · (c/d)ⁿ = (a/b · c/d)ⁿ. A veces conviene juntar antes."], doubts: [{ id: "cociente", label: "¿Y con un cociente?", message: "Igual: (a/b)ⁿ : (c/d)ⁿ = (a/b : c/d)ⁿ." }] },
    },
    {
      title: "Misma base",
      beats: 3,
      tutor: { say: ["Como con enteros: en un producto se suman los exponentes y en un cociente se restan."], doubts: [{ id: "pot", label: "¿Y una potencia de potencia?", message: "Se multiplican los exponentes: ((2/3)²)³ = (2/3)⁶." }, { id: "neg", label: "¿Y con base negativa?", message: "Igual, y el signo depende del exponente: (−1/2)³ = −1/8." }] },
    },
    {
      title: "Reto: (3/4)²",
      done: result?.ok === true,
      tutor: { say: ["Arrastra la esquina para dibujar (3/4)² dentro del cuadrado unidad."], doubts: [{ id: "pista", label: "Dame una pista", message: "(3/4)² es un cuadrado de lado 3/4. El cuadrado unidad está partido en doceavos." }] },
    },
  ];

  return (
    <Notebook lessonId="n2e-23" title="Fracciones y potencias" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const s = 240,
            x0 = 120,
            y0 = 40;
          return (
            <>
              <PageHeading eyebrow="Explicar · un cuadrado dentro de otro">Potencia de una fracción</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>(2/3)² es el área de un cuadrado de lado 2/3 dentro del cuadrado unidad.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Ocupa 4 de las 9 casillas:</p>
                    <Formula tex="\left(\dfrac{2}{3}\right)^2 = \dfrac{2^2}{3^2} = \dfrac{4}{9}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrado de lado dos tercios">
                    <rect x={x0} y={y0 + s / 3} width={(2 * s) / 3} height={(2 * s) / 3} fill={`${C.curve}55`} />
                    {beat >= 1 &&
                      [1, 2].map((i) => (
                        <g key={i}>
                          <line x1={x0 + (i * s) / 3} x2={x0 + (i * s) / 3} y1={y0} y2={y0 + s} stroke={C.ink} strokeOpacity={0.5} />
                          <line x1={x0} x2={x0 + s} y1={y0 + (i * s) / 3} y2={y0 + (i * s) / 3} stroke={C.ink} strokeOpacity={0.5} />
                        </g>
                      ))}
                    <rect x={x0} y={y0} width={s} height={s} fill="none" stroke={C.ink} strokeWidth={2} />
                    <text x={x0 + s / 3} y={y0 + s + 24} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.curve}>
                      2/3
                    </text>
                    <text x={x0 - 12} y={y0 + (2 * s) / 3 + 6} textAnchor="end" fontSize={16} fontWeight={700} fill={C.curve}>
                      2/3
                    </text>
                    <text x={x0 + s + 12} y={y0 + s / 2 + 6} fontSize={14} fill={C.muted}>
                      lado 1
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          // Seis fichas: tres 2/3 y tres 3/2. En el paso 1 se reordenan por parejas.
          const chips = Array.from({ length: 6 }, (_, i) => {
            const j = i % 3,
              first = i < 3;
            const x = beat >= 1 ? 110 + j * 130 + (first ? -32 : 32) : 60 + i * 72;
            return { key: i, x, n: first ? 2 : 3, d: first ? 3 : 2, color: first ? C.curve : C.secant };
          });
          return (
            <>
              <PageHeading eyebrow="Explicar · juntar antes de elevar">Juntar antes de elevar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Formula tex="\left(\dfrac{2}{3}\right)^3 \cdot \left(\dfrac{3}{2}\right)^3" />
                  <Reveal at={0} beat={beat}>
                    <p>Son seis factores: tres veces 2/3 y tres veces 3/2.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En un producto se puede cambiar el orden: cada 2/3 se junta con un 3/2.</p>
                    <Formula tex="= \left(\dfrac{2}{3} \cdot \dfrac{3}{2}\right)^3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Cada pareja vale 1, así que el total es 1³ = 1, sin calcular cubos.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Seis factores que se agrupan en parejas de valor uno">
                    {chips.map((c) => (
                      <g key={c.key} style={{ transform: `translate(${c.x}px, 130px)`, transition: "transform 0.6s ease" }}>
                        <circle r={27} fill={`${c.color}22`} stroke={c.color} strokeWidth={1.8} />
                        <FracText x={0} y={0} n={c.n} d={c.d} size={18} color={C.ink} />
                      </g>
                    ))}
                    {beat >= 2 &&
                      [0, 1, 2].map((j) => (
                        <g key={j}>
                          <path d={`M${110 + j * 130 - 50} 168 Q${110 + j * 130} 192 ${110 + j * 130 + 50} 168`} fill="none" stroke={C.tangent} strokeWidth={2} />
                          <text x={110 + j * 130} y={222} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.tangent}>
                            1
                          </text>
                        </g>
                      ))}
                    {beat >= 2 && (
                      <text x={240} y={282} textAnchor="middle" fontSize={22} fill={C.ink}>
                        1 · 1 · 1 = 1
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const halves = [1, 2, 3, 4, 5];
          return (
            <>
              <PageHeading eyebrow="Explicar · reglas de exponentes">Misma base</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cada factor 1/2 parte por la mitad lo que queda. Tres veces: (1/2)³ = 1/8.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Dos mitades más: los exponentes se suman.</p>
                    <Formula tex="\left(\dfrac{1}{2}\right)^3 \cdot \left(\dfrac{1}{2}\right)^2 = \left(\dfrac{1}{2}\right)^5 = \dfrac{1}{32}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Dividir entre (1/2)² deshace dos mitades: los exponentes se restan.</p>
                    <Formula tex="\left(\dfrac{1}{2}\right)^5 : \left(\dfrac{1}{2}\right)^2 = \left(\dfrac{1}{2}\right)^3 = \dfrac{1}{8}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Mitades sucesivas de una barra">
                    {halves.map((k, i) => {
                      if (i >= 3 && beat < 1) return null;
                      const color = i < 3 ? C.curve : C.secant;
                      const faded = beat >= 2 && i >= 3;
                      return (
                        <g key={k} opacity={faded ? 0.3 : 1}>
                          <rect x={40} y={40 + i * 50} width={352 / 2 ** k} height={32} fill={`${color}66`} stroke={color} />
                          <rect x={40} y={40 + i * 50} width={352} height={32} fill="none" stroke={C.muted} />
                          <text x={404} y={62 + i * 50} fontSize={14} fill={C.ink}>
                            1/{2 ** k}
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 2 && <rect x={36} y={136} width={360} height={40} fill="none" stroke={C.tangent} strokeWidth={3} />}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const { w, h } = state;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: (3/4)²</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Arrastra la esquina para dibujar (3/4)² dentro del cuadrado unidad.</p>
                <p className="nb-caption">El cuadrado unidad está partido en 12 × 12 casillas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: rectángulo dentro del cuadrado unidad">
                  <rect x={X0} y={Y0 + S - h * u} width={w * u} height={h * u} fill={`${solved ? C.tangent : C.curve}55`} pointerEvents="none" />
                  {Array.from({ length: N + 1 }, (_, i) => (
                    <g key={i} pointerEvents="none">
                      <line x1={X0 + i * u} x2={X0 + i * u} y1={Y0} y2={Y0 + S} stroke={C.ink} strokeOpacity={0.22} />
                      <line x1={X0} x2={X0 + S} y1={Y0 + i * u} y2={Y0 + i * u} stroke={C.ink} strokeOpacity={0.22} />
                    </g>
                  ))}
                  <rect x={X0} y={Y0} width={S} height={S} fill="none" stroke={C.ink} strokeWidth={2} pointerEvents="none" />
                  <text x={X0} y={Y0 + S + 20} textAnchor="middle" fontSize={12} fill={C.muted}>
                    0
                  </text>
                  <text x={X0 + S} y={Y0 + S + 20} textAnchor="middle" fontSize={12} fill={C.muted}>
                    1
                  </text>
                  <DraggablePoint
                    x={X0 + w * u}
                    y={Y0 + S - h * u}
                    label="Esquina"
                    color={C.point}
                    step={u}
                    onMove={(mx, my) => setState(() => ({ w: Math.max(1, Math.min(N, Math.round((mx - X0) / u))), h: Math.max(1, Math.min(N, Math.round((Y0 + S - my) / u))), checked: false }))}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

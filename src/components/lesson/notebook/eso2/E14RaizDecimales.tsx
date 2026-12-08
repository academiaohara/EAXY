"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { dec } from "../naturales-1eso/shared";

/** Reto: lado de un cuadrado de 12,25 m², en décimas de metro. */
const AREA = 12.25;
const U = 60,
  X0 = 150,
  Y0 = 290;

type State = { t: number; checked: boolean };
const INITIAL: State = { t: 20, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { t: Math.round(num(s.t, 20, 5, 40)), checked: s.checked === true };
};

export function checkSide(t: number) {
  const side = t / 10;
  const area = Math.round(side * side * 100) / 100;
  if (area === AREA) return { ok: true, message: "Conseguido: 3,5 m. 3,5 · 3,5 = 12,25, así que √12,25 = 3,5." };
  return { ok: false, message: `Con lado ${dec(side, 1)} m la superficie es ${dec(side, 1)} · ${dec(side, 1)} = ${dec(area, 2)} m², ${area < AREA ? "le falta" : "se pasa"}.` };
}

export default function E14RaizDecimales() {
  const [state, setState] = useNotebookState("n2e-14", INITIAL, validate);
  const result = state.checked ? checkSide(state.t) : null;

  const pages: NotebookPage[] = [
    {
      title: "Raíces exactas",
      beats: 3,
      tutor: { say: ["Con decimales, la raíz sigue siendo el lado de un cuadrado de área dada."], doubts: [{ id: "decs", label: "¿Cuántos decimales tiene?", message: "La mitad que el radicando: √17,64 tiene uno porque 17,64 tiene dos." }] },
    },
    {
      title: "Aproximar por tanteo",
      beats: 3,
      tutor: { say: ["Si la raíz no es exacta, se atrapa entre dos números cada vez más cercanos."], doubts: [{ id: "cuando", label: "¿Cuándo paro?", message: "Cuando llegas al orden que te piden: décimas, centésimas…" }] },
    },
    {
      title: "Con la calculadora",
      beats: 2,
      tutor: { say: ["La calculadora da muchas cifras; después se redondea al orden pedido."], doubts: [{ id: "comprobar", label: "¿Cómo compruebo?", message: "Eleva al cuadrado el resultado: tiene que dar casi el radicando." }] },
    },
    {
      title: "El lado de 12,25 m²",
      done: result?.ok === true,
      tutor: { say: ["Arrastra la esquina hasta que el cuadrado tenga 12,25 m² de superficie."], doubts: [{ id: "pista", label: "Dame una pista", message: "3² = 9 y 4² = 16: el lado está entre 3 y 4 m. Prueba con decimales que acaben en 5." }] },
    },
  ];

  return (
    <Notebook lessonId="n2e-14" title="Raíz cuadrada de un decimal" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          // 1 dam = 60 px; el lado mide 4,2 dam = 252 px.
          const u = 60,
            x0 = 120,
            y0 = 30,
            L = 4.2 * u;
          return (
            <>
              <PageHeading eyebrow="Explicar · el lado del cuadrado">Raíces exactas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una parcela cuadrada tiene 17,64 dam². Su lado x cumple x · x = 17,64.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>4² = 16 se queda corto y 5² = 25 se pasa: el lado está entre 4 y 5 dam.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Como 42² = 1 764, se prueba con 4,2: 4,2 · 4,2 = 17,64.</p>
                    <Formula tex="\sqrt{17{,}64} = 4{,}2 \text{ dam}" />
                    <Note tone="green">17,64 tiene dos decimales; su raíz, uno: la mitad.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrado de 17,64 dam² y su lado de 4,2 dam">
                    <rect x={x0} y={y0} width={L} height={L} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2.4} />
                    {[1, 2, 3, 4].map((i) => (
                      <g key={i}>
                        <line x1={x0 + i * u} x2={x0 + i * u} y1={y0} y2={y0 + L} stroke={C.curve} strokeOpacity={0.4} />
                        <line x1={x0} x2={x0 + L} y1={y0 + L - i * u} y2={y0 + L - i * u} stroke={C.curve} strokeOpacity={0.4} />
                      </g>
                    ))}
                    {beat >= 1 && <rect x={x0} y={y0 + L - 4 * u} width={4 * u} height={4 * u} fill={`${C.secant}33`} stroke={C.secant} strokeWidth={2} />}
                    {beat === 1 && (
                      <text x={x0 + 2 * u} y={y0 + L - 2 * u + 6} textAnchor="middle" fontSize={18} fill={C.secant}>
                        4² = 16
                      </text>
                    )}
                    {beat !== 1 && (
                      <text x={x0 + L / 2} y={y0 + L / 2 + 6} textAnchor="middle" fontSize={20} fill={C.ink}>
                        17,64 dam²
                      </text>
                    )}
                    <text x={x0 + L / 2} y={y0 + L + 24} textAnchor="middle" fontSize={15} fontWeight={600} fill={beat >= 2 ? C.tangent : C.muted}>
                      {beat >= 2 ? "4,2 dam" : "x"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          const lines = [
            { lo: 2, hi: 3, y: 70, sq: "2² = 4 < 7 < 9 = 3²" },
            { lo: 2.6, hi: 2.7, y: 160, sq: "2,6² = 6,76 < 7 < 7,29 = 2,7²" },
            { lo: 2.64, hi: 2.65, y: 250, sq: "2,64² = 6,9696 < 7 < 7,0225 = 2,65²" },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · atrapar la raíz">Aproximar por tanteo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>√7 está entre 2 y 3.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Probando décimas: entre 2,6 y 2,7.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Probando centésimas: entre 2,64 y 2,65. Como 2,645² = 6,996… es menor que 7, √7 pasa de la mitad.</p>
                    <Formula tex="\sqrt{7} \approx 2{,}65" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres ampliaciones para atrapar la raíz de 7">
                    {lines.slice(0, beat + 1).map((L, i) => (
                      <g key={i}>
                        <line x1={60} x2={420} y1={L.y} y2={L.y} stroke={C.ink} strokeWidth={1.6} />
                        <text x={60} y={L.y + 22} textAnchor="middle" fontSize={13} fill={C.ink}>
                          {dec(L.lo, i)}
                        </text>
                        <text x={420} y={L.y + 22} textAnchor="middle" fontSize={13} fill={C.ink}>
                          {dec(L.hi, i)}
                        </text>
                        {i === 2 && <line x1={240} x2={240} y1={L.y - 7} y2={L.y + 7} stroke={C.muted} strokeWidth={2} />}
                        {i === 2 && (
                          <text x={240} y={L.y + 22} textAnchor="middle" fontSize={11} fill={C.muted}>
                            2,645
                          </text>
                        )}
                        <circle cx={60 + ((Math.sqrt(7) - L.lo) / (L.hi - L.lo)) * 360} cy={L.y} r={6} fill={C.secant} />
                        <text x={240} y={L.y - 12} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {L.sq}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const lo = 5.9,
            x0 = 60,
            w = 360;
          const px = (v: number) => x0 + ((v - lo) / 0.1) * w;
          return (
            <>
              <PageHeading eyebrow="Explicar · muchas cifras">Con la calculadora</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La tecla √ da √35 = 5,9160797… Está entre 5,9 y 6, antes de la mitad, 5,95.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>A las décimas se queda en 5,9.</p>
                    <Formula tex="\sqrt{35} \approx 5{,}9" />
                    <Note tone="green">Comprobación: 5,9² = 34,81, muy cerca de 35.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Raíz de 35 entre 5,9 y 6 en la recta">
                    <line x1={x0} x2={x0 + w} y1={170} y2={170} stroke={C.ink} strokeWidth={1.6} />
                    {Array.from({ length: 11 }, (_, i) => (
                      <line key={i} x1={x0 + (i * w) / 10} x2={x0 + (i * w) / 10} y1={i % 5 ? 164 : 156} y2={i % 5 ? 176 : 184} stroke={C.ink} />
                    ))}
                    <text x={x0} y={206} textAnchor="middle" fontSize={14} fill={C.ink}>
                      5,9
                    </text>
                    <text x={x0 + w / 2} y={206} textAnchor="middle" fontSize={12} fill={C.muted}>
                      5,95
                    </text>
                    <text x={x0 + w} y={206} textAnchor="middle" fontSize={14} fill={C.ink}>
                      6
                    </text>
                    {beat >= 1 && <line x1={x0} x2={px(Math.sqrt(35)) - 7} y1={170} y2={170} stroke={C.secant} strokeWidth={5} strokeLinecap="round" />}
                    <circle cx={px(Math.sqrt(35))} cy={170} r={7} fill={C.curve} />
                    <text x={px(Math.sqrt(35))} y={142} textAnchor="middle" fontSize={14} fill={C.curve}>
                      √35 = 5,916…
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const side = state.t / 10;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">El lado de 12,25 m²</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Arrastra la esquina para que el cuadrado tenga 12,25 m² de superficie.</p>
                <p className="nb-caption">Cada cuadrícula grande es 1 m; la esquina se mueve de décima en décima.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: cuadrado de lado variable">
                  {Array.from({ length: 5 }, (_, i) => (
                    <g key={i} pointerEvents="none">
                      <line x1={X0 + i * U} x2={X0 + i * U} y1={Y0} y2={Y0 - 4 * U} stroke="#bed0e3" />
                      <line x1={X0} x2={X0 + 4 * U} y1={Y0 - i * U} y2={Y0 - i * U} stroke="#bed0e3" />
                      <text x={X0 + i * U} y={Y0 + 18} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {i}
                      </text>
                    </g>
                  ))}
                  <rect x={X0} y={Y0 - side * U} width={side * U} height={side * U} fill={`${solved ? C.tangent : C.curve}33`} stroke={solved ? C.tangent : C.curve} strokeWidth={2.4} pointerEvents="none" />
                  <text x={X0 - 12} y={Y0 - (side * U) / 2} textAnchor="end" fontSize={15} fill={C.ink}>
                    {dec(side, 1)} m
                  </text>
                  <DraggablePoint
                    x={X0 + side * U}
                    y={Y0 - side * U}
                    label="Esquina del cuadrado"
                    color={C.point}
                    step={U / 10}
                    onMove={(mx, my) => setState(() => ({ t: Math.max(5, Math.min(40, Math.round(((mx - X0 + (Y0 - my)) / 2 / U) * 10))), checked: false }))}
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

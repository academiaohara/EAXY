"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { FractionBar } from "../naturales-1eso/shared";
import { fr, show } from "./frac";

/** Reto: trozo que cabe exactamente 6 veces en 3/4 (todo en veinticuatroavos). */
const U = 16,
  X0 = 48,
  WHOLE = 18;

type State = { q: number; checked: boolean };
const INITIAL: State = { q: 5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { q: Math.round(num(s.q, 5, 1, 12)), checked: s.checked === true };
};

export function checkPiece(q: number) {
  const k = Math.floor(WHOLE / q),
    left = WHOLE - k * q;
  const piece = show(fr(q, 24));
  if (left) return { ok: false, message: `Con trozos de ${piece} caben ${k} y sobra un trozo de ${show(fr(left, 24))}.` };
  if (k !== 6) return { ok: false, message: `Trozos de ${piece}: caben justos, pero son ${k}, no 6.` };
  return { ok: true, message: "Conseguido: 1/8. 3/4 : 1/8 = 6, y 3/4 : 6 = 1/8." };
}

export default function E20DivFracciones() {
  const [state, setState] = useNotebookState("n2e-20", INITIAL, validate);
  const result = state.checked ? checkPiece(state.q) : null;

  const pages: NotebookPage[] = [
    {
      title: "Cuántas veces cabe",
      beats: 2,
      tutor: { say: ["Dividir 3/4 entre 1/8 es preguntar cuántos trozos de 1/8 caben en 3/4."], doubts: [{ id: "mayor", label: "¿Sale más grande?", message: "Sí: al dividir entre una fracción menor que 1, el cociente es mayor que el dividendo." }] },
    },
    {
      title: "Producto en cruz",
      beats: 3,
      tutor: { say: ["Arriba, el numerador de la primera por el denominador de la segunda; abajo, al revés."], doubts: [{ id: "inversa", label: "¿Es multiplicar por la inversa?", message: "Es lo mismo: dividir entre c/d es multiplicar por d/c." }] },
    },
    {
      title: "Un problema",
      beats: 2,
      tutor: { say: ["¿Cuántos frascos de 3/20 L se llenan con 9/2 L? Es una división."], doubts: [{ id: "decimal", label: "¿Y con decimales?", message: "4,5 : 0,15 = 30 también. Con fracciones las cuentas son exactas." }] },
    },
    {
      title: "Reto: seis trozos iguales",
      done: result?.ok === true,
      tutor: { say: ["Ajusta el tamaño del trozo para que quepa exactamente 6 veces en 3/4."], doubts: [{ id: "pista", label: "Dame una pista", message: "Buscas x con 3/4 : x = 6. Es lo mismo que 3/4 : 6." }] },
    },
  ];

  return (
    <Notebook lessonId="n2e-20" title="División de fracciones" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · trozos dentro de una cinta">Cuántas veces cabe</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una cinta de 3/4 de metro se corta en trozos de 1/8 de metro.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Salen 6 trozos:</p>
                    <Formula tex="\dfrac{3}{4} : \dfrac{1}{8} = 6" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres cuartos partidos en octavos">
                    <FractionBar x={40} y={80} w={400} h={44} d={4} n={3} color={C.curve} />
                    <text x={190} y={66} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.curve}>
                      cinta de 3/4 m
                    </text>
                    {beat >= 1 && (
                      <>
                        <FractionBar x={40} y={180} w={400} h={44} d={8} n={6} color={C.secant} />
                        {Array.from({ length: 6 }, (_, i) => (
                          <text key={i} x={40 + (i + 0.5) * 50} y={246} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.secant}>
                            {i + 1}
                          </text>
                        ))}
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const bx = 80,
            tw = 30;
          return (
            <>
              <PageHeading eyebrow="Explicar · la regla">Producto en cruz</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>2/3 : 1/4 pregunta cuántas veces cabe 1/4 en 2/3.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      En doceavos, 2/3 = 8/12 y 1/4 = 3/12. Los numeradores salen en cruz: <strong>2 · 4 = 8</strong> y <strong>3 · 1 = 3</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>3 doceavos caben en 8 doceavos 8/3 veces: 2 enteras y 2/3 de otra.</p>
                    <Formula tex="\dfrac{2}{3} : \dfrac{1}{4} = \dfrac{2 \cdot 4}{3 \cdot 1} = \dfrac{8}{3}" />
                    <Note tone="green">a/b : c/d = (a · d)/(b · c).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuántas veces cabe un cuarto en dos tercios">
                    <FractionBar x={bx} y={40} w={12 * tw} h={40} d={beat >= 1 ? 12 : 3} n={beat >= 1 ? 8 : 2} color={C.curve} />
                    <text x={bx - 12} y={66} textAnchor="end" fontSize={16} fill={C.curve}>
                      {beat >= 1 ? "8/12" : "2/3"}
                    </text>
                    <FractionBar x={bx} y={120} w={12 * tw} h={40} d={beat >= 1 ? 12 : 4} n={beat >= 1 ? 3 : 1} color={C.secant} />
                    <text x={bx - 12} y={146} textAnchor="end" fontSize={16} fill={C.secant}>
                      {beat >= 1 ? "3/12" : "1/4"}
                    </text>
                    {beat >= 2 && (
                      <g>
                        {[0, 1].map((i) => (
                          <rect key={i} x={bx + i * 3 * tw} y={210} width={3 * tw} height={40} fill={`${C.secant}55`} stroke={C.secant} strokeWidth={1.6} />
                        ))}
                        <rect x={bx + 6 * tw} y={210} width={2 * tw} height={40} fill={`${C.secant}22`} stroke={C.secant} strokeDasharray="4 3" />
                        {["1", "2", "2/3"].map((t, i) => (
                          <text key={t} x={bx + (i * 3 + (i === 2 ? 1 : 1.5)) * tw} y={274} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.secant}>
                            {t}
                          </text>
                        ))}
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const x0 = 30,
            L = 84;
          return (
            <>
              <PageHeading eyebrow="Explicar · un caso real">Un problema</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un bidón de 9/2 L (4,5 L) llena frascos de 3/20 L. ¿Cuántos frascos se llenan?</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Es preguntar cuántas veces cabe 3/20 en 9/2:</p>
                    <Formula tex="\dfrac{9}{2} : \dfrac{3}{20} = \dfrac{9 \cdot 20}{2 \cdot 3} = \dfrac{180}{6} = 30" />
                    <p>Se llenan 30 frascos.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Nueve medios de litro partidos en trozos de tres veinteavos">
                    {beat >= 1
                      ? Array.from({ length: 30 }, (_, i) => (
                          <rect key={i} x={x0 + (i * 3 * L) / 20} y={120} width={(3 * L) / 20} height={50} fill={i % 2 ? `${C.secant}66` : `${C.secant}33`} stroke={C.secant} strokeWidth={0.8} />
                        ))
                      : <rect x={x0} y={120} width={4.5 * L} height={50} fill={`${C.curve}44`} />}
                    <rect x={x0} y={120} width={5 * L} height={50} fill="none" stroke={C.ink} strokeWidth={2} />
                    {Array.from({ length: 6 }, (_, i) => (
                      <g key={i}>
                        <line x1={x0 + i * L} x2={x0 + i * L} y1={170} y2={180} stroke={C.ink} />
                        <text x={x0 + i * L} y={198} textAnchor="middle" fontSize={13} fill={C.muted}>
                          {i === 5 ? "5 L" : i}
                        </text>
                      </g>
                    ))}
                    <line x1={x0 + 4.5 * L} x2={x0 + 4.5 * L} y1={100} y2={170} stroke={C.curve} strokeWidth={2} />
                    <text x={x0 + 4.5 * L} y={92} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.curve}>
                      9/2 L
                    </text>
                    {beat >= 1 && (
                      <text x={x0 + 2.25 * L} y={236} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.secant}>
                        30 frascos de 3/20 L
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const q = state.q;
        const solved = result?.ok === true;
        const k = Math.floor(WHOLE / q);
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: seis trozos iguales</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La cinta mide 3/4 de metro. Arrastra el extremo del trozo hasta que quepa exactamente 6 veces.</p>
                <p className="nb-caption">La regla está partida en veinticuatroavos de metro.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: trozos dentro de tres cuartos de metro">
                  <line x1={X0} x2={X0 + 24 * U} y1={60} y2={60} stroke={C.ink} strokeWidth={1.6} />
                  {Array.from({ length: 25 }, (_, i) => (
                    <line key={i} x1={X0 + i * U} x2={X0 + i * U} y1={i % 6 === 0 ? 50 : 55} y2={i % 6 === 0 ? 70 : 65} stroke={C.ink} />
                  ))}
                  {["0", "1/4", "1/2", "3/4", "1 m"].map((t, i) => (
                    <text key={t} x={X0 + i * 6 * U} y={42} textAnchor="middle" fontSize={12} fill={C.muted}>
                      {t}
                    </text>
                  ))}
                  <rect x={X0} y={100} width={WHOLE * U} height={44} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2} />
                  <text x={X0 + WHOLE * U + 10} y={128} fontSize={14} fill={C.curve}>
                    3/4 m
                  </text>
                  {Array.from({ length: k }, (_, i) => (
                    <rect key={i} x={X0 + i * q * U} y={180} width={q * U} height={44} fill={i % 2 ? `${C.secant}55` : `${C.secant}33`} stroke={solved ? C.tangent : C.secant} strokeWidth={1.6} />
                  ))}
                  {WHOLE - k * q > 0 && <rect x={X0 + k * q * U} y={180} width={(WHOLE - k * q) * U} height={44} fill={`${C.derivative}33`} stroke={C.derivative} strokeDasharray="4 3" />}
                  <rect x={X0} y={270} width={q * U} height={20} fill={`${C.point}44`} stroke={C.point} pointerEvents="none" />
                  <DraggablePoint
                    x={X0 + q * U}
                    y={280}
                    label="Extremo del trozo"
                    color={C.point}
                    step={U}
                    onMove={(mx) => setState(() => ({ q: Math.max(1, Math.min(12, Math.round((mx - X0) / U))), checked: false }))}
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

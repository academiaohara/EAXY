"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { nat, PrimeChips } from "../naturales-1eso/shared";

const TARGET = 1260;
const PRIMES = [2, 3, 5, 7];

/** Divide `n` por cada primo de la lista mientras sea exacto; devuelve los pasos válidos y lo que queda. */
export function replay(n: number, steps: number[]) {
  const ok: number[] = [];
  let left = n;
  for (const p of steps) {
    if (!PRIMES.includes(p) || left % p !== 0) break;
    ok.push(p);
    left /= p;
  }
  return { steps: ok, left };
}

type State = { steps: number[]; checked: boolean };
const INITIAL: State = { steps: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const steps = Array.isArray(s.steps) ? replay(TARGET, s.steps.filter((v): v is number => typeof v === "number")).steps : [];
  return { steps, checked: s.checked === true };
};

/** Escribe la descomposición agrupando potencias: 2² · 3² · 5 · 7. */
export function powers(steps: number[]) {
  const sup = ["", "", "²", "³", "⁴", "⁵", "⁶"];
  return [...new Set(steps)]
    .sort((a, b) => a - b)
    .map((p) => {
      const k = steps.filter((q) => q === p).length;
      return `${p}${sup[k] ?? `^${k}`}`;
    })
    .join(" · ");
}

/** Reto: descomponer 1260 dividiendo por primos. */
export function checkFactor(steps: number[]) {
  const { left } = replay(TARGET, steps);
  if (left !== 1) return { ok: false, message: `Todavía queda ${nat(left)} en la columna: sigue dividiendo hasta llegar a 1.` };
  return { ok: true, message: `Conseguido: 1 260 = ${powers(steps)}. Todos los factores son primos.` };
}

export default function E03FactoresPrimos() {
  const [state, setState] = useNotebookState("n2e-03", INITIAL, validate);
  const [warn, setWarn] = useState<string | null>(null);
  const result = state.checked ? checkFactor(state.steps) : null;

  const pages: NotebookPage[] = [
    {
      title: "Primos y compuestos",
      beats: 2,
      tutor: { say: ["Un primo solo tiene dos divisores: el 1 y él mismo."], doubts: [{ id: "uno", label: "¿El 1 es primo?", message: "No: solo tiene un divisor. Y el 2 es el único primo par." }] },
    },
    {
      title: "Descomponer en factores primos",
      beats: 3,
      tutor: { say: ["Se parte el número en factores hasta que todos son primos."], doubts: [{ id: "camino", label: "¿Importa por dónde empiezo?", message: "No: por cualquier camino se llega a los mismos primos." }] },
    },
    {
      title: "La línea vertical",
      beats: 2,
      tutor: { say: ["Se divide entre el menor primo posible, una y otra vez, hasta llegar a 1."], doubts: [{ id: "criterios", label: "¿Cómo elijo el primo?", message: "Con los criterios de divisibilidad: par → 2; cifras que suman múltiplo de 3 → 3; acaba en 0 o 5 → 5." }] },
    },
    {
      title: "Múltiplos y divisores con primos",
      beats: 2,
      tutor: { say: ["Un divisor se hace con algunos de los primos del número; un múltiplo los tiene todos, y quizá más."], doubts: [{ id: "ej", label: "¿Un ejemplo?", message: "150 = 2 · 3 · 5². El 10 = 2 · 5 es divisor; el 300 = 2² · 3 · 5² es múltiplo." }] },
    },
    {
      title: "Reto: descompón 1 260",
      done: result?.ok === true,
      tutor: { say: ["Descompón 1 260 dividiendo entre primos hasta llegar a 1."], doubts: [{ id: "pista", label: "Dame una pista", message: "1 260 acaba en 0: es divisible entre 2 y entre 5. Sus cifras suman 9: también entre 3." }] },
    },
  ];

  return (
    <Notebook lessonId="n2e-03" title="Descomposición en factores primos" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · cuántos rectángulos">Primos y compuestos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Con 7 fichas solo sale una fila de 7: el 7 es <strong>primo</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Con 12 salen varios rectángulos: el 12 es <strong>compuesto</strong>, se escribe como producto de factores menores.
                    </p>
                    <Note tone="green">El 1 no es primo. El 2 es el único primo par.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Siete fichas en una fila y doce en varios rectángulos">
                    {Array.from({ length: 7 }, (_, i) => (
                      <rect key={i} x={40 + i * 26} y={40} width={22} height={22} fill={`${C.curve}44`} stroke={C.curve} />
                    ))}
                    <text x={240} y={57} fontSize={14} fill={C.ink}>
                      1 · 7
                    </text>
                    {beat >= 1 &&
                      [
                        { w: 6, h: 2, y: 100 },
                        { w: 4, h: 3, y: 180 },
                      ].map((r) =>
                        Array.from({ length: 12 }, (_, i) => (
                          <rect key={`${r.w}-${i}`} x={40 + (i % r.w) * 26} y={r.y + Math.floor(i / r.w) * 26} width={22} height={22} fill={`${C.secant}44`} stroke={C.secant} />
                        )),
                      )}
                    {beat >= 1 && (
                      <>
                        <text x={240} y={130} fontSize={14} fill={C.ink}>
                          2 · 6
                        </text>
                        <text x={240} y={222} fontSize={14} fill={C.ink}>
                          3 · 4
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const node = (x: number, y: number, v: number, prime: boolean) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r={20} fill={prime ? `${C.tangent}44` : "#fffef7"} stroke={prime ? C.tangent : C.ink} strokeWidth={1.8} />
              <text x={x} y={y + 6} textAnchor="middle" fontSize={15} fill={C.ink}>
                {v}
              </text>
            </g>
          );
          const edge = (x1: number, y1: number, x2: number, y2: number) => <line key={`${x1}${y1}${x2}${y2}`} x1={x1} y1={y1 + 20} x2={x2} y2={y2 - 20} stroke={C.ink} strokeWidth={1.4} />;
          return (
            <>
              <PageHeading eyebrow="Explicar · un árbol de factores">Descomponer en factores primos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>180 = 18 · 10.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>18 = 2 · 9 y 10 = 2 · 5. El 2 y el 5 ya son primos (en verde).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>9 = 3 · 3. Ya son todos primos. Los repetidos se escriben como potencias:</p>
                    <Formula tex="180 = 2^2 \cdot 3^2 \cdot 5" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Árbol de factores de 180">
                    {node(240, 40, 180, false)}
                    {edge(240, 40, 140, 120)}
                    {edge(240, 40, 340, 120)}
                    {node(140, 120, 18, false)}
                    {node(340, 120, 10, false)}
                    {beat >= 1 && (
                      <>
                        {edge(140, 120, 90, 200)}
                        {edge(140, 120, 190, 200)}
                        {edge(340, 120, 300, 200)}
                        {edge(340, 120, 380, 200)}
                        {node(90, 200, 2, true)}
                        {node(190, 200, 9, false)}
                        {node(300, 200, 2, true)}
                        {node(380, 200, 5, true)}
                      </>
                    )}
                    {beat >= 2 && (
                      <>
                        {edge(190, 200, 160, 280)}
                        {edge(190, 200, 220, 280)}
                        {node(160, 280, 3, true)}
                        {node(220, 280, 3, true)}
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const rows: [number, number | null][] = [
            [24, 2],
            [12, 2],
            [6, 2],
            [3, 3],
            [1, null],
          ];
          const shown = beat === 0 ? 2 : rows.length;
          return (
            <>
              <PageHeading eyebrow="Explicar · dividir entre primos">La línea vertical</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>A la izquierda, el número; a la derecha, el primo por el que se divide. Debajo, el cociente.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se sigue hasta llegar a 1. Los primos de la derecha son la descomposición:</p>
                    <Formula tex="24 = 2^3 \cdot 3" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Descomposición de 24 con la línea vertical">
                    <line x1={240} x2={240} y1={30} y2={30 + shown * 50} stroke={C.ink} strokeWidth={2} />
                    {rows.slice(0, shown).map(([n, p], i) => (
                      <g key={i}>
                        <text x={220} y={62 + i * 50} textAnchor="end" fontSize={22} fill={C.ink}>
                          {n}
                        </text>
                        {p && (
                          <text x={262} y={62 + i * 50} fontSize={22} fill={C.secant}>
                            {p}
                          </text>
                        )}
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar · con fichas de primos">Múltiplos y divisores con primos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>150 = 2 · 3 · 5². Un divisor usa algunas de sus fichas: 15 = 3 · 5.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un múltiplo las tiene todas, y puede tener más: 300 = 2² · 3 · 5².</p>
                    <Note tone="green">14 = 2 · 7 no es divisor de 150: el 7 no está entre sus fichas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fichas de primos de 150, de un divisor y de un múltiplo">
                    <PrimeChips x={150} y={60} primes={[2, 3, 5, 5]} label="150" />
                    <PrimeChips x={150} y={140} primes={[2, 3, 5, 5]} dim={[0, 3]} label="15" />
                    {beat >= 1 && <PrimeChips x={150} y={220} primes={[2, 2, 3, 5, 5]} label="300" />}
                  </svg>
                </div>
              </div>
            </>
          );
        const { steps, left } = replay(TARGET, state.steps);
        const solved = result?.ok === true;
        const divide = (p: number) => {
          if (left % p !== 0) {
            setWarn(`${nat(left)} no es divisible entre ${p}.`);
            return;
          }
          setWarn(null);
          setState((s) => ({ steps: [...s.steps, p], checked: false }));
        };
        const rows = steps.map((p, i) => ({ n: TARGET / steps.slice(0, i).reduce((x, y) => x * y, 1), p }));
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: descompón 1 260</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Descompón 1 260: elige el primo por el que divides en cada paso, hasta llegar a 1.</p>
                <div className="nb-controls" data-notebook-interactive>
                  {PRIMES.map((p) => (
                    <button key={p} type="button" disabled={left === 1} onClick={() => divide(p)}>
                      Dividir entre {p}
                    </button>
                  ))}
                </div>
                <div className="nb-controls" data-notebook-interactive>
                  <button
                    type="button"
                    disabled={steps.length === 0}
                    onClick={() => {
                      setWarn(null);
                      setState((s) => ({ steps: s.steps.slice(0, -1), checked: false }));
                    }}
                  >
                    Deshacer
                  </button>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                {warn && <Note tone="purple">{warn}</Note>}
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: línea vertical de 1260">
                  <line x1={240} x2={240} y1={12} y2={12 + (rows.length + 1) * 38} stroke={C.ink} strokeWidth={2} />
                  {rows.map((r, i) => (
                    <g key={i}>
                      <text x={222} y={40 + i * 38} textAnchor="end" fontSize={20} fill={C.ink}>
                        {nat(r.n)}
                      </text>
                      <text x={258} y={40 + i * 38} fontSize={20} fill={solved ? C.tangent : C.secant}>
                        {r.p}
                      </text>
                    </g>
                  ))}
                  <text x={222} y={40 + rows.length * 38} textAnchor="end" fontSize={20} fill={solved ? C.tangent : C.ink}>
                    {nat(left)}
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

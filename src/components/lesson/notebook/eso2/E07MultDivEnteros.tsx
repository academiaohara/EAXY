"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Jump, Mark, type Line } from "../naturales-1eso/shared";

const sgn = (v: number) => (v < 0 ? `−${-v}` : String(v));
const par = (v: number) => `(${v < 0 ? "−" : "+"}${Math.abs(v)})`;

/** Reto: (±6) · (±2) : (±3) − (±5) · (±2) tiene que valer 14. */
const ABS = [6, 2, 3, 5, 2];

type State = { s: number[]; checked: boolean };
const INITIAL: State = { s: [1, 1, 1, 1, 1], checked: false };
const validate = (raw: unknown): State => {
  const st = (raw ?? {}) as Partial<State>;
  const s = Array.isArray(st.s) && st.s.length === 5 ? st.s.map((v) => (v === -1 ? -1 : 1)) : INITIAL.s;
  return { s, checked: st.checked === true };
};

export function blocks(s: number[]) {
  const v = ABS.map((a, i) => a * s[i]!);
  const first = (v[0]! * v[1]!) / v[2]!;
  const second = v[3]! * v[4]!;
  return { v, first, second, total: first - second };
}

export function checkSignsProduct(s: number[]) {
  const { first, second, total } = blocks(s);
  if (total === 14) return { ok: true, message: `Conseguido: ${sgn(first)} − (${sgn(second)}) = 14. El primer bloque, positivo; el segundo, negativo.` };
  const hint =
    first < 0
      ? "El primer bloque es negativo: tiene un número impar de signos −."
      : second > 0
        ? "El segundo bloque es positivo, y al restarlo resta: tiene que ser negativo."
        : "";
  return { ok: false, message: `Ahora vale ${sgn(first)} − (${sgn(second)}) = ${sgn(total)}. ${hint}` };
}

export default function E07MultDivEnteros() {
  const [state, setState] = useNotebookState("n2e-07", INITIAL, validate);
  const result = state.checked ? checkSignsProduct(state.s) : null;

  const pages: NotebookPage[] = [
    {
      title: "De dónde sale el signo",
      beats: 2,
      tutor: { say: ["Un producto es una suma repetida. Si el primer factor es negativo, en vez de sumar se resta."], doubts: [{ id: "menos", label: "¿Por qué − por − da +?", message: "Restar tres veces −2 es quitar deudas: es como ganar 6." }] },
    },
    {
      title: "La regla de los signos",
      beats: 3,
      tutor: { say: ["Cada factor negativo da media vuelta al resultado. Signos iguales, positivo; signos distintos, negativo."], doubts: [{ id: "varios", label: "¿Y con varios factores?", message: "Se cuentan los negativos: si hay un número par, positivo; si hay un número impar, negativo." }] },
    },
    {
      title: "Dividir",
      beats: 2,
      tutor: { say: ["La división es la operación inversa del producto y sigue la misma regla de los signos."], doubts: [{ id: "cero", label: "¿Y entre 0?", message: "No se puede dividir entre 0, tampoco con enteros." }] },
    },
    {
      title: "Operaciones combinadas",
      beats: 3,
      tutor: { say: ["Primero paréntesis, después productos y cocientes, y al final sumas y restas."], doubts: [{ id: "error", label: "¿Un error típico?", message: "Hacer 18 − 5 antes que el producto. El 5 va con el paréntesis: 18 − 5 · (−5)." }] },
    },
    {
      title: "Reto: signos para que valga 14",
      done: result?.ok === true,
      tutor: { say: ["Pulsa los números para cambiar su signo hasta que la expresión valga 14."], doubts: [{ id: "pista", label: "Dame una pista", message: "Sin signos: 6 · 2 : 3 = 4 y 5 · 2 = 10. Para que dé 14 hace falta 4 − (−10)." }] },
    },
  ];

  return (
    <Notebook lessonId="n2e-07" title="Multiplicación y división de enteros" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const k = 26,
            ox = 240;
          const line = (y: number) => (
            <g>
              <line x1={ox - 8 * k} x2={ox + 8 * k} y1={y} y2={y} stroke={C.ink} strokeWidth={1.6} />
              {Array.from({ length: 17 }, (_, i) => i - 8).map((v) => (
                <g key={v}>
                  <line x1={ox + v * k} x2={ox + v * k} y1={y - 5} y2={y + 5} stroke={C.ink} />
                  {v % 2 === 0 && (
                    <text x={ox + v * k} y={y + 20} textAnchor="middle" fontSize={11} fill={C.muted}>
                      {sgn(v)}
                    </text>
                  )}
                </g>
              ))}
            </g>
          );
          const jumps = (y: number, dir: number, color: string) =>
            [0, 1, 2].map((i) => <path key={i} d={`M${ox + dir * i * 2 * k},${y} Q${ox + dir * (i * 2 + 1) * k},${y - 40} ${ox + dir * (i + 1) * 2 * k},${y}`} fill="none" stroke={color} strokeWidth={2.2} />);
          return (
            <>
              <PageHeading eyebrow="Explicar · suma repetida">De dónde sale el signo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>(+3) · (−2): se suma tres veces −2.</p>
                    <Formula tex="(-2) + (-2) + (-2) = -6" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>(−3) · (−2): se resta tres veces −2. Restar un negativo es avanzar.</p>
                    <Formula tex="-(-2) - (-2) - (-2) = +6" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Saltos de dos en dos hacia la izquierda y hacia la derecha">
                    {line(120)}
                    {jumps(120, -1, C.derivative)}
                    {beat >= 1 && (
                      <>
                        {line(250)}
                        {jumps(250, 1, C.curve)}
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          const y = 230;
          const ax = (v: number) => 30 + ((v + 16) / 32) * 420;
          const arrow = (to: number, color: string, faded: boolean) => {
            const d = Math.sign(to);
            return (
              <g opacity={faded ? 0.22 : 1}>
                <line x1={ax(0)} x2={ax(to) - d * 10} y1={y} y2={y} stroke={color} strokeWidth={5} strokeLinecap="round" />
                <path d={`M${ax(to)},${y} l${-d * 14},-8 v16 z`} fill={color} />
              </g>
            );
          };
          const turn = (from: number, ry: number, color: string, label: string) => (
            <g>
              <path
                d={`M${ax(from)},${y - 8} A${ax(12) - ax(0)} ${ry} 0 0 ${from > 0 ? 0 : 1} ${ax(-from)},${y - 8}`}
                fill="none"
                stroke={color}
                strokeWidth={1.8}
                strokeDasharray="6 5"
              />
              <path d={`M${ax(-from)},${y - 8} l${from > 0 ? -5 : 5},-10 l${from > 0 ? 8 : -8},2 z`} fill={color} />
              <text x={ax(0)} y={y - 8 - ry - 8} textAnchor="middle" fontSize={14} fontWeight={600} fill={color}>
                {label}
              </text>
            </g>
          );
          return (
            <>
              <PageHeading eyebrow="Explicar · media vuelta por cada negativo">La regla de los signos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>(+3) · (+4) = +12: una flecha de 12 hacia la derecha.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>(−3) · (+4) = −12: un factor negativo da media vuelta a la flecha.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>(−3) · (−4) = +12: el segundo negativo da otra media vuelta y la flecha vuelve a la derecha.</p>
                    <Note tone="green">Signos iguales, producto positivo. Signos distintos, producto negativo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Flecha de 12 que da media vuelta por cada factor negativo">
                    <line x1={16} x2={464} y1={y} y2={y} stroke={C.ink} strokeWidth={1.6} />
                    {Array.from({ length: 17 }, (_, i) => -16 + i * 2).map((v) => (
                      <g key={v}>
                        <line x1={ax(v)} x2={ax(v)} y1={y - (v % 4 === 0 ? 7 : 4)} y2={y + (v % 4 === 0 ? 7 : 4)} stroke={C.ink} />
                        {v % 4 === 0 && (
                          <text x={ax(v)} y={y + 26} textAnchor="middle" fontSize={13} fill={C.muted}>
                            {sgn(v)}
                          </text>
                        )}
                      </g>
                    ))}
                    {arrow(12, C.curve, beat === 1)}
                    {beat >= 1 && arrow(-12, C.derivative, beat >= 2)}
                    {beat >= 1 && turn(12, 92, C.derivative, "media vuelta")}
                    {beat >= 2 && turn(-12, 140, C.curve, "otra media vuelta")}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · la inversa">Dividir</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cada producto da dos divisiones:</p>
                    <Formula tex="(+4) \cdot (-9) = -36" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="(-36) : (+4) = -9 \qquad (-36) : (-9) = +4" />
                    <Note tone="green">Misma regla de los signos que en el producto.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo de un producto y sus dos divisiones">
                    <path d="M240,50 L360,250 L120,250 Z" fill={`${C.curve}14`} stroke={C.curve} strokeWidth={2} />
                    <text x={240} y={110} textAnchor="middle" fontSize={24} fill={C.derivative}>
                      −36
                    </text>
                    <line x1={160} x2={320} y1={160} y2={160} stroke={C.ink} strokeWidth={1.6} />
                    <text x={200} y={215} textAnchor="middle" fontSize={24} fill={C.curve}>
                      +4
                    </text>
                    <text x={240} y={215} textAnchor="middle" fontSize={20} fill={C.ink}>
                      ·
                    </text>
                    <text x={280} y={215} textAnchor="middle" fontSize={24} fill={C.derivative}>
                      −9
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={292} textAnchor="middle" fontSize={14} fill={C.muted}>
                        tapa uno: lo que queda dice cómo calcularlo
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar · el orden">Operaciones combinadas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Formula tex="18 - 5 \cdot (3 - 8)" />
                  <Reveal at={0} beat={beat}>
                    <p>Primero, el paréntesis: 3 − 8 = −5.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Después, el producto: 5 · (−5) = −25.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Al final, la resta: 18 − (−25) = 18 + 25 = 43.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Los tres pasos de 18 − 5 · (3 − 8) sobre la recta">
                    {[80, 178, 276].slice(0, beat + 1).map((y, row) => {
                      const line: Line = { x: (v) => 30 + ((v + 30) / 75) * 420, unx: (p) => ((p - 30) / 420) * 75 - 30, y, min: -30, max: 45 };
                      const faded = row < beat;
                      return (
                        <g key={y} opacity={faded ? 0.35 : 1}>
                          <line x1={line.x(-30) - 8} x2={line.x(45) + 8} y1={y} y2={y} stroke={C.ink} strokeWidth={1.4} />
                          {Array.from({ length: 16 }, (_, i) => -30 + i * 5).map((v) => (
                            <g key={v}>
                              <line x1={line.x(v)} x2={line.x(v)} y1={y - 5} y2={y + 5} stroke={C.ink} />
                              <text x={line.x(v)} y={y + 20} textAnchor="middle" fontSize={11} fill={C.muted}>
                                {sgn(v)}
                              </text>
                            </g>
                          ))}
                          {row === 0 && (
                            <>
                              <Mark line={line} at={3} />
                              <Jump line={line} from={3} to={-5} label="− 8" color={C.secant} />
                              <Mark line={line} at={-5} color={C.secant} />
                            </>
                          )}
                          {row === 1 && (
                            <>
                              {[0, 1, 2, 3, 4].map((k) => (
                                <Jump key={k} line={line} from={-5 * k} to={-5 * (k + 1)} color={C.derivative} />
                              ))}
                              <text x={line.x(-12.5)} y={y - 30} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.derivative}>
                                5 · (−5)
                              </text>
                              <Mark line={line} at={-25} color={C.derivative} />
                            </>
                          )}
                          {row === 2 && (
                            <>
                              <Mark line={line} at={18} />
                              <Jump line={line} from={18} to={43} label="− (−25) = + 25" color={C.curve} />
                              <Mark line={line} at={43} color={C.tangent} />
                              <text x={line.x(43)} y={y + 38} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.tangent}>
                                43
                              </text>
                            </>
                          )}
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const flip = (i: number) => setState((st) => ({ s: st.s.map((v, j) => (j === i ? -v : v)), checked: false }));
        const xs = [40, 120, 200, 300, 380];
        const ops = ["·", ":", "−", "·"];
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: signos para que valga 14</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Pulsa los números para cambiar su signo hasta que la expresión valga 14.</p>
                <p className="nb-caption">Primero productos y cocientes, después la resta.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((st) => ({ ...st, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: expresión con signos que cambian">
                  <g data-notebook-interactive>
                    {ABS.map((a, i) => {
                      const v = a * state.s[i]!;
                      const color = solved ? C.tangent : v < 0 ? C.derivative : C.curve;
                      return (
                        <g
                          key={i}
                          role="button"
                          tabIndex={0}
                          aria-label={`Número ${a}, signo ${v < 0 ? "menos" : "más"}`}
                          style={{ cursor: "pointer" }}
                          onClick={() => flip(i)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              flip(i);
                            }
                          }}
                        >
                          <rect x={xs[i]! - 2} y={128} width={64} height={56} rx={8} fill={`${color}22`} stroke={color} strokeWidth={2} />
                          <text x={xs[i]! + 30} y={165} textAnchor="middle" fontSize={22} fill={color}>
                            {par(v)}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                  {ops.map((o, i) => (
                    <text key={i} x={(xs[i]! + 62 + xs[i + 1]!) / 2} y={164} textAnchor="middle" fontSize={22} fill={C.ink}>
                      {o}
                    </text>
                  ))}
                  <text x={240} y={240} textAnchor="middle" fontSize={20} fill={solved ? C.tangent : C.muted}>
                    objetivo: 14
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

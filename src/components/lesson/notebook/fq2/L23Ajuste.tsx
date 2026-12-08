"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "./atomo";

/** Física y Química 2.º ESO · 05 Cambios físicos y químicos · 3. Conservación de la masa y ajuste de ecuaciones. */

/** Reto: ajustar a N₂ + b H₂ → c NH₃. */
type State = { a: number; b: number; c: number; checked: boolean };
const INITIAL: State = { a: 1, b: 1, c: 1, checked: false };
const k = (v: unknown) => (typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= 6 ? v : 1);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: k(s.a), b: k(s.b), c: k(s.c), checked: s.checked === true };
};

/** Átomos de N y de H a cada lado. */
export const tally = (a: number, b: number, c: number) => ({ nL: 2 * a, hL: 2 * b, nR: c, hR: 3 * c });

const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));

export function checkBalance(a: number, b: number, c: number) {
  if (a === 0 || b === 0 || c === 0) return { ok: false, message: "Ningún coeficiente puede ser 0: todas las sustancias de la ecuación participan." };
  const t = tally(a, b, c);
  if (t.nL !== t.nR) return { ok: false, message: `Hay ${t.nL} átomos de N a la izquierda y ${t.nR} a la derecha.` };
  if (t.hL !== t.hR) return { ok: false, message: `El nitrógeno cuadra, pero hay ${t.hL} átomos de H a la izquierda y ${t.hR} a la derecha.` };
  if (gcd(gcd(a, b), c) > 1) return { ok: false, message: "Está ajustada, pero se puede simplificar: se usan los coeficientes enteros más pequeños posibles." };
  return { ok: true, message: "Conseguido: N₂ + 3 H₂ → 2 NH₃. Dos átomos de N y seis de H a cada lado." };
}

function Tally({ x, n, h, label }: { x: number; n: number; h: number; label: string }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <circle key={`n${i}`} cx={x + (i % 6) * 18} cy={70 + Math.floor(i / 6) * 18} r={7} fill={C.curve} />
      ))}
      {Array.from({ length: h }, (_, i) => (
        <circle key={`h${i}`} cx={x + (i % 6) * 18} cy={130 + Math.floor(i / 6) * 18} r={6} fill="#fffef7" stroke={C.ink} />
      ))}
      <text x={x + 45} y={50} textAnchor="middle" fontSize={13} fill={C.muted}>
        {label}
      </text>
      <text x={x - 12} y={74} textAnchor="end" fontSize={12} fill={C.curve}>
        {n}
      </text>
      <text x={x - 12} y={134} textAnchor="end" fontSize={12} fill={C.ink}>
        {h}
      </text>
    </g>
  );
}

export default function L23Ajuste() {
  const [state, setState] = useNotebookState("fq2-23", INITIAL, validate);
  const result = state.checked ? checkBalance(state.a, state.b, state.c) : null;
  const t = tally(state.a, state.b, state.c);
  const co = (v: number) => (v === 1 ? "" : `${v}\\,`);

  const pages: NotebookPage[] = [
    {
      title: "La masa se conserva",
      beats: 2,
      tutor: {
        say: ["Lavoisier pesó reacciones en recipientes cerrados: la masa no cambia."],
        doubts: [{ id: "abierto", label: "¿Y si se quema algo al aire?", message: "Parece que pierde masa porque los gases se escapan. Si se recogen, la masa total es la misma." }],
      },
    },
    {
      title: "Ajustar una ecuación",
      beats: 3,
      tutor: {
        say: ["Ajustar es poner coeficientes para que haya los mismos átomos de cada elemento a los dos lados."],
        doubts: [{ id: "subindices", label: "¿Puedo cambiar los subíndices?", message: "No: cambiaría la sustancia. H₂O₂ no es agua, es agua oxigenada. Solo se tocan los coeficientes." }],
      },
    },
    {
      title: "Ajusta el amoniaco",
      done: result?.ok === true,
      tutor: {
        say: ["Ajusta la ecuación de formación del amoniaco."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Empieza por el nitrógeno: N₂ tiene dos átomos, NH₃ uno. Luego cuadra el hidrógeno." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-23" title="Conservación de la masa y ajuste de ecuaciones" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · la ley de Lavoisier">La masa se conserva</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En un recipiente cerrado reaccionan 4 g de hidrógeno con 32 g de oxígeno. La balanza marca 36 g.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Después se ha formado agua y la balanza sigue marcando 36 g: <strong>la masa de los reactivos es igual a la de los productos</strong>.</p>
                    <Formula tex="4\ \text{g} + 32\ \text{g} = 36\ \text{g}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Matraz cerrado sobre una balanza antes y después de reaccionar">
                    <rect x={140} y={230} width={200} height={40} rx={6} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
                    <rect x={200} y={240} width={80} height={22} fill={`${C.tangent}33`} stroke={C.tangent} />
                    <text x={240} y={256} textAnchor="middle" fontSize={14} fill={C.tangent}>
                      36 g
                    </text>
                    <path d="M210,110 h60 v20 l40,90 h-140 l40,-90 z" fill="#fffef7" stroke={C.ink} strokeWidth={2} />
                    <rect x={206} y={100} width={68} height={12} fill={C.ink} />
                    {beat === 0 ? (
                      <>
                        <circle cx={220} cy={190} r={8} fill="#fffef7" stroke={C.ink} />
                        <circle cx={260} cy={180} r={10} fill={C.derivative} />
                      </>
                    ) : (
                      <rect x={182} y={196} width={116} height={22} fill={`${C.curve}55`} />
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · contar átomos">Ajustar una ecuación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\mathrm{CH_4} + \mathrm{O_2} \to \mathrm{CO_2} + \mathrm{H_2O}" />
                    <p>Sin ajustar: hay 4 H a la izquierda y 2 a la derecha.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\mathrm{CH_4} + \mathrm{O_2} \to \mathrm{CO_2} + 2\,\mathrm{H_2O}" />
                    <p>Con un 2 delante del agua cuadra el hidrógeno, pero ahora hay 4 O a la derecha.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\mathrm{CH_4} + 2\,\mathrm{O_2} \to \mathrm{CO_2} + 2\,\mathrm{H_2O}" />
                    <Note tone="green">1 C, 4 H y 4 O a cada lado: ajustada.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Átomos de cada lado de la combustión del metano">
                    {(() => {
                      const left = [{ c: 1, h: 4, o: 2 }, { c: 1, h: 4, o: 2 }, { c: 1, h: 4, o: 4 }][beat]!;
                      const right = [{ c: 1, h: 2, o: 3 }, { c: 1, h: 4, o: 4 }, { c: 1, h: 4, o: 4 }][beat]!;
                      const col = (x: number, v: { c: number; h: number; o: number }, label: string) => (
                        <g>
                          <text x={x + 50} y={40} textAnchor="middle" fontSize={13} fill={C.muted}>
                            {label}
                          </text>
                          {(["c", "h", "o"] as const).map((e, r) =>
                            Array.from({ length: v[e] }, (_, i) => (
                              <circle key={`${e}${i}`} cx={x + i * 22} cy={80 + r * 60} r={e === "h" ? 7 : 10} fill={e === "c" ? C.ink : e === "o" ? C.derivative : "#fffef7"} stroke={C.ink} />
                            )),
                          )}
                        </g>
                      );
                      return (
                        <>
                          {col(60, left, "reactivos")}
                          {col(290, right, "productos")}
                          {["C", "H", "O"].map((t, r) => (
                            <text key={t} x={30} y={85 + r * 60} fontSize={14} fill={C.muted}>
                              {t}
                            </text>
                          ))}
                        </>
                      );
                    })()}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Ajusta el amoniaco</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Ajusta la ecuación: nitrógeno e hidrógeno forman amoniaco.</p>
                <p className="nb-caption">Arrastra el punto de cada carril para cambiar su coeficiente. Los átomos de cada lado se cuentan solos.</p>
                <Formula tex={`${co(state.a)}\\mathrm{N_2} + ${co(state.b)}\\mathrm{H_2} \\to ${co(state.c)}\\mathrm{NH_3}`} />
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ajustar la ecuación del amoniaco">
                  <Tally x={60} n={t.nL} h={t.hL} label="izquierda" />
                  <Tally x={290} n={t.nR} h={t.hR} label="derecha" />
                  <Rail x0={60} y={230} width={90} value={state.a} max={6} label="N₂" color={C.curve} onChange={(v) => setState((s) => (s.a === v ? s : { ...s, a: v, checked: false }))} />
                  <Rail x0={60} y={280} width={90} value={state.b} max={6} label="H₂" color={C.ink} onChange={(v) => setState((s) => (s.b === v ? s : { ...s, b: v, checked: false }))} />
                  <Rail x0={290} y={255} width={90} value={state.c} max={6} label="NH₃" color={solved ? C.tangent : C.secant} onChange={(v) => setState((s) => (s.c === v ? s : { ...s, c: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

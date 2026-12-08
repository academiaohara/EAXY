"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { FractionBar } from "../naturales-1eso/shared";

const r2 = (v: number) => Math.round(v * 100) / 100;
const CX = 250,
  CY = 160,
  R = 130;
/** Sector k de n de la tarta, empezando arriba y en el sentido de las agujas del reloj. */
function slice(k: number, n: number) {
  const a0 = (2 * Math.PI * k) / n,
    a1 = (2 * Math.PI * (k + 1)) / n;
  const p = (a: number) => `${r2(CX + R * Math.sin(a))},${r2(CY - R * Math.cos(a))}`;
  return n === 1 ? `M${CX - R},${CY} a${R},${R} 0 1 0 ${2 * R},0 a${R},${R} 0 1 0 ${-2 * R},0` : `M${CX},${CY} L${p(a0)} A${R},${R} 0 0 1 ${p(a1)} Z`;
}

type State = { n: number; on: boolean[]; checked: boolean };
const INITIAL: State = { n: 2, on: [false, false], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const n = Math.round(num(s.n, 2, 2, 24));
  const on = Array.isArray(s.on) && s.on.length === n ? s.on.map((v) => v === true) : Array.from({ length: n }, () => false);
  return { n, on, checked: s.checked === true };
};

/** Reto: partir la tarta para poder marcar 1/3 + 1/4 y marcar lo comido. */
export function checkCake(n: number, on: boolean[]) {
  if (n % 3) return { ok: false, message: `Con ${n} trozos no se puede marcar exactamente 1/3: ${n} no es múltiplo de 3.` };
  if (n % 4) return { ok: false, message: `Con ${n} trozos no se puede marcar exactamente 1/4: ${n} no es múltiplo de 4.` };
  const k = on.filter(Boolean).length;
  const want = n / 3 + n / 4;
  if (k !== want) return { ok: false, message: `Has marcado ${k} de ${n}. Se comen 1/3 + 1/4 de la tarta: ${n / 3} + ${n / 4} trozos.` };
  return { ok: true, message: `Conseguido: ${want}/${n} comido${n === 12 ? "" : ` (= 7/12)`}. Queda 1 − 7/12 = 5/12 de la tarta.` };
}

export default function E18SumaRestaFracciones() {
  const [state, setState] = useNotebookState("n2e-18", INITIAL, validate);
  const result = state.checked ? checkCake(state.n, state.on) : null;

  const pages: NotebookPage[] = [
    {
      title: "Mismo denominador",
      beats: 2,
      tutor: { say: ["Con el mismo denominador, los trozos son iguales: se suman los numeradores."], doubts: [{ id: "abajo", label: "¿Y los denominadores?", message: "No se suman: dicen el tamaño del trozo, que no cambia." }] },
    },
    {
      title: "Distinto denominador",
      beats: 3,
      tutor: { say: ["Si los trozos son distintos, se parten las dos barras en trozos iguales: el m.c.m. de los denominadores."], doubts: [{ id: "mcm", label: "¿Por qué el m.c.m.?", message: "Es el menor número de trozos que sirve para las dos fracciones. Cualquier múltiplo común vale, pero da números más grandes." }] },
    },
    {
      title: "¿Más o menos que 1?",
      beats: 2,
      tutor: { say: ["Antes de calcular, conviene estimar el resultado."], doubts: [{ id: "medio", label: "¿Cómo estimo?", message: "Compara con 1/2: dos fracciones mayores que 1/2 suman más de 1." }] },
    },
    {
      title: "Reto: la tarta",
      done: result?.ok === true,
      tutor: { say: ["Por la mañana se come 1/3 de la tarta y por la tarde 1/4. Parte la tarta y marca lo que se come."], doubts: [{ id: "pista", label: "Dame una pista", message: "Hace falta un número de trozos que sea múltiplo de 3 y de 4 a la vez." }] },
    },
  ];

  return (
    <Notebook lessonId="n2e-18" title="Suma y resta de fracciones" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · trozos iguales">Mismo denominador</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>3/8 y 2/8 están hechas del mismo trozo: el octavo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se juntan los trozos: 3 octavos y 2 octavos son 5 octavos.</p>
                    <Formula tex="\dfrac{3}{8} + \dfrac{2}{8} = \dfrac{3 + 2}{8} = \dfrac{5}{8}" />
                    <Note tone="red">El denominador no se suma: dice el tamaño del trozo, que no cambia.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres octavos más dos octavos son cinco octavos">
                    <FractionBar x={70} y={50} w={360} h={40} d={8} n={3} color={C.curve} />
                    <FractionBar x={70} y={120} w={360} h={40} d={8} n={2} color={C.secant} />
                    <text x={58} y={76} textAnchor="end" fontSize={16} fill={C.ink}>
                      3/8
                    </text>
                    <text x={58} y={146} textAnchor="end" fontSize={16} fill={C.ink}>
                      2/8
                    </text>
                    {beat >= 1 && (
                      <g>
                        {Array.from({ length: 8 }, (_, k) => (
                          <rect key={k} x={70 + k * 45} y={220} width={45} height={40} fill={k < 3 ? `${C.curve}66` : k < 5 ? `${C.secant}66` : "#fffef7"} stroke={C.ink} strokeWidth={1.2} />
                        ))}
                        <text x={58} y={246} textAnchor="end" fontSize={16} fontWeight={700} fill={C.tangent}>
                          5/8
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · partir en trozos iguales">Distinto denominador</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>4/3 − 3/4: tercios y cuartos son trozos distintos. No se pueden restar tal cual.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>m.c.m.(3, 4) = 12: se parten las dos barras en doceavos.</p>
                    <Formula tex="\dfrac{4}{3} = \dfrac{16}{12} \qquad \dfrac{3}{4} = \dfrac{9}{12}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Ahora los trozos son iguales y se restan los numeradores.</p>
                    <Formula tex="\dfrac{16}{12} - \dfrac{9}{12} = \dfrac{7}{12}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro tercios y tres cuartos partidos en doceavos">
                    <FractionBar x={80} y={30} w={300} h={34} d={beat >= 1 ? 12 : 3} n={beat >= 1 ? 16 : 4} color={C.curve} gap={8} />
                    <text x={68} y={53} textAnchor="end" fontSize={16} fill={C.ink}>
                      {beat >= 1 ? "16/12" : "4/3"}
                    </text>
                    <FractionBar x={80} y={150} w={300} h={34} d={beat >= 1 ? 12 : 4} n={beat >= 1 ? 9 : 3} color={C.secant} />
                    <text x={68} y={173} textAnchor="end" fontSize={16} fill={C.ink}>
                      {beat >= 1 ? "9/12" : "3/4"}
                    </text>
                    {beat >= 2 && (
                      <>
                        <FractionBar x={80} y={240} w={300} h={34} d={12} n={7} color={C.tangent} />
                        <text x={68} y={263} textAnchor="end" fontSize={16} fontWeight={700} fill={C.tangent}>
                          7/12
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · estimar">¿Más o menos que 1?</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>3/4 y 5/6 son mayores que 1/2: su suma pasa de 1.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>1/3 y 1/4 son menores que 1/2: su suma no llega a 1.</p>
                    <Note tone="green">Estimar antes de calcular ayuda a detectar errores.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sumas comparadas con la unidad">
                    {[
                      { a: 3 / 4, b: 5 / 6, y: 80, la: "3/4", lb: "5/6" },
                      { a: 1 / 3, b: 1 / 4, y: 200, la: "1/3", lb: "1/4" },
                    ]
                      .filter((_, i) => i <= beat)
                      .map((r) => (
                        <g key={r.y}>
                          <rect x={40} y={r.y} width={r.a * 240} height={34} fill={`${C.curve}66`} stroke={C.curve} />
                          <rect x={40 + r.a * 240} y={r.y} width={r.b * 240} height={34} fill={`${C.secant}66`} stroke={C.secant} />
                          <text x={40 + (r.a * 240) / 2} y={r.y + 54} textAnchor="middle" fontSize={14} fill={C.curve}>
                            {r.la}
                          </text>
                          <text x={40 + r.a * 240 + (r.b * 240) / 2} y={r.y + 54} textAnchor="middle" fontSize={14} fill={C.secant}>
                            {r.lb}
                          </text>
                        </g>
                      ))}
                    <line x1={280} x2={280} y1={50} y2={270} stroke={C.ink} strokeWidth={2} strokeDasharray="6 4" />
                    <text x={280} y={40} textAnchor="middle" fontSize={14} fill={C.ink}>
                      1
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        const { n, on } = state;
        const solved = result?.ok === true;
        const setN = (m: number) => setState({ n: m, on: Array.from({ length: m }, () => false), checked: false });
        const toggle = (k: number) => setState((s) => ({ ...s, on: s.on.map((v, j) => (j === k ? !v : v)), checked: false }));
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: la tarta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Por la mañana se come 1/3 de la tarta y por la tarde 1/4. Parte la tarta en trozos iguales y marca lo que se come.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" disabled={n <= 2} onClick={() => setN(n - 1)}>
                    Menos trozos
                  </button>
                  <button type="button" disabled={n >= 24} onClick={() => setN(n + 1)}>
                    Más trozos
                  </button>
                </div>
                <p className="nb-caption">Cambiar el número de trozos borra lo marcado. Pulsa un trozo para marcarlo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={`Reto: tarta partida en ${n} trozos`}>
                  <g data-notebook-interactive>
                    {on.map((v, k) => (
                      <path
                        key={k}
                        d={slice(k, n)}
                        role="button"
                        tabIndex={0}
                        aria-label={`Trozo ${k + 1}`}
                        aria-pressed={v}
                        fill={v ? `${solved ? C.tangent : C.secant}88` : "#fdf2dc"}
                        stroke={C.ink}
                        strokeWidth={1.4}
                        style={{ cursor: "pointer" }}
                        onClick={() => toggle(k)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            toggle(k);
                          }
                        }}
                      />
                    ))}
                  </g>
                  <text x={440} y={300} textAnchor="end" fontSize={14} fill={C.muted}>
                    {n} trozos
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

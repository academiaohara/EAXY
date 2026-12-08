"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { FractionBar, gcd } from "./shared";

type State = { d: number; n: number; checked: boolean };
const INITIAL: State = { d: 4, n: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const d = Math.round(num(s.d, 4, 1, 20));
  return { d, n: Math.round(num(s.n, 1, 0, d)), checked: s.checked === true };
};

/** Fracción irreducible. */
export const simplify = (n: number, d: number) => {
  const g = gcd(n, d) || 1;
  return [n / g, d / g] as const;
};

/** Reto: una fracción equivalente a 3/5 con denominador 15. */
export function checkEquivalent(d: number, n: number) {
  if (d === 15 && n === 9) return { ok: true, message: "Conseguido: 3/5 = (3 · 3)/(5 · 3) = 9/15. Misma porción de la barra." };
  if (n * 5 === d * 3) return { ok: false, message: `${n}/${d} sí es equivalente a 3/5, pero te piden denominador 15.` };
  if (d !== 15) return { ok: false, message: `La barra está partida en ${d} partes. El denominador tiene que ser 15.` };
  return { ok: false, message: `${n}/15 ${n * 5 < 45 ? "se queda corto" : "se pasa"}: compara con la barra de 3/5.` };
}

export default function N27FraccionesEquivalentes() {
  const [state, setState] = useNotebookState("n1e-27", INITIAL, validate);
  const result = state.checked ? checkEquivalent(state.d, state.n) : null;

  const pages: NotebookPage[] = [
    {
      title: "Misma porción, distinta escritura",
      beats: 3,
      tutor: {
        say: ["Dos fracciones son equivalentes si colorean la misma parte de la unidad."],
        doubts: [
          {
            id: "comprobar",
            label: "¿Cómo lo compruebo sin dibujar?",
            message: "Dividiendo: 1/2 = 0,5 y 2/4 = 0,5. Mismo valor.",
          },
        ],
      },
    },
    {
      title: "Propiedad fundamental",
      beats: 3,
      tutor: {
        say: ["Multiplicar o dividir numerador y denominador por el mismo número da una fracción equivalente."],
        doubts: [
          {
            id: "sumar",
            label: "¿Y si sumo el mismo número?",
            message: "No vale: 1/2 y (1 + 2)/(2 + 2) = 3/4 no son iguales.",
          },
        ],
      },
    },
    {
      title: "Simplificar",
      beats: 3,
      tutor: {
        say: ["Simplificar es dividir los dos términos entre un divisor común, hasta que no se pueda más."],
        doubts: [
          {
            id: "irreducible",
            label: "¿Cuándo paro?",
            message: "Cuando numerador y denominador no tienen divisores comunes: la fracción es irreducible.",
          },
        ],
      },
    },
    {
      title: "Reto: 3/5 con denominador 15",
      done: result?.ok === true,
      tutor: {
        say: ["Parte la barra de abajo y colorea partes hasta que tape lo mismo que 3/5, con denominador 15."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "De 5 a 15 se multiplica por 3. Haz lo mismo con el numerador.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-27"
      title="Fracciones equivalentes"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · fracciones equivalentes">Misma porción, distinta escritura</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>1/2: la barra en 2 partes, 1 coloreada.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>2/4 y 4/8: más partes, más pequeñas. Se colorea lo mismo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\frac{1}{2} = \frac{2}{4} = \frac{4}{8}" />
                    <Note tone="green">Fracciones equivalentes: mismo valor, distinta escritura.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un medio, dos cuartos y cuatro octavos">
                    {[
                      [2, 1],
                      [4, 2],
                      [8, 4],
                    ].map(([d, n], i) =>
                      i === 0 || beat >= 1 ? (
                        <g key={d}>
                          <FractionBar x={50} y={40 + i * 80} w={360} h={44} d={d!} n={n!} color={[C.curve, C.secant, C.point][i]} />
                          <text x={424} y={68 + i * 80} fontSize={16} fill={[C.curve, C.secant, C.point][i]}>
                            {n}/{d}
                          </text>
                        </g>
                      ) : null,
                    )}
                    {beat >= 2 && <line x1={230} x2={230} y1={30} y2={250} stroke={C.tangent} strokeWidth={2} strokeDasharray="5 4" />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · multiplicar los dos términos">Propiedad fundamental</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\frac{3}{4} = \frac{3 \cdot 2}{4 \cdot 2} = \frac{6}{8}" />
                    <p className="nb-caption">Cada cuarto se parte en dos: el doble de partes, el doble de coloreadas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\frac{6}{8} = \frac{6 : 2}{8 : 2} = \frac{3}{4}" />
                    <p className="nb-caption">Dividir también funciona: se juntan las partes de dos en dos.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">Sumar no vale: 1/2 ≠ (1 + 2)/(2 + 2) = 3/4.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres cuartos y seis octavos">
                    <FractionBar x={50} y={60} w={360} h={50} d={4} n={3} />
                    <text x={424} y={92} fontSize={16} fill={C.curve}>
                      3/4
                    </text>
                    <FractionBar x={50} y={160} w={360} h={50} d={8} n={6} color={C.secant} />
                    <text x={424} y={192} fontSize={16} fill={C.secant}>
                      6/8
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          const steps: [number, number][] = [
            [12, 30],
            [6, 15],
            [2, 5],
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · hasta la irreducible">Simplificar</PageHeading>
              <div className="nb-columns">
                <div>
                  {[
                    [String.raw`\frac{12}{30}`, "La fracción de partida."],
                    [String.raw`= \frac{12 : 2}{30 : 2} = \frac{6}{15}`, "Los dos son pares: entre 2."],
                    [String.raw`= \frac{6 : 3}{15 : 3} = \frac{2}{5}`, "Los dos son múltiplos de 3. Ya no hay divisores comunes."],
                  ].map(([tex, why], i) => (
                    <Reveal key={i} at={i} beat={beat}>
                      <div className="nb-step" data-current={i === beat || undefined}>
                        <Formula tex={tex!} />
                        <p className="nb-caption">{why}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Doce treintavos, seis quinceavos y dos quintos">
                    {steps.map(([n, d], i) =>
                      beat >= i ? (
                        <g key={d}>
                          <FractionBar x={50} y={40 + i * 90} w={360} h={44} d={d} n={n} color={i === 2 ? C.tangent : C.curve} />
                          <text x={424} y={68 + i * 90} fontSize={16} fill={C.ink}>
                            {n}/{d}
                          </text>
                        </g>
                      ) : null,
                    )}
                  </svg>
                  <p className="nb-caption">La parte coloreada no cambia: solo cambia el tamaño de los trozos.</p>
                </div>
              </div>
            </>
          );
        }
        const { d, n } = state;
        const x0 = 50,
          w = 360;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">3/5 con denominador 15</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arriba, 3/5. Abajo, arrastra C (el primer corte) o usa los botones para partir la barra, y pulsa partes para colorearlas. Tienes
                  que construir una fracción equivalente a 3/5 con denominador 15.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" disabled={d <= 1} onClick={() => setState((s) => ({ ...s, d: s.d - 1, n: Math.min(s.n, s.d - 1), checked: false }))}>
                    Una parte menos
                  </button>
                  <button type="button" disabled={d >= 20} onClick={() => setState((s) => ({ ...s, d: s.d + 1, checked: false }))}>
                    Una parte más
                  </button>
                </div>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: barra de tres quintos y barra para construir">
                  <FractionBar x={x0} y={40} w={w} h={44} d={5} n={3} color={C.secant} />
                  <text x={x0 + w + 12} y={68} fontSize={16} fill={C.secant}>
                    3/5
                  </text>
                  <line x1={x0 + (w * 3) / 5} x2={x0 + (w * 3) / 5} y1={30} y2={230} stroke={C.secant} strokeDasharray="5 4" />
                  <g data-notebook-interactive>
                    <FractionBar
                      x={x0}
                      y={160}
                      w={w}
                      h={50}
                      d={d}
                      n={n}
                      color={solved ? C.tangent : C.curve}
                      onPart={(i) => setState((s) => ({ ...s, n: s.n === i + 1 ? i : i + 1, checked: false }))}
                    />
                  </g>
                  <text x={x0 + w + 12} y={192} fontSize={16} fill={solved ? C.tangent : C.curve}>
                    {n}/{d}
                  </text>
                  <text x={x0 + w / d} y={130} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.point}>
                    C
                  </text>
                  <DraggablePoint
                    x={x0 + w / d}
                    y={146}
                    label="C"
                    color={C.point}
                    step={4}
                    onMove={(px) => {
                      const cur = x0 + w / d;
                      const delta = px - cur;
                      let next = Math.max(1, Math.min(20, Math.round(w / Math.max(1, px - x0))));
                      if (next === d && Math.abs(delta) > 0 && Math.abs(delta) <= 5) {
                        next = Math.max(1, Math.min(20, d + (delta < 0 ? 1 : -1)));
                      }
                      setState((s) => ({ ...s, d: next, n: Math.min(s.n, next), checked: false }));
                    }}
                  />
                </svg>
                <p className="nb-caption">Línea naranja: hasta dónde llega 3/5.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

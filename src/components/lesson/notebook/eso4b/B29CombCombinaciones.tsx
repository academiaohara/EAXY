"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Tap, toggle } from "../eso4a/probabilidad-dibujo";
import { checkMezclas } from "./comb";

export { checkMezclas };

const PAINTS = ["#e74c3c", "#3498db", "#f1c40f", "#2ecc71"];
const PAINT_NAMES = ["rojo", "azul", "amarillo", "verde"];
const ROWS = 6;

type State = { rows: number[][]; checked: boolean };
const start = () => Array.from({ length: ROWS }, () => [] as number[]);
const INITIAL: State = { rows: start(), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const rows = start().map((_, i) => {
    const r = s.rows?.[i];
    return Array.isArray(r) ? [...new Set(r.filter((v): v is number => Number.isInteger(v) && v >= 0 && v < 4))] : [];
  });
  return { rows, checked: s.checked === true };
};

/** Media de dos colores #rrggbb: la mezcla a partes iguales. */
const mixHex = (a: string, b: string) =>
  `#${[1, 3, 5].map((i) => Math.round((parseInt(a.slice(i, i + 2), 16) + parseInt(b.slice(i, i + 2), 16)) / 2).toString(16).padStart(2, "0")).join("")}`;

/** Bote de pintura. */
function Pot({ x, y, color, on, r = 16 }: { x: number; y: number; color: string; on: boolean; r?: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - r} y={y - r} width={2 * r} height={2 * r} rx={5} fill={on ? color : "#fff"} stroke={color} strokeWidth={2.4} opacity={on ? 1 : 0.6} />
      {on && <path d={`M${x - 6},${y} l4,5 l8,-10`} fill="none" stroke="#fff" strokeWidth={2.4} />}
    </g>
  );
}

export default function B29CombCombinaciones() {
  const [state, setState] = useNotebookState("n4b-29", INITIAL, validate);
  const result = state.checked ? checkMezclas(state.rows) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Elegir sin importar el orden",
      beats: 3,
      tutor: {
        say: ["De m elementos se toman n, sin que importe el orden y sin repetir: son las combinaciones."],
        doubts: [{ id: "dividir", label: "¿Por qué se divide entre Pₙ?", message: "Cada grupo de n elementos aparece en n! órdenes dentro de las variaciones." }],
      },
    },
    {
      title: "Mezclas y exámenes",
      beats: 3,
      tutor: {
        say: ["Una mezcla a partes iguales no depende del orden en que se echan los colores."],
        doubts: [{ id: "simetria", label: "¿Por qué C₇,₅ = C₇,₂?", message: "Elegir los 5 problemas que haces es lo mismo que elegir los 2 que dejas." }],
      },
    },
    {
      title: "Planos por tres puntos",
      beats: 3,
      tutor: {
        say: ["Tres puntos no alineados determinan un plano, y da igual en qué orden se nombren."],
        doubts: [{ id: "alineados", label: "¿Por qué sin tres alineados?", message: "Si tres estuvieran alineados no determinarían un plano y habría que descontarlos." }],
      },
    },
    {
      title: "Reto: mezclas de dos colores",
      done: solved,
      tutor: {
        say: ["Cada fila es una mezcla de dos botes a partes iguales. Toca los botes para elegir 2 en cada fila, sin repetir mezclas."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Rojo con azul, rojo con amarillo, rojo con verde… y después sin el rojo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-29" title="Combinaciones" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · combinaciones">Elegir sin importar el orden</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">De 6 elementos se toman 4 sin importar el orden.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Con orden serían V₆,₄ = 6 · 5 · 4 · 3 = 360.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada grupo de 4 aparece P₄ = 24 veces.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="C_{6,4} = \dfrac{V_{6,4}}{P_4} = \dfrac{360}{24} = 15" />
                    <Formula tex="C_{m,n} = \dfrac{V_{m,n}}{P_n} = \dbinom{m}{n}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Variaciones agrupadas en combinaciones">
                    <rect x={40} y={60} width={180} height={200} rx={10} fill={`${C.point}12`} stroke={C.point} />
                    <text x={130} y={50} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.point}>
                      V₆,₄ = 360
                    </text>
                    {Array.from({ length: 15 }, (_, g) =>
                      Array.from({ length: 24 }, (_, k) => (
                        <rect key={`${g}-${k}`} x={50 + (g % 3) * 56 + (k % 6) * 8} y={70 + Math.floor(g / 3) * 38 + Math.floor(k / 6) * 8} width={6} height={6} fill={beat >= 1 ? PAINTS[g % 4] : C.point} opacity={0.7} />
                      )),
                    )}
                    {beat >= 2 && (
                      <>
                        <text x={260} y={165} fontSize={26} fill={C.muted}>
                          →
                        </text>
                        <rect x={300} y={60} width={150} height={200} rx={10} fill={`${C.tangent}12`} stroke={C.tangent} />
                        <text x={375} y={50} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                          C₆,₄ = 15
                        </text>
                        {Array.from({ length: 15 }, (_, g) => (
                          <circle key={g} cx={325 + (g % 3) * 50} cy={82 + Math.floor(g / 3) * 38} r={12} fill={PAINTS[g % 4]} opacity={0.7} />
                        ))}
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · dos ejemplos">Mezclas y exámenes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Mezclas de 3 colores a partes iguales con 8 tarros:</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="C_{8,3} = \dfrac{8 \cdot 7 \cdot 6}{3 \cdot 2 \cdot 1} = 56" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Elegir 5 problemas de 7 en un examen:</p>
                    <Formula tex="C_{7,5} = \dfrac{7 \cdot 6 \cdot 5 \cdot 4 \cdot 3}{5!} = 21" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Es lo mismo que elegir los 2 que no haces: C₇,₂ = 7 · 6 : 2 = 21.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Siete problemas, cinco elegidos">
                    {Array.from({ length: 7 }, (_, i) => {
                      const chosen = beat >= 1 && i < 5;
                      return (
                        <g key={i}>
                          <rect x={30 + i * 62} y={120} width={52} height={68} rx={6} fill={chosen ? `${C.tangent}33` : "#fff"} stroke={beat >= 2 && !chosen ? C.secant : C.curve} strokeWidth={2} />
                          <text x={56 + i * 62} y={160} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.ink}>
                            {i + 1}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · geometría">Planos por tres puntos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">6 puntos del espacio, sin tres alineados ni cuatro en un plano.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Cada plano queda fijado por 3 de los puntos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="C_{6,3} = \dfrac{6 \cdot 5 \cdot 4}{3 \cdot 2 \cdot 1} = 20" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">El plano ABC es el mismo que el plano CBA: no importa el orden.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Seis puntos y un plano por tres de ellos">
                    {beat >= 0 && <polygon points="120,90 300,60 230,230" fill={`${C.point}22`} stroke={C.point} strokeWidth={1.6} />}
                    {[
                      [120, 90],
                      [300, 60],
                      [230, 230],
                      [380, 180],
                      [90, 240],
                      [400, 280],
                    ].map(([x, y], i) => (
                      <g key={i}>
                        <circle cx={x} cy={y} r={6} fill={C.ink} />
                        <text x={x + 10} y={y - 8} fontSize={13} fontWeight={700} fill={C.ink}>
                          {String.fromCharCode(65 + i)}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Mezclas de dos colores</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Hay 4 botes. En cada fila, toca <strong>2 botes</strong> para hacer una mezcla. Consigue <strong>6 mezclas distintas</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: seis mezclas de dos colores" data-notebook-interactive="true">
                  {state.rows.map((r, i) => {
                    const y = 34 + i * 48;
                    const mix = r.length === 2 ? mixHex(PAINTS[r[0]], PAINTS[r[1]]) : null;
                    return (
                      <g key={i}>
                        {PAINTS.map((c, k) => (
                          <Tap
                            key={k}
                            label={`Mezcla ${i + 1}, bote ${PAINT_NAMES[k]}`}
                            pressed={r.includes(k)}
                            onTap={() => setState((s) => ({ rows: s.rows.map((row, a) => (a === i ? toggle(row, k) : row)), checked: false }))}
                          >
                            <rect x={80 + k * 54 - 20} y={y - 20} width={40} height={40} fill="transparent" />
                            <Pot x={80 + k * 54} y={y} color={c} on={r.includes(k)} />
                          </Tap>
                        ))}
                        <text x={310} y={y + 5} fontSize={18} fill={C.muted} pointerEvents="none">
                          →
                        </text>
                        <circle cx={360} cy={y} r={17} fill={mix ?? "#fff"} stroke={r.length > 2 ? C.secant : C.muted} strokeDasharray={mix ? undefined : "4 3"} pointerEvents="none" />
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

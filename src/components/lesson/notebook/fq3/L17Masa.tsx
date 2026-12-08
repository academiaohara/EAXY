"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";

/** Física y Química 3.º ESO · 04 La reacción química · 2. Conservación de la masa y cálculos con masas. */

/** Reto: 24 g de magnesio forman 40 g de óxido de magnesio. ¿Cuánto oxígeno ha reaccionado? */
export const MG = 24;
export const MGO = 40;

type State = { o2: number; checked: boolean };
const INITIAL: State = { o2: 6, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.o2 === "number" && Number.isInteger(s.o2 / 2) && s.o2 >= 0 && s.o2 <= 30;
  return { o2: ok ? (s.o2 as number) : 6, checked: s.checked === true };
};

/** Inclinación del brazo (grados, positiva si baja el plato derecho). */
export const tilt = (left: number, right: number) => Math.max(-14, Math.min(14, (right - left) * 1.2));

export function checkLavoisier(o2: number) {
  const left = MG + o2;
  if (left === MGO) return { ok: true, message: "Conseguido: 24 g de Mg + 16 g de O₂ = 40 g de MgO. La masa de los reactivos es igual a la de los productos." };
  return {
    ok: false,
    message: `A la izquierda hay 24 + ${o2} = ${left} g y a la derecha 40 g. ${left < MGO ? "Falta oxígeno: la balanza baja del lado del óxido." : "Sobra oxígeno: la balanza baja del lado de los reactivos."}`,
  };
}

/** Balanza de brazos iguales con un rótulo en cada plato. */
function Balance({ left, right, leftLabel, rightLabel, color = C.ink }: { left: number; right: number; leftLabel: string; rightLabel: string; color?: string }) {
  const a = (tilt(left, right) * Math.PI) / 180;
  const cx = 240;
  const cy = 90;
  const L = 150;
  const lx = cx - L * Math.cos(a);
  const ly = cy - L * Math.sin(a);
  const rx = cx + L * Math.cos(a);
  const ry = cy + L * Math.sin(a);
  return (
    <g>
      <path d={`M${cx},${cy} L${cx - 30},230 H${cx + 30} z`} fill={`${C.muted}33`} stroke={C.ink} />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={color} strokeWidth={5} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={6} fill={C.ink} />
      {[
        [lx, ly, leftLabel],
        [rx, ry, rightLabel],
      ].map(([x, y, label], i) => (
        <g key={i}>
          <line x1={x as number} y1={y as number} x2={x as number} y2={(y as number) + 50} stroke={C.muted} />
          <path d={`M${(x as number) - 50},${(y as number) + 50} q50,30 100,0 z`} fill="#fffef7" stroke={C.ink} />
          <text x={x as number} y={(y as number) + 44} textAnchor="middle" fontSize={14} fill={C.ink}>
            {label as string}
          </text>
        </g>
      ))}
    </g>
  );
}

export default function L17Masa() {
  const [state, setState] = useNotebookState("fq3-17", INITIAL, validate);
  const result = state.checked ? checkLavoisier(state.o2) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Ley de Lavoisier",
      beats: 2,
      tutor: {
        say: ["En una reacción química, la masa de los reactivos es igual a la masa de los productos."],
        doubts: [{ id: "vela", label: "¿Y una vela que se consume?", message: "Parece que pierde masa porque el CO₂ y el vapor de agua escapan al aire. Si se recogieran, la masa total sería la misma." }],
      },
    },
    {
      title: "Cálculo en tres pasos",
      beats: 3,
      tutor: {
        say: ["Con la ecuación ajustada se pasa de los gramos de una sustancia a los gramos de otra."],
        doubts: [{ id: "proust", label: "¿Siempre en la misma proporción?", message: "Sí: los reactivos reaccionan en proporciones fijas de masa (ley de Proust). 4 g de H₂ siempre con 32 g de O₂." }],
      },
    },
    {
      title: "Equilibra la balanza",
      done: solved,
      tutor: {
        say: ["Al quemar 24 g de magnesio se forman 40 g de óxido de magnesio. Pon en el plato el oxígeno que ha reaccionado."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Los dos platos tienen que pesar lo mismo: la masa se conserva." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-17" title="Conservación de la masa y cálculos con masas" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · los átomos se conservan">Ley de Lavoisier</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Lavoisier (1789) pesó reacciones en recipientes cerrados: la masa total no cambiaba.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Es lógico: los átomos no se crean ni se destruyen, solo se reorganizan.</p>
                    <Formula tex="12\ \text{g de C} + 32\ \text{g de O}_2 = 44\ \text{g de CO}_2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Balanza equilibrada con reactivos y productos">
                    <Balance left={44} right={44} leftLabel="C + O₂ · 44 g" rightLabel={beat >= 1 ? "CO₂ · 44 g" : "?"} />
                    <text x={240} y={280} textAnchor="middle" fontSize={14} fill={C.ink}>
                      {beat >= 1 ? "reactivos = productos" : "antes de reaccionar … después"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · gramos → moles → gramos">Cálculo en tres pasos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En 2 H₂ + O₂ → 2 H₂O, ¿cuánta agua dan 4 g de H₂? Primero, a moles:</p>
                    <Formula tex="n = \dfrac{4}{2} = 2\ \text{mol de H}_2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los coeficientes dicen que 2 mol de H₂ dan 2 mol de H₂O.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="m = 2 \cdot 18 = 36\ \text{g de H}_2\text{O}" />
                    <Note tone="green">Gramos → moles → coeficientes → gramos.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Paso de gramos a moles, de moles a moles y de moles a gramos">
                    {["4 g H₂", "2 mol H₂", "2 mol H₂O", "36 g H₂O"].map((t, i) => (
                      <g key={t} opacity={beat >= Math.max(0, i - 1) ? 1 : 0.15}>
                        <rect x={20 + i * 116} y={130} width={96} height={50} rx={8} fill="#fffef7" stroke={i === 3 ? C.tangent : C.ink} />
                        <text x={68 + i * 116} y={161} textAnchor="middle" fontSize={14} fill={C.ink}>
                          {t}
                        </text>
                        {i > 0 && <Arrow x1={118 + (i - 1) * 116} y1={155} x2={134 + (i - 1) * 116} y2={155} color={C.muted} />}
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Equilibra la balanza</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Al quemar 24 g de magnesio se forman 40 g de óxido de magnesio. ¿Cuántos gramos de oxígeno han reaccionado?</p>
                <p className="nb-caption">Arrastra el punto de la escala de oxígeno hasta que la balanza quede equilibrada.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: oxígeno que equilibra la balanza del magnesio">
                  <Balance left={MG + state.o2} right={MGO} leftLabel={`24 g Mg + ${state.o2} g O₂`} rightLabel="40 g MgO" color={solved ? C.tangent : C.ink} />
                  <Scale x0={110} y={280} width={240} min={0} max={30} step={2} value={state.o2} label="O₂" unit="g" color={C.derivative} onChange={(o2) => setState((s) => (s.o2 === o2 ? s : { o2, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

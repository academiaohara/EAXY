"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";

import { hsub } from "../svg-sub";
import { ManzanaNewtonSketch } from "./tema9-sketches";
/** Física y Química 4.º ESO · 09 Fuerzas gravitatorias · 1. Ley de la gravitación universal. */

/** Reto: dos esferas se atraen con F₀ a la distancia d₀. ¿A qué distancia la fuerza es F₀ / 4? → 2 d₀. */
type State = { d: number; checked: boolean };
const INITIAL: State = { d: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.d === "number" && Number.isInteger(s.d * 2) && s.d >= 1 && s.d <= 4;
  return { d: ok ? (s.d as number) : 1, checked: s.checked === true };
};

/** Fuerza relativa F / F₀ a la distancia d (en múltiplos de d₀), con masas en múltiplos de las iniciales. */
export const relForce = (d: number, k1 = 1, k2 = 1) => (k1 * k2) / (d * d);

export function checkDistance(d: number) {
  const f = relForce(d);
  if (f === 0.25)
    return { ok: true, message: "Conseguido: al doble de distancia, F = F₀ / 2² = F₀ / 4. La fuerza baja con el cuadrado de la distancia." };
  const frac = d === 1 ? "F₀" : `F₀ / ${num(d * d)}`;
  return { ok: false, message: `A ${num(d)} d₀ la fuerza es F₀ / ${num(d)}² = ${frac}. Tiene que quedar F₀ / 4.` };
}

const r2 = (n: number) => Number(n.toFixed(2));

/** Dos esferas a una distancia d (en múltiplos de d₀ = 80 px) con sus fuerzas de atracción. */
function Pair({ d, color, k1 = 1 }: { d: number; color: string; k1?: number }) {
  const x1 = 100;
  const x2 = r2(100 + d * 80);
  const f = r2(relForce(d, k1) * 96);
  const r1 = 18 + 6 * (k1 - 1);
  return (
    <g pointerEvents="none">
      <path d={`M${x1} 83V148H${x2}V108`} stroke="#b3bfca" fill="none" strokeDasharray="3 4" />
      <circle cx={x1} cy={148} r={r1} fill="#fffef7" stroke={C.curve} strokeWidth={2} />
      <circle cx={x1} cy={148} r={r1 - 1} fill={`${C.curve}36`} />
      <text x={x1} y={152} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.ink}>
        {hsub(k1 === 2 ? "2 m₁" : "m₁")}
      </text>
      <circle cx={x2} cy={148} r={18} fill="#fffef7" stroke={C.derivative} strokeWidth={2} />
      <circle cx={x2} cy={148} r={17} fill={`${C.derivative}36`} />
      <text x={x2} y={152} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.ink}>
        {hsub("m₂")}
      </text>
      <Arrow x1={x1} y1={83} x2={r2(x1 + f)} y2={83} color={color} />
      <Arrow x1={x2} y1={108} x2={r2(x2 - f)} y2={108} color={color} />
      <line x1={x1} x2={x1} y1={182} y2={192} stroke={C.muted} strokeWidth={1.3} />
      <line x1={x2} x2={x2} y1={182} y2={192} stroke={C.muted} strokeWidth={1.3} />
      <line x1={x1} x2={x2} y1={187} y2={187} stroke={C.muted} strokeDasharray="4 4" strokeWidth={1.4} />
      <rect x={r2((x1 + x2) / 2 - 26)} y={196} width={52} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
      <text x={r2((x1 + x2) / 2)} y={211} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
        {hsub(d === 1 ? "d₀" : `${num(d)} d₀`)}
      </text>
    </g>
  );
}

export default function L38Gravitacion() {
  const [state, setState] = useNotebookState("fq4-38", INITIAL, validate);
  const result = state.checked ? checkDistance(state.d) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Todo atrae a todo",
      beats: 2,
      tutor: {
        say: ["Dos cuerpos cualesquiera se atraen con una fuerza proporcional a sus masas e inversa al cuadrado de la distancia."],
        doubts: [
          {
            id: "noto",
            label: "¿Por qué no noto la atracción de una mesa?",
            message: "Porque G es diminuta: solo con masas enormes, como la Tierra, la fuerza se nota.",
          },
        ],
      },
    },
    {
      title: "Masa y distancia",
      beats: 2,
      tutor: {
        say: ["Si una masa se duplica, la fuerza se duplica. Si la distancia se duplica, la fuerza se divide entre 4."],
        doubts: [
          {
            id: "parejas",
            label: "¿Quién atrae más a quién?",
            message: "Las dos fuerzas son iguales y opuestas (tercera ley). La Tierra te atrae lo mismo que tú a ella.",
          },
        ],
      },
    },
    {
      title: "Aleja las esferas",
      done: solved,
      tutor: {
        say: ["Dos esferas se atraen con una fuerza F₀ a la distancia d₀. Sepáralas hasta que la fuerza sea la cuarta parte."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "F ∝ 1 / d². ¿Qué número al cuadrado da 4?" }],
      },
    },
  ];

  return (
    <Notebook
      lessonId="fq4-38"
      title="Ley de la gravitación universal"
      level="Física y Química; 4.º ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; Newton, 1687">Todo atrae a todo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="F = G\,\dfrac{m_1\,m_2}{d^2}" />
                    <p>G = 6,674 · 10⁻¹¹ N·m²/kg². La fuerza siempre es atractiva.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Dos personas de 70 kg a 1 m se atraen con unos 3 · 10⁻⁷ N: nada perceptible.</p>
                    <Note tone="blue">La misma ley explica la caída de una manzana y la órbita de la Luna.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos masas que se atraen">
                    <rect x={22} y={18} width={436} height={280} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} pointerEvents="none" />
                    <ManzanaNewtonSketch x={414} y={62} w={48} opacity={0.85} />
                    <rect x={110} y={32} width={252} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} pointerEvents="none" />
                    <text x={236} y={48} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.point} pointerEvents="none">
                      {hsub("Fuerza siempre atractiva · F ∝ 1 / d²")}
                    </text>
                    <Pair d={beat >= 1 ? 3 : 2} color={C.point} />
                    <rect x={126} y={248} width={228} height={26} rx={13} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} pointerEvents="none" />
                    <text x={240} y={265} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted} pointerEvents="none">
                      {beat >= 1 ? "Al separarse, las flechas se acortan rápido" : "Ambas masas tiran una de la otra por igual"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; proporcionalidad">Masa y distancia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Doble de masa en una de las esferas → doble de fuerza.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Doble de distancia → fuerza entre 4. Triple → entre 9.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Efecto de la masa y de la distancia en la fuerza">
                    <rect x={22} y={18} width={436} height={280} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} pointerEvents="none" />
                    <rect
                      x={92}
                      y={32}
                      width={296}
                      height={24}
                      rx={12}
                      fill="#fffef7"
                      stroke={beat === 0 ? C.tangent : C.derivative}
                      strokeOpacity={0.5}
                      strokeWidth={1.1}
                      pointerEvents="none"
                    />
                    <text
                      x={240}
                      y={48}
                      textAnchor="middle"
                      fontSize={12}
                      fontWeight={600}
                      fill={beat === 0 ? C.tangent : C.derivative}
                      pointerEvents="none"
                    >
                      {beat === 0 ? "Doble de masa en m₁ → fuerza doble" : "Triple de distancia → fuerza 9 veces menor"}
                    </text>
                    {beat === 0 ? <Pair d={2} k1={2} color={C.tangent} /> : <Pair d={3} color={C.derivative} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Aleja las esferas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Dos esferas se atraen con una fuerza F₀ cuando están a la distancia d₀. ¿A qué distancia la fuerza es F₀ / 4?
                </p>
                <p className="nb-caption">
                  Arrastra la esfera naranja para separar los centros. Compara la fuerza actual con la de partida y observa cómo cambian ambas
                  flechas.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: distancia a la que la fuerza es la cuarta parte">
                  <rect x={22} y={12} width={436} height={290} rx={15} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} pointerEvents="none" />
                  <rect
                    x={122}
                    y={24}
                    width={236}
                    height={24}
                    rx={12}
                    fill="#fffef7"
                    stroke={solved ? C.tangent : "#d9d0be"}
                    strokeWidth={1.2}
                    pointerEvents="none"
                  />
                  <text x={240} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={solved ? C.tangent : C.ink} pointerEvents="none">
                    {hsub(state.d === 1 ? "d = d₀ · F = F₀" : `d = ${num(state.d)} d₀ · F = F₀ / ${num(state.d * state.d)}`)}
                  </text>
                  <Pair d={state.d} color={solved ? C.tangent : C.point} />
                  <DraggablePoint
                    x={100 + 80 * state.d}
                    y={128}
                    color={C.derivative}
                    step={40}
                    label={`Separación de ${num(state.d)} veces la distancia inicial`}
                    hitArea={{ x: 80 + 80 * state.d, y: 114, width: 40, height: 56 }}
                    onMove={(x) => {
                      const d = Math.min(4, Math.max(1, Math.round((x - 100) / 40) / 2));
                      if (d !== state.d) setState({ d, checked: false });
                    }}
                  />
                  <g pointerEvents="none">
                    <text x="152" y="251" textAnchor="end" fill={C.muted} fontSize="14">
                      Inicial
                    </text>
                    <text x="152" y="279" textAnchor="end" fill={C.ink} fontSize="14">
                      Actual
                    </text>
                    <rect x="166" y="240" width="216" height="12" rx="5" fill="#c1d0db" />
                    <rect x="166" y="268" width={216 * relForce(state.d)} height="12" rx="5" fill={solved ? C.tangent : C.point} />
                  </g>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** Física y Química 2.º ESO · 04 Estructura de la materia: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Partículas de un átomo",
    level: "basico",
    lesson: 2,
    statement: "Un átomo de sodio tiene $Z = 11$ y $A = 23$. ¿Cuántos protones, electrones y neutrones tiene?",
    steps: [
      { tex: String.raw`p^+ = Z = 11`, say: "Contamos los protones: es el número atómico." },
      { tex: String.raw`e^- = 11`, say: "Contamos los electrones: en un átomo neutro, tantos como protones." },
      { tex: String.raw`n = A - Z = 23 - 11 = 12`, say: "Restamos al número másico los protones para obtener los neutrones.", fig: { from: 0 } },
    ],
    answer: "11 protones, 11 electrones y 12 neutrones",
  },
  {
    title: "Iones",
    level: "basico",
    lesson: 3,
    statement: String.raw`¿Cuántos electrones tienen el ion $\text{Mg}^{2+}$ $(Z = 12)$ y el ion $\text{Cl}^{-}$ $(Z = 17)$?`,
    steps: [
      { tex: String.raw`\mathrm{Mg^{2+}}: \ 12 - 2 = 10\ e^-`, say: "Restamos los electrones que ha perdido el catión: carga positiva." },
      { tex: String.raw`\mathrm{Cl^{-}}: \ 17 + 1 = 18\ e^-`, say: "Sumamos el electrón que ha ganado el anión: carga negativa." },
    ],
    answer: "Mg²⁺ tiene 10 electrones y Cl⁻, 18",
    answerTex: String.raw`\mathrm{Mg^{2+}}: 10\ e^- \qquad \mathrm{Cl^{-}}: 18\ e^-`,
  },
  {
    title: "Isótopos",
    level: "medio",
    lesson: 3,
    statement: "Compara los isótopos carbono-12 y carbono-14 $(Z = 6)$.",
    steps: [
      { say: "Comprobamos que son el mismo elemento: 6 protones y, siendo neutros, 6 electrones." },
      { tex: String.raw`n_{12} = 12 - 6 = 6 \qquad n_{14} = 14 - 6 = 8`, say: "Calculamos lo que cambia: el número de neutrones." },
    ],
    answer: "Mismos protones y electrones (6); 6 y 8 neutrones",
  },
  {
    title: "Masa atómica media",
    level: "medio",
    lesson: 3,
    statement: <p>El cloro natural tiene un 75 % de cloro-35 y un 25 % de cloro-37. ¿Cuál es su masa atómica media?</p>,
    steps: [
      { tex: String.raw`\bar m = 35 \cdot 0{,}75 + 37 \cdot 0{,}25`, say: "Hacemos la media ponderada: cada masa por su abundancia.", fig: { from: 0 } },
      { tex: String.raw`26{,}25 + 9{,}25 = 35{,}5\ \text{u}`, say: "Sumamos.", note: "Queda más cerca de 35 porque es el isótopo más abundante." },
    ],
    answer: "35,5 u",
  },
  {
    title: "Situar un elemento en la tabla",
    level: "reto",
    lesson: 4,
    statement: "Un elemento tiene $Z = 12$. ¿En qué grupo y periodo está? ¿Qué ion tiende a formar?",
    steps: [
      { tex: String.raw`2,\ 8,\ 2`, say: "Repartimos los 12 electrones por capas: tres capas, dos en la última." },
      { say: "Leemos su lugar: tres capas, periodo 3; dos electrones de valencia, grupo 2. Es el magnesio.", fig: { from: 0 } },
      { tex: String.raw`\mathrm{Mg} \to \mathrm{Mg^{2+}} + 2e^-`, say: "Escribimos el ion que forma: pierde con facilidad esos dos electrones." },
    ],
    answer: "Grupo 2, periodo 3 (magnesio); forma Mg²⁺",
    answerTex: String.raw`\text{grupo } 2,\ \text{periodo } 3 \qquad \mathrm{Mg^{2+}}`,
  },
  {
    title: "Leer una fórmula",
    level: "reto",
    lesson: 5,
    statement: String.raw`¿Qué átomos forman una molécula de agua, $\text{H}_2\text{O}$, y una de dióxido de carbono, $\text{CO}_2$? Calcula la masa molecular del agua: $\text{H} = 1\ \text{u}$, $\text{O} = 16\ \text{u}$.`,
    steps: [
      {
        tex: String.raw`\mathrm{H_2O} \to 2\mkern2mu\mathrm{H} + \mathrm{O} \qquad \mathrm{CO_2} \to \mathrm{C} + 2\mkern2mu\mathrm{O}`,
        say: "Contamos cuántos átomos de cada elemento contiene la molécula: el subíndice indica cuántos hay.",
        note: {
          q: "¿Por qué no aparece un 1 junto al oxígeno?",
          a: "Porque cuando un elemento no tiene subíndice, significa que hay un solo átomo.",
        },
      },
      {
        tex: String.raw`M(\mathrm{H_2O}) = 2 \cdot 1 + 16 = 18\ \text{u}`,
        say: "Multiplicamos la cantidad de átomos por su masa atómica y sumamos los resultados.",
      },
    ],
    answer: "Agua: 2H y O, 18 u; CO₂: C y 2O",
    answerTex: String.raw`M(\mathrm{H_2O}) = 18\ \text{u}`,
  },
];

/** Modelo de capas del sodio: núcleo y electrones 2, 8, 1. */
function Sodio({ beat }: { beat: number }) {
  const k = useTween(beat >= 1 ? 1 : 0, beat, 1600);
  const cx = 240,
    cy = 140;
  const shells = [2, 8, 1];
  const shown = Math.round(11 * k);
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Átomo de sodio en capas">
      <circle cx={cx} cy={cy} r={28} fill={`${C.derivative}33`} stroke={C.derivative} strokeWidth={2} />
      <text x={cx} y={cy - 2} textAnchor="middle" fontSize={13} fill={C.derivative}>
        11 p
      </text>
      <text x={cx} y={cy + 14} textAnchor="middle" fontSize={13} fill={C.ink}>
        12 n
      </text>
      {shells.map((n, s) => {
        const r = 54 + s * 36;
        return (
          <g key={s}>
            <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.muted} strokeDasharray="4 4" />
            {Array.from({ length: n }, (_, i) => {
              const idx = shells.slice(0, s).reduce((t, v) => t + v, 0) + i;
              const a = (2 * Math.PI * i) / n - Math.PI / 2;
              return <circle key={i} cx={cx + r * Math.cos(a)} cy={cy + r * Math.sin(a)} r={6} fill={C.curve} opacity={idx < shown ? 1 : 0} />;
            })}
          </g>
        );
      })}
    </svg>
  );
}

function Abundancias({ beat }: { beat: number }) {
  const k = useTween(beat >= 1 ? 1 : 0, beat, 1600);
  const X = (m: number) => 80 + (m - 34) * 100;
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="Abundancia de los isótopos del cloro">
      <line x1={50} x2={440} y1={200} y2={200} stroke={C.ink} />
      {[34, 35, 36, 37, 38].map((m) => (
        <text key={m} x={X(m)} y={220} textAnchor="middle" fontSize={13} fill={C.muted}>
          {m}
        </text>
      ))}
      <rect x={X(35) - 20} y={200 - 150 * k} width={40} height={150 * k} fill={`${C.curve}55`} stroke={C.curve} />
      <rect x={X(37) - 20} y={200 - 50 * k} width={40} height={50 * k} fill={`${C.secant}55`} stroke={C.secant} />
      <text x={X(35)} y={190 - 150 * k} textAnchor="middle" fontSize={14} fill={C.curve}>
        75 %
      </text>
      <text x={X(37)} y={190 - 50 * k} textAnchor="middle" fontSize={14} fill={C.secant}>
        25 %
      </text>
      <line x1={X(35.5)} x2={X(35.5)} y1={30} y2={204} stroke={C.derivative} strokeWidth={2} strokeDasharray="5 4" opacity={k} />
      <text x={X(35.5) + 6} y={40} fontSize={14} fill={C.derivative} opacity={k}>
        35,5
      </text>
    </svg>
  );
}

/** Trozo de la tabla periódica con el magnesio marcado. */
function Tabla({ beat }: { beat: number }) {
  const on = beat >= 2;
  const rows = [
    ["H", "", "He"],
    ["Li", "Be", "B · · · Ne"],
    ["Na", "Mg", "Al · · · Ar"],
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 220" role="img" aria-label="Primeros periodos de la tabla periódica">
      {rows.map((row, r) =>
        row.map((t, c) => {
          if (!t) return null;
          const hi = on && r === 2 && c === 1;
          const w = c === 2 ? 180 : 70;
          const x = c === 2 ? 250 : 80 + c * 80;
          return (
            <g key={`${r}${c}`}>
              <rect x={x} y={30 + r * 56} width={w} height={46} rx={6} fill={hi ? `${C.derivative}33` : "#fffef7"} stroke={hi ? C.derivative : C.ink} strokeWidth={hi ? 2.6 : 1.2} />
              <text x={x + w / 2} y={60 + r * 56} textAnchor="middle" fontSize={18} fill={hi ? C.derivative : C.ink}>
                {t}
              </text>
            </g>
          );
        }),
      )}
      <text x={60} y={58 + 2 * 56} textAnchor="end" fontSize={13} fill={C.muted}>
        3
      </text>
      <text x={195} y={22} textAnchor="middle" fontSize={13} fill={C.muted}>
        grupo 2
      </text>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [Sodio, null, null, Abundancias, Tabla, null];

export default function EstructuraEjercicios() {
  return (
    <ExerciseNotebook id="f2e-estructura" title="Estructura de la materia" level="Física y Química · 2.º ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as ESTRUCTURA_F2_EJERCICIOS };

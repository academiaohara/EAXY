"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 4.º ESO · 03 Números reales: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Clasificar números",
    level: "basico",
    lesson: 2,
    statement: String.raw`Clasifica: $$-5 \qquad \frac{3}{7} \qquad \sqrt{16} \qquad \sqrt{2} \qquad \pi \qquad 0{,}333\ldots$$`,
    steps: [
      { tex: String.raw`\sqrt{16} = 4`, say: "Calculamos la raíz de 16: es natural." },
      { say: "Clasificamos −5 como entero, y 3/7 y 0,333… como racionales, porque se escriben como fracción." },
      { say: "Clasificamos la raíz de 2 y pi como irracionales: infinitas cifras sin periodo.", fig: { from: 0 } },
    ],
    answer: "Natural: √16. Entero: −5. Racionales: 3/7 y 0,333…. Irracionales: √2 y π",
    answerTex: String.raw`\mathbb{N}: \sqrt{16} \quad \mathbb{Z}: -5 \quad \mathbb{Q}: \tfrac{3}{7},\ 0{,}\overline{3} \quad \mathbb{I}: \sqrt{2},\ \pi`,
  },
  {
    title: "La raíz de 2 en la recta",
    level: "basico",
    lesson: 2,
    statement: String.raw`Representa $\sqrt{2}$ en la recta real con regla y compás.`,
    steps: [
      { say: "Dibujamos un cuadrado de lado 1 sobre la recta, con un vértice en el 0." },
      { tex: String.raw`d = \sqrt{1^2 + 1^2} = \sqrt{2}`, say: "Calculamos su diagonal con Pitágoras: raíz de 2." },
      { say: "Pinchamos el compás en el 0 y llevamos la diagonal hasta la recta.", fig: { from: 0 } },
    ],
    answer: "√2 queda donde el arco corta la recta, un poco antes de 1,5",
    answerTex: String.raw`\sqrt{2} \approx 1{,}41`,
  },
  {
    title: "¿Racional o irracional?",
    level: "basico",
    lesson: 1,
    statement: String.raw`¿Es racional o irracional cada número? a) La diagonal de un cuadrado de lado $\sqrt{8}$ cm. b) El área de un círculo de radio 3 cm. c) El cateto de un triángulo rectángulo de hipotenusa 41 cm y otro cateto de 40 cm.`,
    steps: [
      { tex: String.raw`d = \sqrt{8} \cdot \sqrt{2} = \sqrt{16} = 4`, say: "La diagonal de un cuadrado es el lado por raíz de 2: sale 4, racional." },
      { tex: String.raw`A = \pi \cdot 3^2 = 9\pi`, say: "Multiplicamos pi por 9: sigue teniendo infinitas cifras sin periodo, irracional." },
      { tex: String.raw`c = \sqrt{41^2 - 40^2} = \sqrt{81} = 9`, say: "Aplicamos Pitágoras: la raíz es exacta, racional." },
    ],
    answer: "a) 4, racional; b) 9π, irracional; c) 9, racional",
    answerTex: String.raw`4 \ (\mathbb{Q}) \qquad 9\pi \ (\text{irracional}) \qquad 9 \ (\mathbb{Q})`,
  },
  {
    title: "Sacar factores de una raíz cúbica",
    level: "basico",
    lesson: 5,
    statement: String.raw`Extrae todos los factores posibles: $$\sqrt[3]{54\,x^4}$$`,
    steps: [
      { tex: String.raw`54 = 2 \cdot 3^3 \qquad x^4 = x^3 \cdot x`, say: "Descomponemos buscando cubos." },
      { tex: String.raw`\sqrt[3]{2 \cdot 3^3 \cdot x^3 \cdot x}`, say: "Reescribimos el radicando." },
      { tex: String.raw`3x\,\sqrt[3]{2x}`, say: "Cada cubo sale fuera sin exponente; lo demás se queda dentro." },
    ],
    answer: "3x · ∛(2x)",
    answerTex: String.raw`3x\,\sqrt[3]{2x}`,
  },
  {
    title: "Radicales como potencias",
    level: "medio",
    lesson: 4,
    statement: String.raw`Escribe $\sqrt[3]{x^2}$ como potencia y calcula $8^{2/3}$.`,
    steps: [
      { tex: String.raw`\sqrt[n]{a^m} = a^{m/n}`, say: "Pasamos el índice de la raíz al denominador del exponente." },
      { tex: String.raw`\sqrt[3]{x^2} = x^{2/3}`, say: "Lo aplicamos." },
      { tex: String.raw`8^{2/3} = \left(\sqrt[3]{8}\right)^2 = 2^2 = 4`, say: "Hacemos antes la raíz, para que los números queden más pequeños." },
    ],
    answer: "x^(2/3); 8^(2/3) = 4",
    answerTex: String.raw`\sqrt[3]{x^2} = x^{2/3} \qquad 8^{2/3} = 4`,
  },
  {
    title: "Extraer factores",
    level: "medio",
    lesson: 5,
    statement: String.raw`Extrae todos los factores posibles: $$\sqrt{72} \qquad \sqrt[3]{54}$$`,
    steps: [
      { tex: String.raw`72 = 2^3 \cdot 3^2 = 2^2 \cdot 3^2 \cdot 2`, say: "Agrupamos los factores de dos en dos, porque es raíz cuadrada." },
      { tex: String.raw`\sqrt{72} = 2 \cdot 3\,\sqrt{2} = 6\sqrt{2}`, say: "Sacamos fuera cada pareja como un solo factor." },
      { tex: String.raw`54 = 3^3 \cdot 2 \qquad \sqrt[3]{54} = 3\sqrt[3]{2}`, say: "Agrupamos de tres en tres en la raíz cúbica." },
    ],
    answer: "6√2 y 3∛2",
    answerTex: String.raw`\sqrt{72} = 6\sqrt{2} \qquad \sqrt[3]{54} = 3\sqrt[3]{2}`,
  },
  {
    title: "Un cuadrado de 50 cm²",
    level: "medio",
    lesson: 8,
    statement: "Un cuadrado tiene 50 cm² de área. Calcula su lado y su diagonal, con los radicales simplificados.",
    steps: [
      { tex: String.raw`l = \sqrt{50} = \sqrt{25 \cdot 2} = 5\sqrt{2} \text{ cm}`, say: "El lado es la raíz del área; sacamos el 25, que es un cuadrado." },
      { tex: String.raw`d = l\sqrt{2} = 5\sqrt{2} \cdot \sqrt{2} = 5 \cdot 2 = 10 \text{ cm}`, say: "La diagonal es el lado por raíz de 2." },
    ],
    answer: "Lado 5√2 cm y diagonal 10 cm",
    answerTex: String.raw`l = 5\sqrt{2} \text{ cm} \qquad d = 10 \text{ cm}`,
  },
  {
    title: "Reducir una suma de radicales",
    level: "medio",
    lesson: 6,
    statement: String.raw`Simplifica: $$\sqrt{18} + \sqrt{50} - \sqrt{8} - \sqrt{32}$$`,
    steps: [
      { tex: String.raw`\sqrt{18} = 3\sqrt{2} \quad \sqrt{50} = 5\sqrt{2} \quad \sqrt{8} = 2\sqrt{2} \quad \sqrt{32} = 4\sqrt{2}`, say: "Extraemos factores de cada raíz: todas se quedan con raíz de 2." },
      { tex: String.raw`(3 + 5 - 2 - 4)\sqrt{2} = 2\sqrt{2}`, say: "Son radicales semejantes: sumamos y restamos los números de delante." },
    ],
    answer: "2√2",
    answerTex: String.raw`2\sqrt{2}`,
  },
  {
    title: "Sumar radicales",
    level: "reto",
    lesson: 6,
    statement: String.raw`Calcula: $$2\sqrt{12} - \sqrt{27} + \sqrt{75}$$`,
    steps: [
      { tex: String.raw`2\sqrt{12} = 2 \cdot 2\sqrt{3} = 4\sqrt{3}`, say: "Extraemos factores de la raíz de 12: 12 = 4 · 3." },
      { tex: String.raw`\sqrt{27} = 3\sqrt{3} \qquad \sqrt{75} = 5\sqrt{3}`, say: "Extraemos factores de las otras: 27 = 9 · 3 y 75 = 25 · 3." },
      { tex: String.raw`4\sqrt{3} - 3\sqrt{3} + 5\sqrt{3} = 6\sqrt{3}`, say: "Operamos los coeficientes, porque ya son semejantes." },
    ],
    answer: "6√3",
    answerTex: String.raw`2\sqrt{12} - \sqrt{27} + \sqrt{75} = 6\sqrt{3}`,
  },
  {
    title: "Racionalizar",
    level: "reto",
    lesson: 7,
    statement: String.raw`Racionaliza: $$\frac{6}{\sqrt{3}} \qquad \frac{1}{\sqrt{5} - 2}$$`,
    steps: [
      { tex: String.raw`\frac{6}{\sqrt{3}} = \frac{6\sqrt{3}}{\sqrt{3}\cdot\sqrt{3}} = \frac{6\sqrt{3}}{3} = 2\sqrt{3}`, say: "Multiplicamos arriba y abajo por la misma raíz." },
      { tex: String.raw`\frac{1}{\sqrt{5} - 2} \cdot \frac{\sqrt{5} + 2}{\sqrt{5} + 2}`, say: "Multiplicamos por el conjugado, porque abajo hay una resta." },
      { tex: String.raw`\frac{\sqrt{5} + 2}{5 - 4} = \sqrt{5} + 2`, say: "Operamos el denominador: suma por diferencia, 5 − 4 = 1." },
    ],
    answer: "2√3 y √5 + 2",
    answerTex: String.raw`\frac{6}{\sqrt{3}} = 2\sqrt{3} \qquad \frac{1}{\sqrt{5} - 2} = \sqrt{5} + 2`,
  },
  {
    title: "Racionalizar una raíz cúbica",
    level: "reto",
    lesson: 7,
    statement: String.raw`Racionaliza y simplifica: $$\frac{6}{\sqrt[3]{2}}$$`,
    steps: [
      { tex: String.raw`\sqrt[3]{2} \cdot \sqrt[3]{2^2} = \sqrt[3]{2^3} = 2`, say: "Buscamos con qué multiplicar para que dentro haya un cubo: por la raíz cúbica de 4." },
      { tex: String.raw`\frac{6 \cdot \sqrt[3]{4}}{\sqrt[3]{2} \cdot \sqrt[3]{4}} = \frac{6\sqrt[3]{4}}{2}`, say: "Multiplicamos arriba y abajo por lo mismo." },
      { tex: String.raw`3\sqrt[3]{4}`, say: "Simplificamos el 6 con el 2." },
    ],
    answer: "3∛4",
    answerTex: String.raw`3\sqrt[3]{4}`,
  },
];

/** Conjuntos encajados: N dentro de Z dentro de Q; I aparte; todo en R. */
function Conjuntos({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1200);
  const tag = (x: number, y: number, t: string, color: string, show = 1) => (
    <text x={x} y={y} fontSize={16} fill={color} opacity={show} textAnchor="middle">
      {t}
    </text>
  );
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Conjuntos de números">
      <rect x={20} y={20} width={440} height={240} rx={16} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
      <text x={36} y={44} fontSize={18} fill={C.ink}>
        R
      </text>
      <rect x={40} y={56} width={270} height={190} rx={14} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={1.6} />
      <text x={54} y={78} fontSize={17} fill={C.curve}>
        Q
      </text>
      <rect x={60} y={90} width={170} height={140} rx={12} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.6} />
      <text x={72} y={110} fontSize={17} fill={C.tangent}>
        Z
      </text>
      <rect x={80} y={124} width={90} height={90} rx={10} fill={`${C.secant}18`} stroke={C.secant} strokeWidth={1.6} />
      <text x={92} y={142} fontSize={17} fill={C.secant}>
        N
      </text>
      <rect x={326} y={56} width={118} height={190} rx={14} fill={`${C.derivative}14`} stroke={C.derivative} strokeWidth={1.6} />
      <text x={340} y={78} fontSize={17} fill={C.derivative}>
        I
      </text>
      <Show at={1} beat={beat}>
        {tag(125, 182, "4", C.secant)}
      </Show>
      <Show at={2} beat={beat}>
        {tag(200, 180, "−5", C.tangent)}
        {tag(270, 120, "3/7", C.curve)}
        {tag(270, 190, "0,333…", C.curve)}
      </Show>
      {tag(385, 130, "raíz de 2", C.derivative, k)}
      {tag(385, 180, "π", C.derivative, k)}
    </svg>
  );
}

/** Cuadrado unidad sobre la recta y arco de radio √2. */
function Raiz2({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  const u = 120,
    ox = 120,
    oy = 220;
  const ang = (Math.PI / 4) * (1 - k);
  const r = Math.SQRT2 * u;
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Raíz de 2 con regla y compás">
      <line x1={40} x2={460} y1={oy} y2={oy} stroke={C.ink} strokeWidth={1.6} />
      {[0, 1, 2].map((v) => (
        <g key={v}>
          <line x1={ox + v * u} x2={ox + v * u} y1={oy - 6} y2={oy + 6} stroke={C.ink} />
          <text x={ox + v * u} y={oy + 26} textAnchor="middle" fontSize={15} fill={C.muted}>
            {v}
          </text>
        </g>
      ))}
      <rect x={ox} y={oy - u} width={u} height={u} fill={`${C.curve}18`} stroke={C.curve} strokeWidth={1.8} />
      <Show at={2} beat={beat}>
        <line x1={ox} y1={oy} x2={ox + u} y2={oy - u} stroke={C.derivative} strokeWidth={2.6} />
      </Show>
      {k > 0 && (
        <>
          <path d={`M${ox + u},${oy - u} A${r},${r} 0 0 1 ${ox + r * Math.cos(ang)},${oy - r * Math.sin(ang)}`} fill="none" stroke={C.derivative} strokeWidth={1.8} strokeDasharray="6 4" />
          <line x1={ox} y1={oy} x2={ox + r * Math.cos(ang)} y2={oy - r * Math.sin(ang)} stroke={C.derivative} strokeWidth={1.2} strokeOpacity={0.5} />
        </>
      )}
      <g opacity={k > 0.99 ? 1 : 0}>
        <circle cx={ox + r} cy={oy} r={6} fill={C.derivative} stroke="#fffef7" strokeWidth={2} />
        <text x={ox + r} y={oy - 14} textAnchor="middle" fontSize={16} fill={C.derivative}>
          raíz de 2
        </text>
      </g>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Conjuntos,
  Raiz2,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
];

export default function RealesEjercicios() {
  return <ExerciseNotebook id="e4e-reales" title="Números reales" level="4.º de ESO" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as REALES4_EJERCICIOS };

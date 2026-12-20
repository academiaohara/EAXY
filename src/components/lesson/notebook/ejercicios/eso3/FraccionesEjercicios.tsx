"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { Mark, NumberLine } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 3.º ESO · 01 Fracciones y decimales: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "De decimal exacto a fracción",
    level: "basico",
    lesson: 7,
    statement: <p>Expresa 0,375 como fracción irreducible.</p>,
    steps: [
      { tex: String.raw`0{,}375 = \frac{375}{1\,000}`, say: "Escribimos la fracción decimal: tres cifras decimales son milésimas." },
      { tex: String.raw`\frac{375}{1\,000} = \frac{75}{200} = \frac{3}{8}`, say: "Simplificamos entre 5 y después entre 25.", fig: { from: 0 } },
    ],
    answer: "0,375 = 3/8",
    answerTex: String.raw`0{,}375 = \frac{3}{8}`,
  },
  {
    title: "Periódico puro",
    level: "basico",
    lesson: 7,
    statement: <p>Expresa 0,363636… como fracción irreducible.</p>,
    steps: [
      { tex: String.raw`N = 0{,}\overline{36}`, say: "Llamamos N al número; el periodo, 36, tiene dos cifras." },
      { tex: String.raw`100N = 36{,}\overline{36}`, say: "Multiplicamos por 100 para correr la coma un periodo entero." },
      { tex: String.raw`100N - N = 36 \paso{100N − N son 99N} 99N = 36`, say: "Restamos las dos igualdades: la cola infinita desaparece." },
      { tex: String.raw`N = \frac{36}{99} = \frac{4}{11}`, say: "Despejamos y simplificamos entre 9." },
    ],
    answer: "0,3636… = 4/11",
    answerTex: String.raw`0{,}\overline{36} = \frac{4}{11}`,
  },
  {
    title: "Los frascos de perfume",
    level: "basico",
    lesson: 4,
    statement: String.raw`Con una botella de $\frac{3}{4}$ de litro de perfume llenamos 25 frasquitos iguales. ¿Qué fracción de litro cabe en cada uno?`,
    steps: [
      { tex: String.raw`\frac{3}{4} : 25`, say: "Repartimos la botella entre los 25 frasquitos: dividimos." },
      { tex: String.raw`\frac{3}{4} : \frac{25}{1} = \frac{3 \cdot 1}{4 \cdot 25} = \frac{3}{100}`, say: "Dividimos en cruz: arriba 3 por 1 y abajo 4 por 25." },
      { tex: String.raw`\frac{3}{100} = 0{,}03 \text{ L} = 30 \text{ mL}`, say: "Lo pasamos a decimal y a mililitros para hacernos una idea." },
    ],
    answer: "3/100 de litro (30 mL) en cada frasco",
    answerTex: String.raw`\frac{3}{100} \text{ L}`,
  },
  {
    title: "¿Qué IVA me han cobrado?",
    level: "basico",
    lesson: 8,
    statement: "He pagado 907,50 € por un artículo que costaba 750 € sin IVA. ¿Qué porcentaje de IVA me han aplicado?",
    steps: [
      { tex: String.raw`907{,}50 - 750 = 157{,}50`, say: "Calculamos cuántos euros son de IVA." },
      { tex: String.raw`\frac{157{,}50}{750} = 0{,}21`, say: "Dividimos el IVA entre el precio sin IVA, que es la base." },
      { tex: String.raw`0{,}21 = 21\,\%`, say: "Pasamos el decimal a porcentaje multiplicando por 100." },
    ],
    answer: "Un 21 % de IVA",
  },
  {
    title: "La fracción como operador",
    level: "medio",
    lesson: 6,
    statement: String.raw`Calcula los $\frac{3}{5}$ de los $\frac{2}{3}$ de 450.`,
    datos: true,
    steps: [
      { tex: String.raw`\frac{2}{3} \cdot 450 = 300`, say: "Calculamos los dos tercios: dividimos entre 3 y tomamos dos partes." },
      { tex: String.raw`\frac{3}{5} \cdot 300 = 180`, say: "Calculamos los tres quintos de lo que ha quedado.", fig: { from: 0 } },
      { tex: String.raw`\frac{3}{5} \cdot \frac{2}{3} = \frac{6}{15} = \frac{2}{5} \qquad \frac{2}{5} \cdot 450 = 180`, say: "Lo hacemos de una vez: fracción de fracción es un producto." },
    ],
    answer: "Son 180",
  },
  {
    title: "Operaciones combinadas",
    level: "medio",
    statement: String.raw`Calcula: $$\frac{3}{4} : \left(\frac{1}{2} - \frac{1}{3}\right) - 2$$`,
    steps: [
      { tex: String.raw`\frac{1}{2} - \frac{1}{3} = \frac{3}{6} - \frac{2}{6} = \frac{1}{6}`, say: "Hacemos primero el paréntesis." },
      { tex: String.raw`\frac{3}{4} : \frac{1}{6} = \frac{18}{4} = \frac{9}{2}`, say: "Hacemos la división, antes que la resta." },
      { tex: String.raw`\frac{9}{2} - 2 = \frac{9}{2} - \frac{4}{2} = \frac{5}{2}`, say: "Hacemos la resta." },
    ],
    answer: "El resultado es 5/2",
    answerTex: String.raw`\frac{3}{4} : \left(\frac{1}{2} - \frac{1}{3}\right) - 2 = \frac{5}{2}`,
  },
  {
    title: "El premio repartido",
    level: "medio",
    lesson: 6,
    statement: String.raw`Seis amigos se reparten $\frac{3}{7}$ de un premio y el resto lo dan a una ONG. Cada amigo recibe 25 €. ¿De cuánto era el premio? ¿Cuánto donan?`,
    steps: [
      { tex: String.raw`6 \cdot 25 = 150`, say: "Calculamos lo que se reparten entre los seis: son los 3/7 del premio." },
      { tex: String.raw`150 : 3 = 50 \qquad 50 \cdot 7 = 350`, say: "Un séptimo son 50 €; el premio entero, 7 séptimos." },
      { tex: String.raw`350 - 150 = 200`, say: "Restamos lo que se quedan para saber lo que donan." },
    ],
    answer: "El premio era de 350 €; donan 200 €",
  },
  {
    title: "El depósito casi lleno",
    level: "medio",
    lesson: 6,
    statement: String.raw`Un depósito está lleno hasta los $\frac{5}{7}$ de su capacidad. Faltan 400 litros para llenarlo. ¿Cuál es su capacidad?`,
    steps: [
      { tex: String.raw`1 - \frac{5}{7} = \frac{2}{7}`, say: "Calculamos la fracción que falta por llenar." },
      { tex: String.raw`400 : 2 = 200`, say: "Los 400 litros son 2 séptimos: un séptimo son 200 litros." },
      { tex: String.raw`200 \cdot 7 = 1\,400`, say: "El depósito entero son 7 séptimos." },
    ],
    answer: "La capacidad es de 1 400 L",
  },
  {
    title: "Sube y baja el mismo porcentaje",
    level: "reto",
    lesson: 9,
    statement: <p>Un precio de 200 € sube un 10 % y después baja un 10 %. ¿Vuelve a 200 €?</p>,
    steps: [
      { tex: String.raw`200 \cdot 1{,}10 = 220`, say: "Subimos un 10 %: multiplicamos por 1,10." },
      { tex: String.raw`220 \cdot 0{,}90 = 198`, say: "Bajamos un 10 % sobre 220: multiplicamos por 0,90.", fig: { from: 0 } },
      { tex: String.raw`1{,}10 \cdot 0{,}90 = 0{,}99`, say: "Multiplicamos los dos índices: 0,99, así que en conjunto baja un 1 %." },
    ],
    answer: "No: se queda en 198 €, un 1 % menos",
  },
  {
    title: "Periódico mixto",
    level: "reto",
    lesson: 7,
    statement: <p>Expresa 1,2333… como fracción irreducible.</p>,
    steps: [
      { tex: String.raw`N = 1{,}2\overline{3}`, say: "Distinguimos el anteperiodo, el 2, que no se repite, y el periodo, el 3." },
      { tex: String.raw`100N = 123{,}\overline{3} \qquad 10N = 12{,}\overline{3}`, say: "Buscamos dos múltiplos de N con la misma cola detrás de la coma." },
      { tex: String.raw`90N = 111`, say: "Los restamos para que la cola desaparezca." },
      { tex: String.raw`N = \frac{111}{90} = \frac{37}{30}`, say: "Despejamos y simplificamos entre 3." },
    ],
    answer: "1,2333… = 37/30",
    answerTex: String.raw`1{,}2\overline{3} = \frac{37}{30}`,
  },
  {
    title: "La cuenta del banco",
    level: "reto",
    lesson: 6,
    statement: String.raw`De una cuenta retiramos $\frac{3}{8}$ del dinero y después $\frac{7}{10}$ de lo que quedaba. Ahora quedan 1 800 €. ¿Cuánto había al principio?`,
    steps: [
      { tex: String.raw`1 - \frac{3}{8} = \frac{5}{8}`, say: "Tras la primera retirada queda 5/8 del dinero." },
      { tex: String.raw`\frac{3}{10} \text{ de } \frac{5}{8} = \frac{3 \cdot 5}{10 \cdot 8} = \frac{15}{80} = \frac{3}{16}`, say: "De eso retiramos 7/10, así que queda 3/10 de esos 5/8: multiplicamos." },
      { tex: String.raw`1\,800 : 3 = 600 \qquad 600 \cdot 16 = 9\,600`, say: "Los 1 800 € son 3 dieciseisavos: uno vale 600 € y el total, 16." },
    ],
    answer: "Había 9 600 €",
  },
  {
    title: "Asistentes al congreso",
    level: "reto",
    lesson: 8,
    statement: "El 70 % de los asistentes a un congreso son europeos y los demás, 90 personas. De estos, la quinta parte son asiáticos, un tercio africanos y el resto americanos. ¿Cuántas personas asisten? ¿Cuántas hay de cada continente?",
    steps: [
      { tex: String.raw`100\,\% - 70\,\% = 30\,\%`, say: "Los no europeos son el 30 % del total." },
      { tex: String.raw`\frac{90}{0{,}30} = 300`, say: "Calculamos el total a partir de la parte: dividimos entre el porcentaje en decimal." },
      { tex: String.raw`300 - 90 = 210 \qquad \frac{90}{5} = 18 \qquad \frac{90}{3} = 30`, say: "Calculamos los europeos, los asiáticos y los africanos." },
      { tex: String.raw`90 - 18 - 30 = 42`, say: "El resto de no europeos son americanos." },
    ],
    answer: "300 asistentes: 210 europeos, 18 asiáticos, 30 africanos y 42 americanos",
  },
];

/** Recta de 0 a 1 en octavos: 0,375 cae en 3/8. */
function Octavos({ beat }: { beat: number }) {
  return (
    <NumberLine label="0,375 en la recta de octavos" min={0} max={1} tick={0.125} every={8} height={190} y={110} fmt={(v) => String(v)}>
      {(line) => (
        <>
          <Mark line={line} at={0.375} label="0,375" color={C.curve} />
          <Show at={2} beat={beat}>
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              <text key={i} x={line.x(i / 8)} y={line.y + 30} textAnchor="middle" fontSize={13} fill={i === 3 ? C.derivative : C.muted}>
                {`${i}/8`}
              </text>
            ))}
          </Show>
        </>
      )}
    </NumberLine>
  );
}

/** Barra de 450 en tercios; los dos tercios, en quintos. */
function Operador({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const x0 = 40,
    w = 390,
    p = w / 3;
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="Los 3/5 de los 2/3 de 450">
      <rect x={x0} y={50} width={w} height={44} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
      {[1, 2].map((i) => (
        <line key={i} x1={x0 + i * p} x2={x0 + i * p} y1={50} y2={94} stroke={C.ink} />
      ))}
      <text x={x0 + w / 2} y={36} textAnchor="middle" fontSize={17} fill={C.ink}>
        450
      </text>
      <Show at={1} beat={beat}>
        <rect x={x0} y={50} width={2 * p} height={44} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={2} />
        <rect x={x0} y={130} width={2 * p} height={44} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2} />
        <text x={x0 + p} y={122} textAnchor="middle" fontSize={16} fill={C.curve}>
          300
        </text>
      </Show>
      <g opacity={k}>
        {[1, 2, 3, 4].map((i) => (
          <line key={i} x1={x0 + (i * 2 * p) / 5} x2={x0 + (i * 2 * p) / 5} y1={130} y2={174} stroke={C.curve} strokeOpacity={0.7} />
        ))}
        <rect x={x0} y={130} width={(3 * 2 * p) / 5} height={44} fill={`${C.derivative}44`} stroke={C.derivative} strokeWidth={2.2} />
        <text x={x0 + (3 * p) / 5} y={198} textAnchor="middle" fontSize={18} fill={C.derivative}>
          180
        </text>
      </g>
    </svg>
  );
}

/** Barras del precio: 200, 220 y 198. */
function SubeBaja({ beat }: { beat: number }) {
  const k1 = useTween(beat >= 1 ? 1 : 0, beat, 1000);
  const k2 = useTween(beat >= 2 ? 1 : 0, beat, 1000);
  const u = 1.6,
    x0 = 50;
  const bar = (y: number, v: number, color: string, label: string, op = 1) => (
    <g opacity={op}>
      <rect x={x0} y={y} width={v * u} height={36} fill={`${color}44`} stroke={color} strokeWidth={2} />
      <text x={x0 + v * u + 10} y={y + 24} fontSize={17} fill={color}>
        {label}
      </text>
    </g>
  );
  return (
    <svg className="nb-graph" viewBox="0 0 480 200" role="img" aria-label="200, 220 y 198 euros">
      <line x1={x0 + 200 * u} x2={x0 + 200 * u} y1={14} y2={180} stroke={C.muted} strokeDasharray="4 4" />
      {bar(20, 200, C.ink, "200 €")}
      {bar(80, 200 + 20 * k1, C.tangent, "220 €", k1)}
      {bar(140, 220 - 22 * k2, C.derivative, "198 €", k2)}
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Octavos,
  null,
  null,
  null,
  Operador,
  null,
  null,
  null,
  SubeBaja,
  null,
  null,
  null,
];

export default function FraccionesEjercicios() {
  return (
    <ExerciseNotebook id="e3e-fracciones" title="Fracciones y decimales" level="3.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as FRACCIONES3_EJERCICIOS };

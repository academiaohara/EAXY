"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { Jump, Mark, NumberLine } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 3.º ESO · 03 Progresiones: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Término general de una aritmética",
    level: "basico",
    lesson: 2,
    statement: <p>Halla el término general de la sucesión 3, 7, 11, 15, … y calcula el término 20.</p>,
    datos: true,
    steps: [
      { tex: String.raw`d = 7 - 3 = 4`, say: "Calculamos la diferencia: cada término suma 4 al anterior." },
      { tex: String.raw`a_n = 3 + (n - 1) \cdot 4 = 4n - 1`, say: "Escribimos el término general: al primero le sumamos la diferencia una vez por cada paso.", fig: { from: 0 } },
      { tex: String.raw`a_{20} = 4 \cdot 20 - 1 = 79`, say: "Sustituimos n por 20." },
    ],
    answer: "aₙ = 4n − 1 y a₂₀ = 79",
    answerTex: String.raw`a_n = 4n - 1 \qquad a_{20} = 79`,
  },
  {
    title: "Progresión geométrica",
    level: "basico",
    lesson: 4,
    statement: <p>En la sucesión 2, 6, 18, 54, … halla la razón, el término general y el sexto término.</p>,
    datos: true,
    steps: [
      { tex: String.raw`r = 6 : 2 = 3`, say: "Calculamos la razón: cada término multiplica por 3 al anterior." },
      { tex: String.raw`a_n = 2 \cdot 3^{\,n-1}`, say: "Escribimos el término general: el primero por la razón una vez por cada paso." },
      { tex: String.raw`a_6 = 2 \cdot 3^5 = 2 \cdot 243 = 486`, say: "Sustituimos n por 6.", note: "Las progresiones geométricas de razón mayor que 1 crecen muy deprisa.", fig: { from: 0 } },
    ],
    answer: "r = 3, aₙ = 2 · 3ⁿ⁻¹ y a₆ = 486",
    answerTex: String.raw`r = 3 \qquad a_n = 2 \cdot 3^{\,n-1} \qquad a_6 = 486`,
  },
  {
    title: "Preparar la carrera",
    level: "basico",
    lesson: 2,
    statement: "Un deportista empieza corriendo 3 km y cada día corre 1,5 km más que el anterior. ¿Qué día llega a correr 15 km?",
    steps: [
      { tex: String.raw`a_1 = 3 \qquad d = 1{,}5`, say: "Los kilómetros de cada día forman una progresión aritmética: sumamos siempre 1,5." },
      { tex: String.raw`a_n = 3 + (n - 1) \cdot 1{,}5`, say: "Escribimos el término general: el primero más n − 1 veces la diferencia." },
      { tex: String.raw`3 + (n - 1) \cdot 1{,}5 = 15 \;\Rightarrow\; (n - 1) \cdot 1{,}5 = 12 \;\Rightarrow\; n - 1 = 8`, say: "Igualamos a 15 y despejamos n." },
      { tex: String.raw`n = 9`, say: "Llega a los 15 km el noveno día." },
    ],
    answer: "El día 9",
  },
  {
    title: "El cometa Halley",
    level: "basico",
    lesson: 2,
    statement: "El cometa Halley se acerca a la Tierra cada 76 años. En 1986 se vio por cuarta vez contando desde el año en que se descubrió. ¿En qué año se descubrió? ¿Cuándo volverá en el siglo XXI?",
    steps: [
      { tex: String.raw`a_4 = 1\,986 \qquad d = 76`, say: "Los años de visita forman una progresión aritmética: el año del descubrimiento es el primer término." },
      { tex: String.raw`a_1 = 1\,986 - 3 \cdot 76 = 1\,986 - 228 = 1\,758`, say: "Del primero al cuarto hay tres saltos de 76 años: los restamos." },
      { tex: String.raw`a_5 = 1\,986 + 76 = 2\,062`, say: "La siguiente visita es 76 años después de 1986." },
    ],
    answer: "Se descubrió en 1758; volverá en 2062",
  },
  {
    title: "Dos términos conocidos",
    level: "medio",
    lesson: 2,
    statement: "En una progresión aritmética, $a_3 = 10$ y $a_8 = 25$. Halla la diferencia y el primer término.",
    steps: [
      { tex: String.raw`a_8 = a_3 + 5d`, say: "Contamos los saltos del tercero al octavo: cinco." },
      { tex: String.raw`25 = 10 + 5d \paso{Resto 10 y divido entre 5} d = 3`, say: "Despejamos la diferencia.", fig: { from: 0 } },
      { tex: String.raw`a_1 = a_3 - 2d = 10 - 6 = 4`, say: "Retrocedemos dos saltos del tercero al primero." },
    ],
    answer: "d = 3 y a₁ = 4",
    answerTex: String.raw`d = 3 \qquad a_1 = 4`,
  },
  {
    title: "La suma de Gauss",
    level: "medio",
    lesson: 3,
    statement: String.raw`Calcula: $$1 + 2 + 3 + \cdots + 100$$`,
    steps: [
      { tex: String.raw`1 + 100 = 2 + 99 = 3 + 98 = 101`, say: "Emparejamos el primero con el último, el segundo con el penúltimo… Todas las parejas suman 101.", fig: { from: 0 } },
      { tex: String.raw`S_{100} = \frac{(a_1 + a_{100}) \cdot 100}{2}`, say: "Contamos las parejas: 100 términos son 50 parejas." },
      { tex: String.raw`S_{100} = \frac{101 \cdot 100}{2} = 5\,050`, say: "Sustituimos." },
    ],
    answer: "La suma es 5 050",
  },
  {
    title: "Las filas del teatro",
    level: "medio",
    lesson: 2,
    statement: "En un teatro, la primera fila está a 4,5 m del escenario y la octava, a 9,75 m. Todas las filas están igual de separadas. ¿Cuánto hay entre dos filas? ¿A qué distancia está la fila 17?",
    steps: [
      { tex: String.raw`a_8 = a_1 + 7d`, say: "De la primera a la octava fila hay 7 saltos iguales." },
      { tex: String.raw`9{,}75 = 4{,}5 + 7d \;\Rightarrow\; 7d = 5{,}25 \;\Rightarrow\; d = 0{,}75`, say: "Sustituimos y despejamos la diferencia." },
      { tex: String.raw`a_{17} = 4{,}5 + 16 \cdot 0{,}75 = 4{,}5 + 12 = 16{,}5`, say: "De la primera a la fila 17 hay 16 saltos." },
    ],
    answer: "0,75 m entre filas; la fila 17 está a 16,5 m",
  },
  {
    title: "El tratamiento de 12 días",
    level: "medio",
    lesson: 3,
    statement: "La dosis de un medicamento es de 100 mg el primer día y 5 mg menos cada día siguiente. El tratamiento dura 12 días. ¿Cuántos miligramos se toman en total?",
    steps: [
      { tex: String.raw`a_1 = 100 \qquad d = -5`, say: "Las dosis forman una progresión aritmética decreciente." },
      { tex: String.raw`a_{12} = 100 + 11 \cdot (-5) = 45`, say: "Calculamos la dosis del último día." },
      { tex: String.raw`S_{12} = \frac{(a_1 + a_{12}) \cdot 12}{2} = \frac{145 \cdot 12}{2} = 870`, say: "Sumamos con la fórmula: primero más último, por el número de términos, entre 2." },
    ],
    answer: "Se toman 870 mg en total",
  },
  {
    title: "La hucha",
    level: "reto",
    lesson: 3,
    statement: (
      <p>Ahorras 5 € la primera semana y cada semana 2 € más que la anterior. ¿Cuánto dinero tienes al cabo de 10 semanas?</p>
    ),
    steps: [
      { say: "Reconocemos una progresión aritmética: 5, 7, 9… con d = 2." },
      { tex: String.raw`a_{10} = 5 + 9 \cdot 2 = 23`, say: "Calculamos lo que ahorramos la décima semana." },
      { tex: String.raw`S_{10} = \frac{(5 + 23) \cdot 10}{2} = 140`, say: "Sumamos las diez semanas con la fórmula.", fig: { from: 0 } },
    ],
    answer: "Tienes 140 € ahorrados",
  },
  {
    title: "La pelota que rebota",
    level: "reto",
    lesson: 4,
    statement: String.raw`Una pelota cae desde 128 cm y en cada bote sube $\frac{3}{4}$ de la altura anterior. ¿Qué altura alcanza tras el tercer bote?`,
    steps: [
      { say: "Reconocemos una progresión geométrica de razón 3/4." },
      { tex: String.raw`128 \cdot \frac{3}{4} = 96 \qquad 96 \cdot \frac{3}{4} = 72`, say: "Calculamos el primer y el segundo bote." },
      { tex: String.raw`72 \cdot \frac{3}{4} = 54`, say: "Calculamos el tercer bote.", fig: { from: 0 } },
      { tex: String.raw`128 \cdot \left(\frac{3}{4}\right)^3 = 128 \cdot \frac{27}{64} = 54`, say: "Lo comprobamos de una vez, con la razón al cubo." },
    ],
    answer: "Sube hasta 54 cm",
  },
  {
    title: "Las bacterias",
    level: "reto",
    lesson: 4,
    statement: "Una bacteria se divide en dos cada cuarto de hora. Si empezamos con una sola, ¿cuántas habrá al cabo de 6 horas?",
    steps: [
      { tex: String.raw`6 \cdot 4 = 24`, say: "Contamos las divisiones: en una hora hay 4 cuartos, y en 6 horas, 24." },
      { tex: String.raw`1,\ 2,\ 4,\ 8,\ \ldots \qquad r = 2`, say: "Cada cuarto de hora se duplican: es una progresión geométrica de razón 2." },
      { tex: String.raw`2^{24} = 16\,777\,216`, say: "Tras 24 duplicaciones tenemos 2 multiplicado por sí mismo 24 veces." },
    ],
    answer: "Unos 16,8 millones de bacterias",
    answerTex: String.raw`2^{24} = 16\,777\,216`,
  },
  {
    title: "Población dentro de 10 años",
    level: "reto",
    lesson: 4,
    statement: "La población de un país crece un 2,5 % cada año. Ahora tiene 3 millones de habitantes. ¿Cuántos tendrá dentro de 10 años?",
    steps: [
      { tex: String.raw`r = 1{,}025`, say: "Cada año la población se multiplica por 1,025: es una progresión geométrica." },
      { tex: String.raw`P_{10} = 3 \cdot 1{,}025^{10}`, say: "Al cabo de 10 años hemos multiplicado 10 veces por la razón." },
      { tex: String.raw`1{,}025^{10} \approx 1{,}280 \qquad 3 \cdot 1{,}280 = 3{,}84`, say: "Calculamos la potencia con la calculadora y multiplicamos." },
    ],
    answer: "Unos 3,84 millones de habitantes",
  },
];

/** Barras de la sucesión con su escalón de 4. */
function Escalera({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 2 ? 6 : 4, beat, 1400));
  const u = 9,
    w = 50,
    x0 = 50,
    by = 250;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Términos 3, 7, 11, 15…">
      {Array.from({ length: n }, (_, i) => {
        const v = 4 * (i + 1) - 1;
        return (
          <g key={i}>
            <rect x={x0 + i * (w + 14)} y={by - v * u} width={w} height={v * u} fill={`${i < 4 ? C.curve : C.derivative}44`} stroke={i < 4 ? C.curve : C.derivative} strokeWidth={1.8} />
            <text x={x0 + i * (w + 14) + w / 2} y={by - v * u - 8} textAnchor="middle" fontSize={16} fill={C.ink}>
              {v}
            </text>
            <text x={x0 + i * (w + 14) + w / 2} y={by + 20} textAnchor="middle" fontSize={13} fill={C.muted}>
              {`a${i + 1}`}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Puntos de la geométrica en escala: 2, 6, 18, 54, 162, 486. */
function Geometrica({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 3 ? 6 : 4, beat, 1400));
  const by = 260,
    s = 240 / 486;
  return (
    <svg className="nb-graph" viewBox="0 0 480 290" role="img" aria-label="Progresión geométrica de razón 3">
      <line x1={40} x2={460} y1={by} y2={by} stroke={C.ink} strokeWidth={1.4} />
      {Array.from({ length: n }, (_, i) => {
        const v = 2 * 3 ** i;
        const x = 70 + i * 70;
        return (
          <g key={i}>
            <line x1={x} x2={x} y1={by} y2={by - v * s} stroke={C.secant} strokeWidth={10} strokeLinecap="round" />
            <text x={x} y={by - v * s - 12} textAnchor="middle" fontSize={15} fill={C.secant}>
              {v}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Cinco saltos de 3 entre 10 y 25, y dos hacia atrás hasta 4. */
function Saltos({ beat }: { beat: number }) {
  return (
    <NumberLine label="Saltos de la progresión" min={0} max={28} tick={1} every={2} height={210} y={130}>
      {(line) => (
        <>
          <Mark line={line} at={10} label="a3" color={C.curve} />
          <Mark line={line} at={25} label="a8" color={C.curve} />
          <Show at={2} beat={beat}>
            {[10, 13, 16, 19, 22].map((a) => (
              <Jump key={a} line={line} from={a} to={a + 3} color={C.tangent} />
            ))}
            {[10, 7].map((a) => (
              <Jump key={`b${a}`} line={line} from={a} to={a - 3} color={C.derivative} below />
            ))}
            <Mark line={line} at={4} label="a1 = 4" color={C.derivative} above={false} />
          </Show>
        </>
      )}
    </NumberLine>
  );
}

/** Dos escaleras de 1 a 8 que encajan en un rectángulo de 8 × 9. */
function Gauss({ beat }: { beat: number }) {
  const k = useTween(beat >= 1 ? 1 : 0, beat, 1600);
  const u = 22,
    x0 = 130,
    y0 = 40,
    n = 8;
  return (
    <svg className="nb-graph" viewBox="0 0 480 270" role="img" aria-label="Dos escaleras forman un rectángulo">
      {Array.from({ length: n }, (_, i) => (
        <g key={i}>
          <rect x={x0} y={y0 + i * u} width={(i + 1) * u} height={u} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={1.2} />
          <rect
            x={x0 + (i + 1) * u + (1 - k) * 120}
            y={y0 + i * u}
            width={(n - i) * u}
            height={u}
            fill={`${C.secant}44`}
            stroke={C.secant}
            strokeWidth={1.2}
            opacity={k}
          />
        </g>
      ))}
      <g opacity={k > 0.99 ? 1 : 0}>
        <text x={x0 + 4.5 * u} y={y0 + n * u + 24} textAnchor="middle" fontSize={16} fill={C.ink}>
          8 filas de 9
        </text>
      </g>
    </svg>
  );
}

/** Barras de ahorro semana a semana. */
function Hucha({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 3 ? 10 : 0, beat, 1800));
  const u = 8,
    w = 30,
    x0 = 40,
    by = 240;
  return (
    <svg className="nb-graph" viewBox="0 0 480 270" role="img" aria-label="Ahorro de cada semana">
      <line x1={x0 - 8} x2={x0 + 10 * (w + 10)} y1={by} y2={by} stroke={C.ink} />
      {Array.from({ length: n }, (_, i) => {
        const v = 5 + 2 * i;
        return (
          <g key={i}>
            <rect x={x0 + i * (w + 10)} y={by - v * u} width={w} height={v * u} fill={`${C.tangent}44`} stroke={C.tangent} strokeWidth={1.4} />
            <text x={x0 + i * (w + 10) + w / 2} y={by - v * u - 6} textAnchor="middle" fontSize={13} fill={C.tangent}>
              {v}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Botes de la pelota, cada uno a 3/4 del anterior. */
function Botes({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 2000);
  const heights = [128, 96, 72, 54];
  const s = 1.7,
    gy = 260,
    x0 = 50,
    step = 110;
  let d = `M${x0},${gy - 128 * s}`;
  heights.slice(1).forEach((h, i) => {
    const xa = x0 + i * step,
      ya = gy - heights[i]! * s,
      xb = xa + step,
      yb = gy - h * s,
      xm = xa + step / 2;
    d += ` C${xa + step * 0.3},${ya} ${xm},${gy - 30} ${xm},${gy} C${xm},${gy - 30} ${xb - step * 0.3},${yb} ${xb},${yb}`;
  });
  return (
    <svg className="nb-graph" viewBox="0 0 480 290" role="img" aria-label="Alturas de los botes de la pelota">
      <line x1={20} x2={470} y1={gy} y2={gy} stroke={C.ink} strokeWidth={2} />
      <path d={d} fill="none" stroke={C.curve} strokeWidth={2.2} strokeDasharray="6 5" opacity={0.35 + 0.65 * k} />
      {heights.map((h, i) => (
        <g key={h} opacity={i === 0 || k * 3 >= i - 0.01 ? 1 : 0.15}>
          <line x1={x0 + i * step} x2={x0 + i * step} y1={gy} y2={gy - h * s} stroke={i === 3 ? C.derivative : C.muted} strokeDasharray="4 4" />
          <circle cx={x0 + i * step} cy={gy - h * s} r={9} fill={`${C.secant}aa`} stroke={C.secant} />
          <text x={x0 + i * step + 14} y={gy - h * s + 5} fontSize={16} fill={i === 3 ? C.derivative : C.ink}>
            {h}
          </text>
        </g>
      ))}
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Escalera,
  Geometrica,
  null,
  null,
  Saltos,
  Gauss,
  null,
  null,
  Hucha,
  Botes,
  null,
  null,
];

export default function ProgresionesEjercicios() {
  return <ExerciseNotebook id="e3e-progresiones" title="Progresiones" level="3.º de ESO" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as PROGRESIONES3_EJERCICIOS };

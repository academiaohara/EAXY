"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Dot, Ejes } from "../ejes";

/** 1.º Bachillerato · 03 Sucesiones: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Término general",
    level: "basico",
    lesson: 1,
    statement: String.raw`Halla el término general de esta sucesión: $$\frac{1}{2},\ \frac{2}{3},\ \frac{3}{4},\ \frac{4}{5},\ \ldots$$ ¿A qué valor se acerca?`,
    steps: [
      { tex: String.raw`a_n = \frac{n}{n + 1}`, say: "Escribimos el término general: el numerador es el lugar n y el denominador, uno más." },
      { tex: String.raw`a_{99} = \frac{99}{100} = 0{,}99`, say: "Calculamos un término lejano: queda muy cerca de 1, siempre por debajo.", fig: { from: 0 } },
      { tex: String.raw`\lim_{n \to \infty} \frac{n}{n + 1} = 1`, say: "Calculamos el límite: es convergente y tiende a 1." },
    ],
    answer: "aₙ = n/(n + 1), que tiende a 1",
    answerTex: String.raw`a_n = \frac{n}{n + 1} \to 1`,
  },
  {
    title: "Progresión geométrica",
    level: "basico",
    lesson: 3,
    statement: "En una progresión geométrica, $a_1 = 3$ y $r = 2$. Calcula $a_{10}$ y la suma de los 10 primeros términos.",
    steps: [
      { tex: String.raw`a_{10} = 3 \cdot 2^{9} = 3 \cdot 512 = 1\,536`, say: "Calculamos el décimo término: del primero al décimo hay 9 pasos." },
      { tex: String.raw`S_{10} = \frac{a_1\,(r^{10} - 1)}{r - 1}`, say: "Escribimos la fórmula de la suma de una geométrica." },
      { tex: String.raw`S_{10} = \frac{3 \cdot 1\,023}{1} = 3\,069`, say: "Sustituimos: 2 elevado a 10 es 1 024." },
    ],
    answer: "a₁₀ = 1 536 y S₁₀ = 3 069",
    answerTex: String.raw`a_{10} = 1\,536 \qquad S_{10} = 3\,069`,
  },
  {
    title: "Múltiplos de 35",
    level: "basico",
    lesson: 2,
    statement: "Calcula la suma de los múltiplos de 35 comprendidos entre 1 000 y 2 000.",
    steps: [
      { tex: String.raw`a_1 = 35 \cdot 29 = 1\,015 \qquad a_n = 35 \cdot 57 = 1\,995`, say: "Buscamos el primer y el último múltiplo dentro del intervalo." },
      { tex: String.raw`n = 57 - 29 + 1 = 29`, say: "Contamos los términos." },
      { tex: String.raw`S = \frac{(1\,015 + 1\,995) \cdot 29}{2} = 43\,645`, say: "Aplicamos la suma de una progresión aritmética." },
    ],
    answer: "43 645",
  },
  {
    title: "Suma de infinitos términos",
    level: "medio",
    lesson: 5,
    statement: String.raw`Calcula: $$1 + \frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \cdots$$`,
    steps: [
      { say: "Comprobamos que la suma infinita existe: es geométrica de razón 1/2, entre −1 y 1." },
      { tex: String.raw`S = \frac{a_1}{1 - r} = \frac{1}{1 - \frac{1}{2}} = 2`, say: "Aplicamos la fórmula.", note: "Cada término rellena la mitad de lo que falta hasta 2.", fig: { from: 0 } },
    ],
    answer: "La suma vale 2",
  },
  {
    title: "Límite de un cociente",
    level: "medio",
    lesson: 8,
    statement: String.raw`Calcula: $$\lim_{n \to \infty} \frac{3n^2 + 1}{n^2 - 2}$$`,
    steps: [
      { say: "Comparamos los grados: son iguales, así que manda el término de mayor grado." },
      { tex: String.raw`\frac{3n^2 + 1}{n^2 - 2} = \frac{3 + \frac{1}{n^2}}{1 - \frac{2}{n^2}}`, say: "Dividimos todo entre n²." },
      { tex: String.raw`\to \frac{3 + 0}{1 - 0} = 3`, say: "Hacemos tender n a infinito: las fracciones con n abajo tienden a cero.", fig: { from: 0 } },
    ],
    answer: "El límite es 3",
    answerTex: String.raw`\lim_{n \to \infty} \frac{3n^2 + 1}{n^2 - 2} = 3`,
  },
  {
    title: "La cuerda en tres trozos",
    level: "medio",
    lesson: 3,
    statement: "Cortamos una cuerda de 260 m en tres trozos cuyas longitudes están en progresión geométrica. El más corto mide 20 m. ¿Cuánto miden los otros?",
    steps: [
      { tex: String.raw`20 + 20r + 20r^2 = 260`, say: "Los trozos son 20, 20r y 20r²." },
      { tex: String.raw`r^2 + r - 12 = 0 \;\Rightarrow\; r = 3`, say: "Dividimos entre 20 y resolvemos; la razón negativa no da longitudes." },
      { tex: String.raw`20,\ 60,\ 180 \text{ m}`, say: "Calculamos los trozos." },
    ],
    answer: "60 m y 180 m",
  },
  {
    title: "Cuadrados encajados",
    level: "medio",
    lesson: 5,
    statement: "En un cuadrado de 2 m de lado unimos los puntos medios de sus lados y sale otro cuadrado; repetimos sin fin. ¿Cuánto suman las áreas de todos los cuadrados?",
    steps: [
      { tex: String.raw`4,\ 2,\ 1,\ \frac{1}{2},\ \ldots`, say: "Cada cuadrado tiene la mitad de área que el anterior: progresión geométrica de razón 1/2." },
      { tex: String.raw`S = \frac{a_1}{1 - r} = \frac{4}{1 - \frac{1}{2}} = 8 \text{ m}^2`, say: "La razón está entre −1 y 1: la suma infinita existe." },
    ],
    answer: "8 m²",
  },
  {
    title: "El coche que pierde valor",
    level: "medio",
    lesson: 6,
    statement: "Un coche cuesta 20 000 € y pierde un 15 % de su valor cada año. ¿Cuánto vale a los 4 años?",
    steps: [
      { tex: String.raw`1 - 0{,}15 = 0{,}85`, say: "Cada año conserva el 85 % del valor: progresión geométrica de razón 0,85." },
      { tex: String.raw`20\,000 \cdot 0{,}85^4`, say: "Multiplicamos cuatro veces por 0,85." },
      { tex: String.raw`= 20\,000 \cdot 0{,}5220 = 10\,440 \text{ €}`, say: "Calculamos con la calculadora." },
    ],
    answer: "Unos 10 440 €",
  },
  {
    title: "El número e",
    level: "reto",
    lesson: 9,
    statement: String.raw`Calcula algunos términos de $$\left(1 + \frac{1}{n}\right)^{n}$$ para $n = 1$, 10, 100 y 1 000. ¿A qué número se acercan?`,
    steps: [
      { tex: String.raw`n = 1 \to 2 \qquad n = 10 \to 2{,}594`, say: "Calculamos los primeros valores con la calculadora." },
      { tex: String.raw`n = 100 \to 2{,}705 \qquad n = 1\,000 \to 2{,}717`, say: "Seguimos con n más grandes: crecen cada vez más despacio.", fig: { from: 0 } },
      { tex: String.raw`\lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n = e \approx 2{,}718`, say: "Escribimos su límite: el número e, irracional." },
    ],
    answer: "Se acercan al número e, unos 2,718",
    answerTex: String.raw`e \approx 2{,}718`,
  },
  {
    title: "Interés continuo",
    level: "reto",
    lesson: 10,
    statement: <p>Se invierten 1 000 € al 5 % anual con capitalización continua. ¿Cuánto habrá a los 10 años?</p>,
    steps: [
      { tex: String.raw`C = C_0 \cdot e^{\,r t}`, say: "Escribimos la fórmula del interés continuo.", note: "Si los intereses se suman a cada instante, aparece el número e." },
      { tex: String.raw`C = 1\,000 \cdot e^{0{,}05 \cdot 10} = 1\,000 \cdot e^{0{,}5}`, say: "Sustituimos." },
      { tex: String.raw`1\,000 \cdot 1{,}6487 \approx 1\,648{,}72`, say: "Calculamos y redondeamos a céntimos." },
    ],
    answer: "Unos 1 648,72 €",
    answerTex: String.raw`C \approx 1\,648{,}72\ \text{€}`,
  },
  {
    title: "¿Cuántos años al 4 %?",
    level: "reto",
    lesson: 10,
    statement: "Ingresamos 15 000 € al 4 % de interés compuesto anual. ¿Cuántos años tienen que pasar para tener al menos 20 000 €?",
    steps: [
      { tex: String.raw`15\,000 \cdot 1{,}04^n = 20\,000 \;\Rightarrow\; 1{,}04^n = \frac{4}{3}`, say: "Planteamos el capital final y dividimos." },
      { tex: String.raw`n = \frac{\log (4/3)}{\log 1{,}04} = \frac{0{,}1249}{0{,}0170} = 7{,}33`, say: "Tomamos logaritmos para bajar el exponente." },
      { tex: String.raw`n = 8 \text{ años}`, say: "Como el interés se cobra al final de cada año, pasamos al entero siguiente." },
    ],
    answer: "8 años",
  },
];

function Convergente({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 2 ? 20 : 4, beat, 1800));
  return (
    <Ejes x0={0} x1={21} y0={0} y1={1.2} sy={0.2} step={5} label="Términos de n/(n + 1)">
      {(a) => (
        <>
          <line x1={a.X(0)} x2={a.X(21)} y1={a.Y(1)} y2={a.Y(1)} stroke={C.derivative} strokeDasharray="6 4" />
          {Array.from({ length: n }, (_, i) => (
            <Dot key={i} a={a} x={i + 1} y={(i + 1) / (i + 2)} color={C.curve} />
          ))}
        </>
      )}
    </Ejes>
  );
}

/** Rectángulo de área 2 que se rellena con mitades. */
function Mitades({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 2 ? 7 : 1, beat, 2200));
  const W = 360,
    H = 160,
    x0 = 60,
    y0 = 40;
  // Cada bloque es la mitad de la región que queda: se corta en vertical y en horizontal, alternando.
  const rects: [number, number, number, number][] = [];
  let rx = x0,
    ry = y0,
    rw = W,
    rh = H;
  for (let i = 0; i < 7; i++) {
    if (i % 2 === 0) {
      rects.push([rx, ry, rw / 2, rh]);
      rx += rw / 2;
      rw /= 2;
    } else {
      rects.push([rx, ry, rw, rh / 2]);
      ry += rh / 2;
      rh /= 2;
    }
  }
  const colors = [C.curve, C.secant, C.tangent, C.point, C.derivative, C.curve, C.secant];
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="Rectángulo de área 2 que se rellena con mitades">
      <rect x={x0} y={y0} width={W} height={H} fill="none" stroke={C.ink} strokeWidth={2} />
      {rects.slice(0, n).map(([rx, ry, rw, rh], i) => (
        <rect key={i} x={rx} y={ry} width={rw} height={rh} fill={`${colors[i]}44`} stroke={colors[i]} strokeWidth={1.4} />
      ))}
      <text x={x0 + W / 4} y={y0 + H / 2 + 6} textAnchor="middle" fontSize={20} fill={C.curve}>
        1
      </text>
      {n >= 2 && (
        <text x={x0 + (3 * W) / 4} y={y0 + H / 4 + 6} textAnchor="middle" fontSize={17} fill={C.secant}>
          1/2
        </text>
      )}
      {n >= 3 && (
        <text x={x0 + (5 * W) / 8} y={y0 + (3 * H) / 4 + 6} textAnchor="middle" fontSize={15} fill={C.tangent}>
          1/4
        </text>
      )}
      <Show at={2} beat={beat}>
        <text x={x0 + W / 2} y={y0 + H + 28} textAnchor="middle" fontSize={16} fill={C.derivative}>
          el rectángulo entero vale 2
        </text>
      </Show>
    </svg>
  );
}

function Limite({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 3 ? 20 : 3, beat, 1800));
  return (
    <Ejes x0={0} x1={21} y0={-4} y1={6} step={5} label="Términos de (3n² + 1)/(n² − 2)">
      {(a) => (
        <>
          <line x1={a.X(0)} x2={a.X(21)} y1={a.Y(3)} y2={a.Y(3)} stroke={C.derivative} strokeDasharray="6 4" />
          {Array.from({ length: n }, (_, i) => {
            const m = i + 1;
            const v = (3 * m * m + 1) / (m * m - 2);
            return v <= 6 && v >= -4 ? <Dot key={i} a={a} x={m} y={v} color={C.curve} /> : null;
          })}
        </>
      )}
    </Ejes>
  );
}

function NumeroE({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 2 ? 40 : 10, beat, 1800));
  return (
    <Ejes x0={0} x1={42} y0={1.8} y1={2.8} sx={2} sy={0.1} step={5} label="Términos de (1 + 1/n) elevado a n">
      {(a) => (
        <>
          <line x1={a.X(0)} x2={a.X(42)} y1={a.Y(Math.E)} y2={a.Y(Math.E)} stroke={C.derivative} strokeDasharray="6 4" />
          <text x={a.X(42) - 4} y={a.Y(Math.E) - 6} textAnchor="end" fontSize={14} fill={C.derivative}>
            e
          </text>
          {Array.from({ length: n }, (_, i) => (
            <Dot key={i} a={a} x={i + 1} y={(1 + 1 / (i + 1)) ** (i + 1)} color={C.curve} />
          ))}
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Convergente,
  null,
  null,
  Mitades,
  Limite,
  null,
  null,
  null,
  NumeroE,
  null,
  null,
];

export default function SucesionesEjercicios() {
  return <ExerciseNotebook id="e1b-sucesiones" title="Sucesiones" level="1.º de Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as SUCESIONES1B_EJERCICIOS };

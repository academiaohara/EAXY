"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** 4.º ESO · 07 Sistemas de ecuaciones: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Sustitución",
    level: "basico",
    lesson: 3,
    statement: String.raw`Resuelve: $$\begin{cases} x + 3y = 11 \\ 2x - y = 1 \end{cases}$$`,
    steps: [
      { tex: String.raw`x = 11 - 3y`, say: "Despejamos la x de la primera, que no lleva coeficiente." },
      { tex: String.raw`2\,(11 - 3y) - y = 1 \quad 22 - 7y = 1 \quad y = 3`, say: "Sustituimos en la segunda y resolvemos." },
      { tex: String.raw`x = 11 - 9 = 2`, say: "Calculamos la x con la expresión despejada.", fig: { from: 0 } },
    ],
    answer: "x = 2, y = 3",
    answerTex: String.raw`x = 2,\ y = 3`,
  },
  {
    title: "Igualación",
    level: "basico",
    lesson: 4,
    statement: String.raw`Resuelve: $$\begin{cases} x = 2y + 1 \\ x = 7 - y \end{cases}$$`,
    steps: [
      { tex: String.raw`2y + 1 = 7 - y`, say: "Igualamos lo que vale la x en cada ecuación." },
      { tex: String.raw`3y = 6 \paso{Divido entre 3} y = 2`, say: "Despejamos y." },
      { tex: String.raw`x = 2 \cdot 2 + 1 = 5`, say: "Calculamos x.", fig: { from: 0 } },
    ],
    answer: "x = 5, y = 2",
    answerTex: String.raw`x = 5,\ y = 2`,
  },
  {
    title: "Suma 20 y el doble",
    level: "basico",
    lesson: 7,
    statement: "Dos números suman 20. Si al mayor le sumamos 1, obtenemos el doble del menor. ¿Qué números son?",
    steps: [
      { tex: String.raw`\begin{cases} x + y = 20 \\ x + 1 = 2y \end{cases}`, say: "Llamamos x al mayor e y al menor." },
      { tex: String.raw`x = 2y - 1 \;\Rightarrow\; 2y - 1 + y = 20`, say: "Despejamos x en la segunda y sustituimos." },
      { tex: String.raw`3y = 21 \;\Rightarrow\; y = 7 \qquad x = 13`, say: "Despejamos y y calculamos x." },
    ],
    answer: "13 y 7",
  },
  {
    title: "Reducción",
    level: "medio",
    lesson: 5,
    statement: String.raw`Resuelve: $$\begin{cases} 3x + 2y = 7 \\ 5x - 3y = 37 \end{cases}$$`,
    steps: [
      { tex: String.raw`9x + 6y = 21 \qquad 10x - 6y = 74`, say: "Multiplicamos la primera por 3 y la segunda por 2 para que las y queden opuestas." },
      { tex: String.raw`19x = 95 \paso{Divido entre 19} x = 5`, say: "Sumamos las dos ecuaciones." },
      { tex: String.raw`15 + 2y = 7 \paso{Resto 15 y divido entre 2} y = -4`, say: "Sustituimos en la primera.", fig: { from: 0 } },
    ],
    answer: "x = 5, y = −4",
    answerTex: String.raw`x = 5,\ y = -4`,
  },
  {
    title: "Sistema no lineal",
    level: "medio",
    lesson: 6,
    statement: String.raw`Resuelve: $$\begin{cases} x + y = 7 \\ x \cdot y = 12 \end{cases}$$`,
    steps: [
      { tex: String.raw`y = 7 - x`, say: "Despejamos y de la ecuación lineal." },
      { tex: String.raw`x\,(7 - x) = 12 \paso{Quito el paréntesis y lo paso todo a un miembro} x^2 - 7x + 12 = 0`, say: "Sustituimos: sale una ecuación de segundo grado." },
      { tex: String.raw`x = 3 \to y = 4 \qquad x = 4 \to y = 3`, say: "Calculamos las dos soluciones.", note: "Hay dos porque la recta corta dos veces a la curva.", fig: { from: 0 } },
    ],
    answer: "(3, 4) y (4, 3)",
    answerTex: String.raw`(3,\ 4) \qquad (4,\ 3)`,
  },
  {
    title: "Camisa y jersey rebajados",
    level: "medio",
    lesson: 7,
    statement: "Una camisa y un jersey costaban juntos 90 €. Con un 20 % de rebaja en la camisa y un 10 % en el jersey, ahora cuestan 76 €. ¿Cuánto costaba cada uno?",
    steps: [
      { tex: String.raw`\begin{cases} x + y = 90 \\ 0{,}80x + 0{,}90y = 76 \end{cases}`, say: "Llamamos x a la camisa e y al jersey; con rebaja pagamos el 80 % y el 90 %." },
      { tex: String.raw`0{,}80x + 0{,}90\,(90 - x) = 76`, say: "Sustituimos y = 90 − x." },
      { tex: String.raw`81 - 0{,}10x = 76 \;\Rightarrow\; x = 50 \qquad y = 40`, say: "Despejamos y calculamos el jersey." },
    ],
    answer: "La camisa costaba 50 € y el jersey, 40 €",
  },
  {
    title: "Vender perdiendo dinero",
    level: "medio",
    lesson: 8,
    statement: "Alguien compra una moto y una bici por 2 000 €. Tiempo después las vende por 1 760 €: en la moto pierde un 10 % y en la bici, un 15 %. ¿Cuánto le costó cada una?",
    steps: [
      { tex: String.raw`\begin{cases} x + y = 2\,000 \\ 0{,}90x + 0{,}85y = 1\,760 \end{cases}`, say: "Llamamos x a la moto e y a la bici; al venderlas recupera el 90 % y el 85 %." },
      { tex: String.raw`0{,}90x + 0{,}85\,(2\,000 - x) = 1\,760`, say: "Sustituimos y." },
      { tex: String.raw`1\,700 + 0{,}05x = 1\,760 \;\Rightarrow\; x = 1\,200 \qquad y = 800`, say: "Despejamos." },
    ],
    answer: "La moto le costó 1 200 € y la bici, 800 €",
  },
  {
    title: "La mezcla de la cafetería",
    level: "medio",
    lesson: 7,
    statement: "Una cafetería quiere 30 kg de mezcla de dos cafés de 5 €/kg y 8 €/kg que salga a 6 €/kg. ¿Cuántos kilos pone de cada uno?",
    steps: [
      { tex: String.raw`\begin{cases} x + y = 30 \\ 5x + 8y = 6 \cdot 30 \end{cases}`, say: "Contamos kilos en una ecuación y euros en la otra." },
      { tex: String.raw`5x + 8\,(30 - x) = 180 \;\Rightarrow\; 240 - 3x = 180`, say: "Sustituimos y = 30 − x." },
      { tex: String.raw`x = 20 \qquad y = 10`, say: "Despejamos." },
    ],
    answer: "20 kg del de 5 €/kg y 10 kg del de 8 €/kg",
  },
  {
    title: "Seis veces la edad del hijo",
    level: "medio",
    lesson: 7,
    statement: "Un padre tiene seis veces la edad de su hijo. Dentro de 12 años tendrá el triple. ¿Qué edad tiene cada uno?",
    steps: [
      { tex: String.raw`\begin{cases} x = 6y \\ x + 12 = 3\,(y + 12) \end{cases}`, say: "Llamamos x al padre e y al hijo; dentro de 12 años los dos suman 12." },
      { tex: String.raw`6y + 12 = 3y + 36`, say: "Sustituimos x = 6y." },
      { tex: String.raw`3y = 24 \;\Rightarrow\; y = 8 \qquad x = 48`, say: "Despejamos." },
    ],
    answer: "El hijo tiene 8 años y el padre, 48",
  },
  {
    title: "Perímetro y diagonal",
    level: "reto",
    lesson: 7,
    statement: <p>Un rectángulo tiene 34 cm de perímetro y 13 cm de diagonal. ¿Cuánto miden sus lados?</p>,
    steps: [
      { tex: String.raw`x + y = 17 \qquad x^2 + y^2 = 169`, say: "Planteamos la mitad del perímetro y Pitágoras con la diagonal." },
      { tex: String.raw`x^2 + (17 - x)^2 = 169`, say: "Sustituimos y = 17 − x." },
      { tex: String.raw`2x^2 - 34x + 120 = 0 \paso x^2 - 17x + 60 = 0`, say: "Desarrollamos y simplificamos entre 2." },
      { tex: String.raw`x = \frac{17 \pm 7}{2} \qquad x = 12 \ \text{o}\ x = 5`, say: "Resolvemos: si un lado es 12, el otro es 5, y al revés.", fig: { from: 0 } },
    ],
    answer: "Los lados miden 12 cm y 5 cm",
  },
  {
    title: "Las edades",
    level: "reto",
    lesson: 7,
    statement: (
      <p>Hace 5 años la edad de un padre era cuatro veces la de su hijo, y dentro de 5 años será el doble. ¿Qué edad tiene cada uno?</p>
    ),
    steps: [
      { tex: String.raw`p - 5 = 4\,(h - 5)`, say: "Planteamos la condición de hace 5 años, cuando los dos tenían 5 menos." },
      { tex: String.raw`p + 5 = 2\,(h + 5)`, say: "Planteamos la de dentro de 5 años, cuando los dos tendrán 5 más." },
      { tex: String.raw`p = 4h - 15 \qquad 4h - 15 + 5 = 2h + 10 \paso{Las h a un lado y los números al otro: 2h = 20} h = 10`, say: "Despejamos p de la primera y sustituimos en la segunda." },
      { tex: String.raw`p = 40 - 15 = 25`, say: "Comprobamos: hace 5 años, 20 y 5; dentro de 5, 30 y 15." },
    ],
    answer: "El padre tiene 25 años y el hijo, 10",
  },
  {
    title: "Dos coches de frente",
    level: "reto",
    lesson: 7,
    statement: "Dos ciudades están a 360 km. A la vez salen un coche de A hacia B a 100 km/h y otro de B hacia A a 80 km/h. ¿Cuándo se cruzan? ¿A qué distancia de A?",
    steps: [
      { tex: String.raw`\begin{cases} x = 100\,t \\ 360 - x = 80\,t \end{cases}`, say: "Llamamos x a la distancia desde A al punto de encuentro y t al tiempo, el mismo para los dos." },
      { tex: String.raw`360 = 180\,t \;\Rightarrow\; t = 2 \text{ h}`, say: "Sumamos las dos ecuaciones: x se va." },
      { tex: String.raw`x = 100 \cdot 2 = 200 \text{ km}`, say: "Sustituimos t." },
    ],
    answer: "Se cruzan a las 2 horas, a 200 km de A",
  },
  {
    title: "Área 60 y perímetro 34",
    level: "reto",
    lesson: 6,
    statement: "Un rectángulo tiene 60 m² de área y 34 m de perímetro. ¿Cuánto miden sus lados?",
    steps: [
      { tex: String.raw`\begin{cases} x + y = 17 \\ x\,y = 60 \end{cases}`, say: "Escribimos el semiperímetro y el área: es un sistema no lineal." },
      { tex: String.raw`x\,(17 - x) = 60 \;\Rightarrow\; x^2 - 17x + 60 = 0`, say: "Sustituimos y = 17 − x." },
      { tex: String.raw`x = \frac{17 \pm 7}{2} \;\Rightarrow\; x = 12 \ \text{o}\ x = 5`, say: "Resolvemos la ecuación de segundo grado." },
    ],
    answer: "Los lados miden 12 m y 5 m",
  },
];

const rectas =
  (fs: ((x: number) => number)[], box: [number, number, number, number], cut: [number, number], sy = 1): ExerciseFigure =>
  function Fig({ beat }) {
    const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
    const [x0, x1, y0, y1] = box;
    const fmt = (v: number) => (v < 0 ? `−${-v}` : String(v));
    return (
      <Ejes x0={x0} x1={x1} y0={y0} y1={y1} sy={sy} step={sy > 1 ? 1 : 2} label="Rectas del sistema">
        {(a) => (
          <>
            {fs.map((f, i) => (
              <Curve key={i} a={a} f={f} from={x0} to={x1} k={k} color={[C.curve, C.tangent][i]} />
            ))}
            <Show at={3} beat={beat}>
              <Dot a={a} x={cut[0]} y={cut[1]} color={C.derivative} label={`(${fmt(cut[0])}, ${fmt(cut[1])})`} />
            </Show>
          </>
        )}
      </Ejes>
    );
  };

function NoLineal({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={0} x1={8} y0={0} y1={8} label="Recta x + y = 7 e hipérbola xy = 12">
      {(a) => (
        <>
          <Curve a={a} f={(x) => 7 - x} from={0} to={8} k={k} color={C.curve} />
          <Curve a={a} f={(x) => 12 / x} from={1.5} to={8} k={k} color={C.tangent} />
          <Show at={3} beat={beat}>
            <Dot a={a} x={3} y={4} color={C.derivative} label="(3, 4)" />
            <Dot a={a} x={4} y={3} color={C.derivative} label="(4, 3)" />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Rectangulo({ beat }: { beat: number }) {
  const k = useTween(beat >= 4 ? 1 : 0, beat, 1400);
  const u = 22,
    x0 = 100,
    y0 = 40;
  return (
    <svg className="nb-graph" viewBox="0 0 480 220" role="img" aria-label="Rectángulo de 12 por 5 con diagonal 13">
      <rect x={x0} y={y0} width={12 * u} height={5 * u} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={2} />
      <line x1={x0} y1={y0 + 5 * u} x2={x0 + 12 * u} y2={y0} stroke={C.derivative} strokeWidth={2.6} />
      <text x={x0 + 6 * u + 10} y={y0 + 2.5 * u - 8} fontSize={16} fill={C.derivative}>
        13
      </text>
      <text x={x0 + 6 * u} y={y0 + 5 * u + 22} textAnchor="middle" fontSize={16} fill={C.ink} opacity={k}>
        12
      </text>
      <text x={x0 - 10} y={y0 + 2.5 * u + 6} textAnchor="end" fontSize={16} fill={C.ink} opacity={k}>
        5
      </text>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  rectas([(x) => (11 - x) / 3, (x) => 2 * x - 1], [-1, 6, -1, 6], [2, 3]),
  rectas([(x) => (x - 1) / 2, (x) => 7 - x], [0, 8, -1, 6], [5, 2]),
  null,
  rectas([(x) => (7 - 3 * x) / 2, (x) => (5 * x - 37) / 3], [-1, 8, -8, 6], [5, -4], 1),
  NoLineal,
  null,
  null,
  null,
  null,
  Rectangulo,
  null,
  null,
  null,
];

export default function SistemasEjercicios() {
  return <ExerciseNotebook id="e4e-sistemas" title="Sistemas de ecuaciones" level="4.º de ESO" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as SISTEMAS4_EJERCICIOS };

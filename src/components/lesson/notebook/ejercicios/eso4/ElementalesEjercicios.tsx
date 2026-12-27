"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** 4.º ESO · 10 Otras funciones elementales: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Vértice y cortes de una parábola",
    level: "basico",
    statement: "Representa $y = x^2 - 4x + 3$: halla el vértice y los cortes con los ejes.",
    steps: [
      { tex: String.raw`x_V = \frac{-b}{2a} = \frac{4}{2} = 2 \qquad y_V = 4 - 8 + 3 = -1`, say: "Calculamos el vértice, que está en el eje de simetría." },
      { tex: String.raw`x^2 - 4x + 3 = 0 \to x = 1,\ x = 3`, say: "Buscamos los cortes con el eje horizontal: y = 0." },
      { tex: String.raw`x = 0 \to y = 3`, say: "Buscamos el corte con el eje vertical: el término independiente.", fig: { from: 0 } },
    ],
    answer: "Vértice (2, −1); corta en (1, 0), (3, 0) y (0, 3)",
  },
  {
    title: "Proporcionalidad inversa",
    level: "basico",
    statement: String.raw`Representa $y = \frac{6}{x}$ para $x$ positivo.`,
    steps: [
      { tex: String.raw`x = 1 \to 6 \quad x = 2 \to 3 \quad x = 3 \to 2 \quad x = 6 \to 1`, say: "Hacemos una tabla: el producto x · y siempre es 6." },
      { say: "Observamos la gráfica: al crecer x, y se acerca a 0 sin llegar; cerca de 0, se dispara.", fig: { from: 0 } },
    ],
    answer: "Una rama de hipérbola que se acerca a los dos ejes",
  },
  {
    title: "El alquiler que sube",
    level: "basico",
    statement: "Un alquiler de 600 € al mes sube un 4 % cada año. ¿Cuánto costará dentro de 5 años? Escribe la función que da el alquiler según los años.",
    steps: [
      { tex: String.raw`600 \cdot 1{,}04 \cdot 1{,}04 \cdot \ldots`, say: "Cada año multiplicamos el alquiler por 1,04." },
      { tex: String.raw`600 \cdot 1{,}04^5 \approx 729{,}99 \text{ €}`, say: "Cinco subidas: elevamos a 5." },
      { tex: String.raw`y = 600 \cdot 1{,}04^x`, say: "La x de los años va en el exponente: es una función exponencial." },
    ],
    answer: "Unos 730 €; y = 600 · 1,04ˣ",
    answerTex: String.raw`y = 600 \cdot 1{,}04^x \qquad y(5) \approx 729{,}99`,
  },
  {
    title: "Bacterias",
    level: "medio",
    statement: <p>Un cultivo empieza con 100 bacterias y se duplica cada hora. ¿Cuántas habrá a las 5 horas?</p>,
    steps: [
      { tex: String.raw`100 \to 200 \to 400 \to 800 \ldots`, say: "Observamos que cada hora se multiplica por 2." },
      { tex: String.raw`y = 100 \cdot 2^{\,t}`, say: "Escribimos la función exponencial: la variable está en el exponente." },
      { tex: String.raw`y(5) = 100 \cdot 2^5 = 3\,200`, say: "Sustituimos t = 5.", fig: { from: 0 } },
    ],
    answer: "Habrá 3 200 bacterias",
  },
  {
    title: "Mover una parábola",
    level: "medio",
    statement: "¿Cómo se obtiene la gráfica de $y = (x - 3)^2 + 1$ a partir de $y = x^2$?",
    steps: [
      { tex: String.raw`(x - 3)^2`, say: "Restamos 3 dentro del paréntesis: desplaza la parábola 3 unidades a la derecha." },
      { tex: String.raw`+\,1`, say: "Sumamos 1 fuera: la sube 1 unidad." },
      { tex: String.raw`V = (3,\ 1)`, say: "Leemos el nuevo vértice, (3, 1); la forma no cambia.", fig: { from: 0 } },
    ],
    answer: "Se traslada 3 a la derecha y 1 hacia arriba; vértice (3, 1)",
  },
  {
    title: "Fabricar sobres",
    level: "medio",
    statement: String.raw`El coste por sobre al fabricar $x$ sobres es $y = \frac{0{,}2x + 500}{x}$ euros. Calcula el coste por sobre y el total para 10 sobres y para 100 000. ¿A qué valor se acerca el coste por sobre si fabricamos muchísimos?`,
    steps: [
      { tex: String.raw`x = 10: \ y = \frac{502}{10} = 50{,}2 \text{ €} \quad \text{total } 502 \text{ €}`, say: "Sustituimos x = 10; el total es el coste por sobre por los sobres." },
      { tex: String.raw`x = 100\,000: \ y = \frac{20\,500}{100\,000} = 0{,}205 \text{ €} \quad \text{total } 20\,500 \text{ €}`, say: "Con muchos sobres, el coste fijo se reparte." },
      { tex: String.raw`y = 0{,}2 + \frac{500}{x} \to 0{,}2`, say: "Separamos la fracción: el segundo sumando se hace muy pequeño." },
    ],
    answer: "10 sobres: 50,20 € cada uno (502 €); 100 000: 0,205 € cada uno (20 500 €); se acerca a 0,20 €",
  },
  {
    title: "El lanzamiento",
    level: "reto",
    statement: "La altura de una pelota lanzada hacia arriba es $h = -5t^2 + 20t$ (metros y segundos). ¿Cuál es la altura máxima? ¿Cuándo cae?",
    steps: [
      { tex: String.raw`t_V = \frac{-20}{2 \cdot (-5)} = 2`, say: "Calculamos el instante del vértice, donde está la altura máxima." },
      { tex: String.raw`h(2) = -20 + 40 = 20`, say: "Calculamos la altura en t = 2." },
      { tex: String.raw`-5t^2 + 20t = 0 \to t\,(-5t + 20) = 0 \to t = 4`, say: "Igualamos la altura a 0 para ver cuándo cae.", fig: { from: 0 } },
    ],
    answer: "Altura máxima de 20 m a los 2 s; cae a los 4 s",
  },
  {
    title: "El coche que se devalúa",
    level: "reto",
    statement: <p>Un coche de 20 000 € pierde cada año el 15 % de su valor. ¿Cuánto vale a los 3 años?</p>,
    steps: [
      { tex: String.raw`1 - 0{,}15 = 0{,}85`, say: "Calculamos el índice: cada año conserva el 85 % del valor anterior." },
      { tex: String.raw`V = 20\,000 \cdot 0{,}85^{\,t}`, say: "Escribimos la función exponencial decreciente: la base es menor que 1." },
      { tex: String.raw`20\,000 \cdot 0{,}85^3 = 12\,282{,}50`, say: "Sustituimos t = 3.", fig: { from: 0 } },
    ],
    answer: "Vale 12 282,50 €",
  },
  {
    title: "¿Cuándo vale la mitad?",
    level: "reto",
    statement: "Una furgoneta costó 20 000 € y pierde un 12 % de su valor cada año. ¿Cuánto vale a los 4 años? ¿En qué año su valor baja de la mitad?",
    steps: [
      { tex: String.raw`y = 20\,000 \cdot 0{,}88^x`, say: "Perder un 12 % es multiplicar por 0,88 cada año." },
      { tex: String.raw`y(4) = 20\,000 \cdot 0{,}88^4 \approx 11\,994 \text{ €}`, say: "Sustituimos x = 4." },
      { tex: String.raw`0{,}88^5 \approx 0{,}53 \qquad 0{,}88^6 \approx 0{,}46`, say: "Buscamos cuándo el factor baja de 0,5 probando años." },
      { say: "Entre el quinto y el sexto año baja de 10 000 €." },
    ],
    answer: "Unos 11 994 € a los 4 años; baja de la mitad durante el sexto año",
  },
];

function Parabola({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-1} x1={5} y0={-2} y1={5} label="Parábola y = x² − 4x + 3">
      {(a) => (
        <>
          <Curve a={a} f={(x) => x * x - 4 * x + 3} from={-0.4} to={4.4} k={k} />
          <Dot a={a} x={2} y={-1} color={C.derivative} label="V" />
          <Dot a={a} x={1} y={0} color={C.tangent} />
          <Dot a={a} x={3} y={0} color={C.tangent} />
          <Dot a={a} x={0} y={3} color={C.secant} />
        </>
      )}
    </Ejes>
  );
}

function Hiperbola({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={0} x1={8} y0={0} y1={8} label="y = 6/x">
      {(a) => (
        <>
          <Curve a={a} f={(x) => 6 / x} from={0.76} to={8} k={k} color={C.secant} />
          {[1, 2, 3, 6].map((x) => (
            <Dot key={x} a={a} x={x} y={6 / x} color={C.secant} />
          ))}
        </>
      )}
    </Ejes>
  );
}

function Bacterias({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1800);
  return (
    <Ejes x0={0} x1={5.5} y0={0} y1={3600} sx={0.5} sy={400} step={2} label="Bacterias que se duplican">
      {(a) => (
        <>
          <Curve a={a} f={(t) => 100 * 2 ** t} from={0} to={5.2} k={k} color={C.tangent} />
          {[0, 1, 2, 3, 4, 5].map((t) => (
            <Dot key={t} a={a} x={t} y={100 * 2 ** t} color={C.tangent} />
          ))}
          <Show at={3} beat={beat}>
            <text x={a.X(5) - 70} y={a.Y(3200) + 4} fontSize={15} fill={C.derivative}>
              3 200
            </text>
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Traslacion({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1800);
  const dx = 3 * k,
    dy = 1 * k;
  return (
    <Ejes x0={-3} x1={6} y0={-1} y1={8} label="Traslación de la parábola">
      {(a) => (
        <>
          <Curve a={a} f={(x) => x * x} from={-2.8} to={2.8} color={C.muted} dashed />
          <Curve a={a} f={(x) => (x - dx) ** 2 + dy} from={-2.8 + dx} to={2.8 + dx} color={C.curve} />
          <Dot a={a} x={dx} y={dy} color={C.derivative} label={k > 0.99 ? "(3, 1)" : undefined} />
        </>
      )}
    </Ejes>
  );
}

function Lanzamiento({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1800);
  return (
    <Ejes x0={0} x1={5} y0={0} y1={24} sy={4} sx={0.5} step={2} label="Altura de la pelota">
      {(a) => (
        <>
          <Curve a={a} f={(t) => -5 * t * t + 20 * t} from={0} to={4} k={k} color={C.secant} />
          <Show at={3} beat={beat}>
            <Dot a={a} x={2} y={20} color={C.derivative} label="20 m" />
            <Dot a={a} x={4} y={0} color={C.derivative} label="4 s" />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Coche({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  const vals = [20000, 17000, 14450, 12282.5];
  const labels = ["20 000", "17 000", "14 450", "12 282,50"];
  const s = 0.009;
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="Valor del coche año a año">
      <line x1={40} x2={450} y1={210} y2={210} stroke={C.ink} />
      {vals.map((v, i) => (
        <g key={v} opacity={i === 0 ? 1 : Math.min(1, k * 3 - (i - 1))}>
          <rect x={60 + i * 100} y={210 - v * s} width={64} height={v * s} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={1.8} />
          <text x={92 + i * 100} y={210 - v * s - 8} textAnchor="middle" fontSize={14} fill={i === 3 ? C.derivative : C.curve}>
            {labels[i]}
          </text>
          <text x={92 + i * 100} y={228} textAnchor="middle" fontSize={13} fill={C.muted}>
            {`año ${i}`}
          </text>
        </g>
      ))}
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Parabola,
  Hiperbola,
  null,
  Bacterias,
  Traslacion,
  null,
  Lanzamiento,
  Coche,
  null,
];

export default function ElementalesEjercicios() {
  return (
    <ExerciseNotebook id="e4e-elementales" title="Otras funciones elementales" level="4.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as ELEMENTALES4_EJERCICIOS };

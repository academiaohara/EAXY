"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 2.º ESO · 06 Ecuaciones: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "La balanza",
    level: "basico",
    lesson: 2,
    statement: "Resuelve: $$3x + 5 = 20$$",
    datos: true,
    steps: [
      { tex: String.raw`3x + 5 - 5 = 20 - 5`, say: "Quitamos 5 bolas de cada platillo.", note: "La balanza sigue en equilibrio porque quitamos lo mismo de los dos lados." },
      { tex: String.raw`3x = 15`, say: "Escribimos lo que queda: tres cajas contra quince bolas.", fig: { from: 0 } },
      { tex: String.raw`x = 15 : 3 = 5`, say: "Repartimos las bolas entre las tres cajas." },
      { tex: String.raw`3 \cdot 5 + 5 = 20`, say: "Comprobamos que sale 20." },
    ],
    answer: "x = 5",
    answerTex: String.raw`x = 5`,
  },
  {
    title: "Incógnita en los dos miembros",
    level: "basico",
    lesson: 2,
    statement: "Resuelve: $$5x - 4 = 2x + 8$$",
    steps: [
      { tex: String.raw`5x - 2x = 8 + 4`, say: "Pasamos las x a un lado y los números al otro, cambiando de signo lo que pasa de lado." },
      { tex: String.raw`3x = 12`, say: "Reducimos cada miembro." },
      { tex: String.raw`x = \frac{12}{3} = 4`, say: "Pasamos dividiendo el 3 que multiplica." },
      { tex: String.raw`5 \cdot 4 - 4 = 16 \qquad 2 \cdot 4 + 8 = 16`, say: "Comprobamos: los dos miembros dan 16." },
    ],
    answer: "x = 4",
    answerTex: String.raw`x = 4`,
  },
  {
    title: "Tres números consecutivos",
    level: "basico",
    lesson: 4,
    statement: "La suma de tres números consecutivos es 141. ¿Qué números son?",
    steps: [
      { tex: String.raw`x - 1,\quad x,\quad x + 1`, say: "Llamamos x al de en medio: el anterior es x − 1 y el siguiente, x + 1." },
      { tex: String.raw`(x - 1) + x + (x + 1) = 141`, say: "Escribimos la ecuación: los tres suman 141." },
      { tex: String.raw`3x = 141 \;\Rightarrow\; x = 47`, say: "El −1 y el +1 se anulan. Dividimos entre 3." },
    ],
    answer: "Son 46, 47 y 48",
  },
  {
    title: "El precio sin rebaja",
    level: "basico",
    lesson: 4,
    statement: "Hemos pagado 68 € por una prenda rebajada un 15 %. ¿Cuál era el precio sin rebaja?",
    steps: [
      { tex: String.raw`x - \frac{15}{100}\,x = 68`, say: "Llamamos x al precio de antes: le quitamos su 15 % y nos quedan 68 €." },
      { tex: String.raw`0{,}85\,x = 68`, say: "Juntamos los términos con x: el 100 % menos el 15 % es el 85 %." },
      { tex: String.raw`x = \frac{68}{0{,}85} = 80`, say: "Despejamos x dividiendo entre 0,85." },
    ],
    answer: "Costaba 80 €",
  },
  {
    title: "Con paréntesis",
    level: "medio",
    lesson: 2,
    statement: "Resuelve: $$2(x - 3) + 4 = 3(x - 1) - 5$$",
    steps: [
      { tex: String.raw`2x - 6 + 4 = 3x - 3 - 5`, say: "Quitamos los paréntesis multiplicando." },
      { tex: String.raw`2x - 2 = 3x - 8`, say: "Reducimos cada miembro." },
      { tex: String.raw`-2 + 8 = 3x - 2x`, say: "Dejamos las x a la derecha, donde hay más, para que queden en positivo." },
      { tex: String.raw`6 = x`, say: "Leemos la solución: ya está despejada." },
    ],
    answer: "x = 6",
    answerTex: String.raw`x = 6`,
  },
  {
    title: "Con denominadores",
    level: "medio",
    lesson: 3,
    statement: String.raw`Resuelve: $$\frac{x}{2} + \frac{x}{3} = 10$$`,
    steps: [
      { tex: String.raw`\text{m.c.m.}(2,\,3) = 6`, say: "Buscamos el m.c.m. de los denominadores." },
      { tex: String.raw`\frac{3x}{6} + \frac{2x}{6} = \frac{60}{6}`, say: "Pasamos todo a sextos.", fig: { from: 0 } },
      { tex: String.raw`3x + 2x = 60`, say: "Quitamos los denominadores, que ahora son iguales en todo." },
      { tex: String.raw`5x = 60 \paso{Divido los dos miembros entre 5} x = 12`, say: "Despejamos la x." },
    ],
    answer: "x = 12",
    answerTex: String.raw`x = 12`,
  },
  {
    title: "Las edades de tres hermanos",
    level: "medio",
    lesson: 4,
    statement: "Teresa tiene siete años más que su hermano Antonio y dos años menos que su hermana Blanca. Entre los tres suman 37 años. ¿Cuántos años tiene cada uno?",
    steps: [
      { tex: String.raw`\text{Antonio: } x - 7 \qquad \text{Teresa: } x \qquad \text{Blanca: } x + 2`, say: "Llamamos x a la edad de Teresa, que es la que se compara con los otros dos." },
      { tex: String.raw`(x - 7) + x + (x + 2) = 37`, say: "Escribimos la ecuación: las tres edades suman 37." },
      { tex: String.raw`3x - 5 = 37 \;\Rightarrow\; 3x = 42 \;\Rightarrow\; x = 14`, say: "Juntamos términos, pasamos el −5 sumando y dividimos entre 3." },
      { tex: String.raw`14 - 7 = 7 \qquad 14 + 2 = 16`, say: "Calculamos las edades de Antonio y de Blanca." },
    ],
    answer: "Antonio 7, Teresa 14 y Blanca 16 años",
  },
  {
    title: "La huerta",
    level: "medio",
    lesson: 3,
    statement: "Un hortelano siembra la mitad de su huerta de pimientos, la tercera parte de tomates y el resto, 150 m², de patatas. ¿Cuánto mide la huerta?",
    steps: [
      { tex: String.raw`\frac{x}{2} + \frac{x}{3} + 150 = x`, say: "Llamamos x a la huerta: las tres partes juntas forman la huerta entera." },
      { tex: String.raw`3x + 2x + 900 = 6x`, say: "Quitamos denominadores multiplicando todo por 6, el m.c.m. de 2 y 3." },
      { tex: String.raw`900 = 6x - 5x \;\Rightarrow\; x = 900`, say: "Pasamos las x a un lado." },
    ],
    answer: "La huerta mide 900 m²",
    answerTex: String.raw`900 \text{ m}^2`,
  },
  {
    title: "Dos ciclistas de frente",
    level: "medio",
    lesson: 4,
    statement: "Dos ciclistas salen a la vez, uno de A hacia B a 24 km/h y otro de B hacia A a 16 km/h. A y B están a 50 km. ¿Cuánto tardan en encontrarse?",
    steps: [
      { tex: String.raw`24x \qquad 16x`, say: "Llamamos x a las horas hasta el encuentro: cada uno recorre su velocidad por x." },
      { tex: String.raw`24x + 16x = 50`, say: "Cuando se encuentran, entre los dos han hecho los 50 km." },
      { tex: String.raw`40x = 50 \;\Rightarrow\; x = 1{,}25 \text{ h}`, say: "Juntamos y dividimos entre 40." },
      { tex: String.raw`0{,}25 \text{ h} = 15 \text{ min}`, say: "Pasamos la parte decimal a minutos." },
    ],
    answer: "Se encuentran a la 1 h 15 min",
  },
  {
    title: "El doble de la edad",
    level: "reto",
    lesson: 4,
    statement: (
      <p>Una madre tiene 40 años y su hija, 10. ¿Dentro de cuántos años la edad de la madre será el doble que la de la hija?</p>
    ),
    steps: [
      { tex: String.raw`40 + x \qquad 10 + x`, say: "Llamamos x a los años que pasan, los mismos para las dos." },
      { tex: String.raw`40 + x = 2\,(10 + x)`, say: "Planteamos que la madre tendrá el doble que la hija." },
      { tex: String.raw`40 + x = 20 + 2x \paso{Resto x y 20 en los dos miembros} 20 = x`, say: "Quitamos el paréntesis y despejamos." },
      { tex: String.raw`40 + 20 = 60 \qquad 10 + 20 = 30`, say: "Comprobamos: 60 es el doble de 30.", fig: { from: 0 } },
    ],
    answer: "Dentro de 20 años",
  },
  {
    title: "Fracciones en los dos lados",
    level: "reto",
    lesson: 3,
    statement: String.raw`Resuelve: $$\frac{x - 1}{4} - \frac{x + 1}{6} = 1$$`,
    steps: [
      { tex: String.raw`\frac{x - 1}{4} - \frac{x + 1}{6} = 1 \qquad \text{m.c.m.}(4,\,6) = 12`, say: "Buscamos el denominador común: 12." },
      { tex: String.raw`3(x - 1) - 2(x + 1) = 12`, say: "Multiplicamos todo por 12, con cada numerador entre paréntesis.", note: "Los paréntesis evitan perder el signo menos que va delante de la segunda fracción." },
      { tex: String.raw`3x - 3 - 2x - 2 = 12`, say: "Quitamos los paréntesis: el menos de delante cambia los dos signos." },
      { tex: String.raw`x - 5 = 12 \paso{Sumo 5 a los dos miembros} x = 17`, say: "Reducimos y despejamos." },
      { tex: String.raw`\frac{16}{4} - \frac{18}{6} = 4 - 3 = 1`, say: "Comprobamos la solución." },
    ],
    answer: "x = 17",
    answerTex: String.raw`x = 17`,
  },
  {
    title: "El motorista alcanza al ciclista",
    level: "reto",
    lesson: 4,
    statement: "Un ciclista sale de un pueblo a 20 km/h. Hora y media después sale detrás de él un motorista a 50 km/h. ¿Cuánto tarda el motorista en alcanzarlo?",
    steps: [
      { tex: String.raw`20 \cdot 1{,}5 = 30 \text{ km}`, say: "Calculamos la ventaja del ciclista cuando sale el motorista." },
      { tex: String.raw`50x = 30 + 20x`, say: "Llamamos x al tiempo del motorista: lo alcanza cuando los dos están en el mismo punto." },
      { tex: String.raw`30x = 30 \;\Rightarrow\; x = 1`, say: "Pasamos las x a un lado y despejamos." },
    ],
    answer: "Tarda 1 hora en alcanzarlo",
  },
];

/** Balanza: 3 cajas y 5 bolas contra 20 bolas; se van 5 de cada lado. */
function Balanza({ beat }: { beat: number }) {
  const gone = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const plate = (cx: number, boxes: number, balls: number) => {
    const items = [...Array.from({ length: boxes }, () => "box" as const), ...Array.from({ length: balls }, (_, i) => i)];
    return (
      <g>
        <line x1={cx} x2={cx} y1={92} y2={136} stroke={C.ink} strokeWidth={1.4} />
        <path d={`M${cx - 92},236 q92,22 184,0`} fill="none" stroke={C.ink} strokeWidth={2.2} />
        <line x1={cx - 88} x2={cx} y1={236} y2={136} stroke={C.muted} strokeWidth={1} />
        <line x1={cx + 88} x2={cx} y1={236} y2={136} stroke={C.muted} strokeWidth={1} />
        {items.map((it, k) => {
          const x = cx - 70 + (k % 7) * 23,
            y = 214 - Math.floor(k / 7) * 24;
          if (it === "box")
            return (
              <g key={k}>
                <rect x={x - 10} y={y - 10} width={20} height={20} rx={3} fill={`${C.point}55`} stroke={C.point} strokeWidth={1.4} />
                <text x={x} y={y + 5} textAnchor="middle" fontSize={13} fill={C.ink}>
                  x
                </text>
              </g>
            );
          const leaving = it >= balls - 5;
          return <circle key={k} cx={x} cy={y} r={9} fill={`${C.secant}99`} stroke={C.secant} strokeWidth={1.2} opacity={leaving ? 1 - gone : 1} />;
        })}
      </g>
    );
  };
  return (
    <svg className="nb-graph" viewBox="0 0 480 270" role="img" aria-label="Balanza: tres cajas y cinco bolas contra veinte bolas">
      <path d="M240,92 L225,262 h30 z" fill={`${C.ink}22`} stroke={C.ink} strokeWidth={1.4} />
      <line x1={120} x2={360} y1={92} y2={92} stroke={C.ink} strokeWidth={3} />
      <circle cx={240} cy={92} r={5} fill={C.ink} />
      {plate(120, 3, 5)}
      {plate(360, 0, 20)}
    </svg>
  );
}

/** Barra de x en sextos: la mitad más el tercio son 5 sextos. */
function Sextos({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const x0 = 60,
    w = 360,
    p = w / 6;
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="x partido en sextos">
      <rect x={x0} y={90} width={w} height={50} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
      <text x={x0 - 12} y={122} textAnchor="end" fontSize={20} fill={C.ink}>
        x
      </text>
      <rect x={x0} y={90} width={3 * p} height={50} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={2} />
      <rect x={x0 + 3 * p} y={90} width={2 * p} height={50} fill={`${C.tangent}44`} stroke={C.tangent} strokeWidth={2} />
      <text x={x0 + 1.5 * p} y={78} textAnchor="middle" fontSize={17} fill={C.curve}>
        x/2
      </text>
      <text x={x0 + 4 * p} y={78} textAnchor="middle" fontSize={17} fill={C.tangent}>
        x/3
      </text>
      <g opacity={k}>
        {Array.from({ length: 5 }, (_, i) => (
          <line key={i} x1={x0 + (i + 1) * p} x2={x0 + (i + 1) * p} y1={90} y2={140} stroke={C.ink} strokeOpacity={0.5} strokeDasharray="4 3" />
        ))}
        <path d={`M${x0},${156} q${2.5 * p},26 ${5 * p},0`} fill="none" stroke={C.derivative} strokeWidth={1.8} />
        <text x={x0 + 2.5 * p} y={196} textAnchor="middle" fontSize={18} fill={C.derivative}>
          5 sextos = 10
        </text>
      </g>
    </svg>
  );
}

/** Barras de edad de la madre y de la hija, que crecen 20 años. */
function Edades({ beat }: { beat: number }) {
  const t = useTween(beat >= 4 ? 20 : 0, beat, 1600);
  const u = 5.5,
    x0 = 90;
  const bar = (y: number, age: number, color: string, who: string) => (
    <g>
      <text x={x0 - 12} y={y + 26} textAnchor="end" fontSize={17} fill={color}>
        {who}
      </text>
      <rect x={x0} y={y} width={age * u} height={40} fill={`${color}44`} stroke={color} strokeWidth={2} />
      <rect x={x0 + age * u} y={y} width={t * u} height={40} fill={`${C.tangent}44`} stroke={C.tangent} strokeWidth={1.6} />
      <text x={x0 + (age + t) * u + 10} y={y + 26} fontSize={18} fill={color}>
        {Math.round(age + t)}
      </text>
    </g>
  );
  return (
    <svg className="nb-graph" viewBox="0 0 480 220" role="img" aria-label="Edades de la madre y de la hija">
      {bar(40, 40, C.curve, "madre")}
      {bar(130, 10, C.secant, "hija")}
      <Show at={4} beat={beat}>
        <line x1={x0 + 30 * u} x2={x0 + 30 * u} y1={120} y2={180} stroke={C.derivative} strokeDasharray="4 4" />
        <text x={x0 + 30 * u} y={206} textAnchor="middle" fontSize={15} fill={C.derivative}>
          la mitad de 60
        </text>
      </Show>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Balanza,
  null,
  null,
  null,
  null,
  Sextos,
  null,
  null,
  null,
  Edades,
  null,
  null,
];

export default function EcuacionesEjercicios() {
  return <ExerciseNotebook id="e2e-ecuaciones" title="Ecuaciones" level="2.º de ESO" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as ECUACIONES2_EJERCICIOS };

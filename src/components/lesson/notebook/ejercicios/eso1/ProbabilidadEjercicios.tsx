"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 1.º ESO · 15 Probabilidad: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Espacio muestral",
    level: "basico",
    lesson: 2,
    statement: <p>Lanzamos un dado. Escribe el espacio muestral y el suceso «sacar par».</p>,
    steps: [
      { tex: String.raw`E = \{1,\ 2,\ 3,\ 4,\ 5,\ 6\}`, say: "Escribimos todos los resultados posibles.", fig: { from: 0 } },
      { tex: String.raw`A = \{2,\ 4,\ 6\}`, say: "Escribimos solo los que cumplen el suceso.", fig: { from: 1 } },
    ],
    answer: "E = {1, 2, 3, 4, 5, 6} y A = {2, 4, 6}",
  },
  {
    title: "Regla de Laplace",
    level: "basico",
    lesson: 5,
    statement: <p>Lanzamos un dado. ¿Qué probabilidad hay de sacar más de 4?</p>,
    steps: [
      { say: "Contamos los casos favorables: el 5 y el 6.", fig: { from: 0 } },
      { say: "Contamos los casos posibles: las 6 caras." },
      { tex: String.raw`P = \frac{2}{6} = \frac{1}{3}`, say: "Dividimos favorables entre posibles y simplificamos." },
    ],
    answer: "P(más de 4) = 1/3",
    answerTex: String.raw`P(\text{más de } 4) = \frac{1}{3}`,
  },
  {
    title: "Seguro o imposible",
    level: "basico",
    lesson: 2,
    statement: <p>Sacamos una ficha de una bolsa con 4 fichas numeradas del 1 al 4. Di si cada suceso es seguro, imposible o ninguna de las dos cosas: a) sale un número menor que 5; b) sale un número mayor que 4; c) sale un número par.</p>,
    steps: [
      { say: "Las cuatro fichas son menores que 5: el suceso se cumple siempre, es seguro.", fig: { from: 0 } },
      { say: "Ninguna ficha es mayor que 4: el suceso no se cumple nunca, es imposible.", fig: { from: 1 } },
      { say: "Solo el 2 y el 4 son pares: puede salir o no, así que no es seguro ni imposible.", fig: { from: 2 } },
    ],
    answer: "a) seguro; b) imposible; c) ni seguro ni imposible",
  },
  {
    title: "Múltiplo de 3 o mayor que 5",
    level: "basico",
    lesson: 5,
    statement: <p>Una bolsa tiene 8 fichas numeradas del 1 al 8. Sacamos una al azar. ¿Qué probabilidad hay de que salga un múltiplo de 3 o un número mayor que 5?</p>,
    steps: [
      { tex: String.raw`E = \{1,\ 2,\ 3,\ 4,\ 5,\ 6,\ 7,\ 8\}`, say: "Escribimos los casos posibles: son 8.", fig: { from: 0 } },
      { tex: String.raw`\text{múltiplos de } 3 = \{3,\ 6\}`, say: "Buscamos los múltiplos de 3.", fig: { from: 1 } },
      { tex: String.raw`\text{mayores que } 5 = \{6,\ 7,\ 8\}`, say: "Buscamos los mayores que 5.", fig: { from: 2 } },
      { tex: String.raw`\{3,\ 6,\ 7,\ 8\} \colon 4 \text{ casos favorables}`, say: "Juntamos las dos listas. El 6 está en las dos, pero lo contamos una sola vez.", fig: { from: 3 }, note: "Si contásemos el 6 dos veces saldrían 5 casos favorables y la cuenta estaría mal." },
      { tex: String.raw`P = \frac{4}{8} = \frac{1}{2}`, say: "Dividimos favorables entre posibles y simplificamos." },
    ],
    answer: "P = 1/2",
    answerTex: String.raw`P = \frac{1}{2}`,
  },
  {
    title: "La urna",
    level: "medio",
    lesson: 5,
    statement: <p>En una urna hay 3 bolas rojas, 5 azules y 2 verdes. Sacamos una al azar. ¿Qué probabilidad hay de que sea azul? ¿Y de que no sea roja?</p>,
    datos: true,
    steps: [
      { tex: String.raw`3 + 5 + 2 = 10`, say: "Contamos los casos posibles: todas las bolas." },
      { tex: String.raw`P(\text{azul}) = \frac{5}{10} = \frac{1}{2}`, say: "Dividimos las 5 azules entre el total.", fig: { from: 0 } },
      { tex: String.raw`P(\text{no roja}) = \frac{5 + 2}{10} = \frac{7}{10}`, say: "Contamos las que no son rojas: azules y verdes.", fig: { from: 2 } },
    ],
    answer: "P(azul) = 1/2 y P(no roja) = 7/10",
    answerTex: String.raw`P(\text{azul}) = \frac{1}{2} \qquad P(\text{no roja}) = \frac{7}{10}`,
  },
  {
    title: "Dos monedas",
    level: "medio",
    lesson: 5,
    statement: <p>Lanzamos dos monedas. ¿Qué probabilidad hay de sacar una cara y una cruz?</p>,
    steps: [
      { say: "Dibujamos un diagrama de árbol: la primera moneda y, de cada rama, la segunda.", fig: { from: 0 } },
      { say: "Contamos los resultados: 4 en total, y 2 con una cara y una cruz.", fig: { from: 1 } },
      { tex: String.raw`P = \frac{2}{4} = \frac{1}{2}`, say: "Dividimos favorables entre posibles." },
    ],
    answer: "P(una cara y una cruz) = 1/2",
    answerTex: String.raw`P = \frac{1}{2}`,
  },
  {
    title: "Dado con colores",
    level: "medio",
    lesson: 5,
    statement: <p>Un dado tiene 3 caras pintadas de rojo, 2 de verde y 1 de azul. Lo lanzamos. Calcula la probabilidad de cada color y comprueba que las tres suman 1.</p>,
    datos: true,
    steps: [
      { say: "Contamos los casos posibles: las 6 caras, aunque algunas tengan el mismo color." },
      { tex: String.raw`P(\text{rojo}) = \frac{3}{6} = \frac{1}{2}`, say: "Hay 3 caras rojas entre 6.", fig: { from: 1 } },
      { tex: String.raw`P(\text{verde}) = \frac{2}{6} = \frac{1}{3}`, say: "Hay 2 caras verdes entre 6.", fig: { from: 2 } },
      { tex: String.raw`P(\text{azul}) = \frac{1}{6}`, say: "Hay 1 cara azul entre 6.", fig: { from: 3 } },
      { tex: String.raw`\frac{3}{6} + \frac{2}{6} + \frac{1}{6} = \frac{6}{6} = 1`, say: "Sumamos las tres probabilidades: como siempre sale algún color, el total es 1.", fig: { from: 4 } },
    ],
    answer: "P(rojo) = 1/2, P(verde) = 1/3, P(azul) = 1/6; suman 1",
    answerTex: String.raw`P(\text{rojo}) = \frac{1}{2} \quad P(\text{verde}) = \frac{1}{3} \quad P(\text{azul}) = \frac{1}{6}`,
  },
  {
    title: "La baraja española",
    level: "medio",
    lesson: 5,
    statement: <p>Sacamos una carta de una baraja española de 40 cartas (4 palos de 10 cartas). Calcula la probabilidad de que sea: a) un rey; b) de un palo que no sea copas; c) un 4 o un 6; d) una figura (sota, caballo o rey).</p>,
    steps: [
      { tex: String.raw`4 \cdot 10 = 40`, say: "Contamos los casos posibles: 4 palos con 10 cartas cada uno.", fig: { from: 0 } },
      { tex: String.raw`P(\text{rey}) = \frac{4}{40} = \frac{1}{10}`, say: "Hay un rey en cada palo.", fig: { from: 1 } },
      { tex: String.raw`P(\text{no copas}) = \frac{30}{40} = \frac{3}{4}`, say: "Quedan 3 palos de 10 cartas.", fig: { from: 2 } },
      { tex: String.raw`P(4 \text{ o } 6) = \frac{4 + 4}{40} = \frac{1}{5}`, say: "Hay cuatro cuatros y cuatro seises.", fig: { from: 3 } },
      { tex: String.raw`P(\text{figura}) = \frac{3 \cdot 4}{40} = \frac{3}{10}`, say: "En cada palo hay 3 figuras: sota, caballo y rey.", fig: { from: 4 } },
    ],
    answer: "a) 1/10; b) 3/4; c) 1/5; d) 3/10",
    answerTex: String.raw`\frac{1}{10} \quad \frac{3}{4} \quad \frac{1}{5} \quad \frac{3}{10}`,
  },
  {
    title: "Piscina o senderismo",
    level: "medio",
    lesson: 5,
    statement: <p>En un campamento hay 30 chicos y 20 chicas. Han elegido piscina 12 chicos y 15 chicas, y el resto senderismo. Elegimos una persona al azar. ¿Qué probabilidad hay de que sea chica? ¿Y de que haya elegido senderismo? ¿Y de que sea chico y haya elegido senderismo?</p>,
    datos: true,
    steps: [
      { tex: String.raw`30 - 12 = 18 \qquad 20 - 15 = 5`, say: "Completamos la tabla: quien no va a la piscina va a senderismo.", fig: { from: 0 } },
      { tex: String.raw`12 + 15 = 27 \qquad 18 + 5 = 23 \qquad 30 + 20 = 50`, say: "Sumamos las columnas para tener los totales.", fig: { from: 1 } },
      { tex: String.raw`P(\text{chica}) = \frac{20}{50} = \frac{2}{5}`, say: "Hay 20 chicas entre 50 personas.", fig: { from: 2 } },
      { tex: String.raw`P(\text{senderismo}) = \frac{23}{50}`, say: "Hay 23 personas en senderismo.", fig: { from: 3 } },
      { tex: String.raw`P(\text{chico y senderismo}) = \frac{18}{50} = \frac{9}{25}`, say: "Solo cuentan los 18 chicos que van a senderismo.", fig: { from: 4 } },
    ],
    answer: "P(chica) = 2/5, P(senderismo) = 23/50 y P(chico y senderismo) = 9/25",
    answerTex: String.raw`\frac{2}{5} \quad \frac{23}{50} \quad \frac{9}{25}`,
  },
  {
    title: "Dos bolas a la vez",
    level: "medio",
    lesson: 5,
    statement: <p>Una urna tiene 4 bolas: roja, azul, verde y blanca. Sacamos dos a la vez. Escribe las parejas posibles y calcula la probabilidad de que salgan la verde y la azul, y de que ninguna sea la blanca.</p>,
    steps: [
      { tex: String.raw`3 + 2 + 1 = 6`, say: "Escribimos las parejas sin repetir: la roja con las otras tres, la azul con las dos que faltan y la verde con la blanca.", fig: { from: 0 } },
      { tex: String.raw`P(\text{verde y azul}) = \frac{1}{6}`, say: "Solo una de las 6 parejas es verde y azul.", fig: { from: 1 } },
      { tex: String.raw`P(\text{sin blanca}) = \frac{3}{6} = \frac{1}{2}`, say: "Las parejas sin la bola blanca son 3.", fig: { from: 2 } },
    ],
    answer: "P(verde y azul) = 1/6 y P(sin blanca) = 1/2",
    answerTex: String.raw`\frac{1}{6} \quad \frac{1}{2}`,
  },
  {
    title: "Suma de dos dados",
    level: "reto",
    lesson: 5,
    statement: <p>Lanzamos dos dados y sumamos los puntos. ¿Qué probabilidad hay de que la suma sea 7?</p>,
    steps: [
      { tex: String.raw`6 \cdot 6 = 36`, say: "Contamos los casos posibles con una tabla de 6 por 6.", fig: { from: 0 } },
      { say: "Buscamos las casillas que suman 7: están en una diagonal y son 6.", fig: { from: 1 } },
      { tex: String.raw`P = \frac{6}{36} = \frac{1}{6}`, say: "Dividimos y simplificamos." },
    ],
    answer: "P(suma 7) = 1/6",
    answerTex: String.raw`P(\text{suma } 7) = \frac{1}{6}`,
  },
  {
    title: "La chincheta",
    level: "reto",
    lesson: 4,
    statement: <p>Lanzamos una chincheta 50 veces y 30 caen con la punta hacia arriba. Estima la probabilidad de que caiga así.</p>,
    steps: [
      { say: "Usamos los resultados del experimento, porque la chincheta no es simétrica.", note: { q: "¿Por qué no sirve la regla de Laplace?", a: "Laplace exige que todos los resultados sean igual de probables, y una chincheta no cae igual de punta que de lado." } },
      { tex: String.raw`f = \frac{30}{50} = \frac{3}{5} = 0{,}6`, say: "Calculamos la frecuencia relativa: veces que ocurre entre veces que lo repetimos.", fig: { from: 0 } },
      { say: "Tomamos la frecuencia relativa como estimación de la probabilidad.", note: "Cuantos más lanzamientos, más se acerca la frecuencia relativa a la probabilidad." },
    ],
    answer: "La probabilidad es aproximadamente 0,6",
  },
  {
    title: "Frecuencias en el bombo",
    level: "reto",
    lesson: 4,
    statement: <p>De un bombo con las bolas del 0 al 9 se extrae una bola y se devuelve, 100 veces. Cada bola ha salido, en orden del 0 al 9: 6, 12, 9, 13, 10, 8, 11, 14, 9 y 8 veces. Calcula la frecuencia relativa de A = «sale 3, 6 o 9», B = «sale impar», «A y B» y «A o B».</p>,
    datos: true,
    steps: [
      { tex: String.raw`f_A = 13 + 11 + 8 = 32 \qquad h_A = \frac{32}{100} = 0{,}32`, say: "Sumamos las veces que salió el 3, el 6 y el 9 y dividimos entre 100.", fig: { from: 0 } },
      { tex: String.raw`f_B = 12 + 13 + 8 + 14 + 8 = 55 \qquad h_B = 0{,}55`, say: "Sumamos las veces de las impares: 1, 3, 5, 7 y 9.", fig: { from: 1 } },
      { tex: String.raw`f_{A \text{ y } B} = 13 + 8 = 21 \qquad h = 0{,}21`, say: "Cumplen las dos cosas el 3 y el 9.", fig: { from: 2 } },
      { tex: String.raw`f_{A \text{ o } B} = 32 + 55 - 21 = 66 \qquad h = 0{,}66`, say: "Sumamos A y B y restamos las veces que hemos contado dos veces: las del 3 y el 9.", fig: { from: 3 }, note: "Comprobación: 12 + 13 + 8 + 11 + 14 + 8 = 66, sumando directamente las bolas 1, 3, 5, 6, 7 y 9." },
    ],
    answer: "h(A) = 0,32; h(B) = 0,55; h(A y B) = 0,21; h(A o B) = 0,66",
  },
  {
    title: "Suma 9 o 10 con dos dados",
    level: "reto",
    lesson: 5,
    statement: <p>Lanzamos dos dados y sumamos los puntos. ¿Qué probabilidad hay de que la suma sea 9 o 10? ¿Y de que sea menor que 4?</p>,
    steps: [
      { tex: String.raw`6 \cdot 6 = 36`, say: "Dibujamos la tabla de sumas: hay 36 casos posibles.", fig: { from: 0 } },
      { tex: String.raw`\text{suma } 9\colon 4 \text{ casos} \qquad \text{suma } 10\colon 3 \text{ casos}`, say: "Contamos las casillas que suman 9 y las que suman 10.", fig: { from: 1 } },
      { tex: String.raw`P = \frac{4 + 3}{36} = \frac{7}{36}`, say: "Sumamos los casos favorables y dividimos entre 36.", fig: { from: 2 } },
      { tex: String.raw`\text{suma } 2\colon 1 \text{ caso} \qquad \text{suma } 3\colon 2 \text{ casos}`, say: "Menor que 4 es sumar 2 o sumar 3.", fig: { from: 3 } },
      { tex: String.raw`P = \frac{1 + 2}{36} = \frac{3}{36} = \frac{1}{12}`, say: "Dividimos y simplificamos." },
    ],
    answer: "P(suma 9 o 10) = 7/36 y P(suma menor que 4) = 1/12",
    answerTex: String.raw`\frac{7}{36} \quad \frac{1}{12}`,
  },
];

/** Cara de dado con sus puntos. */
function Die({ x, y, n, s = 56, on = false, color = C.curve }: { x: number; y: number; n: number; s?: number; on?: boolean; color?: string }) {
  const p = s / 4;
  const pips: Record<number, [number, number][]> = {
    1: [[2, 2]],
    2: [[1, 1], [3, 3]],
    3: [[1, 1], [2, 2], [3, 3]],
    4: [[1, 1], [3, 1], [1, 3], [3, 3]],
    5: [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3]],
    6: [[1, 1], [3, 1], [1, 2], [3, 2], [1, 3], [3, 3]],
  };
  return (
    <g>
      <rect x={x} y={y} width={s} height={s} rx={s / 6} fill={on ? `${color}44` : "#fffef7"} stroke={on ? color : C.ink} strokeWidth={on ? 2.6 : 1.6} style={{ transition: "fill 0.5s" }} />
      {pips[n]!.map(([a, b], i) => (
        <circle key={i} cx={x + a * p} cy={y + b * p} r={s / 14} fill={C.ink} />
      ))}
    </g>
  );
}

function Caras({ beat, pick }: { beat: number; pick: (n: number) => boolean }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 200" role="img" aria-label="Las seis caras del dado">
      {[1, 2, 3, 4, 5, 6].map((n, i) => (
        <Die key={n} x={22 + i * 76} y={60} n={n} on={beat >= 2 && pick(n)} color={C.derivative} />
      ))}
      <Show at={1} beat={beat}>
        <path d="M14,46 q-10,46 0,92 M466,46 q10,46 0,92" fill="none" stroke={C.curve} strokeWidth={2.2} />
      </Show>
    </svg>
  );
}

const Muestral = ({ beat }: { beat: number }) => <Caras beat={beat} pick={(n) => n % 2 === 0} />;
const MasDe4 = ({ beat }: { beat: number }) => <Caras beat={beat + 1} pick={(n) => n > 4} />;

/** Urna con diez bolas: se marcan las azules y después las que no son rojas. */
function Urna({ beat }: { beat: number }) {
  const balls = ["r", "a", "v", "a", "r", "a", "a", "v", "r", "a"];
  const color = { r: "#c0392b", a: C.curve, v: C.tangent } as const;
  const lit = (b: string) => (beat === 2 ? b === "a" : beat >= 3 ? b !== "r" : false);
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Urna con 3 rojas, 5 azules y 2 verdes">
      <path d="M120,60 q0,190 60,200 h120 q60,-10 60,-200" fill="#fffef7" stroke={C.ink} strokeWidth={2.2} />
      {balls.map((b, i) => {
        const cx = 175 + (i % 4) * 44 - (Math.floor(i / 4) === 2 ? -22 : 0),
          cy = 230 - Math.floor(i / 4) * 44;
        return (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={18}
            fill={`${color[b as "r" | "a" | "v"]}${lit(b) ? "ee" : "66"}`}
            stroke={lit(b) ? C.ink : color[b as "r" | "a" | "v"]}
            strokeWidth={lit(b) ? 3 : 1.4}
            style={{ transition: "all 0.5s" }}
          />
        );
      })}
    </svg>
  );
}

/** Árbol de dos monedas. */
function Arbol({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 1 : 0, beat, 1200);
  const leaves: [string, number, boolean][] = [
    ["CC", 40, false],
    ["CX", 100, true],
    ["XC", 180, true],
    ["XX", 240, false],
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Diagrama de árbol de dos monedas">
      <circle cx={50} cy={140} r={5} fill={C.ink} />
      {[
        ["C", 70],
        ["X", 210],
      ].map(([l, y]) => (
        <g key={l as string} opacity={t}>
          <line x1={50} y1={140} x2={190} y2={y as number} stroke={C.ink} strokeWidth={1.8} />
          <text x={206} y={(y as number) + 6} fontSize={20} fill={C.curve}>
            {l}
          </text>
        </g>
      ))}
      {leaves.map(([l, y, good], i) => (
        <g key={l} opacity={Math.max(0, t * 2 - 1)}>
          <line x1={226} y1={i < 2 ? 70 : 210} x2={350} y2={y} stroke={C.ink} strokeWidth={1.6} />
          <text x={362} y={y + 6} fontSize={20} fill={beat >= 2 && good ? C.derivative : C.ink}>
            {l}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Tabla de 6 × 6 sumas; se iluminan las que dan 7. */
function Tabla36({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 2 ? 6 : 0, beat, 1500));
  const u = 34,
    x0 = 150,
    y0 = 40;
  return (
    <svg className="nb-graph" viewBox="0 0 480 290" role="img" aria-label="Tabla de sumas de dos dados">
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i}>
          <text x={x0 + i * u + u / 2} y={y0 - 8} textAnchor="middle" fontSize={15} fill={C.curve}>
            {i + 1}
          </text>
          <text x={x0 - 10} y={y0 + i * u + u / 2 + 5} textAnchor="end" fontSize={15} fill={C.secant}>
            {i + 1}
          </text>
        </g>
      ))}
      {Array.from({ length: 36 }, (_, k) => {
        const a = (k % 6) + 1,
          b = Math.floor(k / 6) + 1;
        const seven = a + b === 7 && b <= n;
        return (
          <g key={k}>
            <rect x={x0 + (a - 1) * u} y={y0 + (b - 1) * u} width={u} height={u} fill={seven ? `${C.derivative}55` : "#fffef7"} stroke="#c9cde2" />
            <text x={x0 + (a - 1) * u + u / 2} y={y0 + (b - 1) * u + u / 2 + 5} textAnchor="middle" fontSize={14} fill={seven ? C.derivative : C.muted}>
              {a + b}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Barra de 50 lanzamientos: 30 de punta. */
function Chincheta({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 2 ? 30 : 0, beat, 1500));
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="30 de 50 lanzamientos">
      {Array.from({ length: 50 }, (_, i) => (
        <rect key={i} x={40 + (i % 10) * 40} y={30 + Math.floor(i / 10) * 34} width={34} height={28} rx={5} fill={i < n ? `${C.curve}66` : "#fffef7"} stroke={i < n ? C.curve : "#c9cde2"} />
      ))}
      <text x={240} y={224} textAnchor="middle" fontSize={18} fill={C.curve}>
        {n} de 50
      </text>
    </svg>
  );
}

const ROJO = "#c0392b";
const FONDO = "#fffef7";

/** Cuatro fichas: seguro (todas), imposible (ninguna) y pares. */
function Fichas({ beat }: { beat: number }) {
  const lit = (n: number) => (beat === 1 ? true : beat >= 3 ? n % 2 === 0 : false);
  return (
    <svg className="nb-graph" viewBox="0 0 480 200" role="img" aria-label="Cuatro fichas numeradas">
      {[1, 2, 3, 4].map((n, i) => (
        <g key={n}>
          <circle cx={90 + i * 100} cy={100} r={36} fill={lit(n) ? `${C.derivative}77` : FONDO} stroke={lit(n) ? C.ink : C.curve} strokeWidth={lit(n) ? 3 : 1.6} style={{ transition: "all 0.5s" }} />
          <text x={90 + i * 100} y={110} textAnchor="middle" fontSize={28} fill={C.ink}>
            {n}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Ocho fichas: múltiplos de 3, mayores que 5 y su unión. */
function OchoFichas({ beat }: { beat: number }) {
  const fill = (n: number) => {
    const m3 = n % 3 === 0,
      g5 = n > 5;
    if (beat >= 4) return m3 || g5 ? `${C.derivative}77` : FONDO;
    if (beat >= 3) return g5 ? `${C.derivative}55` : m3 ? `${C.curve}55` : FONDO;
    if (beat >= 2) return m3 ? `${C.curve}55` : FONDO;
    return FONDO;
  };
  return (
    <svg className="nb-graph" viewBox="0 0 480 140" role="img" aria-label="Ocho fichas numeradas">
      {Array.from({ length: 8 }, (_, i) => {
        const n = i + 1;
        const fav = beat >= 4 && (n % 3 === 0 || n > 5);
        return (
          <g key={n}>
            <circle cx={36 + i * 58} cy={70} r={24} fill={fill(n)} stroke={C.ink} strokeWidth={fav ? 3 : 1.4} style={{ transition: "all 0.5s" }} />
            <text x={36 + i * 58} y={79} textAnchor="middle" fontSize={22} fill={C.ink}>
              {n}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Dado con 3 caras rojas, 2 verdes y 1 azul. */
function DadoColores({ beat }: { beat: number }) {
  const faces = [ROJO, ROJO, ROJO, C.tangent, C.tangent, C.curve];
  const lit = (i: number) => (beat >= 5 ? true : beat === 2 ? i < 3 : beat === 3 ? i >= 3 && i < 5 : beat === 4 ? i === 5 : false);
  return (
    <svg className="nb-graph" viewBox="0 0 480 190" role="img" aria-label="Dado con 3 caras rojas, 2 verdes y 1 azul">
      {faces.map((c, i) => (
        <rect key={i} x={22 + i * 76} y={64} width={56} height={56} rx={9} fill={`${c}${lit(i) ? "dd" : "44"}`} stroke={lit(i) ? C.ink : c} strokeWidth={lit(i) ? 3 : 1.6} style={{ transition: "all 0.5s" }} />
      ))}
    </svg>
  );
}

/** Baraja española: 4 palos × 10 cartas. */
function Baraja({ beat }: { beat: number }) {
  const palos = ["oros", "copas", "espadas", "bastos"];
  const cols = ["1", "2", "3", "4", "5", "6", "7", "S", "C", "R"];
  const lit = (r: number, c: number) => (beat === 2 ? c === 9 : beat === 3 ? r !== 1 : beat === 4 ? c === 3 || c === 5 : beat >= 5 ? c >= 7 : false);
  const u = 36,
    x0 = 100,
    y0 = 40,
    h = 46;
  return (
    <svg className="nb-graph" viewBox="0 0 480 250" role="img" aria-label="Baraja española de 40 cartas">
      {cols.map((l, c) => (
        <text key={l + c} x={x0 + c * u + u / 2} y={y0 - 10} textAnchor="middle" fontSize={14} fill={C.muted}>
          {l}
        </text>
      ))}
      {palos.map((p, r) => (
        <g key={p}>
          <text x={x0 - 8} y={y0 + r * h + h / 2 + 5} textAnchor="end" fontSize={16} fill={C.curve}>
            {p}
          </text>
          {cols.map((l, c) => (
            <rect key={c} x={x0 + c * u + 2} y={y0 + r * h + 2} width={u - 4} height={h - 4} rx={4} fill={lit(r, c) ? `${C.derivative}77` : FONDO} stroke={lit(r, c) ? C.ink : "#c9cde2"} strokeWidth={lit(r, c) ? 2.4 : 1} style={{ transition: "all 0.5s" }} />
          ))}
        </g>
      ))}
    </svg>
  );
}

/** Tabla de doble entrada del campamento; se completa y se resaltan casos. */
function Campamento({ beat }: { beat: number }) {
  const rows = ["Chicos", "Chicas", "Total"];
  const heads = ["Piscina", "Senderismo", "Total"];
  const cells: [number, number][][] = [
    [[12, 0], [18, 1], [30, 0]],
    [[15, 0], [5, 1], [20, 0]],
    [[27, 2], [23, 2], [50, 2]],
  ];
  const lit = (r: number, c: number) =>
    beat === 3 ? r >= 1 && c === 2 && r !== 0 : beat === 4 ? r === 2 && c >= 1 : beat >= 5 ? (r === 0 && c === 1) || (r === 2 && c === 2) : false;
  const x0 = 130,
    w = 110,
    y0 = 50,
    h = 46;
  return (
    <svg className="nb-graph" viewBox="0 0 480 230" role="img" aria-label="Tabla de chicos y chicas por actividad">
      {heads.map((t, c) => (
        <text key={t} x={x0 + c * w + w / 2} y={y0 - 12} textAnchor="middle" fontSize={17} fill={C.curve}>
          {t}
        </text>
      ))}
      {rows.map((t, r) => (
        <g key={t}>
          <text x={x0 - 10} y={y0 + r * h + h / 2 + 6} textAnchor="end" fontSize={17} fill={C.secant}>
            {t}
          </text>
          {cells[r]!.map(([v, at], c) => (
            <g key={c}>
              <rect x={x0 + c * w} y={y0 + r * h} width={w} height={h} fill={lit(r, c) ? `${C.derivative}55` : FONDO} stroke="#c9cde2" style={{ transition: "all 0.5s" }} />
              {beat >= at && (
                <text x={x0 + c * w + w / 2} y={y0 + r * h + h / 2 + 7} textAnchor="middle" fontSize={22} fill={lit(r, c) ? C.derivative : C.ink}>
                  {v}
                </text>
              )}
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

/** Las 6 parejas posibles de 4 bolas. */
function Parejas({ beat }: { beat: number }) {
  const col = [ROJO, C.curve, C.tangent, FONDO];
  const pairs: [number, number][] = [
    [0, 1],
    [0, 2],
    [0, 3],
    [1, 2],
    [1, 3],
    [2, 3],
  ];
  const lit = (a: number, b: number) => (beat === 2 ? a === 1 && b === 2 : beat >= 3 ? a !== 3 && b !== 3 : false);
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="Las seis parejas posibles de bolas">
      {pairs.map(([a, b], i) => {
        const x = 20 + (i % 3) * 150,
          y = 24 + Math.floor(i / 3) * 104;
        const on = lit(a, b);
        return (
          <g key={i}>
            <rect x={x} y={y} width={130} height={86} rx={10} fill={on ? `${C.derivative}44` : FONDO} stroke={on ? C.ink : "#c9cde2"} strokeWidth={on ? 3 : 1.2} style={{ transition: "all 0.5s" }} />
            <circle cx={x + 40} cy={y + 43} r={22} fill={col[a]} stroke={C.ink} strokeWidth={1.6} />
            <circle cx={x + 90} cy={y + 43} r={22} fill={col[b]} stroke={C.ink} strokeWidth={1.6} />
          </g>
        );
      })}
    </svg>
  );
}

/** Diagrama de barras de las frecuencias del bombo. */
function Bombo({ beat }: { beat: number }) {
  const f = [6, 12, 9, 13, 10, 8, 11, 14, 9, 8];
  const lit = (n: number) => {
    const a = n === 3 || n === 6 || n === 9,
      b = n % 2 === 1;
    return beat === 1 ? a : beat === 2 ? b : beat === 3 ? a && b : beat >= 4 ? a || b : false;
  };
  return (
    <svg className="nb-graph" viewBox="0 0 480 250" role="img" aria-label="Veces que ha salido cada bola">
      <line x1={30} y1={210} x2={460} y2={210} stroke={C.ink} strokeWidth={1.6} />
      {f.map((v, n) => (
        <g key={n}>
          <rect x={40 + n * 42} y={210 - v * 11} width={34} height={v * 11} fill={lit(n) ? `${C.derivative}99` : `${C.curve}33`} stroke={lit(n) ? C.ink : C.curve} strokeWidth={lit(n) ? 2.4 : 1.2} style={{ transition: "all 0.5s" }} />
          <text x={57 + n * 42} y={204 - v * 11} textAnchor="middle" fontSize={15} fill={C.ink}>
            {v}
          </text>
          <text x={57 + n * 42} y={232} textAnchor="middle" fontSize={17} fill={C.curve}>
            {n}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Tabla de sumas de dos dados: se iluminan las sumas 9 y 10, y después las menores que 4. */
function TablaSumas({ beat }: { beat: number }) {
  const u = 34,
    x0 = 150,
    y0 = 40;
  const lit = (s: number) => (beat === 2 || beat === 3 ? s >= 9 : beat >= 4 ? s < 4 : false);
  return (
    <svg className="nb-graph" viewBox="0 0 480 290" role="img" aria-label="Tabla de sumas de dos dados">
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i}>
          <text x={x0 + i * u + u / 2} y={y0 - 8} textAnchor="middle" fontSize={15} fill={C.curve}>
            {i + 1}
          </text>
          <text x={x0 - 10} y={y0 + i * u + u / 2 + 5} textAnchor="end" fontSize={15} fill={C.secant}>
            {i + 1}
          </text>
        </g>
      ))}
      {Array.from({ length: 36 }, (_, k) => {
        const a = (k % 6) + 1,
          b = Math.floor(k / 6) + 1;
        const on = lit(a + b);
        return (
          <g key={k}>
            <rect x={x0 + (a - 1) * u} y={y0 + (b - 1) * u} width={u} height={u} fill={on ? `${C.derivative}55` : FONDO} stroke="#c9cde2" style={{ transition: "fill 0.5s" }} />
            <text x={x0 + (a - 1) * u + u / 2} y={y0 + (b - 1) * u + u / 2 + 5} textAnchor="middle" fontSize={14} fill={on ? C.derivative : C.muted}>
              {a + b}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [Muestral, MasDe4, Fichas, OchoFichas, Urna, Arbol, DadoColores, Baraja, Campamento, Parejas, Tabla36, Chincheta, Bombo, TablaSumas];

export default function ProbabilidadEjercicios() {
  return <ExerciseNotebook id="e1e-probabilidad" title="Probabilidad" level="1.º de ESO" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as PROBABILIDAD_EJERCICIOS };

"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 4.º ESO B · 11 Combinatoria: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "El menú del día",
    level: "basico",
    lesson: 2,
    statement: <p>Un menú ofrece 3 primeros, 2 segundos y 2 postres. ¿Cuántos menús distintos se pueden elegir?</p>,
    steps: [
      { say: "Dibujamos un árbol: para cada primero hay 2 segundos y, para cada pareja, 2 postres." },
      { tex: String.raw`3 \cdot 2 \cdot 2 = 12`, say: "Multiplicamos las opciones de cada elección.", fig: { from: 0 } },
    ],
    answer: "12 menús distintos",
  },
  {
    title: "Códigos de cuatro cifras",
    level: "basico",
    lesson: 3,
    statement: <p>¿Cuántos códigos de 4 cifras se pueden formar con los dígitos del 0 al 9?</p>,
    steps: [
      { say: "Identificamos el tipo: importa el orden y las cifras se repiten, así que son variaciones con repetición." },
      { tex: String.raw`10 \cdot 10 \cdot 10 \cdot 10 = 10^4 = 10\,000`, say: "Multiplicamos las 10 opciones de cada una de las 4 posiciones." },
    ],
    answer: "10 000 códigos",
  },
  {
    title: "Números con cifras impares",
    level: "basico",
    lesson: 3,
    statement: "¿Cuántos números de 4 cifras podemos formar usando solo cifras impares?",
    steps: [
      { tex: String.raw`1,\ 3,\ 5,\ 7,\ 9`, say: "Hay 5 cifras impares y se pueden repetir." },
      { tex: String.raw`5 \cdot 5 \cdot 5 \cdot 5 = 5^4 = 625`, say: "Cada una de las 4 posiciones tiene 5 opciones: variaciones con repetición." },
    ],
    answer: "625 números",
  },
  {
    title: "Acertar la quiniela seguro",
    level: "basico",
    lesson: 3,
    statement: "Una quiniela tiene 15 partidos y en cada uno se marca 1, X o 2. ¿Cuántas quinielas hay que rellenar para acertar seguro?",
    steps: [
      { tex: String.raw`3 \text{ opciones por partido}`, say: "Cada partido tiene tres resultados posibles." },
      { tex: String.raw`3^{15} = 14\,348\,907`, say: "Hay que cubrir todas las combinaciones de los 15: variaciones con repetición." },
    ],
    answer: "14 348 907 quinielas",
  },
  {
    title: "El podio",
    level: "medio",
    lesson: 4,
    statement: <p>En una carrera de 8 corredores, ¿de cuántas formas puede quedar el podio (oro, plata y bronce)?</p>,
    steps: [
      { say: "Identificamos el tipo: importa el orden y nadie repite, así que son variaciones ordinarias." },
      { tex: String.raw`V_{8,3} = 8 \cdot 7 \cdot 6`, say: "Contamos las opciones: 8 para el oro, quedan 7 para la plata y 6 para el bronce.", fig: { from: 0 } },
      { tex: String.raw`8 \cdot 7 \cdot 6 = 336`, say: "Multiplicamos." },
    ],
    answer: "336 podios distintos",
  },
  {
    title: "Ordenar la estantería",
    level: "medio",
    lesson: 5,
    statement: <p>¿De cuántas formas se pueden colocar 5 libros distintos en una estantería?</p>,
    steps: [
      { say: "Identificamos el tipo: entran todos y solo cambia el orden, así que son permutaciones." },
      { tex: String.raw`P_5 = 5! = 5 \cdot 4 \cdot 3 \cdot 2 \cdot 1`, say: "Escribimos el factorial de 5.", fig: { from: 0 } },
      { tex: String.raw`5! = 120`, say: "Operamos." },
    ],
    answer: "120 formas",
  },
  {
    title: "Banderas de tres franjas",
    level: "medio",
    lesson: 4,
    statement: "Tenemos 5 colores para pintar una bandera de tres franjas horizontales sin repetir color. ¿Cuántas banderas distintas salen? ¿Y si se puede repetir?",
    steps: [
      { tex: String.raw`V_{5,3} = 5 \cdot 4 \cdot 3 = 60`, say: "Sin repetir: la primera franja tiene 5 opciones, la segunda 4 y la tercera 3." },
      { tex: String.raw`VR_{5,3} = 5^3 = 125`, say: "Con repetición, cada franja tiene siempre 5 opciones." },
    ],
    answer: "60 sin repetir y 125 repitiendo",
  },
  {
    title: "Las letras de LIBRO",
    level: "medio",
    lesson: 5,
    statement: "¿De cuántas formas se pueden ordenar las letras de la palabra LIBRO? ¿Cuántas empiezan por vocal?",
    steps: [
      { tex: String.raw`P_5 = 5! = 120`, say: "Ordenamos 5 letras distintas: permutaciones." },
      { tex: String.raw`2 \cdot 4! = 2 \cdot 24 = 48`, say: "La primera tiene que ser I u O; las otras 4 letras se ordenan como quieran." },
    ],
    answer: "120 ordenaciones; 48 empiezan por vocal",
  },
  {
    title: "Una liga de seis equipos",
    level: "medio",
    lesson: 7,
    statement: "Seis equipos juegan una liga todos contra todos. ¿Cuántos partidos hay a una vuelta? ¿Y a ida y vuelta?",
    steps: [
      { tex: String.raw`C_{6,2} = \frac{6 \cdot 5}{2} = 15`, say: "Un partido es una pareja de equipos y no importa el orden: combinaciones." },
      { tex: String.raw`2 \cdot 15 = 30`, say: "A ida y vuelta cada pareja juega dos veces: ahora sí importa quién es local." },
    ],
    answer: "15 partidos a una vuelta y 30 a ida y vuelta",
  },
  {
    title: "Elegir sin orden",
    level: "reto",
    lesson: 6,
    statement: <p>¿Cuántos grupos de 3 alumnos se pueden formar con 7 alumnos?</p>,
    steps: [
      { tex: String.raw`V_{7,3} = 7 \cdot 6 \cdot 5 = 210`, say: "Contamos como si importara el orden: variaciones." },
      { tex: String.raw`3! = 6`, say: "Contamos en cuántos órdenes aparece cada grupo de 3: 6." },
      { tex: String.raw`C_{7,3} = \frac{210}{6} = 35`, say: "Dividimos: son combinaciones.", fig: { from: 0 } },
    ],
    answer: "35 grupos",
  },
  {
    title: "¿Importa el orden?",
    level: "reto",
    lesson: 8,
    statement: (
      <p>De 5 candidatos se eligen 2. ¿Cuántas formas hay si son dos representantes iguales? ¿Y si son presidente y secretario?</p>
    ),
    steps: [
      { tex: String.raw`C_{5,2} = \frac{5 \cdot 4}{2} = 10`, say: "Contamos los dos representantes con combinaciones: Ana y Luis es lo mismo que Luis y Ana." },
      { tex: String.raw`V_{5,2} = 5 \cdot 4 = 20`, say: "Contamos presidente y secretario con variaciones: ahora el orden importa." },
    ],
    answer: "10 formas sin cargos y 20 con cargos",
  },
  {
    title: "Una comisión con al menos una chica",
    level: "reto",
    lesson: 7,
    statement: "En un grupo hay 5 chicos y 4 chicas. ¿Cuántas comisiones de 3 personas se pueden formar? ¿En cuántas hay al menos una chica?",
    steps: [
      { tex: String.raw`C_{9,3} = \frac{9 \cdot 8 \cdot 7}{3 \cdot 2 \cdot 1} = 84`, say: "Una comisión no tiene orden: combinaciones de 9 tomadas de 3 en 3." },
      { tex: String.raw`C_{5,3} = \frac{5 \cdot 4 \cdot 3}{3 \cdot 2 \cdot 1} = 10`, say: "Contamos las que no tienen ninguna chica: solo chicos." },
      { tex: String.raw`84 - 10 = 74`, say: "Restamos: todas menos las que no tienen chicas." },
    ],
    answer: "84 comisiones; 74 con al menos una chica",
  },
];

/** Árbol del menú: 3 ramas, luego 2 y luego 2. */
function Menu({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1800);
  const leaves = Math.round(k * 12);
  const y1 = (i: number) => 50 + i * 90;
  return (
    <svg className="nb-graph" viewBox="0 0 480 290" role="img" aria-label="Árbol del menú">
      <circle cx={30} cy={140} r={5} fill={C.ink} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <line x1={30} y1={140} x2={150} y2={y1(i)} stroke={C.curve} strokeWidth={2} />
          {[0, 1].map((j) => {
            const y2 = y1(i) - 22 + j * 44;
            return (
              <g key={j}>
                <line x1={150} y1={y1(i)} x2={280} y2={y2} stroke={C.secant} strokeWidth={1.8} />
                {[0, 1].map((m) => {
                  const y3 = y2 - 10 + m * 20;
                  const on = i * 4 + j * 2 + m < leaves;
                  return (
                    <g key={m} opacity={on ? 1 : 0.15}>
                      <line x1={280} y1={y2} x2={400} y2={y3} stroke={C.tangent} strokeWidth={1.4} />
                      <circle cx={404} cy={y3} r={4} fill={C.tangent} />
                    </g>
                  );
                })}
              </g>
            );
          })}
        </g>
      ))}
      <Show at={2} beat={beat}>
        <text x={420} y={146} fontSize={18} fill={C.derivative}>
          12
        </text>
      </Show>
    </svg>
  );
}

/** Podio que se llena: 8, 7 y 6 opciones. */
function Podio({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 2 ? 3 : 0, beat, 1800));
  const steps: [number, number, string, string][] = [
    [190, 110, "oro", "8"],
    [90, 150, "plata", "7"],
    [290, 180, "bronce", "6"],
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Podio de tres puestos">
      {steps.map(([x, y, t, v], i) => (
        <g key={t}>
          <rect x={x} y={y} width={100} height={240 - y} fill={`${[C.secant, C.muted, C.derivative][i]}33`} stroke={C.ink} strokeWidth={1.6} />
          <text x={x + 50} y={y + 30} textAnchor="middle" fontSize={15} fill={C.ink}>
            {t}
          </text>
          <text x={x + 50} y={y - 12} textAnchor="middle" fontSize={24} fill={C.curve} opacity={i < n ? 1 : 0}>
            {v}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Cinco huecos de la estantería con sus opciones: 5, 4, 3, 2, 1. */
function Estanteria({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 2 ? 5 : 0, beat, 2000));
  const colors = [C.curve, C.secant, C.tangent, C.point, C.derivative];
  return (
    <svg className="nb-graph" viewBox="0 0 480 230" role="img" aria-label="Cinco libros en una estantería">
      <line x1={50} x2={430} y1={170} y2={170} stroke={C.ink} strokeWidth={4} />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x={70 + i * 72} y={70} width={50} height={100} rx={4} fill={i < n ? `${colors[i]}55` : "#fffef7"} stroke={i < n ? colors[i] : C.muted} strokeWidth={1.8} strokeDasharray={i < n ? undefined : "5 4"} />
          <text x={95 + i * 72} y={200} textAnchor="middle" fontSize={18} fill={C.curve} opacity={i < n ? 1 : 0}>
            {5 - i}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** 210 órdenes agrupados de 6 en 6: 35 grupos. */
function Grupos({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  const s = 12;
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="210 ordenaciones en 35 grupos de 6">
      {Array.from({ length: 210 }, (_, i) => {
        const g = Math.floor(i / 6);
        const gx = g % 7,
          gy = Math.floor(g / 7);
        const sx = (i % 6) % 3,
          sy = Math.floor((i % 6) / 3);
        const x = 40 + gx * 58 + sx * s,
          y = 30 + gy * 44 + sy * s;
        return <circle key={i} cx={x} cy={y} r={4} fill={k > 0.5 ? [C.curve, C.secant, C.tangent, C.point, C.derivative][g % 5] : C.muted} />;
      })}
      <g opacity={k}>
        <text x={240} y={250} textAnchor="middle" fontSize={16} fill={C.derivative}>
          {`210 órdenes = 35 grupos de 6`}
        </text>
      </g>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Menu,
  null,
  null,
  null,
  Podio,
  Estanteria,
  null,
  null,
  null,
  Grupos,
  null,
  null,
];

export default function CombinatoriaEjercicios() {
  return <ExerciseNotebook id="e4b-combinatoria" title="Combinatoria" level="4.º de ESO" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as COMBINATORIA4B_EJERCICIOS };

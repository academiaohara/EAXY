"use client";

import type { ReactNode } from "react";
import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 1.º ESO · 14 Tablas y gráficas: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Leer coordenadas",
    level: "basico",
    lesson: 1,
    statement: <p>Escribe las coordenadas de los puntos A, B y C del dibujo.</p>,
    datos: true,
    steps: [
      { tex: String.raw`A(3,\ 2)`, say: "Contamos primero en horizontal y después en vertical: 3 a la derecha y 2 arriba.", fig: { from: 0 } },
      { tex: String.raw`B(-2,\ 4)`, say: "Contamos 2 a la izquierda, que es negativo, y 4 arriba.", fig: { from: 1 } },
      { tex: String.raw`C(-3,\ -1)`, say: "Contamos a la izquierda y abajo: las dos coordenadas son negativas.", fig: { from: 2 } },
    ],
    answer: "A(3, 2), B(−2, 4) y C(−3, −1)",
  },
  {
    title: "Dibujar un punto",
    level: "basico",
    lesson: 1,
    statement: "Representa el punto $P(4, -2)$.",
    steps: [
      { say: "Salimos del origen y nos movemos 4 a la derecha.", fig: { from: 0 } },
      { say: "Bajamos 2, porque la segunda coordenada es −2.", fig: { from: 1 } },
    ],
    answer: "P está a la derecha y abajo: en el cuarto cuadrante",
  },
  {
    title: "Los cuadrantes",
    level: "basico",
    lesson: 1,
    statement: "Representa $P(2, 3)$, $Q(-4, 1)$, $R(-1, -3)$ y $S(5, -2)$ e indica en qué cuadrante está cada uno.",
    steps: [
      { say: "P: dos a la derecha y tres arriba. Las dos coordenadas son positivas: primer cuadrante.", fig: { from: 0 } },
      { say: "Q: cuatro a la izquierda y uno arriba. Primera negativa y segunda positiva: segundo cuadrante.", fig: { from: 1 } },
      { say: "R: uno a la izquierda y tres abajo. Las dos son negativas: tercer cuadrante.", fig: { from: 2 } },
      { say: "S: cinco a la derecha y dos abajo. Primera positiva y segunda negativa: cuarto cuadrante.", fig: { from: 3 } },
    ],
    answer: "P en el 1.º, Q en el 2.º, R en el 3.º y S en el 4.º cuadrante",
  },
  {
    title: "La vela",
    level: "medio",
    lesson: 2,
    statement: <p>Una vela mide 20 cm y se gasta 2 cm cada hora. Haz una tabla, dibuja la gráfica y di cuándo se apaga.</p>,
    steps: [
      { say: "Hacemos la tabla: cada hora, 2 cm menos.", fig: { from: 0 } },
      { say: "Dibujamos cada pareja de la tabla como un punto: tiempo en horizontal y altura en vertical.", fig: { from: 1 } },
      { tex: String.raw`20 : 2 = 10`, say: "Buscamos cuándo llega a 0 cm: a las 10 h." },
    ],
    answer: "Se apaga a las 10 horas",
  },
  {
    title: "La temperatura del día",
    level: "medio",
    lesson: 3,
    statement: <p>La gráfica muestra la temperatura de un día. ¿Cuándo hace más calor? ¿Y más frío? ¿Cuándo sube la temperatura?</p>,
    datos: true,
    steps: [
      { say: "Buscamos el punto más alto: a las 12 h, 18 °C.", fig: { from: 0 } },
      { say: "Buscamos el más bajo: a las 6 h, 6 °C.", fig: { from: 1 } },
      { say: "Miramos dónde la línea va hacia arriba: de las 6 h a las 12 h.", fig: { from: 2 } },
    ],
    answer: "Máximo 18 °C a las 12 h; mínimo 6 °C a las 6 h; sube de 6 h a 12 h",
  },
  {
    title: "El taxi",
    level: "medio",
    lesson: 2,
    statement: <p>Un taxi cobra 3 € por la bajada de bandera y 2 € por cada kilómetro. Haz la tabla hasta 5 km y dibuja la gráfica. ¿Cuánto cuesta un viaje de 4 km? Con 9 €, ¿cuántos kilómetros se pueden recorrer?</p>,
    steps: [
      { say: "Tabla: con 0 km se paga 3 €; con 1 km, 5 €; con 2 km, 7 €; con 3 km, 9 €; con 4 km, 11 €, y con 5 km, 13 €. Cada pareja es un punto.", fig: { from: 0 } },
      { say: "Los puntos quedan alineados: cada kilómetro más, el precio sube 2 €.", fig: { from: 1 } },
      { tex: String.raw`3 + 2 \cdot 4 = 11`, say: "Para 4 km: bajada más cuatro veces 2 €.", fig: { from: 2 } },
      { tex: String.raw`(9 - 3) : 2 = 3`, say: "Con 9 € quitamos la bajada y repartimos lo que queda a 2 € el kilómetro.", fig: { from: 3 } },
    ],
    answer: "4 km cuestan 11 € y con 9 € se recorren 3 km",
  },
  {
    title: "Paseo en bici",
    level: "medio",
    lesson: 3,
    statement: <p>La gráfica muestra el paseo en bici de Lucía: la distancia a su casa según pasan las horas. ¿A qué distancia llega como máximo? ¿Cuánto tiempo está parada? ¿Cuánto tarda en volver?</p>,
    datos: true,
    steps: [
      { say: "Buscamos el punto más alto: llega a 20 km de casa, a las 2 h.", fig: { from: 0 } },
      { tex: String.raw`3 - 2 = 1`, say: "Parada es el tramo horizontal: la distancia no cambia, de las 2 h a las 3 h.", fig: { from: 1 } },
      { tex: String.raw`5 - 3 = 2`, say: "La vuelta es el tramo que baja hasta 0 km: de las 3 h a las 5 h.", fig: { from: 2 } },
    ],
    answer: "Llega a 20 km, está parada 1 hora y tarda 2 horas en volver",
  },
  {
    title: "Tabla de frecuencias",
    level: "reto",
    lesson: 4,
    statement: (
      <p>Preguntamos a 15 alumnos cuántos hermanos tienen: 0, 1, 1, 2, 1, 0, 3, 1, 2, 1, 0, 1, 2, 1, 1. Haz la tabla de frecuencias y el diagrama de barras.</p>
    ),
    steps: [
      { say: "Contamos cuántas veces sale cada valor: el 0, 3 veces; el 1, 8; el 2, 3, y el 3, 1." },
      { tex: String.raw`3 + 8 + 3 + 1 = 15`, say: "Comprobamos que suman los 15 alumnos." },
      { say: "Dibujamos una barra por valor, tan alta como su frecuencia.", fig: { from: 0 } },
    ],
    answer: "0: 3, 1: 8, 2: 3 y 3: 1",
  },
  {
    title: "Media y moda",
    level: "reto",
    lesson: 5,
    statement: <p>Con los mismos datos de los hermanos, calcula la media y la moda.</p>,
    steps: [
      { tex: String.raw`0 \cdot 3 + 1 \cdot 8 + 2 \cdot 3 + 3 \cdot 1 = 17`, say: "Sumamos todos los datos usando la tabla." },
      { tex: String.raw`\bar{x} = \frac{17}{15} \approx 1{,}13`, say: "Dividimos la suma entre el número de datos para obtener la media." },
      { say: "Buscamos la moda: el valor que más se repite, la barra más alta.", fig: { from: 0 } },
    ],
    answer: "Media 1,13 hermanos (redondeada) y moda 1",
  },
  {
    title: "Notas del examen",
    level: "reto",
    lesson: 5,
    statement: <p>Las notas de 10 alumnos en un examen son: 7, 5, 6, 9, 6, 4, 8, 6, 5, 7. Calcula la media, la moda y la mediana.</p>,
    steps: [
      { tex: String.raw`4,\ 5,\ 5,\ 6,\ 6,\ 6,\ 7,\ 7,\ 8,\ 9`, say: "Primero ordenamos los datos de menor a mayor." },
      { tex: String.raw`\bar{x} = \frac{4+5+5+6+6+6+7+7+8+9}{10} = \frac{63}{10} = 6{,}3`, say: "Sumamos todas las notas y dividimos entre 10. La división es exacta." },
      { say: "La moda es el valor con la barra más alta: el 6, que sale tres veces.", fig: { from: 0 } },
      { tex: String.raw`\frac{6 + 6}{2} = 6`, say: "Con 10 datos, la mediana es la media de los dos centrales (el 5.º y el 6.º): los dos son 6." },
    ],
    answer: "Media 6,3; moda 6 y mediana 6",
  },
  {
    title: "El cuarto vértice",
    level: "reto",
    lesson: 1,
    statement: "Tres vértices de un rectángulo son $A(-3, 2)$, $B(3, 2)$ y $C(3, -1)$. Halla el cuarto vértice $D$ y el área del rectángulo (la unidad es un cuadradito).",
    steps: [
      { say: "Marcamos los tres vértices conocidos en el plano.", fig: { from: 0 } },
      { tex: String.raw`D(-3,\ -1)`, say: "D está en la vertical de A (misma primera coordenada) y en la horizontal de C (misma segunda coordenada).", fig: { from: 1 } },
      { tex: String.raw`b = 3 - (-3) = 6, \quad h = 2 - (-1) = 3`, say: "Medimos la base y la altura contando cuadraditos.", fig: { from: 2 } },
      { tex: String.raw`A = 6 \cdot 3 = 18`, say: "Multiplicamos base por altura." },
    ],
    answer: "D(−3, −1) y área de 18 cuadraditos",
  },
];

/** Plano de −5 a 5 en los dos ejes. */
function Plane({ children, label }: { children: (x: (v: number) => number, y: (v: number) => number) => ReactNode; label: string }) {
  const u = 26,
    ox = 240,
    oy = 150;
  const x = (v: number) => ox + v * u,
    y = (v: number) => oy - v * u;
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label={label}>
      {Array.from({ length: 11 }, (_, i) => i - 5).map((v) => (
        <g key={v} stroke="#d9dcec" strokeWidth={1}>
          <line x1={x(v)} x2={x(v)} y1={y(5)} y2={y(-5)} />
          <line x1={x(-5)} x2={x(5)} y1={y(v)} y2={y(v)} />
        </g>
      ))}
      <line x1={x(-5.4)} x2={x(5.4)} y1={oy} y2={oy} stroke={C.ink} strokeWidth={1.6} />
      <line x1={ox} x2={ox} y1={y(5.4)} y2={y(-5.4)} stroke={C.ink} strokeWidth={1.6} />
      {[-4, -2, 2, 4].map((v) => (
        <g key={v}>
          <text x={x(v)} y={oy + 16} textAnchor="middle" fontSize={12} fill={C.muted}>
            {String(v).replace("-", "−")}
          </text>
          <text x={ox - 8} y={y(v) + 4} textAnchor="end" fontSize={12} fill={C.muted}>
            {String(v).replace("-", "−")}
          </text>
        </g>
      ))}
      {children(x, y)}
    </svg>
  );
}

/** Camino desde el origen hasta un punto: primero en horizontal y luego en vertical. */
function Path({ x, y, px, py, color, t }: { x: (v: number) => number; y: (v: number) => number; px: number; py: number; color: string; t: number }) {
  const h = Math.min(1, t * 2),
    v = Math.max(0, t * 2 - 1);
  return (
    <g>
      <line x1={x(0)} y1={y(0)} x2={x(px * h)} y2={y(0)} stroke={color} strokeWidth={2.4} />
      {v > 0 && <line x1={x(px)} y1={y(0)} x2={x(px)} y2={y(py * v)} stroke={color} strokeWidth={2.4} />}
    </g>
  );
}

function Coordenadas({ beat }: { beat: number }) {
  const t = useTween(beat, beat, 1400);
  const pts: [string, number, number, string][] = [
    ["A", 3, 2, C.curve],
    ["B", -2, 4, C.secant],
    ["C", -3, -1, C.tangent],
  ];
  return (
    <Plane label="Puntos A, B y C en el plano">
      {(x, y) =>
        pts.map(([n, px, py, color], i) => (
          <g key={n}>
            {beat > i && <Path x={x} y={y} px={px} py={py} color={color} t={Math.max(0, Math.min(1, t - i))} />}
            <circle cx={x(px)} cy={y(py)} r={6} fill={color} />
            <text x={x(px) + 10} y={y(py) - 8} fontSize={18} fill={color}>
              {n}
            </text>
          </g>
        ))
      }
    </Plane>
  );
}

function Punto({ beat }: { beat: number }) {
  const t = useTween(beat >= 2 ? 1 : beat >= 1 ? 0.5 : 0, beat, 1200);
  return (
    <Plane label="Punto P(4, −2)">
      {(x, y) => (
        <>
          <Path x={x} y={y} px={4} py={-2} color={C.point} t={t} />
          {beat >= 2 && (
            <>
              <circle cx={x(4)} cy={y(-2)} r={6} fill={C.point} />
              <text x={x(4) + 10} y={y(-2) + 20} fontSize={18} fill={C.point}>
                P(4, −2)
              </text>
            </>
          )}
        </>
      )}
    </Plane>
  );
}

/** Tabla y gráfica de la vela. */
function Vela({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 2 ? 11 : beat >= 1 ? 5 : 0, beat, 1600));
  const gx = (h: number) => 210 + h * 24,
    gy = (cm: number) => 250 - cm * 10;
  return (
    <svg className="nb-graph" viewBox="0 0 480 290" role="img" aria-label="Tabla y gráfica de la vela">
      <text x={50} y={36} fontSize={15} fill={C.muted}>
        h
      </text>
      <text x={110} y={36} fontSize={15} fill={C.muted}>
        cm
      </text>
      {Array.from({ length: Math.min(n, 6) }, (_, h) => (
        <g key={h}>
          <text x={50} y={64 + h * 30} fontSize={18} fill={C.ink}>
            {h}
          </text>
          <text x={110} y={64 + h * 30} fontSize={18} fill={C.curve}>
            {20 - 2 * h}
          </text>
        </g>
      ))}
      {beat >= 2 && (
        <g>
          <line x1={gx(0)} x2={gx(10.6)} y1={gy(0)} y2={gy(0)} stroke={C.ink} strokeWidth={1.4} />
          <line x1={gx(0)} x2={gx(0)} y1={gy(0)} y2={gy(21)} stroke={C.ink} strokeWidth={1.4} />
          {[0, 5, 10].map((h) => (
            <text key={h} x={gx(h)} y={gy(0) + 18} textAnchor="middle" fontSize={13} fill={C.muted}>
              {h} h
            </text>
          ))}
          {[10, 20].map((cm) => (
            <text key={cm} x={gx(0) - 6} y={gy(cm) + 4} textAnchor="end" fontSize={13} fill={C.muted}>
              {cm}
            </text>
          ))}
          {Array.from({ length: n }, (_, h) => (
            <circle key={h} cx={gx(h)} cy={gy(20 - 2 * h)} r={5} fill={h === 10 ? C.derivative : C.curve} />
          ))}
        </g>
      )}
    </svg>
  );
}

/** Gráfica de la temperatura con máximo, mínimo y tramo de subida. */
function Temperatura({ beat }: { beat: number }) {
  const pts: [number, number][] = [
    [0, 8],
    [6, 6],
    [12, 18],
    [18, 14],
    [24, 9],
  ];
  const gx = (h: number) => 60 + h * 16,
    gy = (t: number) => 250 - t * 11;
  return (
    <svg className="nb-graph" viewBox="0 0 480 290" role="img" aria-label="Temperatura a lo largo del día">
      <line x1={gx(0)} x2={gx(24.5)} y1={gy(0)} y2={gy(0)} stroke={C.ink} strokeWidth={1.4} />
      <line x1={gx(0)} x2={gx(0)} y1={gy(0)} y2={gy(20)} stroke={C.ink} strokeWidth={1.4} />
      {[0, 6, 12, 18, 24].map((h) => (
        <text key={h} x={gx(h)} y={gy(0) + 18} textAnchor="middle" fontSize={13} fill={C.muted}>
          {h} h
        </text>
      ))}
      {[5, 10, 15, 20].map((t) => (
        <text key={t} x={gx(0) - 6} y={gy(t) + 4} textAnchor="end" fontSize={13} fill={C.muted}>
          {t} °C
        </text>
      ))}
      <polyline points={pts.map(([h, t]) => `${gx(h)},${gy(t)}`).join(" ")} fill="none" stroke={C.curve} strokeWidth={2.4} />
      <Show at={1} beat={beat}>
        <circle cx={gx(12)} cy={gy(18)} r={8} fill="none" stroke={C.derivative} strokeWidth={2.4} />
        <text x={gx(12)} y={gy(18) - 14} textAnchor="middle" fontSize={16} fill={C.derivative}>
          máx. 18 °C
        </text>
      </Show>
      <Show at={2} beat={beat}>
        <circle cx={gx(6)} cy={gy(6)} r={8} fill="none" stroke={C.curve} strokeWidth={2.4} />
        <text x={gx(6)} y={gy(6) + 26} textAnchor="middle" fontSize={16} fill={C.curve}>
          mín. 6 °C
        </text>
      </Show>
      <Show at={3} beat={beat}>
        <line x1={gx(6)} y1={gy(6)} x2={gx(12)} y2={gy(18)} stroke={C.tangent} strokeWidth={5} strokeLinecap="round" opacity={0.7} />
      </Show>
    </svg>
  );
}

/** Diagrama de barras de los hermanos (la más alta es la moda). */
function Barras({ beat, highlight = false }: { beat: number; highlight?: boolean }) {
  const t = useTween(beat >= 1 ? 1 : 0, beat, 1500);
  const f = [3, 8, 3, 1];
  const gx = (v: number) => 110 + v * 80,
    gy = (n: number) => 250 - n * 26;
  return (
    <svg className="nb-graph" viewBox="0 0 480 290" role="img" aria-label="Diagrama de barras del número de hermanos">
      <line x1={70} x2={430} y1={gy(0)} y2={gy(0)} stroke={C.ink} strokeWidth={1.4} />
      <line x1={70} x2={70} y1={gy(0)} y2={gy(8.6)} stroke={C.ink} strokeWidth={1.4} />
      {[2, 4, 6, 8].map((n) => (
        <text key={n} x={62} y={gy(n) + 4} textAnchor="end" fontSize={13} fill={C.muted}>
          {n}
        </text>
      ))}
      {f.map((n, v) => (
        <g key={v}>
          <rect
            x={gx(v) - 24}
            y={gy(n * t)}
            width={48}
            height={gy(0) - gy(n * t)}
            fill={highlight && v === 1 ? `${C.derivative}88` : `${C.curve}66`}
            stroke={highlight && v === 1 ? C.derivative : C.curve}
            strokeWidth={1.6}
          />
          <text x={gx(v)} y={gy(0) + 20} textAnchor="middle" fontSize={16} fill={C.ink}>
            {v}
          </text>
        </g>
      ))}
      <text x={250} y={286} textAnchor="middle" fontSize={14} fill={C.muted}>
        número de hermanos
      </text>
      {highlight && (
        <text x={gx(1)} y={gy(8) - 10} textAnchor="middle" fontSize={16} fill={C.derivative} opacity={t}>
          moda
        </text>
      )}
    </svg>
  );
}

/** Un punto por cuadrante, con su letra. */
function Cuadrantes({ beat }: { beat: number }) {
  const pts: [string, number, number, string][] = [
    ["P", 2, 3, C.curve],
    ["Q", -4, 1, C.secant],
    ["R", -1, -3, C.tangent],
    ["S", 5, -2, C.point],
  ];
  return (
    <Plane label="Cuatro puntos, uno en cada cuadrante">
      {(x, y) =>
        pts.map(([n, px, py, color], i) => (
          <Show key={n} at={i + 1} beat={beat}>
            <circle cx={x(px)} cy={y(py)} r={6} fill={color} />
            <text x={x(px) + 10} y={y(py) - 8} fontSize={18} fill={color}>
              {n}
            </text>
          </Show>
        ))
      }
    </Plane>
  );
}

/** Rectángulo con tres vértices dados y el cuarto por hallar. */
function Rectangulo({ beat }: { beat: number }) {
  const v: [string, number, number][] = [
    ["A", -3, 2],
    ["B", 3, 2],
    ["C", 3, -1],
    ["D", -3, -1],
  ];
  return (
    <Plane label="Rectángulo ABCD en el plano">
      {(x, y) => (
        <>
          <Show at={2} beat={beat}>
            <rect x={x(-3)} y={y(2)} width={x(3) - x(-3)} height={y(-1) - y(2)} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2.2} />
          </Show>
          {v.map(([n, px, py], i) => (
            <Show key={n} at={i === 3 ? 2 : 1} beat={beat}>
              <circle cx={x(px)} cy={y(py)} r={6} fill={i === 3 ? C.derivative : C.point} />
              <text x={x(px) + (px < 0 ? -22 : 10)} y={y(py) + (py > 0 ? -8 : 20)} fontSize={18} fill={i === 3 ? C.derivative : C.point}>
                {n}
              </text>
            </Show>
          ))}
          <Show at={3} beat={beat}>
            <text x={x(0)} y={y(2) - 8} textAnchor="middle" fontSize={16} fill={C.tangent}>
              6
            </text>
            <text x={x(3) + 10} y={y(0.5) + 5} fontSize={16} fill={C.tangent}>
              3
            </text>
          </Show>
        </>
      )}
    </Plane>
  );
}

/** Tarifa del taxi: 3 € de bajada y 2 € por kilómetro. */
function Taxi({ beat }: { beat: number }) {
  const gx = (k: number) => 80 + k * 66,
    gy = (e: number) => 250 - e * 16;
  return (
    <svg className="nb-graph" viewBox="0 0 480 290" role="img" aria-label="Precio del taxi según los kilómetros">
      <line x1={gx(0)} x2={gx(5.4)} y1={gy(0)} y2={gy(0)} stroke={C.ink} strokeWidth={1.4} />
      <line x1={gx(0)} x2={gx(0)} y1={gy(0)} y2={gy(14)} stroke={C.ink} strokeWidth={1.4} />
      {[1, 2, 3, 4, 5].map((k) => (
        <text key={k} x={gx(k)} y={gy(0) + 18} textAnchor="middle" fontSize={13} fill={C.muted}>
          {k} km
        </text>
      ))}
      {[5, 10].map((e) => (
        <text key={e} x={gx(0) - 6} y={gy(e) + 4} textAnchor="end" fontSize={13} fill={C.muted}>
          {e} €
        </text>
      ))}
      <Show at={2} beat={beat}>
        <line x1={gx(0)} y1={gy(3)} x2={gx(5)} y2={gy(13)} stroke={C.tangent} strokeWidth={2} strokeDasharray="6 5" />
      </Show>
      <Show at={1} beat={beat}>
        {Array.from({ length: 6 }, (_, k) => (
          <circle key={k} cx={gx(k)} cy={gy(3 + 2 * k)} r={5} fill={C.curve} />
        ))}
      </Show>
      <Show at={3} beat={beat}>
        <circle cx={gx(4)} cy={gy(11)} r={9} fill="none" stroke={C.derivative} strokeWidth={2.4} />
        <line x1={gx(4)} x2={gx(4)} y1={gy(11)} y2={gy(0)} stroke={C.derivative} strokeWidth={1.6} strokeDasharray="4 4" />
      </Show>
      <Show at={4} beat={beat}>
        <circle cx={gx(3)} cy={gy(9)} r={9} fill="none" stroke={C.point} strokeWidth={2.4} />
        <line x1={gx(0)} x2={gx(3)} y1={gy(9)} y2={gy(9)} stroke={C.point} strokeWidth={1.6} strokeDasharray="4 4" />
      </Show>
    </svg>
  );
}

/** Paseo en bici: se aleja, se para y vuelve. */
function Bici({ beat }: { beat: number }) {
  const gx = (h: number) => 70 + h * 72,
    gy = (d: number) => 250 - d * 8;
  const line = (h1: number, d1: number, h2: number, d2: number, color: string, w: number) => (
    <line x1={gx(h1)} y1={gy(d1)} x2={gx(h2)} y2={gy(d2)} stroke={color} strokeWidth={w} strokeLinecap="round" />
  );
  return (
    <svg className="nb-graph" viewBox="0 0 480 290" role="img" aria-label="Distancia a casa durante un paseo en bici">
      <line x1={gx(0)} x2={gx(5.3)} y1={gy(0)} y2={gy(0)} stroke={C.ink} strokeWidth={1.4} />
      <line x1={gx(0)} x2={gx(0)} y1={gy(0)} y2={gy(25)} stroke={C.ink} strokeWidth={1.4} />
      {[0, 1, 2, 3, 4, 5].map((h) => (
        <text key={h} x={gx(h)} y={gy(0) + 18} textAnchor="middle" fontSize={13} fill={C.muted}>
          {h} h
        </text>
      ))}
      {[10, 20].map((d) => (
        <text key={d} x={gx(0) - 6} y={gy(d) + 4} textAnchor="end" fontSize={13} fill={C.muted}>
          {d} km
        </text>
      ))}
      {line(0, 0, 2, 20, C.curve, 2.4)}
      {line(2, 20, 3, 20, C.curve, 2.4)}
      {line(3, 20, 5, 0, C.curve, 2.4)}
      <Show at={1} beat={beat}>
        <circle cx={gx(2)} cy={gy(20)} r={8} fill="none" stroke={C.derivative} strokeWidth={2.4} />
        <line x1={gx(0)} x2={gx(2)} y1={gy(20)} y2={gy(20)} stroke={C.derivative} strokeWidth={1.4} strokeDasharray="4 4" />
      </Show>
      <Show at={2} beat={beat}>{line(2, 20, 3, 20, C.tangent, 6)}</Show>
      <Show at={3} beat={beat}>{line(3, 20, 5, 0, C.point, 6)}</Show>
    </svg>
  );
}

/** Diagrama de barras de notas (la más alta es la moda). */
function Notas({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 1 : 0, beat, 1500);
  const f = [1, 2, 3, 2, 1, 1];
  const gx = (v: number) => 100 + (v - 4) * 56,
    gy = (n: number) => 250 - n * 52;
  return (
    <svg className="nb-graph" viewBox="0 0 480 290" role="img" aria-label="Diagrama de barras de las notas">
      <line x1={60} x2={430} y1={gy(0)} y2={gy(0)} stroke={C.ink} strokeWidth={1.4} />
      <line x1={60} x2={60} y1={gy(0)} y2={gy(3.6)} stroke={C.ink} strokeWidth={1.4} />
      {[1, 2, 3].map((n) => (
        <text key={n} x={52} y={gy(n) + 4} textAnchor="end" fontSize={13} fill={C.muted}>
          {n}
        </text>
      ))}
      {f.map((n, i) => (
        <g key={i}>
          <rect
            x={gx(i + 4) - 20}
            y={gy(n * t)}
            width={40}
            height={gy(0) - gy(n * t)}
            fill={i === 2 ? `${C.derivative}88` : `${C.curve}66`}
            stroke={i === 2 ? C.derivative : C.curve}
            strokeWidth={1.6}
          />
          <text x={gx(i + 4)} y={gy(0) + 20} textAnchor="middle" fontSize={16} fill={C.ink}>
            {i + 4}
          </text>
        </g>
      ))}
      <text x={245} y={284} textAnchor="middle" fontSize={14} fill={C.muted}>
        nota
      </text>
      <text x={gx(6)} y={gy(3) - 10} textAnchor="middle" fontSize={16} fill={C.derivative} opacity={t}>
        moda
      </text>
    </svg>
  );
}

const Frecuencias = ({ beat }: { beat: number }) => <Barras beat={beat} />;
const Moda = ({ beat }: { beat: number }) => <Barras beat={beat} highlight />;

const FIGURES: (ExerciseFigure | null)[] = [
  Coordenadas,
  Punto,
  Cuadrantes,
  Vela,
  Temperatura,
  Taxi,
  Bici,
  Frecuencias,
  Moda,
  Notas,
  Rectangulo,
];

export default function GraficasEjercicios() {
  return (
    <ExerciseNotebook id="e1e-graficas" title="Tablas y gráficas" level="1.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as GRAFICAS_EJERCICIOS };

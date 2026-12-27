"use client";

import { TPAL } from "../../tec1/dibujo-tec";
import { Resta } from "../../tec1b/automatica";
import { Curvas, Lazo, Polo } from "../../tec2b/lazo";
import { P } from "../../tec2b/montaje";
import { Flecha } from "../../tec3/electronica";
import { T } from "../../tec3/hoja";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Ejes } from "../ejes";
import { Caja, Dibujo } from "./dibujo";

/** Tecnología Industrial II · 10 Sistemas automáticos: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "La tostadora y el horno",
    level: "basico",
    lesson: 3,
    statement: "Una tostadora se apaga cuando pasa el tiempo elegido. Un horno enciende y apaga la resistencia según la temperatura de dentro. ¿Cuál es de lazo cerrado? ¿Qué le pasa a cada uno si el pan o la comida están congelados?",
    steps: [
      { say: "Buscamos si se mide lo que se quiere controlar. La tostadora solo cuenta el tiempo: es de lazo abierto." },
      { say: "El horno mide la temperatura y la compara con la elegida: es de lazo cerrado." },
      { say: "Con pan congelado, la tostadora no se entera: se apaga igual y el pan queda poco hecho." },
      { say: "El horno nota que la temperatura baja y calienta más tiempo: corrige la perturbación." },
    ],
    answer: "El horno; corrige la perturbación y la tostadora, no",
  },
  {
    title: "Quién es quién en un depósito",
    level: "basico",
    lesson: 2,
    statement: "Un depósito mantiene el agua a 2 m. Una sonda mide el nivel; un autómata lo compara con los 2 m y abre más o menos la válvula de entrada. Di cuál es la planta, el captador, el regulador y el actuador, y cuál es la señal de referencia.",
    datos: true,
    steps: [
      { say: "La planta es lo que se controla: el depósito, y su nivel es la variable controlada." },
      { say: "El captador es la sonda: mide el nivel y lo convierte en una señal eléctrica." },
      { say: "El regulador es el autómata, que además hace de comparador." },
      { say: "El actuador es la válvula. La referencia son los 2 m que queremos." },
    ],
    answer: "Planta, el depósito; captador, la sonda; regulador, el autómata; actuador, la válvula; referencia, 2 m",
  },
  {
    title: "Los grados que faltan",
    level: "basico",
    lesson: 4,
    statement: "Un horno con regulador proporcional tiene una ganancia total en lazo de 19. Se piden 200 °C de aumento sobre el ambiente. ¿Cuánto se queda corto? ¿Qué ganancia haría falta para que el error fuera de 4 °C?",
    steps: [
      { tex: String.raw`e = \frac{d}{1 + K}`, say: "El error estático es la señal pedida entre uno más la ganancia." },
      { tex: String.raw`e = \frac{200}{1 + 19} = 10\ ^{\circ}\text{C}`, say: "Sustituimos." },
      { tex: String.raw`K = \frac{200}{4} - 1 = 49`, say: "Despejamos la ganancia para un error de 4 °C.", note: "Subirla sin límite tampoco vale: el sistema acaba oscilando." },
    ],
    answer: "10 °C; una ganancia de 49",
  },
  {
    title: "Pasarse de la raya",
    level: "basico",
    lesson: 4,
    statement: "Al pedir 50 rpm más a un motor, su velocidad sube 60, baja, y se queda en 50. ¿Cuánto vale la sobreoscilación?",
    datos: true,
    steps: [
      { tex: String.raw`60 - 50 = 10\ \text{rpm}`, say: "Restamos el valor final al máximo." },
      { tex: String.raw`M_P = \frac{10}{50} \cdot 100 = 20\ \%`, say: "Lo comparamos con el valor final." },
    ],
    answer: "Un 20 %",
  },
  {
    title: "Una transformada sencilla",
    level: "medio",
    lesson: 5,
    statement: String.raw`Halla la transformada de Laplace de $f(t) = 5 + 3e^{-2t}$ y escríbela como una sola fracción.`,
    steps: [
      { tex: String.raw`\frac{5}{s} \qquad \frac{3}{s + 2}`, say: "Transformamos cada sumando con la tabla: la constante y la exponencial." },
      { tex: String.raw`F(s) = \frac{5}{s} + \frac{3}{s + 2}`, say: "La transformada de una suma es la suma de las transformadas." },
      { tex: String.raw`F(s) = \frac{5\,(s + 2) + 3s}{s\,(s + 2)} = \frac{8s + 10}{s\,(s + 2)}`, say: "Reducimos a común denominador." },
    ],
    answer: "F(s) = (8s + 10) / (s (s + 2))",
    answerTex: String.raw`F(s) = \frac{8s + 10}{s\,(s + 2)}`,
  },
  {
    title: "Un condensador que se carga",
    level: "medio",
    lesson: 6,
    statement: "Una resistencia de 10 kilohmios y un condensador de 100 microfaradios están en serie. La entrada es la tensión total y la salida, la del condensador. Halla la función de transferencia. ¿A qué tensión llega en 1 s si se conectan 10 V?",
    datos: true,
    steps: [
      { tex: String.raw`V_e = R\,I + \frac{I}{C\,s} \qquad V_s = \frac{I}{C\,s}`, say: "Escribimos las dos tensiones con transformadas." },
      { tex: String.raw`\frac{V_s}{V_e} = \frac{1}{RC\,s + 1}`, say: "Las dividimos y multiplicamos arriba y abajo por Cs. La intensidad se simplifica." },
      { tex: String.raw`RC = 10\,000 \cdot 0{,}0001 = 1\ \text{s} \quad \Rightarrow \quad G(s) = \frac{1}{s + 1}`, say: "Ponemos los números: RC es la constante de tiempo." },
      { tex: String.raw`v_s = 10\,(1 - e^{-1}) \approx 6{,}3\ \text{V}`, say: "Al cabo de una constante de tiempo llega al 63 % del final." },
    ],
    answer: "G(s) = 1 / (s + 1); 6,3 V",
    answerTex: String.raw`G(s) = \frac{1}{s + 1} \qquad v_s = 6{,}3\ \text{V}`,
  },
  {
    title: "Mirar los polos",
    level: "medio",
    lesson: 6,
    statement: String.raw`Un sistema tiene la función de transferencia $G(s) = \frac{s + 3}{s^2 + 2s - 8}$. Halla su cero y sus polos. ¿Es estable?`,
    datos: true,
    steps: [
      { tex: String.raw`s + 3 = 0 \quad \Rightarrow \quad s = -3`, say: "El cero anula el numerador." },
      { tex: String.raw`s = \frac{-2 \pm \sqrt{4 + 32}}{2} = \frac{-2 \pm 6}{2}`, say: "Los polos anulan el denominador: resolvemos la ecuación." },
      { tex: String.raw`s_1 = 2 \qquad s_2 = -4`, say: "Salen dos polos reales.", fig: { from: 0 } },
      { say: "Uno es positivo, a la derecha del eje: el sistema es inestable. El cero no influye en esto." },
    ],
    answer: "Cero en −3; polos en 2 y −4; es inestable",
  },
  {
    title: "Cerrar el lazo",
    level: "medio",
    lesson: 7,
    statement: String.raw`Un sistema $G(s) = \frac{10}{s + 2}$ se realimenta con un captador $H = 0{,}5$. ¿Cuál es su función de transferencia total? ¿Responde más rápido que sin lazo?`,
    steps: [
      { tex: String.raw`M(s) = \frac{G}{1 + G\,H}`, say: "Usamos la fórmula de la realimentación negativa." },
      { tex: String.raw`M(s) = \frac{\frac{10}{s + 2}}{1 + \frac{5}{s + 2}}`, say: "Sustituimos." },
      { tex: String.raw`M(s) = \frac{10}{s + 7}`, say: "Multiplicamos arriba y abajo por s + 2." },
      { say: "El polo pasa de −2 a −7: está más lejos del eje, así que la respuesta es más rápida." },
    ],
    answer: "M(s) = 10 / (s + 7); responde más rápido",
    answerTex: String.raw`M(s) = \frac{10}{s + 7}`,
  },
  {
    title: "La salida de un regulador",
    level: "medio",
    lesson: 10,
    statement: "Un regulador proporcional tiene una banda proporcional del 25 %. Con error cero, su salida es del 50 %. ¿Cuál es su ganancia? ¿Qué salida da con un error del 5 %? ¿Con qué error se satura al 100 %?",
    steps: [
      { tex: String.raw`K_p = \frac{100}{BP} = \frac{100}{25} = 4`, say: "La ganancia es la inversa de la banda proporcional." },
      { tex: String.raw`S = K_p\,E + 50 = 4 \cdot 5 + 50 = 70\ \%`, say: "Calculamos la salida." },
      { tex: String.raw`E = \frac{100 - 50}{4} = 12{,}5\ \%`, say: "Despejamos el error que lleva la salida al máximo." },
    ],
    answer: "Ganancia 4; salida del 70 %; se satura con un 12,5 %",
  },
  {
    title: "Simplificar un diagrama",
    level: "reto",
    lesson: 8,
    statement: "Reduce el diagrama a un solo bloque. Después sustituye G1 = 2, G2 = 3, G3 = 4 y H = 0,2.",
    datos: true,
    steps: [
      { tex: String.raw`G_1 + G_2`, say: "Los dos primeros bloques están en paralelo: se suman." },
      { tex: String.raw`\frac{G_3}{1 + G_3\,H}`, say: "G3 tiene una realimentación negativa: la reducimos aparte." },
      { tex: String.raw`M = (G_1 + G_2) \cdot \frac{G_3}{1 + G_3\,H}`, say: "Quedan dos bloques en serie: se multiplican." },
      { tex: String.raw`M = 5 \cdot \frac{4}{1 + 0{,}8} \approx 11{,}1`, say: "Ponemos los números." },
    ],
    answer: "M = (G1 + G2) · G3 / (1 + G3 · H); vale 11,1",
    answerTex: String.raw`M = \frac{(G_1 + G_2)\,G_3}{1 + G_3\,H} \approx 11{,}1`,
  },
  {
    title: "Hasta dónde subir la ganancia",
    level: "reto",
    lesson: 9,
    statement: String.raw`La ecuación característica de un sistema es $s^3 + 6s^2 + 11s + 6 + K = 0$. ¿Entre qué valores de K es estable?`,
    steps: [
      { tex: String.raw`\begin{array}{c|cc} s^3 & 1 & 11 \\ s^2 & 6 & 6 + K \end{array}`, say: "Empezamos la tabla de Routh con los coeficientes, uno en cada fila." },
      { tex: String.raw`b_1 = \frac{6 \cdot 11 - 1 \cdot (6 + K)}{6} = \frac{60 - K}{6}`, say: "Calculamos el primer término de la tercera fila." },
      { tex: String.raw`c_1 = 6 + K`, say: "En la última fila queda el término independiente." },
      { tex: String.raw`60 - K > 0 \qquad 6 + K > 0`, say: "Para que sea estable, toda la primera columna debe ser positiva." },
      { tex: String.raw`-6 < K < 60`, say: "Juntamos las dos condiciones." },
    ],
    answer: "Estable con K entre −6 y 60",
    answerTex: String.raw`-6 < K < 60`,
  },
  {
    title: "Contar polos malos",
    level: "reto",
    lesson: 9,
    statement: String.raw`Con el criterio de Routh, averigua cuántos polos con parte real positiva tiene $s^4 + 2s^3 + 3s^2 + 4s + 5 = 0$.`,
    steps: [
      { tex: String.raw`\begin{array}{c|ccc} s^4 & 1 & 3 & 5 \\ s^3 & 2 & 4 & 0 \end{array}`, say: "Repartimos los coeficientes en las dos primeras filas. Son todos positivos, pero eso no basta." },
      { tex: String.raw`b_1 = \frac{2 \cdot 3 - 1 \cdot 4}{2} = 1 \qquad b_2 = \frac{2 \cdot 5 - 1 \cdot 0}{2} = 5`, say: "Calculamos la tercera fila." },
      { tex: String.raw`c_1 = \frac{1 \cdot 4 - 2 \cdot 5}{1} = -6 \qquad d_1 = 5`, say: "Calculamos la cuarta y la quinta." },
      { tex: String.raw`1 \quad 2 \quad 1 \quad -6 \quad 5`, say: "Miramos la primera columna: el signo cambia dos veces, al bajar a −6 y al volver a 5." },
    ],
    answer: "Dos polos; el sistema es inestable",
  },
  {
    title: "Lo que añade la acción integral",
    level: "reto",
    lesson: 11,
    statement: "Un regulador PI tiene ganancia 2 y tiempo integral de 4 s. De pronto aparece un error de 1 unidad, que se mantiene. ¿Qué salida da al instante? ¿Y a los 4 s? ¿Para qué sirve la parte integral?",
    steps: [
      { tex: String.raw`u(t) = K_p\left(e + \frac{1}{t_i}\int e\,dt\right)`, say: "Escribimos la salida: una parte proporcional y otra que acumula el error." },
      { tex: String.raw`u(0) = 2 \cdot 1 = 2`, say: "Al principio solo actúa la proporcional." },
      { tex: String.raw`u(4) = 2\left(1 + \frac{4}{4}\right) = 4`, say: "A los 4 s, la integral ha añadido otro tanto.", note: "Eso es el tiempo integral: lo que tarda en repetir la acción proporcional.", fig: { from: 0 } },
      { say: "Mientras quede error, la salida sigue creciendo: por eso la acción integral lo elimina del todo." },
    ],
    answer: "2 al instante y 4 a los 4 s; elimina el error estático",
  },
];

const Deposito = () => (
  <Dibujo id="aut-dep" label="Lazo cerrado con comparador, regulador, planta y captador" h={250}>
    <Lazo reg="regulador" planta="planta" cap="captador" />
    <T x={42} y={72} size={19} color={TPAL.muted}>ref.</T><T x={438} y={72} size={19} color={TPAL.muted}>nivel</T>
  </Dibujo>
);

const escalon = (t: number) => 50 * (1 - Math.exp(-0.5123 * t) * (Math.cos(t) + 0.5123 * Math.sin(t)));
const PLANO = { x: 80, y: 210, w: 350, h: 168, x0: 0, x1: 14, y0: 0, y1: 70 };
const Sobre = () => (
  <Dibujo id="aut-sob" label="Respuesta que sube hasta 60, baja y se queda en 50" h={250}>
    <Curvas p={PLANO} xn="tiempo" yn="rpm" curvas={[[escalon, TPAL.blueprint]]} target={50} size={19} />
    <T x={58} y={96} size={20} bold color={TPAL.muted}>50</T>
    <P d={`M80,66 H158`} s={TPAL.warn} dash="5 5" w={1.8} /><T x={58} y={70} size={20} bold color={TPAL.warn}>60</T>
  </Dibujo>
);

const Rc = () => (
  <Dibujo id="aut-rc" label="Resistencia en serie con un condensador; la salida se toma en el condensador" h={210}>
    <P d="M60,50 H140 M230,50 H400 M60,170 H400 M310,50 V100 M310,116 V170" w={3} />
    <P d="M140,38 H230 V62 H140 Z M284,100 H336 M284,116 H336" w={3} />
    <T x={185} y={28} size={20} bold>10 k</T><T x={262} y={114} size={20} bold>C</T>
    <circle cx={56} cy={50} r={5} fill={TPAL.ink} /><circle cx={56} cy={170} r={5} fill={TPAL.ink} /><circle cx={404} cy={50} r={5} fill={TPAL.ink} /><circle cx={404} cy={170} r={5} fill={TPAL.ink} />
    <T x={64} y={116} size={20} color={TPAL.warn}>entrada</T><T x={406} y={116} size={20} color={TPAL.ok}>salida</T>
  </Dibujo>
);

const Polos = ({ beat }: { beat: number }) => (
  <Ejes x0={-6} x1={4} y0={-3} y1={3} label="Plano complejo con el cero en menos 3 y los polos en 2 y menos 4">
    {(a) => (
      <>
        <rect x={a.X(0)} y={a.Y(3)} width={a.X(4) - a.X(0)} height={a.Y(-3) - a.Y(3)} fill={TPAL.warnSoft} opacity={0.6} />
        {beat >= 1 && <circle cx={a.X(-3)} cy={a.Y(0)} r={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={3.4} />}
        {beat >= 3 && <><Polo x={a.X(2)} y={a.Y(0)} color={TPAL.warn} /><Polo x={a.X(-4)} y={a.Y(0)} color={TPAL.ok} /></>}
        <T x={a.X(2)} y={a.Y(2.2)} size={20} bold color={TPAL.warn}>inestable</T><T x={a.X(-3)} y={a.Y(2.2)} size={20} bold color={TPAL.ok}>estable</T>
      </>
    )}
  </Ejes>
);

const Bloques = () => (
  <Dibujo id="aut-blo" label="G1 y G2 en paralelo, seguidos de G3 con realimentación H" h={250}>
    <P d="M10,90 H40 M40,50 V130" w={3} />
    <Flecha x1={40} y1={50} x2={62} y2={50} width={3} head={8} /><Flecha x1={40} y1={130} x2={62} y2={130} width={3} head={8} />
    <Caja x={92} y={50} w={58} t="G1" /><Caja x={92} y={130} w={58} t="G2" />
    <P d="M121,50 H160 V68 M121,130 H160 V112" w={3} />
    <circle cx={160} cy={90} r={17} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2.6} /><T x={160} y={98} size={24} bold>+</T>
    <Flecha x1={178} y1={90} x2={214} y2={90} width={3} head={8} /><Resta x={234} y={90} />
    <Flecha x1={252} y1={90} x2={288} y2={90} width={3} head={8} /><Caja x={326} y={90} w={74} t="G3" />
    <Flecha x1={363} y1={90} x2={460} y2={90} width={3} head={8} />
    <P d="M414,90 V200 H355 M297,200 H234 V126" w={3} /><Caja x={326} y={200} w={58} t="H" />
    <Flecha x1={234} y1={140} x2={234} y2={110} width={3} head={8} />
  </Dibujo>
);

const Integral = () => (
  <Ejes x0={0} x1={8} y0={0} y1={6} label="Salida del regulador: salta a 2 y sube en línea recta; a los 4 segundos vale 4">
    {(a) => (
      <>
        <P d={`M${a.X(0)},${a.Y(2)} H${a.X(8)}`} s={TPAL.blueprint} dash="7 6" w={2.4} />
        <P d={`M${a.X(0)},${a.Y(0)} V${a.Y(2)} L${a.X(8)},${a.Y(6)}`} s={TPAL.accent} w={4} />
        <P d={`M${a.X(4)},${a.Y(0)} V${a.Y(4)}`} s={TPAL.muted} dash="5 5" w={1.6} />
        <circle cx={a.X(4)} cy={a.Y(4)} r={6} fill={TPAL.accent} />
        <T x={a.X(6)} y={a.Y(1.4)} size={20} bold color={TPAL.blueprint}>proporcional</T>
        <T x={a.X(2)} y={a.Y(4.4)} size={20} bold color={TPAL.accent}>con integral</T>
        <T x={a.X(7.8)} y={a.Y(0.2)} size={18} color={TPAL.muted}>s</T>
      </>
    )}
  </Ejes>
);

const FIGURES: (ExerciseFigure | null)[] = [null, Deposito, null, Sobre, null, Rc, Polos, null, null, Bloques, null, null, Integral];

export default function AutomaticosEjercicios() {
  return <ExerciseNotebook id="t2b-automaticos" title="Sistemas automáticos" level="Tecnología Industrial II; 2.º Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as AUTOMATICOS_T2B_EJERCICIOS };

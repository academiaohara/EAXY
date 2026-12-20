import type { ExerciseDoubts } from "../doubts";
import { pcpDoubts, paso } from "./uni-pcp-comun";

/**
 * illi university; Planificación y Control de la Producción: dudas de alumno de cada ejercicio del cuaderno
 * `pcp3-ejercicios` (Tema 4, MPS y ATP; `ejercicios/uni-pcp/MpsApuntes.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const { ejercicio, duda } = pcpDoubts("pcp3");

export const DUDAS_UNI_PCP3: ExerciseDoubts[] = [
  // ── MPS y ATP con barrera de demanda ───────────────────────────────────
  ejercicio(0, "barrera", [
    [1, duda("barrera-pedidos", "¿Por qué dentro de la barrera no contamos la previsión?", [
      paso("Recordamos que dentro de la barrera ya no entran pedidos nuevos a tiempo.", r`t \le 3:\ D = PF`),
      paso("Fuera de ella tomamos lo mayor, por si la previsión aún no se ha convertido en pedidos.", r`D = \max(\text{prev};\ PF)`),
    ], "Cerca de hoy lo que manda son los pedidos firmes; más lejos, la previsión.")],
    [2, duda("barrera-lote", "¿Cuándo hace falta un lote?", [
      paso("Calculamos el inventario sin lote nuevo.", r`I_1 = 25 - 89 < 0`),
      paso("Como se queda corto, añadimos un lote de 150.", r`25 + 150 - 89 = 86`),
    ], "Se lanza un lote cuando, sin él, el inventario se volvería negativo.")],
    [2, duda("barrera-semana6", "¿Por qué en la semana 6 no entra lote?", [
      paso("Vemos lo que queda al final de la semana 5.", r`I_5 = 107`),
      paso("Restamos la demanda de la semana 6.", r`107 - 100 = 7 \ge 0`),
    ], "Con 107 en almacén se cubre la semana 6 sin fabricar.")],
    [3, duda("barrera-atp2", "¿Por qué el lote de la semana 2 tiene que cubrir los pedidos de la 3?", [
      paso("Recordamos que cada ATP cubre los pedidos hasta el siguiente lote.", r`ATP_t = MPS_t - \textstyle\sum PF`),
      paso("Vemos que la semana 3 no tiene lote: sus pedidos cuelgan del de la 2.", r`150 - (134 + 85) = -69`),
    ], "El ATP de un lote resta los pedidos de las semanas hasta el siguiente lote.")],
    [3, duda("barrera-atp-negativo", "¿Qué significa un ATP negativo?", [
      paso("Vemos que los pedidos de esas semanas superan el lote.", r`120 + 100 > 150`),
      paso("Concluimos que faltan unidades que deben salir de un lote anterior.", r`ATP_5 = -70`),
    ], "Un ATP negativo no se puede dejar: hay que cubrirlo con lo libre de antes.")],
    [3, duda("barrera-corregir", "¿Por qué se corrige de atrás adelante?", [
      paso("Empezamos por el último negativo y lo cubrimos con el ATP libre anterior.", r`-70 + 60 \Rightarrow \text{faltan } 10`),
      paso("Seguimos hacia el principio con lo que aún falta.", r`86 - (69 + 10) = 7`),
    ], "Lo que falta en una semana solo puede salir de unidades disponibles antes.")],
  ]),
  // ── Partes comunes y una opción del 60 % ──────────────────────────────
  ejercicio(1, "opcion60", [
    [1, duda("opcion60-tres", "¿Por qué la demanda de la semana 3 es 3 si la previsión es 0?", [
      paso("Tomamos el mayor entre previsión y pedidos.", r`\max(0;\ 3) = 3`),
      paso("Vemos que ya hay 3 pedidos firmes en esa semana.", r`PF_3 = 3`),
    ], "Los pedidos firmes se sirven aunque la previsión diga 0.")],
    [2, duda("opcion60-atp1", "¿Por qué el ATP de la semana 1 suma el inventario inicial?", [
      paso("Recordamos que el primer ATP incluye lo que ya hay en almacén.", r`ATP_1 = I_0 + MPS_1 - \textstyle\sum PF`),
      paso("Restamos los pedidos hasta el siguiente lote, en la semana 4.", r`100 + 200 - 290 = 10`),
    ], "El inventario inicial está libre para prometer desde la primera semana.")],
    [3, duda("opcion60-techo", "¿Por qué redondeamos hacia arriba?", [
      paso("Calculamos la demanda de la opción en la semana 4.", r`0{,}6 \cdot 148 = 88{,}8`),
      paso("Redondeamos hacia arriba para no quedarnos cortos.", r`88{,}8 \to 89`),
    ], "En unidades enteras, redondear hacia arriba protege contra la falta.")],
    [4, duda("opcion60-propios", "¿Por qué la opción tiene su propio MPS?", [
      paso("Vemos que la opción solo va en el 60 % de los productos.", r`D^{op} = 0{,}6 \cdot (\text{prev} - PF)`),
      paso("Planificamos aparte sus unidades, con sus pedidos y su inventario.", r`I_t = I_{t-1} + MPS_t - (D^{op}_t + PF^{op}_t)`),
    ], "Las partes comunes y la opción se planifican cada una con su demanda.")],
    [5, duda("opcion60-atp", "¿Por qué el ATP de la opción no resta los pedidos de las comunes?", [
      paso("Vemos que cada pedido de la opción ya figura en sus propios pedidos.", r`PF^{op}`),
      paso("Restamos solo esos.", r`20 + 100 - 115 = 5`),
    ], "Cada nivel compromete solo sus unidades.")],
  ]),
  // ── Lote mínimo y opción que tarda una semana ─────────────────────────
  ejercicio(2, "lotemin", [
    [1, duda("lotemin-sin", "¿Qué cambia si no hay barrera?", [
      paso("Aplicamos la misma regla en todas las semanas.", r`D = \max(\text{prev};\ PF)`),
      paso("Así nunca prevemos menos de lo que ya está pedido.", r`D_1 = \max(80;\ \ldots) = 80`),
    ], "Sin barrera, cada semana toma el máximo de previsión y pedidos.")],
    [2, duda("lotemin-60", "¿Por qué se piden 60 si solo faltan 30?", [
      paso("Calculamos lo que falta en la semana 2.", r`70 - 100 = -30`),
      paso("Aplicamos el lote mínimo: menos de 60 no se puede.", r`\max(30;\ 60) = 60`),
    ], "Por debajo del lote mínimo se fabrica el mínimo; por encima, justo lo que falta.")],
    [3, duda("lotemin-atp", "¿Por qué el primer ATP es 150 − 80?", [
      paso("Sumamos el inventario inicial, que hace de MPS de la semana 1.", r`150 + 0`),
      paso("Restamos los pedidos de esa semana.", r`150 - 80 = 70`),
    ], "Como hay MPS cada semana, cada ATP solo mira sus pedidos.")],
    [4, duda("lotemin-barrera", "¿Por qué la opción es 0 en las semanas 1 y 2?", [
      paso("Leemos que la opción tiene barrera de dos semanas.", r`t \le 2`),
      paso("Vemos que dentro de ella solo cuentan los pedidos de la opción.", r`D^{op} = 0`),
    ], "Dentro de la barrera solo se fabrica lo pedido.")],
    [5, duda("lotemin-multiplos", "¿Por qué se terminan 60 y no 46?", [
      paso("Leemos que las patas se fabrican en múltiplos de 30.", r`30;\ 60;\ 90`),
      paso("Elegimos el primer múltiplo que cubre la falta.", r`13 - 46 < 0 \Rightarrow 60`),
    ], "Con lotes múltiplos de 30, se lanza el menor que cubre la semana.")],
    [6, duda("lotemin-desfase", "¿Por qué se empieza una semana antes?", [
      paso("Leemos que la opción tarda una semana en fabricarse.", r`\text{plazo} = 1`),
      paso("Desplazamos cada lote una semana atrás.", r`\text{empezar}_t = MPS_{t+1}`),
    ], "Para tenerlo terminado en la semana t hay que empezarlo en la t − 1.")],
  ]),
  // ── Nivelar y bajar la cartera ─────────────────────────────────────────
  ejercicio(3, "cartera", [
    [1, duda("cartera-total", "¿Por qué restamos 150 de la cartera?", [
      paso("Sumamos lo que entra en nueve meses y la cartera inicial.", r`9 \cdot 205 + 300 = 2145`),
      paso("Restamos lo que se deja en cartera al final, la mitad de 300.", r`2145 - 150 = 1995`),
    ], "Hay que trabajar todo lo que entra y además rebajar la cartera.")],
    [2, duda("cartera-dias", "¿Por qué repartimos por días y no por meses?", [
      paso("Vemos que los meses tienen distintos días laborables.", r`\text{días}_t \neq \text{cte}`),
      paso("Nivelamos el ritmo diario.", r`r = \tfrac{1995}{190} = 10{,}5`),
    ], "Nivelar es mantener el mismo ritmo por día de trabajo.")],
    [3, duda("cartera-mes", "¿Cómo sale 241,5?", [
      paso("Contamos los días del mes: 23.", r`\text{días} = 23`),
      paso("Multiplicamos por el ritmo diario.", r`10{,}5 \cdot 23 = 241{,}5`),
    ], "Los meses con más días producen más con el mismo ritmo.")],
    [4, duda("cartera-sube", "¿Por qué la cartera sube en el cuarto mes?", [
      paso("Vemos que ese mes tiene 18 días y produce 189 h.", r`10{,}5 \cdot 18 = 189`),
      paso("Aplicamos el balance: entra más de lo que se hace.", r`232{,}5 + 205 - 189 = 248{,}5`),
    ], "Con el ritmo nivelado, un mes corto acumula cartera.")],
  ]),
  // ── Perseguir la demanda ───────────────────────────────────────────────
  ejercicio(4, "perseguir", [
    [1, duda("perseguir-objetivo", "¿De dónde sale la cartera deseada?", [
      paso("Partimos de 100 h y bajamos 10 cada semana.", r`100 \to 90 \to 80 \to 70 \to 60`),
      paso("Paramos en 60, el objetivo, y la mantenemos.", r`B_5 = 60`),
    ], "La cartera baja 10 h por semana hasta 60.")],
    [2, duda("perseguir-formula", "¿Por qué la producción es demanda más bajada de cartera?", [
      paso("Escribimos el balance de la cartera.", r`B_t = B_{t-1} + D_t - P_t`),
      paso("Despejamos la producción.", r`P_t = D_t + B_{t-1} - B_t`),
    ], "Para bajar la cartera hay que hacer más de lo que entra.")],
    [2, duda("perseguir-ultima", "¿Por qué la última semana produce justo lo que entra?", [
      paso("Vemos que la cartera ya está en 60 y no baja más.", r`B_4 = B_5 = 60`),
      paso("Sustituimos en la fórmula.", r`P_5 = 100 + 60 - 60 = 100`),
    ], "Sin bajar cartera, se produce lo que entra.")],
    [3, duda("perseguir-primer", "¿Por qué el primer cambio no cuesta nada?", [
      paso("Comparamos la producción de la semana 1 con el ritmo anterior.", r`110 \to 110`),
      paso("Vemos que sin cambio de ritmo no hay coste.", r`0 \cdot 10 = 0`),
    ], "Solo cuestan las subidas y las bajadas de ritmo.")],
    [4, duda("perseguir-ultimo", "¿Por qué la última bajada cuesta 200?", [
      paso("Calculamos la bajada de 120 a 100.", r`120 - 100 = 20 \text{ h}`),
      paso("Multiplicamos por el coste de bajar.", r`20 \cdot 10 = 200`),
    ], "Bajar 20 h de ritmo cuesta 10 € por hora.")],
  ]),
];

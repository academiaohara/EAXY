import type { ExerciseDoubts } from "../doubts";
import { pcpDoubts, paso } from "./uni-pcp-comun";

/**
 * illi university; Planificación y Control de la Producción: dudas de alumno de cada ejercicio del cuaderno
 * `pcp6-ejercicios` (Tema 7, Secuenciación; `ejercicios/uni-pcp/SecuenciacionApuntes.tsx`). Una entrada por
 * ejercicio, con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const { ejercicio, duda } = pcpDoubts("pcp6");

export const DUDAS_UNI_PCP6: ExerciseDoubts[] = [
  // ── Elegir el método ───────────────────────────────────────────────────
  ejercicio(0, "metodo", [
    [1, duda("metodo-jackson", "¿Qué significa la G de la notación?", [
      paso("Leemos el primer campo: describe el taller.", r`G = \text{job shop}`),
      paso("Recordamos que en un job shop cada trabajo sigue su propia ruta.", r`J_1: M_1 \to M_2;\quad J_2: M_2 \to M_1`),
    ], "G es taller general (job shop); F es flujo, todos en el mismo orden.")],
    [2, duda("metodo-una", "¿Por qué en una máquina da igual el orden?", [
      paso("Sumamos todos los tiempos: la máquina nunca para.", r`C_{\max} = t_1 + t_2 + \ldots + t_n`),
      paso("Cambiamos el orden y la suma no cambia.", r`\sum t_i = \text{cte}`),
    ], "Sin llegadas ni preparaciones, el último trabajo siempre acaba en la suma de tiempos.")],
    [3, duda("metodo-johnson", "¿Por qué Johnson solo sirve con dos máquinas?", [
      paso("Recordamos que Johnson compara el tiempo en la primera y en la segunda.", r`\min(a_i;\ b_i)`),
      paso("Con tres o más máquinas ya no tenemos solo dos tiempos que comparar.", r`m > 2`),
    ], "Para más máquinas se usan heurísticas que construyen dos máquinas ficticias.")],
    [4, duda("metodo-cds", "¿Por qué CDS no garantiza el óptimo?", [
      paso("Vemos que CDS aplica Johnson a varias parejas de máquinas ficticias.", r`k = 1, \ldots, m - 1`),
      paso("Elegimos la mejor de esas secuencias, pero no probamos todas.", r`n! \text{ secuencias posibles}`),
    ], "Es una heurística: da buenas secuencias, no siempre la mejor.")],
    [5, duda("metodo-edd", "¿Por qué EDD minimiza el retraso máximo?", [
      paso("Suponemos dos trabajos seguidos con la entrega del primero más tarde.", r`d_i > d_j`),
      paso("Al intercambiarlos, comprobamos que el retraso máximo de la pareja no aumenta.", r`L_{\max} \text{ no sube}`),
    ], "Ordenar por fecha de entrega deja el peor retraso lo más bajo posible.")],
  ]),
  // ── FIFO, SPT y LPT con llegadas ───────────────────────────────────────
  ejercicio(1, "fifo", [
    [1, duda("fifo-espera", "¿Por qué la máquina espera de 19 a 20?", [
      paso("Vemos que a las 19 solo queda J1.", r`J_1`),
      paso("Leemos su llegada: no llega hasta las 20.", r`r_1 = 20`),
    ], "Un trabajo no puede empezar antes de llegar, aunque la máquina esté libre.")],
    [2, duda("fifo-flujo", "¿Qué diferencia hay entre flujo y fin?", [
      paso("Medimos el flujo desde que llega el trabajo, no desde 0.", r`F_i = C_i - r_i`),
      paso("Calculamos el de J1.", r`F_1 = 27 - 20 = 7`),
    ], "El flujo es el tiempo que el trabajo pasa en el taller.")],
    [3, duda("spt-llegadas", "¿Por qué SPT no empieza por J5, que es el más corto?", [
      paso("Miramos quién ha llegado en el instante 0: solo J2 y J3.", r`t = 0:\ \{J_2, J_3\}`),
      paso("Elegimos el más corto de los que están.", r`4 < 7 \Rightarrow J_2`),
    ], "Las reglas solo eligen entre los trabajos que ya han llegado.")],
    [4, duda("spt-baja", "¿Por qué baja el flujo medio con SPT?", [
      paso("Comparamos el flujo de J5: con SPT termina antes.", r`F_5:\ 10 \to 5`),
      paso("Vemos que el de J4 sube menos de lo que baja el de J5.", r`F_4:\ 11 \to 14`),
    ], "Hacer antes lo corto deja esperando menos tiempo total.")],
    [5, duda("lpt-largo", "¿Por qué en el instante 7 va J4 y no J2?", [
      paso("Miramos los que están en 7: J2, J4 y J5.", r`t = 7:\ \{J_2, J_4, J_5\}`),
      paso("Elegimos el más largo.", r`5 > 4 > 3 \Rightarrow J_4`),
    ], "LPT elige siempre el más largo de los disponibles.")],
    [6, duda("lpt-peor", "¿Por qué LPT tiene el peor flujo medio?", [
      paso("Vemos que los trabajos largos van delante.", r`J_3,\ J_4 \text{ primero}`),
      paso("Vemos que los cortos esperan tras ellos y su flujo crece.", r`F_2 = 16`),
    ], "Hacer lo largo primero retrasa a muchos trabajos cortos.")],
  ]),
  // ── SPT, WSPT, EDD y Moore ─────────────────────────────────────────────
  ejercicio(2, "reglas1", [
    [1, duda("reglas1-empate", "¿Por qué da igual el orden de J2 y J6?", [
      paso("Vemos que los dos duran 3.", r`t_2 = t_6 = 3`),
      paso("Al intercambiarlos, comprobamos que los fines de la secuencia no cambian.", r`C = 5,\ 8`),
    ], "Con tiempos iguales, la suma de fines es la misma en los dos órdenes.")],
    [2, duda("reglas1-suma", "¿Por qué SPT minimiza la suma de fines?", [
      paso("Recordamos que el primero cuenta en el fin de todos los que van detrás.", r`\sum C = n\,t_{[1]} + (n-1)\,t_{[2]} + \ldots`),
      paso("Ponemos delante los cortos para que el término que más se repite sea pequeño.", r`t_{[1]} \le t_{[2]} \le \ldots`),
    ], "El primer trabajo se cuenta n veces; conviene que sea el más corto.")],
    [3, duda("reglas1-wspt", "¿Por qué dividimos el tiempo entre el peso?", [
      paso("Pensamos en lo que cuesta hacer esperar a un trabajo: su peso.", r`w_i`),
      paso("Ponemos delante el que da más peso por minuto de máquina.", r`\tfrac{t_i}{w_i} \text{ menor primero}`),
    ], "WSPT adelanta los trabajos cortos e importantes.")],
    [4, duda("reglas1-wc", "¿De dónde sale el 4 · 13?", [
      paso("Miramos el tercero de la secuencia, J5, con peso 4.", r`w_5 = 4`),
      paso("Calculamos su fin: 5 + 8.", r`C_5 = 13`),
    ], "Cada fin se multiplica por el peso de su trabajo.")],
    [5, duda("reglas1-edd", "¿Por qué J6 va el primero?", [
      paso("Miramos las fechas de entrega.", r`d_6 = 7`),
      paso("Vemos que es la más próxima.", r`7 < 8 < 11 < \ldots`),
    ], "EDD ordena por la entrega más cercana.")],
    [6, duda("reglas1-tardanza", "¿Por qué la tardanza de J1 es 2?", [
      paso("Restamos su entrega a su fin.", r`10 - 8 = 2`),
      paso("Si sale negativo lo tomamos como 0.", r`T_i = \max(0;\ C_i - d_i)`),
    ], "La tardanza solo cuenta los retrasos, no los adelantos.")],
    [7, duda("reglas1-moore", "¿Por qué sacamos el más largo y no el que llega tarde?", [
      paso("Buscamos el trabajo que más tiempo libera hasta el primer retraso.", r`\max t_i`),
      paso("Aquí vemos que coincide: el más largo hasta J1 es el propio J1.", r`t_1 = 7`),
    ], "Quitando el más largo, los demás tienen más margen para llegar a tiempo.")],
    [8, duda("reglas1-final", "¿Por qué el trabajo sacado va al final?", [
      paso("Asumimos que ya va a llegar tarde.", r`J_1 \text{ retrasado}`),
      paso("Ponemos al final para no retrasar a nadie más.", r`\ldots - J_5 - J_1`),
    ], "Moore-Hodgson minimiza el número de retrasados, no cuánto llegan tarde.")],
  ]),
  // ── COVERT ─────────────────────────────────────────────────────────────
  ejercicio(3, "covert", [
    [1, duda("covert-tt", "¿Para qué sirve TT?", [
      paso("Sumamos todo el trabajo pendiente.", r`TT = 93`),
      paso("Lo usamos para medir cuánto falta a cada trabajo hasta su entrega.", r`RT = TT - ST`),
    ], "TT y ST fijan la escala con que COVERT mide la urgencia.")],
    [2, duda("covert-pr", "¿Cómo se calcula PR en el caso intermedio?", [
      paso("Aplicamos la fórmula del enunciado para d entre ST + t y TT.", r`PR = \tfrac{TT - d}{RT - t}`),
      paso("La usamos con J1 y multiplicamos por w/t.", r`\tfrac{93 - 49}{93 - 37} = \tfrac{44}{56};\quad \tfrac{44}{56} \cdot \tfrac{1}{37} = 0{,}021`),
    ], "PR crece a medida que el trabajo se acerca a llegar tarde.")],
    [2, duda("covert-recalcular", "¿Por qué recalculamos tras cada trabajo?", [
      paso("Vemos que, al avanzar el reloj, cambian ST y RT.", r`ST = 1,\ RT = 92`),
      paso("Recalculamos la urgencia de los que quedan.", r`J_2:\ 0{,}162`),
    ], "La prioridad de cada trabajo cambia según pasa el tiempo.")],
    [2, duda("covert-uno", "¿Por qué ahora PR vale 1?", [
      paso("Comprobamos si llegaría a tiempo empezando ya.", r`ST + t > d`),
      paso("Como no, lo tratamos como retrasado del todo.", r`PR = 1`),
    ], "Un trabajo que ya no llega tiene la máxima urgencia.")],
    [3, duda("covert-gantt", "¿Cómo salen los fines?", [
      paso("Sumamos los tiempos en el orden elegido.", r`1;\ 1 + 27 = 28;\ 28 + 28 = 56`),
      paso("Terminamos con J1.", r`56 + 37 = 93`),
    ], "En una máquina, cada fin es el anterior más su tiempo.")],
    [3, duda("covert-retraso", "¿De dónde sale el 49 de J1?", [
      paso("Leemos su fecha de entrega en el enunciado.", r`d_1 = 49`),
      paso("Restamos al fin.", r`93 - 49 = 44`),
    ], "J1 se deja para el final: es largo, tiene peso 1 y su entrega es la más lejana.")],
  ]),
  // ── Ratio crítico con pedidos ──────────────────────────────────────────
  ejercicio(4, "ratio", [
    [1, duda("ratio-minutos", "¿Por qué pasamos todo a minutos?", [
      paso("Vemos que el ratio divide tiempo hasta la entrega entre tiempo de trabajo.", r`RC = \tfrac{d - \text{hoy}}{t}`),
      paso("Ponemos los dos en la misma unidad.", r`\text{min}/\text{min}`),
    ], "El ratio solo tiene sentido con las dos cantidades en la misma unidad.")],
    [2, duda("ratio-menor", "¿Por qué va primero el menor ratio?", [
      paso("Leemos el ratio: cuántas veces cabe su trabajo en el tiempo que le queda.", r`RC_4 = 2{,}8`),
      paso("Elegimos el menor: es el que tiene menos margen.", r`2{,}8 < 2{,}88 < \ldots`),
    ], "Va primero el que más prisa tiene en proporción a su trabajo.")],
    [2, duda("ratio-hoy", "¿Por qué cambia el ratio de J2 si no ha empezado?", [
      paso("Restamos los 300 minutos que han pasado.", r`1440 - 300 = 1140`),
      paso("Dividimos por su tiempo.", r`\tfrac{1140}{500} = 2{,}28`),
    ], "Al pasar el tiempo, a todos les queda menos hasta su entrega.")],
    [2, duda("ratio-800", "¿Por qué vamos por el minuto 800?", [
      paso("Sumamos J4 y J2.", r`300 + 500 = 800`),
      paso("Calculamos con ese reloj el ratio de J5.", r`\tfrac{1320 - 800}{400} = 1{,}3`),
    ], "El reloj avanza lo que dura cada trabajo terminado.")],
    [2, duda("ratio-menor-1", "¿Qué indica un ratio menor que 1?", [
      paso("Vemos que le queda menos tiempo del que dura.", r`1680 - 1200 = 480 < 500`),
      paso("Concluimos que, aunque empiece ya, llegará tarde.", r`\tfrac{480}{500} = 0{,}96`),
    ], "Ratio menor que 1: retraso seguro.")],
  ]),
  // ── Ratio crítico contra almacén ───────────────────────────────────────
  ejercicio(5, "almacen", [
    [1, duda("almacen-rot", "¿Qué es el ROT?", [
      paso("Dividimos las existencias entre la demanda diaria.", r`ROT = \tfrac{Ex}{d}`),
      paso("Así sabemos cuántos días aguanta cada producto sin fabricar.", r`ROT_3 = 5 \text{ días}`),
    ], "El ROT es el tiempo que falta para quedarse sin stock.")],
    [1, duda("almacen-lote", "¿Por qué a J3 se le suma su lote?", [
      paso("Restamos lo que se vende durante los 2,5 días.", r`200 - 100 = 100`),
      paso("Sumamos el lote que acabamos de fabricar.", r`100 + 300 = 400`),
    ], "El producto fabricado repone su stock; los demás solo bajan.")],
    [1, duda("almacen-j4", "¿Por qué ahora gana J4?", [
      paso("Calculamos los días que le quedan de stock.", r`ROT_4 = 1{,}5`),
      paso("Dividimos por su tiempo de fabricación.", r`RC_4 = 1`),
    ], "J4 es el que antes se quedaría sin existencias.")],
    [1, duda("almacen-dia4", "¿Por qué el siguiente arranque es en el día 4?", [
      paso("Sumamos el tiempo que dura el lote de J4.", r`2{,}5 + 1{,}5 = 4`),
      paso("Restamos la demanda de esos 1,5 días a cada producto.", r`Ex' = Ex - d \cdot 1{,}5`),
    ], "Cada arranque ocurre cuando termina el lote anterior.")],
    [1, duda("almacen-j2", "¿Por qué J2 va el último?", [
      paso("Vemos que partía con mucho stock.", r`ROT_2 = 9`),
      paso("Vemos que es el último que llega a necesitar un lote.", r`RC_2 = 1`),
    ], "Con muchas existencias, puede esperar más que los demás.")],
  ]),
  // ── Taller de pintura ──────────────────────────────────────────────────
  ejercicio(6, "pintura", [
    [1, duda("pintura-limpieza", "¿Por qué basta con minimizar la limpieza?", [
      paso("Separamos el makespan en duraciones y limpiezas.", r`C_{\max} = \sum t_i + \sum s`),
      paso("Las duraciones no cambian con el orden: solo podemos reducir las limpiezas.", r`\sum t_i = 591`),
    ], "Con duraciones fijas, menos limpieza es acabar antes.")],
    [2, duda("pintura-vecino", "¿Cómo elige Kauffman el siguiente?", [
      paso("Desde el lote actual buscamos el cambio de color más barato.", r`\min_j s_{ij}`),
      paso("Seguimos así hasta colocar todos.", r`J_1 \to J_2 \to J_3 \to J_4 \to J_5`),
    ], "Es la regla del vecino más próximo, probando cada lote como inicio.")],
    [2, duda("pintura-empate", "¿Qué hacemos con un empate?", [
      paso("Seguimos las dos ramas por separado.", r`J_2 \to J_1 \text{ o } J_2 \to J_3`),
      paso("Nos quedamos con la que acaba con menos limpieza.", r`\min(14;\ 15) = 14`),
    ], "Ante un empate se prueban las dos opciones.")],
    [3, duda("pintura-j5", "¿Por qué empezar por J5 sale mejor?", [
      paso("Vemos que desde J5 el primer cambio cuesta 9.", r`s_{51} = 9`),
      paso("Y comprobamos que el resto de cambios son gratis.", r`0 + 0 + 0`),
    ], "Empezando por J5 se evita el cambio caro de 10 al final.")],
    [4, duda("pintura-hora", "¿Cómo sale las 18:00?", [
      paso("Sumamos duraciones y limpieza.", r`591 + 9 = 600 \text{ min}`),
      paso("Pasamos a horas y sumamos a las 8:00.", r`8 + 10 = 18`),
    ], "Diez horas desde las 8:00 acaba a las 18:00.")],
  ]),
  // ── Preparaciones con fórmula ──────────────────────────────────────────
  ejercicio(7, "formula", [
    [1, duda("formula-simetrica", "¿Por qué la matriz es simétrica?", [
      paso("Miramos la fórmula: usa el cociente del mayor entre el menor.", r`s_{ij} = s_{ji}`),
      paso("Comprobamos con J1 y J2.", r`s_{12} = s_{21} = 2`),
    ], "Pasar de i a j cuesta lo mismo que de j a i.")],
    [1, duda("formula-imposible", "¿Por qué un cambio de más de 30 es imposible?", [
      paso("Leemos el enunciado: ninguna preparación puede pasar de 30 minutos.", r`s_{ij} \le 30`),
      paso("Calculamos el cambio entre J3 y J5.", r`512 > 30`),
    ], "Esos dos trabajos no pueden ir seguidos.")],
    [2, duda("formula-falla", "¿Qué hacemos si la rama no puede seguir?", [
      paso("Vemos que el último trabajo no puede ir tras el penúltimo.", r`J_5 \to J_3 \text{ prohibido}`),
      paso("Descartamos esa secuencia.", r`\text{sin solución}`),
    ], "Una rama que acaba en un cambio prohibido no vale.")],
    [2, duda("formula-j3", "¿Cómo sale 11?", [
      paso("Sumamos las preparaciones de la secuencia.", r`2 + 1 + 4 + 4`),
      paso("Calculamos.", r`= 11`),
    ], "Es la menor preparación total que se encuentra.")],
    [2, duda("formula-ramas", "¿Por qué hay que probar todas las ramas?", [
      paso("Vemos que con empates hay más de un camino.", r`J_5:\ 25 \text{ o } 15`),
      paso("Comparamos todos con el mejor hasta ahora.", r`15 > 11`),
    ], "Hay que mirar todos los inicios y ramas antes de quedarse con uno.")],
    [3, duda("formula-cmax", "¿Por qué sumamos las duraciones?", [
      paso("Recordamos que en una máquina el makespan es trabajo más preparaciones.", r`C_{\max} = \sum t_i + \sum s`),
      paso("Calculamos.", r`38 + 11 = 49`),
    ], "La preparación es lo único que depende del orden.")],
  ]),
  // ── Flow shop con la central dominada ──────────────────────────────────
  ejercicio(8, "dominada", [
    [1, duda("dominada-formulas", "¿Cómo salen los tiempos de M3?", [
      paso("Aplicamos la fórmula del enunciado a cada trabajo.", r`M_3 = 4,3,2,1,0,\ldots`),
      paso("Vemos que J5 tiene 0: pasa por M3 sin ocuparla.", r`t_{5,3} = 0`),
    ], "Un tiempo 0 significa que no trabaja en esa máquina.")],
    [2, duda("dominada-que", "¿Qué significa que M2 esté dominada?", [
      paso("Comparamos el mayor tiempo de M2 con el menor de M1.", r`3 \le 3`),
      paso("Así vemos que M2 nunca frena a los trabajos: siempre está libre cuando llegan.", r`M_2 \text{ no es cuello}`),
    ], "Con la central dominada, Johnson con máquinas ficticias da el óptimo.")],
    [3, duda("dominada-ficticias", "¿Por qué sumamos M2 a los dos lados?", [
      paso("Construimos la primera ficticia con M1 y M2.", r`a = t_1 + t_2`),
      paso("Y formamos la segunda con M2 y M3.", r`b = t_2 + t_3`),
    ], "Así el tiempo de la central queda repartido entre las dos ficticias.")],
    [4, duda("dominada-johnson", "¿Por qué los de b mayor van detrás?", [
      paso("Ponemos delante los que tienen poco en la primera máquina.", r`a \le b:\ a \text{ creciente}`),
      paso("Dejamos al final los que tienen poco en la última.", r`a > b:\ b \text{ decreciente}`),
    ], "Johnson arranca rápido la segunda máquina y la deja acabar pronto.")],
    [5, duda("dominada-58", "¿Cómo sabemos que es 58?", [
      paso("Programamos la secuencia en las tres máquinas reales.", r`C_{i,k} = \max(C_{i-1,k};\ C_{i,k-1}) + t_{ik}`),
      paso("Leemos el fin del último en M3.", r`C_{\max} = 58`),
    ], "El makespan es el fin del último trabajo en la última máquina.")],
  ]),
  // ── CDS y Palmer ───────────────────────────────────────────────────────
  ejercicio(9, "cds", [
    [1, duda("cds-k1", "¿Qué máquinas usamos con k = 1?", [
      paso("Tomamos la primera para a y la última para b.", r`a = t_1;\ b = t_4`),
      paso("Aplicamos Johnson.", r`J_2 - J_4 - J_3 - J_1`),
    ], "Con k = 1 solo se miran la primera y la última máquina.")],
    [2, duda("cds-k2", "¿Cómo se forma la pareja con k = 2?", [
      paso("Sumamos las dos primeras máquinas para a.", r`a = t_1 + t_2`),
      paso("Y sumamos las dos últimas para b.", r`b = t_3 + t_4`),
    ], "Cada k añade una máquina más a cada lado.")],
    [3, duda("cds-k3", "¿Cuántas secuencias prueba CDS?", [
      paso("Contamos las parejas posibles con cuatro máquinas.", r`k = 1, 2, 3`),
      paso("Aquí vemos que las tres dan la misma secuencia.", r`m - 1 = 3`),
    ], "CDS prueba m − 1 secuencias y se queda con la mejor.")],
    [4, duda("cds-paso", "¿Qué pasa si un trabajo no usa una máquina?", [
      paso("Tomamos su tiempo como 0 en esa máquina.", r`t_{ik} = 0`),
      paso("Seguimos programando con la misma fórmula.", r`C_{i,k} = C_{i,k-1}`),
    ], "Pasa por ella sin ocuparla.")],
    [5, duda("cds-palmer", "¿Por qué Palmer usa pesos −3, −1, 1 y 3?", [
      paso("Damos peso negativo a las primeras máquinas y positivo a las últimas.", r`-3;\ -1;\ 1;\ 3`),
      paso("Ponemos delante los que crecen hacia el final.", r`I_i \text{ mayor primero}`),
    ], "Palmer adelanta los trabajos cortos al principio y largos al final.")],
  ]),
  // ── Job shop con ocho trabajos ─────────────────────────────────────────
  ejercicio(10, "jobshop8", [
    [1, duda("jobshop8-grupos", "¿Por qué agrupamos por rutas?", [
      paso("Vemos que hay trabajos que van de M1 a M2, otros al revés y otros de una sola máquina.", r`J^{12};\ J^{21};\ J^{1};\ J^{2}`),
      paso("Ordenamos cada grupo por separado y luego los unimos.", r`\text{Jackson}`),
    ], "Jackson reparte el taller en cuatro grupos según la ruta.")],
    [2, duda("jobshop8-m2", "¿Por qué en J²¹ M2 hace de primera máquina?", [
      paso("Miramos la ruta: esos trabajos empiezan en M2.", r`M_2 \to M_1`),
      paso("Aplicamos Johnson con M2 como a y M1 como b.", r`a = t_2;\ b = t_1`),
    ], "La primera máquina de Johnson es la que el trabajo visita primero.")],
    [3, duda("jobshop8-orden", "¿Por qué M1 hace primero J¹²?", [
      paso("Empezamos en M1 por los que luego tienen que ir a M2.", r`M_1:\ J^{12}`),
      paso("Así conseguimos que M2 reciba trabajo pronto y no se quede esperando.", r`M_2:\ J^{21} \text{ mientras}`),
    ], "Cada máquina empieza por los trabajos que alimentan a la otra.")],
    [4, duda("jobshop8-gantt", "¿Cuándo empieza cada operación?", [
      paso("Esperamos a que la máquina esté libre.", r`\text{fin anterior en la máquina}`),
      paso("Y esperamos a que el trabajo haya terminado su operación anterior.", r`\max(\text{máquina};\ \text{trabajo})`),
    ], "Una operación empieza en el máximo de las dos esperas.")],
    [5, duda("jobshop8-l", "¿Qué indica un L negativo?", [
      paso("Restamos la entrega al fin.", r`L_5 = 15 - 20 = -5`),
      paso("Vemos que acaba antes de su fecha.", r`L < 0 \Rightarrow \text{adelanto}`),
    ], "El retraso L es negativo cuando el trabajo llega antes.")],
    [6, duda("jobshop8-tmax", "¿Por qué el máximo de |L| no es la tardanza máxima?", [
      paso("Tomamos el valor absoluto: también cuentan los adelantos.", r`|-5| = 5`),
      paso("En la tardanza solo contamos los retrasos.", r`T_{\max} = 3`),
    ], "Son medidas distintas: una castiga adelantos y retrasos, la otra solo retrasos.")],
  ]),
  // ── Jackson con cinco trabajos ─────────────────────────────────────────
  ejercicio(11, "jackson5", [
    [1, duda("jackson5-vacio", "¿Qué significa J² vacío?", [
      paso("Buscamos trabajos que solo pasen por M2.", r`J^{2}`),
      paso("No encontramos ninguno.", r`J^{2}:\ \text{ninguno}`),
    ], "Un grupo vacío simplemente no aparece en la secuencia.")],
    [2, duda("jackson5-empate", "¿Qué hacemos con J1, que tiene 3 y 3?", [
      paso("Aplicamos Johnson: con a igual a b va al grupo de delante.", r`3 \le 3`),
      paso("Lo ponemos primero del grupo.", r`J_1 - J_4`),
    ], "Con empate da igual el grupo; se elige uno y se sigue.")],
    [3, duda("jackson5-unir", "¿Por qué J5 va entre J4 y J3 en M1?", [
      paso("Seguimos el orden de Jackson en M1: primero J¹², luego J¹, luego J²¹.", r`J^{12} - J^{1} - J^{21}`),
      paso("Colocamos J5, que solo usa M1, en medio.", r`J_1 - J_4 - J_5 - J_3 - J_2`),
    ], "Los de una sola máquina van entre los dos grupos de dos.")],
    [4, duda("jackson5-sin-parar", "¿Por qué el makespan es 9?", [
      paso("Sumamos todos los tiempos de M1.", r`\sum t_{i1} = 9`),
      paso("Vemos que M1 nunca se para.", r`C_{\max} = 9`),
    ], "Si una máquina trabaja sin pausas, el makespan es su carga.")],
  ]),
  // ── Método de los índices ──────────────────────────────────────────────
  ejercicio(12, "indices", [
    [1, duda("indices-coste", "¿Por qué sumamos la preparación al coste?", [
      paso("Multiplicamos las unidades por el coste de cada una.", r`n\,c_u`),
      paso("Sumamos una vez el coste de preparar la máquina para el lote.", r`+ c_s`),
    ], "El coste del lote incluye su preparación.")],
    [2, duda("indices-tiempo", "¿Para qué calculamos también los minutos?", [
      paso("Vemos que cada máquina tiene un límite de minutos.", r`M_1 \le 2000;\ M_2 \le 1500`),
      paso("Necesitamos los minutos para saber si la carga cabe.", r`\sum t \le \text{capacidad}`),
    ], "El coste decide dónde va cada lote; los minutos, si cabe.")],
    [3, duda("indices-indice", "¿Qué indica un índice de 1,29?", [
      paso("Dividimos el coste en M2 entre el menor coste de J1.", r`\tfrac{720}{560} = 1{,}29`),
      paso("Leemos que en M2 cuesta un 29 % más.", r`1{,}29 - 1 = 0{,}29`),
    ], "El índice mide cuánto más cara es cada máquina frente a la mejor.")],
    [4, duda("indices-pasa", "¿Por qué M1 se pasa?", [
      paso("Sumamos los minutos de sus cuatro pedidos.", r`506 + 831 + 410 + 488 = 2235`),
      paso("Comparamos con su capacidad.", r`2235 > 2000`),
    ], "Con cada pedido en su máquina más barata, M1 no da abasto.")],
    [5, duda("indices-mover", "¿Por qué movemos J1 y no otro?", [
      paso("Buscamos el pedido de M1 que menos encarece al cambiar.", r`1{,}29;\ 1{,}87;\ 1{,}32;\ 1{,}35`),
      paso("Elegimos el menor índice en M2.", r`J_1:\ 1{,}29`),
    ], "Se mueve el que menos sobrecoste produce.")],
    [6, duda("indices-devolver", "¿Por qué no devolvemos J1 a M1?", [
      paso("Vemos que ya salió de M1 por falta de sitio.", r`J_1 \in M_2`),
      paso("Comprobamos que, si volviera, M1 se pasaría otra vez.", r`1936 + 506 > 2000`),
    ], "Se mueve otro pedido para no deshacer lo anterior.")],
    [7, duda("indices-cmin", "¿Cómo sale 8390?", [
      paso("Tomamos el menor coste de cada pedido.", r`560 + 270 + 4055 + 1035 + 1520 + 950`),
      paso("Sumamos.", r`= 8390`),
    ], "Es el coste ideal, sin límite de capacidad.")],
    [8, duda("indices-sobrecoste", "¿Por qué dividimos entre 8390 y no entre 8620?", [
      paso("Medimos el sobrecoste respecto al coste ideal.", r`\tfrac{8620 - 8390}{8390}`),
      paso("Calculamos.", r`= 0{,}0274`),
    ], "El porcentaje dice cuánto encarece la falta de capacidad.")],
  ]),
];

import type { ExerciseDoubts } from "../doubts";
import { pcpDoubts, paso } from "./uni-pcp-comun";

/**
 * illi university; Planificación y Control de la Producción: dudas de alumno de cada ejercicio del cuaderno
 * `pcp8-ejercicios` (Tema 8, Excel y bases de datos; `ejercicios/uni-pcp/HojaApuntes.tsx`). Una entrada por
 * ejercicio, con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 *
 * En los textos (`say`) no se escribe el símbolo del dólar: el tutor lo lee como fórmula. Se dice «fijar la
 * columna» o «fijar la fila», y las referencias con dólar van solo en `tex`.
 */

const r = String.raw;
const { ejercicio, duda } = pcpDoubts("pcp8");

export const DUDAS_UNI_PCP8: ExerciseDoubts[] = [
  // ── Matriz de distancias ───────────────────────────────────────────────
  ejercicio(0, "manhattan", [
    [1, duda("manhattan-abs", "¿Por qué valor absoluto?", [
      paso("Restamos las coordenadas: el resultado puede salir negativo.", r`1 - 2 = -1`),
      paso("Como una distancia no es negativa, tomamos el valor absoluto.", r`|1 - 2| = 1`),
    ], "La distancia de Manhattan suma lo que se anda en horizontal y en vertical.")],
    [2, duda("manhattan-columna", "¿Por qué fijamos la columna y no la fila?", [
      paso("Al arrastrar a la derecha, queremos seguir leyendo la x del punto de la fila.", r`\text{\$B2}`),
      paso("Al bajar, sí queremos pasar al punto de la fila siguiente.", r`\text{\$B3}`),
    ], "Se fija lo que no debe moverse al arrastrar: aquí, la columna.")],
    [3, duda("manhattan-fila1", "¿Por qué fijamos la fila 1?", [
      paso("Leemos el nombre del punto de la columna en la cabecera, fila 1.", r`\text{F\$1}`),
      paso("Al bajar, queremos seguir leyendo esa cabecera.", r`\text{F\$1} \to \text{F\$1}`),
    ], "Al arrastrar a la derecha sí cambia la columna, y con ella el punto.")],
    [4, duda("manhattan-columna2", "¿Por qué la columna 2 de BUSCARV?", [
      paso("Miramos la tabla de datos: nombre, x, y.", r`\text{datos} = \text{(nombre; x; y)}`),
      paso("Pedimos la segunda columna para obtener la x.", r`2 \to x`),
    ], "Para la y pedimos la columna 3.")],
    [5, duda("manhattan-nombre", "¿Por qué «datos» no se mueve al arrastrar?", [
      paso("Vemos que «datos» es un nombre de rango.", r`\text{datos}`),
      paso("Recordamos que un nombre apunta siempre al mismo rango, como una referencia absoluta.", r`\text{datos} \to \text{mismo rango}`),
    ], "Los nombres de rango no cambian al copiar la fórmula.")],
    [6, duda("manhattan-ab", "¿Cómo sale 3?", [
      paso("Restamos las x y las y de A y B.", r`|1 - 2| + |1 - 3|`),
      paso("Sumamos.", r`1 + 2 = 3`),
    ], "Una en horizontal y dos en vertical.")],
    [6, duda("manhattan-simetrica", "¿Por qué la matriz es simétrica?", [
      paso("Comparamos la distancia de A a B con la de B a A.", r`|x_A - x_B| = |x_B - x_A|`),
      paso("Con el valor absoluto, vemos que el orden no importa.", r`d(A, B) = d(B, A)`),
    ], "Y la diagonal es 0 porque cada punto está a distancia 0 de sí mismo.")],
  ]),
  // ── Tablero de barcos ──────────────────────────────────────────────────
  ejercicio(1, "barcos", [
    [1, duda("barcos-clave", "¿Por qué unimos columna y fila?", [
      paso("Vemos que BUSCARV solo busca un valor en la primera columna.", r`\text{BUSCARV(clave; ...)}`),
      paso("Unimos las dos coordenadas en un texto para tener una clave única.", r`\text{"B"} \& \text{"2"} = \text{"B2"}`),
    ], "Cada casilla del tablero queda identificada por un texto.")],
    [2, duda("barcos-fijar", "¿Por qué fijamos la fila 2 y la columna F?", [
      paso("Leemos la letra de la casilla en la fila 2, arriba del tablero.", r`\text{G\$2}`),
      paso("Y leemos el número en la columna F, a la izquierda.", r`\text{\$F3}`),
    ], "Al arrastrar por el tablero, esas cabeceras no deben moverse.")],
    [3, duda("barcos-absoluta", "¿Por qué la lista va con referencia absoluta?", [
      paso("Vemos que la lista de barcos está siempre en el mismo sitio.", r`\text{\$A\$3:\$D\$22}`),
      paso("Si no la fijamos, al arrastrar se desplazaría.", r`\text{A4:D23}`),
    ], "La tabla donde se busca nunca debe moverse.")],
    [4, duda("barcos-error", "¿Por qué sale error donde no hay barco?", [
      paso("Buscamos una clave que no está en la lista.", r`\text{"C5": no está}`),
      paso("BUSCARV devuelve error, y con SI.ERROR lo cambiamos por texto vacío.", r`\text{SI.ERROR(...; "")}`),
    ], "Así el tablero muestra solo las casillas con barco.")],
    [5, duda("barcos-mueve", "¿Por qué la fórmula es distinta en cada casilla?", [
      paso("Copiamos la fórmula de G3 a H4: una columna a la derecha y una fila abajo.", r`\text{G3} \to \text{H4}`),
      paso("Vemos que la parte sin fijar se mueve: G pasa a H y la fila 3 pasa a la 4.", r`\text{G\$2\&\$F3} \to \text{H\$2\&\$F4}`),
    ], "Así cada casilla arma la clave de su propia columna y su propia fila.")],
    [6, duda("barcos-formato", "¿Por qué la fórmula del formato se escribe para G3?", [
      paso("Seleccionamos el tablero empezando por G3.", r`\text{G3:P12}`),
      paso("Escribimos la fórmula para la primera celda y Excel la adapta a las demás.", r`\text{=G3<>""}`),
    ], "El formato condicional con fórmula funciona como si se arrastrara.")],
  ]),
  // ── Letra del DNI ──────────────────────────────────────────────────────
  ejercicio(2, "dni", [
    [1, duda("dni-resto", "¿Por qué el resto es n − 23 · cociente?", [
      paso("Escribimos la división entera.", r`n = 23 \cdot q + \text{resto}`),
      paso("Despejamos el resto.", r`\text{resto} = n - 23 \cdot q`),
    ], "Es la definición de resto de la división entera.")],
    [2, duda("dni-redondear", "¿Por qué REDONDEAR.MENOS?", [
      paso("Dividimos y obtenemos un número con decimales.", r`\tfrac{n}{23}`),
      paso("Con REDONDEAR.MENOS y 0 decimales quitamos los decimales hacia abajo.", r`2\,048\,845{,}\ldots \to 2\,048\,845`),
    ], "Así se obtiene el cociente entero.")],
    [3, duda("dni-buscar", "¿Por qué la columna 2?", [
      paso("Miramos la tabla: resto en la primera columna y letra en la segunda.", r`\text{(resto; letra)}`),
      paso("Pedimos la segunda para obtener la letra.", r`2 \to \text{letra}`),
    ], "La búsqueda exacta (0) encuentra el resto en la tabla.")],
    [4, duda("dni-cuenta", "¿Cómo sale 21?", [
      paso("Multiplicamos el cociente entero por 23.", r`23 \cdot 2\,048\,845 = 47\,123\,435`),
      paso("Restamos al número.", r`47\,123\,456 - 47\,123\,435 = 21`),
    ], "El resto siempre está entre 0 y 22.")],
    [4, duda("dni-k", "¿Por qué 21 es la K?", [
      paso("Buscamos el 21 en la tabla de letras.", r`21`),
      paso("Leemos la letra de su fila.", r`K`),
    ], "Cada resto tiene asignada una letra fija.")],
  ]),
  // ── Simulación de un perecedero ────────────────────────────────────────
  ejercicio(3, "simulacion", [
    [1, duda("simulacion-tramos", "¿Por qué el límite inferior es la acumulada anterior?", [
      paso("Repartimos el intervalo de 0 a 1 en tramos del tamaño de cada probabilidad.", r`0{,}10;\ 0{,}45;\ 0{,}30;\ 0{,}15`),
      paso("Empezamos cada tramo donde acaba el anterior.", r`0;\ 0{,}10;\ 0{,}55;\ 0{,}85`),
    ], "Un aleatorio entre 0 y 1 cae en cada tramo con su probabilidad.")],
    [2, duda("simulacion-aprox", "¿Por qué la búsqueda aproximada?", [
      paso("Vemos que el aleatorio casi nunca coincide con un límite.", r`0{,}63`),
      paso("Con el 1 final buscamos el mayor límite que no lo supera.", r`0{,}55 \le 0{,}63 \Rightarrow \text{su demanda}`),
    ], "La búsqueda aproximada encuentra el tramo en que cae el aleatorio.")],
    [3, duda("simulacion-min", "¿Por qué el mínimo?", [
      paso("Si piden menos de lo fabricado, vendemos lo pedido.", r`\min(D;\ Q) = D`),
      paso("Si piden más, solo vendemos lo fabricado.", r`\min(D;\ Q) = Q`),
    ], "Lo vendido es el menor entre demanda y producción.")],
    [4, duda("simulacion-absoluta", "¿Por qué los datos van fijos?", [
      paso("Arrastramos la fórmula hacia abajo, una fila por periodo.", r`\text{I5} \to \text{I6}`),
      paso("Vemos que los precios y costes están siempre en las mismas celdas.", r`\text{\$B\$1;\ \$B\$2;\ \ldots}`),
    ], "Solo cambian las celdas del periodo; los datos se fijan.")],
    [5, duda("simulacion-48000", "¿De dónde salen los 15 000 de desecho?", [
      paso("Restamos lo vendido a lo fabricado.", r`40\,000 - 10\,000 = 30\,000`),
      paso("Multiplicamos por el coste de desechar.", r`30\,000 \cdot 0{,}5 = 15\,000`),
    ], "Lo que no se vende se tira y cuesta.")],
    [6, duda("simulacion-todo", "¿Por qué con 40 000 o más el beneficio es el mismo?", [
      paso("Vemos que solo podemos vender lo fabricado.", r`\min(D;\ 40\,000) = 40\,000`),
      paso("Por eso comprobamos que los ingresos y los costes ya no cambian.", r`57\,000`),
    ], "Pasada la producción, más demanda no da más beneficio.")],
    [6, duda("simulacion-045", "¿Por qué las dos demandas altas suman 0,45?", [
      paso("Vemos que las dos dan el mismo beneficio.", r`57\,000`),
      paso("Sumamos sus probabilidades.", r`0{,}30 + 0{,}15 = 0{,}45`),
    ], "Se pueden juntar porque su resultado es el mismo.")],
    [6, duda("simulacion-media", "¿Por qué la simulación no da justo 15 000?", [
      paso("Vemos que cada réplica usa aleatorios distintos.", r`\text{ALEATORIO()}`),
      paso("Con muchas réplicas, vemos que la media se acerca al valor esperado.", r`\bar B \to 15\,000`),
    ], "Con pocas réplicas la media puede alejarse bastante.")],
  ]),
  // ── Primera y segunda forma normal ─────────────────────────────────────
  ejercicio(4, "formas", [
    [1, duda("formas-parcial", "¿Qué es depender de una parte de la clave?", [
      paso("Vemos que la clave tiene dos campos: empleado y proyecto.", r`\text{(DNI; Num)}`),
      paso("Comprobamos que el nombre del empleado ya queda fijado con su DNI.", r`\text{DNI} \to \text{Nombre}`),
    ], "Un dato que depende de solo una parte de la clave se repite en muchas filas.")],
    [1, duda("formas-2fn", "¿Por qué las horas sí necesitan toda la clave?", [
      paso("Vemos que un empleado trabaja horas distintas en cada proyecto.", r`\text{(DNI; Num)} \to \text{Horas}`),
      paso("Necesitamos los dos para saber de qué horas hablamos.", r`\text{clave entera}`),
    ], "Solo lo que depende de la clave entera puede quedarse en esa tabla.")],
    [2, duda("formas-tres", "¿Por qué tres tablas?", [
      paso("Llevamos los datos del empleado a su tabla y los del proyecto a la suya.", r`\text{Empleados;\ Proyectos}`),
      paso("Dejamos en la tercera solo lo que necesita las dos partes.", r`\text{Horas}`),
    ], "Cada dato queda guardado una sola vez.")],
    [3, duda("formas-1fn", "¿Qué tiene de malo un campo con varios valores?", [
      paso("Vemos que en una celda hay varios teléfonos.", r`\text{"600...; 611..."}`),
      paso("Así no podemos buscar ni filtrar por un teléfono concreto.", r`\text{1FN}`),
    ], "La 1FN exige un solo valor por celda.")],
    [4, duda("formas-nueva", "¿Por qué una fila por valor?", [
      paso("Creamos una tabla con el DNI y un teléfono.", r`\text{(DNI; Telefono)}`),
      paso("Ponemos una fila por cada teléfono del empleado.", r`\text{2 teléfonos} \to \text{2 filas}`),
    ], "Así cada celda vuelve a tener un solo valor.")],
    [4, duda("formas-horas", "¿Por qué las horas van con el proyecto?", [
      paso("Vemos que las horas son de un empleado en un proyecto.", r`\text{(DNI; Num)}`),
      paso("Las guardamos en la misma tabla que el proyecto.", r`\text{Horas (DNI; Num; Horas)}`),
    ], "Si fueran aparte, perderíamos a qué proyecto corresponde cada hora.")],
  ]),
  // ── Tercera forma normal ───────────────────────────────────────────────
  ejercicio(5, "incidencias", [
    [1, duda("incidencias-tablas", "¿Cómo sabemos cuántas tablas hacer?", [
      paso("Buscamos de qué cosas se guardan datos.", r`\text{clientes; operarios; incidencias}`),
      paso("Hacemos una tabla por cada una.", r`3 \text{ tablas}`),
    ], "Cada entidad tiene su tabla.")],
    [1, duda("incidencias-codigo", "¿Por qué un código y no el nombre?", [
      paso("Vemos que dos clientes pueden llamarse igual.", r`\text{nombre repetido}`),
      paso("Añadimos un código que no se repite.", r`\text{PK}`),
    ], "La clave primaria identifica cada fila sin repetirse.")],
    [1, duda("incidencias-fk", "¿Por qué guardamos el código y no el nombre del cliente?", [
      paso("Si guardamos el nombre, lo repetimos en cada incidencia.", r`\text{nombre} \times N`),
      paso("Con el código lo buscamos en su tabla cuando hace falta.", r`\text{FK}`),
    ], "Así un cambio de nombre se hace en un solo sitio.")],
    [2, duda("incidencias-1n", "¿Por qué uno a varios?", [
      paso("Vemos que un cliente puede tener muchas incidencias.", r`1 \to N`),
      paso("Pero comprobamos que cada incidencia es de un solo cliente.", r`N \to 1`),
    ], "La clave ajena va siempre en el lado de los varios.")],
  ]),
  // ── Consulta de totales ────────────────────────────────────────────────
  ejercicio(6, "consulta", [
    [1, duda("consulta-tablas", "¿Por qué tres tablas?", [
      paso("Buscamos dónde está cada campo que usamos.", r`\text{Fabricante; Importe; Zona}`),
      paso("Añadimos todas las tablas que los contienen.", r`\text{Ventas; Artículos; Vendedores}`),
    ], "Una consulta necesita todas las tablas de sus campos.")],
    [2, duda("consulta-agrupar", "¿Qué hace Agrupar por?", [
      paso("Juntamos en una fila todas las ventas con el mismo fabricante y artículo.", r`\text{una fila por grupo}`),
      paso("Ordenamos cada campo como pide el enunciado.", r`\text{asc.;\ desc.}`),
    ], "Agrupar por es lo que hace que la consulta sea de totales.")],
    [2, duda("consulta-promedio", "¿Por qué Promedio y no Suma?", [
      paso("Leemos lo que pide: el importe medio.", r`\text{medio}`),
      paso("Elegimos Promedio en la fila de total.", r`\text{Promedio}`),
    ], "Suma daría el total, no la media.")],
    [2, duda("consulta-como", "¿Qué significa «?u*»?", [
      paso("Usamos ? para cualquier letra en la primera posición.", r`\text{?}`),
      paso("Después exigimos una u y con * aceptamos lo que siga.", r`\text{u*}`),
    ], "Encuentra nombres como «Luis» o «Juana».")],
    [2, duda("consulta-parametro", "¿Por qué el criterio va entre corchetes?", [
      paso("Escribimos entre corchetes un texto que no es un campo.", r`\text{[Introduzca la zona]}`),
      paso("Al abrir la consulta, Access nos lo pregunta.", r`\text{parámetro}`),
    ], "Así la misma consulta sirve para cualquier zona.")],
  ]),
];

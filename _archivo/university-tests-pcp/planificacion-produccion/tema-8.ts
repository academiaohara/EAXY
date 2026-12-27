import type { TestQuestion } from "../types";
import { reorder } from "./tema-7";

const r = String.raw;

/** Posición final de la respuesta correcta en cada pregunta, para que no quede siempre en el mismo sitio. */
const TARGET: (0 | 1 | 2 | 3)[] = [
  2, 0, 3, 1, 0, 2, 3, 1, 3, 0, 2, 1, 0, 3, 1, 2, 3,
];

/** Tema 8. Excel y bases de datos. Preguntas propias sobre la teoría del tema, como las cuestiones cortas de examen. */
export const TEMA_8_RAW: TestQuestion[] = [
  {
    id: "p8-mixta",
    lesson: "referencias-arrastre",
    q: "En $\\text{C3}$ se multiplican las horas de la columna B por la tarifa de la fila 2, y la fórmula se arrastra a toda la tabla. ¿Cómo se escribe?",
    options: [
      "Con $\\text{=\\textdollar B3*C\\textdollar 2}$",
      "Con $\\text{=B\\textdollar 3*\\textdollar C2}$",
      "Con $\\text{=\\textdollar B\\textdollar 3*\\textdollar C\\textdollar 2}$",
      "Con $\\text{=B3*C2}$",
    ],
    answer: 0,
    steps: [
      {
        say: "Las horas están siempre en la columna B, pero cada fila tiene las suyas: se fija solo la columna.",
        tex: r`\text{\$B3}`,
      },
      {
        say: "La tarifa está siempre en la fila 2, pero cada columna tiene la suya: se fija solo la fila.",
        tex: r`\text{C\$2}`,
      },
    ],
  },
  {
    id: "p8-relativa",
    lesson: "referencias-arrastre",
    q: "La celda $\\text{B1}$ tiene $\\text{=A1+1}$. Se copia en $\\text{C3}$. ¿Qué fórmula queda?",
    options: [
      "Queda $\\text{=B3+1}$",
      "Queda $\\text{=A1+1}$",
      "Queda $\\text{=A3+1}$",
      "Queda $\\text{=B1+1}$",
    ],
    answer: 0,
    steps: [
      {
        say: "La copia está dos filas más abajo y una columna más a la derecha que el original.",
      },
      {
        say: "Una referencia relativa se mueve lo mismo:",
        tex: r`\text{A1} \to \text{B3}`,
      },
    ],
  },
  {
    id: "p8-nombre",
    lesson: "referencias-arrastre",
    q: "Una fórmula usa el rango con nombre «datos». ¿Qué le pasa al nombre al arrastrar la fórmula?",
    options: [
      "Sigue señalando el mismo rango",
      "Se desplaza como una referencia relativa",
      "Se desplaza solo hacia abajo",
      "Deja de funcionar en la copia",
    ],
    answer: 0,
    steps: [
      { say: "Un nombre equivale a una referencia absoluta del rango." },
      {
        say: "Por eso es cómodo para las tablas de búsqueda: no hace falta poner dólares.",
      },
    ],
  },
  {
    id: "p8-exacta",
    lesson: "buscar-en-tabla",
    q: "¿Qué pide el último argumento, $0$, de una función BUSCARV?",
    options: [
      "Que busque el valor exacto",
      "Que busque el tramo del valor",
      "Que devuelva la primera columna",
      "Que empiece por la última fila",
    ],
    answer: 0,
    steps: [
      {
        say: "Con 0 la búsqueda es exacta: si el valor no está en la primera columna, da error.",
      },
      {
        say: "Con 1 es aproximada y sirve para tramos, con la primera columna ordenada.",
      },
    ],
  },
  {
    id: "p8-tramo",
    lesson: "buscar-en-tabla",
    q: "Una tabla de descuentos tiene los límites $0$; $500$; $1000$; $2000$ € y los descuentos $0$; $5$; $8$; $12\\ \\%$. ¿Qué devuelve la búsqueda aproximada para una compra de $2000$ €?",
    options: ["$12\\ \\%$", "$8\\ \\%$", "$5\\ \\%$", "$0\\ \\%$"],
    answer: 0,
    steps: [
      {
        say: "La búsqueda aproximada se queda con el último límite que no pasa del valor.",
      },
      {
        say: "El límite 2000 no pasa de 2000: la compra entra en el último tramo, el del 12 %.",
      },
    ],
  },
  {
    id: "p8-indice",
    lesson: "buscar-en-tabla",
    q: "¿Qué permite INDICE con COINCIDIR que no permite BUSCARV?",
    options: [
      "Devolver una columna a la izquierda",
      "Devolver un dato sin tabla",
      "Devolver datos de otro libro",
      "Devolver varias columnas a la vez",
    ],
    answer: 0,
    steps: [
      {
        say: "BUSCARV busca en la primera columna y solo devuelve columnas a su derecha.",
      },
      {
        say: "COINCIDIR da la posición del valor en cualquier columna, e INDICE toma esa posición de cualquier otra.",
      },
    ],
  },
  {
    id: "p8-sierror",
    lesson: "texto-control",
    q: 'Una búsqueda no encuentra el valor. ¿Qué muestra la celda si la fórmula es $\\text{SI.ERROR(BUSCARV(...);"")}$?',
    options: [
      "Una celda vacía",
      "Un cero",
      "El error #N/A",
      "El valor más cercano",
    ],
    answer: 0,
    steps: [
      { say: "Sin SI.ERROR, BUSCARV daría el error #N/A." },
      {
        say: "SI.ERROR cambia el error por su segundo argumento, un texto vacío: la celda se ve vacía.",
      },
    ],
  },
  {
    id: "p8-resto",
    lesson: "texto-control",
    q: "¿Qué da $100 - 23 \\cdot \\text{REDONDEAR.MENOS}(100/23;\\ 0)$?",
    options: ["$8$", "$4$", "$15$", "$4{,}35$"],
    answer: 0,
    steps: [
      {
        say: "El cociente entero de 100 entre 23 es 4:",
        tex: r`100/23 = 4{,}35 \to 4`,
      },
      { say: "Es el resto de la división:", tex: r`100 - 23 \cdot 4 = 8` },
    ],
  },
  {
    id: "p8-extrae",
    lesson: "texto-control",
    q: "¿Por qué se pone VALOR delante de EXTRAE al sacar los dígitos de un código?",
    options: [
      "Porque EXTRAE devuelve texto",
      "Porque EXTRAE devuelve una fecha",
      "Porque EXTRAE devuelve un error",
      "Porque EXTRAE devuelve el código entero",
    ],
    answer: 0,
    steps: [
      {
        say: "EXTRAE saca caracteres de un texto, y lo que devuelve también es texto, aunque sea un dígito.",
      },
      {
        say: "VALOR lo pasa a número para poder multiplicarlo por su peso y sumarlo.",
      },
    ],
  },
  {
    id: "p8-limites",
    lesson: "simular-aleatorios",
    q: "La demanda es $100$ con probabilidad $0{,}2$; $200$ con $0{,}5$; y $300$ con $0{,}3$. ¿Qué límites inferiores van en la tabla de búsqueda?",
    options: [
      "$0$; $0{,}2$; $0{,}7$",
      "$0{,}2$; $0{,}7$; $1$",
      "$0{,}2$; $0{,}5$; $0{,}3$",
      "$0$; $0{,}5$; $0{,}8$",
    ],
    answer: 0,
    steps: [
      {
        say: "Cada tramo empieza donde acaba el anterior: el límite inferior es la probabilidad acumulada de las demandas anteriores.",
      },
      { say: "Con los datos:", tex: r`0;\ 0{,}2;\ 0{,}2 + 0{,}5 = 0{,}7` },
    ],
  },
  {
    id: "p8-replicas",
    lesson: "simular-aleatorios",
    q: "Con $25$ réplicas, el intervalo al $95\\ \\%$ del beneficio medio es de $\\pm 4000$ €. ¿Cuántas réplicas hacen falta para $\\pm 2000$ €?",
    options: [
      "$100$ réplicas",
      "$50$ réplicas",
      "$200$ réplicas",
      "$75$ réplicas",
    ],
    answer: 0,
    steps: [
      {
        say: "El ancho del intervalo baja con la raíz del número de réplicas:",
        tex: r`\pm 1{,}96\,\tfrac{s}{\sqrt{n}}`,
      },
      {
        say: "Para la mitad de ancho hacen falta cuatro veces más réplicas:",
        tex: r`4 \cdot 25 = 100`,
      },
    ],
  },
  {
    id: "p8-inferior",
    lesson: "simular-aleatorios",
    q: "¿Por qué la tabla de la búsqueda aproximada lleva el límite inferior de cada tramo?",
    options: [
      "Porque se queda con el último que no pasa de r",
      "Porque se queda con el primero que pasa de r",
      "Porque se queda con el más cercano a r",
      "Porque se queda con el valor exacto de r",
    ],
    answer: 0,
    steps: [
      {
        say: "La búsqueda aproximada recorre la primera columna y se para en el último valor que no pasa del buscado.",
      },
      {
        say: "Si cada fila lleva el inicio de su tramo, esa fila es justo el tramo donde cae r.",
      },
    ],
  },
  {
    id: "p8-ajena",
    lesson: "tablas-normalizacion",
    q: "¿Qué es una clave ajena?",
    options: [
      "Un campo con la clave de otra tabla",
      "Un campo que identifica cada fila",
      "Un campo que no admite repetidos",
      "Un campo calculado a partir de otros",
    ],
    answer: 0,
    steps: [
      {
        say: "La clave primaria identifica cada fila de su tabla y no se repite.",
      },
      {
        say: "La clave ajena guarda la clave primaria de otra tabla: así se relacionan, por ejemplo, una incidencia y su cliente.",
      },
    ],
  },
  {
    id: "p8-segunda",
    lesson: "tablas-normalizacion",
    q: "Una tabla tiene clave (Pedido; Producto) y los campos Cantidad y Nombre_producto. ¿Qué forma normal incumple?",
    options: ["La segunda", "La primera", "La tercera", "Ninguna"],
    answer: 0,
    steps: [
      { say: "Cada campo tiene un solo valor, así que cumple la primera." },
      {
        say: "El nombre del producto depende solo del producto, una parte de la clave: incumple la segunda.",
      },
    ],
  },
  {
    id: "p8-tercera",
    lesson: "tablas-normalizacion",
    q: "La tabla Empleados tiene clave DNI y los campos Nombre, Id_dept y Nombre_dept. ¿Qué hay que hacer para que cumpla la tercera forma normal?",
    options: [
      "Sacar Nombre_dept a una tabla de departamentos",
      "Sacar Nombre a una tabla de nombres",
      "Poner Id_dept como parte de la clave",
      "Juntar Nombre y Nombre_dept en un campo",
    ],
    answer: 0,
    steps: [
      {
        say: "El nombre del departamento no depende del DNI sino del código del departamento, que no es clave.",
      },
      {
        say: "Se lleva a una tabla de departamentos cuya clave es ese código, que en Empleados queda como clave ajena.",
      },
    ],
  },
  {
    id: "p8-donde",
    lesson: "consultas-access",
    q: "En una consulta de totales, ¿para qué se pone «Donde» en la fila Total de un campo?",
    options: [
      "Para filtrar sin agrupar ni mostrar el campo",
      "Para agrupar las filas por ese campo",
      "Para sumar los valores de ese campo",
      "Para ordenar el resultado por ese campo",
    ],
    answer: 0,
    steps: [
      {
        say: "«Agrupar por» hace una fila por cada valor, y Suma, Promedio o Cuenta resumen cada grupo.",
      },
      {
        say: "«Donde» solo aplica el criterio de ese campo: no forma grupos y no se muestra.",
      },
    ],
  },
  {
    id: "p8-comodin",
    lesson: "consultas-access",
    q: '¿Qué nombres encuentra el criterio Como "?u*"?',
    options: [
      "Los que tienen la u como segunda letra",
      "Los que empiezan por la letra u",
      "Los que acaban en la letra u",
      "Los que tienen una u en cualquier sitio",
    ],
    answer: 0,
    steps: [
      {
        say: "El signo ? vale por un solo carácter, cualquiera: la primera letra.",
      },
      {
        say: "Después tiene que ir la u, y el asterisco admite cualquier final.",
      },
    ],
  },
];

/** Preguntas con la correcta en su sitio definitivo. */
export const TEMA_8_TARGET = TARGET;
export const TEMA_8: TestQuestion[] = TEMA_8_RAW.map((q, i) => ({
  ...q,
  options: reorder(q.options, q.answer, TARGET[i]!),
  answer: TARGET[i]!,
}));

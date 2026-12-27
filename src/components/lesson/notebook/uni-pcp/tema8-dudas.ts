import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las lecciones del Tema 8 (Excel y bases de datos), una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];

const CALC: NotebookDoubt = {
  id: "donde-numeros",
  label: "¿Dónde están los problemas?",
  message:
    "En los ejercicios del tema: allí se resuelven paso a paso problemas de repaso de este tipo.",
};

const PUNTO_COMA: NotebookDoubt = {
  id: "punto-y-coma",
  label: "¿Coma o punto y coma entre argumentos?",
  message:
    "Con la configuración en español los argumentos se separan con «;», porque la coma es la de los decimales.",
};

export const H01_DOUBTS: Pages = [
  [
    {
      id: "que-se-mueve",
      label: "¿Qué se mueve exactamente?",
      message:
        "La distancia: una referencia relativa apunta siempre a la celda que está igual de lejos de la fórmula. Al bajar una fila, todo baja una fila.",
    },
  ],
  [
    {
      id: "tecla-f4",
      label: "¿Hay un atajo para poner los dólares?",
      message:
        "Con el cursor sobre la referencia, F4 recorre los cuatro modos: sin dólares; con los dos; solo delante del número; solo delante de la letra.",
    },
    {
      id: "cual-mixta",
      label: "¿Cómo sé cuál de las mixtas?",
      message:
        "Pregúntate qué no debe cambiar al arrastrar. Si la referencia debe quedarse en su columna, el dólar va delante de la letra; si en su fila, delante del número.",
    },
  ],
  [
    {
      id: "nombre-absoluto",
      label: "¿Un nombre se mueve al arrastrar?",
      message:
        "No: un nombre como «datos» equivale a una referencia absoluta. Por eso es cómodo para las tablas de búsqueda.",
    },
  ],
  [CALC],
  [
    {
      id: "como-se-cambia",
      label: "¿Cómo cambio una referencia?",
      message:
        "Pulsa la referencia en la barra de fórmulas: cada pulsación pasa al modo siguiente, como F4. La tabla se rehace al momento.",
    },
    {
      id: "celdas-rojas",
      label: "¿Qué son las celdas rojas?",
      message:
        "Las que no dan horas por tarifa: la fórmula copiada ahí apunta a una celda que no toca.",
    },
  ],
];

export const H02_DOUBTS: Pages = [
  [
    PUNTO_COMA,
    {
      id: "primera-columna",
      label: "¿Busca en cualquier columna?",
      message:
        "No: BUSCARV busca siempre en la primera columna de la tabla y devuelve el dato de la columna que se le indique, contando desde 1.",
    },
  ],
  [
    {
      id: "ordenada",
      label: "¿Por qué tiene que estar ordenada?",
      message:
        "La búsqueda aproximada recorre la primera columna de arriba abajo y se para en el último valor que no pasa del buscado. Si no está ordenada, se para mal.",
    },
  ],
  [
    {
      id: "por-que-indice",
      label: "¿Para qué INDICE y COINCIDIR si existe BUSCARV?",
      message:
        "Porque buscan en cualquier columna y devuelven de cualquier otra, también a la izquierda. BUSCARV solo devuelve columnas a la derecha de la primera.",
    },
  ],
  [CALC],
];

export const H03_DOUBTS: Pages = [
  [
    {
      id: "f9",
      label: "¿Por qué cambian los números?",
      message:
        "ALEATORIO() se recalcula cada vez que cambia algo en la hoja o se pulsa F9. Cada recálculo es una simulación nueva.",
    },
  ],
  [
    {
      id: "limite-inferior",
      label: "¿Por qué el límite inferior y no el superior?",
      message:
        "Porque la búsqueda aproximada devuelve la fila del último límite que no pasa de r. Con los límites inferiores, cada tramo empieza donde acaba el anterior.",
    },
  ],
  [
    {
      id: "cuantas-replicas",
      label: "¿Cuántas réplicas hacen falta?",
      message:
        "Las que estrechen el intervalo lo suficiente: su ancho baja con la raíz del número de réplicas. Para la mitad de ancho, cuatro veces más.",
    },
  ],
  [CALC],
  [
    {
      id: "como-se-cambia",
      label: "¿Cómo muevo los límites?",
      message:
        "Con «−» y «+» bajo cada tramo. Cada pulsación mueve su límite inferior 0,05, sin pasar a los tramos vecinos.",
    },
  ],
];

export const H04_DOUBTS: Pages = [
  [
    {
      id: "texto-numero",
      label: "¿Por qué hace falta VALOR?",
      message:
        "EXTRAE devuelve texto, aunque sea un dígito. Para sumarlo o multiplicarlo con seguridad se pasa a número con VALOR.",
    },
  ],
  [
    {
      id: "redondear-menos",
      label: "¿Por qué REDONDEAR.MENOS y no REDONDEAR?",
      message:
        "Porque hace falta el cociente entero, sin redondear hacia arriba. Con REDONDEAR, 26/23 daría 1 pero 35/23 daría 2, y el resto saldría negativo.",
    },
  ],
  [
    {
      id: "comillas",
      label: "¿Qué son las comillas vacías?",
      message:
        "Un texto sin nada: la celda se ve vacía. Es lo que se pone cuando no hay nada que mostrar.",
    },
  ],
  [CALC],
];

export const H05_DOUBTS: Pages = [
  [
    {
      id: "pk-compuesta",
      label: "¿La clave puede tener varios campos?",
      message:
        "Sí: es una clave compuesta. Ninguno de sus campos identifica la fila por sí solo, pero juntos sí.",
    },
  ],
  [
    {
      id: "atomico",
      label: "¿Qué es un valor atómico?",
      message:
        "Uno solo en cada celda. Una lista de teléfonos en un mismo campo no lo es.",
    },
  ],
  [
    {
      id: "transitiva",
      label: "¿Qué es una dependencia transitiva?",
      message:
        "Un campo que depende de la clave a través de otro campo que no es clave: la clave da el departamento y el departamento da su nombre.",
    },
  ],
  [CALC],
  [
    {
      id: "como-se-marca",
      label: "¿Cómo marco un campo?",
      message:
        "Pulsándolo en la tabla del dibujo: se pone en rojo. Otra pulsación lo desmarca.",
    },
  ],
];

export const H06_DOUBTS: Pages = [
  [
    {
      id: "relaciones",
      label: "¿Hay que unir las tablas a mano?",
      message:
        "Si las relaciones están definidas, Access une las tablas al añadirlas. Si no, se arrastra el campo de una al de la otra.",
    },
  ],
  [
    {
      id: "donde",
      label: "¿Qué diferencia hay entre Donde y Agrupar por?",
      message:
        "Con «Donde» el campo solo filtra y no se muestra. Con «Agrupar por» se muestra y además forma grupos.",
    },
  ],
  [
    {
      id: "comodines",
      label: "¿Qué comodines hay?",
      message:
        "«*» vale por cualquier número de caracteres, «?» por uno solo, «#» por un dígito, y [!a] por un carácter que no sea a.",
    },
  ],
  [CALC],
  [
    {
      id: "como-se-cambia",
      label: "¿Cómo cambio un total?",
      message:
        "Pulsa la casilla amarilla de la fila Total: cada pulsación pasa a la opción siguiente.",
    },
  ],
];

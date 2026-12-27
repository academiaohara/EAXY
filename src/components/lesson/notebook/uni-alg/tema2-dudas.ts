import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 7 lecciones del Tema 2 de Álgebra Lineal, una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];

export const B01_DOUBTS: Pages = [
  [
    {
      id: "orden-indices",
      label: "¿En $a_{ij}$, cuál es la fila y cuál la columna?",
      message: "Primero la fila y después la columna: a₂₃ está en la fila 2 y la columna 3.",
      detail: ["Lo mismo con el tamaño: m × n son m filas y n columnas."],
    },
    {
      id: "simetrica-cuadrada",
      label: "¿Puede ser simétrica una matriz que no es cuadrada?",
      message: "No: su traspuesta tiene otro tamaño, así que no pueden ser iguales.",
      detail: ["Una 2 × 3 tiene traspuesta 3 × 2."],
    },
  ],
  [
    {
      id: "por-que-no-conmuta",
      label: "¿Por qué $AB$ no es igual a $BA$?",
      message: "Porque fila por columna no es simétrico: en AB se usan las filas de A, y en BA, las de B.",
      detail: ["Incluso con matrices cuadradas suele salir distinto; a veces uno de los dos productos ni existe."],
    },
    {
      id: "tamano-producto",
      label: "¿Cómo sé el tamaño del resultado?",
      message: "Se quitan los dos números del centro: (2 × 3)(3 × 2) da 2 × 2.",
      detail: ["Los del centro tienen que coincidir para que el producto exista."],
    },
  ],
  [
    {
      id: "columna-imagen",
      label: "¿Por qué la primera columna es la imagen de $e_1$?",
      message: "Al multiplicar A por (1; 0), cada fila de A se queda solo con su primer número: sale la primera columna.",
      detail: ["Con (0; 1) se queda el segundo número de cada fila: la segunda columna."],
    },
  ],
  [
    {
      id: "fila-por-columna",
      label: "¿Cómo sale el 9 de BA?",
      message: "Es la fila 2 de B, (2 5), por la columna 1 de A, (2; 1): 2·2 + 5·1 = 9.",
      detail: ["Cada casilla del resultado es una fila de la primera por una columna de la segunda."],
    },
  ],
  [
    {
      id: "reto-cambiadas",
      label: "¿Por qué no vale si cambio las columnas?",
      message: "El paralelogramo es el mismo, pero la matriz no: e₁ iría a (1; 2) y no a (2; 1).",
      detail: ["Cambiar las columnas cambia la matriz (y el signo del determinante)."],
    },
  ],
];

export const B02_DOUBTS: Pages = [
  [
    {
      id: "area-formula",
      label: "¿Por qué el área es $ad - bc$?",
      message: "Si al rectángulo que envuelve el paralelogramo le quitamos los triángulos y rectángulos de las esquinas, queda ad − bc.",
      detail: ["Con columnas (a; c) y (b; d): (a + b)(c + d) − 2bc − ac − bd = ad − bc."],
    },
  ],
  [
    {
      id: "signo-negativo",
      label: "¿Un área negativa tiene sentido?",
      message: "El área es el valor absoluto; el signo dice si la matriz conserva la orientación o le da la vuelta, como un espejo.",
      detail: ["Por eso cambiar dos columnas cambia el signo y no el área."],
    },
    {
      id: "det-cero",
      label: "¿Qué quiere decir que el determinante sea 0?",
      message: "Que las columnas están alineadas: la matriz aplasta el plano en una recta.",
      detail: ["Una columna es múltiplo de la otra, y la matriz no tiene inversa."],
    },
  ],
  [
    {
      id: "sarrus-4",
      label: "¿Sirve Sarrus para una matriz 4 × 4?",
      message: "No: solo para orden 3. En orden 4 hay 24 productos y se calcula con adjuntos o haciendo ceros.",
      detail: ["Un error típico es aplicar las diagonales en una 4 × 4."],
    },
  ],
  [
    {
      id: "restar-bloques",
      label: "¿Por qué restamos 22 y no sumamos?",
      message: "Los tres productos de la otra diagonal llevan signo menos: se calculan como salen y luego se restan todos juntos.",
      detail: ["16 − 22 = −6."],
    },
  ],
  [
    {
      id: "reto-varias",
      label: "¿Hay una sola respuesta?",
      message: "No: valen todos los puntos de la recta 2y − x = −4, por ejemplo (0; −2) o (4; 0).",
      detail: ["Todos dan un paralelogramo de la misma altura sobre la columna (2; 1)."],
    },
  ],
];

export const B03_DOUBTS: Pages = [
  [
    {
      id: "suma-no-cambia",
      label: "¿Por qué sumar un múltiplo de otra fila no cambia el determinante?",
      message: "El paralelogramo se desliza paralelo a un lado: conserva la base y la altura.",
      detail: ["Algebraicamente, el determinante se separa en el original más uno con dos filas proporcionales, que vale 0."],
    },
  ],
  [
    {
      id: "det-kA",
      label: "¿Por qué $\\det(kA) = k^n \\det A$ y no $k \\det A$?",
      message: "Porque kA multiplica por k las n filas, y cada fila aporta un factor k.",
      detail: ["En una 3 × 3, det(2A) = 8 det A."],
    },
  ],
  [
    {
      id: "signo-damero",
      label: "¿De dónde sale el signo del adjunto?",
      message: "Es (−1)^(i+j): + cuando i + j es par y − cuando es impar, como un tablero de damas que empieza en +.",
      detail: ["En la posición (1; 2), 1 + 2 = 3 es impar: signo menos."],
    },
    {
      id: "que-fila",
      label: "¿Da igual la fila que elija?",
      message: "Sí: cualquier fila o columna da el mismo resultado. Se elige la que tenga más ceros.",
      detail: ["Si no hay ceros, primero se hacen con operaciones de fila."],
    },
  ],
  [
    {
      id: "triangular",
      label: "¿Por qué en una triangular basta multiplicar la diagonal?",
      message: "Al desarrollar por la primera columna solo queda el primer elemento por un menor también triangular, y así hasta el final.",
      detail: ["Todos los demás productos llevan algún cero."],
    },
  ],
  [
    {
      id: "reto-signo",
      label: "¿Por qué no cambia el determinante en el reto?",
      message: "Porque las operaciones Fᵢ + k·Fⱼ no lo cambian. Solo el intercambio de filas le cambiaría el signo.",
      detail: ["La tarjeta lo muestra en cada paso."],
    },
  ],
];

export const B04_DOUBTS: Pages = [
  [
    {
      id: "pivote-cero",
      label: "¿Un pivote puede ser 0?",
      message: "No: el pivote es el primer número distinto de 0 de la fila.",
      detail: ["Una fila de ceros no tiene pivote."],
    },
  ],
  [
    {
      id: "multiplicar-fila",
      label: "¿Puedo multiplicar una fila por 0?",
      message: "No: perderías esa ecuación. Solo se multiplica por números distintos de 0.",
      detail: ["Por eso con parámetros no se divide entre algo como a − 1 sin separar el caso a = 1."],
    },
  ],
  [
    {
      id: "rango-filas-columnas",
      label: "¿Por qué el rango por filas es igual que por columnas?",
      message: "Es un teorema: el número de filas independientes coincide siempre con el de columnas independientes.",
      detail: ["Por eso rg A = rg Aᵗ."],
    },
  ],
  [
    {
      id: "casos-parametro",
      label: "¿Por qué se estudian aparte a = 0 y a = 1?",
      message: "Porque anulan los pivotes −a y 1 − a: en esos valores la escalonada pierde un escalón.",
      detail: ["Para los demás valores la escalonada tiene tres pivotes."],
    },
  ],
  [
    {
      id: "reto-b",
      label: "¿Por qué con a = 0 da igual b?",
      message: "Con a = 0 la segunda fila se anula y la tercera, (0 0 1 b − 2), tiene su pivote en el 1, sea cual sea b.",
      detail: ["Quedan dos pivotes: rango 2."],
    },
  ],
];

export const B05_DOUBTS: Pages = [
  [
    {
      id: "ampliada-raya",
      label: "¿Para qué sirve la raya de la ampliada?",
      message: "Separa los coeficientes de los términos independientes; no cambia las cuentas, solo recuerda qué es cada cosa.",
      detail: ["Al comparar rangos se mira A sola y A* entera."],
    },
  ],
  [
    {
      id: "dos-soluciones",
      label: "¿Puede un sistema lineal tener exactamente dos soluciones?",
      message: "No: si tiene dos, tiene toda la recta que las une. Por eso solo hay tres casos.",
      detail: ["Si X₁ y X₂ son soluciones, también lo es X₁ + t(X₂ − X₁)."],
    },
  ],
  [
    {
      id: "rango-ampliada-mayor",
      label: "¿Puede ser el rango de A mayor que el de A*?",
      message: "No: A* contiene a A, así que su rango es igual o uno más.",
      detail: ["Si es uno más, el sistema es incompatible."],
    },
  ],
  [
    {
      id: "despejar",
      label: "¿Por qué se despeja de abajo arriba?",
      message: "Porque la última ecuación de la escalonada solo tiene una incógnita; con ella se sustituye en la de arriba, y así sucesivamente.",
      detail: ["−4z = −84 da z = 21; −y = −8 da y = 8."],
    },
  ],
  [
    {
      id: "reto-paralelas",
      label: "¿Cómo veo en las ecuaciones que son paralelas?",
      message: "Los coeficientes de x e y son proporcionales, pero el término independiente no.",
      detail: ["x + y = 2 y x + y = −2: misma parte izquierda, distinta derecha."],
    },
  ],
];

export const B06_DOUBTS: Pages = [
  [
    {
      id: "no-cuadrada",
      label: "¿Y si la matriz no es cuadrada?",
      message: "Entonces no hay determinante de A: se escalona la ampliada con el parámetro y se miran los pivotes que dependen de él.",
      detail: ["Es lo que se hace en el examen con una 4 × 3."],
    },
  ],
  [
    {
      id: "cramer",
      label: "¿Cuándo sale incompatible?",
      message: "Cuando al escalonar la ampliada queda una fila (0 0 0 | k) con k distinto de 0: una ecuación 0 = k imposible.",
      detail: ["Entonces rg A* es uno más que rg A."],
    },
  ],
  [
    {
      id: "homogeneo-incompatible",
      label: "¿Puede un sistema homogéneo ser incompatible?",
      message: "No: el 0 siempre es solución, porque A·0 = 0.",
      detail: ["Solo puede ser determinado (solo la nula) o indeterminado (infinitas)."],
    },
  ],
  [
    {
      id: "det-a",
      label: "¿Cómo sale $3a - 2a$?",
      message: "Desarrollando por la primera fila: 1·(3a − 0) − 1·(0 − (−2a)) = 3a − 2a.",
      detail: ["El tercer elemento de la fila es 0, así que su término no cuenta."],
    },
  ],
  [
    {
      id: "reto-raices",
      label: "¿Por qué sirven justo los ceros de la curva?",
      message: "Porque el sistema es homogéneo y cuadrado: hay soluciones no nulas si y solo si el determinante es 0.",
      detail: ["En los demás valores solo está la solución nula."],
    },
  ],
];

export const B07_DOUBTS: Pages = [
  [
    {
      id: "no-cuadrada-inversa",
      label: "¿Tiene inversa una matriz que no es cuadrada?",
      message: "No en este tema: la inversa se define solo para matrices cuadradas.",
      detail: ["Además hace falta que el determinante no sea 0."],
    },
  ],
  [
    {
      id: "por-que-funciona",
      label: "¿Por qué a la derecha queda la inversa?",
      message: "Cada operación de fila es multiplicar por una matriz. Si todas juntas convierten A en I, su producto es A⁻¹, y eso es lo que le han hecho a I.",
      detail: ["Por eso las operaciones se aplican a los dos bloques a la vez."],
    },
  ],
  [
    {
      id: "trasponer",
      label: "¿Por qué hay que trasponer la matriz de adjuntos?",
      message: "Porque al multiplicar A por la adjunta traspuesta cada fila se cruza con sus propios adjuntos, y sale det A en la diagonal.",
      detail: ["Sin trasponer, las filas se cruzarían con los adjuntos de otras filas."],
    },
  ],
  [
    {
      id: "comprobar",
      label: "¿Cómo compruebo que la inversa está bien?",
      message: "Multiplicamos P por la inversa: tiene que salir la identidad.",
      detail: ["Basta con una o dos casillas para cazar un error de signo."],
    },
  ],
  [
    {
      id: "reto-orden",
      label: "¿Importa el orden de las operaciones en el reto?",
      message: "Se llega a la misma inversa por cualquier camino, pero conviene hacer primero los ceros de abajo y luego los de arriba.",
      detail: ["Así cada cero hecho ya no se estropea."],
    },
  ],
];

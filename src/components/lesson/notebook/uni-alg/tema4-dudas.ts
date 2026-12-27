import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 7 lecciones del Tema 4 de Álgebra Lineal (aplicaciones lineales), una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];

export const D01_DOUBTS: Pages = [
  [
    {
      id: "dos-o-una",
      label: "¿Hay que comprobar las dos condiciones o basta con una?",
      message: "Basta con la condición conjunta T(λu + μv) = λT(u) + μT(v): con λ = μ = 1 da la de la suma y con μ = 0, la del producto.",
    },
    {
      id: "endomorfismo",
      label: "¿Qué tiene de especial un endomorfismo?",
      message: "Que sale y llega al mismo espacio. Así se puede usar la misma base a los dos lados, y su matriz es cuadrada.",
    },
  ],
  [
    {
      id: "primer-grado",
      label: "¿Cómo se ve a simple vista si es lineal?",
      message: "Cada componente tiene que ser del tipo a·x + b·y + …: sin números sueltos, sin productos de coordenadas, sin potencias ni raíces.",
    },
    {
      id: "determinante",
      label: "¿Por qué el determinante no es lineal?",
      message: "Porque det(2A) = 4 det A en matrices 2 × 2, y una aplicación lineal daría 2 det A.",
      detail: ["También falla la suma: det(I + I) = 4, pero det I + det I = 2."],
    },
  ],
  [
    {
      id: "t0-reciproco",
      label: "Si T(0) = 0, ¿ya es lineal?",
      message: "No: T(x, y) = (x², y) cumple T(0) = 0 y no es lineal. T(0) = 0 es necesario, pero no basta.",
    },
    {
      id: "recta-a-punto",
      label: "¿Una recta puede ir a un punto?",
      message: "Sí: si la recta está en el núcleo, todos sus vectores van al 0. La imagen es entonces el subespacio {0}.",
    },
  ],
  [
    {
      id: "polinomio-generico",
      label: "¿Por qué se usan p y q y no polinomios concretos?",
      message: "Porque para decir que sí hay que probarlo para todos. Con dos concretos solo se vería ese caso.",
    },
    {
      id: "evaluar-lineal",
      label: "¿Por qué evaluar en un punto respeta las sumas?",
      message: "Porque (λp + μq)(0) = λp(0) + μq(0): así se define la suma de polinomios y el producto por un número.",
    },
  ],
  [
    {
      id: "reto-cuenta",
      label: "¿Cómo coloco el punto sin probar?",
      message: "T(2u − v) = 2T(u) − T(v): dos veces (1; 1) es (2; 2), y menos (−1; 1) da (3; 1).",
    },
  ],
];

export const D02_DOUBTS: Pages = [
  [
    {
      id: "por-que-unica",
      label: "¿Por qué la aplicación es única?",
      message: "Si dos aplicaciones lineales coinciden en una base, coinciden en todas las combinaciones de la base, que son todos los vectores.",
    },
    {
      id: "datos-ligados",
      label: "¿Qué pasa si los datos van sobre vectores ligados?",
      message: "Pueden ser incompatibles: si u₂ = 2u₁, hace falta T(u₂) = 2T(u₁). Si no se cumple, no existe ninguna T así.",
      detail: ["Si se cumple, faltan datos: T no queda fijada."],
    },
  ],
  [
    {
      id: "libre-a-ligado",
      label: "¿Cuándo un sistema libre va a uno ligado?",
      message: "Cuando alguna combinación no nula de los vectores cae en el núcleo: su imagen es 0.",
    },
    {
      id: "inyectiva-libre",
      label: "¿Por qué una inyectiva sí conserva los libres?",
      message: "Si λ₁T(u₁) + … = 0, entonces λ₁u₁ + … está en el núcleo, que es {0}; como los u son libres, todos los λ son 0.",
    },
  ],
  [
    {
      id: "ker-ecuacion",
      label: "¿Qué ecuación da «e₁ + e₃ en Ker T»?",
      message: "T(e₁ + e₃) = 0, es decir, T(e₁) + T(e₃) = 0. Con T(e₃) dado, sale T(e₁) = −T(e₃).",
    },
    {
      id: "comprobar-base",
      label: "¿Hay que comprobar que los vectores son base?",
      message: "Sí: si no lo son, los datos no fijan T. Aquí e₁ + e₃, e₁ + e₂ y e₃ tienen determinante 1.",
    },
  ],
  [
    {
      id: "por-que-sumar",
      label: "¿Por qué se suman los tres datos?",
      message: "Porque (1, 1, 0) + (0, 1, 1) + (1, 0, 1) = (2, 2, 2) y de (1, 1, 1) se llega a cada eᵢ restando un dato.",
      detail: ["Si no se ve un truco así, se resuelve por Gauss-Jordan, como en la lección siguiente."],
    },
    {
      id: "comprobar",
      label: "¿Cómo compruebo el resultado?",
      message: "Sustituyendo los datos: T(1, 1, 0) = (1, 1 + 1) = (1, 2). Lo mismo con los otros dos.",
    },
  ],
  [
    {
      id: "reto-sistema",
      label: "¿Cómo saco T(e₁) y T(e₂) sin probar?",
      message: "T(e₁) + T(e₂) = (3; 1) y T(e₁) − T(e₂) = (1; −1). Sumando, 2T(e₁) = (4; 0); restando, 2T(e₂) = (2; 2).",
    },
  ],
];

export const D03_DOUBTS: Pages = [
  [
    {
      id: "columnas-filas",
      label: "¿Por qué las imágenes van en columnas y no en filas?",
      message: "Para que Y = AX funcione: A por la columna X es x₁ veces la primera columna más x₂ veces la segunda…, que es x₁T(e₁) + x₂T(e₂) + ….",
    },
    {
      id: "tamano",
      label: "¿Cómo recuerdo el tamaño m × n?",
      message: "Una columna por cada vector de la base de salida (n) y una fila por cada coordenada de llegada (m).",
    },
  ],
  [
    {
      id: "coordenadas-imagen",
      label: "¿Por qué hay que pasar T(uⱼ) a coordenadas de B′?",
      message: "Porque la matriz trabaja con coordenadas: lo que sale de multiplicarla son las coordenadas de T(v) en B′.",
    },
    {
      id: "polinomios",
      label: "¿Y si W es un espacio de polinomios?",
      message: "Se escriben las imágenes con sus coeficientes en la base de W y esos números van en columna.",
    },
  ],
  [
    {
      id: "por-que-funciona",
      label: "¿Por qué las operaciones de fila no estropean los datos?",
      message: "Sumar a una fila k veces otra es pasar a v + k·w, cuya imagen es T(v) + k·T(w): justo lo que pasa a la derecha.",
    },
    {
      id: "traspuesta",
      label: "¿Por qué a la derecha queda la traspuesta?",
      message: "Porque cada fila acaba siendo T(eᵢ), y en la matriz T(eᵢ) va en columna.",
    },
  ],
  [
    {
      id: "columna-nula",
      label: "¿Por qué la primera columna de M con B₁ es nula?",
      message: "Porque el primer vector de B₁ es e₁ + e₃, que está en el núcleo: su imagen es 0.",
    },
    {
      id: "m-por-n",
      label: "¿Por qué la matriz es 4 × 3?",
      message: "T sale de ℝ³ (tres columnas) y llega a ℝ⁴ (cuatro coordenadas por columna).",
    },
  ],
  [
    {
      id: "reto-pasos",
      label: "¿Qué operaciones hago?",
      message: "F₁ − F₃ deja (1, 0, 0 | −1, 0) y después F₂ − F₁ deja (0, 1, 0 | 2, 1). La tercera fila ya está.",
    },
  ],
];

export const D04_DOUBTS: Pages = [
  [
    {
      id: "que-es-p",
      label: "¿Qué tiene en columnas P?",
      message: "Los vectores de la base nueva B′ escritos en coordenadas de B: pasa coordenadas en B′ a coordenadas en B.",
    },
    {
      id: "por-que-inversa",
      label: "¿Por qué Q va invertida?",
      message: "Porque AP da coordenadas en C y las queremos en C′: hay que deshacer el cambio con Q⁻¹.",
      detail: ["En la práctica se puede resolver Q·M = AP por Gauss-Jordan sin calcular la inversa."],
    },
  ],
  [
    {
      id: "mismo-det",
      label: "¿Por qué las semejantes tienen el mismo determinante?",
      message: "det(P⁻¹AP) = det(P⁻¹)·det A·det P = det A, porque det(P⁻¹) = 1/det P.",
    },
    {
      id: "equivalente-no-semejante",
      label: "¿Toda pareja de equivalentes es semejante?",
      message: "No: equivalentes solo pide el mismo rango. Por ejemplo, I y 2I son equivalentes, pero no semejantes: P⁻¹IP siempre es I.",
    },
  ],
  [
    {
      id: "orden",
      label: "¿Por qué la de S va a la izquierda si S actúa después?",
      message: "Porque S(T(v)) = C·(A·X): la matriz que toca primero a X es la de T, que queda pegada a X.",
    },
    {
      id: "tamanos",
      label: "¿Siempre se puede componer?",
      message: "Solo si T llega al espacio del que sale S. Con matrices: las columnas de C tienen que ser tantas como las filas de A.",
    },
  ],
  [
    {
      id: "despejar-c1",
      label: "¿Cómo se despejan las coordenadas en C₁?",
      message: "b, c y d son directamente la 2.ª, 3.ª y 4.ª componente; a es la 1.ª menos las otras tres.",
    },
    {
      id: "solo-llegada",
      label: "¿Por qué no aparece P?",
      message: "Porque la base de salida sigue siendo la canónica: P = I y M = Q⁻¹A.",
    },
  ],
  [
    {
      id: "reto-coordenadas",
      label: "¿Cuáles son las coordenadas de w en B?",
      message: "w = (2; 0) = (1; 1) − (−1; 1) = u − v: coordenadas (1; −1). La diagonal da (2; 1), es decir, 2u + v.",
    },
  ],
];

export const D05_DOUBTS: Pages = [
  [
    {
      id: "nucleo-subespacio",
      label: "¿Por qué el núcleo es un subespacio?",
      message: "Si T(u) = 0 y T(v) = 0, entonces T(λu + μv) = λ·0 + μ·0 = 0.",
    },
    {
      id: "filas-implicitas",
      label: "¿Las filas de A ya son las implícitas del núcleo?",
      message: "Sí: cada fila da una ecuación de AX = 0. Solo hay que quitar las que dependen de las otras, escalonando.",
    },
  ],
  [
    {
      id: "columnas-generan",
      label: "¿Por qué las columnas generan la imagen?",
      message: "Porque T(v) = x₁T(e₁) + … + xₙT(eₙ) y las T(eⱼ) son las columnas: toda imagen es una combinación de ellas.",
    },
    {
      id: "rango-columnas",
      label: "¿El rango por filas y por columnas coincide?",
      message: "Sí, siempre. Por eso se puede escalonar por filas para saber cuántas columnas son independientes.",
    },
  ],
  [
    {
      id: "implicita-imagen",
      label: "¿Cómo se saca la implícita de la imagen?",
      message: "Se pone un vector genérico (x, y, z) junto a la base de la imagen y se exige que el rango no suba: el determinante o el menor que queda, igualado a 0.",
    },
    {
      id: "cuantas",
      label: "¿Cuántas implícitas tiene la imagen?",
      message: "La dimensión de llegada menos el rango: en ℝ³ con rango 2, una.",
    },
  ],
  [
    {
      id: "que-columna-sobra",
      label: "¿Cómo se ve que sobra la segunda columna?",
      message: "Sumando la primera y la tercera: (1, 2, 0, 1) + (1, 1, 1, 1) = (2, 3, 1, 2), que es la segunda.",
    },
    {
      id: "implicita-cuentas",
      label: "¿De dónde sale −2x₁ + x₂ + x₃ = 0?",
      message: "De buscar a, b, c, d con ax₁ + bx₂ + cx₃ + dx₄ = 0 en las tres columnas: sale d = 0, b = c y a = −2b.",
    },
  ],
  [
    {
      id: "reto-pista",
      label: "¿Dónde busco el vector?",
      message: "T(x; y) = (x − y; −2x + 2y) es nulo cuando x = y: sirve cualquier (k; k) con k distinto de 0.",
    },
  ],
];

export const D06_DOUBTS: Pages = [
  [
    {
      id: "por-que-suma",
      label: "¿De dónde sale el teorema?",
      message: "AX = 0 tiene n incógnitas y rg A ecuaciones independientes: quedan n − rg A parámetros, que es dim Ker. Y dim Im = rg A.",
    },
    {
      id: "dim-w",
      label: "¿No entra la dimensión de W?",
      message: "No: el teorema reparte la dimensión de V. W solo pone un techo: dim Im no puede pasar de dim W.",
    },
  ],
  [
    {
      id: "inyectiva-nucleo",
      label: "¿Por qué basta mirar el núcleo para la inyectividad?",
      message: "Si T(u) = T(v), entonces T(u − v) = 0. Con núcleo {0}, u − v = 0, así que u = v.",
    },
    {
      id: "isomorfismo",
      label: "¿Qué es un isomorfismo?",
      message: "Una aplicación lineal biyectiva. Dos espacios con un isomorfismo entre ellos tienen la misma dimensión.",
    },
  ],
  [
    {
      id: "base-a-base",
      label: "¿Por qué una biyectiva lleva bases a bases?",
      message: "Porque las imágenes son libres (es inyectiva) y generan la imagen, que es todo W (es suprayectiva).",
    },
    {
      id: "area",
      label: "¿Qué tiene que ver el área con ser inyectiva?",
      message: "En el plano, |det A| es el área del paralelogramo imagen del cuadrado. Área 0 quiere decir que las columnas están alineadas.",
    },
  ],
  [
    {
      id: "por-que-det",
      label: "¿Por qué basta el determinante en un endomorfismo?",
      message: "Porque A es cuadrada: det A ≠ 0 equivale a rango máximo, que da a la vez inyectiva y suprayectiva.",
    },
    {
      id: "menor",
      label: "¿Qué menor se mira para a = 0?",
      message: "El de las dos primeras filas y columnas, (1 0; 0 1), que vale 1: el rango es al menos 2.",
    },
  ],
  [
    {
      id: "reto-columnas",
      label: "¿Qué valor de a busco?",
      message: "El que alinea las columnas (1; 1) y (a; 2): la segunda tiene que ser el doble de la primera.",
    },
  ],
];

export const D07_DOUBTS: Pages = [
  [
    {
      id: "notacion",
      label: "¿T⁻¹ quiere decir que T tiene inversa?",
      message: "No: T⁻¹(w) es un conjunto y existe siempre, aunque T no sea biyectiva. Puede ser vacío o tener muchos vectores.",
    },
    {
      id: "mas-nucleo",
      label: "¿Por qué se suma el núcleo?",
      message: "Si T(v₀) = w y k está en el núcleo, T(v₀ + k) = w + 0 = w. Y dos soluciones se diferencian en un vector del núcleo.",
    },
  ],
  [
    {
      id: "contiene-nucleo",
      label: "¿Por qué la antiimagen de U contiene al núcleo?",
      message: "Porque los vectores del núcleo van al 0, y el 0 está en cualquier subespacio U.",
    },
    {
      id: "generadores",
      label: "¿Y si U viene dado por generadores?",
      message: "Primero se sacan las implícitas de U y luego se aplican a T(v). También se puede resolver AX = λu₁ + μu₂ y eliminar λ y μ.",
    },
  ],
  [
    {
      id: "imagen-no-libre",
      label: "¿Por qué las imágenes pueden no ser libres?",
      message: "Porque T puede aplastar: si alguna combinación de la base de W está en el núcleo, sus imágenes quedan ligadas.",
    },
    {
      id: "dim-imagen",
      label: "¿Qué dimensión tiene T(W)?",
      message: "dim W menos la dimensión de W ∩ Ker T: lo que de W se pierde en el núcleo.",
    },
  ],
  [
    {
      id: "particular",
      label: "¿Por qué el vector particular es (0, 1, −1)?",
      message: "Es la solución con x = 0: y = 1 y z = x − 1 = −1. Con otra x saldría otro, igual de válido.",
    },
    {
      id: "vacia",
      label: "¿Cómo se ve tan rápido que la segunda es vacía?",
      message: "La primera fila de A es nula: toda imagen tiene 0 en la primera componente, y el vector tiene un 2.",
    },
  ],
  [
    {
      id: "reto-ecuacion",
      label: "¿Qué condición tiene que cumplir v?",
      message: "T(x; y) = (x + 2y; 2(x + 2y)): basta con x + 2y = 2. Por ejemplo (0; 1) o (2; 0).",
    },
  ],
];

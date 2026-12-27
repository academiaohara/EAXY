import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º Bachillerato · Vectores en el espacio: dudas de alumno de cada ejercicio del cuaderno
 * `e2b-vectores` (`src/components/lesson/notebook/ejercicios/bach2/VectoresEjercicios.tsx`). Una entrada por
 * ejercicio, con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2B_VECTORES: ExerciseDoubts[] = [
  // 1 · Módulo y vector unitario: u = (2, −1, 2) → |u| = 3, (2/3, −1/3, 2/3).
  {
    id: "e2b-vectores-unitario",
    setId: "e2b-vectores",
    index: 0,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "vec3-unitario-que-es",
            question: "¿Qué es un vector unitario «en su dirección»?",
            steps: [
              { say: "Buscamos un vector de módulo 1 que apunte hacia el mismo sitio que u." },
              { say: "Conservamos la dirección y el sentido; solo cambiamos la longitud." },
            ],
            result: { say: "Es u «encogido» hasta medir 1, sin girarlo." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "vec3-modulo-pitagoras",
            question: "¿Por qué el módulo se calcula sumando los tres cuadrados?",
            steps: [
              { say: "Miramos primero la sombra de u en el suelo, (2, −1): por Pitágoras en el plano mide raíz de 5.", tex: String.raw`\sqrt{2^2 + (-1)^2} = \sqrt{5}` },
              { say: "Formamos otro triángulo rectángulo con esa sombra y la altura 2.", tex: String.raw`|\vec u|^2 = (\sqrt{5})^2 + 2^2 = 5 + 4` },
              { say: "Nos queda la suma de los tres cuadrados.", tex: String.raw`|\vec u| = \sqrt{4 + 1 + 4} = \sqrt{9} = 3` },
            ],
            result: { say: "Es Pitágoras aplicado dos veces.", tex: String.raw`|\vec u| = \sqrt{u_1^2 + u_2^2 + u_3^2}` },
          },
          {
            id: "vec3-modulo-signo",
            question: "¿Qué pasa con el −1? ¿No resta?",
            steps: [
              { say: "Elevamos al cuadrado antes de sumar, y el signo desaparece.", tex: String.raw`(-1)^2 = 1` },
            ],
            result: { say: "Los signos no afectan al módulo: todo suma." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "vec3-unitario-dividir",
            question: "¿Por qué dividir entre el módulo hace que mida 1?",
            steps: [
              { say: "Dividimos cada componente entre 3: el vector entero queda 3 veces más corto." },
              { say: "Vemos que su longitud pasa de 3 a 3 entre 3.", tex: String.raw`\frac{3}{3} = 1` },
            ],
            result: { say: "Al dividir entre su longitud, la nueva longitud es 1." },
          },
          {
            id: "vec3-unitario-comprobar",
            question: "¿Cómo compruebo que mide 1?",
            steps: [
              { say: "Calculamos su módulo.", tex: String.raw`\sqrt{\frac{4}{9} + \frac{1}{9} + \frac{4}{9}} = \sqrt{\frac{9}{9}} = 1` },
            ],
            result: { say: "Mide 1: es unitario." },
          },
          {
            id: "vec3-unitario-otro",
            question: "¿Hay otro vector unitario que valga?",
            steps: [
              { say: "Cambiamos el signo y obtenemos uno de la misma dirección pero sentido contrario.", tex: String.raw`\left(-\frac{2}{3},\ \frac{1}{3},\ -\frac{2}{3}\right)` },
            ],
            result: { say: "Sí, el opuesto; si piden el mismo sentido, solo vale el primero." },
          },
        ],
      },
    ],
  },

  // 2 · Producto escalar: (1, 2, 3) · (2, 0, −1) = −1 → obtuso.
  {
    id: "e2b-vectores-escalar",
    setId: "e2b-vectores",
    index: 1,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "vec3-escalar-cuenta",
            question: "¿De dónde sale 2 + 0 − 3?",
            steps: [
              { say: "Multiplicamos las primeras componentes.", tex: String.raw`1 \cdot 2 = 2` },
              { say: "Multiplicamos las segundas.", tex: String.raw`2 \cdot 0 = 0` },
              { say: "Multiplicamos las terceras.", tex: String.raw`3 \cdot (-1) = -3` },
              { say: "Sumamos los tres productos.", tex: String.raw`2 + 0 - 3 = -1` },
            ],
            result: { say: "Componente por componente y sumamos: −1." },
          },
          {
            id: "vec3-escalar-numero",
            question: "¿Por qué sale un número y no un vector?",
            steps: [
              { say: "Sumamos los tres productos al final: nos queda un solo número." },
              { say: "Por eso lo llamamos producto escalar: el resultado es un escalar." },
            ],
            result: { say: "El producto escalar de dos vectores es un número." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "vec3-escalar-signo",
            question: "¿Por qué negativo significa obtuso?",
            steps: [
              { say: "Recordamos la forma geométrica.", tex: String.raw`\vec u \cdot \vec v = |\vec u|\,|\vec v| \cos\alpha` },
              { say: "Vemos que los módulos son positivos, así que el signo lo decide el coseno." },
              { say: "Recordamos que el coseno es negativo entre 90° y 180°: ángulo obtuso." },
            ],
            result: { say: "Producto escalar negativo, coseno negativo, ángulo obtuso." },
          },
          {
            id: "vec3-escalar-angulo",
            question: "¿Cuánto mide el ángulo exactamente?",
            steps: [
              { say: "Calculamos los módulos.", tex: String.raw`|\vec u| = \sqrt{14} \qquad |\vec v| = \sqrt{5}` },
              { say: "Despejamos el coseno.", tex: String.raw`\cos\alpha = \frac{-1}{\sqrt{14}\sqrt{5}} = \frac{-1}{\sqrt{70}} \approx -0{,}120` },
              { say: "Usamos el arcocoseno de la calculadora.", tex: String.raw`\alpha \approx 96{,}9^{\circ}` },
            ],
            result: { say: "Unos 96,9°: obtuso, pero por poco." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "vec3-escalar-cero",
            question: "¿Y si hubiera salido 0?",
            steps: [
              { say: "Deducimos que el coseno sería 0, y el ángulo, 90°." },
            ],
            result: { say: "Producto escalar 0 significa vectores perpendiculares." },
          },
        ],
      },
    ],
  },

  // 3 · Dependencia lineal: (1, 2, 3), (0, 1, 1), (2, 5, 7) → dependientes.
  {
    id: "e2b-vectores-dependencia",
    setId: "e2b-vectores",
    index: 3,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "vec3-dep-que-es",
            question: "¿Qué significa que sean linealmente independientes?",
            steps: [
              { say: "Decimos que son dependientes si alguno se puede escribir con los otros, multiplicando y sumando." },
              { say: "Lo vemos en el espacio: tres vectores dependientes quedan en un mismo plano." },
              { say: "Llamamos independientes a los que no cumplen eso: apuntan a tres direcciones «de verdad» distintas." },
            ],
            result: { say: "Independientes: ninguno se fabrica con los otros; no están en un mismo plano." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "vec3-dep-por-que-det",
            question: "¿Por qué el determinante decide si son independientes?",
            steps: [
              { say: "Recordamos que el valor absoluto del determinante es el volumen del paralelepípedo que forman." },
              { say: "Vemos que si los tres están en un plano, la caja queda aplastada: volumen 0." },
            ],
            result: { say: "Determinante 0: dependientes; distinto de 0: independientes." },
          },
          {
            id: "vec3-dep-filas",
            question: "¿Los vectores van en filas o en columnas?",
            steps: [
              { say: "Comprobamos que da igual: el determinante de una matriz y el de su traspuesta coinciden." },
            ],
            result: { say: "Podemos ponerlos en filas o en columnas." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "vec3-dep-desarrollo",
            question: "¿Cómo se desarrolla por la primera fila?",
            steps: [
              { say: "Tomamos el 1 y multiplicamos por el menor que queda al tachar su fila y su columna.", tex: String.raw`1 \cdot \begin{vmatrix} 1 & 1 \\ 5 & 7 \end{vmatrix} = 1\,(7 - 5) = 2` },
              { say: "Tomamos el 2, con signo menos por su posición.", tex: String.raw`-2 \cdot \begin{vmatrix} 0 & 1 \\ 2 & 7 \end{vmatrix} = -2\,(0 - 2) = 4` },
              { say: "Tomamos el 3, con signo más.", tex: String.raw`3 \cdot \begin{vmatrix} 0 & 1 \\ 2 & 5 \end{vmatrix} = 3\,(0 - 2) = -6` },
              { say: "Sumamos.", tex: String.raw`2 + 4 - 6 = 0` },
            ],
            result: { say: "El determinante vale 0." },
          },
          {
            id: "vec3-dep-signos",
            question: "¿Por qué el segundo término va con signo menos?",
            steps: [
              { say: "Seguimos el tablero de signos alternos.", tex: String.raw`\begin{vmatrix} + & - & + \\ - & + & - \\ + & - & + \end{vmatrix}` },
              { say: "Vemos que la posición (1, 2) lleva un menos." },
            ],
            result: { say: "En la primera fila los signos van +, −, +." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "vec3-dep-combinacion",
            question: "¿Cómo se encuentra que es 2 veces el primero más el segundo?",
            steps: [
              { say: "Buscamos a y b con a · (1, 2, 3) + b · (0, 1, 1) = (2, 5, 7)." },
              { say: "Miramos la primera componente: solo aporta el primer vector.", tex: String.raw`a = 2` },
              { say: "Usamos la segunda componente.", tex: String.raw`2 \cdot 2 + b = 5 \ \to \ b = 1` },
              { say: "Comprobamos con la tercera.", tex: String.raw`2 \cdot 3 + 1 = 7` },
            ],
            result: { say: "a = 2 y b = 1 cumplen las tres componentes.", tex: String.raw`(2,\ 5,\ 7) = 2\,(1,\ 2,\ 3) + (0,\ 1,\ 1)` },
          },
          {
            id: "vec3-dep-hace-falta",
            question: "¿Hace falta encontrar la combinación?",
            steps: [
              { say: "Con el determinante igual a 0 ya sabemos que son dependientes." },
              { say: "Escribimos la combinación como comprobación y para ver cuál depende de cuáles." },
            ],
            result: { say: "No es obligatorio, pero confirma el resultado." },
          },
        ],
      },
    ],
  },

  // 4 · Producto vectorial y área: (1, 2, 0) × (0, 1, 3) = (6, −3, 1), A = √46.
  {
    id: "e2b-vectores-vectorial",
    setId: "e2b-vectores",
    index: 4,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "vec3-vect-que-es",
            question: "¿Qué es el producto vectorial?",
            steps: [
              { say: "Multiplicamos dos vectores y obtenemos otro vector, no un número." },
              { say: "Lo construimos perpendicular a los dos, y con módulo igual al área del paralelogramo que forman." },
              {
                say: "Elegimos su sentido con la regla de la mano derecha.",
                note: "Si los dedos giran de u hacia v, el pulgar marca el sentido de u × v.",
              },
            ],
            result: { say: "Es un vector perpendicular a u y a v cuyo módulo es el área que encierran." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "vec3-vect-ijk",
            question: "¿Qué pintan i, j y k en el determinante?",
            steps: [
              { say: "Usamos i, j y k como los vectores de los ejes: (1, 0, 0), (0, 1, 0) y (0, 0, 1)." },
              { say: "Los ponemos en la primera fila para que cada menor nos dé una componente." },
            ],
            result: { say: "Son marcadores: lo que acompaña a i es la x, a j la y y a k la z." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "vec3-vect-cuenta",
            question: "¿Cómo sale (6, −3, 1)?",
            steps: [
              { say: "Tachamos la columna de i y hacemos el menor.", tex: String.raw`\begin{vmatrix} 2 & 0 \\ 1 & 3 \end{vmatrix} = 6` },
              { say: "Tachamos la de j y cambiamos el signo.", tex: String.raw`-\begin{vmatrix} 1 & 0 \\ 0 & 3 \end{vmatrix} = -3` },
              { say: "Tachamos la de k.", tex: String.raw`\begin{vmatrix} 1 & 2 \\ 0 & 1 \end{vmatrix} = 1` },
            ],
            result: { say: "Cada menor da una componente.", tex: String.raw`\vec u \times \vec v = (6,\ -3,\ 1)` },
          },
          {
            id: "vec3-vect-perpendicular",
            question: "¿Cómo compruebo que es perpendicular a los dos?",
            steps: [
              { say: "Hacemos el producto escalar con u.", tex: String.raw`(6,\ -3,\ 1) \cdot (1,\ 2,\ 0) = 6 - 6 + 0 = 0` },
              { say: "Hacemos el producto escalar con v.", tex: String.raw`(6,\ -3,\ 1) \cdot (0,\ 1,\ 3) = 0 - 3 + 3 = 0` },
            ],
            result: { say: "Los dos dan 0: es perpendicular a u y a v." },
          },
          {
            id: "vec3-vect-orden",
            question: "¿Da lo mismo v × u?",
            steps: [
              { say: "Intercambiamos dos filas del determinante y el resultado cambia de signo.", tex: String.raw`\vec v \times \vec u = (-6,\ 3,\ -1)` },
            ],
            result: { say: "No: sale el opuesto. El producto vectorial no es conmutativo." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "vec3-vect-area",
            question: "¿Por qué el módulo es el área?",
            steps: [
              { say: "Calculamos el área del paralelogramo: base por altura.", tex: String.raw`|\vec u| \cdot |\vec v| \operatorname{sen}\alpha` },
              { say: "Vemos que es justo el módulo del producto vectorial.", tex: String.raw`|\vec u \times \vec v| = |\vec u|\,|\vec v| \operatorname{sen}\alpha` },
            ],
            result: { say: "El módulo del producto vectorial es base por altura del paralelogramo." },
          },
          {
            id: "vec3-vect-triangulo",
            question: "¿Y el área del triángulo con esos lados?",
            steps: [
              { say: "Partimos el paralelogramo por la diagonal: nos quedan dos triángulos iguales." },
              { say: "Dividimos entre 2.", tex: String.raw`\frac{\sqrt{46}}{2} \approx 3{,}39` },
            ],
            result: { say: "El triángulo tiene la mitad del área." },
          },
        ],
      },
    ],
  },

  // 5 · Producto mixto: u = (1, 0, 0), v = (0, 2, 0), w = (1, 1, 3) → 6 y 1.
  {
    id: "e2b-vectores-mixto",
    setId: "e2b-vectores",
    index: 6,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "vec3-mixto-que-es",
            question: "¿Qué es el producto mixto?",
            steps: [
              { say: "Hacemos primero el producto vectorial de u y v, y luego el escalar con w.", tex: String.raw`[\vec u, \vec v, \vec w] = (\vec u \times \vec v) \cdot \vec w` },
              { say: "Comprobamos que todo junto equivale al determinante de los tres vectores." },
            ],
            result: { say: "Es un número: el determinante de los tres vectores." },
          },
          {
            id: "vec3-mixto-det",
            question: "¿Cómo sale 6 tan rápido?",
            steps: [
              { say: "Desarrollamos por la primera fila, que tiene dos ceros.", tex: String.raw`1 \cdot \begin{vmatrix} 2 & 0 \\ 1 & 3 \end{vmatrix} = 1 \cdot (6 - 0) = 6` },
              { say: "Vemos que los otros dos términos se multiplican por 0 y no aportan nada." },
            ],
            result: { say: "Elegimos la fila con más ceros para ahorrar cuentas." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "vec3-mixto-volumen",
            question: "¿Por qué el producto mixto es el volumen?",
            steps: [
              { say: "Tomamos como base el paralelogramo de u y v: su área es el módulo de u × v." },
              { say: "Proyectamos w sobre u × v, que es perpendicular a la base: nos da la altura." },
              { say: "Multiplicamos área de la base por altura: es el producto mixto." },
            ],
            result: { say: "Base por altura: eso es el producto mixto, salvo el signo." },
          },
          {
            id: "vec3-mixto-abs",
            question: "¿Para qué el valor absoluto si ya sale positivo?",
            steps: [
              { say: "Vemos que el producto mixto puede salir negativo según el orden de los vectores." },
              { say: "Ponemos el valor absoluto siempre, porque un volumen no es negativo." },
            ],
            result: { say: "Aquí no cambia nada, pero es parte de la fórmula." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "vec3-mixto-sexta",
            question: "¿Por qué el tetraedro es la sexta parte?",
            steps: [
              { say: "Recordamos que una pirámide mide un tercio de base por altura." },
              { say: "Vemos que la base del tetraedro es un triángulo, la mitad del paralelogramo." },
              { say: "Multiplicamos los dos factores.", tex: String.raw`\frac{1}{3} \cdot \frac{1}{2} = \frac{1}{6}` },
            ],
            result: { say: "Un tercio por ser pirámide y un medio por ser triángulo: un sexto." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "vec3-mixto-u3",
            question: "¿Qué significa u³?",
            steps: [
              { say: "Medimos en unidades cúbicas, porque es un volumen y no sabemos si son cm o m." },
            ],
            result: { say: "u³ son unidades de volumen." },
          },
        ],
      },
    ],
  },

  // 6 · Perpendiculares: (1, k, 2) · (3, −1, 1) = 0 → k = 5.
  {
    id: "e2b-vectores-perpendicular",
    setId: "e2b-vectores",
    index: 7,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "vec3-perp-cero",
            question: "¿Por qué perpendiculares significa producto escalar cero?",
            steps: [
              { say: "Recordamos que el producto escalar es módulo por módulo por coseno." },
              { say: "Vemos que si forman 90°, el coseno vale 0 y el producto se anula.", tex: String.raw`\cos 90^{\circ} = 0` },
            ],
            result: { say: "Perpendiculares si y solo si el producto escalar es 0 (con vectores no nulos)." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "vec3-perp-cuenta",
            question: "¿De dónde sale 3 − k + 2?",
            steps: [
              { say: "Multiplicamos componente a componente.", tex: String.raw`1 \cdot 3 + k \cdot (-1) + 2 \cdot 1` },
              { say: "Nos queda una expresión con k.", tex: String.raw`3 - k + 2` },
            ],
            result: { say: "El producto escalar depende de k." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "vec3-perp-despejar",
            question: "¿Cómo sale k = 5?",
            steps: [
              { say: "Juntamos los números.", tex: String.raw`5 - k = 0` },
              { say: "Pasamos k al otro lado.", tex: String.raw`k = 5` },
            ],
            result: { say: "k = 5." },
          },
          {
            id: "vec3-perp-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sustituimos k = 5 y hacemos el producto escalar.", tex: String.raw`(1,\ 5,\ 2) \cdot (3,\ -1,\ 1) = 3 - 5 + 2 = 0` },
            ],
            result: { say: "Da 0: son perpendiculares." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-vectores-perpendicular-m",
    setId: "e2b-vectores",
    index: 2,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "veb2-perpendicular-m-1a",
            question: "¿Por qué cero?",
            steps: [
              { say: "Recordamos que el producto escalar es |u| |v| cos α, y cos 90° = 0." },
            ],
            result: { say: "Perpendiculares." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "veb2-perpendicular-m-2a",
            question: "¿Cómo se calcula?",
            steps: [
              { say: "Multiplicamos coordenada a coordenada y sumamos: m · 1 + 1 · 2 + 3 · (−2)." },
            ],
            result: { say: "m − 4 = 0." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "veb2-perpendicular-m-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sustituimos m = 4: 4 + 2 − 6 = 0." },
            ],
            result: { say: "Cuadra." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-vectores-area-triangulo",
    setId: "e2b-vectores",
    index: 5,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "veb2-area-triangulo-1a",
            question: "¿Por qué desde A?",
            steps: [
              { say: "Elegimos un vértice común para que los dos vectores formen el ángulo del triángulo." },
            ],
            result: { say: "AB y AC." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "veb2-area-triangulo-2a",
            question: "¿Cómo sale (6, 3, 2)?",
            steps: [
              { say: "Calculamos cada coordenada con un determinante 2 × 2: la primera, 2 · 3 − 0 · 0 = 6." },
            ],
            result: { say: "(6, 3, 2)." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "veb2-area-triangulo-3a",
            question: "¿Por qué el módulo?",
            steps: [
              { say: "Recordamos que el módulo del producto vectorial es |u| |v| sen α: base por altura." },
            ],
            result: { say: "Paralelogramo de área 7." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "veb2-area-triangulo-4a",
            question: "¿Por qué la mitad?",
            steps: [
              { say: "Partimos el paralelogramo por la diagonal en dos triángulos iguales." },
            ],
            result: { say: "3,5." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-vectores-tetraedro",
    setId: "e2b-vectores",
    index: 8,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "veb2-tetraedro-1a",
            question: "¿Por qué tres aristas?",
            steps: [
              { say: "Buscamos los tres vectores que forman el paralelepípedo que contiene al tetraedro." },
            ],
            result: { say: "AB, AC y AD." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "veb2-tetraedro-2a",
            question: "¿Puedo usar un determinante?",
            steps: [
              { say: "Escribimos los tres vectores en filas y calculamos el determinante: sale 5 igual." },
            ],
            result: { say: "Producto mixto = 5." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "veb2-tetraedro-3a",
            question: "¿Por qué entre 6?",
            steps: [
              { say: "Recordamos que una pirámide es un tercio de su prisma y la base triangular es la mitad del paralelogramo." },
            ],
            result: { say: "1/3 · 1/2 = 1/6." },
          },
        ],
      },
    ],
  },
];

import type { ExerciseDoubts } from "../doubts";

/**
 * 4.º ESO: dudas de alumno de cada ejercicio del cuaderno `e4e-expresiones`
 * (`src/components/lesson/notebook/ejercicios/eso4/ExpresionesEjercicios.tsx`). Una entrada por ejercicio, con `index`
 * desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E4E_EXPRESIONES: ExerciseDoubts[] = [
  /* 0 · Grado y valor numérico de −3x²y³ con x = −1, y = 2 → −24. */
  {
    id: "e4e-expresiones-monomio",
    setId: "e4e-expresiones",
    index: 0,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "expr4-mon-que-es",
            question: "¿Qué es un monomio?",
            steps: [
              { say: "Llamamos monomio a un número multiplicado por letras, sin sumas ni restas en medio.", tex: String.raw`-3x^2y^3 = -3 \cdot x \cdot x \cdot y \cdot y \cdot y` },
              { say: "Distinguimos dos partes: el número, que es el coeficiente, y las letras, que son la parte literal." },
            ],
            result: { say: "Un monomio es un producto de un número por letras; −3x²y³ es uno." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "expr4-mon-coef-signo",
            question: "¿El coeficiente es 3 o −3?",
            steps: [
              { say: "Tomamos el número que multiplica a las letras con su signo: el menos va con él.", tex: String.raw`(-3) \cdot x^2y^3` },
            ],
            result: { say: "El coeficiente es −3: el signo forma parte de él." },
          },
          {
            id: "expr4-mon-grado-suma",
            question: "¿Por qué el grado es 2 + 3 y no el exponente más grande?",
            steps: [
              { say: "Contamos cuántas letras se multiplican en total: dos x y tres y.", tex: String.raw`x \cdot x \cdot y \cdot y \cdot y` },
              { say: "Sumamos los exponentes de todas las letras.", tex: String.raw`2 + 3 = 5` },
              { say: "Usamos el exponente más grande solo en polinomios, para comparar unos términos con otros." },
            ],
            result: { say: "En un monomio el grado es la suma de los exponentes de sus letras: 5." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "expr4-mon-parentesis",
            question: "¿Por qué hay que poner el −1 entre paréntesis?",
            steps: [
              { say: "Queremos elevar al cuadrado el −1 entero, con su signo.", tex: String.raw`(-1)^2 = (-1) \cdot (-1) = 1` },
              { say: "Sin paréntesis, el cuadrado solo afectaría al 1 y nos quedaría −1.", tex: String.raw`-1^2 = -(1 \cdot 1) = -1` },
            ],
            result: { say: "El paréntesis hace que el signo también se eleve: (−1)² = 1." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "expr4-mon-de-donde-8",
            question: "¿De dónde salen el 1 y el 8?",
            steps: [
              { say: "Calculamos (−1)²: menos por menos da más.", tex: String.raw`(-1)^2 = 1` },
              { say: "Calculamos 2³: multiplicamos el 2 tres veces.", tex: String.raw`2^3 = 2 \cdot 2 \cdot 2 = 8` },
              { say: "Multiplicamos todo.", tex: String.raw`-3 \cdot 1 \cdot 8 = -24` },
            ],
            result: { say: "Son las potencias de los valores de x y de y.", tex: String.raw`-24` },
          },
          {
            id: "expr4-mon-signo-final",
            question: "¿Por qué el resultado es negativo?",
            steps: [
              { say: "Miramos los signos: (−1)² es positivo y 2³ también." },
              { say: "Nos queda solo el signo del coeficiente, −3." },
            ],
            result: { say: "El único factor negativo es el −3, así que el resultado es negativo." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "expr4-mon-otro-valor",
            question: "¿Y si x valiera 1 en vez de −1?",
            steps: [
              { say: "Sustituimos x = 1.", tex: String.raw`-3 \cdot 1^2 \cdot 2^3 = -3 \cdot 1 \cdot 8 = -24` },
              { say: "Nos sale lo mismo, porque x va al cuadrado y el cuadrado quita el signo." },
            ],
            result: { say: "Da igual: con exponente par, x = 1 y x = −1 dan el mismo valor." },
          },
        ],
      },
    ],
  },

  /* 1 · Operar monomios: (6x³y)(−2xy²) = −12x⁴y³ y (12x⁵) : (4x²) = 3x³. */
  {
    id: "e4e-expresiones-monomios-operar",
    setId: "e4e-expresiones",
    index: 1,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "expr4-op-sumar-exponentes",
            question: "¿Por qué los exponentes se suman al multiplicar?",
            steps: [
              { say: "Escribimos las x de cada monomio una a una.", tex: String.raw`x^3 \cdot x = (x \cdot x \cdot x) \cdot x` },
              { say: "Contamos cuántas x quedan multiplicándose: cuatro.", tex: String.raw`x^{3+1} = x^4` },
            ],
            result: { say: "Al multiplicar potencias de la misma base juntamos todos los factores, y los exponentes se suman." },
          },
          {
            id: "expr4-op-y-sin-exponente",
            question: "¿Qué exponente tiene la y que no lleva número?",
            steps: [
              { say: "Leemos y como y¹: una letra sola tiene exponente 1.", tex: String.raw`y = y^1` },
              { say: "Sumamos con el 2 de la otra y.", tex: String.raw`y^1 \cdot y^2 = y^{1+2} = y^3` },
            ],
            result: { say: "Una letra sin exponente lleva un 1 invisible." },
          },
          {
            id: "expr4-op-signo",
            question: "¿Por qué sale −12?",
            steps: [{ say: "Multiplicamos los coeficientes: más por menos da menos.", tex: String.raw`6 \cdot (-2) = -12` }],
            result: { say: "El signo sale de multiplicar los signos de los coeficientes." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "expr4-op-restar-exponentes",
            question: "¿Por qué al dividir se restan los exponentes?",
            steps: [
              { say: "Escribimos la división como una fracción con todas las x.", tex: String.raw`\frac{x^5}{x^2} = \frac{x \cdot x \cdot x \cdot x \cdot x}{x \cdot x}` },
              { say: "Tachamos las dos x de abajo con dos de arriba y nos quedan tres.", tex: String.raw`x^{5-2} = x^3` },
            ],
            result: { say: "Al dividir se cancelan factores iguales: por eso restamos." },
          },
          {
            id: "expr4-op-siempre-monomio",
            question: "¿Dividir monomios da siempre otro monomio?",
            steps: [
              { say: "Probamos al revés: dividimos x² entre x⁵.", tex: String.raw`\frac{x^2}{x^5} = \frac{1}{x^3}` },
              { say: "Nos queda la x en el denominador, y eso ya no es un monomio." },
            ],
            result: { say: "Solo da monomio si el exponente de arriba es mayor o igual que el de abajo." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "expr4-op-comprobar",
            question: "¿Cómo compruebo la división?",
            steps: [
              { say: "Multiplicamos el cociente por el divisor: tenemos que volver a 12x⁵.", tex: String.raw`3x^3 \cdot 4x^2 = 12x^{3+2} = 12x^5` },
            ],
            result: { say: "Cociente por divisor da el dividendo: la división está bien." },
          },
        ],
      },
    ],
  },

  /* 2 · Restar polinomios: P − Q = x³ − 3x² + 4x + 3. */
  {
    id: "e4e-expresiones-restar",
    setId: "e4e-expresiones",
    index: 4,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "expr4-resta-todos-signos",
            question: "¿Por qué cambian de signo todos los términos de Q y no solo el primero?",
            steps: [
              { say: "Escribimos la resta con paréntesis: restamos Q entero.", tex: String.raw`P - (x^3 + 3x^2 - 5x + 1)` },
              { say: "Repartimos el menos a cada término del paréntesis.", tex: String.raw`-x^3 - 3x^2 + 5x - 1` },
            ],
            result: { say: "El menos afecta a todo el paréntesis, así que cambia el signo de cada término." },
          },
          {
            id: "expr4-resta-menos-menos",
            question: "¿Por qué el −5x pasa a +5x?",
            steps: [{ say: "Multiplicamos menos por menos: da más.", tex: String.raw`-(-5x) = +5x` }],
            result: { say: "Quitar algo negativo es sumar: −(−5x) = +5x." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "expr4-resta-por-grados",
            question: "¿Por qué hay que agrupar por grados?",
            steps: [
              { say: "Solo podemos sumar términos semejantes: los que tienen la misma letra con el mismo exponente." },
              { say: "Lo comparamos con contar objetos: 2 manzanas y 1 manzana son 3 manzanas, pero 2 manzanas y 1 pera no se juntan.", tex: String.raw`2x^3 - x^3 = x^3` },
            ],
            result: { say: "Agrupamos para sumar solo lo que se puede sumar: x³ con x³, x con x." },
          },
          {
            id: "expr4-resta-hueco-x2",
            question: "¿Por qué −3x² va solo?",
            steps: [
              { say: "Miramos P: no tiene término en x², así que no hay nada con qué juntarlo." },
              { say: "Podemos pensar que P lleva 0x².", tex: String.raw`0x^2 - 3x^2 = -3x^2` },
            ],
            result: { say: "Va solo porque P no tiene x²: es como sumarle 0." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "expr4-resta-cuentas",
            question: "¿De dónde salen el 4x y el 3?",
            steps: [
              { say: "Sumamos los términos en x.", tex: String.raw`-x + 5x = 4x` },
              { say: "Sumamos los números sueltos.", tex: String.raw`4 - 1 = 3` },
            ],
            result: { say: "Son las sumas de cada grupo.", tex: String.raw`x^3 - 3x^2 + 4x + 3` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "expr4-resta-comprobar",
            question: "¿Cómo compruebo la resta?",
            steps: [
              { say: "Damos un valor fácil, x = 1, a los tres polinomios.", tex: String.raw`P(1) = 5 \qquad Q(1) = 0` },
              { say: "Calculamos el resultado en x = 1 y vemos que coincide con 5 − 0.", tex: String.raw`1 - 3 + 4 + 3 = 5` },
            ],
            result: { say: "Con x = 1, P − Q da 5 por los dos lados: la resta cuadra." },
          },
        ],
      },
    ],
  },

  /* 3 · Producto (2x − 1)(x² + 3x − 2) = 2x³ + 5x² − 7x + 2. */
  {
    id: "e4e-expresiones-producto",
    setId: "e4e-expresiones",
    index: 5,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "expr4-prod-tabla",
            question: "¿Para qué sirve la tabla?",
            steps: [
              { say: "Ponemos los términos de un factor en las filas y los del otro en las columnas." },
              { say: "Cada casilla es el producto de su fila por su columna: así no nos dejamos ninguno.", tex: String.raw`2 \cdot 3 = 6 \ \text{productos}` },
            ],
            result: { say: "La tabla asegura que multiplicamos cada término por todos los del otro." },
          },
          {
            id: "expr4-prod-sin-tabla",
            question: "¿Se puede hacer sin tabla?",
            steps: [
              { say: "Repartimos: multiplicamos 2x por todo el segundo paréntesis, y luego −1 por todo.", tex: String.raw`2x\,(x^2 + 3x - 2) - 1\,(x^2 + 3x - 2)` },
              { say: "Nos salen los mismos seis productos." },
            ],
            result: { say: "Sí: la tabla es solo una forma ordenada de aplicar la propiedad distributiva." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "expr4-prod-fila-2x",
            question: "¿Cómo sale la primera fila?",
            steps: [
              { say: "Multiplicamos 2x por cada término, sumando exponentes.", tex: String.raw`2x \cdot x^2 = 2x^3 \qquad 2x \cdot 3x = 6x^2 \qquad 2x \cdot (-2) = -4x` },
            ],
            result: { say: "Es 2x por cada término del segundo factor.", tex: String.raw`2x^3 + 6x^2 - 4x` },
          },
          {
            id: "expr4-prod-fila-menos-1",
            question: "¿Por qué la segunda fila tiene los signos cambiados?",
            steps: [
              { say: "Multiplicamos por −1: cada término cambia de signo.", tex: String.raw`-1 \cdot x^2 = -x^2 \qquad -1 \cdot 3x = -3x \qquad -1 \cdot (-2) = 2` },
            ],
            result: { say: "Multiplicar por −1 da el opuesto de cada término." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "expr4-prod-juntar",
            question: "¿De dónde salen 5x² y −7x?",
            steps: [
              { say: "Juntamos los términos en x².", tex: String.raw`6x^2 - x^2 = 5x^2` },
              { say: "Juntamos los términos en x.", tex: String.raw`-4x - 3x = -7x` },
              { say: "El 2x³ y el 2 no tienen pareja: los dejamos igual." },
            ],
            result: { say: "Reducimos los términos semejantes.", tex: String.raw`2x^3 + 5x^2 - 7x + 2` },
          },
          {
            id: "expr4-prod-grado",
            question: "¿Por qué el resultado es de grado 3?",
            steps: [
              { say: "Multiplicamos el término de mayor grado de cada factor.", tex: String.raw`2x \cdot x^2 = 2x^3` },
              { say: "Sumamos los grados: 1 + 2 = 3." },
            ],
            result: { say: "El grado del producto es la suma de los grados de los factores." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "expr4-prod-comprobar",
            question: "¿Cómo compruebo el producto?",
            steps: [
              { say: "Sustituimos x = 1 en los factores y multiplicamos.", tex: String.raw`(2 - 1)(1 + 3 - 2) = 1 \cdot 2 = 2` },
              { say: "Sustituimos x = 1 en el resultado.", tex: String.raw`2 + 5 - 7 + 2 = 2` },
            ],
            result: { say: "Coinciden: el producto está bien hecho." },
          },
        ],
      },
    ],
  },

  /* 4 · Factor común: 8x³y − 12x²y² + 4x²y = 4x²y(2x − 3y + 1). */
  {
    id: "e4e-expresiones-factor-comun",
    setId: "e4e-expresiones",
    index: 8,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "expr4-fc-que-es",
            question: "¿Qué es sacar factor común?",
            steps: [
              { say: "Buscamos lo que se repite multiplicando en todos los términos." },
              { say: "Lo sacamos fuera de un paréntesis: es la propiedad distributiva al revés.", tex: String.raw`ab + ac = a\,(b + c)` },
            ],
            result: { say: "Sacar factor común es convertir una suma en un producto." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "expr4-fc-mcd",
            question: "¿Por qué el m.c.d. y no el m.c.m.?",
            steps: [
              { say: "Buscamos un número que divida a 8, 12 y 4 a la vez: un divisor común." },
              { say: "Elegimos el mayor para sacar todo lo posible.", tex: String.raw`8 = 4 \cdot 2 \qquad 12 = 4 \cdot 3 \qquad 4 = 4 \cdot 1` },
            ],
            result: { say: "Sacamos el máximo común divisor, que aquí es 4." },
          },
          {
            id: "expr4-fc-signo",
            question: "¿Qué pasa con el signo menos del 12?",
            steps: [
              { say: "Sacamos el 4 positivo y dejamos el signo dentro del paréntesis.", tex: String.raw`-12x^2y^2 = 4x^2y \cdot (-3y)` },
            ],
            result: { say: "El signo se queda con su término, dentro del paréntesis." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "expr4-fc-menor-potencia",
            question: "¿Por qué la menor potencia y no la mayor?",
            steps: [
              { say: "Miramos la x en cada término: x³, x² y x². Todos tienen al menos x²." },
              { say: "No podemos sacar x³, porque los otros dos solo tienen dos x." },
              { say: "Con la y pasa igual: y, y² e y, así que sacamos y." },
            ],
            result: { say: "Sacamos la menor potencia porque es la que está en todos los términos.", tex: String.raw`x^2 \qquad y` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "expr4-fc-dividir",
            question: "¿Cómo salen 2x, −3y y 1?",
            steps: [
              { say: "Dividimos cada término entre 4x²y.", tex: String.raw`\frac{8x^3y}{4x^2y} = 2x \qquad \frac{-12x^2y^2}{4x^2y} = -3y` },
              { say: "El último es igual al factor común: al dividir nos da 1.", tex: String.raw`\frac{4x^2y}{4x^2y} = 1` },
            ],
            result: { say: "Lo que queda en el paréntesis es cada término dividido entre el factor común." },
          },
          {
            id: "expr4-fc-por-que-1",
            question: "¿Por qué no puedo dejar el último término vacío?",
            steps: [
              { say: "Comprobamos multiplicando sin el 1: nos falta el último término.", tex: String.raw`4x^2y\,(2x - 3y) = 8x^3y - 12x^2y^2` },
              { say: "Con el 1 sí recuperamos los tres.", tex: String.raw`4x^2y \cdot 1 = 4x^2y` },
            ],
            result: { say: "El 1 es el que, multiplicado, devuelve el término 4x²y: no se puede quitar." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "expr4-fc-comprobar",
            question: "¿Cómo compruebo que está bien?",
            steps: [
              { say: "Multiplicamos el factor común por cada término del paréntesis.", tex: String.raw`4x^2y \cdot 2x - 4x^2y \cdot 3y + 4x^2y \cdot 1` },
              { say: "Nos sale la expresión del enunciado.", tex: String.raw`8x^3y - 12x^2y^2 + 4x^2y` },
            ],
            result: { say: "Si al multiplicar vuelve la expresión original, el factor común está bien sacado." },
          },
        ],
      },
    ],
  },

  /* 5 · El camino del jardín: (x + 2)² − x² = 4x + 4. */
  {
    id: "e4e-expresiones-jardin",
    setId: "e4e-expresiones",
    index: 9,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "expr4-jardin-mas-2",
            question: "¿Por qué x + 2 y no x + 1?",
            steps: [
              { say: "Recorremos el lado grande de izquierda a derecha: camino, jardín y camino otra vez.", tex: String.raw`1 + x + 1 = x + 2` },
              { say: "Contamos el camino dos veces, una por cada lado del jardín." },
            ],
            result: { say: "El camino rodea el jardín: suma 1 m por cada lado, 2 m en total." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "expr4-jardin-por-que-restar",
            question: "¿Por qué restamos x²?",
            steps: [
              { say: "Vemos que el cuadrado grande incluye el jardín y el camino." },
              { say: "Quitamos el jardín, que mide x por x, y nos queda solo el camino.", tex: String.raw`\text{camino} = (x + 2)^2 - x^2` },
            ],
            result: { say: "Restamos el jardín al total para quedarnos con el camino." },
          },
          {
            id: "expr4-jardin-cuadrado-suma",
            question: "¿Por qué (x + 2)² no es x² + 4?",
            steps: [
              { say: "Escribimos el cuadrado como producto.", tex: String.raw`(x + 2)^2 = (x + 2)(x + 2)` },
              { say: "Multiplicamos todo por todo: nos salen dos productos cruzados de 2x.", tex: String.raw`x^2 + 2x + 2x + 4 = x^2 + 4x + 4` },
              { say: "Lo comprobamos con x = 1: (1 + 2)² = 9, y 1 + 4 = 5 no da 9." },
            ],
            result: { say: "Falta el doble producto: (a + b)² = a² + 2ab + b².", tex: String.raw`(x + 2)^2 = x^2 + 4x + 4` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "expr4-jardin-se-va-x2",
            question: "¿Dónde ha ido el x²?",
            steps: [{ say: "Restamos x² a x²: se anulan.", tex: String.raw`x^2 + 4x + 4 - x^2 = 4x + 4` }],
            result: { say: "El x² del cuadrado grande se cancela con el del jardín." },
          },
          {
            id: "expr4-jardin-dibujo",
            question: "¿Se puede ver 4x + 4 en el dibujo?",
            steps: [
              { say: "Partimos el camino en cuatro tiras pegadas a los lados del jardín, de x por 1.", tex: String.raw`4 \cdot x \cdot 1 = 4x` },
              { say: "Nos quedan las cuatro esquinas, cuadraditos de 1 por 1.", tex: String.raw`4 \cdot 1 = 4` },
            ],
            result: { say: "Sí: cuatro tiras de área x y cuatro esquinas de área 1." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "expr4-jardin-ejemplo",
            question: "¿Cuánto mide el camino si el jardín tiene 10 m de lado?",
            steps: [
              { say: "Sustituimos x = 10.", tex: String.raw`4 \cdot 10 + 4 = 44` },
              { say: "Lo comprobamos restando áreas.", tex: String.raw`12^2 - 10^2 = 144 - 100 = 44` },
            ],
            result: { say: "El camino ocupa 44 m²: la fórmula funciona.", tex: String.raw`A = 44 \text{ m}^2` },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-expresiones-ortoedro",
    setId: "e4e-expresiones",
    index: 2,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "exp4-ortoedro-1a",
            question: "¿Por qué x · 2x es 2x²?",
            steps: [
              { say: "Multiplicamos los coeficientes, 1 · 2, y sumamos los exponentes de x, 1 + 1." },
            ],
            result: { say: "2x²; por 5, 10x³." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "exp4-ortoedro-2a",
            question: "¿Por qué por 2?",
            steps: [
              { say: "Contamos las caras: dos de cada tamaño, delante y detrás, arriba y abajo, izquierda y derecha." },
            ],
            result: { say: "Tres tamaños, cada uno dos veces." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "exp4-ortoedro-3a",
            question: "¿Por qué 5x + 10x = 15x?",
            steps: [
              { say: "Sumamos términos semejantes: tienen la misma parte con x." },
            ],
            result: { say: "Dentro queda 2x² + 15x." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-expresiones-diferencia-cuadrados",
    setId: "e4e-expresiones",
    index: 3,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "exp4-diferencia-cuadrados-1a",
            question: "¿Por qué el grande primero?",
            steps: [
              { say: "Restamos el pequeño al grande para que la diferencia salga positiva." },
            ],
            result: { say: "(x + 3)² − x²." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "exp4-diferencia-cuadrados-2a",
            question: "¿De dónde sale 6x?",
            steps: [
              { say: "Calculamos el doble producto: 2 · x · 3 = 6x." },
            ],
            result: { say: "Cuadrado del primero, doble producto y cuadrado del segundo." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "exp4-diferencia-cuadrados-3a",
            question: "¿Se ve en un dibujo?",
            steps: [
              { say: "Dibujamos el cuadrado grande y quitamos el pequeño de una esquina: quedan dos tiras de x por 3 y un cuadradito de 3 por 3." },
            ],
            result: { say: "x · 3 + x · 3 + 9 = 6x + 9." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-expresiones-mcm",
    setId: "e4e-expresiones",
    index: 6,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "exp4-mcm-1a",
            question: "¿Por qué 10?",
            steps: [
              { say: "Buscamos el menor número que se puede dividir entre 2 y entre 5." },
            ],
            result: { say: "10." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "exp4-mcm-2a",
            question: "¿Por qué queda 5(x + 1)?",
            steps: [
              { say: "Dividimos 10 entre 2, que es 5, y lo multiplicamos por el numerador entero." },
            ],
            result: { say: "El paréntesis protege al numerador." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "exp4-mcm-3a",
            question: "¿Es la misma expresión?",
            steps: [
              { say: "Comprobamos que no: la hemos multiplicado por 10, así que vale diez veces más." },
            ],
            result: { say: "Sirve para ecuaciones, donde multiplicamos los dos lados." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-expresiones-jardin",
    setId: "e4e-expresiones",
    index: 7,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "exp4-jardin-1a",
            question: "¿Por qué 35?",
            steps: [
              { say: "Dividimos el perímetro entre 2: base y altura juntas suman la mitad." },
            ],
            result: { say: "h = 35 − x." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "exp4-jardin-2a",
            question: "¿Por qué no pongo otra letra?",
            steps: [
              { say: "Escribimos la altura con x porque depende de la base: así nos queda una sola letra." },
            ],
            result: { say: "A = x(35 − x)." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "exp4-jardin-3a",
            question: "¿Qué base da más área?",
            steps: [
              { say: "Probamos valores: con x = 17,5 el jardín es un cuadrado y sale el área mayor, 306,25 m²." },
            ],
            result: { say: "Lo resolveremos con la parábola." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-expresiones-opera-factoriza",
    setId: "e4e-expresiones",
    index: 10,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "exp4-opera-factoriza-1a",
            question: "¿Por qué no hay término con x?",
            steps: [
              { say: "Multiplicamos todo con todo: −3x y +3x se anulan." },
            ],
            result: { say: "Suma por diferencia = diferencia de cuadrados." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "exp4-opera-factoriza-2a",
            question: "¿Cómo sale −50?",
            steps: [
              { say: "Sumamos los números: −9 − 16 − 25 = −50." },
            ],
            result: { say: "2x² − 50." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "exp4-opera-factoriza-3a",
            question: "¿Cómo reconozco x² − 25?",
            steps: [
              { say: "Vemos un cuadrado menos otro cuadrado: x² y 5²." },
            ],
            result: { say: "Se factoriza como (x − 5)(x + 5)." },
          },
        ],
      },
    ],
  },
];

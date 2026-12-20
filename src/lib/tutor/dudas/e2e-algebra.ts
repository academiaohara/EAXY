import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º ESO: dudas de alumno de cada ejercicio del cuaderno `e2e-algebra`
 * (`src/components/lesson/notebook/ejercicios/eso2/AlgebraEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2E_ALGEBRA: ExerciseDoubts[] = [
  /* 0 · «El triple de un número menos su mitad» → 3x − x/2. */
  {
    id: "e2e-algebra-lenguaje",
    setId: "e2e-algebra",
    index: 0,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg2-len-x",
            question: "¿Por qué llamamos x al número?",
            steps: [{ say: "No sabemos cuál es, así que usamos una letra para nombrarlo." }],
            result: { say: "La x representa un número cualquiera." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg2-len-mitad",
            question: "¿Por qué la mitad se escribe x/2?",
            steps: [
              { say: "Calculamos la mitad dividiendo entre 2.", tex: String.raw`\frac{x}{2} = x : 2` },
              { say: "Lo comprobamos con 10: la mitad es 5, y 10/2 = 5." },
            ],
            result: { say: "La mitad es dividir entre 2." },
          },
          {
            id: "alg2-len-triple",
            question: "¿Y por qué el triple es 3x?",
            steps: [{ say: "Multiplicamos por 3: tres veces el número.", tex: String.raw`3x = x + x + x` }],
            result: { say: "Triple es por 3." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg2-len-orden-resta",
            question: "¿Importa el orden de la resta?",
            steps: [
              { say: "Leemos la frase: «el triple menos la mitad». Lo primero es el triple." },
              { say: "Probamos con x = 10 las dos órdenes.", tex: String.raw`30 - 5 = 25 \qquad 5 - 30 = -25` },
            ],
            result: { say: "Sí: en una resta el orden cambia el resultado." },
          },
          {
            id: "alg2-len-simplificar",
            question: "¿Se puede simplificar más?",
            steps: [
              { say: "Escribimos 3x en medios.", tex: String.raw`3x = \frac{6x}{2}` },
              { say: "Restamos.", tex: String.raw`\frac{6x}{2} - \frac{x}{2} = \frac{5x}{2}` },
            ],
            result: { say: "Sí: queda 5x/2, aunque el ejercicio solo pide escribirla." },
          },
        ],
      },
    ],
  },

  /* 1 · 5x² − 2x² + x² = 4x². */
  {
    id: "e2e-algebra-semejantes",
    setId: "e2e-algebra",
    index: 1,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg2-sem-que-es",
            question: "¿Qué quiere decir semejantes?",
            steps: [
              { say: "Miramos la parte de las letras: la misma letra con el mismo exponente." },
              { say: "Comparamos: 5x² y 3x son distintos, porque una lleva x² y la otra x." },
            ],
            result: { say: "Semejantes son los que tienen la misma parte literal." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg2-sem-uno",
            question: "¿Por qué el último x² cuenta como 1?",
            steps: [{ say: "Leemos x² como 1 · x²: el 1 no se escribe.", tex: String.raw`x^2 = 1x^2` }],
            result: { say: "Si no hay número delante, es un 1." },
          },
          {
            id: "alg2-sem-exponente",
            question: "¿Por qué el exponente no cambia?",
            steps: [
              { say: "Lo pensamos como objetos: 5 cuadrados menos 2 cuadrados más 1 cuadrado." },
              { say: "Contamos cuadrados, no los cambiamos: siguen siendo x²." },
            ],
            result: { say: "Al sumar semejantes solo operamos los coeficientes." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg2-sem-4",
            question: "¿De dónde sale el 4?",
            steps: [{ say: "Operamos los coeficientes.", tex: String.raw`5 - 2 + 1 = 4` }],
            result: { say: "Cuatro cuadrados de lado x.", tex: String.raw`4x^2` },
          },
        ],
      },
    ],
  },

  /* 2 · P + Q = 4x² + 2x − 2. */
  {
    id: "e2e-algebra-sumar",
    setId: "e2e-algebra",
    index: 4,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg2-sum-parentesis",
            question: "¿Se pueden quitar los paréntesis?",
            steps: [
              { say: "Miramos el signo de delante: es un más." },
              { say: "Con un más delante quitamos los paréntesis sin cambiar ningún signo." },
            ],
            result: { say: "Sí: al sumar, los signos se quedan igual." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg2-sum-mismo-grado",
            question: "¿Qué es «del mismo grado»?",
            steps: [{ say: "Agrupamos los términos con la misma potencia de x: x² con x², x con x, y números con números." }],
            result: { say: "Solo juntamos términos semejantes." },
          },
          {
            id: "alg2-sum-2x",
            question: "¿Por qué −2x + 4x da 2x?",
            steps: [{ say: "Sumamos los coeficientes: debemos 2 y tenemos 4, nos quedan 2.", tex: String.raw`-2 + 4 = 2` }],
            result: { say: "Queda +2x." },
          },
          {
            id: "alg2-sum-menos-2",
            question: "¿Por qué 5 − 7 da −2?",
            steps: [{ say: "Restamos: a 5 le quitamos 7 y nos pasamos 2 del cero.", tex: String.raw`5 - 7 = -2` }],
            result: { say: "Da negativo porque quitamos más de lo que hay." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg2-sum-ordenar",
            question: "¿Por qué hay que ordenarlo?",
            steps: [{ say: "Lo ordenamos de mayor a menor grado por costumbre: así se lee y se compara más fácil." }],
            result: { say: "No cambia el valor; es para escribirlo claro." },
          },
        ],
      },
    ],
  },

  /* 3 · (x + 3)(x + 2) = x² + 5x + 6. */
  {
    id: "e2e-algebra-multiplicar",
    setId: "e2e-algebra",
    index: 5,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg2-mul-todos",
            question: "¿Por qué cuatro multiplicaciones?",
            steps: [
              { say: "Multiplicamos cada término del primero por cada uno del segundo." },
              { say: "Tenemos 2 términos por 2 términos: 4 productos.", tex: String.raw`2 \cdot 2 = 4` },
            ],
            result: { say: "Todo por todo: ninguno se queda sin multiplicar." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg2-mul-rectangulo",
            question: "¿Qué tiene que ver con un rectángulo?",
            steps: [
              { say: "Dibujamos un rectángulo de lados x + 3 y x + 2: su área es el producto." },
              { say: "Lo partimos en cuatro piezas: x · x, x · 2, 3 · x y 3 · 2." },
            ],
            result: { say: "Cada producto es el área de una pieza." },
          },
          {
            id: "alg2-mul-x-por-x",
            question: "¿Por qué x · x es x²?",
            steps: [{ say: "Multiplicamos un número por sí mismo: eso es elevar al cuadrado.", tex: String.raw`x \cdot x = x^2` }],
            result: { say: "Es un cuadrado de lado x." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg2-mul-5x",
            question: "¿Por qué 2x + 3x da 5x?",
            steps: [{ say: "Juntamos los términos semejantes.", tex: String.raw`2x + 3x = 5x` }],
            result: { say: "Son dos tiras de la misma forma: 2 más 3 son 5." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "alg2-mul-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Damos el valor x = 1 al producto.", tex: String.raw`(1 + 3)(1 + 2) = 4 \cdot 3 = 12` },
              { say: "Lo damos al resultado.", tex: String.raw`1 + 5 + 6 = 12` },
            ],
            result: { say: "Coinciden: está bien." },
          },
        ],
      },
    ],
  },

  /* 4 · P(−2) con P = 2x² − 3x + 1 → 15. */
  {
    id: "e2e-algebra-valor",
    setId: "e2e-algebra",
    index: 8,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg2-val-parentesis",
            question: "¿Por qué hay que poner el −2 entre paréntesis?",
            steps: [
              { say: "Queremos elevar al cuadrado el −2 entero, con su signo.", tex: String.raw`(-2)^2 = 4` },
              { say: "Sin paréntesis solo elevamos el 2.", tex: String.raw`-2^2 = -4` },
            ],
            result: { say: "El paréntesis hace que el signo también cuente." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg2-val-4",
            question: "¿Por qué (−2)² da 4 y no −4?",
            steps: [{ say: "Multiplicamos −2 por −2: menos por menos, más.", tex: String.raw`(-2) \cdot (-2) = 4` }],
            result: { say: "Un cuadrado no es negativo." },
          },
          {
            id: "alg2-val-6",
            question: "¿Por qué −3 · (−2) da +6?",
            steps: [{ say: "Aplicamos la regla de los signos: menos por menos, más.", tex: String.raw`-3 \cdot (-2) = 6` }],
            result: { say: "Da +6." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg2-val-suma",
            question: "¿De dónde sale el 8?",
            steps: [{ say: "Multiplicamos el 2 por el 4.", tex: String.raw`2 \cdot 4 = 8` }],
            result: { say: "8 + 6 + 1 = 15." },
          },
        ],
      },
    ],
  },

  /* 5 · 6x³ − 9x² + 3x = 3x(2x² − 3x + 1). */
  {
    id: "e2e-algebra-factor",
    setId: "e2e-algebra",
    index: 9,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg2-fac-mcd",
            question: "¿Por qué el m.c.d. es 3?",
            steps: [
              { say: "Buscamos el mayor número que divide a 6, a 9 y a 3." },
              { say: "Probamos: 3 divide a los tres, y no hay ninguno mayor.", tex: String.raw`6 = 3 \cdot 2 \qquad 9 = 3 \cdot 3 \qquad 3 = 3 \cdot 1` },
            ],
            result: { say: "El m.c.d. es 3." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg2-fac-menor",
            question: "¿Por qué la x con el menor exponente?",
            steps: [
              { say: "Buscamos lo que está en todos los términos: el último solo tiene una x." },
              { say: "No podemos sacar x², porque 3x no la tiene." },
            ],
            result: { say: "Sacamos lo que se repite en todos: una x." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg2-fac-dividir",
            question: "¿Cómo sale 2x²?",
            steps: [
              { say: "Dividimos los números: 6 entre 3.", tex: String.raw`6 : 3 = 2` },
              { say: "Dividimos las x: restamos exponentes.", tex: String.raw`x^3 : x = x^2` },
            ],
            result: { say: "6x³ entre 3x es 2x²." },
          },
          {
            id: "alg2-fac-uno",
            question: "¿Por qué 3x : 3x da 1 y no 0?",
            steps: [{ say: "Dividimos algo entre sí mismo: siempre da 1.", tex: String.raw`\frac{3x}{3x} = 1` }],
            result: { say: "Da 1, y ese 1 hay que escribirlo." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "alg2-fac-comprobar",
            question: "¿Cómo se comprueba multiplicando?",
            steps: [
              { say: "Multiplicamos 3x por cada término del paréntesis.", tex: String.raw`3x \cdot 2x^2 = 6x^3 \qquad 3x \cdot (-3x) = -9x^2 \qquad 3x \cdot 1 = 3x` },
            ],
            result: { say: "Vuelve a salir la expresión de partida." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-algebra-granja",
    setId: "e2e-algebra",
    index: 2,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg2-gra-letras",
            question: "¿Por qué se usan letras?",
            steps: [
              { say: "No sabemos cuántos animales hay: usamos una letra para cada cantidad." },
              { say: "Así escribimos una expresión que sirve para cualquier granja." },
            ],
            result: { say: "Cada letra es un número que no conocemos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg2-gra-4c",
            question: "¿Por qué 4C?",
            steps: [
              { say: "Contamos las patas de C caballos: 4 por cada uno, C veces." },
              { say: "Lo escribimos 4C, sin el signo de multiplicar." },
            ],
            result: { say: "4C son las patas de los caballos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg2-gra-comun",
            question: "¿Son iguales 4C + 4V y 4(C + V)?",
            steps: [
              { say: "Quitamos el paréntesis multiplicando el 4 por cada sumando y nos vuelve a salir 4C + 4V." },
            ],
            result: { say: "Son la misma expresión: una con factor común y otra sin él." },
          },
          {
            id: "alg2-gra-probar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Probamos con 2 caballos, 1 vaca y 3 gallinas: 4 · 3 + 2 · 3 = 18 patas." },
              { say: "Contamos a mano: 8 + 4 + 6 = 18." },
            ],
            result: { say: "La fórmula da lo mismo que contar." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-algebra-parentesis",
    setId: "e2e-algebra",
    index: 3,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg2-par-signo",
            question: "¿Por qué −1 se convierte en +1?",
            steps: [
              { say: "Restamos todo el paréntesis: restamos 2x y restamos −1." },
              { say: "Recordamos que restar un número negativo es sumarlo." },
            ],
            result: { say: "Un menos delante del paréntesis cambia todos los signos de dentro." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg2-par-semejantes",
            question: "¿Por qué junto solo los que llevan x?",
            steps: [
              { say: "Sumamos monomios semejantes: misma parte literal." },
              { say: "Un número suelto y un término con x no los podemos juntar." },
            ],
            result: { say: "Las x con las x, los números con los números." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg2-par-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Damos un valor, por ejemplo x = 1, a la expresión de partida: 4 − 1 + 5 − 2 = 6." },
              { say: "Lo hacemos en la reducida: 3 + 3 = 6." },
            ],
            result: { say: "Dan lo mismo: la reducción está bien." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-algebra-estanque",
    setId: "e2e-algebra",
    index: 6,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg2-est-menos",
            question: "¿Por qué es menos 4m y no más?",
            steps: [
              { say: "La bomba saca agua: el estanque pierde, así que restamos." },
              { say: "Si fuera un grifo que echa agua, sumaríamos: 4 500 + 4m." },
            ],
            result: { say: "Sacar agua es restar." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg2-est-valor",
            question: "¿Qué es el valor numérico?",
            steps: [
              { say: "Cambiamos la letra por un número y hacemos las cuentas." },
              { say: "Hacemos primero la multiplicación, 4 · 60 = 240, y luego la resta." },
            ],
            result: { say: "Para m = 60, C vale 4 260." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg2-est-cero",
            question: "¿Por qué igualamos a 4 500?",
            steps: [
              { say: "Buscamos cuándo C = 0: 4 500 − 4m = 0." },
              { say: "Pasamos 4m al otro lado y nos queda 4m = 4 500." },
            ],
            result: { say: "Se vacía cuando lo que ha salido es todo lo que había." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "alg2-est-horas",
            question: "¿Cómo paso 1 125 minutos a horas?",
            steps: [
              { say: "Dividimos entre 60: el cociente son horas y el resto, minutos.", tex: String.raw`1\,125 = 60 \cdot 18 + 45` },
            ],
            result: { say: "18 horas y 45 minutos." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-algebra-factura",
    setId: "e2e-algebra",
    index: 7,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg2-fac-lectura",
            question: "¿Por qué se resta la lectura anterior?",
            steps: [
              { say: "Vemos que el contador acumula todo lo gastado desde siempre." },
              { say: "Restamos la lectura del mes pasado y nos queda solo lo de este mes." },
            ],
            result: { say: "Gasto del mes = lectura actual − lectura anterior." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg2-fac-121",
            question: "¿Por qué por 1,21?",
            steps: [
              { say: "Sumamos al precio su 21 %: el 100 % más el 21 % es el 121 %." },
              { say: "Escribimos 121 % como 1,21." },
            ],
            result: { say: "Multiplicar por 1,21 añade el 21 % de un golpe." },
          },
          {
            id: "alg2-fac-corchete",
            question: "¿Hace falta el corchete?",
            steps: [
              { say: "Aplicamos el IVA a todo, a lo fijo y a lo gastado." },
              { say: "Sin corchete, el 1,21 solo nos multiplicaría una parte." },
            ],
            result: { say: "El corchete hace que el IVA afecte a la suma entera." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg2-fac-30",
            question: "¿De dónde sale 30?",
            steps: [
              { say: "Multiplicamos los 150 kWh por los 0,20 € que cuesta cada uno." },
            ],
            result: { say: "La energía gastada cuesta 30 €." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "alg2-fac-cuenta",
            question: "¿Cómo sale 47,19?",
            steps: [
              { say: "Multiplicamos 39 por 1,21 por partes: 39 + 39 · 0,21." },
              { say: "Calculamos 39 · 0,21 = 8,19 y sumamos: 39 + 8,19 = 47,19." },
            ],
            result: { say: "La factura es de 47,19 €." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-algebra-diagonales",
    setId: "e2e-algebra",
    index: 10,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg2-dia-menos3",
            question: "¿Por qué menos 3?",
            steps: [
              { say: "Contamos los vértices a los que no podemos ir: el mismo y los dos de al lado." },
              { say: "Hacia los vecinos lo que trazamos es un lado, no una diagonal." },
            ],
            result: { say: "De cada vértice salen n − 3 diagonales." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg2-dia-por-n",
            question: "¿Por qué multiplicamos por n?",
            steps: [
              { say: "Repetimos lo mismo en cada uno de los n vértices." },
            ],
            result: { say: "En total trazamos n(n − 3) diagonales, contando repetidas." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg2-dia-entre2",
            question: "¿Por qué se cuentan dos veces?",
            steps: [
              { say: "Trazamos la diagonal de A a C desde A, y otra vez desde C." },
              { say: "Es la misma diagonal: por eso dividimos entre 2." },
            ],
            result: { say: "Cada diagonal tiene dos extremos." },
          },
          {
            id: "alg2-dia-hexagono",
            question: "¿Funciona con el hexágono del dibujo?",
            steps: [
              { say: "Sustituimos n = 6.", tex: String.raw`\frac{6 \cdot 3}{2} = 9` },
              { say: "Contamos en el dibujo: salen 9 diagonales." },
            ],
            result: { say: "La fórmula y el dibujo coinciden." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "alg2-dia-17",
            question: "¿De dónde sale el 17?",
            steps: [
              { say: "Restamos 3 a los 20 lados: 20 − 3 = 17." },
              { say: "Multiplicamos y dividimos: 340 : 2 = 170." },
            ],
            result: { say: "El polígono de 20 lados tiene 170 diagonales." },
          },
        ],
      },
    ],
  },
];

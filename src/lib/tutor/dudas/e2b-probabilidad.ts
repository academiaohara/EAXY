import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º Bachillerato · Probabilidad: dudas de alumno de cada ejercicio del cuaderno
 * `e2b-probabilidad` (`src/components/lesson/notebook/ejercicios/bach2/ProbabilidadEjercicios.tsx`). Una entrada por
 * ejercicio, con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2B_PROBABILIDAD: ExerciseDoubts[] = [
  {
    id: "e2b-probabilidad-propiedades",
    setId: "e2b-probabilidad",
    index: 0,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prob2-prop-sumar",
            question: "¿Por qué P(A) + P(B) da más de 1?",
            steps: [
              { say: "Sumamos y vemos que da 1,1.", tex: String.raw`0{,}6 + 0{,}5 = 1{,}1` },
              { say: "Notamos que A y B se solapan: al sumar, la parte común la contamos dos veces." },
            ],
            result: { say: "No es un error: indica que A y B tienen intersección." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prob2-prop-despejar",
            question: "¿Cómo se despeja la intersección?",
            steps: [
              { say: "Partimos de la fórmula de la unión.", tex: String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B)` },
              { say: "Pasamos la intersección a la izquierda y la unión a la derecha.", tex: String.raw`P(A \cap B) = P(A) + P(B) - P(A \cup B)` },
            ],
            result: { say: "Es la misma fórmula, despejando la otra incógnita." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prob2-prop-zonas",
            question: "¿Qué vale cada zona del diagrama?",
            steps: [
              { say: "Restamos la intersección a A.", tex: String.raw`P(\text{solo } A) = 0{,}6 - 0{,}3 = 0{,}3` },
              { say: "Restamos la intersección a B.", tex: String.raw`P(\text{solo } B) = 0{,}5 - 0{,}3 = 0{,}2` },
              { say: "Sumamos las tres zonas y comprobamos que da la unión.", tex: String.raw`0{,}3 + 0{,}3 + 0{,}2 = 0{,}8` },
            ],
            result: { say: "Solo A 0,3; los dos 0,3; solo B 0,2. Suman 0,8." },
          },
          {
            id: "prob2-prop-independientes",
            question: "¿Son A y B independientes?",
            steps: [
              { say: "Multiplicamos las probabilidades.", tex: String.raw`0{,}6 \cdot 0{,}5 = 0{,}3` },
              { say: "Comparamos con la intersección, que también es 0,3: coinciden." },
            ],
            result: { say: "Sí, en este caso son independientes." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prob2-prop-morgan",
            question: "¿Qué dice exactamente De Morgan?",
            steps: [
              { say: "Leemos el contrario de la unión: no ocurre «A o B», o sea, no ocurre ninguno.", tex: String.raw`\overline{A \cup B} = \overline{A} \cap \overline{B}` },
              { say: "Leemos la otra ley: lo contrario de que ocurran los dos es que falle al menos uno.", tex: String.raw`\overline{A \cap B} = \overline{A} \cup \overline{B}` },
            ],
            result: { say: "Al negar, la unión pasa a intersección y la intersección a unión." },
          },
          {
            id: "prob2-prop-02",
            question: "¿De dónde sale el 0,2?",
            steps: [{ say: "Restamos la unión de 1.", tex: String.raw`1 - 0{,}8 = 0{,}2` }],
            result: { say: "Es lo que queda fuera de los dos círculos." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prob2-prop-alguno-no",
            question: "¿Y la probabilidad de que no ocurra alguno de los dos?",
            steps: [{ say: "Usamos la segunda ley de De Morgan y restamos de 1.", tex: String.raw`P(\overline{A} \cup \overline{B}) = 1 - 0{,}3 = 0{,}7` }],
            result: { say: "Es el contrario de que ocurran los dos: 0,7." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-probabilidad-combinatorios",
    setId: "e2b-probabilidad",
    index: 1,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prob2-comb-libros",
            question: "¿Elegir A, B, C es distinto de elegir C, B, A?",
            steps: [
              { say: "Pensamos en lo que nos llevamos: los mismos tres libros en los dos casos." },
              { say: "Concluimos que el orden no cambia el grupo, así que cuentan como una sola elección." },
            ],
            result: { say: "No: es el mismo grupo de libros." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prob2-comb-tipo",
            question: "¿Cómo distingo combinaciones de variaciones?",
            steps: [
              { say: "Nos preguntamos si importa el orden: si cambiar el orden da otro resultado, son variaciones." },
              { say: "Ponemos un ejemplo: elegir presidente, secretario y tesorero son variaciones; elegir un comité, combinaciones." },
            ],
            result: { say: "Si el orden importa, variaciones; si no, combinaciones." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prob2-comb-por-que-6",
            question: "¿Por qué se divide entre 3 · 2 · 1?",
            steps: [
              { say: "Contamos primero con orden: 10 para el primero, 9 para el segundo, 8 para el tercero.", tex: String.raw`10 \cdot 9 \cdot 8 = 720` },
              { say: "Vemos que cada grupo de 3 libros aparece en 3 · 2 · 1 = 6 órdenes distintos." },
              { say: "Dividimos entre 6 para contar cada grupo una sola vez." },
            ],
            result: { say: "Dividimos entre las formas de ordenar 3 libros, porque el orden no cuenta." },
          },
          {
            id: "prob2-comb-factorial",
            question: "¿No era con factoriales?",
            steps: [
              { say: "Escribimos la fórmula con factoriales.", tex: String.raw`\binom{10}{3} = \frac{10!}{3!\,7!}` },
              { say: "Simplificamos 7! arriba y abajo: queda 10 · 9 · 8 entre 3!." },
            ],
            result: { say: "Es la misma fórmula, ya simplificada." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prob2-comb-operar",
            question: "¿Cómo se simplifica más rápido?",
            steps: [
              { say: "Simplificamos antes de multiplicar: 9 entre 3 es 3, y 8 entre 2 es 4.", tex: String.raw`10 \cdot 3 \cdot 4 = 120` },
            ],
            result: { say: "Simplificando primero se evitan números grandes." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prob2-comb-dejar",
            question: "¿Por qué elegir 3 de 10 da lo mismo que elegir 7?",
            steps: [
              { say: "Pensamos que elegir los 3 que me llevo es lo mismo que elegir los 7 que dejo." },
              { say: "Lo escribimos.", tex: String.raw`\binom{10}{3} = \binom{10}{7} = 120` },
            ],
            result: { say: "Cada elección de 3 deja fijada una de 7." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-probabilidad-binomio",
    setId: "e2b-probabilidad",
    index: 3,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prob2-bin-multiplicar",
            question: "¿No es más fácil multiplicar (x + 2) cuatro veces?",
            steps: [
              { say: "Podemos hacerlo, pero son muchas multiplicaciones y es fácil equivocarse." },
              { say: "Usamos el binomio de Newton, que da todos los coeficientes de golpe." },
            ],
            result: { say: "Se puede, pero Newton es más rápido y seguro." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prob2-bin-tartaglia",
            question: "¿Cómo se construye el triángulo de Tartaglia?",
            steps: [
              { say: "Empezamos con un 1 arriba y ponemos 1 en los bordes de cada fila." },
              { say: "Sumamos los dos números de encima para obtener cada número de dentro.", tex: String.raw`1 \quad 3 \quad 3 \quad 1 \to 1 \quad 4 \quad 6 \quad 4 \quad 1` },
            ],
            result: { say: "Cada número es la suma de los dos de encima." },
          },
          {
            id: "prob2-bin-combinatorios",
            question: "¿Qué tienen que ver con los números combinatorios?",
            steps: [{ say: "Vemos que la fila 4 son los combinatorios de 4.", tex: String.raw`\binom{4}{0},\ \binom{4}{1},\ \binom{4}{2},\ \binom{4}{3},\ \binom{4}{4}` }],
            result: { say: "Son los mismos números: 1, 4, 6, 4, 1." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prob2-bin-potencias",
            question: "¿Por qué las potencias de x bajan y las de 2 suben?",
            steps: [
              { say: "Vemos que cada término lleva cuatro factores, cada uno x o 2." },
              { say: "Si quitamos una x, ponemos un 2: los exponentes siempre suman 4.", tex: String.raw`x^3 \cdot 2^1 \qquad x^2 \cdot 2^2` },
            ],
            result: { say: "Los exponentes suman siempre el grado, 4." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prob2-bin-coeficientes",
            question: "¿Cómo salen 8, 24 y 32?",
            steps: [
              { say: "Multiplicamos cada coeficiente por la potencia de 2.", tex: String.raw`4 \cdot 2 = 8 \qquad 6 \cdot 4 = 24 \qquad 4 \cdot 8 = 32` },
              { say: "Calculamos el último término.", tex: String.raw`2^4 = 16` },
            ],
            result: { say: "Coeficiente de Tartaglia por la potencia de 2." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prob2-bin-comprobar",
            question: "¿Cómo compruebo el desarrollo?",
            steps: [
              { say: "Sustituimos x = 1 en los dos lados.", tex: String.raw`(1 + 2)^4 = 81` },
              { say: "Sumamos los coeficientes del desarrollo.", tex: String.raw`1 + 8 + 24 + 32 + 16 = 81` },
            ],
            result: { say: "Coinciden: el desarrollo es correcto." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-probabilidad-contingencia",
    setId: "e2b-probabilidad",
    index: 4,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prob2-cont-comparar",
            question: "¿Por qué no comparamos directamente 12 y 24?",
            steps: [
              { say: "Vemos que los grupos no tienen el mismo tamaño: 120 vacunados y 80 no vacunados." },
              { say: "Calculamos proporciones dentro de cada grupo para compararlos de forma justa." },
            ],
            result: { say: "Con grupos de distinto tamaño hay que comparar proporciones, no cantidades." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prob2-cont-tabla",
            question: "¿Cómo se rellena la tabla?",
            steps: [
              { say: "Ponemos los totales de columna: 120 vacunados y 200 − 120 = 80 no vacunados." },
              { say: "Ponemos los enfermos: 12 y 24. Los sanos salen restando.", tex: String.raw`120 - 12 = 108 \qquad 80 - 24 = 56` },
              { say: "Sumamos por filas: 36 enfermos y 164 sanos." },
            ],
            result: { say: "Rellenamos lo que dan y completamos restando y sumando." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prob2-cont-120",
            question: "¿Por qué se divide entre 120 y no entre 200?",
            steps: [
              { say: "Leemos la condición: sabemos que la persona está vacunada." },
              { say: "Reducimos los casos posibles a los 120 vacunados." },
            ],
            result: { say: "Es una condicionada: el total es el grupo de la condición." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prob2-cont-triple",
            question: "¿Qué significa que sea el triple?",
            steps: [
              { say: "Dividimos las dos probabilidades.", tex: String.raw`\frac{0{,}3}{0{,}1} = 3` },
              { say: "Lo interpretamos: un no vacunado tiene tres veces más probabilidad de enfermar." },
            ],
            result: { say: "El riesgo sin vacunar es tres veces el de vacunado." },
          },
          {
            id: "prob2-cont-total",
            question: "¿Y la probabilidad de enfermar en general?",
            steps: [{ say: "Dividimos todos los enfermos entre el total.", tex: String.raw`P(E) = \frac{36}{200} = 0{,}18` }],
            result: { say: "0,18, que queda entre 0,1 y 0,3." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prob2-cont-dependientes",
            question: "¿Enfermar y estar vacunado son independientes?",
            steps: [{ say: "Comparamos P(E | V) = 0,1 con P(E) = 0,18: son distintas." }],
            result: { say: "No: saber si está vacunado cambia la probabilidad de enfermar." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-probabilidad-bayes",
    setId: "e2b-probabilidad",
    index: 7,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prob2-bay-datos",
            question: "¿Qué es cada porcentaje?",
            steps: [
              { say: "Escribimos de qué máquina sale la pieza.", tex: String.raw`P(A) = 0{,}6 \qquad P(B) = 0{,}4` },
              { say: "Escribimos la probabilidad de defecto en cada máquina como condicionada.", tex: String.raw`P(D \mid A) = 0{,}02 \qquad P(D \mid B) = 0{,}05` },
            ],
            result: { say: "El 60 % y el 40 % son de la máquina; el 2 % y el 5 %, de defecto dentro de cada una." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prob2-bay-ramas",
            question: "¿De dónde salen 0,012 y 0,02?",
            steps: [
              { say: "Multiplicamos la rama de A.", tex: String.raw`0{,}6 \cdot 0{,}02 = 0{,}012` },
              { say: "Multiplicamos la rama de B.", tex: String.raw`0{,}4 \cdot 0{,}05 = 0{,}02` },
              { say: "Sumamos las dos ramas que terminan en defectuosa." },
            ],
            result: { say: "Cada número es una rama del árbol." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prob2-bay-menos",
            question: "Si A fabrica más piezas, ¿por qué sale menos de la mitad?",
            steps: [
              { say: "Vemos que A fabrica más, pero con muchos menos defectos: 2 % frente a 5 %." },
              { say: "Imaginamos 1 000 piezas: 600 de A dan 12 defectuosas y 400 de B dan 20.", tex: String.raw`\frac{12}{12 + 20} = \frac{12}{32} = 0{,}375` },
            ],
            result: { say: "B produce menos piezas pero más defectuosas, y gana entre las defectuosas." },
          },
          {
            id: "prob2-bay-b",
            question: "¿Y la probabilidad de que sea de B?",
            steps: [{ say: "Restamos de 1, o dividimos la rama de B.", tex: String.raw`\frac{0{,}02}{0{,}032} = 0{,}625` }],
            result: { say: "0,625; las dos suman 1." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prob2-bay-antes-despues",
            question: "¿Por qué ha bajado de 0,6 a 0,375?",
            steps: [{ say: "Partimos de 0,6 sin saber nada; al saber que es defectuosa, pesa más la máquina que más falla." }],
            result: { say: "La información del defecto actualiza la probabilidad a favor de B." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-probabilidad-comite",
    setId: "e2b-probabilidad",
    index: 8,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prob2-com-laplace",
            question: "¿Por qué podemos usar Laplace?",
            steps: [{ say: "Elegimos al azar: todos los comités tienen la misma probabilidad de salir." }],
            result: { say: "Casos equiprobables: favorables entre posibles." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prob2-com-84",
            question: "¿Cómo sale 84?",
            steps: [
              { say: "Escribimos el combinatorio.", tex: String.raw`\binom{9}{3} = \frac{9 \cdot 8 \cdot 7}{3 \cdot 2 \cdot 1}` },
              { say: "Operamos.", tex: String.raw`\frac{504}{6} = 84` },
            ],
            result: { say: "Hay 84 comités posibles." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prob2-com-multiplicar",
            question: "¿Por qué se multiplican y no se suman?",
            steps: [
              { say: "Vemos que cada pareja de mujeres se puede combinar con cualquiera de los 5 hombres." },
              { say: "Contamos: 6 parejas, cada una con 5 opciones de hombre.", tex: String.raw`6 \cdot 5 = 30` },
            ],
            result: { say: "Multiplicamos porque elegimos mujeres y además hombre." },
          },
          {
            id: "prob2-com-6",
            question: "¿Cómo sale que hay 6 parejas de mujeres?",
            steps: [{ say: "Calculamos el combinatorio.", tex: String.raw`\binom{4}{2} = \frac{4 \cdot 3}{2} = 6` }],
            result: { say: "6 formas de elegir 2 de las 4 mujeres." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prob2-com-simplificar",
            question: "¿Cómo se simplifica 30/84?",
            steps: [{ say: "Dividimos arriba y abajo entre 6.", tex: String.raw`\frac{30}{84} = \frac{5}{14}` }],
            result: { say: "Queda 5/14, unos 0,357." },
          },
          {
            id: "prob2-com-arbol",
            question: "¿Se puede hacer sin combinatoria?",
            steps: [
              { say: "Calculamos un orden concreto: mujer, mujer, hombre.", tex: String.raw`\frac{4}{9} \cdot \frac{3}{8} \cdot \frac{5}{7} = \frac{60}{504}` },
              { say: "Multiplicamos por 3, las posiciones donde puede ir el hombre.", tex: String.raw`3 \cdot \frac{60}{504} = \frac{180}{504} = \frac{5}{14}` },
            ],
            result: { say: "Sí: por árbol sale lo mismo." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prob2-com-otra",
            question: "¿Y que el comité sea solo de hombres?",
            steps: [{ say: "Contamos comités de 3 hombres entre 5.", tex: String.raw`\frac{\binom{5}{3}}{84} = \frac{10}{84} = \frac{5}{42}` }],
            result: { say: "La probabilidad es 5/42." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-probabilidad-parejas",
    setId: "e2b-probabilidad",
    index: 2,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pbb2-parejas-1a",
            question: "¿Por qué combinaciones?",
            steps: [
              { say: "Comprobamos que elegir a Ana y luego a Luis es lo mismo que al revés." },
            ],
            result: { say: "91 casos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pbb2-parejas-2a",
            question: "¿Hay otra forma?",
            steps: [
              { say: "Elegimos a la primera persona: cualquiera vale; la segunda tiene que ser su pareja, 1 de 13." },
            ],
            result: { say: "1/13." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-probabilidad-newton",
    setId: "e2b-probabilidad",
    index: 5,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pbb2-newton-1a",
            question: "¿Qué es el término general?",
            steps: [
              { say: "Recordamos que cada término elige k veces el primer sumando y el resto el segundo." },
            ],
            result: { say: "Con número combinatorio delante." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pbb2-newton-2a",
            question: "¿Por qué (−1)²?",
            steps: [
              { say: "Contamos las veces que elegimos −1: 5 − 3 = 2, un número par." },
            ],
            result: { say: "Signo positivo." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pbb2-newton-3a",
            question: "¿Cómo sale 10?",
            steps: [
              { say: "Calculamos 5 sobre 3: 5 · 4 · 3 entre 3 · 2 · 1." },
            ],
            result: { say: "10 · 8 = 80." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-probabilidad-trasvase",
    setId: "e2b-probabilidad",
    index: 6,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pbb2-trasvase-1a",
            question: "¿Por qué empezar por A?",
            steps: [
              { say: "Seguimos el orden del experimento: primero pasa una bola." },
            ],
            result: { say: "Dos ramas." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pbb2-trasvase-2a",
            question: "¿Por qué 6?",
            steps: [
              { say: "Sumamos la bola que llega a las 5 que había." },
            ],
            result: { say: "3/6 o 2/6." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pbb2-trasvase-3a",
            question: "¿Por qué sumar?",
            steps: [
              { say: "Juntamos los dos caminos que acaban en blanca, que no pueden pasar a la vez." },
            ],
            result: { say: "9/30 + 4/30." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-probabilidad-bayes-trasvase",
    setId: "e2b-probabilidad",
    index: 9,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pbb2-bayes-trasvase-1a",
            question: "¿Por qué Bayes?",
            steps: [
              { say: "Vemos que conocemos el resultado final y preguntamos por la causa." },
            ],
            result: { say: "Probabilidad a posteriori." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pbb2-bayes-trasvase-2a",
            question: "¿Tiene sentido 9/13?",
            steps: [
              { say: "Comparamos con 3/5 de antes: saber que salió blanca hace más probable que pasara una blanca." },
            ],
            result: { say: "Sube del 60 % al 69 %." },
          },
        ],
      },
    ],
  },
];

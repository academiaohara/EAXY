import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º Bachillerato · Probabilidad: dudas de alumno de cada ejercicio del cuaderno
 * `e1b-probabilidad` (`src/components/lesson/notebook/ejercicios/bach1/`). Una entrada por ejercicio,
 * con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1B_PROBABILIDAD: ExerciseDoubts[] = [
  {
    id: "e1b-probabilidad-union",
    setId: "e1b-probabilidad",
    index: 0,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prob-union-simbolos",
            question: "¿Qué significan los símbolos de unión e intersección?",
            steps: [
              { say: "Leemos la unión como «ocurre A o B, o los dos»: al menos uno de ellos.", tex: String.raw`A \cup B` },
              { say: "Leemos la intersección como «ocurren A y B a la vez».", tex: String.raw`A \cap B` },
              { say: "Lo vemos en el diagrama: la unión es todo lo coloreado; la intersección, la zona común." },
            ],
            result: { say: "Unión: A o B. Intersección: A y B a la vez." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prob-union-dos-veces",
            question: "¿Por qué la intersección se cuenta dos veces?",
            steps: [
              { say: "Sumamos P(A): incluye la zona común." },
              { say: "Sumamos P(B): también incluye la zona común, así que ya la llevamos dos veces." },
              { say: "Restamos la intersección una vez para que cuente solo una.", tex: String.raw`P(A) + P(B) - P(A \cap B)` },
            ],
            result: { say: "La zona común está dentro de A y dentro de B; al sumar se repite y hay que quitarla una vez." },
          },
          {
            id: "prob-union-incompatibles",
            question: "¿Y si A y B no pudieran ocurrir a la vez?",
            steps: [
              { say: "Decimos que son incompatibles: la intersección es imposible y vale 0.", tex: String.raw`P(A \cap B) = 0` },
              { say: "Nos queda la suma sin restar nada.", tex: String.raw`P(A \cup B) = P(A) + P(B)` },
            ],
            result: { say: "Si son incompatibles, basta con sumar." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prob-union-zonas",
            question: "¿Se puede ver el 0,7 en el diagrama?",
            steps: [
              { say: "Calculamos la parte de A que no está en B.", tex: String.raw`0{,}5 - 0{,}2 = 0{,}3` },
              { say: "Calculamos la parte de B que no está en A.", tex: String.raw`0{,}4 - 0{,}2 = 0{,}2` },
              { say: "Sumamos las tres zonas sin repetir ninguna.", tex: String.raw`0{,}3 + 0{,}2 + 0{,}2 = 0{,}7` },
            ],
            result: { say: "Sumando zona a zona sale lo mismo.", tex: String.raw`P(A \cup B) = 0{,}7` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prob-union-ninguno",
            question: "¿Por qué «ninguno» es el contrario de la unión?",
            steps: [
              { say: "Pensamos en la unión: ocurre al menos uno de los dos." },
              { say: "Negamos eso: no ocurre ni A ni B. Es justo lo que queda fuera de los dos círculos." },
              { say: "Restamos de 1, porque un suceso y su contrario suman siempre 1.", tex: String.raw`1 - 0{,}7 = 0{,}3` },
            ],
            result: { say: "Ninguno es el complementario de la unión.", tex: String.raw`P(\overline{A} \cap \overline{B}) = 1 - P(A \cup B)` },
          },
          {
            id: "prob-union-barra",
            question: "¿Qué significa la raya encima de A?",
            steps: [
              { say: "Usamos la raya para el suceso contrario: no ocurre A." },
              { say: "Calculamos su probabilidad restando de 1.", tex: String.raw`P(\overline{A}) = 1 - 0{,}5 = 0{,}5` },
            ],
            result: { say: "La raya indica el contrario del suceso." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prob-union-solo-uno",
            question: "¿Y la probabilidad de que ocurra solo uno de los dos?",
            steps: [
              { say: "Quitamos de la unión la zona común.", tex: String.raw`0{,}7 - 0{,}2 = 0{,}5` },
              { say: "Lo comprobamos sumando solo A y solo B.", tex: String.raw`0{,}3 + 0{,}2 = 0{,}5` },
            ],
            result: { say: "Exactamente uno: 0,5." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-probabilidad-condicionada",
    setId: "e1b-probabilidad",
    index: 1,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prob-cond-que-piden",
            question: "¿No es lo mismo que la probabilidad de chica que hace deporte?",
            steps: [
              { say: "Distinguimos dos preguntas: elegir a cualquiera de los 60 y que sea chica deportista, o elegir ya entre las chicas." },
              { say: "Calculamos la primera, entre los 60.", tex: String.raw`P(D \cap M) = \frac{18}{60} = 0{,}3` },
              { say: "Notamos que el enunciado dice «elegida una chica»: ya sabemos que es chica. Es la segunda." },
            ],
            result: { say: "No: nos piden la probabilidad sabiendo que es chica, que es una condicionada." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prob-cond-reducir",
            question: "¿Por qué nos olvidamos de los chicos?",
            steps: [
              { say: "Usamos la información que nos dan: la persona elegida es chica." },
              { say: "Descartamos a los 30 chicos, porque ya no pueden salir: los casos posibles pasan a ser 30." },
            ],
            result: { say: "La condición reduce el total a los casos que la cumplen." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prob-cond-barra",
            question: "¿Cómo se lee P(D | M)?",
            steps: [
              { say: "Leemos la barra vertical como «sabiendo que»: probabilidad de D sabiendo que ocurre M." },
              { say: "Ponemos a la derecha la condición y a la izquierda lo que queremos saber.", tex: String.raw`P(D \mid M)` },
            ],
            result: { say: "Probabilidad de que haga deporte sabiendo que es chica." },
          },
          {
            id: "prob-cond-formula",
            question: "¿Se puede hacer con la fórmula?",
            steps: [
              { say: "Escribimos la fórmula de la condicionada.", tex: String.raw`P(D \mid M) = \frac{P(D \cap M)}{P(M)}` },
              { say: "Calculamos las dos probabilidades sobre el total de 60.", tex: String.raw`P(D \cap M) = \frac{18}{60} = 0{,}3 \qquad P(M) = \frac{30}{60} = 0{,}5` },
              { say: "Dividimos.", tex: String.raw`\frac{0{,}3}{0{,}5} = 0{,}6` },
            ],
            result: { say: "Sale lo mismo: la fórmula hace la reducción del total por nosotros.", tex: String.raw`P(D \mid M) = 0{,}6` },
          },
          {
            id: "prob-cond-al-reves",
            question: "¿Es lo mismo que P(M | D)?",
            steps: [
              { say: "Cambiamos la condición: ahora sabemos que hace deporte y preguntamos si es chica." },
              {
                say: "Necesitamos saber cuántos hacen deporte en total, y el enunciado no lo da.",
                note: "Si, por ejemplo, hicieran deporte 36 alumnos, sería 18/36 = 0,5: distinto de 0,6.",
              },
            ],
            result: { say: "No: cambiar el orden cambia la condición, y en general la probabilidad." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prob-cond-no-deporte",
            question: "¿Y la probabilidad de que una chica no haga deporte?",
            steps: [
              { say: "Restamos de 1 dentro de la misma condición.", tex: String.raw`1 - 0{,}6 = 0{,}4` },
              { say: "Lo comprobamos contando: 12 de las 30 chicas no hacen deporte.", tex: String.raw`\frac{12}{30} = 0{,}4` },
            ],
            result: { say: "Un 0,4: el contrario también se calcula dentro de la condición." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-probabilidad-independientes",
    setId: "e1b-probabilidad",
    index: 3,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prob-ind-que-es",
            question: "¿Qué significa que dos sucesos sean independientes?",
            steps: [
              { say: "Decimos que son independientes si saber que ha ocurrido uno no cambia la probabilidad del otro." },
              { say: "Lo escribimos con la condicionada.", tex: String.raw`P(A \mid B) = P(A)` },
              { say: "Pensamos en un ejemplo: lanzar dos monedas; lo que salga en una no influye en la otra." },
            ],
            result: { say: "Independientes: uno no da información sobre el otro." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prob-ind-por-que-multiplicar",
            question: "¿Por qué multiplicamos P(A) por P(B)?",
            steps: [
              { say: "Partimos de la fórmula de la intersección con la condicionada.", tex: String.raw`P(A \cap B) = P(B) \cdot P(A \mid B)` },
              { say: "Si son independientes, cambiamos la condicionada por P(A).", tex: String.raw`P(A \cap B) = P(B) \cdot P(A)` },
              { say: "Calculamos ese producto para ver si coincide con la intersección que nos dan.", tex: String.raw`0{,}3 \cdot 0{,}5 = 0{,}15` },
            ],
            result: { say: "Si fueran independientes, la intersección tendría que ser el producto; lo calculamos para comprobarlo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prob-ind-otra-forma",
            question: "¿Hay otra forma de comprobarlo?",
            steps: [
              { say: "Calculamos la probabilidad de A sabiendo B.", tex: String.raw`P(A \mid B) = \frac{0{,}15}{0{,}5} = 0{,}3` },
              { say: "Comparamos con P(A), que también es 0,3: saber B no cambia nada." },
            ],
            result: { say: "Sí: P(A | B) = P(A), así que son independientes.", tex: String.raw`P(A \mid B) = P(A) = 0{,}3` },
          },
          {
            id: "prob-ind-no-coinciden",
            question: "¿Y si no hubieran coincidido?",
            steps: [
              { say: "Suponemos que la intersección fuera 0,25.", tex: String.raw`0{,}25 \quad \text{frente a} \quad 0{,}15` },
              { say: "Concluimos que serían dependientes: saber uno cambiaría la probabilidad del otro.", tex: String.raw`P(A \mid B) = \frac{0{,}25}{0{,}5} = 0{,}5` },
            ],
            result: { say: "Si el producto no coincide con la intersección, son dependientes." },
          },
          {
            id: "prob-ind-incompatibles",
            question: "¿Independientes es lo mismo que incompatibles?",
            steps: [
              { say: "Recordamos que incompatibles significa que no pueden ocurrir a la vez: intersección 0." },
              { say: "Vemos que aquí la intersección es 0,15, así que no son incompatibles, y aun así son independientes." },
              {
                say: "Notamos que dos sucesos incompatibles con probabilidad positiva son dependientes: si ocurre uno, el otro ya no puede.",
              },
            ],
            result: { say: "No: son ideas distintas. Incompatibles es no coincidir; independientes, no influirse." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prob-ind-union",
            question: "¿Cuánto vale la unión en este caso?",
            steps: [
              { say: "Aplicamos la fórmula de la unión.", tex: String.raw`0{,}3 + 0{,}5 - 0{,}15 = 0{,}65` },
            ],
            result: { say: "La unión es 0,65.", tex: String.raw`P(A \cup B) = 0{,}65` },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-probabilidad-total",
    setId: "e1b-probabilidad",
    index: 4,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prob-tot-moneda",
            question: "¿Para qué sirve la moneda?",
            steps: [
              { say: "Usamos la moneda para elegir la urna: cara, la 1; cruz, la 2." },
              { say: "Deducimos que cada urna tiene probabilidad un medio de ser elegida.", tex: String.raw`P(U_1) = P(U_2) = \frac{1}{2}` },
            ],
            result: { say: "La moneda reparte las urnas al 50 %." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prob-tot-caminos",
            question: "¿Por qué hay que separar en dos caminos?",
            steps: [
              { say: "Vemos que la probabilidad de roja depende de la urna: en la 1 hay muchas rojas y en la 2 pocas." },
              { say: "Separamos los casos: primero elegimos urna y luego sacamos la bola. Así cada caso es fácil de calcular." },
            ],
            result: { say: "Cada urna da una probabilidad distinta; las tratamos por separado y luego juntamos." },
          },
          {
            id: "prob-tot-por-que-no-juntar",
            question: "¿Por qué no juntamos las 10 bolas y hacemos 4 de 10?",
            steps: [
              { say: "Contamos las rojas de las dos urnas juntas.", tex: String.raw`\frac{3 + 1}{5 + 5} = \frac{4}{10}` },
              {
                say: "Vemos que aquí sale igual, pero solo porque las dos urnas tienen el mismo número de bolas (5) y la moneda es justa.",
                note: "Con 5 bolas en una urna y 10 en la otra, juntarlas daría un resultado falso.",
              },
            ],
            result: { say: "Coincide por casualidad; el método que siempre funciona es el del árbol." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prob-tot-multiplicar",
            question: "¿Por qué se multiplica a lo largo de cada rama?",
            steps: [
              { say: "Pensamos en la rama de la urna 1: tienen que pasar dos cosas seguidas, elegir esa urna y sacar roja." },
              { say: "Multiplicamos: la mitad de las veces elegimos la urna 1, y de esas, 3 de cada 5 sale roja.", tex: String.raw`\frac{1}{2} \cdot \frac{3}{5} = \frac{3}{10}` },
            ],
            result: { say: "Multiplicamos porque deben ocurrir las dos cosas: urna y bola." },
          },
          {
            id: "prob-tot-sumar",
            question: "¿Y por qué después se suman las ramas?",
            steps: [
              { say: "Vemos que los dos caminos no pueden darse a la vez: o se eligió la urna 1 o la 2." },
              { say: "Sumamos, como en la unión de sucesos incompatibles." },
            ],
            result: { say: "Sumamos porque la roja sale por un camino o por el otro, nunca por los dos." },
          },
          {
            id: "prob-tot-3-5",
            question: "¿De dónde salen 3/5 y 1/5?",
            steps: [
              { say: "Contamos en la urna 1: 3 rojas de 5 bolas.", tex: String.raw`P(R \mid U_1) = \frac{3}{5}` },
              { say: "Contamos en la urna 2: 1 roja de 5 bolas.", tex: String.raw`P(R \mid U_2) = \frac{1}{5}` },
            ],
            result: { say: "Son las probabilidades de roja dentro de cada urna." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prob-tot-simplificar",
            question: "¿Cómo pasamos de 4/10 a 2/5?",
            steps: [
              { say: "Sumamos las fracciones, que ya tienen el mismo denominador.", tex: String.raw`\frac{3}{10} + \frac{1}{10} = \frac{4}{10}` },
              { say: "Simplificamos dividiendo arriba y abajo entre 2.", tex: String.raw`\frac{4}{10} = \frac{2}{5} = 0{,}4` },
            ],
            result: { say: "Sumamos y simplificamos.", tex: String.raw`P(R) = \frac{2}{5}` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prob-tot-azul",
            question: "¿Y la probabilidad de azul?",
            steps: [
              { say: "Restamos de 1, porque la bola o es roja o es azul.", tex: String.raw`1 - \frac{2}{5} = \frac{3}{5}` },
              { say: "Lo comprobamos por el árbol.", tex: String.raw`\frac{1}{2} \cdot \frac{2}{5} + \frac{1}{2} \cdot \frac{4}{5} = \frac{6}{10} = \frac{3}{5}` },
            ],
            result: { say: "La probabilidad de azul es 3/5." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-probabilidad-bayes",
    setId: "e1b-probabilidad",
    index: 8,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prob-bayes-que-piden",
            question: "¿En qué se diferencia de lo que calculamos antes?",
            steps: [
              { say: "Recordamos que antes íbamos de la urna a la bola: sabiendo la urna, ¿sale roja?" },
              { say: "Vemos que ahora vamos al revés: ya sabemos que salió roja y nos preguntamos de qué urna vino.", tex: String.raw`P(U_1 \mid R)` },
            ],
            result: { say: "Nos piden la probabilidad de la causa sabiendo el resultado: eso es Bayes." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prob-bayes-formula",
            question: "¿De dónde sale la fórmula de Bayes?",
            steps: [
              { say: "Escribimos la condicionada que buscamos.", tex: String.raw`P(U_1 \mid R) = \frac{P(U_1 \cap R)}{P(R)}` },
              { say: "Cambiamos la intersección por el producto de la rama del árbol.", tex: String.raw`P(U_1 \cap R) = P(U_1) \cdot P(R \mid U_1)` },
              { say: "Sustituimos y nos queda Bayes." },
            ],
            result: { say: "Bayes es la condicionada con la intersección escrita como la rama del árbol." },
          },
          {
            id: "prob-bayes-idea",
            question: "¿Qué quiere decir «la rama que nos interesa entre todas las que dan roja»?",
            steps: [
              { say: "Miramos las ramas que acaban en roja: la de la urna 1, con 3/10, y la de la urna 2, con 1/10." },
              { say: "Calculamos qué parte del total de rojas viene por la urna 1.", tex: String.raw`\frac{3/10}{3/10 + 1/10}` },
            ],
            result: { say: "Es la proporción que aporta esa rama al total de rojas." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prob-bayes-datos",
            question: "¿De dónde salen 3/10 y 2/5?",
            steps: [
              { say: "Tomamos el numerador de la rama de la urna 1 del ejercicio «Probabilidad total».", tex: String.raw`\frac{1}{2} \cdot \frac{3}{5} = \frac{3}{10}` },
              { say: "Tomamos el denominador de la probabilidad total de roja, que ya calculamos.", tex: String.raw`P(R) = \frac{2}{5}` },
            ],
            result: { say: "Los dos números vienen del árbol del ejercicio «Probabilidad total»." },
          },
          {
            id: "prob-bayes-dividir",
            question: "¿Cómo se divide una fracción entre otra?",
            steps: [
              { say: "Multiplicamos la primera por la inversa de la segunda.", tex: String.raw`\frac{3}{10} \cdot \frac{5}{2} = \frac{15}{20}` },
              { say: "Simplificamos entre 5.", tex: String.raw`\frac{15}{20} = \frac{3}{4}` },
            ],
            result: { say: "Dividir entre 2/5 es multiplicar por 5/2.", tex: String.raw`\frac{3}{4}` },
          },
          {
            id: "prob-bayes-tres-de-cuatro",
            question: "¿Se puede ver con bolas concretas?",
            steps: [
              { say: "Imaginamos repetir el experimento 20 veces: unas 10 con cada urna." },
              { say: "Contamos rojas: con la urna 1 salen unas 6 y con la urna 2 unas 2.", tex: String.raw`10 \cdot \frac{3}{5} = 6 \qquad 10 \cdot \frac{1}{5} = 2` },
              { say: "Nos quedamos con las 8 rojas: 6 vienen de la urna 1.", tex: String.raw`\frac{6}{8} = \frac{3}{4}` },
            ],
            result: { say: "De cada 4 rojas, 3 salen de la urna 1." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prob-bayes-urna-2",
            question: "¿Y la probabilidad de que venga de la urna 2?",
            steps: [
              { say: "Restamos de 1, porque si es roja viene de una de las dos.", tex: String.raw`1 - \frac{3}{4} = \frac{1}{4}` },
              { say: "Lo comprobamos con Bayes.", tex: String.raw`\frac{1/10}{2/5} = \frac{1}{10} \cdot \frac{5}{2} = \frac{1}{4}` },
            ],
            result: { say: "1/4: las dos probabilidades a posteriori suman 1." },
          },
          {
            id: "prob-bayes-cambia",
            question: "¿Por qué ha pasado de 1/2 a 3/4?",
            steps: [
              { say: "Partimos de 1/2 antes de ver la bola: la moneda no favorece ninguna urna." },
              { say: "Vemos roja, que es mucho más fácil en la urna 1: eso hace subir su probabilidad." },
            ],
            result: { say: "Saber el resultado nos da información y actualiza la probabilidad de cada urna." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-probabilidad-test-medico",
    setId: "e1b-probabilidad",
    index: 9,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prob-test-datos",
            question: "¿Cómo paso los porcentajes del enunciado a probabilidades?",
            steps: [
              { say: "Escribimos la probabilidad de estar enfermo y la de estar sano.", tex: String.raw`P(E) = 0{,}01 \qquad P(S) = 0{,}99` },
              { say: "Escribimos el positivo en cada grupo como condicionada.", tex: String.raw`P(+ \mid E) = 0{,}9 \qquad P(+ \mid S) = 0{,}05` },
            ],
            result: { say: "El 90 % y el 5 % son probabilidades condicionadas a estar enfermo o sano." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prob-test-ramas",
            question: "¿Por qué hay que sumar dos productos?",
            steps: [
              { say: "Separamos los dos caminos para dar positivo: estar enfermo y que lo detecte, o estar sano y que falle." },
              { say: "Multiplicamos a lo largo de cada rama.", tex: String.raw`0{,}01 \cdot 0{,}9 = 0{,}009 \qquad 0{,}99 \cdot 0{,}05 = 0{,}0495` },
              { say: "Sumamos las ramas.", tex: String.raw`0{,}009 + 0{,}0495 = 0{,}0585` },
            ],
            result: { say: "Es la probabilidad total, como con las urnas.", tex: String.raw`P(+) = 0{,}0585` },
          },
          {
            id: "prob-test-099",
            question: "¿De dónde sale el 0,99?",
            steps: [
              { say: "Restamos de 1 la probabilidad de estar enfermo.", tex: String.raw`1 - 0{,}01 = 0{,}99` },
            ],
            result: { say: "Es la probabilidad de estar sano." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prob-test-bayes",
            question: "¿Por qué el numerador es 0,009?",
            steps: [
              { say: "Buscamos la rama que nos interesa: enfermo y positivo.", tex: String.raw`P(E \cap +) = 0{,}01 \cdot 0{,}9 = 0{,}009` },
              { say: "Dividimos entre todos los positivos.", tex: String.raw`\frac{0{,}009}{0{,}0585} \approx 0{,}154` },
            ],
            result: { say: "Es la rama de los enfermos que dan positivo, entre todos los positivos." },
          },
          {
            id: "prob-test-personas",
            question: "¿Se puede entender con personas en vez de decimales?",
            steps: [
              { say: "Imaginamos 10 000 personas: 100 enfermas y 9 900 sanas." },
              { say: "Calculamos los positivos de cada grupo.", tex: String.raw`100 \cdot 0{,}9 = 90 \qquad 9\,900 \cdot 0{,}05 = 495` },
              { say: "Dividimos los enfermos positivos entre todos los positivos.", tex: String.raw`\frac{90}{90 + 495} = \frac{90}{585} \approx 0{,}154` },
            ],
            result: { say: "De 585 positivos, solo 90 están enfermos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prob-test-no-90",
            question: "Si el test acierta el 90 %, ¿no debería ser un 90 %?",
            steps: [
              { say: "Distinguimos dos probabilidades: la de dar positivo si estás enfermo y la de estar enfermo si das positivo.", tex: String.raw`P(+ \mid E) = 0{,}9 \qquad P(E \mid +) \approx 0{,}154` },
              { say: "Vemos que el 90 % es la primera; el enunciado pregunta la segunda." },
              { say: "Notamos que confundirlas es un error muy común, incluso entre profesionales." },
            ],
            result: { say: "El 90 % es P(+ | E); lo que piden es P(E | +), que es otra cosa." },
          },
          {
            id: "prob-test-repetir",
            question: "¿Qué pasaría si repito el test y vuelve a dar positivo?",
            steps: [
              { say: "Tomamos como nueva probabilidad de estar enfermo la que acabamos de obtener, 0,154." },
              { say: "Aplicamos Bayes otra vez con los mismos datos del test.", tex: String.raw`\frac{0{,}154 \cdot 0{,}9}{0{,}154 \cdot 0{,}9 + 0{,}846 \cdot 0{,}05} \approx 0{,}77` },
            ],
            result: { say: "Con dos positivos, la probabilidad sube a cerca del 77 %." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prob-test-porcentaje",
            question: "¿Cómo paso 0,154 a porcentaje?",
            steps: [{ say: "Multiplicamos por 100.", tex: String.raw`0{,}154 \cdot 100 = 15{,}4\,\%` }],
            result: { say: "Alrededor del 15 %." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-probabilidad-trucada",
    setId: "e1b-probabilidad",
    index: 2,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "prb1-trucada-1a",
            question: "¿Por qué 1/3?",
            steps: [
              { say: "Llamamos p a la cruz: p + 2p = 1, así que p = 1/3." },
            ],
            result: { say: "Cara, 2/3." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prb1-trucada-2a",
            question: "¿Por qué se multiplica?",
            steps: [
              { say: "Pensamos que cada lanzamiento no influye en el siguiente." },
            ],
            result: { say: "(2/3)³." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prb1-trucada-3a",
            question: "¿Por qué el contrario?",
            steps: [
              { say: "Comparamos: «al menos una» tiene muchos casos y su contrario, uno solo." },
            ],
            result: { say: "19/27." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-probabilidad-gafas",
    setId: "e1b-probabilidad",
    index: 5,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "prb1-gafas-1a",
            question: "¿Cómo salen los 6?",
            steps: [
              { say: "Calculamos la mitad de 12 chicas y la tercera parte de 18 chicos." },
            ],
            result: { say: "12 con gafas." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prb1-gafas-2a",
            question: "¿Por qué entre 30?",
            steps: [
              { say: "Contamos a todos los alumnos: 18 + 12." },
            ],
            result: { say: "2/5." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prb1-gafas-3a",
            question: "¿Por qué entre 12?",
            steps: [
              { say: "Reducimos el grupo a los que llevan gafas: la condición cambia el total." },
            ],
            result: { say: "1/2." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-probabilidad-suma-siete",
    setId: "e1b-probabilidad",
    index: 6,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "prb1-suma-siete-1a",
            question: "¿Por qué solo esos 6?",
            steps: [
              { say: "Usamos la información que nos dan: ya sabemos que la suma es 7." },
            ],
            result: { say: "El espacio se reduce a 6 casos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prb1-suma-siete-2a",
            question: "¿Por qué no es 11/36?",
            steps: [
              { say: "Comparamos: 11/36 sería sin saber la suma; la condición cambia la probabilidad." },
            ],
            result: { say: "1/3." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-probabilidad-defectuosos",
    setId: "e1b-probabilidad",
    index: 7,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "prb1-defectuosos-1a",
            question: "¿Por qué 16/19?",
            steps: [
              { say: "Quitamos el artículo bueno que ya hemos sacado: quedan 16 buenos entre 19." },
            ],
            result: { say: "Sin devolución." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prb1-defectuosos-2a",
            question: "¿Por qué el contrario?",
            steps: [
              { say: "Vemos que «alguno» incluye uno o dos defectuosos; su contrario es un solo caso." },
            ],
            result: { say: "27/95." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-probabilidad-tres-dados",
    setId: "e1b-probabilidad",
    index: 10,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "prb1-tres-dados-1a",
            question: "¿Por qué 216?",
            steps: [
              { say: "Multiplicamos 6 caras por 6 por 6." },
            ],
            result: { say: "Casos igual de probables." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prb1-tres-dados-2a",
            question: "¿Por qué 6, 3 o 1?",
            steps: [
              { say: "Contamos las ordenaciones: tres números distintos se ordenan de 6 formas; con dos iguales, de 3; los tres iguales, de 1." },
            ],
            result: { say: "25 para el 9." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prb1-tres-dados-3a",
            question: "¿Si hay seis tríos en cada uno?",
            steps: [
              { say: "Comprobamos que pesan distinto: el 333 cuenta 1 vez y el 235, 6." },
            ],
            result: { say: "27 para el 10." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "prb1-tres-dados-4a",
            question: "¿Es mucha diferencia?",
            steps: [
              { say: "Comparamos: son 2 casos de 216, menos del 1 %." },
            ],
            result: { say: "Pero el 10 gana." },
          },
        ],
      },
    ],
  },
];

import type { ExerciseDoubts } from "../doubts";

/**
 * 4.º de ESO · Las funciones lineales: dudas de alumno de cada ejercicio del cuaderno
 * `e4e-lineales` (`src/components/lesson/notebook/ejercicios/eso4/`). Una entrada por ejercicio,
 * con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E4E_LINEALES: ExerciseDoubts[] = [
  /* 0 · Tipos de funciones lineales: 3x, −2x + 1 y 4. */
  {
    id: "e4e-lineales-tipos",
    setId: "e4e-lineales",
    index: 0,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "lin4-tipos-forma",
            question: "¿Qué forma tienen las funciones lineales?",
            steps: [
              { say: "Escribimos la forma general: la x multiplicada por un número, más otro número.", tex: String.raw`y = mx + n` },
              { say: "Llamamos pendiente a m, lo que sube por cada paso a la derecha, y ordenada en el origen a n, la altura en x = 0." },
            ],
            result: { say: "Todas son rectas; el tipo depende de cuánto valen m y n." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "lin4-tipos-proporcionalidad",
            question: "¿Por qué y = 3x es de proporcionalidad?",
            steps: [
              { say: "Vemos que no tiene número sumado: n = 0." },
              { say: "Comprobamos que si x se duplica, y se duplica.", tex: String.raw`x = 1 \to 3 \qquad x = 2 \to 6` },
              { say: "Sustituimos x = 0: y = 0, así que pasa por el origen." },
            ],
            result: { say: "y es siempre 3 veces x: x e y son proporcionales." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lin4-tipos-afin",
            question: "¿Cómo sé que corta al eje vertical en 1?",
            steps: [
              { say: "Sustituimos x = 0, que es donde está el eje vertical.", tex: String.raw`y = -2 \cdot 0 + 1 = 1` },
            ],
            result: { say: "El número suelto, n, es la altura a la que corta al eje vertical." },
          },
          {
            id: "lin4-tipos-pendiente-negativa",
            question: "¿Qué significa que la pendiente sea −2?",
            steps: [
              { say: "Avanzamos 1 a la derecha y vemos que y baja 2.", tex: String.raw`x = 0 \to 1 \qquad x = 1 \to -1` },
            ],
            result: { say: "Pendiente negativa: la recta baja al avanzar." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "lin4-tipos-constante",
            question: "¿Por qué y = 4 tiene pendiente cero?",
            steps: [
              { say: "Escribimos la x que falta: la multiplica un 0.", tex: String.raw`y = 0 \cdot x + 4` },
              { say: "Vemos que valga lo que valga x, y es siempre 4: la recta no sube ni baja." },
            ],
            result: { say: "Es una recta horizontal a altura 4." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "lin4-tipos-x-igual",
            question: "¿Y x = 4 también es una función constante?",
            steps: [
              { say: "Dibujamos x = 4: es una recta vertical." },
              { say: "Vemos que para x = 4 tendríamos infinitas y a la vez, y una función solo da una y por cada x." },
            ],
            result: { say: "No: x = 4 es una recta vertical y no es una función." },
          },
        ],
      },
    ],
  },

  /* 1 · Pendiente por A(1, 2) y B(4, 11) → 3. */
  {
    id: "e4e-lineales-pendiente",
    setId: "e4e-lineales",
    index: 1,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "lin4-pend-que-es",
            question: "¿Qué es la pendiente?",
            steps: [
              { say: "Nos movemos por la recta un paso hacia la derecha." },
              { say: "Medimos cuánto sube (o baja) en ese paso: esa es la pendiente." },
            ],
            result: { say: "La pendiente es lo inclinada que está la recta: lo que sube por cada unidad que avanza." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "lin4-pend-formula",
            question: "¿Por qué la fórmula es una resta entre otra resta?",
            steps: [
              { say: "Restamos las y para saber cuánto sube de un punto al otro." },
              { say: "Restamos las x para saber cuánto avanza." },
              { say: "Dividimos para repartir la subida entre lo que avanza." },
            ],
            result: { say: "Subida entre avance: la pendiente por cada unidad." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lin4-pend-orden",
            question: "¿Importa qué punto es el 1 y cuál el 2?",
            steps: [
              { say: "Hacemos la cuenta al revés.", tex: String.raw`\frac{2 - 11}{1 - 4} = \frac{-9}{-3} = 3` },
              { say: "Nos sale lo mismo, siempre que usemos el mismo orden arriba y abajo." },
            ],
            result: { say: "No importa, pero el orden tiene que ser el mismo en las dos restas." },
          },
          {
            id: "lin4-pend-comprobar",
            question: "¿Cómo compruebo que la pendiente es 3?",
            steps: [
              { say: "Salimos de A(1, 2) y damos 3 pasos a la derecha subiendo 3 en cada uno.", tex: String.raw`2 + 3 \cdot 3 = 11` },
              { say: "Llegamos a x = 4 con y = 11: es el punto B." },
            ],
            result: { say: "Con pendiente 3 llegamos de A a B: está bien." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "lin4-pend-ecuacion",
            question: "¿Cuál es la ecuación de la recta?",
            steps: [
              { say: "Usamos la pendiente y el punto A.", tex: String.raw`y - 2 = 3\,(x - 1)` },
              { say: "Despejamos y.", tex: String.raw`y = 3x - 3 + 2 = 3x - 1` },
              { say: "Comprobamos con B.", tex: String.raw`3 \cdot 4 - 1 = 11` },
            ],
            result: { say: "La recta es y = 3x − 1." },
          },
        ],
      },
    ],
  },

  /* 2 · Punto-pendiente por (−1, 3) con m = −1/2 → y = −x/2 + 5/2. */
  {
    id: "e4e-lineales-punto-pendiente",
    setId: "e4e-lineales",
    index: 3,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "lin4-pp-que-es",
            question: "¿Qué es la ecuación punto-pendiente?",
            steps: [
              { say: "Escribimos la recta que pasa por el punto (x₀, y₀) con pendiente m.", tex: String.raw`y - y_0 = m\,(x - x_0)` },
              { say: "Comprobamos que pasa por el punto: con x = x₀, el paréntesis vale 0 y nos queda y = y₀." },
            ],
            result: { say: "Con un punto y la pendiente, escribimos la recta directamente." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "lin4-pp-x-mas-1",
            question: "¿Por qué pone x + 1 si el punto tiene −1?",
            steps: [
              { say: "Sustituimos x₀ = −1 en x − x₀.", tex: String.raw`x - (-1)` },
              { say: "Aplicamos que menos por menos es más.", tex: String.raw`x - (-1) = x + 1` },
            ],
            result: { say: "Restar −1 es sumar 1." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lin4-pp-parentesis",
            question: "¿Cómo se quita el paréntesis?",
            steps: [
              { say: "Multiplicamos −1/2 por cada término.", tex: String.raw`-\frac{1}{2} \cdot x - \frac{1}{2} \cdot 1` },
              { say: "Pasamos el 3 al otro lado sumando.", tex: String.raw`y = -\frac{1}{2}x - \frac{1}{2} + 3` },
            ],
            result: { say: "El −1/2 multiplica a la x y al 1." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "lin4-pp-cinco-medios",
            question: "¿De dónde sale 5/2?",
            steps: [
              { say: "Escribimos el 3 como fracción de denominador 2.", tex: String.raw`3 = \frac{6}{2}` },
              { say: "Restamos.", tex: String.raw`-\frac{1}{2} + \frac{6}{2} = \frac{5}{2}` },
            ],
            result: { say: "La ordenada en el origen es 5/2 = 2,5." },
          },
          {
            id: "lin4-pp-baja-1-cada-2",
            question: "¿Por qué baja 1 por cada 2?",
            steps: [
              { say: "Leemos la pendiente −1/2 como «baja 1, avanza 2»." },
              { say: "Lo comprobamos con dos puntos.", tex: String.raw`x = -1 \to 3 \qquad x = 1 \to 2` },
            ],
            result: { say: "Una pendiente fraccionaria se lee como subida entre avance." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "lin4-pp-comprobar",
            question: "¿Cómo compruebo que pasa por (−1, 3)?",
            steps: [
              { say: "Sustituimos x = −1 en la recta final.", tex: String.raw`-\frac{1}{2} \cdot (-1) + \frac{5}{2} = \frac{1}{2} + \frac{5}{2} = 3` },
            ],
            result: { say: "Sale y = 3: la recta pasa por el punto." },
          },
        ],
      },
    ],
  },

  /* 3 · El fontanero: y = 25x + 30, y(3) = 105. */
  {
    id: "e4e-lineales-fontanero",
    setId: "e4e-lineales",
    index: 4,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "lin4-font-variables",
            question: "¿Quién es x y quién es y?",
            steps: [
              { say: "Llamamos x a las horas de trabajo, que es lo que cambia." },
              { say: "Llamamos y al precio total, que depende de las horas." },
            ],
            result: { say: "x: horas. y: euros que cobra." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "lin4-font-quien-pendiente",
            question: "¿Por qué el 25 es la pendiente y el 30 la ordenada?",
            steps: [
              { say: "Vemos que los 30 € se pagan siempre, aunque trabaje 0 horas: es la y cuando x = 0." },
              { say: "Vemos que cada hora más suma 25 €: es lo que sube y por cada unidad de x." },
            ],
            result: { say: "Lo fijo es la ordenada; lo que se paga por unidad es la pendiente." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lin4-font-105",
            question: "¿De dónde sale 105?",
            steps: [
              { say: "Calculamos el precio de las 3 horas.", tex: String.raw`25 \cdot 3 = 75` },
              { say: "Le sumamos la salida.", tex: String.raw`75 + 30 = 105` },
            ],
            result: { say: "3 horas cuestan 105 €." },
          },
          {
            id: "lin4-font-al-reves",
            question: "¿Y si me dicen el precio y me piden las horas?",
            steps: [
              { say: "Ponemos el precio en y, por ejemplo 155 €.", tex: String.raw`155 = 25x + 30` },
              { say: "Despejamos x.", tex: String.raw`25x = 125 \to x = 5` },
            ],
            result: { say: "Se despeja x: 155 € son 5 horas." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "lin4-font-no-proporcional",
            question: "¿El doble de horas cuesta el doble?",
            steps: [
              { say: "Calculamos 6 horas.", tex: String.raw`25 \cdot 6 + 30 = 180` },
              { say: "Comparamos con el doble de 105, que es 210: no coincide." },
            ],
            result: { say: "No: por los 30 € fijos, no es de proporcionalidad, es afín." },
          },
        ],
      },
    ],
  },

  /* 4 · Tarifa a trozos del agua: f(15) = 9. */
  {
    id: "e4e-lineales-tarifa",
    setId: "e4e-lineales",
    index: 7,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "lin4-tarifa-dos-precios",
            question: "¿Por qué hay dos precios?",
            steps: [
              { say: "Leemos el enunciado: los 10 primeros m³ van a 0,50 € y los que pasan de 10, a 0,80 €." },
              { say: "Necesitamos por eso una fórmula para cada zona: una función a trozos." },
            ],
            result: { say: "Cambia el precio a partir de 10 m³, así que cambia la fórmula." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "lin4-tarifa-primer-tramo",
            question: "¿Por qué el primer tramo es 0,5x?",
            steps: [
              { say: "Multiplicamos los m³ por el precio de cada uno.", tex: String.raw`8\ \text{m}^3 \to 0{,}5 \cdot 8 = 4\ \text{€}` },
            ],
            result: { say: "Hasta 10 m³ se paga 0,50 € por cada uno." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lin4-tarifa-el-5",
            question: "¿De dónde sale el 5?",
            steps: [
              { say: "Calculamos lo que cuestan los 10 primeros m³.", tex: String.raw`0{,}5 \cdot 10 = 5` },
            ],
            result: { say: "El 5 son los 5 € de los primeros 10 m³." },
          },
          {
            id: "lin4-tarifa-x-menos-10",
            question: "¿Por qué x − 10?",
            steps: [
              { say: "Contamos solo los m³ que pasan de 10: a 15 le quitamos los 10 primeros.", tex: String.raw`15 - 10 = 5` },
              { say: "Multiplicamos solo esos por el precio nuevo." },
            ],
            result: { say: "x − 10 son los metros cúbicos que se pasan." },
          },
          {
            id: "lin4-tarifa-no-todo-08",
            question: "¿Por qué no se cobran los 15 m³ a 0,80?",
            steps: [
              { say: "Calculamos cobrando todo a 0,80.", tex: String.raw`0{,}8 \cdot 15 = 12` },
              { say: "Vemos que no es lo que dice el enunciado: el precio nuevo solo se aplica a lo que pasa de 10." },
            ],
            result: { say: "Cada parte del consumo paga su propio precio: 10 m³ a 0,50 y 5 m³ a 0,80." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "lin4-tarifa-calculo",
            question: "¿Cómo sale 9?",
            steps: [
              { say: "Sustituimos x = 15 en el segundo tramo, porque 15 es mayor que 10.", tex: String.raw`5 + 0{,}8 \cdot (15 - 10)` },
              { say: "Operamos.", tex: String.raw`5 + 0{,}8 \cdot 5 = 5 + 4 = 9` },
            ],
            result: { say: "15 m³ cuestan 9 €." },
          },
          {
            id: "lin4-tarifa-empina",
            question: "¿Por qué la recta se empina a partir de 10?",
            steps: [
              { say: "Comparamos las pendientes: 0,5 antes y 0,8 después." },
              { say: "Vemos que con más pendiente, la recta sube más por cada m³." },
            ],
            result: { say: "Cada m³ cuesta más, así que la gráfica sube más deprisa." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "lin4-tarifa-continua",
            question: "¿Hay salto en los 10 m³?",
            steps: [
              { say: "Calculamos con el primer tramo.", tex: String.raw`0{,}5 \cdot 10 = 5` },
              { say: "Calculamos con el segundo, justo en 10.", tex: String.raw`5 + 0{,}8 \cdot 0 = 5` },
            ],
            result: { say: "No: los dos tramos dan 5 €, así que se juntan sin salto." },
          },
        ],
      },
    ],
  },

  /* 5 · Cortes de 3x + 2y = 12 con los ejes y área 12. */
  {
    id: "e4e-lineales-cortes",
    setId: "e4e-lineales",
    index: 8,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "lin4-cortes-forma",
            question: "¿Por qué la recta no está como y = mx + n?",
            steps: [
              { say: "Vemos que está en forma general: x e y en el mismo lado." },
              { say: "Podemos despejar y si queremos.", tex: String.raw`2y = 12 - 3x \to y = -\frac{3}{2}x + 6` },
            ],
            result: { say: "Es la misma recta escrita de otra forma." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "lin4-cortes-y-0",
            question: "¿Por qué en el eje horizontal y vale 0?",
            steps: [
              { say: "Vemos que todos los puntos del eje horizontal están a altura 0: (1, 0), (4, 0)…" },
              { say: "Sustituimos y = 0 y despejamos x.", tex: String.raw`3x + 0 = 12 \to x = 4` },
            ],
            result: { say: "Corta al eje horizontal en (4, 0)." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lin4-cortes-x-0",
            question: "¿Cómo sale y = 6?",
            steps: [
              { say: "Sustituimos x = 0, porque en el eje vertical x vale 0.", tex: String.raw`0 + 2y = 12` },
              { say: "Dividimos entre 2.", tex: String.raw`y = 6` },
            ],
            result: { say: "Corta al eje vertical en (0, 6)." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "lin4-cortes-triangulo",
            question: "¿Por qué el triángulo es rectángulo?",
            steps: [
              { say: "Vemos que sus lados son el trozo de eje horizontal, el de eje vertical y la recta." },
              { say: "Vemos que los dos ejes forman un ángulo recto en el origen." },
            ],
            result: { say: "El ángulo recto está en (0, 0)." },
          },
          {
            id: "lin4-cortes-area",
            question: "¿Por qué el área es 4 por 6 entre 2?",
            steps: [
              { say: "Tomamos un cateto como base, 4, y el otro como altura, 6." },
              { say: "Aplicamos base por altura entre 2.", tex: String.raw`\frac{4 \cdot 6}{2} = \frac{24}{2} = 12` },
            ],
            result: { say: "El área es 12 unidades cuadradas." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "lin4-cortes-unidades",
            question: "¿Qué significa u²?",
            steps: [
              { say: "Leemos u² como «unidades cuadradas»: cuadraditos de lado 1 en los ejes." },
              { say: "Contamos: el triángulo ocupa lo mismo que 12 de esos cuadraditos." },
            ],
            result: { say: "Sin unidades concretas, el área se da en u²." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-lineales-teledirigido",
    setId: "e4e-lineales",
    index: 2,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "lin4-teledirigido-1a",
            question: "¿Qué son el 5 y el 2?",
            steps: [
              { say: "Leemos el 5 como la ordenada en el origen, la distancia al empezar, y el 2 como la pendiente, la velocidad." },
            ],
            result: { say: "d = 5 + 2t." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lin4-teledirigido-2a",
            question: "¿Por qué 60?",
            steps: [
              { say: "Pasamos el minuto a segundos, porque la velocidad está en m/s." },
            ],
            result: { say: "d = 125 m." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "lin4-teledirigido-3a",
            question: "¿Por qué restamos 5?",
            steps: [
              { say: "Distinguimos estar a 125 m de recorrer 125 m: ya empezaba a 5 m." },
            ],
            result: { say: "Recorre 120 m." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-lineales-montana",
    setId: "e4e-lineales",
    index: 5,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "lin4-montana-1a",
            question: "¿Por qué negativa?",
            steps: [
              { say: "Comprobamos que al subir baja la temperatura: la recta decrece." },
            ],
            result: { say: "m = −1/200." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lin4-montana-2a",
            question: "¿Cómo compruebo la fórmula?",
            steps: [
              { say: "Sustituimos x = 800: 12 − 4 = 8." },
            ],
            result: { say: "Coincide con la tabla." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "lin4-montana-3a",
            question: "¿Por qué cambia a mayor?",
            steps: [
              { say: "Pasamos x/200 al otro lado: 12 < x/200, y multiplicamos por 200." },
            ],
            result: { say: "x > 2 400." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-lineales-companias",
    setId: "e4e-lineales",
    index: 6,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "lin4-companias-1a",
            question: "¿Por qué A tiene un número suelto?",
            steps: [
              { say: "Cobramos los 0,40 € aunque la llamada dure 0 minutos: es la parte fija." },
            ],
            result: { say: "Ordenada en el origen 0,40." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lin4-companias-2a",
            question: "¿Cómo sale 8?",
            steps: [
              { say: "Restamos 0,15t a los dos lados: 0,40 = 0,05t." },
              { say: "Dividimos entre 0,05." },
            ],
            result: { say: "t = 8." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "lin4-companias-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos 10 minutos: A cuesta 1,90 € y B, 2 €." },
            ],
            result: { say: "A ya es más barata." },
          },
        ],
      },
    ],
  },
];

import type { ExerciseDoubts } from "../doubts";

/**
 * 3.º de ESO · Funciones lineales: dudas de alumno de cada ejercicio del cuaderno
 * `e3e-lineales` (`src/components/lesson/notebook/ejercicios/eso3/`). Una entrada por ejercicio,
 * con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E3E_LINEALES: ExerciseDoubts[] = [
  /* 0 · Pendiente y ordenada de y = −3x + 2. */
  {
    id: "e3e-lineales-pendiente-ordenada",
    setId: "e3e-lineales",
    index: 0,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "lin3-po-nombres",
            question: "¿Qué son la pendiente y la ordenada en el origen?",
            steps: [
              { say: "Escribimos la forma de una recta.", tex: String.raw`y = mx + n` },
              { say: "Llamamos pendiente a m: cuánto sube o baja la recta en cada paso a la derecha." },
              { say: "Llamamos ordenada en el origen a n: la altura a la que corta al eje vertical." },
            ],
            result: { say: "m dice la inclinación y n dónde corta al eje Y." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "lin3-po-signo",
            question: "¿Por qué m es −3 y no 3?",
            steps: [
              { say: "Copiamos el número que va delante de la x, con su signo." },
              { say: "Vemos que delante de 3x hay un menos.", tex: String.raw`-3x` },
            ],
            result: { say: "El signo forma parte de la pendiente: m = −3." },
          },
          {
            id: "lin3-po-n",
            question: "¿Cómo compruebo que n = 2?",
            steps: [
              { say: "Sustituimos x = 0, que es donde está el eje vertical.", tex: String.raw`y = -3 \cdot 0 + 2 = 2` },
            ],
            result: { say: "La recta corta al eje Y en (0, 2)." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lin3-po-baja",
            question: "¿Por qué baja 3 en cada paso?",
            steps: [
              { say: "Calculamos y en dos x seguidas.", tex: String.raw`x = 0 \to 2 \qquad x = 1 \to -1` },
              { say: "Vemos que al avanzar 1, la y pasa de 2 a −1: baja 3." },
            ],
            result: { say: "Pendiente negativa: la recta baja. Es decreciente." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "lin3-po-creciente",
            question: "¿Cómo sería una creciente?",
            steps: [
              { say: "Cambiamos el signo de la pendiente: y = 3x + 2." },
              { say: "Vemos que ahora al avanzar 1 sube 3." },
            ],
            result: { say: "Pendiente positiva: creciente. Negativa: decreciente." },
          },
        ],
      },
    ],
  },

  /* 1 · Recta por (2, 5) con pendiente 3 → y = 3x − 1. */
  {
    id: "e3e-lineales-punto-pendiente",
    setId: "e3e-lineales",
    index: 1,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "lin3-pp-datos",
            question: "¿Por qué bastan un punto y la pendiente?",
            steps: [
              { say: "Fijamos el punto (2, 5): la recta tiene que pasar por ahí." },
              { say: "Fijamos la inclinación con la pendiente: solo hay una recta así." },
            ],
            result: { say: "Un punto y una inclinación determinan una recta." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "lin3-pp-que-es-x0",
            question: "¿Qué son x₀ e y₀?",
            steps: [
              { say: "Llamamos (x₀, y₀) a las coordenadas del punto que conocemos." },
              { say: "Dejamos x e y sin número: son las de cualquier punto de la recta." },
            ],
            result: { say: "x₀ e y₀ son números conocidos; x e y, las variables." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lin3-pp-sustituir",
            question: "¿Dónde va cada número?",
            steps: [
              { say: "Ponemos y₀ = 5, x₀ = 2 y m = 3.", tex: String.raw`y - 5 = 3\,(x - 2)` },
            ],
            result: { say: "La y del punto va restando a y; la x del punto, dentro del paréntesis." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "lin3-pp-despejar",
            question: "¿Cómo se despeja y?",
            steps: [
              { say: "Multiplicamos el 3 por lo de dentro del paréntesis.", tex: String.raw`3\,(x - 2) = 3x - 6` },
              { say: "Pasamos el 5 al otro lado sumando.", tex: String.raw`y = 3x - 6 + 5` },
              { say: "Sumamos los números.", tex: String.raw`-6 + 5 = -1` },
            ],
            result: { say: "La recta es y = 3x − 1." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "lin3-pp-comprobar",
            question: "¿Cómo compruebo que pasa por (2, 5)?",
            steps: [
              { say: "Sustituimos x = 2 en la recta.", tex: String.raw`3 \cdot 2 - 1 = 5` },
            ],
            result: { say: "Sale y = 5: pasa por el punto." },
          },
        ],
      },
    ],
  },

  /* 2 · Recta por (−2, 7) y (2, −1) → y = −2x + 3. */
  {
    id: "e3e-lineales-dos-puntos",
    setId: "e3e-lineales",
    index: 3,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "lin3-dp-plan",
            question: "¿Cómo se empieza si no me dan la pendiente?",
            steps: [
              { say: "Calculamos primero la pendiente con los dos puntos." },
              { say: "Usamos después la punto-pendiente con uno de ellos." },
            ],
            result: { say: "Primero la pendiente; luego, la ecuación." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "lin3-dp-pendiente",
            question: "¿Por qué abajo sale 4?",
            steps: [
              { say: "Restamos las x: menos por menos es más.", tex: String.raw`2 - (-2) = 2 + 2 = 4` },
              { say: "Restamos las y en el mismo orden.", tex: String.raw`-1 - 7 = -8` },
            ],
            result: { say: "Avanza 4 y baja 8: pendiente −2." },
          },
          {
            id: "lin3-dp-orden",
            question: "¿Importa qué punto pongo primero?",
            steps: [
              { say: "Hacemos la cuenta al revés.", tex: String.raw`\frac{7 - (-1)}{-2 - 2} = \frac{8}{-4} = -2` },
            ],
            result: { say: "Sale lo mismo si usamos el mismo orden arriba y abajo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lin3-dp-x-mas-2",
            question: "¿Por qué pone x + 2?",
            steps: [
              { say: "Usamos el punto (−2, 7): x₀ = −2.", tex: String.raw`x - (-2) = x + 2` },
            ],
            result: { say: "Restar −2 es sumar 2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "lin3-dp-despejar",
            question: "¿Cómo se llega a y = −2x + 3?",
            steps: [
              { say: "Quitamos el paréntesis.", tex: String.raw`y - 7 = -2x - 4` },
              { say: "Pasamos el 7 sumando.", tex: String.raw`y = -2x - 4 + 7 = -2x + 3` },
            ],
            result: { say: "La recta es y = −2x + 3." },
          },
          {
            id: "lin3-dp-comprobar",
            question: "¿Para qué comprobamos con el otro punto?",
            steps: [
              { say: "Sustituimos (2, −1): si cumple, no nos hemos equivocado.", tex: String.raw`-2 \cdot 2 + 3 = -1` },
            ],
            result: { say: "Comprobar con el otro punto pilla errores de signo." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "lin3-dp-otro-punto",
            question: "¿Saldría lo mismo usando el otro punto?",
            steps: [
              { say: "Escribimos la punto-pendiente con (2, −1).", tex: String.raw`y + 1 = -2\,(x - 2)` },
              { say: "Despejamos.", tex: String.raw`y = -2x + 4 - 1 = -2x + 3` },
            ],
            result: { say: "Sí: la recta es la misma." },
          },
        ],
      },
    ],
  },

  /* 3 · 2x − 3y + 6 = 0 → y = (2/3)x + 2. */
  {
    id: "e3e-lineales-explicita",
    setId: "e3e-lineales",
    index: 4,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "lin3-exp-formas",
            question: "¿Qué es la forma explícita?",
            steps: [
              { say: "Llamamos explícita a la forma con la y sola a un lado.", tex: String.raw`y = mx + n` },
              { say: "Llamamos general a la que tiene todo a un lado, igualado a 0." },
            ],
            result: { say: "En la explícita se leen directamente m y n." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "lin3-exp-pasar",
            question: "¿Cómo se pasa al otro lado?",
            steps: [
              { say: "Sumamos 3y a los dos lados.", tex: String.raw`2x + 6 = 3y` },
              { say: "Le damos la vuelta a la igualdad.", tex: String.raw`3y = 2x + 6` },
            ],
            result: { say: "Lo que resta en un lado pasa sumando al otro." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lin3-exp-dividir",
            question: "¿Por qué se divide todo entre 3?",
            steps: [
              { say: "Queremos y sola, y está multiplicada por 3." },
              { say: "Dividimos cada término.", tex: String.raw`\frac{2x}{3} + \frac{6}{3} = \frac{2}{3}x + 2` },
            ],
            result: { say: "Hay que dividir los dos términos, no solo el primero." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "lin3-exp-fraccion",
            question: "¿Cómo se lee una pendiente de 2/3?",
            steps: [
              { say: "Leemos el numerador como lo que sube y el denominador como lo que avanza." },
              { say: "Lo comprobamos.", tex: String.raw`x = 0 \to 2 \qquad x = 3 \to 4` },
            ],
            result: { say: "Por cada 3 a la derecha, sube 2." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "lin3-exp-comprobar",
            question: "¿Cómo compruebo que es la misma recta?",
            steps: [
              { say: "Tomamos el punto (3, 4) de la explícita y lo metemos en la general.", tex: String.raw`2 \cdot 3 - 3 \cdot 4 + 6 = 6 - 12 + 6 = 0` },
            ],
            result: { say: "Cumple las dos: son la misma recta." },
          },
        ],
      },
    ],
  },

  /* 4 · Paralela a y = 2x − 1 por (1, 4) → y = 2x + 2. */
  {
    id: "e3e-lineales-paralela",
    setId: "e3e-lineales",
    index: 7,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "lin3-par-que-es",
            question: "¿Qué son rectas paralelas?",
            steps: [
              { say: "Llamamos paralelas a las rectas que nunca se cortan, como las vías del tren." },
            ],
            result: { say: "Paralelas: misma dirección, sin cortarse." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "lin3-par-misma-m",
            question: "¿Por qué tienen la misma pendiente?",
            steps: [
              { say: "Vemos que si las dos suben lo mismo en cada paso, la distancia entre ellas no cambia." },
              { say: "Vemos que, si tuvieran distinta pendiente, una alcanzaría a la otra y se cortarían." },
            ],
            result: { say: "Paralelas: misma pendiente." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lin3-par-ecuacion",
            question: "¿Por qué usamos (1, 4) y no un punto de la otra recta?",
            steps: [
              { say: "Leemos el enunciado: la nueva recta pasa por (1, 4)." },
              { say: "Usamos ese punto con la pendiente 2.", tex: String.raw`y - 4 = 2\,(x - 1)` },
            ],
            result: { say: "Usamos el punto por el que tiene que pasar la nueva recta." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "lin3-par-despejar",
            question: "¿Cómo sale y = 2x + 2?",
            steps: [
              { say: "Quitamos el paréntesis.", tex: String.raw`y - 4 = 2x - 2` },
              { say: "Sumamos 4.", tex: String.raw`y = 2x - 2 + 4 = 2x + 2` },
            ],
            result: { say: "La paralela es y = 2x + 2." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "lin3-par-distinta",
            question: "¿Cómo sé que no es la misma recta?",
            steps: [
              { say: "Comparamos las ordenadas: −1 en la original y 2 en la nueva." },
              { say: "Vemos que cortan al eje Y en sitios distintos." },
            ],
            result: { say: "Misma pendiente y distinta ordenada: paralelas distintas." },
          },
        ],
      },
    ],
  },

  /* 5 · Dos tarifas: A = 10 + 0,05x, B = 0,10x, igualan en 200 min. */
  {
    id: "e3e-lineales-tarifas",
    setId: "e3e-lineales",
    index: 8,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "lin3-tar-intuicion",
            question: "¿Por qué una tarifa sin cuota no es siempre más barata?",
            steps: [
              { say: "Vemos que B no tiene cuota, pero cobra el doble por minuto." },
              { say: "Comparamos: con pocos minutos gana B, pero con muchos se nota el precio por minuto." },
            ],
            result: { say: "Depende de cuántos minutos se hablen." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "lin3-tar-formulas",
            question: "¿Cómo se escribe cada tarifa?",
            steps: [
              { say: "Multiplicamos los minutos por el precio de cada minuto." },
              { say: "Sumamos la cuota fija si la hay: 10 € en A y nada en B." },
            ],
            result: { say: "Cuota fija + precio por minuto · minutos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lin3-tar-igualar",
            question: "¿Por qué igualamos las dos?",
            steps: [
              { say: "Buscamos el número de minutos en que las dos cuestan lo mismo." },
              { say: "Ponemos las dos expresiones iguales.", tex: String.raw`10 + 0{,}05\,x = 0{,}10\,x` },
            ],
            result: { say: "Ahí se cruzan las dos rectas." },
          },
          {
            id: "lin3-tar-despejar",
            question: "¿Cómo sale 200?",
            steps: [
              { say: "Restamos 0,05x a los dos lados.", tex: String.raw`10 = 0{,}05\,x` },
              { say: "Dividimos entre 0,05.", tex: String.raw`x = \frac{10}{0{,}05} = 200` },
            ],
            result: { say: "A los 200 minutos pagan lo mismo." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "lin3-tar-comprobar",
            question: "¿Cómo sé que después de 200 gana A?",
            steps: [
              { say: "Probamos con 300 minutos.", tex: String.raw`y_A = 10 + 15 = 25 \qquad y_B = 30` },
              { say: "Vemos que B es más cara." },
            ],
            result: { say: "A partir de 200 minutos, la A es más barata." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "lin3-tar-200-exacto",
            question: "¿Qué pasa justo en 200 minutos?",
            steps: [
              { say: "Calculamos las dos.", tex: String.raw`10 + 0{,}05 \cdot 200 = 20 \qquad 0{,}10 \cdot 200 = 20` },
            ],
            result: { say: "Cuestan lo mismo: 20 €." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-lineales-divisas",
    setId: "e3e-lineales",
    index: 2,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "lin3-div-pendiente",
            question: "¿Por qué la pendiente es lo de un euro?",
            steps: [
              { say: "Vemos que la pendiente es lo que sube y cuando x aumenta 1: aquí, los dólares que ganamos por cada euro más." },
            ],
            result: { say: "m = 1,08 dólares por euro." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lin3-div-origen",
            question: "¿Por qué no hay número suelto?",
            steps: [
              { say: "Comprobamos que sin euros no nos dan nada: la recta pasa por (0, 0)." },
            ],
            result: { say: "Ordenada en el origen 0: y = mx." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "lin3-div-sustituir",
            question: "¿Dónde pongo el 350?",
            steps: [
              { say: "Ponemos los euros en la x, porque los euros son lo que entregamos." },
            ],
            result: { say: "Nos dan 378 $." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "lin3-div-inversa",
            question: "¿Por qué ahora se divide?",
            steps: [
              { say: "Conocemos el resultado y buscamos la x: deshacemos la multiplicación dividiendo." },
            ],
            result: { say: "270 : 1,08 = 250 €." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-lineales-tren",
    setId: "e3e-lineales",
    index: 5,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "lin3-tre-orden",
            question: "¿Importa el orden al restar?",
            steps: [
              { say: "Restamos en el mismo orden arriba y abajo: el segundo punto menos el primero." },
            ],
            result: { say: "Si cambiamos los dos, la pendiente sale igual." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lin3-tre-punto",
            question: "¿Puedo usar el otro punto?",
            steps: [
              { say: "Probamos con (400, 45): y − 45 = 0,1(x − 400)." },
              { say: "Despejamos y nos sale y = 0,1x + 5 igual." },
            ],
            result: { say: "Cualquier punto de la recta sirve." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "lin3-tre-5",
            question: "¿Qué significa el 5?",
            steps: [
              { say: "Sustituimos x = 0: pagaríamos 5 € sin viajar nada." },
            ],
            result: { say: "Es una parte fija del billete." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-lineales-depositos",
    setId: "e3e-lineales",
    index: 6,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "lin3-dep-signo",
            question: "¿Por qué −15x?",
            steps: [
              { say: "Restamos 15 litros cada minuto: en x minutos perdemos 15x." },
            ],
            result: { say: "Pendiente negativa: la recta baja." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lin3-dep-igualar",
            question: "¿Por qué igualamos?",
            steps: [
              { say: "Buscamos el minuto en que las dos y coinciden: es donde se cortan las rectas." },
            ],
            result: { say: "Igualar es buscar el punto de corte." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "lin3-dep-60",
            question: "¿De dónde sale 60?",
            steps: [
              { say: "Sustituimos x = 6 en cualquiera: 10 · 6 = 60, o 150 − 90 = 60." },
            ],
            result: { say: "Los dos tienen 60 litros." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-lineales-sueldos",
    setId: "e3e-lineales",
    index: 9,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "lin3-sue-constante",
            question: "¿Por qué A no tiene x?",
            steps: [
              { say: "Vemos que A cobra lo mismo venda lo que venda: el sueldo no depende de x." },
            ],
            result: { say: "Es una función constante: una recta horizontal." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lin3-sue-015",
            question: "¿Por qué 0,15x?",
            steps: [
              { say: "Calculamos el 15 % de las ventas multiplicando por 0,15." },
            ],
            result: { say: "Es la parte variable de B." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "lin3-sue-dividir",
            question: "¿Cómo se divide entre 0,15?",
            steps: [
              { say: "Multiplicamos arriba y abajo por 100: 30 000 : 15 = 2 000." },
            ],
            result: { say: "Ventas de 2 000 €." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "lin3-sue-conviene",
            question: "¿Cómo sé cuál conviene?",
            steps: [
              { say: "Miramos la gráfica: a la derecha del corte, la recta de B está por encima." },
              { say: "Probamos con 3 000 €: B da 900 + 450 = 1 350, más que 1 200." },
            ],
            result: { say: "Si vende más de 2 000 €, B." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-lineales-luz",
    setId: "e3e-lineales",
    index: 10,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "lin3-luz-proporcional",
            question: "¿Por qué es proporcional?",
            steps: [
              { say: "Comprobamos que si gastamos el doble, pagamos el doble: cada kWh cuesta lo mismo." },
            ],
            result: { say: "y = 0,15x pasa por el origen." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "lin3-luz-traslacion",
            question: "¿Qué le pasa a la recta al sumar 10?",
            steps: [
              { say: "Sumamos 10 a todas las y: la recta se desplaza 10 hacia arriba sin girar." },
            ],
            result: { say: "Misma pendiente, ordenada 10." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "lin3-luz-iva",
            question: "¿Por qué el IVA multiplica también los 10 €?",
            steps: [
              { say: "Aplicamos el impuesto a todo el recibo, contador incluido." },
              { say: "Multiplicamos 1,21 · 0,15 = 0,1815 y 1,21 · 10 = 12,1." },
            ],
            result: { say: "Ahora la recta es más empinada y empieza más arriba." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "lin3-luz-otro-camino",
            question: "¿Puedo calcularlo sin la fórmula final?",
            steps: [
              { say: "Calculamos la energía: 0,15 · 300 = 45 €, más 10 € son 55 €." },
              { say: "Le sumamos el IVA: 55 · 1,21 = 66,55 €." },
            ],
            result: { say: "Sale lo mismo." },
          },
        ],
      },
    ],
  },
];

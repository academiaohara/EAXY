import type { ExerciseDoubts } from "../doubts";

/**
 * 3.º de ESO · Gráficas y funciones: dudas de alumno de cada ejercicio del cuaderno
 * `e3e-graficas` (`src/components/lesson/notebook/ejercicios/eso3/`). Una entrada por ejercicio,
 * con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E3E_GRAFICAS: ExerciseDoubts[] = [
  /* 0 · Dominio [−2, 5] y recorrido [−1, 4] de la gráfica (−2, 1) → (0, 4) → (3, −1) → (5, 2). */
  {
    id: "e3e-graficas-dominio",
    setId: "e3e-graficas",
    index: 0,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "gra3-dom-diferencia",
            question: "¿Qué diferencia hay entre dominio y recorrido?",
            steps: [
              { say: "Miramos el eje horizontal para el dominio: qué valores de x tienen gráfica encima o debajo." },
              { say: "Miramos el eje vertical para el recorrido: a qué alturas llega la gráfica." },
            ],
            result: { say: "Dominio: las x. Recorrido: las y." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "gra3-dom-como-leer",
            question: "¿Cómo se lee el dominio en el dibujo?",
            steps: [
              { say: "Buscamos el punto de la gráfica más a la izquierda: está en x = −2." },
              { say: "Buscamos el más a la derecha: está en x = 5." },
              { say: "Vemos que entre medias no hay cortes, así que valen todas las x de −2 a 5." },
            ],
            result: { say: "El dominio va de −2 a 5.", tex: String.raw`[-2,\ 5]` },
          },
          {
            id: "gra3-dom-corchetes",
            question: "¿Por qué se usan corchetes?",
            steps: [
              { say: "Miramos los extremos: hay un punto relleno en x = −2 y otro en x = 5." },
              { say: "Usamos corchete porque esos extremos sí son de la gráfica." },
            ],
            result: { say: "Corchete: el extremo entra. Paréntesis: no entra." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "gra3-dom-recorrido",
            question: "¿Por qué el recorrido empieza en −1 y no en 1?",
            steps: [
              { say: "Vemos que la gráfica empieza a altura 1, pero luego baja hasta −1 en x = 3." },
              { say: "Buscamos el punto más bajo de toda la gráfica, no el primero." },
              { say: "Buscamos también el más alto: altura 4, en x = 0." },
            ],
            result: { say: "El recorrido va del punto más bajo al más alto: de −1 a 4." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "gra3-dom-final",
            question: "¿Por qué el recorrido no acaba en 2, donde termina la gráfica?",
            steps: [
              { say: "Vemos que la gráfica termina a altura 2, pero antes ha subido hasta 4." },
              { say: "Contamos todas las alturas que alcanza en algún momento." },
            ],
            result: { say: "El recorrido no depende de dónde acaba, sino de hasta dónde llega." },
          },
        ],
      },
    ],
  },

  /* 1 · Crecimiento, máximo (0, 4) y mínimo (3, −1) en la misma gráfica. */
  {
    id: "e3e-graficas-crecimiento",
    setId: "e3e-graficas",
    index: 1,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "gra3-crec-que-es",
            question: "¿Cómo sé si una gráfica crece?",
            steps: [
              { say: "Recorremos la gráfica de izquierda a derecha, como si leyéramos." },
              { say: "Si al avanzar subimos, crece; si bajamos, decrece." },
            ],
            result: { say: "Crece: sube hacia la derecha. Decrece: baja hacia la derecha." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "gra3-crec-intervalos",
            question: "¿Por qué los intervalos son de x?",
            steps: [
              { say: "Decimos dónde crece señalando el trozo del eje horizontal." },
              { say: "Leemos de x = −2 a x = 0, donde la gráfica sube de 1 a 4." },
            ],
            result: { say: "Los tramos se dan siempre con las x." },
          },
          {
            id: "gra3-crec-union",
            question: "¿Qué significa el símbolo U?",
            steps: [
              { say: "Leemos el símbolo como «unión»: junta dos trozos separados." },
              { say: "Lo usamos porque crece en dos tramos: de −2 a 0 y de 3 a 5." },
            ],
            result: { say: "La U une los dos tramos donde crece." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "gra3-crec-parentesis",
            question: "¿Por qué el 0 y el 3 van con paréntesis?",
            steps: [
              { say: "Vemos que en x = 0 la gráfica está en lo más alto: ni sube ni baja." },
              { say: "No incluimos esos puntos de cambio en ningún tramo." },
            ],
            result: { say: "Los puntos donde cambia no son ni de subida ni de bajada." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "gra3-crec-maximo",
            question: "¿Cómo sé que (0, 4) es un máximo?",
            steps: [
              { say: "Vemos que antes de x = 0 sube y después baja: forma una cima." },
              { say: "Leemos su altura: 4." },
            ],
            result: { say: "Sube y luego baja: máximo." },
          },
          {
            id: "gra3-crec-extremos-bordes",
            question: "¿El punto (−2, 1) no es un mínimo?",
            steps: [
              { say: "Vemos que es el borde de la gráfica: no hay curva a su izquierda." },
              { say: "Buscamos máximos y mínimos donde la curva cambia de subir a bajar o al revés." },
            ],
            result: { say: "Los extremos que se piden aquí son los cambios de tendencia: (0, 4) y (3, −1)." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "gra3-crec-maximo-absoluto",
            question: "¿Es el máximo el punto más alto de toda la gráfica?",
            steps: [
              { say: "Comparamos su altura, 4, con el resto: ningún punto sube más." },
              { say: "Comparamos el mínimo, −1: ningún punto baja más." },
            ],
            result: { say: "Aquí sí: son también el punto más alto y el más bajo." },
          },
        ],
      },
    ],
  },

  /* 2 · El aparcamiento: 2 € por hora o fracción, escalones. */
  {
    id: "e3e-graficas-aparcamiento",
    setId: "e3e-graficas",
    index: 4,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "gra3-parking-fraccion",
            question: "¿Qué significa «por hora o fracción»?",
            steps: [
              { say: "Leemos que cualquier trozo de hora se paga como una hora entera." },
              { say: "Ponemos un ejemplo: 1 hora y 5 minutos se paga como 2 horas.", tex: String.raw`2 \cdot 2 = 4\ \text{€}` },
            ],
            result: { say: "Se redondea siempre hacia arriba a la hora siguiente." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "gra3-parking-tabla",
            question: "¿Cuánto cuesta cada tiempo?",
            steps: [
              { say: "Calculamos algunos ejemplos.", tex: String.raw`0{,}5\ \text{h} \to 2 \quad 1\ \text{h} \to 2 \quad 1{,}5\ \text{h} \to 4 \quad 2{,}5\ \text{h} \to 6` },
              { say: "Vemos que el precio no cambia poco a poco, sino a saltos." },
            ],
            result: { say: "Dentro de cada hora el precio es el mismo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "gra3-parking-escalones",
            question: "¿Por qué la gráfica son escalones?",
            steps: [
              { say: "Vemos que durante toda una hora el precio no cambia: tramo horizontal." },
              { say: "Al pasar de la hora, el precio salta 2 €: subimos un escalón." },
            ],
            result: { say: "Precio fijo un rato y salto de golpe: escalones." },
          },
          {
            id: "gra3-parking-lleno-hueco",
            question: "¿Por qué un punto lleno y otro vacío en cada salto?",
            steps: [
              { say: "Calculamos el precio justo en 1 hora: todavía es 2 €, así que el punto (1, 2) está lleno." },
              { say: "Vemos que en cuanto pasa de 1 cuesta 4 €, pero en x = 1 exacto no: por eso (1, 4) va hueco." },
            ],
            result: { say: "Lleno: ese valor sí se cobra. Hueco: se acerca pero no se cobra justo ahí." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "gra3-parking-discontinua",
            question: "¿Qué significa que es discontinua?",
            steps: [
              { say: "Intentamos dibujar la gráfica sin levantar el lápiz." },
              { say: "Vemos que en cada salto tenemos que levantarlo para subir al escalón siguiente." },
            ],
            result: { say: "Discontinua: tiene saltos. Aquí en 1, 2 y 3 horas." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "gra3-parking-otra-tarifa",
            question: "¿Cómo sería si cobraran por minutos?",
            steps: [
              { say: "Calculamos el precio por minuto: 2 € entre 60 minutos." },
              { say: "Vemos que el precio subiría poco a poco y la gráfica sería una recta, sin saltos." },
            ],
            result: { say: "Cobrando por minuto, la gráfica sería continua." },
          },
        ],
      },
    ],
  },

  /* 3 · La noria: periodo 8 min, f(27) = f(3) = 14 m. */
  {
    id: "e3e-graficas-noria",
    setId: "e3e-graficas",
    index: 5,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "gra3-noria-que-piden",
            question: "¿Cómo puedo saber la altura sin la fórmula?",
            steps: [
              { say: "Usamos que la noria repite el mismo movimiento en cada vuelta." },
              { say: "Buscamos un momento conocido que esté en la misma posición de la vuelta." },
            ],
            result: { say: "No hace falta fórmula: basta con saber cuándo se repite." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "gra3-noria-periodica",
            question: "¿Qué es una función periódica?",
            steps: [
              { say: "Vemos que la gráfica de la altura se repite igual cada 8 minutos." },
              { say: "Llamamos periodo a ese tiempo en que se repite: 8 minutos." },
            ],
            result: { say: "Periódica: se repite cada cierto tiempo, el periodo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "gra3-noria-dividir",
            question: "¿Por qué dividimos 27 entre 8?",
            steps: [
              { say: "Contamos cuántas vueltas enteras caben en 27 minutos.", tex: String.raw`3 \cdot 8 = 24` },
              { say: "Calculamos lo que sobra.", tex: String.raw`27 - 24 = 3` },
            ],
            result: { say: "27 minutos son 3 vueltas completas y 3 minutos más." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "gra3-noria-misma-altura",
            question: "¿Por qué a los 27 minutos está igual que a los 3?",
            steps: [
              { say: "Vemos que tras cada vuelta completa la cabina vuelve al mismo sitio." },
              { say: "Nos quedan, tras 3 vueltas, 3 minutos que la dejan donde estaba a los 3 minutos." },
            ],
            result: { say: "Está a 14 m, igual que a los 3 minutos." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "gra3-noria-otro",
            question: "¿Y a los 43 minutos?",
            steps: [
              { say: "Dividimos 43 entre 8.", tex: String.raw`43 = 5 \cdot 8 + 3` },
              { say: "Nos sobran otra vez 3 minutos." },
            ],
            result: { say: "También a 14 m." },
          },
        ],
      },
    ],
  },

  /* 4 · Expresión analítica de la tabla 5, 8, 11, 14 → y = 3x + 5. */
  {
    id: "e3e-graficas-expresion",
    setId: "e3e-graficas",
    index: 8,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "gra3-expr-que-es",
            question: "¿Qué es la expresión analítica?",
            steps: [
              { say: "Buscamos una fórmula que, al meter cada x, nos dé la y de la tabla." },
            ],
            result: { say: "Es la fórmula de la función: y escrita con x." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "gra3-expr-aumenta-3",
            question: "¿Cómo veo que aumenta 3?",
            steps: [
              { say: "Restamos cada y menos la anterior.", tex: String.raw`8 - 5 = 3 \qquad 11 - 8 = 3 \qquad 14 - 11 = 3` },
            ],
            result: { say: "Siempre sube 3 cuando x sube 1." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "gra3-expr-3x",
            question: "¿Por qué eso significa 3x?",
            steps: [
              { say: "Vemos que si cada paso de x suma 3, al dar x pasos sumamos 3 veces x." },
              { say: "Lo comprobamos con 3x sola.", tex: String.raw`3 \cdot 0 = 0 \quad 3 \cdot 1 = 3 \quad 3 \cdot 2 = 6` },
            ],
            result: { say: "3x sube de 3 en 3, como la tabla." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "gra3-expr-mas-5",
            question: "¿Por qué hay que sumar 5?",
            steps: [
              { say: "Comparamos 3x con la tabla: 0, 3, 6, 9 frente a 5, 8, 11, 14." },
              { say: "Vemos que la tabla siempre tiene 5 más." },
            ],
            result: { say: "El 5 es el valor de partida, cuando x = 0." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "gra3-expr-comprobar",
            question: "¿Cómo compruebo la fórmula?",
            steps: [
              { say: "Sustituimos x = 3.", tex: String.raw`3 \cdot 3 + 5 = 14` },
              { say: "Lo comparamos con la tabla: coincide." },
            ],
            result: { say: "La fórmula da todos los valores de la tabla." },
          },
        ],
      },
    ],
  },

  /* 5 · Una tendencia: y = 12/x se acerca a 0. */
  {
    id: "e3e-graficas-tendencia",
    setId: "e3e-graficas",
    index: 9,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "gra3-tend-que-piden",
            question: "¿Qué es estudiar una tendencia?",
            steps: [
              { say: "Nos preguntamos hacia dónde va y cuando x se hace muy grande." },
              { say: "No buscamos un valor concreto, sino lo que pasa a la larga." },
            ],
            result: { say: "Es ver a qué se acerca la función." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "gra3-tend-tabla",
            question: "¿Cómo salen los valores de la tabla?",
            steps: [
              { say: "Dividimos 12 entre cada número de personas.", tex: String.raw`\frac{12}{2} = 6 \qquad \frac{12}{4} = 3 \qquad \frac{12}{12} = 1` },
            ],
            result: { say: "Las horas se reparten a partes iguales." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "gra3-tend-no-cero",
            question: "¿Por qué nunca llega a cero?",
            steps: [
              { say: "Vemos que siempre hay 12 horas de trabajo que repartir." },
              { say: "Dividimos 12 entre un número, por grande que sea, y nunca nos sale 0." },
            ],
            result: { say: "A cada persona siempre le toca algo, aunque sea muy poco." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "gra3-tend-100",
            question: "¿Cuánto son 0,12 horas?",
            steps: [
              { say: "Pasamos a minutos multiplicando por 60.", tex: String.raw`0{,}12 \cdot 60 = 7{,}2\ \text{min}` },
            ],
            result: { say: "Unos 7 minutos por persona." },
          },
          {
            id: "gra3-tend-eje",
            question: "¿Qué quiere decir que se pega al eje?",
            steps: [
              { say: "Vemos que la altura de la gráfica es cada vez más pequeña." },
              { say: "Dibujamos la curva cada vez más cerca del eje horizontal, sin tocarlo." },
            ],
            result: { say: "La gráfica se acerca al eje horizontal sin llegar a él." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "gra3-tend-otra",
            question: "¿Y si x se acerca a 0?",
            steps: [
              { say: "Vemos que con menos de una persona no tiene sentido en este problema." },
              { say: "Vemos en la fórmula que dividir 12 entre números pequeños da números enormes.", tex: String.raw`\frac{12}{0{,}1} = 120` },
            ],
            result: { say: "Matemáticamente, y se hace enorme; en el problema, x empieza en 1." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-graficas-viaje",
    setId: "e3e-graficas",
    index: 2,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "gra3-via-plano",
            question: "¿Por qué hay un tramo plano?",
            steps: [
              { say: "Miramos la distancia a casa mientras está en la ciudad: no cambia, siempre 120 km." },
            ],
            result: { say: "Si la distancia no cambia, la gráfica es horizontal." },
          },
          {
            id: "gra3-via-baja",
            question: "¿Por qué baja al volver?",
            steps: [
              { say: "Medimos la distancia a casa, no lo recorrido: al volver se acerca, así que baja." },
            ],
            result: { say: "Acaba en 0: ha llegado a casa." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "gra3-via-pendiente",
            question: "¿Se ve la velocidad en la gráfica?",
            steps: [
              { say: "Miramos la inclinación del tramo: cuanto más empinado, más rápido va." },
            ],
            result: { say: "La subida de la ida es más empinada que la bajada." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "gra3-via-horas",
            question: "¿Por qué 2 horas y no 5,5?",
            steps: [
              { say: "Contamos solo lo que dura la vuelta: de las 3,5 h a las 5,5 h." },
            ],
            result: { say: "La vuelta dura 2 horas." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-graficas-libras",
    setId: "e3e-graficas",
    index: 3,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "gra3-lib-multiplicar",
            question: "¿Por qué multiplicamos?",
            steps: [
              { say: "Contamos: cada libra son 0,45 kg, así que 3 libras son 3 veces 0,45." },
            ],
            result: { say: "3 · 0,45 = 1,35 kg." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "gra3-lib-x-y",
            question: "¿Cuál es x y cuál es y?",
            steps: [
              { say: "Ponemos en x lo que elegimos, las libras, y en y lo que calculamos, los kilos." },
            ],
            result: { say: "x libras, y kilos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "gra3-lib-origen",
            question: "¿Por qué pasa por el origen?",
            steps: [
              { say: "Sustituimos x = 0: y = 0,45 · 0 = 0." },
            ],
            result: { say: "Es una proporcionalidad directa." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-graficas-plancha",
    setId: "e3e-graficas",
    index: 6,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "gra3-pla-curva",
            question: "¿Por qué el segundo tramo es curvo?",
            steps: [
              { say: "Leemos que baja cada vez más despacio: la inclinación va disminuyendo." },
            ],
            result: { say: "Una bajada que se frena se dibuja curva." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "gra3-pla-ritmo",
            question: "¿Qué significa grados por minuto?",
            steps: [
              { say: "Repartimos lo que baja entre los minutos que tarda: es su ritmo de enfriamiento." },
            ],
            result: { say: "Al principio baja 30 grados cada minuto." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "gra3-pla-ocho",
            question: "¿Por qué 8 minutos?",
            steps: [
              { say: "Restamos: el tramo va del minuto 2 al 10, 10 − 2 = 8." },
            ],
            result: { say: "Y es una media: al principio del tramo baja más y al final, menos." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "gra3-pla-tendencia",
            question: "¿Por qué no baja de 20 °C?",
            steps: [
              { say: "Pensamos en la habitación: la plancha se enfría hasta igualarse con el aire, que está a 20 °C." },
            ],
            result: { say: "La gráfica tiende a 20 °C." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-graficas-llenado",
    setId: "e3e-graficas",
    index: 7,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "gra3-lle-dividir",
            question: "¿Por qué 40 entre 10?",
            steps: [
              { say: "Contamos cuántos minutos de 10 litros caben en 40 litros." },
            ],
            result: { say: "Tarda 4 minutos en llenarse." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "gra3-lle-periodo",
            question: "¿Qué es el periodo?",
            steps: [
              { say: "Buscamos lo que tarda la gráfica en volver a repetirse igual." },
              { say: "Sumamos llenar, estar lleno, vaciarse y estar vacío." },
            ],
            result: { say: "El periodo es 8 minutos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "gra3-lle-repetir",
            question: "¿Por qué de 12 a 13?",
            steps: [
              { say: "Sumamos un periodo, 8 minutos, al primer tramo: 4 + 8 = 12 y 5 + 8 = 13." },
              { say: "Comprobamos el siguiente, de 20 a 21: ya pasa del cuarto de hora." },
            ],
            result: { say: "Solo hay dos tramos lleno antes del minuto 15." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-graficas-craneo",
    setId: "e3e-graficas",
    index: 10,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "gra3-cra-escala",
            question: "¿Por qué el eje vertical empieza en 30?",
            steps: [
              { say: "Ajustamos la escala a los datos: todos están entre 35 y 50 cm." },
              { say: "Si empezamos en 0, los puntos quedan apretados arriba y no se ve cómo crece." },
            ],
            result: { say: "Se corta el eje para ver mejor la forma." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "gra3-cra-intervalos",
            question: "¿Por qué no cuento el primer salto, de 0 a 3?",
            steps: [
              { say: "Comparamos saltos de la misma duración: de 0 a 3 son 3 meses y los demás, 6." },
            ],
            result: { say: "Aun así, crece 6 cm en solo 3 meses: el más rápido." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "gra3-cra-tendencia",
            question: "¿Qué quiere decir que tiende a estabilizarse?",
            steps: [
              { say: "Observamos que los aumentos se hacen cada vez más pequeños." },
              { say: "Vemos que la gráfica se va aplanando, como si buscara un valor fijo." },
            ],
            result: { say: "El cráneo crece mucho al principio y luego muy poco." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "gra3-cra-estimar",
            question: "¿Es seguro el resultado?",
            steps: [
              { say: "Estimamos siguiendo la tendencia, no calculamos un valor exacto." },
            ],
            result: { say: "Es una aproximación razonable: unos 50 cm." },
          },
        ],
      },
    ],
  },
];

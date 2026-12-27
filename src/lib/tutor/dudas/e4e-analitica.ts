import type { ExerciseDoubts } from "../doubts";

/**
 * 4.º de ESO · Geometría analítica: dudas de alumno de cada ejercicio del cuaderno
 * `e4e-analitica` (`src/components/lesson/notebook/ejercicios/eso4/`). Una entrada por ejercicio,
 * con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E4E_ANALITICA: ExerciseDoubts[] = [
  /* 0 · Vector de A(1, 2) a B(5, 5): (4, 3), módulo 5. */
  {
    id: "e4e-analitica-vector",
    setId: "e4e-analitica",
    index: 0,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "ana4-vector-que-es",
            question: "¿Qué es un vector?",
            steps: [
              { say: "Lo dibujamos como una flecha que va de un punto a otro." },
              { say: "Lo describimos con dos números: cuánto avanza en horizontal y cuánto en vertical." },
            ],
            result: { say: "Un vector es un desplazamiento: dirección, sentido y longitud." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "ana4-vector-restar",
            question: "¿Por qué se resta extremo menos origen?",
            steps: [
              { say: "Calculamos cuánto hay que avanzar en x para ir del 1 al 5.", tex: String.raw`5 - 1 = 4` },
              { say: "Calculamos cuánto hay que subir en y para ir del 2 al 5.", tex: String.raw`5 - 2 = 3` },
            ],
            result: { say: "Restamos «a dónde llego» menos «de dónde salgo»." },
          },
          {
            id: "ana4-vector-al-reves",
            question: "¿Y si resto al revés?",
            steps: [
              { say: "Restamos origen menos extremo.", tex: String.raw`(1 - 5,\ 2 - 5) = (-4,\ -3)` },
              { say: "Vemos que es el vector que va de B a A: misma longitud, sentido contrario." },
            ],
            result: { say: "Sale el vector opuesto, BA." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ana4-vector-pitagoras",
            question: "¿Por qué el módulo se calcula con Pitágoras?",
            steps: [
              { say: "Dibujamos el vector con sus dos componentes: 4 en horizontal y 3 en vertical." },
              { say: "Vemos un triángulo rectángulo: las componentes son los catetos y el vector, la hipotenusa." },
              { say: "Aplicamos Pitágoras.", tex: String.raw`\sqrt{16 + 9} = \sqrt{25} = 5` },
            ],
            result: { say: "El módulo es la longitud de la flecha: 5." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ana4-vector-negativas",
            question: "¿Y si una componente fuera negativa?",
            steps: [
              { say: "Calculamos el módulo de (4, −3).", tex: String.raw`\sqrt{4^2 + (-3)^2} = \sqrt{16 + 9} = 5` },
              { say: "Vemos que al elevar al cuadrado el signo desaparece." },
            ],
            result: { say: "El módulo nunca es negativo: es una longitud." },
          },
        ],
      },
    ],
  },

  /* 1 · Punto medio de A(−2, 3) y B(4, −1): M(1, 1). */
  {
    id: "e4e-analitica-punto-medio",
    setId: "e4e-analitica",
    index: 1,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "ana4-medio-que-es",
            question: "¿Qué es el punto medio?",
            steps: [
              { say: "Buscamos el punto del segmento que está a la misma distancia de A que de B." },
            ],
            result: { say: "Es el punto que parte el segmento en dos mitades iguales." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "ana4-medio-media",
            question: "¿Por qué se hace la media de las coordenadas?",
            steps: [
              { say: "Miramos solo las x: van de −2 a 4. El número que está en medio es su media." },
              { say: "Hacemos lo mismo con las y, que van de 3 a −1." },
            ],
            result: { say: "En cada eje, el centro de dos números es su media." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ana4-medio-cuentas",
            question: "¿Cómo salen los dos unos?",
            steps: [
              { say: "Calculamos la x.", tex: String.raw`\frac{-2 + 4}{2} = \frac{2}{2} = 1` },
              { say: "Calculamos la y.", tex: String.raw`\frac{3 + (-1)}{2} = \frac{2}{2} = 1` },
            ],
            result: { say: "M = (1, 1)." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ana4-medio-comprobar",
            question: "¿Cómo compruebo que M está en medio?",
            steps: [
              { say: "Calculamos el vector de A a M.", tex: String.raw`(1 - (-2),\ 1 - 3) = (3,\ -2)` },
              { say: "Calculamos el de M a B.", tex: String.raw`(4 - 1,\ -1 - 1) = (3,\ -2)` },
            ],
            result: { say: "Son iguales: de A a M hay el mismo camino que de M a B." },
          },
        ],
      },
    ],
  },

  /* 2 · Distancia entre A(−1, −2) y B(5, 6): 10. */
  {
    id: "e4e-analitica-distancia",
    setId: "e4e-analitica",
    index: 3,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "ana4-dist-como",
            question: "¿Cómo se mide la distancia entre dos puntos?",
            steps: [
              { say: "Unimos los dos puntos con un segmento." },
              { say: "Medimos su longitud con Pitágoras, sin regla." },
            ],
            result: { say: "La distancia es la longitud del segmento que los une." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "ana4-dist-negativos",
            question: "¿Por qué 5 − (−1) da 6?",
            steps: [
              { say: "Aplicamos que restar un negativo es sumar.", tex: String.raw`5 - (-1) = 5 + 1 = 6` },
              { say: "Lo vemos en la recta: de −1 a 5 hay 1 hasta el 0 y 5 más." },
            ],
            result: { say: "Avanza 6 en horizontal." },
          },
          {
            id: "ana4-dist-delta",
            question: "¿Qué significa el triángulo Δ?",
            steps: [
              { say: "Leemos Δ como «incremento»: cuánto cambia algo." },
              { say: "Usamos Δx para lo que cambia la x y Δy para lo que cambia la y." },
            ],
            result: { say: "Δ es una forma corta de escribir «diferencia»." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ana4-dist-pitagoras",
            question: "¿Cómo sale 10?",
            steps: [
              { say: "Elevamos al cuadrado cada cateto.", tex: String.raw`6^2 = 36 \qquad 8^2 = 64` },
              { say: "Sumamos y hacemos la raíz.", tex: String.raw`\sqrt{36 + 64} = \sqrt{100} = 10` },
            ],
            result: { say: "La distancia es 10." },
          },
          {
            id: "ana4-dist-no-sumar",
            question: "¿Por qué no sumamos 6 + 8 = 14?",
            steps: [
              { say: "Vemos que 6 + 8 sería ir primero en horizontal y luego en vertical, como por calles." },
              { say: "Medimos en línea recta, por la hipotenusa, que es más corta." },
            ],
            result: { say: "La distancia es el camino recto: 10, no 14." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ana4-dist-6-8-10",
            question: "¿Por qué salen números tan redondos?",
            steps: [
              { say: "Vemos que 6, 8 y 10 son el triángulo 3, 4, 5 multiplicado por 2." },
              { say: "Comprobamos que en general no pasa.", tex: String.raw`\sqrt{1^2 + 2^2} = \sqrt{5} \approx 2{,}24` },
            ],
            result: { say: "Es un caso con números redondos; normalmente queda una raíz." },
          },
        ],
      },
    ],
  },

  /* 3 · Recta por A(1, 1) y B(3, 5): y = 2x − 1. */
  {
    id: "e4e-analitica-recta",
    setId: "e4e-analitica",
    index: 4,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "ana4-recta-dos-puntos",
            question: "¿Por qué bastan dos puntos para la recta?",
            steps: [
              { say: "Intentamos dibujar dos rectas distintas que pasen por A y por B." },
              { say: "Vemos que no podemos: por dos puntos pasa una sola recta." },
            ],
            result: { say: "Dos puntos determinan una recta." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "ana4-recta-director",
            question: "¿Qué es el vector director?",
            steps: [
              { say: "Calculamos el vector de A a B: nos dice hacia dónde va la recta.", tex: String.raw`(3 - 1,\ 5 - 1) = (2,\ 4)` },
            ],
            result: { say: "Es un vector que va en la dirección de la recta." },
          },
          {
            id: "ana4-recta-pendiente",
            question: "¿Por qué la pendiente es 4 entre 2?",
            steps: [
              { say: "Leemos el vector: avanza 2 y sube 4." },
              { say: "Dividimos la subida entre el avance.", tex: String.raw`m = \frac{4}{2} = 2` },
            ],
            result: { say: "Pendiente = segunda componente entre primera." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ana4-recta-con-a",
            question: "¿Por qué usamos A y no B?",
            steps: [
              { say: "Probamos con B.", tex: String.raw`y - 5 = 2\,(x - 3) \to y = 2x - 1` },
              { say: "Vemos que sale la misma recta." },
            ],
            result: { say: "Da igual el punto: los dos están en la recta." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ana4-recta-despejar",
            question: "¿Cómo se llega a y = 2x − 1?",
            steps: [
              { say: "Quitamos el paréntesis.", tex: String.raw`y - 1 = 2x - 2` },
              { say: "Pasamos el 1 sumando.", tex: String.raw`y = 2x - 2 + 1 = 2x - 1` },
            ],
            result: { say: "Despejamos y para tener la forma explícita." },
          },
          {
            id: "ana4-recta-por-que-comprobar",
            question: "¿Para qué comprobamos con B?",
            steps: [
              { say: "Sustituimos B: si cumple la ecuación, no nos hemos equivocado.", tex: String.raw`2 \cdot 3 - 1 = 5` },
            ],
            result: { say: "Comprobar con el otro punto detecta errores de signo o de cuentas." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ana4-recta-corte",
            question: "¿Qué significa el −1 de la ecuación?",
            steps: [
              { say: "Sustituimos x = 0.", tex: String.raw`y = 2 \cdot 0 - 1 = -1` },
            ],
            result: { say: "La recta corta al eje vertical en (0, −1)." },
          },
        ],
      },
    ],
  },

  /* 4 · Paralela y perpendicular a y = 3x − 1 por P(2, 3). */
  {
    id: "e4e-analitica-paralela",
    setId: "e4e-analitica",
    index: 7,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "ana4-par-que-son",
            question: "¿Qué son una paralela y una perpendicular?",
            steps: [
              { say: "Llamamos paralela a la que nunca corta a la recta: va en la misma dirección." },
              { say: "Llamamos perpendicular a la que la corta formando un ángulo recto." },
            ],
            result: { say: "Paralela: misma dirección. Perpendicular: a 90°." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "ana4-par-misma-pendiente",
            question: "¿Por qué la paralela tiene la misma pendiente?",
            steps: [
              { say: "Vemos que si suben lo mismo por cada paso, nunca se acercan ni se alejan." },
              { say: "Usamos m = 3 con el punto P.", tex: String.raw`y - 3 = 3x - 6 \to y = 3x - 3` },
            ],
            result: { say: "Paralelas: misma pendiente, distinta ordenada." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ana4-par-inversa-signo",
            question: "¿Por qué la perpendicular es −1/3?",
            steps: [
              { say: "Giramos 90° el vector (1, 3) de la recta: nos queda (−3, 1)." },
              { say: "Calculamos su pendiente.", tex: String.raw`\frac{1}{-3} = -\frac{1}{3}` },
              { say: "Comprobamos la regla: multiplicadas dan −1.", tex: String.raw`3 \cdot \left(-\frac{1}{3}\right) = -1` },
            ],
            result: { say: "La pendiente perpendicular es la inversa cambiada de signo." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ana4-par-once-tercios",
            question: "¿De dónde sale 11/3?",
            steps: [
              { say: "Quitamos el paréntesis.", tex: String.raw`y - 3 = -\frac{1}{3}x + \frac{2}{3}` },
              { say: "Sumamos 3, escrito como 9/3.", tex: String.raw`\frac{2}{3} + \frac{9}{3} = \frac{11}{3}` },
            ],
            result: { say: "La ordenada de la perpendicular es 11/3." },
          },
          {
            id: "ana4-par-comprobar",
            question: "¿Cómo compruebo que pasa por P?",
            steps: [
              { say: "Sustituimos x = 2.", tex: String.raw`-\frac{2}{3} + \frac{11}{3} = \frac{9}{3} = 3` },
            ],
            result: { say: "Sale y = 3: pasa por P(2, 3)." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ana4-par-p-en-recta",
            question: "¿Y si P estuviera en la recta original?",
            steps: [
              { say: "Vemos que la paralela por P coincidiría con la propia recta." },
              { say: "Comprobamos que aquí no pasa.", tex: String.raw`3 \cdot 2 - 1 = 5 \neq 3` },
            ],
            result: { say: "P no está en y = 3x − 1, por eso la paralela es otra recta." },
          },
        ],
      },
    ],
  },

  /* 5 · Circunferencia de centro (2, −1) y radio 3; P(2, 2) está en ella. */
  {
    id: "e4e-analitica-circunferencia",
    setId: "e4e-analitica",
    index: 8,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "ana4-circ-que-es",
            question: "¿Qué es la circunferencia en coordenadas?",
            steps: [
              { say: "Recordamos que es el conjunto de puntos a la misma distancia del centro." },
              { say: "Escribimos esa condición con la fórmula de la distancia." },
            ],
            result: { say: "Su ecuación dice: distancia al centro igual al radio." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "ana4-circ-de-donde",
            question: "¿De dónde sale la ecuación?",
            steps: [
              { say: "Tomamos un punto (x, y) a distancia r del centro (a, b).", tex: String.raw`\sqrt{(x - a)^2 + (y - b)^2} = r` },
              { say: "Elevamos al cuadrado los dos lados para quitar la raíz.", tex: String.raw`(x - a)^2 + (y - b)^2 = r^2` },
            ],
            result: { say: "Es la distancia al centro, elevada al cuadrado." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ana4-circ-y-mas-1",
            question: "¿Por qué pone y + 1?",
            steps: [
              { say: "Sustituimos b = −1.", tex: String.raw`y - (-1) = y + 1` },
            ],
            result: { say: "Restar −1 es sumar 1." },
          },
          {
            id: "ana4-circ-9",
            question: "¿Por qué a la derecha pone 9 y no 3?",
            steps: [
              { say: "Recordamos que a la derecha va el radio al cuadrado.", tex: String.raw`3^2 = 9` },
            ],
            result: { say: "El 9 es r²; el radio es 3." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ana4-circ-cumple",
            question: "¿Por qué si cumple la ecuación está en la circunferencia?",
            steps: [
              { say: "Sustituimos P y nos sale 9: su distancia al centro, al cuadrado, es 9." },
              { say: "Hacemos la raíz: está a distancia 3 del centro, justo el radio." },
            ],
            result: { say: "Cumplir la ecuación es estar a distancia r del centro." },
          },
          {
            id: "ana4-circ-dentro",
            question: "¿Y si saliera menos de 9?",
            steps: [
              { say: "Probamos con el punto (2, 0).", tex: String.raw`0 + (0 + 1)^2 = 1 < 9` },
              { say: "Vemos que está más cerca del centro que el radio: dentro." },
            ],
            result: { say: "Menos de r²: dentro. Más de r²: fuera." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ana4-circ-dibujo",
            question: "¿Se ve en el dibujo que P está en ella?",
            steps: [
              { say: "Vemos que P(2, 2) tiene la misma x que el centro, (2, −1)." },
              { say: "Contamos: está 3 unidades justo encima del centro, en lo más alto de la circunferencia." },
            ],
            result: { say: "Sí: P es el punto más alto de la circunferencia." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-analitica-combinacion",
    setId: "e4e-analitica",
    index: 2,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ana4-combinacion-1a",
            question: "¿Por separado x e y?",
            steps: [
              { say: "Sumamos las x con las x y las y con las y: no se mezclan." },
            ],
            result: { say: "(1, 4)." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ana4-combinacion-2a",
            question: "¿Qué hace el 3?",
            steps: [
              { say: "Estiramos el vector al triple: multiplicamos las dos coordenadas." },
            ],
            result: { say: "(9, −3)." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ana4-combinacion-3a",
            question: "¿Por qué 9 + 4?",
            steps: [
              { say: "Restamos −4, que es sumar 4." },
            ],
            result: { say: "(13, −13)." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-analitica-paralelogramo",
    setId: "e4e-analitica",
    index: 5,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ana4-paralelogramo-1a",
            question: "¿Por qué AD = BC?",
            steps: [
              { say: "Recordamos que los lados opuestos de un paralelogramo son paralelos e iguales: tienen el mismo vector." },
            ],
            result: { say: "AD = BC = (5, 2)." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ana4-paralelogramo-2a",
            question: "¿Por qué sumamos a A?",
            steps: [
              { say: "Partimos de A y nos movemos lo mismo que de B a C." },
            ],
            result: { say: "D = A + BC." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ana4-paralelogramo-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos el punto medio de AC, (4; 3,5), y el de BD, (4; 3,5)." },
            ],
            result: { say: "Las diagonales se cortan en su punto medio." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-analitica-mediana",
    setId: "e4e-analitica",
    index: 6,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ana4-mediana-1a",
            question: "¿Por qué la media?",
            steps: [
              { say: "Buscamos el punto que está justo en medio: sumamos y dividimos entre 2 cada coordenada." },
            ],
            result: { say: "M(−2, 1)." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ana4-mediana-2a",
            question: "¿Qué es una mediana?",
            steps: [
              { say: "Unimos un vértice con el punto medio del lado de enfrente." },
            ],
            result: { say: "Pasa por B y por M." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ana4-mediana-3a",
            question: "¿Puedo usar M en vez de B?",
            steps: [
              { say: "Probamos con M: y − 1 = (x + 2)/7, y al despejar sale la misma recta." },
            ],
            result: { say: "Cualquier punto de la recta sirve." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-analitica-mediatriz",
    setId: "e4e-analitica",
    index: 9,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ana4-mediatriz-1a",
            question: "¿Por qué el punto medio?",
            steps: [
              { say: "Recordamos que la mediatriz es la recta de puntos que están a la misma distancia de B y de C: el punto medio es uno." },
            ],
            result: { say: "M(4, 3)." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ana4-mediatriz-2a",
            question: "¿Cómo sale −2?",
            steps: [
              { say: "Dividimos lo que sube entre lo que avanza: −4 entre 2." },
            ],
            result: { say: "m = −2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ana4-mediatriz-3a",
            question: "¿Por qué 1/2?",
            steps: [
              { say: "Invertimos −2 y le cambiamos el signo: así el producto de pendientes da −1." },
            ],
            result: { say: "Perpendicular: m = 1/2." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ana4-mediatriz-4a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Tomamos un punto de la recta, (6, 4), y medimos: a B hay raíz de 10 y a C, también raíz de 10." },
            ],
            result: { say: "Equidista de los dos." },
          },
        ],
      },
    ],
  },
];

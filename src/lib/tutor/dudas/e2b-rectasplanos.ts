import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º Bachillerato · Rectas y planos: dudas de alumno de cada ejercicio del cuaderno
 * `e2b-rectasplanos` (`src/components/lesson/notebook/ejercicios/bach2/RectasPlanosEjercicios.tsx`). Una entrada por
 * ejercicio, con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2B_RECTASPLANOS: ExerciseDoubts[] = [
  // 1 · Recta por A(1, 0, 2) con vector (2, −1, 3).
  {
    id: "e2b-rectasplanos-recta",
    setId: "e2b-rectasplanos",
    index: 0,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rp-recta-parametricas",
            question: "¿Cómo salen las paramétricas?",
            steps: [
              { say: "Escribimos un punto cualquiera de la recta: A más t veces el vector.", tex: String.raw`(x,\ y,\ z) = (1,\ 0,\ 2) + t\,(2,\ -1,\ 3)` },
              { say: "Separamos coordenada a coordenada.", tex: String.raw`x = 1 + 2t \qquad y = 0 - t \qquad z = 2 + 3t` },
            ],
            result: { say: "Cada coordenada es la del punto más t por la del vector." },
          },
          {
            id: "rp-recta-y-menos-t",
            question: "¿Por qué y = −t, sin número delante?",
            steps: [
              { say: "Vemos que la y de A es 0, así que no sumamos nada." },
              { say: "Multiplicamos t por −1, la segunda componente del vector, y nos queda −t." },
            ],
            result: { say: "0 + (−1) · t es simplemente −t." },
          },
          {
            id: "rp-recta-t",
            question: "¿Qué hace la t?",
            steps: [
              { say: "Damos valores a t y vamos recorriendo la recta.", tex: String.raw`t = 0 \to (1,\ 0,\ 2) \qquad t = 1 \to (3,\ -1,\ 5)` },
            ],
            result: { say: "Cada valor de t es un punto de la recta." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rp-recta-continua",
            question: "¿Cómo se pasa a la continua?",
            steps: [
              { say: "Despejamos t de cada ecuación.", tex: String.raw`t = \frac{x - 1}{2} \qquad t = \frac{y}{-1} \qquad t = \frac{z - 2}{3}` },
              { say: "Igualamos las tres, porque son la misma t." },
            ],
            result: { say: "Eliminamos el parámetro igualando.", tex: String.raw`\frac{x - 1}{2} = \frac{y}{-1} = \frac{z - 2}{3}` },
          },
          {
            id: "rp-recta-menos-1",
            question: "¿Se puede dejar un −1 en el denominador?",
            steps: [
              { say: "Lo dejamos para que se lea el vector director en los denominadores: (2, −1, 3)." },
              { say: "Valdría también −y arriba, pero así vemos mejor el vector." },
            ],
            result: { say: "Sí: en la continua se deja, aunque sea poco habitual." },
          },
          {
            id: "rp-recta-cero",
            question: "¿Y si alguna componente del vector fuera 0?",
            steps: [
              { say: "Notamos que no podemos dividir entre 0 al despejar t." },
              { say: "Escribimos esa coordenada aparte: si la del vector en z fuera 0, quedaría z = 2 fija." },
            ],
            result: { say: "Con un 0 en el vector, esa coordenada es constante y la continua se escribe con cuidado." },
          },
        ],
      },
    ],
  },

  // 2 · Plano por A(1, 0, 0), B(0, 2, 0), C(0, 0, 3) → 6x + 3y + 2z = 6.
  {
    id: "e2b-rectasplanos-tres-puntos",
    setId: "e2b-rectasplanos",
    index: 1,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rp-plano3-vectores",
            question: "¿Cómo se calcula el vector AB?",
            steps: [
              { say: "Restamos las coordenadas: final menos origen.", tex: String.raw`B - A = (0 - 1,\ 2 - 0,\ 0 - 0) = (-1,\ 2,\ 0)` },
              { say: "Hacemos lo mismo con C.", tex: String.raw`C - A = (-1,\ 0,\ 3)` },
            ],
            result: { say: "Un vector entre dos puntos es el final menos el origen." },
          },
          {
            id: "rp-plano3-por-que-dos",
            question: "¿Por qué necesitamos dos vectores?",
            steps: [
              { say: "Vemos que con un vector solo determinamos una recta." },
              { say: "Usamos dos vectores no paralelos para «abrir» el plano en dos direcciones." },
            ],
            result: { say: "Un plano es un punto y dos direcciones." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rp-plano3-normal",
            question: "¿Por qué el producto vectorial da el vector normal?",
            steps: [
              { say: "Recordamos que el producto vectorial es perpendicular a los dos vectores." },
              { say: "Como los dos están en el plano, nos queda un vector perpendicular al plano." },
            ],
            result: { say: "Perpendicular a dos direcciones del plano es perpendicular al plano." },
          },
          {
            id: "rp-plano3-cuenta",
            question: "¿Cómo sale (6, 3, 2)?",
            steps: [
              { say: "Planteamos el determinante.", tex: String.raw`\begin{vmatrix} \vec i & \vec j & \vec k \\ -1 & 2 & 0 \\ -1 & 0 & 3 \end{vmatrix}` },
              { say: "Calculamos la componente de i.", tex: String.raw`2 \cdot 3 - 0 \cdot 0 = 6` },
              { say: "Calculamos la de j, con signo cambiado.", tex: String.raw`-\left((-1) \cdot 3 - 0 \cdot (-1)\right) = 3` },
              { say: "Calculamos la de k.", tex: String.raw`(-1) \cdot 0 - 2 \cdot (-1) = 2` },
            ],
            result: { say: "Nos queda el normal (6, 3, 2)." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rp-plano3-ecuacion",
            question: "¿Por qué los coeficientes son 6, 3 y 2?",
            steps: [
              { say: "Usamos que en Ax + By + Cz + D = 0 los coeficientes A, B, C son el vector normal." },
              { say: "Escribimos 6x + 3y + 2z y nos falta el número." },
              { say: "Sustituimos A(1, 0, 0) para que el plano pase por él.", tex: String.raw`6 \cdot 1 + 3 \cdot 0 + 2 \cdot 0 = 6` },
            ],
            result: { say: "El normal da los coeficientes y un punto ajusta el término independiente." },
          },
          {
            id: "rp-plano3-comprobar",
            question: "¿Cómo compruebo que pasa por B y C?",
            steps: [
              { say: "Sustituimos B(0, 2, 0).", tex: String.raw`3 \cdot 2 = 6` },
              { say: "Sustituimos C(0, 0, 3).", tex: String.raw`2 \cdot 3 = 6` },
            ],
            result: { say: "Los tres puntos cumplen la ecuación." },
          },
          {
            id: "rp-plano3-segmentaria",
            question: "¿Había un atajo con estos puntos?",
            steps: [
              { say: "Vemos que los puntos están sobre los ejes, a 1, 2 y 3 del origen." },
              { say: "Usamos la ecuación segmentaria.", tex: String.raw`\frac{x}{1} + \frac{y}{2} + \frac{z}{3} = 1` },
              { say: "Multiplicamos por 6 y nos sale lo mismo.", tex: String.raw`6x + 3y + 2z = 6` },
            ],
            result: { say: "Sí: con cortes en los ejes, la segmentaria lo da directamente." },
          },
        ],
      },
    ],
  },

  // 3 · Posición de dos planos: x + y − z = 1 y 2x + 2y − 2z = 5 → paralelos.
  {
    id: "e2b-rectasplanos-dos-planos",
    setId: "e2b-rectasplanos",
    index: 3,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "rp-2planos-casos",
            question: "¿Qué posiciones pueden tener dos planos?",
            steps: [
              { say: "Distinguimos tres casos: se cortan en una recta (secantes), no se tocan (paralelos) o son el mismo (coincidentes)." },
            ],
            result: { say: "Secantes, paralelos o coincidentes." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "rp-2planos-normales",
            question: "¿Qué nos dice que los coeficientes sean proporcionales?",
            steps: [
              { say: "Leemos los normales.", tex: String.raw`\vec n_1 = (1,\ 1,\ -1) \qquad \vec n_2 = (2,\ 2,\ -2)` },
              { say: "Vemos que el segundo es el doble del primero: los normales son paralelos." },
              { say: "Deducimos que los planos tienen la misma orientación: no se cortan en una recta." },
            ],
            result: { say: "Normales paralelos: planos paralelos o coincidentes." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rp-2planos-independiente",
            question: "¿Por qué el término independiente los separa?",
            steps: [
              { say: "Multiplicamos el primero por 2 para compararlo.", tex: String.raw`2x + 2y - 2z = 2 \qquad 2x + 2y - 2z = 5` },
              { say: "Vemos que la misma expresión no puede valer 2 y 5 a la vez: no hay puntos comunes." },
            ],
            result: { say: "Misma orientación, distinto término: paralelos y distintos." },
          },
          {
            id: "rp-2planos-coincidentes",
            question: "¿Cuándo serían el mismo plano?",
            steps: [
              { say: "Ponemos 2 en lugar de 5 en el segundo.", tex: String.raw`2x + 2y - 2z = 2` },
              { say: "Vemos que es el primero multiplicado por 2: los cuatro cocientes valen 1/2." },
            ],
            result: { say: "Coincidentes si también el término independiente sigue la proporción." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "rp-2planos-distancia",
            question: "¿A qué distancia están?",
            steps: [
              { say: "Tomamos un punto del primero, por ejemplo (1, 0, 0)." },
              { say: "Calculamos su distancia al segundo.", tex: String.raw`\frac{|2 - 5|}{\sqrt{4 + 4 + 4}} = \frac{3}{\sqrt{12}} \approx 0{,}87` },
            ],
            result: { say: "Están separados unas 0,87 unidades." },
          },
        ],
      },
    ],
  },

  // 4 · Recta y plano: (1 + t, t, t) en x + y + z = 6 → (8/3, 5/3, 5/3).
  {
    id: "e2b-rectasplanos-corte",
    setId: "e2b-rectasplanos",
    index: 4,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rp-corte-generico",
            question: "¿Qué es el punto genérico de la recta?",
            steps: [
              { say: "Escribimos un punto cualquiera de la recta en función de t.", tex: String.raw`(1 + t,\ t,\ t)` },
              { say: "Buscamos el valor de t para el que ese punto también está en el plano." },
            ],
            result: { say: "Es la recta escrita como un solo punto que se mueve con t." },
          },
          {
            id: "rp-corte-sustituir",
            question: "¿Por qué lo metemos en la ecuación del plano?",
            steps: [
              { say: "Pedimos que el punto cumpla la ecuación del plano: así está en los dos a la vez." },
              { say: "Sustituimos x, y, z.", tex: String.raw`(1 + t) + t + t = 6` },
            ],
            result: { say: "El punto de corte es el de la recta que cumple el plano." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rp-corte-despejar",
            question: "¿Cómo sale t = 5/3?",
            steps: [
              { say: "Juntamos las t.", tex: String.raw`1 + 3t = 6` },
              { say: "Restamos 1 y dividimos entre 3.", tex: String.raw`3t = 5 \ \to \ t = \frac{5}{3}` },
            ],
            result: { say: "t = 5/3." },
          },
          {
            id: "rp-corte-casos",
            question: "¿Y si las t se hubieran ido?",
            steps: [
              { say: "Nos quedaría una igualdad sin t, como 1 = 6 o 6 = 6." },
              { say: "Leemos 1 = 6 como «no hay corte»: recta paralela al plano." },
              { say: "Leemos 6 = 6 como «vale cualquier t»: la recta está dentro del plano." },
            ],
            result: { say: "Si t desaparece, la recta es paralela o está contenida." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rp-corte-punto",
            question: "¿Cómo sale (8/3, 5/3, 5/3)?",
            steps: [
              { say: "Sustituimos t = 5/3 en la x.", tex: String.raw`1 + \frac{5}{3} = \frac{8}{3}` },
              { say: "Ponemos t en la y y en la z.", tex: String.raw`y = z = \frac{5}{3}` },
            ],
            result: { say: "El punto de corte es (8/3, 5/3, 5/3)." },
          },
          {
            id: "rp-corte-comprobar",
            question: "¿Cómo compruebo que está en el plano?",
            steps: [
              { say: "Sumamos las tres coordenadas.", tex: String.raw`\frac{8}{3} + \frac{5}{3} + \frac{5}{3} = \frac{18}{3} = 6` },
            ],
            result: { say: "Suma 6: está en el plano." },
          },
        ],
      },
    ],
  },

  // 5 · Rectas que se cruzan.
  {
    id: "e2b-rectasplanos-cruzan",
    setId: "e2b-rectasplanos",
    index: 6,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "rp-cruzan-que-es",
            question: "¿Qué significa que dos rectas se crucen?",
            steps: [
              { say: "Pensamos en dos carreteras, una por debajo de un puente y otra por encima." },
              { say: "Vemos que no son paralelas, pero tampoco se tocan: están a distinta altura." },
            ],
            result: { say: "Se cruzan si no son paralelas ni se cortan; solo pasa en el espacio." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "rp-cruzan-proporcionales",
            question: "¿Cómo sé que (1, 0, 0) y (0, 1, 0) no son proporcionales?",
            steps: [
              { say: "Buscamos un número que multiplique a (1, 0, 0) y dé (0, 1, 0)." },
              { say: "Vemos que haría falta 0 para la primera componente, pero entonces la segunda sería 0, no 1." },
            ],
            result: { say: "Ningún número convierte uno en otro: direcciones distintas." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rp-cruzan-dos-parametros",
            question: "¿Por qué usamos t y λ y no la misma letra?",
            steps: [
              { say: "Recorremos cada recta a su ritmo: el punto común no tiene por qué salir con el mismo valor en las dos." },
              { say: "Usamos letras distintas para no obligar a que coincidan." },
            ],
            result: { say: "Cada recta tiene su propio parámetro." },
          },
          {
            id: "rp-cruzan-igualar",
            question: "¿Qué ecuaciones salen al igualar?",
            steps: [
              { say: "Igualamos coordenada a coordenada.", tex: String.raw`t = 0 \qquad 0 = 1 + \lambda \qquad 0 = 1` },
            ],
            result: { say: "Nos sale un sistema con t y λ." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rp-cruzan-imposible",
            question: "¿Qué significa llegar a 0 = 1?",
            steps: [
              { say: "Vemos que la tercera ecuación es falsa, elijamos los valores que elijamos." },
              { say: "Concluimos que no hay ningún punto común: las rectas no se cortan." },
              { say: "Como tampoco son paralelas, nos queda que se cruzan." },
            ],
            result: { say: "Sistema imposible y direcciones distintas: se cruzan." },
          },
          {
            id: "rp-cruzan-mixto",
            question: "¿Hay otra forma de comprobarlo?",
            steps: [
              { say: "Tomamos un vector que une las rectas, del (0, 0, 0) al (0, 1, 1)." },
              { say: "Calculamos el producto mixto con los dos vectores directores.", tex: String.raw`\begin{vmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 1 & 1 \end{vmatrix} = 1` },
              { say: "Vemos que no es 0: los tres vectores no están en un plano, así que se cruzan." },
            ],
            result: { say: "Producto mixto distinto de 0: rectas que se cruzan." },
          },
        ],
      },
    ],
  },

  // 6 · Plano que contiene r y P(2, 1, 0) → x − y + z − 1 = 0.
  {
    id: "e2b-rectasplanos-recta-punto",
    setId: "e2b-rectasplanos",
    index: 7,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rp-rp-segundo-vector",
            question: "¿Por qué el segundo vector va de A a P?",
            steps: [
              { say: "Tomamos ya una dirección del plano: el vector de la recta, (0, 1, 1)." },
              { say: "Buscamos otra: unimos un punto de la recta, A(1, 0, 0), con P.", tex: String.raw`P - A = (2 - 1,\ 1 - 0,\ 0 - 0) = (1,\ 1,\ 0)` },
            ],
            result: { say: "A y P están en el plano, así que el vector AP también." },
          },
          {
            id: "rp-rp-punto-recta",
            question: "¿De dónde sale A(1, 0, 0)?",
            steps: [
              { say: "Damos t = 0 en la recta y obtenemos su punto base." },
            ],
            result: { say: "Es el punto que aparece en la ecuación de r." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rp-rp-normal",
            question: "¿Cómo sale (−1, 1, −1)?",
            steps: [
              { say: "Calculamos la componente de i.", tex: String.raw`1 \cdot 0 - 1 \cdot 1 = -1` },
              { say: "Calculamos la de j, con signo cambiado.", tex: String.raw`-(0 \cdot 0 - 1 \cdot 1) = 1` },
              { say: "Calculamos la de k.", tex: String.raw`0 \cdot 1 - 1 \cdot 1 = -1` },
            ],
            result: { say: "El normal es (−1, 1, −1)." },
          },
          {
            id: "rp-rp-comprobar-normal",
            question: "¿Cómo sé que el normal está bien?",
            steps: [
              { say: "Lo multiplicamos escalarmente por los dos vectores.", tex: String.raw`(-1,\ 1,\ -1) \cdot (0,\ 1,\ 1) = 0 \qquad (-1,\ 1,\ -1) \cdot (1,\ 1,\ 0) = 0` },
            ],
            result: { say: "Es perpendicular a los dos: está bien." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rp-rp-ajustar",
            question: "¿De dónde sale el +1?",
            steps: [
              { say: "Escribimos el plano con el normal y un término D por calcular.", tex: String.raw`-x + y - z + D = 0` },
              { say: "Sustituimos A(1, 0, 0).", tex: String.raw`-1 + D = 0 \ \to \ D = 1` },
            ],
            result: { say: "D = 1 hace que el plano pase por A." },
          },
          {
            id: "rp-rp-signo",
            question: "¿Por qué cambiamos todos los signos al final?",
            steps: [
              { say: "Multiplicamos la ecuación por −1: sigue siendo el mismo plano, porque igualamos a 0." },
              { say: "Lo hacemos solo para que la x vaya en positivo." },
            ],
            result: { say: "Es estética: las dos ecuaciones son el mismo plano." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-rectasplanos-plano-normal",
    setId: "e2b-rectasplanos",
    index: 2,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rpb2-plano-normal-1a",
            question: "¿Por qué esos coeficientes?",
            steps: [
              { say: "Recordamos que en Ax + By + Cz + D = 0 el vector (A, B, C) es perpendicular al plano." },
            ],
            result: { say: "2, 1 y −1." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rpb2-plano-normal-2a",
            question: "¿Cómo sale D?",
            steps: [
              { say: "Sustituimos las coordenadas de P en la ecuación." },
            ],
            result: { say: "D = 3." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rpb2-plano-normal-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sustituimos P otra vez: 2 − 2 − 3 + 3 = 0." },
            ],
            result: { say: "Pasa por P." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-rectasplanos-corte",
    setId: "e2b-rectasplanos",
    index: 5,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rpb2-corte-1a",
            question: "¿Por qué sustituir?",
            steps: [
              { say: "Buscamos el punto de la recta que además cumple la ecuación del plano." },
            ],
            result: { say: "Una ecuación en t." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rpb2-corte-2a",
            question: "¿Y si no hubiera t?",
            steps: [
              { say: "Pensamos: si las t se anularan, la recta sería paralela o estaría contenida." },
            ],
            result: { say: "Aquí t = 3." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rpb2-corte-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sustituimos en el plano: 4 + 6 − 1 = 9." },
            ],
            result: { say: "Está en el plano." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-rectasplanos-tres-planos",
    setId: "e2b-rectasplanos",
    index: 8,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "rpb2-tres-planos-1a",
            question: "¿Cómo me doy cuenta?",
            steps: [
              { say: "Comparamos coeficientes y términos independientes: 1 + 1 = 2 en todo." },
            ],
            result: { say: "La tercera depende de las otras." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rpb2-tres-planos-2a",
            question: "¿Por qué recta?",
            steps: [
              { say: "Restamos rango e incógnitas: 3 − 2 = 1 parámetro libre." },
            ],
            result: { say: "Un haz de planos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rpb2-tres-planos-3a",
            question: "¿Cómo saco la recta?",
            steps: [
              { say: "Restamos las dos primeras: 2y = 2; y llamamos t a x." },
            ],
            result: { say: "z = 2 − t." },
          },
        ],
      },
    ],
  },
];

import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º ESO: dudas de alumno de cada ejercicio del cuaderno `e2e-ecuaciones`
 * (`src/components/lesson/notebook/ejercicios/eso2/EcuacionesEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2E_ECUACIONES: ExerciseDoubts[] = [
  /* 0 · 3x + 5 = 20 → 5. */
  {
    id: "e2e-ecuaciones-balanza",
    setId: "e2e-ecuaciones",
    index: 0,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ec2-bal-quitar-5",
            question: "¿Por qué quitamos 5 de los dos lados?",
            steps: [
              { say: "Queremos dejar las cajas solas, y a su lado hay 5 bolas." },
              { say: "Quitamos 5 también del otro platillo para que la balanza siga igual." },
            ],
            result: { say: "Lo que quitamos de un lado lo quitamos del otro." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ec2-bal-15",
            question: "¿De dónde sale el 15?",
            steps: [{ say: "Restamos 20 − 5.", tex: String.raw`20 - 5 = 15` }],
            result: { say: "Quedan 15 bolas en el otro plato." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ec2-bal-repartir",
            question: "¿Por qué dividimos entre 3?",
            steps: [{ say: "Tenemos 3 cajas iguales que pesan 15: repartimos.", tex: String.raw`15 : 3 = 5` }],
            result: { say: "Cada caja pesa 5." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ec2-bal-comprobar",
            question: "¿Cómo se comprueba?",
            steps: [{ say: "Ponemos x = 5 en la ecuación del principio.", tex: String.raw`3 \cdot 5 + 5 = 15 + 5 = 20` }],
            result: { say: "Da 20: la solución es correcta." },
          },
        ],
      },
    ],
  },

  /* 1 · 5x − 4 = 2x + 8 → 4. */
  {
    id: "e2e-ecuaciones-dos-miembros",
    setId: "e2e-ecuaciones",
    index: 1,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ec2-dm-signo",
            question: "¿Por qué cambia de signo lo que pasa al otro lado?",
            steps: [
              { say: "Restamos 2x a los dos lados: a la derecha desaparece y a la izquierda aparece −2x.", tex: String.raw`5x - 2x - 4 = 8` },
              { say: "Sumamos 4 a los dos lados: a la izquierda desaparece y a la derecha aparece +4.", tex: String.raw`5x - 2x = 8 + 4` },
            ],
            result: { say: "«Cambiar de signo» es hacer lo contrario a los dos lados." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ec2-dm-reducir",
            question: "¿De dónde salen 3x y 12?",
            steps: [{ say: "Operamos cada lado.", tex: String.raw`5x - 2x = 3x \qquad 8 + 4 = 12` }],
            result: { say: "3x = 12." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ec2-dm-dividir",
            question: "¿Por qué el 3 pasa dividiendo y no restando?",
            steps: [{ say: "Vemos que el 3 multiplica a la x; lo contrario de multiplicar es dividir." }],
            result: { say: "Lo que multiplica pasa dividiendo: x = 12 : 3 = 4." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ec2-dm-16",
            question: "¿Por qué se comprueban los dos lados?",
            steps: [
              { say: "Calculamos cada lado con x = 4.", tex: String.raw`5 \cdot 4 - 4 = 16 \qquad 2 \cdot 4 + 8 = 16` },
              { say: "Si nos dan lo mismo, la balanza está equilibrada." },
            ],
            result: { say: "Los dos dan 16: x = 4 es correcta." },
          },
        ],
      },
    ],
  },

  /* 2 · 2(x − 3) + 4 = 3(x − 1) − 5 → 6. */
  {
    id: "e2e-ecuaciones-parentesis",
    setId: "e2e-ecuaciones",
    index: 4,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ec2-par-quitar",
            question: "¿Cómo se quita el paréntesis?",
            steps: [
              { say: "Multiplicamos el número de fuera por cada término de dentro.", tex: String.raw`2\,(x - 3) = 2x - 6` },
              { say: "Hacemos lo mismo al otro lado.", tex: String.raw`3\,(x - 1) = 3x - 3` },
            ],
            result: { say: "El número de fuera multiplica a todo lo de dentro." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ec2-par-reducir",
            question: "¿De dónde salen −2 y −8?",
            steps: [
              { say: "Juntamos los números de la izquierda.", tex: String.raw`-6 + 4 = -2` },
              { say: "Juntamos los de la derecha.", tex: String.raw`-3 - 5 = -8` },
            ],
            result: { say: "2x − 2 = 3x − 8." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ec2-par-derecha",
            question: "¿Por qué las x van a la derecha?",
            steps: [
              { say: "Vemos que a la derecha hay más x: 3x contra 2x." },
              { say: "Las llevamos allí y nos queda x positiva, sin signos menos.", tex: String.raw`3x - 2x = x` },
            ],
            result: { say: "Se puede hacer al revés, pero así evitamos el −x." },
          },
          {
            id: "ec2-par-izquierda",
            question: "¿Y si las paso a la izquierda?",
            steps: [
              { say: "Lo hacemos.", tex: String.raw`2x - 3x = -8 + 2 \to -x = -6` },
              { say: "Cambiamos el signo a los dos lados.", tex: String.raw`x = 6` },
            ],
            result: { say: "Sale lo mismo, con un paso más." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ec2-par-6-igual-x",
            question: "¿Vale escribir 6 = x?",
            steps: [{ say: "Leemos la igualdad en cualquier sentido: 6 = x es lo mismo que x = 6." }],
            result: { say: "Sí: la solución es x = 6." },
          },
          {
            id: "ec2-par-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos el lado izquierdo con x = 6.", tex: String.raw`2 \cdot 3 + 4 = 10` },
              { say: "Calculamos el derecho.", tex: String.raw`3 \cdot 5 - 5 = 10` },
            ],
            result: { say: "Los dos dan 10." },
          },
        ],
      },
    ],
  },

  /* 3 · x/2 + x/3 = 10 → 12. */
  {
    id: "e2e-ecuaciones-denominadores",
    setId: "e2e-ecuaciones",
    index: 5,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ec2-den-mcm",
            question: "¿Para qué buscamos el m.c.m.?",
            steps: [{ say: "Buscamos un denominador común para poder quitar todos los denominadores a la vez." }],
            result: { say: "El m.c.m. de 2 y 3 es 6." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ec2-den-sextos",
            question: "¿Cómo sale 3x/6?",
            steps: [{ say: "Multiplicamos x/2 arriba y abajo por 3.", tex: String.raw`\frac{x \cdot 3}{2 \cdot 3} = \frac{3x}{6}` }],
            result: { say: "Igual con x/3, multiplicando por 2: 2x/6." },
          },
          {
            id: "ec2-den-60",
            question: "¿Por qué el 10 pasa a 60/6?",
            steps: [{ say: "Escribimos 10 en sextos: multiplicamos arriba y abajo por 6.", tex: String.raw`10 = \frac{60}{6}` }],
            result: { say: "Todo tiene que estar en sextos, también el 10." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ec2-den-quitar",
            question: "¿Por qué podemos quitar los denominadores?",
            steps: [
              { say: "Multiplicamos los dos lados por 6." },
              { say: "Como todos son sextos, nos desaparecen todos los 6." },
            ],
            result: { say: "Con el mismo denominador en todo, lo quitamos: 3x + 2x = 60." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ec2-den-12",
            question: "¿Cómo sale x = 12?",
            steps: [
              { say: "Juntamos las x.", tex: String.raw`3x + 2x = 5x` },
              { say: "Dividimos entre 5.", tex: String.raw`60 : 5 = 12` },
            ],
            result: { say: "x = 12. Comprobamos: 6 + 4 = 10." },
          },
        ],
      },
    ],
  },

  /* 4 · Madre 40, hija 10: 40 + x = 2(10 + x) → 20. */
  {
    id: "e2e-ecuaciones-edad",
    setId: "e2e-ecuaciones",
    index: 9,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ec2-edad-mismo",
            question: "¿Por qué se suma x a las dos edades?",
            steps: [{ say: "Pensamos que el tiempo pasa igual para las dos: si pasan x años, las dos cumplen x más." }],
            result: { say: "Madre: 40 + x. Hija: 10 + x." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ec2-edad-doble",
            question: "¿Dónde va el 2?",
            steps: [
              { say: "Leemos: la madre tendrá el doble que la hija." },
              { say: "Multiplicamos por 2 la edad de la hija, la pequeña, para igualarla.", tex: String.raw`40 + x = 2\,(10 + x)` },
            ],
            result: { say: "El 2 va con la hija, y con paréntesis." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ec2-edad-resolver",
            question: "¿Cómo sale x = 20?",
            steps: [
              { say: "Quitamos el paréntesis.", tex: String.raw`40 + x = 20 + 2x` },
              { say: "Restamos x y 20 a los dos lados.", tex: String.raw`40 - 20 = 2x - x \to 20 = x` },
            ],
            result: { say: "Dentro de 20 años." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ec2-edad-comprobar",
            question: "¿Qué comprueban el 60 y el 30?",
            steps: [{ say: "Calculamos las edades dentro de 20 años: 60 y 30." }],
            result: { say: "60 es el doble de 30: se cumple." },
          },
        ],
      },
    ],
  },

  /* 5 · (x − 1)/4 − (x + 1)/6 = 1 → 17. */
  {
    id: "e2e-ecuaciones-fracciones",
    setId: "e2e-ecuaciones",
    index: 10,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ec2-fra-12",
            question: "¿Por qué 12?",
            steps: [{ say: "Buscamos el m.c.m. de 4 y 6.", tex: String.raw`4,\ 8,\ 12 \qquad 6,\ 12` }],
            result: { say: "12 es el primer múltiplo común." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ec2-fra-3-y-2",
            question: "¿De dónde salen el 3 y el 2?",
            steps: [
              { say: "Dividimos 12 entre cada denominador.", tex: String.raw`12 : 4 = 3 \qquad 12 : 6 = 2` },
              { say: "Multiplicamos ese número por su numerador." },
            ],
            result: { say: "Es lo que le falta a cada denominador para llegar a 12." },
          },
          {
            id: "ec2-fra-el-1",
            question: "¿Por qué el 1 se convierte en 12?",
            steps: [{ say: "Multiplicamos también el lado derecho por 12.", tex: String.raw`1 \cdot 12 = 12` }],
            result: { say: "Todo se multiplica por 12, los dos lados." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ec2-fra-signos",
            question: "¿Por qué −2(x + 1) da −2x − 2?",
            steps: [
              { say: "Multiplicamos −2 por x.", tex: String.raw`-2 \cdot x = -2x` },
              { say: "Multiplicamos −2 por +1.", tex: String.raw`-2 \cdot 1 = -2` },
            ],
            result: { say: "El menos de delante afecta a los dos términos." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ec2-fra-17",
            question: "¿Cómo sale x − 5?",
            steps: [
              { say: "Juntamos las x.", tex: String.raw`3x - 2x = x` },
              { say: "Juntamos los números.", tex: String.raw`-3 - 2 = -5` },
              { say: "Sumamos 5 a los dos lados.", tex: String.raw`x = 12 + 5 = 17` },
            ],
            result: { say: "x = 17." },
          },
        ],
      },
      {
        at: 5,
        doubts: [
          {
            id: "ec2-fra-comprobar",
            question: "¿De dónde salen 16/4 y 18/6?",
            steps: [{ say: "Sustituimos x = 17 en cada numerador.", tex: String.raw`17 - 1 = 16 \qquad 17 + 1 = 18` }],
            result: { say: "4 − 3 = 1: se cumple." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-ecuaciones-consecutivos",
    setId: "e2e-ecuaciones",
    index: 2,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ecu2-con-medio",
            question: "¿Por qué x es el de en medio?",
            steps: [
              { say: "Elegimos el del medio para que los otros dos queden simétricos: uno menos y uno más." },
              { say: "También podemos llamar x al primero: x, x + 1, x + 2." },
            ],
            result: { say: "Cualquier elección vale; esta deja la cuenta más corta." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ecu2-con-ecuacion",
            question: "¿Cómo paso del enunciado a la ecuación?",
            steps: [
              { say: "Traducimos «la suma» por el signo más y «es» por el igual." },
            ],
            result: { say: "La ecuación dice lo mismo que el enunciado." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ecu2-con-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sumamos los tres: 46 + 47 + 48 = 141." },
            ],
            result: { say: "Cumplen el enunciado." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-ecuaciones-rebaja",
    setId: "e2e-ecuaciones",
    index: 3,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ecu2-reb-no-sumar",
            question: "¿Por qué no sumo el 15 % a 68?",
            steps: [
              { say: "Calculamos el 15 % sobre el precio de antes, no sobre los 68 €." },
              { say: "Sumamos 15 % de 68 y nos sale 78,20 €, que no es correcto." },
            ],
            result: { say: "La rebaja se calcula sobre el precio que buscamos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ecu2-reb-085",
            question: "¿De dónde sale 0,85?",
            steps: [
              { say: "Sacamos x factor común: x por (1 − 0,15)." },
              { say: "Restamos: 1 − 0,15 = 0,85." },
            ],
            result: { say: "Pagamos el 85 % del precio inicial." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ecu2-reb-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos el 15 % de 80: son 12 €." },
              { say: "Restamos: 80 − 12 = 68." },
            ],
            result: { say: "Coincide con lo que hemos pagado." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-ecuaciones-hermanos",
    setId: "e2e-ecuaciones",
    index: 6,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ecu2-her-teresa",
            question: "¿Por qué x es Teresa y no Antonio?",
            steps: [
              { say: "Vemos que el enunciado compara a los otros dos con Teresa." },
              { say: "Si x es Teresa, escribimos las otras edades directamente." },
            ],
            result: { say: "Elegimos x para que lo demás salga sin cuentas." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ecu2-her-menos7",
            question: "¿Por qué Antonio es x − 7?",
            steps: [
              { say: "Leemos que Teresa tiene 7 más que Antonio: Antonio tiene 7 menos que Teresa." },
            ],
            result: { say: "Antonio: x − 7." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ecu2-her-menos5",
            question: "¿De dónde sale el −5?",
            steps: [
              { say: "Juntamos los números sueltos: −7 + 2 = −5." },
              { say: "Juntamos las x: x + x + x = 3x." },
            ],
            result: { say: "La ecuación queda 3x − 5 = 37." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ecu2-her-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sumamos: 7 + 14 + 16 = 37." },
              { say: "Comprobamos las diferencias: 14 − 7 = 7 y 16 − 14 = 2." },
            ],
            result: { say: "Cumple todo lo que dice el enunciado." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-ecuaciones-huerta",
    setId: "e2e-ecuaciones",
    index: 7,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ecu2-hue-igual",
            question: "¿Por qué se iguala a x?",
            steps: [
              { say: "Sumamos todas las partes y nos da la huerta entera." },
              { say: "La huerta entera la hemos llamado x." },
            ],
            result: { say: "Las partes suman el todo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ecu2-hue-por6",
            question: "¿Por qué 150 se convierte en 900?",
            steps: [
              { say: "Multiplicamos todos los términos por 6, también los que no tienen denominador." },
              { say: "Calculamos 150 · 6 = 900 y x · 6 = 6x." },
            ],
            result: { say: "Al quitar denominadores, todo se multiplica por el mismo número." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ecu2-hue-sexto",
            question: "¿Hay otra forma de verlo?",
            steps: [
              { say: "Sumamos las fracciones: 1/2 + 1/3 = 5/6 de la huerta." },
              { say: "Nos queda 1/6 para patatas: 150 m²." },
              { say: "Multiplicamos por 6: 900 m²." },
            ],
            result: { say: "Sale igual: un sexto son 150 m²." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-ecuaciones-ciclistas",
    setId: "e2e-ecuaciones",
    index: 8,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ecu2-cic-mismo",
            question: "¿Por qué los dos con la misma x?",
            steps: [
              { say: "Vemos que salen a la vez y se encuentran a la vez: los dos pedalean el mismo tiempo." },
            ],
            result: { say: "El tiempo es común; las distancias, no." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ecu2-cic-suma",
            question: "¿Por qué se suman las distancias?",
            steps: [
              { say: "Dibujamos el camino: uno avanza desde A y el otro desde B." },
              { say: "Al encontrarse, vemos que entre los dos han cubierto todo el camino." },
            ],
            result: { say: "Distancia de uno + distancia del otro = 50 km." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ecu2-cic-40",
            question: "¿Qué significa el 40?",
            steps: [
              { say: "Sumamos las velocidades: cada hora se acercan 24 + 16 = 40 km." },
            ],
            result: { say: "Es la velocidad a la que se acercan uno al otro." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ecu2-cic-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos lo que hace cada uno en 1,25 h: 24 · 1,25 = 30 km y 16 · 1,25 = 20 km." },
              { say: "Sumamos: 30 + 20 = 50 km." },
            ],
            result: { say: "Se encuentran a 30 km de A." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-ecuaciones-motorista",
    setId: "e2e-ecuaciones",
    index: 11,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ecu2-mot-ventaja",
            question: "¿Por qué calculamos la ventaja?",
            steps: [
              { say: "Medimos el tiempo desde que sale el motorista." },
              { say: "Tenemos en cuenta que el ciclista ya lleva hora y media pedaleando." },
            ],
            result: { say: "El ciclista empieza con 30 km de ventaja." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ecu2-mot-ecuacion",
            question: "¿Por qué 30 + 20x?",
            steps: [
              { say: "Sumamos lo que el ciclista ya llevaba y lo que hace mientras el motorista lo persigue." },
              { say: "Para el motorista, que sale del pueblo, escribimos 50x." },
            ],
            result: { say: "Se alcanzan cuando los dos están a la misma distancia del pueblo." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ecu2-mot-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos dónde está el motorista tras 1 hora: a 50 km." },
              { say: "Calculamos el ciclista: 2,5 horas a 20 km/h, también 50 km." },
            ],
            result: { say: "Los dos están a 50 km: lo ha alcanzado." },
          },
          {
            id: "ecu2-mot-diferencia",
            question: "¿Hay un truco más rápido?",
            steps: [
              { say: "Restamos velocidades: cada hora el motorista le recorta 50 − 20 = 30 km." },
              { say: "Dividimos la ventaja entre lo que recorta: 30 : 30 = 1 hora." },
            ],
            result: { say: "Es la misma cuenta que la ecuación." },
          },
        ],
      },
    ],
  },
];

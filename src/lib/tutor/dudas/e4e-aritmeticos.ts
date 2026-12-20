import type { ExerciseDoubts } from "../doubts";

/**
 * 4.º ESO: dudas de alumno de cada ejercicio del cuaderno `e4e-aritmeticos`
 * (`src/components/lesson/notebook/ejercicios/eso4/AritmeticosEjercicios.tsx`). Una entrada por ejercicio, con `index`
 * desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E4E_ARITMETICOS: ExerciseDoubts[] = [
  // 1 · 5 obreros · 6 h · 8 días → 4 obreros · 10 h: 6 días.
  {
    id: "e4e-aritmeticos-compuesta",
    setId: "e4e-aritmeticos",
    index: 0,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ari4-comp-240",
            question: "¿Qué significa 240?",
            steps: [
              { say: "Contamos las horas que trabaja un obrero al día: 6." },
              { say: "Multiplicamos por 5 obreros: 30 horas de trabajo cada día." },
              { say: "Multiplicamos por 8 días.", tex: String.raw`5 \cdot 6 \cdot 8 = 240` },
            ],
            result: { say: "La obra necesita 240 horas de trabajo de una persona." },
          },
          {
            id: "ari4-comp-por-que-multiplicar",
            question: "¿Por qué multiplicamos todo?",
            steps: [
              { say: "Medimos la obra en una sola unidad, «horas-obrero», que no cambia aunque cambie el equipo." },
              { say: "Así nos olvidamos de cuántos obreros o cuántas horas había." },
            ],
            result: { say: "El trabajo total es el mismo con cualquier equipo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ari4-comp-40",
            question: "¿Qué significa 40?",
            steps: [
              { say: "Calculamos cuántas horas de trabajo hace el nuevo equipo cada día.", tex: String.raw`4 \cdot 10 = 40` },
            ],
            result: { say: "Cada día se hacen 40 horas-obrero." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ari4-comp-dividir",
            question: "¿Por qué dividimos?",
            steps: [
              { say: "Nos preguntamos cuántos días de 40 horas caben en 240 horas." },
              { say: "Dividimos.", tex: String.raw`240 : 40 = 6` },
            ],
            result: { say: "Tardan 6 días." },
          },
          {
            id: "ari4-comp-sentido",
            question: "¿Tiene sentido que tarden menos con menos obreros?",
            steps: [
              { say: "Comparamos el trabajo diario: antes 30 horas, ahora 40." },
              { say: "Vemos que, aunque son menos, trabajan más al día: avanzan más rápido." },
            ],
            result: { say: "Sí: hacen más horas diarias en total." },
          },
        ],
      },
    ],
  },

  // 2 · 900 € en proporción a 2, 3, 4 → 200, 300, 400.
  {
    id: "e4e-aritmeticos-reparto",
    setId: "e4e-aritmeticos",
    index: 1,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "ari4-rep-que-es",
            question: "¿Qué significa «directamente proporcionales a 2, 3 y 4»?",
            steps: [
              { say: "Entendemos que al que tiene un 4 le toca el doble que al que tiene un 2." },
              { say: "Repartimos el dinero en partes iguales y damos 2, 3 y 4 partes." },
            ],
            result: { say: "Cuanto mayor el número, más dinero, en la misma proporción." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "ari4-rep-sumar",
            question: "¿Por qué sumamos 2 + 3 + 4?",
            steps: [
              { say: "Contamos el total de partes que hay que hacer: 9." },
            ],
            result: { say: "Partimos los 900 € en 9 partes iguales." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ari4-rep-parte",
            question: "¿Qué es el 100?",
            steps: [
              { say: "Dividimos el dinero entre las partes.", tex: String.raw`900 : 9 = 100` },
            ],
            result: { say: "Cada parte vale 100 €." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ari4-rep-comprobar",
            question: "¿Cómo compruebo el reparto?",
            steps: [
              { say: "Sumamos lo que se lleva cada uno.", tex: String.raw`200 + 300 + 400 = 900` },
              { say: "Comprobamos la proporción: 400 es el doble de 200, como 4 es el doble de 2." },
            ],
            result: { say: "Suma 900 y respeta la proporción." },
          },
        ],
      },
    ],
  },

  // 3 · Mezcla de café → 5 €/kg.
  {
    id: "e4e-aritmeticos-mezcla",
    setId: "e4e-aritmeticos",
    index: 4,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ari4-mez-coste",
            question: "¿Por qué multiplicamos kilos por precio?",
            steps: [
              { say: "Calculamos lo que cuesta cada café: si 1 kg vale 4 €, 30 kg valen 30 veces más.", tex: String.raw`30 \cdot 4 = 120` },
              { say: "Hacemos lo mismo con el otro.", tex: String.raw`20 \cdot 6{,}50 = 130` },
            ],
            result: { say: "Kilos por euros el kilo da euros." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ari4-mez-totales",
            question: "¿Para qué sumamos los kilos?",
            steps: [
              { say: "Juntamos los dos cafés: la mezcla pesa 50 kg y cuesta 250 €." },
            ],
            result: { say: "Necesitamos el total de dinero y de kilos de la mezcla." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ari4-mez-no-media",
            question: "¿Por qué no hacemos la media de 4 y 6,50?",
            steps: [
              { say: "Calculamos la media simple y nos sale 5,25 €.", tex: String.raw`\frac{4 + 6{,}50}{2} = 5{,}25` },
              { say: "Vemos que eso valdría si hubiera los mismos kilos de cada uno, y hay más del barato." },
            ],
            result: { say: "Hay que tener en cuenta las cantidades: sale 5 €, no 5,25 €." },
          },
          {
            id: "ari4-mez-dividir",
            question: "¿Por qué el precio es 250 entre 50?",
            steps: [
              { say: "Repartimos el coste total entre los kilos totales.", tex: String.raw`250 : 50 = 5` },
            ],
            result: { say: "Cada kilo de mezcla sale a 5 €." },
          },
        ],
      },
    ],
  },

  // 4 · Encuentro: 300 km, 70 y 80 km/h → 2 h, a 140 km.
  {
    id: "e4e-aritmeticos-encuentro",
    setId: "e4e-aritmeticos",
    index: 5,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ari4-enc-sumar",
            question: "¿Por qué sumamos las velocidades?",
            steps: [
              { say: "Miramos lo que pasa en una hora: uno avanza 70 km y el otro 80 km, uno hacia el otro." },
              { say: "Sumamos lo que se acercan entre los dos.", tex: String.raw`70 + 80 = 150` },
            ],
            result: { say: "Yendo de frente, la distancia entre ellos baja 150 km cada hora." },
          },
          {
            id: "ari4-enc-mismo-sentido",
            question: "¿Y si fueran en el mismo sentido?",
            steps: [
              { say: "Restamos las velocidades: el más rápido solo le gana 10 km cada hora al más lento.", tex: String.raw`80 - 70 = 10` },
            ],
            result: { say: "En el mismo sentido se restan." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ari4-enc-tiempo",
            question: "¿Cómo sale 2 horas?",
            steps: [
              { say: "Usamos tiempo = distancia entre velocidad.", tex: String.raw`300 : 150 = 2` },
            ],
            result: { say: "Tardan 2 horas en juntarse." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ari4-enc-donde",
            question: "¿Por qué con 70 · 2 sabemos dónde se cruzan?",
            steps: [
              { say: "Calculamos lo que avanza el primero en 2 horas.", tex: String.raw`70 \cdot 2 = 140` },
              { say: "Medimos esa distancia desde su ciudad." },
            ],
            result: { say: "Se cruzan a 140 km de la ciudad del primero." },
          },
          {
            id: "ari4-enc-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos lo que avanza el segundo.", tex: String.raw`80 \cdot 2 = 160` },
              { say: "Sumamos los dos tramos.", tex: String.raw`140 + 160 = 300` },
            ],
            result: { say: "Entre los dos cubren los 300 km." },
          },
        ],
      },
    ],
  },

  // 5 · +20 % y −25 % → −10 %.
  {
    id: "e4e-aritmeticos-indice",
    setId: "e4e-aritmeticos",
    index: 9,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "ari4-ind-no-restar",
            question: "¿No es un 5 % menos, porque 20 − 25 = −5?",
            steps: [
              { say: "Notamos que el 25 % se calcula sobre el precio ya subido, no sobre el original." },
              { say: "Probamos con 100 €: sube a 120 € y baja 30 €, el 25 % de 120.", tex: String.raw`120 - 30 = 90` },
            ],
            result: { say: "No: baja un 10 %, porque los porcentajes no se suman tal cual." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "ari4-ind-120",
            question: "¿Por qué subir un 20 % es multiplicar por 1,20?",
            steps: [
              { say: "Tomamos el precio entero, el 100 %, y le sumamos el 20 %: nos queda el 120 %." },
              { say: "Escribimos 120 % como decimal.", tex: String.raw`\frac{120}{100} = 1{,}20` },
            ],
            result: { say: "Subir un 20 % es quedarse con el 120 %." },
          },
          {
            id: "ari4-ind-075",
            question: "¿Y bajar un 25 % por 0,75?",
            steps: [
              { say: "Quitamos el 25 % al 100 % y nos queda el 75 %.", tex: String.raw`\frac{75}{100} = 0{,}75` },
            ],
            result: { say: "Bajar un 25 % es quedarse con el 75 %." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ari4-ind-multiplicar",
            question: "¿Por qué se multiplican los índices?",
            steps: [
              { say: "Aplicamos la subida: el precio queda multiplicado por 1,20." },
              { say: "Aplicamos la bajada a ese resultado: lo multiplicamos por 0,75." },
              { say: "Juntamos las dos cosas en una.", tex: String.raw`1{,}20 \cdot 0{,}75 = 0{,}90` },
            ],
            result: { say: "Variaciones seguidas: se multiplican los índices." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ari4-ind-090",
            question: "¿Cómo se lee 0,90?",
            steps: [
              { say: "Lo pasamos a porcentaje: 90 %." },
              { say: "Vemos que pagamos el 90 % del precio inicial: nos ahorramos un 10 %." },
            ],
            result: { say: "Índice menor que 1: bajada; 0,90 es bajar un 10 %." },
          },
        ],
      },
    ],
  },

  // 6 · 5 000 € al 3 % compuesto, 2 años → 5 304,50 €.
  {
    id: "e4e-aritmeticos-compuesto",
    setId: "e4e-aritmeticos",
    index: 10,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "ari4-cmp-simple",
            question: "¿Qué diferencia hay con el interés simple?",
            steps: [
              { say: "Calculamos con interés simple: cada año dan el 3 % de 5 000, siempre 150 €.", tex: String.raw`5\,000 + 2 \cdot 150 = 5\,300` },
              { say: "Con el compuesto, sumamos los intereses al capital y el año siguiente también producen." },
            ],
            result: { say: "En el compuesto los intereses generan más intereses." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "ari4-cmp-103",
            question: "¿Por qué por 1,03?",
            steps: [
              { say: "Sumamos el 3 % al 100 %: nos quedamos con el 103 %, es decir, 1,03." },
              { say: "Calculamos.", tex: String.raw`5\,000 \cdot 1{,}03 = 5\,150` },
            ],
            result: { say: "Tras un año hay 5 150 €." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ari4-cmp-segundo",
            question: "¿Por qué el segundo año se aplica sobre 5 150?",
            steps: [
              { say: "Dejamos el dinero en el banco: ahora el capital es 5 150 €." },
              { say: "Calculamos el 3 % de 5 150.", tex: String.raw`5\,150 \cdot 0{,}03 = 154{,}50` },
              { say: "Sumamos.", tex: String.raw`5\,150 + 154{,}50 = 5\,304{,}50` },
            ],
            result: { say: "El segundo año da 154,50 €, algo más que el primero." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ari4-cmp-cuadrado",
            question: "¿Por qué el 1,03 va al cuadrado?",
            steps: [
              { say: "Multiplicamos por 1,03 una vez por año: dos años, dos veces.", tex: String.raw`5\,000 \cdot 1{,}03 \cdot 1{,}03 = 5\,000 \cdot 1{,}03^2` },
              { say: "Calculamos el cuadrado.", tex: String.raw`1{,}03^2 = 1{,}0609` },
              { say: "Multiplicamos.", tex: String.raw`5\,000 \cdot 1{,}0609 = 5\,304{,}50` },
            ],
            result: { say: "El exponente es el número de años." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-aritmeticos-ciclistas",
    setId: "e4e-aritmeticos",
    index: 2,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ari4-ciclistas-1a",
            question: "¿Por qué 0,75?",
            steps: [
              { say: "Pasamos tres cuartos de hora a decimal: 3 : 4 = 0,75." },
            ],
            result: { say: "Le saca 15 km." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ari4-ciclistas-2a",
            question: "¿Por qué restamos las velocidades?",
            steps: [
              { say: "Van en el mismo sentido: miramos lo que se acercan, que es la diferencia." },
            ],
            result: { say: "Se acercan 5 km cada hora." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ari4-ciclistas-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos el segundo en 3 h: 75 km." },
              { say: "Calculamos el primero en 3,75 h: 75 km." },
            ],
            result: { say: "Están en el mismo punto." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-aritmeticos-piso",
    setId: "e4e-aritmeticos",
    index: 3,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ari4-piso-1a",
            question: "¿Por qué por 1,10?",
            steps: [
              { say: "Sumamos al 100 % del precio su 10 %: el 110 %, o sea, 1,10." },
            ],
            result: { say: "220 000 €." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ari4-piso-2a",
            question: "¿Por qué los 6 000 no llevan IVA?",
            steps: [
              { say: "Leemos el enunciado: el IVA es del piso; los gastos son una cantidad aparte." },
            ],
            result: { say: "Se suman tal cual." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-aritmeticos-socios",
    setId: "e4e-aritmeticos",
    index: 6,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ari4-socios-1a",
            question: "¿El 8 % de qué?",
            steps: [
              { say: "Calculamos el 8 % de todo lo invertido entre los tres." },
            ],
            result: { say: "20 000 € de beneficio." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ari4-socios-2a",
            question: "¿Por qué restamos?",
            steps: [
              { say: "Completamos el 100 % del capital con lo que pone el tercero." },
            ],
            result: { say: "15 %." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ari4-socios-3a",
            question: "¿Por qué los mismos porcentajes?",
            steps: [
              { say: "Repartimos de forma proporcional: quien puso más, cobra más en la misma proporción." },
            ],
            result: { say: "Suman 20 000 €." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-aritmeticos-camion-coche",
    setId: "e4e-aritmeticos",
    index: 7,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ari4-camion-coche-1a",
            question: "¿Por qué d entre la velocidad?",
            steps: [
              { say: "Calculamos el tiempo de cada uno: distancia entre velocidad." },
              { say: "Pasamos los 20 minutos a horas: un tercio." },
            ],
            result: { say: "Diferencia de tiempos = 1/3 h." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ari4-camion-coche-2a",
            question: "¿Por qué 360?",
            steps: [
              { say: "Buscamos el mínimo común múltiplo de 90 y 120: 360." },
            ],
            result: { say: "d/90 = 4d/360 y d/120 = 3d/360." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ari4-camion-coche-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos los tiempos: el camión tarda 120 : 90 = 1 h 20 min; el coche, 1 h." },
              { say: "Restamos: 20 minutos." },
            ],
            result: { say: "Cuadra." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-aritmeticos-zapatos",
    setId: "e4e-aritmeticos",
    index: 8,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ari4-zapatos-1a",
            question: "¿Por qué el 85 %?",
            steps: [
              { say: "Quitamos al precio entero el 15 % de rebaja." },
            ],
            result: { say: "Pagamos 0,85 del precio." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ari4-zapatos-2a",
            question: "¿Por qué no sumo el 15 % a 76,50?",
            steps: [
              { say: "Calculamos el 15 % sobre el precio de antes, no sobre el rebajado." },
              { say: "Probamos: 76,50 · 1,15 = 87,98, que no es correcto." },
            ],
            result: { say: "Hay que dividir entre 0,85." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ari4-zapatos-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Rebajamos 90 € un 15 %: 90 · 0,85 = 76,50." },
            ],
            result: { say: "Coincide." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-aritmeticos-cafe",
    setId: "e4e-aritmeticos",
    index: 11,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ari4-cafe-1a",
            question: "¿De dónde salen 1 000 y 400?",
            steps: [
              { say: "Multiplicamos los sacos por lo que pesa cada uno: 20 · 50 y 10 · 40." },
            ],
            result: { say: "1 400 kg de café." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ari4-cafe-2a",
            question: "¿Por qué no hago la media de 9 y 12,5?",
            steps: [
              { say: "Comprobamos que hay más kilos del barato: la media tiene que pesar más hacia 9." },
              { say: "Dividimos coste total entre kilos totales." },
            ],
            result: { say: "10 €/kg, no 10,75." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ari4-cafe-3a",
            question: "¿Ganar 2 € por kilo?",
            steps: [
              { say: "Sumamos la ganancia al coste de cada kilo." },
            ],
            result: { say: "Vendemos a 12 €/kg." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ari4-cafe-4a",
            question: "¿Por qué entre 4?",
            steps: [
              { say: "Contamos cuántas bolsas de 250 g caben en 1 000 g: 4." },
            ],
            result: { say: "Cada bolsa a 3 €." },
          },
        ],
      },
    ],
  },
];

import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º de ESO: dudas de alumno de cada ejercicio del cuaderno `e1e-rectas`
 * (`src/components/lesson/notebook/ejercicios/eso1/RectasAngulosEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1E_RECTAS: ExerciseDoubts[] = [
  /* 0 · Clasificar ángulos: 35°, 90°, 120° y 180°. */
  {
    id: "e1e-rectas-clasificar",
    setId: "e1e-rectas",
    index: 0,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "rec1-clas-que-es-grado",
            question: "¿Qué es un grado?",
            steps: [
              { say: "Partimos una vuelta entera en 360 partes iguales." },
              { say: "Llamamos grado a cada una de esas partes.", tex: String.raw`1\ \text{vuelta} = 360^\circ` },
            ],
            result: { say: "El grado es la unidad para medir ángulos." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "rec1-clas-agudo",
            question: "¿Por qué 35° es agudo?",
            steps: [
              { say: "Comparamos con 90°, el ángulo de la esquina de un folio." },
              { say: "Vemos que 35° es menor: el ángulo está más cerrado." },
            ],
            result: { say: "Agudo: menos de 90°." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rec1-clas-recto",
            question: "¿Cómo reconozco un ángulo recto?",
            steps: [
              { say: "Buscamos el ángulo que forman dos rectas perpendiculares, como en una esquina." },
              { say: "Lo marcamos en los dibujos con un cuadradito, no con un arco." },
            ],
            result: { say: "Recto: 90° justos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rec1-clas-obtuso",
            question: "¿Por qué 120° es obtuso?",
            steps: [
              { say: "Comparamos: 120° es más que 90° y menos que 180°." },
              { say: "Vemos que es más abierto que una esquina." },
            ],
            result: { say: "Obtuso: entre 90° y 180°." },
          },
          {
            id: "rec1-clas-llano",
            question: "¿Por qué 180° es llano?",
            steps: [
              { say: "Abrimos el ángulo hasta que los dos lados quedan en línea recta." },
              { say: "Vemos que es media vuelta: la mitad de 360°." },
            ],
            result: { say: "Llano: 180°, los lados forman una recta." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "rec1-clas-mas-180",
            question: "¿Hay ángulos de más de 180°?",
            steps: [
              { say: "Seguimos abriendo más allá de la línea recta." },
              { say: "Nos sale un ángulo cóncavo, por ejemplo de 270°: tres cuartos de vuelta." },
            ],
            result: { say: "Sí: entre 180° y 360° son ángulos cóncavos." },
          },
        ],
      },
    ],
  },

  /* 1 · Complementario 55° y suplementario 145° de 35°. */
  {
    id: "e1e-rectas-complementario",
    setId: "e1e-rectas",
    index: 1,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "rec1-comp-diferencia",
            question: "¿Cómo distingo complementario de suplementario?",
            steps: [
              { say: "Usamos complementario cuando entre los dos suman 90°: un ángulo recto." },
              { say: "Usamos suplementario cuando suman 180°: un ángulo llano." },
            ],
            result: { say: "Complementario: 90°. Suplementario: 180°." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "rec1-comp-restar",
            question: "¿Por qué restamos 90 − 35?",
            steps: [
              { say: "Buscamos lo que le falta a 35° para llegar a 90°." },
              { say: "Lo comprobamos sumando.", tex: String.raw`35^\circ + 55^\circ = 90^\circ` },
            ],
            result: { say: "El complementario es 55°." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rec1-comp-suplementario",
            question: "¿Cómo compruebo el suplementario?",
            steps: [
              { say: "Sumamos los dos ángulos.", tex: String.raw`35^\circ + 145^\circ = 180^\circ` },
              { say: "Vemos que juntos forman una línea recta." },
            ],
            result: { say: "El suplementario es 145°." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "rec1-comp-diferencia-90",
            question: "¿Por qué el suplementario es 90° más que el complementario?",
            steps: [
              { say: "Restamos los dos.", tex: String.raw`145^\circ - 55^\circ = 90^\circ` },
              { say: "Vemos que 180° es 90° más que 90°, así que siempre se llevan 90°." },
            ],
            result: { say: "Siempre pasa: el suplementario es el complementario más 90°." },
          },
        ],
      },
    ],
  },

  /* 2 · 35° 48′ + 20° 25′ = 56° 13′. */
  {
    id: "e1e-rectas-grados-minutos",
    setId: "e1e-rectas",
    index: 2,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "rec1-gm-minuto",
            question: "¿Qué es un minuto de ángulo?",
            steps: [
              { say: "Partimos un grado en 60 partes iguales.", tex: String.raw`1^\circ = 60'` },
              { say: "Lo escribimos con una comilla: 48′ son 48 minutos." },
            ],
            result: { say: "Un minuto es la sexagésima parte de un grado, como en las horas." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "rec1-gm-por-separado",
            question: "¿Por qué sumamos por separado?",
            steps: [
              { say: "Sumamos cosas del mismo tipo: grados con grados y minutos con minutos." },
              { say: "Lo hacemos igual que con horas y minutos.", tex: String.raw`35 + 20 = 55 \qquad 48 + 25 = 73` },
            ],
            result: { say: "Nos sale 55° 73′." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rec1-gm-73",
            question: "¿Por qué no se puede dejar 73′?",
            steps: [
              { say: "Recordamos que 60 minutos ya forman un grado." },
              { say: "Separamos 60 de los 73 y nos sobran 13.", tex: String.raw`73 - 60 = 13` },
            ],
            result: { say: "Los minutos se escriben siempre por debajo de 60." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "rec1-gm-juntar",
            question: "¿Cómo se juntan?",
            steps: [
              { say: "Sumamos el grado nuevo a los 55.", tex: String.raw`55^\circ + 1^\circ = 56^\circ` },
              { say: "Dejamos los 13 minutos que sobraban." },
            ],
            result: { say: "El resultado es 56° 13′." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "rec1-gm-reloj",
            question: "¿Se parece a sumar horas?",
            steps: [
              { say: "Sumamos 35 h 48 min y 20 h 25 min igual." },
              { say: "Nos sale 56 h 13 min: el mismo cálculo." },
            ],
            result: { say: "Sí: grados y minutos van de 60 en 60, como las horas." },
          },
        ],
      },
    ],
  },

  /* 3 · Dos rectas que se cortan con un ángulo de 65°: 65°, 115°, 115°. */
  {
    id: "e1e-rectas-cortan",
    setId: "e1e-rectas",
    index: 3,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "rec1-cortan-cuatro",
            question: "¿Por qué hay cuatro ángulos?",
            steps: [
              { say: "Dibujamos dos rectas que se cruzan, como una X." },
              { say: "Contamos las zonas alrededor del punto de corte: cuatro." },
            ],
            result: { say: "Dos rectas que se cortan forman cuatro ángulos." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "rec1-cortan-opuesto",
            question: "¿Qué es el opuesto por el vértice?",
            steps: [
              { say: "Buscamos el ángulo que está enfrente, al otro lado del punto de corte." },
              { say: "Vemos que es como el primero girado media vuelta: mide lo mismo." },
            ],
            result: { say: "Los ángulos opuestos por el vértice son iguales." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rec1-cortan-suplementarios",
            question: "¿Por qué los de al lado suman 180°?",
            steps: [
              { say: "Vemos que un ángulo y el de su lado están sobre la misma recta." },
              { say: "Vemos que juntos forman media vuelta: un ángulo llano.", tex: String.raw`65^\circ + 115^\circ = 180^\circ` },
            ],
            result: { say: "Los ángulos de al lado son suplementarios." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "rec1-cortan-360",
            question: "¿Cómo compruebo los cuatro?",
            steps: [
              { say: "Sumamos los cuatro ángulos.", tex: String.raw`65 + 115 + 65 + 115 = 360` },
              { say: "Vemos que dan una vuelta entera." },
            ],
            result: { say: "Los cuatro suman 360°: está bien." },
          },
        ],
      },
    ],
  },

  /* 4 · Paralelas y secante con 70°: cuatro de 70° y cuatro de 110°. */
  {
    id: "e1e-rectas-paralelas",
    setId: "e1e-rectas",
    index: 4,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "rec1-par-secante",
            question: "¿Qué es una secante?",
            steps: [
              { say: "Llamamos secante a una recta que corta a otras." },
              { say: "Vemos que aquí corta a las dos paralelas: forma dos cruces." },
            ],
            result: { say: "La secante cruza las dos paralelas: hay ocho ángulos." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "rec1-par-primer-cruce",
            question: "¿Cómo salen los cuatro del primer cruce?",
            steps: [
              { say: "Copiamos el opuesto por el vértice: 70°." },
              { say: "Calculamos los de al lado.", tex: String.raw`180^\circ - 70^\circ = 110^\circ` },
            ],
            result: { say: "70°, 110°, 70° y 110°." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rec1-par-copiar",
            question: "¿Por qué el segundo cruce es igual?",
            steps: [
              { say: "Vemos que las dos rectas paralelas van igual de inclinadas." },
              { say: "La secante las cruza a las dos con la misma inclinación, así que nos salen los mismos ángulos." },
            ],
            result: { say: "Cada ángulo del segundo cruce es igual al que ocupa el mismo sitio en el primero." },
          },
          {
            id: "rec1-par-no-paralelas",
            question: "¿Y si no fueran paralelas?",
            steps: [
              { say: "Inclinamos una de las rectas." },
              { say: "Vemos que ahora la secante la corta con otra inclinación: los ángulos cambian." },
            ],
            result: { say: "Solo con paralelas se copian los ángulos." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "rec1-par-dos-valores",
            question: "¿Por qué solo salen dos medidas distintas?",
            steps: [
              { say: "Vemos que cada ángulo es igual al 70° o es su suplementario." },
              { say: "Sumamos una de cada: 70° + 110° = 180°." },
            ],
            result: { say: "Con paralelas y secante solo hay dos medidas, que suman 180°." },
          },
        ],
      },
    ],
  },

  /* 5 · Bisectriz de 85° 30′: 42° 45′. */
  {
    id: "e1e-rectas-bisectriz",
    setId: "e1e-rectas",
    index: 5,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "rec1-bis-que-es",
            question: "¿Qué es la bisectriz?",
            steps: [
              { say: "Trazamos la semirrecta que parte el ángulo justo por la mitad." },
              { say: "Nos quedan dos ángulos iguales." },
            ],
            result: { say: "La bisectriz divide un ángulo en dos iguales." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "rec1-bis-84-90",
            question: "¿Por qué escribimos 84° 90′?",
            steps: [
              { say: "Vemos que 85 entre 2 no es exacto: sobraría medio grado." },
              { say: "Pasamos un grado a minutos: 1° son 60′.", tex: String.raw`30' + 60' = 90'` },
              { say: "Nos quedan 84 grados, que sí se dividen bien entre 2." },
            ],
            result: { say: "84° 90′ es lo mismo que 85° 30′, escrito para poder dividir." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "rec1-bis-dividir",
            question: "¿Cómo se divide?",
            steps: [
              { say: "Dividimos los grados.", tex: String.raw`84 : 2 = 42` },
              { say: "Dividimos los minutos.", tex: String.raw`90 : 2 = 45` },
            ],
            result: { say: "Cada mitad mide 42° 45′." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "rec1-bis-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sumamos las dos mitades.", tex: String.raw`42^\circ 45' + 42^\circ 45' = 84^\circ 90'` },
              { say: "Pasamos 60′ a un grado.", tex: String.raw`84^\circ 90' = 85^\circ 30'` },
            ],
            result: { say: "Volvemos al ángulo de partida: está bien." },
          },
        ],
      },
    ],
  },
];

import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º ESO: dudas de alumno de cada ejercicio del cuaderno `e2e-estadistica`
 * (`src/components/lesson/notebook/ejercicios/eso2/EstadisticaEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2E_ESTADISTICA: ExerciseDoubts[] = [
  {
    id: "e2e-estadistica-variables",
    setId: "e2e-estadistica",
    index: 0,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "est2e-var-que-es",
            question: "¿Qué es una variable estadística?",
            steps: [{ say: "Llamamos variable a lo que preguntamos en la encuesta y cambia de una persona a otra." }],
            result: { say: "Es la característica que estudiamos." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "est2e-var-cualitativa",
            question: "¿Qué significa cualitativa?",
            steps: [{ say: "Vemos que la respuesta es una cualidad, como «azul», no un número." }],
            result: { say: "Cualitativa: se responde con palabras." },
          },
          {
            id: "est2e-var-numero",
            question: "¿Y si numeramos los colores?",
            steps: [{ say: "Ponemos azul = 1 y rojo = 2: el número es solo una etiqueta, no se puede sumar ni hacer la media." }],
            result: { say: "Sigue siendo cualitativa." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est2e-var-discreta",
            question: "¿Qué significa discreta?",
            steps: [{ say: "Contamos hermanos: 0, 1, 2… No puede haber 1,5 hermanos." }],
            result: { say: "Discreta: solo toma valores sueltos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "est2e-var-continua",
            question: "¿Por qué la altura es continua?",
            steps: [{ say: "Medimos la altura: puede ser 1,62 m, 1,625 m… cualquier valor entre dos." }],
            result: { say: "Continua: puede tomar cualquier valor en un intervalo." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "est2e-var-edad",
            question: "¿Y la edad?",
            steps: [{ say: "Contamos la edad en años enteros: así es discreta, aunque el tiempo pase de forma continua." }],
            result: { say: "Depende de cómo la midamos; en años, discreta." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-estadistica-centralizacion",
    setId: "e2e-estadistica",
    index: 1,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "est2e-cen-para-que",
            question: "¿Para qué tres medidas distintas?",
            steps: [{ say: "Resumimos las notas con un solo número, y cada medida lo hace de una forma distinta." }],
            result: { say: "Media, mediana y moda son tres formas de describir el centro." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "est2e-cen-ordenar",
            question: "¿Por qué hay que ordenar?",
            steps: [{ say: "Buscamos la del centro: solo tiene sentido con las notas ordenadas." }],
            result: { say: "Para la mediana hace falta el orden." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est2e-cen-mediana",
            question: "¿Cómo sé cuál es la del centro?",
            steps: [{ say: "Contamos 7 notas: la del centro es la cuarta, con 3 a cada lado." }],
            result: { say: "La cuarta nota ordenada es 7." },
          },
          {
            id: "est2e-cen-moda",
            question: "¿Qué es la moda?",
            steps: [{ say: "Buscamos la nota que más se repite: el 7 sale dos veces." }],
            result: { say: "Moda = 7." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "est2e-cen-46",
            question: "¿Cómo sale 46?",
            steps: [{ say: "Sumamos las siete notas.", tex: String.raw`4 + 5 + 6 + 7 + 7 + 8 + 9 = 46` }],
            result: { say: "46 entre 7 da unos 6,57." },
          },
          {
            id: "est2e-cen-distinta",
            question: "¿Por qué la media es menor que la mediana?",
            steps: [{ say: "Vemos que el 4 baja la media, pero no cambia cuál es la nota del centro." }],
            result: { say: "La media nota mucho los valores extremos; la mediana, no." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "est2e-cen-cual",
            question: "¿Cuál es la nota de Lucía?",
            steps: [{ say: "Usamos normalmente la media para la nota final." }],
            result: { say: "Un 6,57, aunque cada medida dice algo distinto." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-estadistica-tabla",
    setId: "e2e-estadistica",
    index: 4,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "est2e-tab-tabla",
            question: "¿Cómo se pone en una tabla?",
            steps: [{ say: "Escribimos en una columna los hermanos y en otra cuántos alumnos tienen ese número." }],
            result: { say: "Valor y frecuencia." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "est2e-tab-multiplicar",
            question: "¿Por qué se multiplica cada valor?",
            steps: [{ say: "Sumamos 8 veces el 1, 6 veces el 2…: es más rápido multiplicar." }],
            result: { say: "Valor por frecuencia." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est2e-tab-cero",
            question: "¿Por qué el 0 no suma nada?",
            steps: [{ say: "Vemos que esos 3 alumnos no tienen hermanos: aportan 0." }],
            result: { say: "Cuentan en el total de alumnos, pero no en el de hermanos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "est2e-tab-20",
            question: "¿Por qué entre 20 y no entre 4?",
            steps: [{ say: "Contamos alumnos, no filas de la tabla: son 20." }],
            result: { say: "Se divide entre el total de datos." },
          },
          {
            id: "est2e-tab-decimal",
            question: "¿Cómo va a tener alguien 1,45 hermanos?",
            steps: [{ say: "Recordamos que la media es un reparto: nadie tiene 1,45, pero de media sale eso." }],
            result: { say: "La media no tiene por qué ser un valor posible." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "est2e-tab-moda",
            question: "¿Cuál es la moda?",
            steps: [{ say: "Buscamos la frecuencia mayor: 8 alumnos tienen 1 hermano." }],
            result: { say: "La moda es 1." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-estadistica-dispersion",
    setId: "e2e-estadistica",
    index: 5,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "est2e-dis-que-mide",
            question: "¿Para qué sirven el rango y la desviación media?",
            steps: [{ say: "Medimos lo separados que están los datos: si son parecidos o muy distintos." }],
            result: { say: "Miden la dispersión." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "est2e-dis-rango",
            question: "¿Qué dice el rango?",
            steps: [{ say: "Restamos el mayor y el menor: es la anchura que ocupan los datos." }],
            result: { say: "Los datos ocupan 8 unidades, de 2 a 10." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est2e-dis-30",
            question: "¿Cómo sale 30?",
            steps: [{ say: "Sumamos los datos.", tex: String.raw`2 + 4 + 6 + 8 + 10 = 30` }],
            result: { say: "Media: 30 entre 5, 6." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "est2e-dis-sin-signo",
            question: "¿Por qué sin signo?",
            steps: [{ say: "Sumamos con signo: −4, −2, 0, 2 y 4 dan 0, y no nos dirían nada." }],
            result: { say: "Sin signo, las distancias no se anulan." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "est2e-dis-dm",
            question: "¿Qué significa 2,4?",
            steps: [{ say: "Interpretamos: de media, cada dato está a 2,4 unidades de la media." }],
            result: { say: "Es la distancia media a la media." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "est2e-dis-comparar",
            question: "¿Y con los datos 5, 6, 6, 6, 7?",
            steps: [{ say: "Calculamos: media 6, distancias 1, 0, 0, 0, 1.", tex: String.raw`\frac{2}{5} = 0{,}4` }],
            result: { say: "Desviación media 0,4: datos mucho más juntos." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-estadistica-sectores",
    setId: "e2e-estadistica",
    index: 7,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "est2e-sec-que-es",
            question: "¿Qué es un diagrama de sectores?",
            steps: [{ say: "Repartimos un círculo en trozos: cada trozo, tan grande como su grupo." }],
            result: { say: "Es el gráfico de «quesitos»." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "est2e-sec-360",
            question: "¿Por qué 360 grados?",
            steps: [{ say: "Recordamos que una vuelta completa son 360 grados." }],
            result: { say: "El círculo entero son 360°." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est2e-sec-por-9",
            question: "¿Por qué se multiplica por 9?",
            steps: [{ say: "Damos 9 grados a cada alumno: 14 alumnos, 14 veces 9." }],
            result: { say: "Fútbol 126°." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "est2e-sec-54",
            question: "¿Cómo sale 54?",
            steps: [{ say: "Multiplicamos 6 por 9." }],
            result: { say: "Natación 54°." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "est2e-sec-comprobar",
            question: "¿Por qué comprobar que suman 360?",
            steps: [{ say: "Sumamos los ángulos: si no dan 360, nos hemos equivocado en alguno." }],
            result: { say: "Los sectores llenan el círculo entero." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "est2e-sec-porcentaje",
            question: "¿Qué porcentaje es fútbol?",
            steps: [{ say: "Dividimos 14 entre 40.", tex: String.raw`14 : 40 = 0{,}35` }],
            result: { say: "El 35 %." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-estadistica-cuartiles",
    setId: "e2e-estadistica",
    index: 8,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "est2e-cua-que-es",
            question: "¿Qué son los cuartiles?",
            steps: [{ say: "Partimos los datos ordenados en cuatro partes con los mismos datos." }],
            result: { say: "Q1, Q2 y Q3 son los cortes." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "est2e-cua-quinto",
            question: "¿Por qué el quinto?",
            steps: [{ say: "Contamos 9 datos: el quinto deja 4 por debajo y 4 por encima." }],
            result: { say: "Mediana = 7." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est2e-cua-mitad",
            question: "¿Por qué no entra el 7 en la mitad de abajo?",
            steps: [{ say: "Dejamos fuera la mediana y nos quedamos con los 4 datos de debajo: 1, 3, 4, 6." }],
            result: { say: "Q1 es la media de los dos del centro: 3,5." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "est2e-cua-q3",
            question: "¿Cómo sale 11?",
            steps: [{ say: "Tomamos los dos del centro de 8, 10, 12, 15.", tex: String.raw`\frac{10 + 12}{2} = 11` }],
            result: { say: "Q3 = 11." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "est2e-cua-bigotes",
            question: "¿Qué son los bigotes?",
            steps: [{ say: "Trazamos líneas desde la caja hasta el dato más pequeño, 1, y el más grande, 15." }],
            result: { say: "Muestran hasta dónde llegan los datos." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "est2e-cua-caja",
            question: "¿Qué parte de los datos hay en la caja?",
            steps: [{ say: "Contamos: de Q1 a Q3 hay la mitad de los datos." }],
            result: { say: "La caja tiene el 50 % central." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-estadistica-gafas",
    setId: "e2e-estadistica",
    index: 2,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "est2-gaf-tabla",
            question: "¿Para qué sirve la tabla?",
            steps: [
              { say: "Cruzamos dos datos de cada alumno: si es chico o chica y si lleva gafas o no." },
              { say: "Comprobamos que en cada fila y cada columna las casillas suman el total." },
            ],
            result: { say: "Con unas casillas sabidas, sacamos las demás restando." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est2-gaf-columna",
            question: "¿Por qué 14 − 6?",
            steps: [
              { say: "Miramos la columna de gafas: suma 14 entre chicas y chicos." },
              { say: "Quitamos las 6 chicas y nos quedan los chicos." },
            ],
            result: { say: "8 chicos llevan gafas." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "est2-gaf-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos las chicas sin gafas: 17 − 6 = 11." },
              { say: "Sumamos la columna sin gafas: 11 + 5 = 16, y 16 + 14 = 30." },
            ],
            result: { say: "La tabla cuadra con los 30 alumnos." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-estadistica-sectores-libro",
    setId: "e2e-estadistica",
    index: 3,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "est2-sec-total",
            question: "¿Por qué necesito el total?",
            steps: [
              { say: "Repartimos el círculo entre todos los alumnos: necesitamos saber cuántos son." },
            ],
            result: { say: "Hay 36 alumnos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est2-sec-360",
            question: "¿Por qué 360?",
            steps: [
              { say: "Recordamos que una vuelta completa al círculo son 360 grados." },
            ],
            result: { say: "Cada alumno ocupa 10° del círculo." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "est2-sec-suma",
            question: "¿Cómo compruebo los ángulos?",
            steps: [
              { say: "Sumamos: 70 + 80 + 90 + 120 = 360." },
            ],
            result: { say: "Los sectores llenan el círculo justo." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "est2-sec-cuarto",
            question: "¿Por qué el 25 % es un ángulo recto?",
            steps: [
              { say: "Calculamos un cuarto de 360°: 90°." },
            ],
            result: { say: "Un cuarto del círculo es un ángulo recto." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-estadistica-desviacion-libro",
    setId: "e2e-estadistica",
    index: 6,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "est2-dml-media",
            question: "¿Hay que ordenar para la media?",
            steps: [
              { say: "Sumamos los datos en cualquier orden: la suma no cambia." },
            ],
            result: { say: "Para la media no hace falta ordenar." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est2-dml-mediana",
            question: "¿Por qué la mediana es menor que la media?",
            steps: [
              { say: "Vemos que el 19 es muy grande: tira de la media hacia arriba." },
              { say: "Para la mediana solo miramos el dato del centro, y no le afecta." },
            ],
            result: { say: "Un dato extremo mueve la media, pero no la mediana." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "est2-dml-signo",
            question: "¿Por qué sin signo?",
            steps: [
              { say: "Sumamos las diferencias con signo: 8 − 12 = −4, 19 − 12 = +7… y nos da 0." },
              { say: "Se compensan siempre; por eso tomamos las distancias, sin signo." },
            ],
            result: { say: "Queremos cuánto se alejan, no hacia qué lado." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "est2-dml-significa",
            question: "¿Qué significa 2,86?",
            steps: [
              { say: "Interpretamos: en promedio, cada dato está a unas 2,86 unidades de la media." },
            ],
            result: { say: "Cuanto más pequeña, más agrupados están los datos." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-estadistica-asimetria",
    setId: "e2e-estadistica",
    index: 9,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "est2-asi-suma",
            question: "¿Cómo sale 75?",
            steps: [
              { say: "Sumamos por grupos: 1 + 2 + 3 + 4 + 6 = 16; cuatro ochos, 32; tres nueves, 27." },
              { say: "Juntamos: 16 + 32 + 27 = 75." },
            ],
            result: { say: "La suma es 75." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est2-asi-par",
            question: "¿Por qué la media de dos?",
            steps: [
              { say: "Contamos: con 12 datos no hay uno solo en el centro, sino dos, el sexto y el séptimo." },
              { say: "Tomamos el punto medio de los dos." },
            ],
            result: { say: "Aquí los dos son 8: la mediana es 8." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "est2-asi-simetrica",
            question: "¿Y si fuera simétrica?",
            steps: [
              { say: "Imaginamos datos repartidos igual a los dos lados del centro." },
              { say: "Entonces la media y la mediana nos saldrían iguales." },
            ],
            result: { say: "Si media y mediana coinciden, la distribución es más o menos simétrica." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "est2-asi-cola",
            question: "¿Qué es la cola?",
            steps: [
              { say: "Dibujamos el diagrama de barras: los datos se amontonan a la derecha." },
              { say: "Vemos a la izquierda unos pocos datos sueltos que se alargan: esa es la cola." },
            ],
            result: { say: "La media se va hacia el lado de la cola." },
          },
        ],
      },
    ],
  },
];

import type { ExerciseDoubts } from "../doubts";

/**
 * 4.º ESO: dudas de alumno de cada ejercicio del cuaderno `e4e-estadistica`
 * (`src/components/lesson/notebook/ejercicios/eso4/EstadisticaEjercicios.tsx`). Una entrada por ejercicio, con `index`
 * desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E4E_ESTADISTICA: ExerciseDoubts[] = [
  {
    id: "e4e-estadistica-tabla-media",
    setId: "e4e-estadistica",
    index: 0,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "est4e-tabla-frecuencia",
            question: "¿Qué es la frecuencia absoluta?",
            steps: [
              { say: "Contamos cuántas veces aparece cada dato: «2 cuatros» quiere decir que el 4 sale 2 veces." },
              { say: "Lo ponemos en una tabla: nota y frecuencia.", tex: String.raw`4 \to 2 \quad 5 \to 5 \quad 6 \to 6 \quad 7 \to 4 \quad 8 \to 3` },
              { say: "Sumamos las frecuencias y nos da el total de alumnos.", tex: String.raw`2 + 5 + 6 + 4 + 3 = 20` },
            ],
            result: { say: "La frecuencia absoluta es cuántas veces se repite cada dato." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "est4e-tabla-por-que-multiplicar",
            question: "¿Por qué multiplicamos cada nota por su frecuencia?",
            steps: [
              { say: "Pensamos en la media normal: sumamos las 20 notas una a una." },
              { say: "Vemos que sumar 4 + 4 es lo mismo que 4 · 2, y sumar cinco veces el 5 es 5 · 5." },
              { say: "Multiplicamos para no tener que escribir las 20 notas." },
            ],
            result: { say: "Multiplicar por la frecuencia es un atajo para sumar notas repetidas." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est4e-tabla-121",
            question: "¿Qué significa el 121?",
            steps: [
              { say: "Sumamos los productos.", tex: String.raw`8 + 25 + 36 + 28 + 24 = 121` },
              { say: "Vemos que es lo que suman las notas de los 20 alumnos juntas." },
            ],
            result: { say: "121 es la suma de todas las notas de la clase." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "est4e-tabla-entre-20",
            question: "¿Por qué dividimos entre 20 y no entre 5?",
            steps: [
              { say: "Contamos cuántas notas hemos sumado: una por alumno, 20 en total." },
              { say: "Dividimos entre 20; si dividiéramos entre 5, saldría 24,2, una nota imposible.", tex: String.raw`\frac{121}{5} = 24{,}2` },
            ],
            result: { say: "Dividimos entre el número de datos, que son 20 alumnos, no 5 notas distintas." },
          },
          {
            id: "est4e-tabla-decimal",
            question: "¿Puede salir una media con decimales si las notas son enteras?",
            steps: [{ say: "Recordamos que la media es un reparto: no tiene por qué coincidir con ningún dato." }],
            result: { say: "Sí: 6,05 no es la nota de nadie, es el promedio." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "est4e-tabla-razonable",
            question: "¿Cómo sé si 6,05 tiene sentido?",
            steps: [{ say: "Miramos la tabla: la nota más repetida es el 6 y las notas van de 4 a 8." }],
            result: { say: "La media cae dentro de los datos y cerca del 6: es razonable." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-estadistica-mediana-cuartiles",
    setId: "e4e-estadistica",
    index: 1,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "est4e-cuart-que-es",
            question: "¿Qué son los cuartiles?",
            steps: [
              { say: "Ordenamos los datos y los partimos en cuatro partes con el mismo número de datos." },
              { say: "Llamamos Q1, Me y Q3 a los tres puntos de corte: dejan por debajo el 25 %, el 50 % y el 75 % de los datos." },
            ],
            result: { say: "Los cuartiles parten los datos ordenados en cuatro cuartos." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "est4e-cuart-par",
            question: "¿Por qué la mediana es la media de 8 y 9?",
            steps: [
              { say: "Contamos los datos: son 8, un número par, así que no hay un único dato central." },
              { say: "Tomamos los dos del centro, el 4.º y el 5.º, y hacemos su media.", tex: String.raw`\frac{8 + 9}{2} = 8{,}5` },
            ],
            result: { say: "Con un número par de datos, la mediana es la media de los dos centrales." },
          },
          {
            id: "est4e-cuart-ordenar",
            question: "¿Hay que ordenar los datos antes?",
            steps: [{ say: "Comprobamos que aquí ya vienen ordenados; si no, los ordenamos primero de menor a mayor." }],
            result: { say: "Sí: la mediana y los cuartiles solo tienen sentido con los datos ordenados." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est4e-cuart-mitades",
            question: "¿Qué datos forman cada mitad?",
            steps: [
              { say: "Partimos por la mediana: la mitad de abajo es 3, 5, 7, 8 y la de arriba 9, 10, 12, 15." },
              { say: "Calculamos la mediana de cada mitad, que también tiene 4 datos.", tex: String.raw`\frac{5 + 7}{2} = 6 \qquad \frac{10 + 12}{2} = 11` },
            ],
            result: { say: "Q1 es la mediana de la mitad baja y Q3, la de la mitad alta." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "est4e-cuart-caja",
            question: "¿Qué representa el diagrama de caja?",
            steps: [
              { say: "Dibujamos una caja de Q1 a Q3, con una raya en la mediana." },
              { say: "Añadimos dos bigotes hasta el dato más pequeño, 3, y el más grande, 15." },
            ],
            result: { say: "La caja contiene la mitad central de los datos; los bigotes, el resto." },
          },
          {
            id: "est4e-cuart-rango",
            question: "¿Para qué sirve el ancho de la caja?",
            steps: [{ say: "Restamos los cuartiles: es el rango intercuartílico.", tex: String.raw`Q_3 - Q_1 = 11 - 6 = 5` }],
            result: { say: "Cuanto más ancha la caja, más dispersos están los datos del centro." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "est4e-cuart-media",
            question: "¿La mediana es lo mismo que la media?",
            steps: [{ say: "Calculamos la media para compararla.", tex: String.raw`\frac{69}{8} = 8{,}625` }],
            result: { say: "No: aquí se parecen, 8,5 y 8,625, pero se calculan de forma distinta." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-estadistica-desviacion",
    setId: "e4e-estadistica",
    index: 4,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "est4e-desv-que-mide",
            question: "¿Qué mide la desviación típica?",
            steps: [{ say: "Medimos cuánto se separan, de media, los datos de la media: si están juntos sale pequeña; si están lejos, grande." }],
            result: { say: "Mide lo dispersos que están los datos." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "est4e-desv-40",
            question: "¿De dónde sale el 40?",
            steps: [{ say: "Sumamos los ocho datos.", tex: String.raw`2 + 4 + 4 + 4 + 5 + 5 + 7 + 9 = 40` }],
            result: { say: "Es la suma de los datos.", tex: String.raw`\bar{x} = 5` },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est4e-desv-de-donde",
            question: "¿De dónde salen −3, −1, 2 y 4?",
            steps: [
              { say: "Restamos la media, 5, a cada dato.", tex: String.raw`2 - 5 = -3 \qquad 4 - 5 = -1 \qquad 7 - 5 = 2 \qquad 9 - 5 = 4` },
              { say: "Vemos que los dos cincos dan 0, y el 4 sale tres veces: por eso aparece 3 · (−1)²." },
            ],
            result: { say: "Son las distancias de cada dato a la media." },
          },
          {
            id: "est4e-desv-cuadrado",
            question: "¿Por qué se elevan al cuadrado?",
            steps: [
              { say: "Sumamos las distancias sin elevar.", tex: String.raw`-3 - 1 - 1 - 1 + 0 + 0 + 2 + 4 = 0` },
              { say: "Vemos que las negativas y las positivas se anulan; al cuadrado, todas son positivas." },
            ],
            result: { say: "Elevamos al cuadrado para que las distancias no se compensen." },
          },
          {
            id: "est4e-desv-32",
            question: "¿Cómo sale 32?",
            steps: [{ say: "Calculamos cada cuadrado y sumamos.", tex: String.raw`9 + 3 + 0 + 0 + 4 + 16 = 32` }],
            result: { say: "Es la suma de las distancias al cuadrado." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "est4e-desv-raiz",
            question: "¿Por qué hacemos la raíz?",
            steps: [{ say: "Deshacemos el cuadrado que pusimos antes, para volver a las unidades de los datos." }],
            result: { say: "La varianza va al cuadrado; su raíz, la desviación, va en las mismas unidades que los datos.", tex: String.raw`\sigma = \sqrt{4} = 2` },
          },
          {
            id: "est4e-desv-varianza",
            question: "¿Qué diferencia hay entre varianza y desviación típica?",
            steps: [{ say: "Llamamos varianza a la media de los cuadrados, 4, y desviación típica a su raíz, 2." }],
            result: { say: "La desviación típica es la raíz de la varianza." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "est4e-desv-interpretar",
            question: "¿Qué quiere decir una desviación de 2?",
            steps: [{ say: "Vemos que la mayoría de los datos están entre 5 − 2 = 3 y 5 + 2 = 7." }],
            result: { say: "Los datos se separan de la media unas 2 unidades." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-estadistica-comparar",
    setId: "e4e-estadistica",
    index: 5,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "est4e-cv-obvio",
            question: "¿No es más disperso A, que tiene más desviación?",
            steps: [
              { say: "Comparamos 5 con 4: a simple vista parece que A está más disperso." },
              { say: "Pensamos que 5 puntos de error sobre 50 es poco, y 4 sobre 20 es mucho más." },
            ],
            result: { say: "La desviación sola engaña si las medias son tan distintas." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "est4e-cv-ejemplo",
            question: "¿Por qué importa que las medias sean distintas?",
            steps: [{ say: "Pensamos en pesos: 1 kg de diferencia es mucho para gatos y nada para elefantes." }],
            result: { say: "La misma desviación pesa más cuanto más pequeña es la media." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est4e-cv-que-es",
            question: "¿Qué es el coeficiente de variación?",
            steps: [
              { say: "Dividimos la desviación entre la media: así medimos la dispersión en proporción a la media." },
              { say: "Lo pasamos a porcentaje multiplicando por 100.", tex: String.raw`0{,}10 \to 10\,\% \qquad 0{,}20 \to 20\,\%` },
            ],
            result: { say: "Es la desviación medida como parte de la media.", tex: String.raw`CV = \frac{\sigma}{\bar{x}}` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "est4e-cv-doble",
            question: "¿Qué significa que sea el doble?",
            steps: [{ say: "Interpretamos: en B, los datos se separan de la media un 20 %; en A, solo un 10 %." }],
            result: { say: "B está el doble de disperso en relación con su media." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "est4e-cv-cuando",
            question: "¿Cuándo hay que usar el coeficiente de variación?",
            steps: [{ say: "Lo usamos para comparar grupos con medias distintas o datos en unidades distintas." }],
            result: { say: "Siempre que las medias no se parezcan, comparamos CV y no desviaciones." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-estadistica-agrupados",
    setId: "e4e-estadistica",
    index: 7,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "est4e-agr-corchete",
            question: "¿Qué significa [0, 10)?",
            steps: [
              { say: "Leemos el corchete como que el 0 entra en el intervalo." },
              { say: "Leemos el paréntesis como que el 10 no entra: va al siguiente intervalo." },
            ],
            result: { say: "Desde 0 hasta 10, con el 0 incluido y el 10 no." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "est4e-agr-marca",
            question: "¿Por qué usamos el punto medio?",
            steps: [
              { say: "Vemos que no sabemos el tiempo exacto de cada persona, solo su intervalo." },
              { say: "Tomamos el centro como representante de todo el intervalo.", tex: String.raw`\frac{0 + 10}{2} = 5` },
            ],
            result: { say: "Sin los datos exactos, cada intervalo se representa por su punto medio." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est4e-agr-320",
            question: "¿Cómo sale 320?",
            steps: [{ say: "Multiplicamos cada marca por su frecuencia y sumamos.", tex: String.raw`20 + 150 + 150 = 320` }],
            result: { say: "Es la suma aproximada de todos los tiempos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "est4e-agr-exacta",
            question: "¿Es la media exacta?",
            steps: [{ say: "Recordamos que hemos supuesto que todos los de un intervalo tienen el tiempo del centro." }],
            result: { say: "No: es una aproximación, la mejor que podemos dar sin los datos sueltos." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "est4e-agr-moda",
            question: "¿Cuál es el intervalo más frecuente?",
            steps: [{ say: "Buscamos la frecuencia mayor: 10 personas en [10, 20)." }],
            result: { say: "Es el intervalo modal, y la media, 16, cae dentro de él." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-estadistica-nota-falta",
    setId: "e4e-estadistica",
    index: 8,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "est4e-falta-sin-notas",
            question: "¿Cómo lo hago si no sé las cinco notas?",
            steps: [{ say: "Vemos que no necesitamos cada nota: nos basta con lo que suman, que sale de la media." }],
            result: { say: "La media nos da la suma, y con la suma es suficiente." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "est4e-falta-30",
            question: "¿Por qué multiplicamos la media por 5?",
            steps: [
              { say: "Escribimos la definición de media.", tex: String.raw`\frac{\text{suma}}{5} = 6` },
              { say: "Despejamos la suma multiplicando por 5.", tex: String.raw`\text{suma} = 6 \cdot 5 = 30` },
            ],
            result: { say: "Media por número de datos da la suma." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est4e-falta-6",
            question: "¿Por qué ahora se multiplica por 6?",
            steps: [{ say: "Contamos los exámenes con el nuevo: ya son 6." }],
            result: { say: "La nueva media se reparte entre 6 exámenes.", tex: String.raw`6 \cdot 6{,}5 = 39` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "est4e-falta-comprobar",
            question: "¿Cómo compruebo que con un 9 sale 6,5?",
            steps: [{ say: "Sumamos el 9 a lo que ya teníamos y dividimos entre 6.", tex: String.raw`\frac{30 + 9}{6} = \frac{39}{6} = 6{,}5` }],
            result: { say: "Sale 6,5: el 9 es correcto." },
          },
          {
            id: "est4e-falta-por-que-tanto",
            question: "¿Por qué hace falta tanto para subir solo medio punto?",
            steps: [{ say: "Vemos que el nuevo examen tiene que subir medio punto a los 6 exámenes: 3 puntos por encima de 6." }],
            result: { say: "6 + 3 = 9: cuantos más exámenes haya, más cuesta mover la media." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "est4e-falta-7",
            question: "¿Y si quisiera media 7?",
            steps: [{ say: "Repetimos con 7.", tex: String.raw`6 \cdot 7 - 30 = 42 - 30 = 12` }],
            result: { say: "Haría falta un 12: imposible sobre 10." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-estadistica-ponderada",
    setId: "e4e-estadistica",
    index: 2,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "est4-ponderada-1a",
            question: "¿Por qué no hacemos la media normal?",
            steps: [
              { say: "Comprobamos que cada parte cuenta distinto: el examen pesa seis veces más que la actitud." },
            ],
            result: { say: "Media ponderada." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est4-ponderada-2a",
            question: "¿Por qué no dividimos al final?",
            steps: [
              { say: "Sumamos los pesos: 0,6 + 0,3 + 0,1 = 1, así que dividir entre 1 no cambia nada." },
            ],
            result: { say: "La nota es 7,2." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-estadistica-caja",
    setId: "e4e-estadistica",
    index: 3,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "est4-caja-1a",
            question: "¿Por qué el sexto?",
            steps: [
              { say: "Dejamos 5 datos por debajo y 5 por encima: el del medio es el sexto." },
            ],
            result: { say: "Me = 6." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est4-caja-2a",
            question: "¿Cómo encuentro Q1?",
            steps: [
              { say: "Buscamos el dato que deja una cuarta parte por debajo: 11 : 4 = 2,75, así que tomamos el tercero." },
            ],
            result: { say: "Q1 = 4; Q3 es el noveno, 8." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "est4-caja-3a",
            question: "¿Qué dice la caja?",
            steps: [
              { say: "Leemos la caja: la mitad central de las notas está entre 4 y 8." },
            ],
            result: { say: "Rango intercuartílico 4." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-estadistica-cv",
    setId: "e4e-estadistica",
    index: 6,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "est4-cv-1a",
            question: "¿Por qué no comparo 8 y 5?",
            steps: [
              { say: "Comprobamos que están en unidades distintas, centímetros y kilos: no se pueden comparar." },
            ],
            result: { say: "El CV no tiene unidades." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est4-cv-2a",
            question: "¿Qué significa un 10 %?",
            steps: [
              { say: "Interpretamos: los pesos se separan de la media, de forma típica, un 10 % de ella." },
            ],
            result: { say: "5 kg sobre 50 kg." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "est4-cv-3a",
            question: "¿Y si las medias fueran iguales?",
            steps: [
              { say: "Comparamos entonces directamente las desviaciones, porque el cociente da el mismo orden." },
            ],
            result: { say: "Aquí no lo son." },
          },
        ],
      },
    ],
  },
];

import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º Bachillerato CCSS: dudas de alumno de cada ejercicio del cuaderno `e2c-estimacion`
 * (`src/components/lesson/notebook/ejercicios/ccss2/EstimacionEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2C_ESTIMACION: ExerciseDoubts[] = [
  {
    id: "e2c-estimacion-estratificado",
    setId: "e2c-estimacion",
    index: 0,
    course: "2.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "estim2c-estr-que-es",
            question: "¿Qué es la afijación proporcional?",
            steps: [{ say: "Repartimos la muestra entre los grupos según su tamaño: el grupo más grande aporta más alumnos." }],
            result: { say: "Cada estrato está en la muestra en la misma proporción que en la población." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "estim2c-estr-1000",
            question: "¿De dónde sale el 1 000?",
            steps: [{ say: "Sumamos los alumnos de los dos cursos.", tex: String.raw`400 + 600 = 1\,000` }],
            result: { say: "Es el total de la población." },
          },
          {
            id: "estim2c-estr-por-que",
            question: "¿Por qué no se eligen 50 al azar sin más?",
            steps: [{ say: "Pensamos que por azar podrían salir casi todos de un curso, y la muestra no representaría bien al instituto." }],
            result: { say: "Estratificar asegura que cada curso esté bien representado." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "estim2c-estr-regla-tres",
            question: "¿Se puede hacer con una regla de tres?",
            steps: [{ say: "Planteamos: si de 1 000 se eligen 50, de 400 se eligen x.", tex: String.raw`x = \frac{400 \cdot 50}{1\,000} = 20` }],
            result: { say: "Sí: es lo mismo que aplicar el 5 %." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "estim2c-estr-comprobar",
            question: "¿Cómo compruebo el reparto?",
            steps: [{ say: "Sumamos y vemos que dan 50, en proporción 2 a 3, como 400 y 600.", tex: String.raw`20 + 30 = 50` }],
            result: { say: "Suma 50 y respeta la proporción." },
          },
        ],
      },
    ],
  },
  {
    id: "e2c-estimacion-media-muestral",
    setId: "e2c-estimacion",
    index: 1,
    course: "2.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "estim2c-mm-que-es",
            question: "¿Qué es la media muestral como variable?",
            steps: [
              { say: "Tomamos muchas muestras de 25 y calculamos la media de cada una." },
              { say: "Vemos que cada muestra da una media distinta: esas medias forman una nueva variable." },
            ],
            result: { say: "La media muestral cambia de muestra a muestra, y tiene su propia distribución." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "estim2c-mm-misma-media",
            question: "¿Por qué tiene la misma media?",
            steps: [{ say: "Pensamos que unas muestras salen por encima de 100 y otras por debajo, y en conjunto se compensan." }],
            result: { say: "Las medias de las muestras se reparten alrededor de la media de la población." },
          },
          {
            id: "estim2c-mm-menos-dispersa",
            question: "¿Por qué tiene menos dispersión?",
            steps: [{ say: "Vemos que al promediar 25 datos los valores extremos se compensan entre sí: las medias se alejan menos de 100 que los datos sueltos." }],
            result: { say: "Promediar reduce la dispersión, tanto más cuanto mayor es la muestra." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "estim2c-mm-raiz",
            question: "¿Por qué se divide entre la raíz de n y no entre n?",
            steps: [
              { say: "Sabemos que la varianza de la media es la varianza entre n.", tex: String.raw`\frac{\sigma^2}{n} = \frac{225}{25} = 9` },
              { say: "Hacemos la raíz para obtener la desviación.", tex: String.raw`\sqrt{9} = 3 = \frac{15}{\sqrt{25}}` },
            ],
            result: { say: "Se divide la varianza entre n; la desviación, entre la raíz de n." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "estim2c-mm-100",
            question: "¿Y con muestras de 100?",
            steps: [{ say: "Dividimos entre la raíz de 100.", tex: String.raw`\frac{15}{\sqrt{100}} = 1{,}5` }],
            result: { say: "N(100; 1,5): cuatro veces más muestra, la mitad de desviación." },
          },
        ],
      },
    ],
  },
  {
    id: "e2c-estimacion-probabilidad-media",
    setId: "e2c-estimacion",
    index: 3,
    course: "2.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "estim2c-pm-diferencia",
            question: "¿Es lo mismo que la probabilidad de que una persona supere 106?",
            steps: [{ say: "Distinguimos un dato suelto, con desviación 15, de la media de 25 datos, con desviación 3." }],
            result: { say: "No: preguntan por la media de la muestra, no por un individuo." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "estim2c-pm-por-que-3",
            question: "¿Por qué se divide entre 3 y no entre 15?",
            steps: [{ say: "Usamos la desviación de la variable con la que trabajamos: la media muestral, que tiene desviación 3." }],
            result: { say: "Tipificamos con la desviación de la media, σ entre raíz de n." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "estim2c-pm-tabla",
            question: "¿Por qué se resta de 1?",
            steps: [
              { say: "Leemos en la tabla el área a la izquierda de 2.", tex: String.raw`P(Z < 2) = 0{,}9772` },
              { say: "Nos piden mayor que 2: el área de la derecha, que es lo que falta hasta 1." },
            ],
            result: { say: "La tabla da «menor que»; para «mayor que» restamos de 1." },
          },
          {
            id: "estim2c-pm-individuo",
            question: "¿Y para una sola persona?",
            steps: [{ say: "Tipificamos con 15.", tex: String.raw`Z = \frac{106 - 100}{15} = 0{,}4 \qquad 1 - 0{,}6554 = 0{,}3446` }],
            result: { say: "Un 34 % frente a un 2 %: una media es mucho más estable que un dato suelto." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "estim2c-pm-interpretar",
            question: "¿Qué significa 0,0228?",
            steps: [{ say: "Imaginamos tomar 1 000 muestras de 25: unas 23 tendrían media mayor que 106." }],
            result: { say: "Es raro: pasa en un 2,28 % de las muestras." },
          },
        ],
      },
    ],
  },
  {
    id: "e2c-estimacion-proporcion",
    setId: "e2c-estimacion",
    index: 4,
    course: "2.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "estim2c-prop-que-buscamos",
            question: "¿Qué estamos estimando?",
            steps: [{ say: "Buscamos la proporción de toda la población que prefiere el producto, que no conocemos." }],
            result: { say: "Usamos la muestra para dar un intervalo donde estará esa proporción." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "estim2c-prop-gorro",
            question: "¿Qué significa el gorrito sobre la p?",
            steps: [{ say: "Ponemos el gorrito para indicar que es la proporción de la muestra, no la de la población." }],
            result: { say: "La p con gorrito es la estimación sacada de la muestra." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "estim2c-prop-07",
            question: "¿De dónde sale el 0,7?",
            steps: [{ say: "Restamos la proporción de 1: los que no prefieren el producto.", tex: String.raw`1 - 0{,}3 = 0{,}7` }],
            result: { say: "Es la proporción contraria, q." },
          },
          {
            id: "estim2c-prop-raiz",
            question: "¿Cómo sale 0,0229?",
            steps: [
              { say: "Multiplicamos y dividimos.", tex: String.raw`\frac{0{,}3 \cdot 0{,}7}{400} = \frac{0{,}21}{400} = 0{,}000525` },
              { say: "Hacemos la raíz.", tex: String.raw`\sqrt{0{,}000525} \approx 0{,}0229` },
            ],
            result: { say: "Es la desviación de la proporción muestral." },
          },
          {
            id: "estim2c-prop-196",
            question: "¿Por qué 1,96?",
            steps: [{ say: "Buscamos el valor que deja el 95 % central: 2,5 % en cada cola, área 0,975 a su izquierda." }],
            result: { say: "Es el valor crítico del 95 %." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "estim2c-prop-porcentaje",
            question: "¿Cómo se lee el intervalo?",
            steps: [{ say: "Pasamos a porcentaje: entre el 25,5 % y el 34,5 % de la población, con un 95 % de confianza." }],
            result: { say: "La proporción real está ahí con un 95 % de confianza." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "estim2c-prop-mas",
            question: "¿Cómo se reduciría el error a la mitad?",
            steps: [{ say: "Multiplicamos la muestra por 4: la raíz de n se duplica.", tex: String.raw`1{,}96\sqrt{\frac{0{,}21}{1\,600}} \approx 0{,}022` }],
            result: { say: "Con 1 600 personas, el error baja a la mitad." },
          },
        ],
      },
    ],
  },
  {
    id: "e2c-estimacion-tamano",
    setId: "e2c-estimacion",
    index: 8,
    course: "2.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "estim2c-tam-que-piden",
            question: "¿Qué nos piden exactamente?",
            steps: [{ say: "Buscamos el número mínimo de personas para que el error máximo no pase de 2." }],
            result: { say: "Se despeja n en lugar del error." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "estim2c-tam-despejar",
            question: "¿Cómo se despeja la raíz de n?",
            steps: [
              { say: "Multiplicamos los dos lados por la raíz de n.", tex: String.raw`E\sqrt{n} = z \cdot \sigma` },
              { say: "Dividimos entre E.", tex: String.raw`\sqrt{n} = \frac{z \cdot \sigma}{E} = \frac{19{,}6}{2} = 9{,}8` },
            ],
            result: { say: "Raíz de n es z por σ entre el error." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "estim2c-tam-cuadrado",
            question: "¿Cómo sale 96,04?",
            steps: [{ say: "Elevamos 9,8 al cuadrado.", tex: String.raw`9{,}8 \cdot 9{,}8 = 96{,}04` }],
            result: { say: "Deshacemos la raíz elevando al cuadrado." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "estim2c-tam-arriba",
            question: "¿Por qué se redondea a 97 y no a 96?",
            steps: [
              { say: "Probamos con 96: el error se pasa un poco de 2.", tex: String.raw`\frac{19{,}6}{\sqrt{96}} \approx 2{,}0004` },
              { say: "Recordamos que más muestra da menos error, así que subimos a 97." },
            ],
            result: { say: "Siempre se redondea hacia arriba para cumplir el error pedido." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "estim2c-tam-error-1",
            question: "¿Y con un error de 1?",
            steps: [{ say: "Repetimos con E = 1.", tex: String.raw`n = 19{,}6^2 = 384{,}16 \to 385` }],
            result: { say: "Hacen falta 385: la mitad de error pide cuatro veces más muestra." },
          },
        ],
      },
    ],
  },
  {
    id: "e2c-estimacion-contraste",
    setId: "e2c-estimacion",
    index: 9,
    course: "2.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "estim2c-con-significacion",
            question: "¿Qué es el nivel de significación del 5 %?",
            steps: [{ say: "Aceptamos equivocarnos un 5 % de las veces: rechazar la afirmación siendo verdadera." }],
            result: { say: "Es la probabilidad de rechazar H₀ cuando es cierta." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "estim2c-con-hipotesis",
            question: "¿Qué son H₀ y H₁?",
            steps: [
              { say: "Llamamos H₀, hipótesis nula, a lo que se afirma: la media es 50." },
              { say: "Llamamos H₁ a la alternativa: la media es distinta de 50, por arriba o por abajo." },
            ],
            result: { say: "H₀ se mantiene salvo que los datos la contradigan." },
          },
          {
            id: "estim2c-con-bilateral",
            question: "¿Por qué es bilateral?",
            steps: [{ say: "Rechazamos tanto si la media sale muy alta como muy baja: repartimos el 5 % en las dos colas." }],
            result: { say: "Bilateral porque H₁ es «distinta», no «mayor» ni «menor»." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "estim2c-con-denominador",
            question: "¿Por qué abajo da 1?",
            steps: [{ say: "Dividimos la desviación entre la raíz de la muestra.", tex: String.raw`\frac{6}{\sqrt{36}} = \frac{6}{6} = 1` }],
            result: { say: "Es la desviación de la media muestral." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "estim2c-con-region",
            question: "¿Por qué 2,5 cae fuera?",
            steps: [{ say: "Comparamos con la región de aceptación, de −1,96 a 1,96: 2,5 es mayor que 1,96." }],
            result: { say: "Una media tan alta sería muy rara si la media real fuera 50." },
          },
          {
            id: "estim2c-con-intervalo",
            question: "¿Se puede ver con un intervalo?",
            steps: [{ say: "Calculamos el intervalo del 95 % con la muestra.", tex: String.raw`52{,}5 \pm 1{,}96 = (50{,}54;\ 54{,}46)` }],
            result: { say: "El 50 queda fuera del intervalo: también lleva a rechazar." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "estim2c-con-1",
            question: "¿Y al 1 % de significación?",
            steps: [{ say: "Usamos el valor crítico 2,575: ahora 2,5 queda dentro de la región de aceptación." }],
            result: { say: "Al 1 % se aceptaría: la decisión depende del nivel elegido." },
          },
        ],
      },
    ],
  },
  {
    id: "e2c-estimacion-estratos",
    setId: "e2c-estimacion",
    index: 2,
    course: "2.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "esc2-estratos-1a",
            question: "¿Qué es proporcional?",
            steps: [
              { say: "Repartimos la muestra con el mismo peso que tiene cada etapa en el instituto." },
            ],
            result: { say: "Uno de cada 20." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "esc2-estratos-2a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sumamos 25 + 20 + 15 = 60." },
            ],
            result: { say: "Cuadra." },
          },
        ],
      },
    ],
  },
  {
    id: "e2c-estimacion-ic-media",
    setId: "e2c-estimacion",
    index: 5,
    course: "2.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "esc2-ic-media-1a",
            question: "¿De dónde sale 1,96?",
            steps: [
              { say: "Buscamos en la tabla el valor que deja un 2,5 % en cada cola." },
            ],
            result: { say: "95 % en el centro." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "esc2-ic-media-2a",
            question: "¿Por qué raíz de 64?",
            steps: [
              { say: "Recordamos que la media muestral varía menos que los datos: su desviación es σ entre raíz de n." },
            ],
            result: { say: "8/8 = 1." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "esc2-ic-media-3a",
            question: "¿Qué significa?",
            steps: [
              { say: "Interpretamos: con este método, el 95 % de las muestras dan un intervalo que contiene la media real." },
            ],
            result: { say: "No es seguro al 100 %." },
          },
        ],
      },
    ],
  },
  {
    id: "e2c-estimacion-tamano",
    setId: "e2c-estimacion",
    index: 6,
    course: "2.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "esc2-tamano-1a",
            question: "¿Por qué 2,575?",
            steps: [
              { say: "Buscamos el valor que deja un 0,5 % en cada cola." },
            ],
            result: { say: "99 % de confianza." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "esc2-tamano-2a",
            question: "¿Cómo despejo n?",
            steps: [
              { say: "Pasamos raíz de n multiplicando y el 2 dividiendo, y elevamos al cuadrado." },
            ],
            result: { say: "238,7." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "esc2-tamano-3a",
            question: "¿Por qué hacia arriba?",
            steps: [
              { say: "Comprobamos que n tiene que ser al menos 238,7: 238 se queda corto." },
            ],
            result: { say: "239." },
          },
        ],
      },
    ],
  },
  {
    id: "e2c-estimacion-proporcion",
    setId: "e2c-estimacion",
    index: 7,
    course: "2.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "esc2-proporcion-1a",
            question: "¿Por qué normal?",
            steps: [
              { say: "Comprobamos que n · p = 60 y n · (1 − p) = 90 son grandes." },
            ],
            result: { say: "Se aproxima por una normal." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "esc2-proporcion-2a",
            question: "¿Qué mide 0,04?",
            steps: [
              { say: "Interpretamos: de una muestra a otra, la proporción suele moverse unos 4 puntos." },
            ],
            result: { say: "Desviación de la proporción." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "esc2-proporcion-3a",
            question: "¿Por qué restar de 1?",
            steps: [
              { say: "Leemos que la tabla da el área a la izquierda y queremos la de la derecha." },
            ],
            result: { say: "0,0668." },
          },
        ],
      },
    ],
  },
  {
    id: "e2c-estimacion-contraste-p",
    setId: "e2c-estimacion",
    index: 10,
    course: "2.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "esc2-contraste-p-1a",
            question: "¿Por qué distinto y no mayor?",
            steps: [
              { say: "Leemos la pregunta: si ha cambiado, en cualquier sentido." },
            ],
            result: { say: "Dos colas." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "esc2-contraste-p-2a",
            question: "¿Por qué 0,3 en la raíz?",
            steps: [
              { say: "Suponemos cierta la hipótesis nula para calcular la desviación." },
            ],
            result: { say: "0,0324." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "esc2-contraste-p-3a",
            question: "¿Por qué 1,96?",
            steps: [
              { say: "Repartimos el 5 % entre las dos colas: 2,5 % en cada una." },
            ],
            result: { say: "Zona de aceptación (−1,96; 1,96)." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "esc2-contraste-p-4a",
            question: "¿Entonces sigue siendo el 30 %?",
            steps: [
              { say: "Distinguimos: no rechazar no es demostrar; solo que esta muestra no basta." },
            ],
            result: { say: "Conclusión prudente." },
          },
        ],
      },
    ],
  },
];

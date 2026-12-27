import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º Bachillerato · Estadística: dudas de alumno de cada ejercicio del cuaderno
 * `e1b-estadistica` (`src/components/lesson/notebook/ejercicios/bach1/`). Una entrada por ejercicio,
 * con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1B_ESTADISTICA: ExerciseDoubts[] = [
  {
    id: "e1b-estadistica-media-desviacion",
    setId: "e1b-estadistica",
    index: 0,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "est-md-para-que",
            question: "¿Para qué sirve la desviación típica si ya tengo la media?",
            steps: [
              { say: "Comparamos dos grupos de datos con la misma media.", tex: String.raw`7,\ 8,\ 9 \qquad 0,\ 8,\ 16` },
              { say: "Vemos que los dos tienen media 8, pero el segundo está mucho más desperdigado." },
              { say: "Medimos esa dispersión con la desviación típica: pequeña si los datos están juntos, grande si están lejos de la media." },
            ],
            result: { say: "La media dice dónde está el centro; la desviación típica, cuánto se separan los datos de él." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "est-md-40",
            question: "¿De dónde sale el 40?",
            steps: [
              { say: "Sumamos los cinco datos.", tex: String.raw`4 + 6 + 8 + 10 + 12 = 40` },
              { say: "Dividimos entre cuántos datos hay, que son 5.", tex: String.raw`\bar{x} = \frac{40}{5} = 8` },
            ],
            result: { say: "40 es la suma de los datos.", tex: String.raw`\bar{x} = 8` },
          },
          {
            id: "est-md-atajo",
            question: "¿Se podía ver la media sin hacer cuentas?",
            steps: [
              { say: "Observamos que los datos van de 2 en 2 y están colocados simétricamente alrededor del 8." },
              { say: "Emparejamos el 4 con el 12 y el 6 con el 10: cada pareja tiene media 8.", tex: String.raw`\frac{4 + 12}{2} = 8 \qquad \frac{6 + 10}{2} = 8` },
            ],
            result: { say: "Con datos simétricos, la media es el dato del centro: 8." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est-md-16-4",
            question: "¿De dónde salen 16, 4, 0, 4 y 16?",
            steps: [
              { say: "Restamos la media, 8, a cada dato.", tex: String.raw`-4,\ -2,\ 0,\ 2,\ 4` },
              { say: "Elevamos cada diferencia al cuadrado.", tex: String.raw`16,\ 4,\ 0,\ 4,\ 16` },
              { say: "Sumamos y dividimos entre 5.", tex: String.raw`\frac{40}{5} = 8` },
            ],
            result: { say: "Son las distancias a la media, al cuadrado.", tex: String.raw`\sigma^2 = 8` },
          },
          {
            id: "est-md-por-que-cuadrado",
            question: "¿Por qué elevamos al cuadrado?",
            steps: [
              { say: "Sumamos las diferencias sin elevar y vemos que se anulan.", tex: String.raw`-4 - 2 + 0 + 2 + 4 = 0` },
              { say: "Elevamos al cuadrado para que todas sean positivas y no se compensen." },
              {
                say: "Además conseguimos que los datos muy alejados pesen más.",
                note: "Podría usarse el valor absoluto, pero el cuadrado tiene mejores propiedades al hacer cuentas.",
              },
            ],
            result: { say: "Al cuadrado, las distancias por arriba y por abajo ya no se cancelan." },
          },
          {
            id: "est-md-otra-formula",
            question: "¿No había otra fórmula con la media de los cuadrados?",
            steps: [
              { say: "Calculamos la media de los cuadrados de los datos.", tex: String.raw`\frac{16 + 36 + 64 + 100 + 144}{5} = \frac{360}{5} = 72` },
              { say: "Restamos el cuadrado de la media.", tex: String.raw`\sigma^2 = 72 - 8^2 = 8` },
            ],
            result: { say: "Sí, y da lo mismo: la media de los cuadrados menos el cuadrado de la media.", tex: String.raw`\sigma^2 = \frac{\sum x_i^2}{N} - \bar{x}^2` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "est-md-por-que-raiz",
            question: "¿Por qué hacemos la raíz al final?",
            steps: [
              { say: "Recordamos que al elevar al cuadrado también cambiamos las unidades: si los datos son metros, la varianza va en metros cuadrados." },
              { say: "Hacemos la raíz para volver a las unidades de los datos.", tex: String.raw`\sigma = \sqrt{\sigma^2}` },
            ],
            result: { say: "La raíz deshace el cuadrado y deja la dispersión en las mismas unidades que los datos." },
          },
          {
            id: "est-md-raiz-8",
            question: "¿Cuánto es la raíz de 8?",
            steps: [
              { say: "Buscamos cuadrados cercanos: 8 está entre 4 y 9, así que la raíz está entre 2 y 3." },
              { say: "Usamos la calculadora y redondeamos a centésimas.", tex: String.raw`\sqrt{8} \approx 2{,}828 \approx 2{,}83` },
            ],
            result: { say: "Unos 2,83.", tex: String.raw`\sigma \approx 2{,}83` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "est-md-interpretar",
            question: "¿Qué me dice un 2,83?",
            steps: [
              { say: "Vemos que, en promedio, los datos se separan de 8 unas 2,83 unidades." },
              { say: "Lo comprobamos con los datos: las distancias son 0, 2 y 4, y 2,83 queda en medio." },
            ],
            result: { say: "Es la distancia típica de un dato a la media." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-estadistica-nube",
    setId: "e1b-estadistica",
    index: 1,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "est-nube-relacion",
            question: "¿Qué significa «tipo de relación»?",
            steps: [
              { say: "Nos preguntamos si, al cambiar una variable, la otra tiende a cambiar también y en qué sentido." },
              { say: "Distinguimos tres casos: suben juntas (positiva), una sube y la otra baja (negativa) o no hay pauta (nula)." },
              { say: "Medimos además la fuerza: si los puntos se pegan a una recta, la relación es fuerte." },
            ],
            result: { say: "Nos piden el signo y la fuerza de la correlación." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "est-nube-como-dibujar",
            question: "¿Qué va en cada eje?",
            steps: [
              { say: "Ponemos en el eje horizontal la primera variable, las horas." },
              { say: "Ponemos en el vertical la segunda, la nota." },
              { say: "Dibujamos cada pareja como un punto: (1, 3) va una unidad a la derecha y tres hacia arriba.", tex: String.raw`(1,\ 3) \quad (2,\ 4) \quad (3,\ 6) \quad (4,\ 6) \quad (5,\ 8)` },
            ],
            result: { say: "Horas en horizontal, nota en vertical, un punto por alumno." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est-nube-casi-recta",
            question: "Si no están todos en línea, ¿por qué decimos que casi forman una recta?",
            steps: [
              { say: "Trazamos a ojo una recta que pase entre los puntos." },
              { say: "Vemos que ningún punto se aleja mucho de ella: las desviaciones son pequeñas." },
              { say: "Pensamos en datos reales: nunca caen exactos en la recta, siempre hay algo de ruido." },
            ],
            result: { say: "Basta con que los puntos se agrupen en una banda estrecha alrededor de una recta." },
          },
          {
            id: "est-nube-4-6",
            question: "¿No estropea la tendencia que con 3 y con 4 horas salga la misma nota?",
            steps: [
              { say: "Miramos los puntos (3, 6) y (4, 6): ahí la nota no sube." },
              { say: "Comprobamos que el resto sí sube y que (4, 6) queda poco por debajo de la tendencia." },
            ],
            result: { say: "Un punto algo desviado no rompe la pauta general; solo la hace un poco menos perfecta." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "est-nube-fuerte-debil",
            question: "¿Cómo sé si es fuerte o débil sin hacer cuentas?",
            steps: [
              { say: "Miramos lo ancha que es la nube: si es una franja estrecha, es fuerte; si es una mancha redonda, débil." },
              {
                say: "Para cuantificarlo calculamos el coeficiente de correlación r, entre −1 y 1.",
                note: "Con estos datos sale r de unos 0,97: muy cerca de 1.",
              },
            ],
            result: { say: "A ojo, por lo estrecha que es la nube; con precisión, con el coeficiente r." },
          },
          {
            id: "est-nube-causa",
            question: "¿Significa que estudiar más hace sacar mejor nota?",
            steps: [
              { say: "Observamos que los datos van juntos, pero la correlación sola no prueba que uno cause el otro." },
              {
                say: "Pensamos en otras explicaciones: a quien le gusta la asignatura estudia más y además entiende mejor.",
                note: "Aquí la causa es razonable, pero lo dice el sentido común, no la estadística.",
              },
            ],
            result: { say: "La correlación indica que van juntas; que una cause la otra es otra cuestión." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "est-nube-negativa",
            question: "¿Cómo sería una correlación negativa?",
            steps: [
              { say: "Imaginamos horas de videojuegos frente a nota: si la nota baja al subir las horas, los puntos caen hacia la derecha." },
              { say: "Lo describimos igual: negativa, y fuerte o débil según lo pegados que estén a la recta." },
            ],
            result: { say: "Negativa: nube que baja de izquierda a derecha." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-estadistica-covarianza",
    setId: "e1b-estadistica",
    index: 3,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "est-cov-que-es",
            question: "¿Qué mide la covarianza?",
            steps: [
              { say: "Miramos cada punto respecto al centro de la nube, el punto de las medias." },
              { say: "Vemos que, si x e y están a la vez por encima o a la vez por debajo de sus medias, el producto de desviaciones es positivo." },
              { say: "Promediamos esos productos: si sale positivo, las variables tienden a subir juntas.", tex: String.raw`\sigma_{xy} = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{N}` },
            ],
            result: { say: "La covarianza dice si las variables varían en el mismo sentido (positiva) o en sentidos opuestos (negativa)." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "est-cov-medias",
            question: "¿Cómo salen 2,5 y 4,5?",
            steps: [
              { say: "Sumamos las x y dividimos entre 4.", tex: String.raw`\bar{x} = \frac{1 + 2 + 3 + 4}{4} = \frac{10}{4} = 2{,}5` },
              { say: "Hacemos lo mismo con las y.", tex: String.raw`\bar{y} = \frac{2 + 4 + 5 + 7}{4} = \frac{18}{4} = 4{,}5` },
            ],
            result: { say: "Son las medias de cada fila de la tabla.", tex: String.raw`(\bar{x},\ \bar{y}) = (2{,}5;\ 4{,}5)` },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est-cov-productos",
            question: "¿De dónde salen 2, 8, 15 y 28?",
            steps: [
              { say: "Multiplicamos cada x por la y de su columna.", tex: String.raw`1 \cdot 2 = 2 \quad 2 \cdot 4 = 8 \quad 3 \cdot 5 = 15 \quad 4 \cdot 7 = 28` },
              { say: "Sumamos los productos.", tex: String.raw`2 + 8 + 15 + 28 = 53` },
            ],
            result: { say: "Cada número es x por y de una misma pareja.", tex: String.raw`\sum x_i y_i = 53` },
          },
          {
            id: "est-cov-no-mezclar",
            question: "¿Por qué no multiplicamos la suma de las x por la suma de las y?",
            steps: [
              { say: "Calculamos esa otra cuenta para comparar.", tex: String.raw`10 \cdot 18 = 180` },
              { say: "Vemos que mezcla cada x con todas las y, y así se pierde qué valores van emparejados." },
            ],
            result: { say: "La covarianza mira cada pareja por separado: se multiplica dentro de cada pareja y luego se suma." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "est-cov-formula",
            question: "¿De dónde sale la fórmula «media de los productos menos producto de las medias»?",
            steps: [
              { say: "Partimos de la definición con las desviaciones.", tex: String.raw`\sigma_{xy} = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{N}` },
              { say: "Desarrollamos el producto y simplificamos: casi todo se agrupa en el producto de las medias.", tex: String.raw`\sigma_{xy} = \frac{\sum x_i y_i}{N} - \bar{x}\,\bar{y}` },
              { say: "Usamos esta forma porque nos ahorra restar la media a cada dato." },
            ],
            result: { say: "Es la misma covarianza escrita de forma más cómoda para calcular." },
          },
          {
            id: "est-cov-comprobar",
            question: "¿Cómo compruebo que da 2 con la definición?",
            steps: [
              { say: "Restamos las medias a cada dato.", tex: String.raw`x - \bar{x}:\ -1{,}5;\ -0{,}5;\ 0{,}5;\ 1{,}5 \qquad y - \bar{y}:\ -2{,}5;\ -0{,}5;\ 0{,}5;\ 2{,}5` },
              { say: "Multiplicamos pareja a pareja.", tex: String.raw`3{,}75 + 0{,}25 + 0{,}25 + 3{,}75 = 8` },
              { say: "Dividimos entre 4.", tex: String.raw`\frac{8}{4} = 2` },
            ],
            result: { say: "Por los dos caminos sale 2.", tex: String.raw`\sigma_{xy} = 2` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "est-cov-que-dice-2",
            question: "¿Un 2 es mucho o poco?",
            steps: [
              { say: "Vemos que es positivo: las dos variables suben juntas." },
              { say: "Notamos que su tamaño depende de las unidades: si y fuera en décimas, saldría 20. Por eso no dice cuánta relación hay." },
            ],
            result: { say: "El signo es lo que importa; para medir la fuerza usamos el coeficiente de correlación." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-estadistica-correlacion",
    setId: "e1b-estadistica",
    index: 4,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "est-r-para-que",
            question: "Si ya tengo la covarianza, ¿para qué el coeficiente de correlación?",
            steps: [
              { say: "Recordamos que la covarianza cambia con las unidades, así que no podemos comparar entre problemas." },
              { say: "Dividimos entre las desviaciones típicas y obtenemos un número sin unidades, siempre entre −1 y 1." },
            ],
            result: { say: "r es la covarianza «normalizada»: mide la fuerza de la relación lineal en una escala fija." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "est-r-30",
            question: "¿De dónde sale el 30?",
            steps: [
              { say: "Elevamos al cuadrado cada x y sumamos.", tex: String.raw`1 + 4 + 9 + 16 = 30` },
              { say: "Dividimos entre 4 para tener la media de los cuadrados.", tex: String.raw`\frac{30}{4} = 7{,}5` },
            ],
            result: { say: "30 es la suma de los cuadrados de las x.", tex: String.raw`\sum x_i^2 = 30` },
          },
          {
            id: "est-r-125",
            question: "¿Cómo sale 1,25 dentro de la raíz?",
            steps: [
              { say: "Calculamos el cuadrado de la media.", tex: String.raw`2{,}5^2 = 6{,}25` },
              { say: "Restamos de la media de los cuadrados.", tex: String.raw`7{,}5 - 6{,}25 = 1{,}25` },
              { say: "Hacemos la raíz.", tex: String.raw`\sqrt{1{,}25} \approx 1{,}118` },
            ],
            result: { say: "1,25 es la varianza de x; su raíz es la desviación típica.", tex: String.raw`\sigma_x \approx 1{,}118` },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est-r-94",
            question: "¿De dónde sale el 94?",
            steps: [
              { say: "Elevamos al cuadrado cada y y sumamos.", tex: String.raw`4 + 16 + 25 + 49 = 94` },
              { say: "Dividimos entre 4 y restamos el cuadrado de la media.", tex: String.raw`23{,}5 - 20{,}25 = 3{,}25` },
            ],
            result: { say: "94 es la suma de los cuadrados de las y.", tex: String.raw`\sigma_y = \sqrt{3{,}25} \approx 1{,}803` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "est-r-producto",
            question: "¿Cómo sale 0,992?",
            steps: [
              { say: "Multiplicamos las dos desviaciones típicas.", tex: String.raw`1{,}118 \cdot 1{,}803 \approx 2{,}016` },
              { say: "Dividimos la covarianza entre ese producto.", tex: String.raw`\frac{2}{2{,}016} \approx 0{,}992` },
              {
                say: "Podemos evitar redondeos multiplicando las varianzas antes de hacer la raíz.",
                tex: String.raw`\frac{2}{\sqrt{1{,}25 \cdot 3{,}25}} = \frac{2}{\sqrt{4{,}0625}} \approx 0{,}992`,
              },
            ],
            result: { say: "Covarianza entre producto de desviaciones: 0,992.", tex: String.raw`r \approx 0{,}992` },
          },
          {
            id: "est-r-escala",
            question: "¿Cómo se interpreta el valor de r?",
            steps: [
              { say: "Miramos el signo: positivo, las variables suben juntas; negativo, una sube y la otra baja." },
              { say: "Miramos lo cerca que está de 1 o de −1: cuanto más cerca, más pegados están los puntos a una recta." },
              { say: "Si está cerca de 0, decimos que no hay relación lineal.", note: "Puede haber otra relación, por ejemplo una parábola, que r no detecta." },
            ],
            result: { say: "r = 0,992 indica una relación lineal positiva casi perfecta." },
          },
          {
            id: "est-r-mayor-1",
            question: "¿Puede salir r mayor que 1?",
            steps: [
              { say: "Sabemos que la covarianza nunca supera en valor al producto de las desviaciones típicas." },
              { say: "Concluimos que el cociente queda siempre entre −1 y 1: si nos sale más, hemos hecho mal alguna cuenta." },
            ],
            result: { say: "No: r siempre está entre −1 y 1; vale 1 o −1 solo si todos los puntos están en una recta." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "est-r-cuadrado",
            question: "¿Qué tanto por ciento de la variación explica la recta?",
            steps: [
              { say: "Elevamos r al cuadrado: es el coeficiente de determinación.", tex: String.raw`r^2 \approx 0{,}992^2 \approx 0{,}985` },
              { say: "Lo leemos como porcentaje: la recta explica cerca del 98 % de lo que varía y." },
            ],
            result: { say: "Alrededor del 98 %: el ajuste lineal es muy bueno." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-estadistica-regresion",
    setId: "e1b-estadistica",
    index: 7,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "est-reg-que-es",
            question: "¿Qué es la recta de regresión de y sobre x?",
            steps: [
              { say: "Buscamos la recta que mejor se ajusta a la nube para predecir y a partir de x." },
              {
                say: "Elegimos la que hace más pequeña la suma de los cuadrados de las distancias verticales de los puntos a la recta.",
                note: "Por eso se llama de mínimos cuadrados.",
              },
            ],
            result: { say: "Es la recta que usamos para estimar y cuando conocemos x." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "est-reg-pendiente",
            question: "¿Por qué la pendiente es la covarianza entre la varianza de x?",
            steps: [
              { say: "Vemos que la covarianza mide cuánto varía y junto con x." },
              { say: "Dividimos entre lo que varía x por sí sola: así sabemos cuánto sube y por cada unidad que sube x." },
              { say: "Sustituimos los valores de antes.", tex: String.raw`m = \frac{2}{1{,}25} = 1{,}6` },
            ],
            result: { say: "Es lo que sube y, de media, por cada unidad de x.", tex: String.raw`m = \frac{\sigma_{xy}}{\sigma_x^2}` },
          },
          {
            id: "est-reg-varianza-no-desv",
            question: "¿Por qué abajo va la varianza y no la desviación típica?",
            steps: [
              { say: "Usamos la varianza, que es la desviación típica al cuadrado.", tex: String.raw`\sigma_x^2 = 1{,}25 \qquad \sigma_x \approx 1{,}118` },
              { say: "Comprobamos que con 1,118 abajo saldría 1,79, una pendiente que se aleja de los puntos.", tex: String.raw`\frac{2}{1{,}118} \approx 1{,}79` },
            ],
            result: { say: "La fórmula lleva la varianza de x: 1,25, sin raíz." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est-reg-punto-medias",
            question: "¿Por qué la recta pasa por el punto de las medias?",
            steps: [
              { say: "Pensamos en el punto (2,5; 4,5): es el centro de gravedad de la nube." },
              { say: "Sabemos que la recta de mínimos cuadrados siempre pasa por él; con su pendiente ya queda fija." },
              { say: "Escribimos la recta en forma punto-pendiente.", tex: String.raw`y - \bar{y} = m\,(x - \bar{x})` },
            ],
            result: { say: "Siempre pasa por el centro de la nube, y con un punto y la pendiente basta.", tex: String.raw`y - 4{,}5 = 1{,}6\,(x - 2{,}5)` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "est-reg-despejar",
            question: "¿Cómo se despeja?",
            steps: [
              { say: "Quitamos el paréntesis.", tex: String.raw`y - 4{,}5 = 1{,}6x - 4` },
              { say: "Sumamos 4,5 a los dos lados.", tex: String.raw`y = 1{,}6x - 4 + 4{,}5 = 1{,}6x + 0{,}5` },
            ],
            result: { say: "Nos queda la recta en forma explícita.", tex: String.raw`y = 1{,}6x + 0{,}5` },
          },
          {
            id: "est-reg-comprobar",
            question: "¿Cómo compruebo que la recta se ajusta?",
            steps: [
              { say: "Sustituimos los valores de x de la tabla.", tex: String.raw`x = 1 \to 2{,}1 \qquad x = 2 \to 3{,}7` },
              { say: "Seguimos con los otros dos.", tex: String.raw`x = 3 \to 5{,}3 \qquad x = 4 \to 6{,}9` },
              { say: "Comparamos con los datos reales, 2, 4, 5 y 7: se quedan muy cerca." },
            ],
            result: { say: "Los valores de la recta apenas se separan unas décimas de los datos." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "est-reg-x-sobre-y",
            question: "¿Y si quisiera estimar x a partir de y?",
            steps: [
              { say: "Usamos otra recta, la de x sobre y, que divide entre la varianza de y.", tex: String.raw`\frac{\sigma_{xy}}{\sigma_y^2} = \frac{2}{3{,}25} \approx 0{,}615` },
              { say: "Notamos que las dos rectas solo coinciden si la correlación es perfecta." },
            ],
            result: { say: "Hay dos rectas de regresión; para estimar x se usa la de x sobre y." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-estadistica-estimar",
    setId: "e1b-estadistica",
    index: 8,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "est-est-fiable",
            question: "¿Qué quiere decir que una estimación sea fiable?",
            steps: [
              { say: "Nos preguntamos si el valor real se parecerá al que da la recta." },
              { say: "Miramos dos cosas: lo fuerte que es la correlación y si el valor de x está dentro del rango de los datos." },
            ],
            result: { say: "Fiable si la correlación es alta y no nos salimos de los datos." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "est-est-cuenta",
            question: "¿Cómo sale 10,1?",
            steps: [
              { say: "Multiplicamos 1,6 por 6.", tex: String.raw`1{,}6 \cdot 6 = 9{,}6` },
              { say: "Sumamos la ordenada en el origen.", tex: String.raw`9{,}6 + 0{,}5 = 10{,}1` },
            ],
            result: { say: "Sustituimos x = 6 en la recta.", tex: String.raw`\hat{y}(6) = 10{,}1` },
          },
          {
            id: "est-est-sombrero",
            question: "¿Qué significa el gorrito sobre la y?",
            steps: [
              { say: "Ponemos el gorrito para distinguir el valor estimado por la recta de un valor real medido." },
            ],
            result: { say: "La y con gorrito es el valor que predice la recta, no un dato observado." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "est-est-alta",
            question: "¿Por qué una correlación alta da confianza?",
            steps: [
              { say: "Recordamos que r vale unos 0,992: los puntos están casi sobre la recta." },
              { say: "Deducimos que, dentro de los datos, la recta acierta con errores de décimas." },
              { say: "Comparamos: si r fuera 0,3, la nube sería ancha y la predicción podría fallar por mucho." },
            ],
            result: { say: "Con r cerca de 1, los datos siguen la recta de cerca y la predicción es buena." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "est-est-extrapolar",
            question: "¿Por qué importa que 6 esté fuera de los datos?",
            steps: [
              { say: "Vemos que solo sabemos cómo se comportan los datos entre x = 1 y x = 4." },
              { say: "Suponemos que la tendencia sigue igual más allá, pero no lo hemos comprobado: eso es extrapolar." },
              {
                say: "Pensamos en las horas de estudio: si y fuera una nota sobre 10, la recta ya daría más de 10, algo imposible.",
                tex: String.raw`\hat{y}(6) = 10{,}1`,
              },
            ],
            result: { say: "Fuera del rango de los datos la recta puede dejar de valer: se usa con cautela." },
          },
          {
            id: "est-est-interpolar",
            question: "¿Y si estimara para x = 3,5?",
            steps: [
              { say: "Sustituimos un valor que sí está dentro del rango.", tex: String.raw`1{,}6 \cdot 3{,}5 + 0{,}5 = 6{,}1` },
              { say: "Lo llamamos interpolar: con una correlación tan alta, es una estimación fiable." },
            ],
            result: { say: "Dentro del rango, la estimación es mucho más segura.", tex: String.raw`\hat{y}(3{,}5) = 6{,}1` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "est-est-resumen",
            question: "Entonces, ¿me fío o no?",
            steps: [
              { say: "Damos el valor, 10,1, porque la recta es muy buena." },
              { say: "Añadimos la advertencia: al salirnos de los datos, el valor real podría ser distinto." },
            ],
            result: { say: "Es una buena estimación, pero con reservas por estar fuera del rango." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-estadistica-hermanos",
    setId: "e1b-estadistica",
    index: 2,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "esb1-hermanos-1a",
            question: "¿Por qué multiplicar?",
            steps: [
              { say: "Contamos cada valor tantas veces como aparece: 10 alumnos con 1 hermano suman 10." },
            ],
            result: { say: "21 hermanos en total." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "esb1-hermanos-2a",
            question: "¿Por qué 16?",
            steps: [
              { say: "Calculamos 2² · 4: el cuadrado del valor por su frecuencia." },
            ],
            result: { say: "Suma 35." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "esb1-hermanos-3a",
            question: "¿Qué significa 0,80?",
            steps: [
              { say: "Interpretamos: los datos se separan de la media, de forma típica, menos de un hermano." },
            ],
            result: { say: "Poca dispersión." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-estadistica-regresion",
    setId: "e1b-estadistica",
    index: 5,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "esb1-regresion-1a",
            question: "¿Cómo salen las medias?",
            steps: [
              { say: "Sumamos 1 + 2 + 3 + 4 + 5 = 15 y 50 + 44 + 40 + 34 + 32 = 200, y dividimos entre 5." },
            ],
            result: { say: "3 y 40." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "esb1-regresion-2a",
            question: "¿Qué son esos productos?",
            steps: [
              { say: "Restamos la media a cada dato y multiplicamos x por y: si la mayoría salen negativos, la relación es decreciente." },
            ],
            result: { say: "−9,2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "esb1-regresion-3a",
            question: "¿Qué significa −4,6?",
            steps: [
              { say: "Interpretamos: cada euro más de precio vende unas 4,6 unidades menos." },
            ],
            result: { say: "Pendiente negativa." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "esb1-regresion-4a",
            question: "¿Puedo estimar a 10 €?",
            steps: [
              { say: "Comprobamos que 10 € queda muy fuera de los datos: la estimación no sería fiable." },
            ],
            result: { say: "Solo cerca de los datos." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-estadistica-correlacion",
    setId: "e1b-estadistica",
    index: 6,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "esb1-correlacion-1a",
            question: "¿Por qué 2?",
            steps: [
              { say: "Calculamos la varianza de 1, 2, 3, 4, 5: los cuadrados de las desviaciones, 4, 1, 0, 1, 4, entre 5." },
            ],
            result: { say: "Raíz de 2." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "esb1-correlacion-2a",
            question: "¿De dónde sale 100?",
            steps: [
              { say: "Restamos la media 40 a cada venta: 10, 4, 0, −6 y −8, y los elevamos al cuadrado." },
            ],
            result: { say: "43,2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "esb1-correlacion-3a",
            question: "¿Qué dice −0,99?",
            steps: [
              { say: "Comparamos con −1: los puntos están casi en una recta que baja." },
            ],
            result: { say: "Las estimaciones son fiables." },
          },
        ],
      },
    ],
  },
];

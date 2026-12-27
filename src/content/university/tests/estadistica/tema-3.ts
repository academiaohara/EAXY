import type { TestQuestion } from "../types";

/** Estadística; Tema 3 (variables aleatorias y distribuciones): preguntas de test. */
const r = String.raw;

export const TEMA_3: TestQuestion[] = [
  {
    id: "est3-esperanza", lesson: "variable-discreta",
    q: "Un sorteo da 100 € con probabilidad 0,1, 10 € con probabilidad 0,2 y nada en el resto de los casos. ¿Cuánto vale el premio esperado?",
    options: ["36,67 €", "12 €", "110 €", "4 €"], answer: 1,
    steps: [
      { say: "La probabilidad de no ganar nada completa hasta 1:", tex: r`1 - 0{,}1 - 0{,}2 = 0{,}7` },
      { say: "Cada premio se multiplica por su probabilidad:", tex: r`100 \cdot 0{,}1 + 10 \cdot 0{,}2 + 0 \cdot 0{,}7 = 12` },
    ],
  },
  {
    id: "est3-imposible", lesson: "variable-discreta",
    q: "¿Qué resultado es imposible en cualquier variable aleatoria?",
    options: ["Una media negativa", "Una desviación mayor que la media", "Una media que no es un valor de la variable", "Una varianza negativa"], answer: 3,
    steps: [
      { say: "La varianza promedia distancias al cuadrado:", tex: r`\sigma^2 = E\left[(X - \mu)^2\right]` },
      { say: "Un cuadrado nunca es negativo, y su promedio tampoco:", tex: r`(X - \mu)^2 \ge 0` },
    ],
  },
  {
    id: "est3-puntos", lesson: "densidad-distribucion",
    q: "¿Por qué una variable continua no se describe con la probabilidad de cada valor?",
    options: ["Porque esas probabilidades suman más de 1", "Porque todas esas probabilidades son 0", "Porque sus valores no se pueden medir", "Porque algunas serían negativas"], answer: 1,
    steps: [
      { say: "La probabilidad de un tramo es un área:", tex: r`P(a \le X \le b) = \int_a^b f(x)\, dx` },
      { say: "Un solo valor es un tramo sin anchura:", tex: r`P(X = a) = \int_a^a f(x)\, dx = 0` },
    ],
  },
  {
    id: "est3-constante", lesson: "densidad-distribucion",
    q: "¿Qué valor de $k$ hace que $f(x) = kx + 0{,}5$, entre 0 y 1, sea una densidad?",
    options: ["$k = 0{,}5$", "$k = 2$", "$k = 1$", "Ninguno: falta un dato"], answer: 2,
    steps: [
      { say: "El área entre 0 y 1 tiene que valer 1:", tex: r`\int_0^1 (kx + 0{,}5)\, dx = \dfrac{k}{2} + 0{,}5 = 1` },
      { say: "Se despeja la constante y se comprueba el signo:", tex: r`k = 1 \Rightarrow f(x) = x + 0{,}5 > 0` },
    ],
  },
  {
    id: "est3-menor-igual", lesson: "densidad-distribucion",
    q: "Una variable cumple $P(X \\ge k) = P(X > k)$ para cualquier número $k$. ¿Qué se puede afirmar?",
    options: ["Es continua", "Es discreta", "Es simétrica", "Es normal"], answer: 0,
    steps: [
      { say: "Las dos probabilidades se diferencian solo en el valor k:", tex: r`P(X \ge k) - P(X > k) = P(X = k)` },
      { say: "Ningún valor suelto tiene probabilidad:", tex: r`P(X = k) = 0` },
    ],
  },
  {
    id: "est3-acumulada", lesson: "densidad-distribucion",
    q: "¿Qué propiedad puede faltarle a una función de distribución $F(x)$?",
    options: ["No bajar nunca", "Estar entre 0 y 1", "Acercarse a 1 cuando x crece", "Ser continua"], answer: 3,
    steps: [
      { say: "F acumula probabilidad, así que sube o se queda igual, siempre entre 0 y 1:", tex: r`F(x) = P(X \le x)` },
      { say: "En una variable discreta sube a saltos:", tex: r`F(0) = 0{,}4; \quad F(1) = 0{,}75` },
    ],
  },
  {
    id: "est3-monedas", lesson: "binomial",
    q: "Se lanza 10 veces una moneda equilibrada y se cuentan las caras. ¿Qué distribución sigue ese número?",
    options: ["Poisson de media 10", "Exponencial de media 5", "Binomial con $n = 10$ y $p = 0{,}5$", "Binomial con $n = 5$ y $p = 0{,}1$"], answer: 2,
    steps: [
      { say: "Son pruebas iguales e independientes, con dos resultados:", tex: r`n = 10` },
      { say: "Se cuenta cuántas veces sale cara, siempre con la misma probabilidad:", tex: r`p = 0{,}5` },
    ],
  },
  {
    id: "est3-al-menos", lesson: "binomial",
    q: "Cada pieza es defectuosa con probabilidad 0,2, sin influir en las demás. Se revisan 3. ¿Qué probabilidad hay de encontrar al menos una defectuosa?",
    options: ["0,488", "0,6", "0,384", "0,512"], answer: 0,
    steps: [
      { say: "Lo contrario de «al menos una» es ninguna:", tex: r`P(X = 0) = 0{,}8^3 = 0{,}512` },
      { say: "Se resta a 1:", tex: r`P(X \ge 1) = 1 - 0{,}512 = 0{,}488` },
    ],
  },
  {
    id: "est3-tipificar", lesson: "normal-tipificacion",
    q: "X es normal de media 2 y desviación típica 3. ¿Cómo se convierte en una normal de media 0 y desviación 1?",
    options: ["Se resta 3 y se divide entre 2", "Se resta 2 y se divide entre 9", "Se suma 2 y se multiplica por 3", "Se resta 2 y se divide entre 3"], answer: 3,
    steps: [
      { say: "Restar la media lleva el centro a 0:", tex: r`E(X - 2) = 0` },
      { say: "Dividir entre la desviación la deja en 1:", tex: r`z = \dfrac{x - 2}{3}` },
    ],
  },
  {
    id: "est3-simetria", lesson: "normal-tipificacion",
    q: "Solo se conoce $P(Z \\le 2)$ en la normal de media 0 y desviación 1. ¿Cómo se obtiene $P(Z \\le -2)$?",
    options: ["$-P(Z \\le 2)$", "$1 - P(Z \\le 2)$", "$P(Z \\le 2)$", "$P(Z \\le 2) - 0{,}5$"], answer: 1,
    steps: [
      { say: "La curva es simétrica: las dos colas miden lo mismo.", tex: r`P(Z \le -2) = P(Z > 2)` },
      { say: "La cola derecha es lo que falta hasta 1:", tex: r`P(Z > 2) = 1 - P(Z \le 2)` },
    ],
  },
  {
    id: "est3-lineal", lesson: "combinacion-lineal-tcl",
    q: "X es normal de media 10 y desviación típica 2. ¿Qué distribución tiene $Y = 20 - 2X$?",
    options: ["Normal de media 0 y desviación 4", "Normal de media 0 y desviación $-4$", "Normal de media 0 y desviación 24", "Normal de media 40 y desviación 4"], answer: 0,
    steps: [
      { say: "La media sigue la misma cuenta que la variable:", tex: r`E(Y) = 20 - 2 \cdot 10 = 0` },
      { say: "La desviación se multiplica por el valor absoluto de −2, que es 2, y el 20 no cuenta:", tex: r`\sigma_Y = 2 \cdot 2 = 4` },
    ],
  },
  {
    id: "est3-tcl", lesson: "combinacion-lineal-tcl",
    q: "Se suman 50 variables discretas, independientes y con la misma distribución. ¿Qué dice el teorema central del límite sobre la suma?",
    options: ["Nada: exige variables continuas", "Que tiene la misma distribución que cada una", "Que es aproximadamente normal", "Que su desviación es la de una sola variable"], answer: 2,
    steps: [
      { say: "El teorema pide independencia, la misma distribución y muchos sumandos:", tex: r`50 \ge 30` },
      { say: "No importa cómo sea la variable de partida, discreta o continua:", tex: r`S \approx N(n\mu;\, \sigma\sqrt{n})` },
    ],
  },
  {
    id: "est3-entre", lesson: "exponencial",
    q: "X es exponencial de media 4. ¿Cuánto vale $P(3 \\le X \\le 7)$?",
    options: ["0,8262", "0,2986", "0,4724", "0,0000"], answer: 1,
    steps: [
      { say: "El parámetro es la inversa de la media:", tex: r`\lambda = \dfrac{1}{4} = 0{,}25` },
      { say: "Se resta lo que pasa de 7 a lo que pasa de 3:", tex: r`e^{-0{,}75} - e^{-1{,}75} \approx 0{,}4724 - 0{,}1738 = 0{,}2986` },
    ],
  },
  {
    id: "est3-memoria", lesson: "exponencial",
    q: "El tiempo entre llamadas es exponencial de media 10 minutos. Ya han pasado 10 minutos sin ninguna. ¿Qué probabilidad hay de esperar más de otros 10?",
    options: ["0,1353", "0,5", "0,6321", "0,3679"], answer: 3,
    steps: [
      { say: "La exponencial no tiene memoria, así que lo ya esperado no cuenta:", tex: r`P(T > 20 \mid T > 10) = P(T > 10)` },
      { say: "Se calcula la cola derecha con media 10:", tex: r`e^{-10/10} = e^{-1} \approx 0{,}3679` },
    ],
  },
  {
    id: "est3-proceso", lesson: "poisson",
    q: "El número de averías por día de una red sigue una Poisson. ¿Qué distribución tiene el tiempo entre dos averías seguidas?",
    options: ["Exponencial", "Normal", "Binomial", "Poisson"], answer: 0,
    steps: [
      { say: "Que no haya averías en un tiempo t es una Poisson que vale 0:", tex: r`P(N = 0) = e^{-\lambda t}` },
      { say: "Eso es lo mismo que esperar más de t:", tex: r`P(T > t) = e^{-\lambda t}` },
    ],
  },
  {
    id: "est3-forma", lesson: "weibull",
    q: "La vida de una pieza sigue una Weibull de forma 0,8. ¿Qué le ocurre a su tasa de fallo con el tiempo?",
    options: ["Crece: la pieza se desgasta", "Es constante", "Baja: la pieza no se desgasta", "Vale siempre 0,8"], answer: 2,
    steps: [
      { say: "En la tasa de fallo, el tiempo lleva como exponente la forma menos 1:", tex: r`h(t) = \dfrac{k}{\lambda}\left(\dfrac{t}{\lambda}\right)^{k - 1}` },
      { say: "Con esta forma el exponente es negativo:", tex: r`k - 1 = -0{,}2 < 0` },
    ],
  },
];

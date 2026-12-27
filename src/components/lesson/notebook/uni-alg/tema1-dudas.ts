import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 7 lecciones del Tema 1 de Álgebra Lineal, una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];
const r = String.raw;

export const A01_DOUBTS: Pages = [
  [
    {
      id: "abs-negativo",
      label: "¿Por qué $|x| = -x$ si x es negativo? ¿No sale negativo?",
      message: "No: si x es negativo, −x es positivo. Por ejemplo, |−3| = −(−3) = 3.",
      detail: ["El signo menos de la definición está para cambiar el signo de los negativos, no para hacer negativo el resultado."],
    },
    {
      id: "triangular-igual",
      label: "¿Cuándo es igual $|x + y|$ que $|x| + |y|$?",
      message: "Cuando x e y tienen el mismo signo (o alguno es 0): entonces no se compensan.",
      detail: [r`Con signos distintos se restan: $|3 + (-5)| = 2$, mientras que $|3| + |-5| = 8$.`],
    },
  ],
  [
    {
      id: "distancia",
      label: "¿Por qué $|x - 3|$ es la distancia de x a 3?",
      message: "Porque la distancia entre dos números es lo que hay que recorrer de uno a otro, sin signo: la resta, en valor absoluto.",
      detail: ["Da igual el orden: |x − 3| = |3 − x|."],
    },
    {
      id: "abierto",
      label: "¿Por qué 2 y 4 no están en la solución?",
      message: "Porque en ellos |x − 3| vale justo 1, y la desigualdad pide menos que 1.",
      detail: [r`Con $\le$ sí entrarían y el intervalo sería cerrado, [2; 4].`],
    },
  ],
  [
    {
      id: "por-que-tramos",
      label: "¿Por qué se parte justo en −1 y en 4?",
      message: "Porque ahí cambian de signo lo de dentro de cada valor absoluto, y con él la expresión sin barras.",
      detail: ["Entre dos de esos puntos cada valor absoluto es siempre la misma expresión, x + 1 o −(x + 1)."],
    },
    {
      id: "vale-cinco",
      label: "¿Por qué en el tramo central vale siempre 5?",
      message: "Es la suma de las distancias de x a −1 y a 4: si x está entre los dos, suman la distancia de −1 a 4.",
      detail: [r`Algebraicamente: $(x + 1) + (4 - x) = 5$, la x se va.`],
    },
  ],
  [
    {
      id: "signo-tramo",
      label: "¿Cómo sé el signo de $x + 1$ en cada tramo?",
      message: "Probamos con un número cualquiera del tramo: si x < −1, por ejemplo x = −2, x + 1 = −1 es negativo.",
      detail: ["El signo no cambia dentro del tramo, porque solo cambia al pasar por el cero."],
    },
    {
      id: "comprobar-tramo",
      label: "¿Hay que comprobar que la solución cae en su tramo?",
      message: "Sí: en el tramo x < −1 sale x < −2, que está dentro; si hubiera salido x < 3, solo valdría la parte x < −1.",
      detail: ["Cada tramo aporta la intersección de su solución con el propio tramo."],
    },
  ],
  [
    {
      id: "reto-curva",
      label: "¿Por qué la curva tiene un pico en x = 1?",
      message: "Porque ahí cambia la expresión: a la izquierda es x² + x − 1 y a la derecha x² − x + 1.",
      detail: ["Las dos valen 1 en x = 1, así que la curva no salta, pero cambia de inclinación."],
    },
  ],
];

export const A02_DOUBTS: Pages = [
  [
    {
      id: "i-cuadrado",
      label: "¿Cómo puede un número al cuadrado dar −1?",
      message: "Con el producto de pares: (0; 1)·(0; 1) = (0·0 − 1·1; 0·1 + 1·0) = (−1; 0), que es el real −1.",
      detail: ["En los reales no hay ninguno; los complejos amplían los reales precisamente para que lo haya."],
    },
    {
      id: "im-sin-i",
      label: "¿La parte imaginaria de 3 + 2i es 2 o 2i?",
      message: "Es 2: la parte imaginaria es un número real, el que multiplica a i.",
      detail: ["Por eso las dos partes de un complejo son reales y se dibujan como coordenadas."],
    },
  ],
  [
    {
      id: "producto-signo",
      label: "¿De dónde sale el $-bd$ de la parte real?",
      message: "De multiplicar bi por di: sale bd·i², y como i² = −1, queda −bd, que es real.",
      detail: ["Es la única diferencia con multiplicar binomios normales."],
    },
    {
      id: "z-conj-real",
      label: "¿Por qué $z\\overline{z}$ es real?",
      message: "Porque los términos con i se anulan: (a + bi)(a − bi) = a² − abi + abi − b²i² = a² + b².",
      detail: ["Es el cuadrado del módulo, la distancia al origen al cuadrado."],
    },
  ],
  [
    {
      id: "por-que-conjugado",
      label: "¿Por qué se multiplica por el conjugado y no por otra cosa?",
      message: "Porque es lo que convierte el denominador en un real: c² + d². Así se puede repartir entre la parte real y la imaginaria.",
      detail: ["Multiplicar arriba y abajo por lo mismo no cambia el cociente."],
    },
    {
      id: "resto-cuatro",
      label: "¿Por qué basta el resto de dividir entre 4?",
      message: "Porque i⁴ = 1: cada bloque de cuatro factores i vale 1 y no cambia nada.",
      detail: ["1023 = 4·255 + 3, así que i¹⁰²³ = (i⁴)²⁵⁵·i³ = −i."],
    },
  ],
  [
    {
      id: "operar-numerador",
      label: "¿Cómo sale $(12 + 6\\alpha) + (9 - 8\\alpha)i$?",
      message: "Multiplicamos término a término: 3·4 = 12, 3·3i = 9i, −2αi·4 = −8αi y −2αi·3i = −6αi² = 6α.",
      detail: ["Luego juntamos los términos sin i (12 + 6α) y los que llevan i (9 − 8α)."],
    },
  ],
  [
    {
      id: "reto-mover",
      label: "¿Por qué el producto se mueve más que w?",
      message: "Porque multiplicar por 1 + i estira por √2 y gira π/4: cada paso de w se convierte en un paso más largo y girado.",
      detail: ["Lo veremos con detalle en la lección 4, con la forma exponencial."],
    },
  ],
];

export const A03_DOUBTS: Pages = [
  [
    {
      id: "modulo-pitagoras",
      label: "¿Por qué el módulo es $\\sqrt{a^2 + b^2}$?",
      message: "Porque a y b son los catetos de un triángulo rectángulo cuya hipotenusa va del origen a z.",
      detail: ["Por Pitágoras, la hipotenusa al cuadrado es a² + b²."],
    },
    {
      id: "principal-pi",
      label: "¿Por qué (−π; π] y no [0; 2π)?",
      message: "Es un convenio: cada asignatura elige un tramo de anchura 2π. Aquí se toma (−π; π], con π incluido y −π fuera.",
      detail: ["Así el argumento principal de −1 es π, no −π."],
    },
  ],
  [
    {
      id: "arctg-cuadrante",
      label: "¿Por qué la arcotangente se equivoca en el segundo cuadrante?",
      message: "Porque solo da ángulos entre −π/2 y π/2, y b/a es el mismo para z y para −z.",
      detail: ["−1 + i y 1 − i dan los dos b/a = −1, pero están en cuadrantes opuestos."],
    },
    {
      id: "ejes",
      label: "¿Y si a = 0?",
      message: "Entonces z está en el eje imaginario: el argumento es π/2 si b > 0 y −π/2 si b < 0.",
      detail: ["No se puede dividir entre a, pero el dibujo lo dice directamente."],
    },
  ],
  [
    {
      id: "euler-por-que",
      label: "¿Por qué $e^{i\\theta}$ es $\\cos\\theta + i\\operatorname{sen}\\theta$?",
      message: "Se toma como definición de la exponencial con exponente imaginario, y cumple las reglas de las potencias: e^(iα)·e^(iβ) = e^(i(α + β)).",
      detail: ["Coincide con lo que dan las series de Taylor de eˣ, cos x y sen x."],
    },
    {
      id: "polar-notacion",
      label: "¿Qué significa $r_\\theta$?",
      message: "Es una abreviatura del complejo de módulo r y argumento θ: 2 con subíndice π/6 es √3 + i.",
      detail: ["Es la forma polar; la trigonométrica y la exponencial dicen lo mismo con más letras."],
    },
  ],
  [
    {
      id: "restar-pi",
      label: "¿Por qué se resta π y no se suma?",
      message: "Sumando π saldría 5π/4, que es el mismo punto pero fuera de (−π; π]. Restando queda −3π/4, dentro.",
      detail: ["Los dos son argumentos de z; el principal es el que cae en el intervalo."],
    },
  ],
  [
    {
      id: "reto-horario",
      label: "¿Un ángulo negativo se mide hacia abajo?",
      message: "Sí: los positivos van en sentido antihorario y los negativos en sentido horario, desde el semieje real positivo.",
      detail: ["−2π/3 son 120° hacia abajo: deja el punto en el tercer cuadrante."],
    },
  ],
];

export const A04_DOUBTS: Pages = [
  [
    {
      id: "suman-angulos",
      label: "¿Por qué los argumentos se suman?",
      message: "Por la regla de las potencias de igual base: e^(iα)·e^(iβ) = e^(i(α + β)).",
      detail: ["En trigonométrica sale lo mismo con las fórmulas del coseno y el seno de una suma."],
    },
    {
      id: "por-i",
      label: "¿Por qué multiplicar por i gira π/2?",
      message: "Porque i tiene módulo 1 y argumento π/2: no estira y suma π/2 al ángulo.",
      detail: ["Por ejemplo, i·(3 + i) = 3i + i² = −1 + 3i, que es 3 + i girado un cuarto de vuelta."],
    },
  ],
  [
    {
      id: "inverso-conjugado",
      label: "¿El inverso es el conjugado?",
      message: "Solo si |z| = 1. En general, 1/z es el conjugado dividido entre |z|².",
      detail: [r`$\frac{1}{z} = \frac{\overline{z}}{|z|^2}$: mismo ángulo que el conjugado, módulo $1/|z|$.`],
    },
  ],
  [
    {
      id: "espiral",
      label: "¿Por qué las potencias forman una espiral?",
      message: "Cada potencia gira lo mismo, θ, y multiplica el módulo por r: si r > 1 se alejan, si r < 1 se acercan.",
      detail: ["Con r = 1 se quedan en la circunferencia y solo giran."],
    },
  ],
  [
    {
      id: "w-cuarto",
      label: "¿Por qué el argumento de w es −π/3?",
      message: "w = 1 − √3 i tiene parte real positiva e imaginaria negativa: está en el cuarto cuadrante.",
      detail: ["arctg(−√3) = −π/3, que ya está en el cuarto cuadrante; no hay que corregir nada."],
    },
    {
      id: "pi-menos",
      label: "¿Cómo sale π − 2π/3?",
      message: "z⁴ tiene ángulo 4·π/4 = π y w² tiene 2·(−π/3) = −2π/3; al multiplicar se suman.",
      detail: ["π − 2π/3 = π/3, que ya está en (−π; π]."],
    },
  ],
  [
    {
      id: "reto-modulo",
      label: "¿Por qué w tiene que estar en la circunferencia de radio 1?",
      message: "Porque girar no cambia la longitud: el multiplicador tiene que tener módulo 1.",
      detail: ["Si w tuviera módulo 2, además de girar, duplicaría 3 + i."],
    },
  ],
];

export const A05_DOUBTS: Pages = [
  [
    {
      id: "por-que-2kpi",
      label: "¿Por qué se suma $2k\\pi$ antes de dividir?",
      message: "Porque θ y θ + 2π son el mismo ángulo para z, pero al dividir entre n dan ángulos distintos para w.",
      detail: ["Así aparecen las n raíces; sin las vueltas solo saldría una."],
    },
    {
      id: "k-n",
      label: "¿Por qué no se sigue con k = n?",
      message: "Porque con k = n el ángulo es θ/n + 2π: la misma raíz que con k = 0.",
      detail: ["A partir de ahí se repiten cada n."],
    },
  ],
  [
    {
      id: "suman-cero",
      label: "¿Por qué las raíces suman 0?",
      message: "Porque están repartidas por igual alrededor del origen: si las giras 2π/n, el conjunto no cambia, y su suma tampoco.",
      detail: ["Un número que no cambia al girarlo, sin ser una vuelta entera, solo puede ser 0."],
    },
  ],
  [
    {
      id: "opuesta",
      label: "¿Por qué las raíces cuadradas son opuestas?",
      message: "Con n = 2 se separan 2π/2 = π: media vuelta, que es cambiar de signo.",
      detail: ["Es lo mismo que en los reales: 3 y −3 son las raíces cuadradas de 9."],
    },
  ],
  [
    {
      id: "trece-doce",
      label: "¿Por qué 13π/12 no vale como argumento principal?",
      message: "Porque pasa de π. Restándole 2π queda −11π/12, que es el mismo ángulo dentro de (−π; π].",
      detail: ["La raíz es la misma; solo cambia cómo se escribe su ángulo."],
    },
  ],
  [
    {
      id: "reto-cualquiera",
      label: "¿Importa cuál de las tres raíces arrastro?",
      message: "No: las tres tienen módulo 2 y cualquiera de ellas, girada 2π/3, da las otras dos.",
      detail: ["Por eso el reto acepta π/6, 5π/6 o −π/2 como ángulo de w."],
    },
  ],
];

export const A06_DOUBTS: Pages = [
  [
    {
      id: "z-igual-conj",
      label: "¿Por qué ser real es ser igual al conjugado?",
      message: "El conjugado solo cambia el signo de la parte imaginaria: si es 0, no cambia nada.",
      detail: ["Y al revés: si b = −b, entonces b = 0."],
    },
    {
      id: "cero",
      label: "¿El 0 es real o imaginario puro?",
      message: "Las dos cosas: su parte real y su parte imaginaria valen 0.",
      detail: ["Por eso en los ejercicios se suele excluir aparte cuando estorba."],
    },
  ],
  [
    {
      id: "cociente-angulo",
      label: "¿Por qué el cociente es real si los vectores están alineados?",
      message: "Porque la diferencia de argumentos es 0 o π, y los complejos de argumento 0 o π están en el eje real.",
      detail: ["Con diferencia ±π/2 el cociente cae en el eje imaginario."],
    },
    {
      id: "tales",
      label: "¿Qué tiene que ver el teorema de Tales?",
      message: "Dice que un ángulo inscrito en una semicircunferencia es recto: desde cualquier punto de la circunferencia, el diámetro se ve a 90°.",
      detail: ["Aquí el diámetro va de −1 a 1, y por eso la condición es |z| = 1."],
    },
  ],
  [
    {
      id: "centro-signo",
      label: "¿Por qué el centro de $|z - 1 + i| = 2$ es 1 − i y no −1 + i?",
      message: "Porque z − 1 + i = z − (1 − i): la distancia se mide a 1 − i.",
      detail: ["Hay que escribirlo siempre como |z − c| para leer el centro."],
    },
  ],
  [
    {
      id: "y-no-cero",
      label: "¿Para qué sirve que y ≠ 0?",
      message: "Para poder dividir la condición 2(x + 1)y = 0 entre y. Si y fuera 0, z sería real y w valdría 1 para cualquier x.",
      detail: ["El enunciado lo pide para que la respuesta sea solo x = −1."],
    },
  ],
  [
    {
      id: "reto-perpendicular",
      label: "¿Cómo sé que el ángulo es recto sin medirlo?",
      message: "Dos vectores (a; b) y (c; d) son perpendiculares si ac + bd = 0. Aquí: 1·a + (−3)·2 = 0.",
      detail: ["Es la parte real de z₁ por el conjugado de z₂, la que hay que anular."],
    },
  ],
];

export const A07_DOUBTS: Pages = [
  [
    {
      id: "multiplicidad",
      label: "¿Qué quiere decir contar con multiplicidad?",
      message: "Que una raíz doble cuenta dos veces. (x − 1)² tiene grado 2 y una sola raíz, 1, que cuenta dos veces.",
      detail: ["Así el número de raíces siempre coincide con el grado."],
    },
  ],
  [
    {
      id: "conjugar-p",
      label: "¿Por qué al conjugar p(z) = 0 sale p(z̄) = 0?",
      message: "El conjugado de una suma y de un producto es la suma y el producto de los conjugados, y los coeficientes reales no cambian.",
      detail: ["El conjugado de 0 es 0, así que p(z̄) = 0."],
    },
    {
      id: "complejos-coef",
      label: "¿Y si los coeficientes no son reales?",
      message: "Entonces no hace falta: x − i tiene la raíz i y no la −i.",
      detail: ["La propiedad de las parejas solo vale con coeficientes reales."],
    },
  ],
  [
    {
      id: "bicuadrada",
      label: "¿Por qué t = −5 da raíces imaginarias?",
      message: "Porque x² = −5 no tiene solución real, y en los complejos sus soluciones son ±√5·i.",
      detail: ["Comprobación: (√5 i)² = 5i² = −5."],
    },
  ],
  [
    {
      id: "no-unico",
      label: "¿Por qué hay muchas respuestas?",
      message: "Porque solo se impone una condición, p(0) = −5, y hay dos datos libres: a y r. Cualquier pareja con a·r = 5 sirve.",
      detail: ["Por ejemplo, a = 5 y r = 1 da 5(x² + 1)(x − 1), que también vale."],
    },
  ],
  [
    {
      id: "reto-coef",
      label: "¿Cómo se ve en los coeficientes que falta la conjugada?",
      message: "Aparecen con parte imaginaria: el polinomio no es real hasta que 2 − i entra como raíz.",
      detail: ["Con 2 + i y 2 − i el factor x² − 4x + 5 es real, y por x + 3 sale x³ − x² − 7x + 15."],
    },
  ],
];

import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 2 (la integral), en el orden de `options`. */
export const OPCIONES_TEMA_2: Record<string, OptionWhy> = {
  "c2-primitiva": [
    null,
    "Pone el 4 como constante sin despejar: en x = 1 daría 1 − 2 + 4 = 3, no 4.",
    "Es la derivada de f más 4, no una primitiva.",
    "Con c = 3, en x = 1 daría 2.",
  ],
  "c2-cambio": [
    "Falta el 1/2: dt es 2x dx, no x dx.",
    null,
    "No resta el valor en el límite de abajo, e elevado a 0, que vale 1.",
    "Multiplica por 2 en vez de dividir: dx es dt entre 2x.",
  ],
  "c2-partes": [
    "Habría que integrar ln x para tener v, y la integral nueva sería peor.",
    "du sería (ln x + 1) dx y la integral nueva no es más sencilla que la de partida.",
    null,
    "Con u = 1, du = 0 y dv es la integral entera: no se avanza nada.",
  ],
  "c2-coseno-cuadrado": [
    "Es la integral de 1 en [0; π/2]: el coseno al cuadrado vale de media 1/2, no 1.",
    "Divide entre 2 una vez de más.",
    "Es el valor en un periodo entero, de 0 a 2π.",
    null,
  ],
  "c2-fracciones": [
    "Intercambia A y B: en x = 1 daría 1 por 2 = 2 a la derecha, y a la izquierda hay 4.",
    null,
    "Con B = −1, en x = −1 quedaría +2 a la derecha y −2 a la izquierda.",
    "Copia el 3 del numerador en A sin resolver: en x = 1 daría 6, no 4.",
  ],
  "c2-arcotangente": [
    "Su derivada es 2/(x² + 4): le falta el factor 1/2.",
    "Divide x entre 4, pero hay que dividir entre 2, que es la raíz de 4.",
    null,
    "El logaritmo sale cuando arriba está la derivada de abajo, 2x; aquí arriba hay un 1.",
  ],
  "c2-sumas": [
    "Está al revés: la superior usa el máximo de cada trozo y queda por encima.",
    "Al refinar, la superior baja o se queda y la inferior sube o se queda: la diferencia no crece.",
    "Solo pasa si f es constante; si crece, en cada trozo el máximo supera al mínimo.",
    null,
  ],
  "c2-integrable": [
    "Es continua en [0; 1], y toda continua en un intervalo cerrado es integrable.",
    null,
    "Un número finito de saltos no impide la integral si la función está acotada.",
    "Es continua en [0; 1]: es integrable.",
  ],
  "c2-promedio": [
    "Es la integral: falta dividir entre la longitud del intervalo, 2.",
    "Es el valor de f en 2, el máximo, no la media.",
    null,
    "Es la media de f(0) = 0 y f(2) = 12, que solo vale si f es lineal.",
  ],
  "c2-signo": [
    null,
    "El área no puede ser 0 si hay región: en el área las dos partes suman.",
    "La integral cuenta en negativo la parte de abajo del eje, que anula la de arriba.",
    "Es la integral solo en [0; 1]; en [−1; 1] la parte negativa la compensa.",
  ],
  "c2-fundamental": [
    "Falta la regla de la cadena: el límite de arriba es x³, no x.",
    "Integra el coseno en vez de evaluarlo: el teorema fundamental no vuelve a integrar.",
    "Es F(x), la integral calculada, no su derivada.",
    null,
  ],
  "c2-barrow": [
    "Que la primitiva dé un valor negativo no impide nada: Barrow solo resta sus valores.",
    null,
    "Con límites simétricos Barrow funciona igual si la función es continua.",
    "La paridad solo permite calcular el doble de una mitad; no es lo que falla.",
  ],
  "c2-alfa": [
    "Es el caso de (0; 1], cerca de una asíntota; hasta el infinito es al revés.",
    null,
    "Con α = 1 la primitiva es ln t, que crece sin límite.",
    "Con α entre 0 y 1, la potencia de t crece y la integral diverge.",
  ],
  "c2-comparacion": [
    "Resta mal los grados: arriba 1/2 y abajo 2 dan 3/2, no 1/2.",
    "La conclusión es buena, pero el cociente con 1/x² tiende a infinito y con ese límite el criterio no decide.",
    null,
    "Compara con una diferencia de grados 1, pero la diferencia es 3/2.",
  ],
  "c2-segunda": [
    "Divide entre 3/2 en vez de multiplicar: la primitiva es x elevado a 2/3 entre 2/3.",
    "Integra como si el exponente fuera −2/3, que daría 3 por la raíz cúbica de x.",
    "No sale de la primitiva: la potencia nueva es 2/3 y se divide entre 2/3.",
    null,
  ],
  "c2-gamma": [
    null,
    "Es 4!, que corresponde a la de 5: la función está desplazada una unidad respecto del factorial.",
    "No es el argumento: hay que bajar con la propiedad hasta 1.",
    "Multiplica 4 por 3; hay que empezar en 3 y bajar hasta 1.",
  ],
  "c2-area": [
    "Es el área bajo la parábola sola: falta restarla del área bajo la recta.",
    "Es el área bajo la recta sola: falta quitarle la de la parábola.",
    "Suma las dos áreas en vez de restarlas.",
    null,
  ],
  "c2-cono": [
    "Es el cilindro de radio 3 y altura 3; el cono es un tercio.",
    "Integra x en vez de x²: el disco tiene área π por el radio al cuadrado.",
    null,
    "Divide 27 entre 9 en vez de entre 3.",
  ],
  "c2-tubos": [
    null,
    "Son los discos de un giro alrededor de OX.",
    "Falta el radio x: la longitud del tubo es 2π por el radio.",
    "Pone el radio al cuadrado y quita el 2: mezcla discos y tubos.",
  ],
};

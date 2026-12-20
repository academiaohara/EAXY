import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 3 (sucesiones y series), en el orden de `options`. */
export const OPCIONES_TEMA_3: Record<string, OptionWhy> = {
  "c3-limite-def": [
    "Con n₀ = 19 entra el término 20, que está justo a 0,05: no es menor que 0,05.",
    null,
    "También vale, pero no es el menor: con 20 ya se cumple.",
    "Saldría con ε = 0,2; con 0,05 hace falta n > 20.",
  ],
  "c3-oscilante": [
    "Solo los términos pares se acercan a 1; los impares van a −1.",
    "El valor absoluto tiende a 1, no a 0: los términos no se acercan a 0.",
    null,
    "Los términos están entre −1 y 1: no crecen sin límite.",
  ],
  "c3-monotona": [
    null,
    "5 es una cota, no tiene por qué ser la menor: 2 − 1/n está acotada por 5 y tiende a 2.",
    "Una monótona no oscila: va siempre en el mismo sentido.",
    "Está acotada por 5: no puede crecer sin límite.",
  ],
  "c3-recurrente": [
    "Es el primer término; la sucesión crece desde él, porque a₂ = √3.",
    "Es 3 al cuadrado: confunde l con l².",
    "Es la otra solución de l² = 3l, pero los términos crecen desde 1 y no se acercan a 0.",
    null,
  ],
  "c3-numero-e": [
    "Multiplica por 2n en vez de dividir: el exponente de e es n entre 2n.",
    null,
    "La base tiende a 1, pero el exponente crece: es una indeterminación, no 1.",
    "Sería con 1/n dentro; con 1/(2n) el exponente es 1/2.",
  ],
  "c3-stolz": [
    "Supone que la suma de arriba crece como n², pero crece como la mitad de n².",
    "Es el límite de la suma de los cuadrados entre n³; aquí se suman 1, 2, …, n, que crece como n²/2.",
    null,
    "Invierte el cociente: el 2n − 1 va abajo.",
  ],
  "c3-condicion": [
    "La armónica tiene término que tiende a 0 y diverge.",
    "Que el término tienda a 0 no hace que la suma sea 0: la de 1/2 elevado a n desde 1 suma 1.",
    "La de 1/n² tiene término que tiende a 0 y converge.",
    null,
  ],
  "c3-geometrica": [
    null,
    "Es la suma desde n = 0: falta quitar 1 y 1/3.",
    "Es la suma desde n = 1: falta quitar el término 1/3.",
    "Es solo el primer término.",
  ],
  "c3-armonica": [
    "Con p entre 0 y 1 los términos bajan demasiado despacio: diverge.",
    "Con p = 1 es la armónica, que diverge.",
    null,
    "Con p < 1 los términos son mayores que los de la armónica: diverge.",
  ],
  "c3-comparacion": [
    "Resta mal los grados: 2 − 1/2 es 3/2, no 1/2.",
    null,
    "La diferencia de grados es 3/2, no 1.",
    "Suma los grados en vez de restarlos; además, con esa serie el cociente tiende a infinito.",
  ],
  "c3-cociente": [
    "Se queda con el 2 y olvida dividir entre n + 1, que sale del factorial.",
    "El n + 1 del factorial hace que el cociente tienda a 0, no a 1.",
    "No sale de ninguna simplificación: el factorial deja n + 1 abajo.",
    null,
  ],
  "c3-raiz": [
    null,
    "Invierte la base: el límite es 2 entre 1, no 1 entre 2.",
    "Los grados son iguales, pero los coeficientes son 2 y 1: el límite es 2.",
    "La base no tiende a 0: tiende a 2.",
  ],
  "c3-leibniz": [
    "Sus valores absolutos forman la armónica, que diverge.",
    "Los signos alternos se compensan: con signos sí converge.",
    null,
    "Las sumas parciales se encierran alrededor de −ln 2: tienen límite.",
  ],
  "c3-error": [
    null,
    "Olvida el cuadrado: se pide (n + 1)² > 100, no n + 1 > 100.",
    "Con 9 términos la cota es 1/100, que no es menor que 0,01.",
    "También vale, pero no es el mínimo.",
  ],
  "c3-radio": [
    "Es L, no su inverso.",
    "Es el límite de la raíz de n sola; falta el 1/5.",
    null,
    "Es el cuadrado del radio.",
  ],
  "c3-extremos": [
    "Está al revés: en x = 1 es la armónica, que diverge, y en x = −1 converge.",
    null,
    "Falta el extremo x = −1, donde converge por Leibniz.",
    "En x = 1 la serie es la armónica, que diverge.",
  ],
  "c3-coeficiente": [
    "Falta dividir entre 3!, que sale al derivar x³ tres veces.",
    "Divide entre 3 en vez de entre 3! = 6.",
    "Usa el valor de f en 0, que es a₀, no la tercera derivada.",
    null,
  ],
  "c3-desarrollo": [
    "Es el desarrollo de 1/(1 − x²): falta el signo alterno.",
    "Es el de 1/(1 + x): falta cambiar x por x².",
    null,
    "Es el desarrollo de su primitiva, la arcotangente.",
  ],
  "c3-exponencial": [
    "Es el intervalo de la geométrica; con el factorial abajo, el radio es infinito.",
    "Con el factorial abajo el radio es infinito: no se para en 1.",
    null,
    "También coincide para x negativo.",
  ],
};

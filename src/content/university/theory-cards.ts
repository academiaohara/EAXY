/**
 * Preguntas de teoría que el examen pide contestar por escrito: se repasan en lista o en tarjetas, no se corrigen.
 * Clave: «asignatura/tema».
 */
export type TheoryCard = { question: string; points: string[] };

export const UNIVERSITY_THEORY_CARDS: Record<string, TheoryCard[]> = {
  "estadistica/tema-3": [
    {
      question: "¿Qué es la función de densidad de una variable aleatoria continua?",
      points: [
        "Es una función f que describe cómo se reparte la probabilidad entre los valores de la variable.",
        "Nunca es negativa: f(x) ≥ 0 para todo x.",
        "El área total bajo su gráfica vale 1.",
        "La probabilidad de caer entre a y b es el área bajo f entre a y b.",
        "Su valor en un punto no es una probabilidad: un valor exacto tiene probabilidad 0.",
      ],
    },
  ],
  "estadistica/tema-6": [
    {
      question: "¿Qué es la regresión?",
      points: [
        "Es la técnica que describe con una función cómo cambia en promedio una variable Y según el valor de otra variable X.",
        "X es la variable explicativa e Y la variable respuesta.",
        "En la regresión lineal simple el modelo es y = a + bx más un error aleatorio.",
        "Los coeficientes se eligen por mínimos cuadrados: hacen mínima la suma de los residuos al cuadrado.",
        "Sirve para explicar la relación y para predecir Y dentro del intervalo de X observado.",
      ],
    },
  ],
};

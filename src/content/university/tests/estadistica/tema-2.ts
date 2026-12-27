import type { TestQuestion } from "../types";

const r = String.raw;
const SUC = "sucesos-union-interseccion";
const CON = "probabilidad-condicionada";
const IND = "independencia";
const BAY = "probabilidad-total-bayes";
/** [id, lección, pregunta, opciones, correcta, pasos] */
type Q = [string, string, string, TestQuestion["options"], TestQuestion["answer"], [string, string?][]];

const PREGUNTAS: Q[] = [
  ["contrario", SUC, "Se revisan tres piezas. ¿Cuál es el contrario de «al menos una es defectuosa»?",
    ["Todas son defectuosas", "Ninguna es defectuosa", "Como mucho una es defectuosa", "Exactamente una es defectuosa"], 1,
    [["El contrario reúne los casos en que la frase es falsa."], ["Es falsa solo si no hay ninguna defectuosa."]]],
  ["union", SUC, "Dados dos sucesos cualesquiera, ¿qué expresión da siempre $P(A \\cup B)$?",
    ["$P(A) + P(B)$", "$P(A) \\cdot P(B)$", "$P(A) + P(B) - P(A \\cap B)$", "$1 - P(A \\cap B)$"], 2,
    [["Al sumar las dos probabilidades se cuenta dos veces el trozo común."], ["Se resta una vez:", r`P(A) + P(B) - P(A \cap B)`]]],
  ["ninguno", SUC, "Si $P(A) = 0{,}5$, $P(B) = 0{,}4$ y $P(A \\cap B) = 0{,}2$, ¿cuál es la probabilidad de que no ocurra ninguno?",
    ["0,1", "0,3", "0,8", "0,7"], 1,
    [["Se calcula la unión:", r`0{,}5 + 0{,}4 - 0{,}2 = 0{,}7`], ["Ninguno es su contrario:", r`1 - 0{,}7 = 0{,}3`]]],
  ["rock", CON, "Sea A «prefiere el rock» y B «es hombre». ¿Qué representa el 0,5 en «la mitad de los hombres prefiere el rock»?",
    ["$P(A)$", "$P(A \\cap B)$", "$P(B \\mid A)$", "$P(A \\mid B)$"], 3,
    [["La proporción se calcula solo entre los hombres: eso es lo que se sabe."], ["Se pregunta, dentro de ellos, por el rock:", r`P(A \mid B) = 0{,}5`]]],
  ["complemento", CON, "Para $P(B) > 0$, ¿cuál de estas igualdades se cumple siempre?",
    ["$P(A \\mid B) = P(B \\mid A)$", "$P(A \\mid B) + P(A \\mid \\overline{B}) = 1$", "$P(A \\mid B) + P(\\overline{A} \\mid B) = 1$", "$P(A \\mid B) = P(A) \\cdot P(B)$"], 2,
    [["Sabido B, o bien ocurre A o bien no ocurre: son contrarios dentro de B."], ["Por eso suman uno:", r`P(A \mid B) + P(\overline{A} \mid B) = 1`]]],
  ["calculo", CON, "Si $P(B) = 0{,}4$ y $P(A \\cap B) = 0{,}1$, ¿cuánto vale $P(A \\mid B)$?",
    ["0,25", "0,04", "0,5", "0,3"], 0,
    [["Se divide la intersección entre lo que se sabe:", r`P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}`], ["Con los datos:", r`\dfrac{0{,}1}{0{,}4} = 0{,}25`]]],
  ["indep-cond", IND, "Si A y B son independientes, con $0 < P(B) < 1$, ¿qué se cumple?",
    ["$P(A \\mid B) = P(B \\mid A)$", "$P(A \\mid B) = P(A \\mid \\overline{B})$", "$P(A \\cap B) = 0$", "$P(A) + P(B) = 1$"], 1,
    [["Saber si ha ocurrido B no cambia la probabilidad de A."], ["Así que las dos condicionadas valen lo mismo:", r`P(A \mid B) = P(A) = P(A \mid \overline{B})`]]],
  ["union-indep", IND, "A y B son independientes, con $P(A) = 0{,}4$ y $P(B) = 0{,}3$. ¿Cuánto vale $P(A \\cup B)$?",
    ["0,70", "0,12", "0,46", "0,58"], 3,
    [["Por ser independientes, la intersección es el producto:", r`0{,}4 \cdot 0{,}3 = 0{,}12`], ["Se aplica la fórmula de la unión:", r`0{,}4 + 0{,}3 - 0{,}12 = 0{,}58`]]],
  ["union-cotas", IND, "$P(A) = 0{,}4$ y $P(B) = 0{,}3$, y no se sabe si son independientes. ¿Qué se puede asegurar de $P(A \\cup B)$?",
    ["Está entre 0,4 y 0,7", "Vale 0,58 en todo caso", "Vale 0,7 en todo caso", "Está entre 0,3 y 0,4"], 0,
    [["La unión contiene a A, así que no baja de 0,4."], ["Lo máximo se da si no se solapan:", r`0{,}4 + 0{,}3 = 0{,}7`]]],
  ["contrarios", IND, "Si A y B son independientes, ¿qué ocurre con sus contrarios?",
    ["Son incompatibles entre sí", "Son siempre dependientes", "También son independientes", "Sus probabilidades suman uno"], 2,
    [["La probabilidad de que no ocurra ninguno se puede desarrollar:", r`1 - P(A) - P(B) + P(A) P(B)`], ["Se factoriza en el producto de los contrarios:", r`(1 - P(A))(1 - P(B))`]]],
  ["tres", IND, "Tres sucesos son independientes dos a dos. ¿Son necesariamente independientes los tres?",
    ["Sí, por definición", "No, falta el producto de los tres", "Sí, si son equiprobables", "No, salvo que sean incompatibles"], 1,
    [["La independencia mutua exige además que se cumpla:", r`P(A \cap B \cap C) = P(A) P(B) P(C)`], ["Las tres condiciones de dos en dos no garantizan esa cuarta."]]],
  ["total", BAY, "¿Qué expresión es la probabilidad total de B?",
    ["$P(B \\mid A) + P(B \\mid \\overline{A})$", "$P(A \\mid B) P(B) + P(A \\mid \\overline{B})$", "$P(B \\mid A) P(B) + P(B \\mid \\overline{A}) P(\\overline{B})$", "$P(B \\mid A) P(A) + P(B \\mid \\overline{A}) P(\\overline{A})$"], 3,
    [["B puede ocurrir junto con A o junto con su contrario."], ["Cada camino es la rama de la causa por la condicionada:", r`P(A) P(B \mid A) + P(\overline{A}) P(B \mid \overline{A})`]]],
  ["bayes", BAY, "Se conocen $P(A)$, $P(B \\mid A)$ y $P(B \\mid \\overline{A})$. ¿Qué permite obtener $P(A \\mid B)$?",
    ["La regla de Bayes", "La regla de la unión", "La hipótesis de independencia", "La regla del complementario"], 0,
    [["Se pide la condicionada al revés de las que se dan."], ["Se divide el camino de A entre la probabilidad total de B:", r`P(A \mid B) = \dfrac{P(A) P(B \mid A)}{P(B)}`]]],
  ["votos", BAY, "En el país 1 votan el triple de personas que en el país 2. Eligen cierta opción el 60 % y el 40 %. ¿Qué probabilidad hay de que la elija un votante tomado al azar entre todos los de los dos países?",
    ["0,50", "0,45", "0,55", "0,52"], 2,
    [["De cada cuatro votantes, tres son del país 1:", r`P(C_1) = 0{,}75; \quad P(C_2) = 0{,}25`], ["Probabilidad total:", r`0{,}75 \cdot 0{,}6 + 0{,}25 \cdot 0{,}4 = 0{,}55`]]],
];

export const TEMA_2: TestQuestion[] = PREGUNTAS.map(([id, lesson, q, options, answer, pasos]) => ({
  id: `est2-${id}`, lesson, q, options, answer, steps: pasos.map(([say, tex]) => ({ say, ...(tex ? { tex } : {}) })),
}));

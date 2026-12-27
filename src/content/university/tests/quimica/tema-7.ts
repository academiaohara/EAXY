import type { TestQuestion } from "../types";

const r = String.raw;

export const TEMA_7: TestQuestion[] = [
  {
    id: "qca7-depende", lesson: "kc-kp-y-solidos",
    q: "¿De qué depende el valor de la constante de equilibrio de una reacción?",
    options: ["De las cantidades iniciales", "Solo de la temperatura", "Del volumen del recipiente", "Del catalizador empleado"], answer: 1,
    steps: [
      { say: "Cambiar cantidades o volumen mueve Q, y la mezcla reacciona hasta recuperar el mismo K." },
      { say: "Al cambiar la temperatura, en cambio, la mezcla busca un valor distinto." },
    ],
  },
  {
    id: "qca7-solidos", lesson: "kc-kp-y-solidos",
    q: "En $3\\,Fe(s) + 4\\,H_2O(g) \\rightleftharpoons Fe_3O_4(s) + 4\\,H_2(g)$, ¿qué relación hay entre Kp y Kc?",
    options: ["$K_p = K_c (RT)^4$", "$K_p = K_c (RT)^{-4}$", "$K_p = K_c$", "$K_p = K_c (RT)^{-2}$"], answer: 2,
    steps: [
      { say: "Solo contamos los moles de gas:", tex: r`\Delta n = 4 - 4` },
      { say: "El factor de conversión queda en uno:", tex: r`(RT)^{0} = 1` },
    ],
  },
  {
    id: "qca7-negativa", lesson: "gibbs-y-van-t-hoff",
    q: "Alguien obtiene una constante de equilibrio negativa. ¿Qué se puede afirmar?",
    options: ["Que la inversa es espontánea", "Que la reacción es exotérmica", "Que hay más reactivo que producto", "Que hay un error: nunca es negativa"], answer: 3,
    steps: [
      { say: "K es un cociente de concentraciones, que son positivas." },
      { say: "Y desde la energía de Gibbs es una exponencial:", tex: r`K = e^{-\Delta G^\circ / RT} > 0` },
    ],
  },
  {
    id: "qca7-q-mayor", lesson: "cociente-q-y-sentido",
    q: "En una mezcla se cumple que $Q > K$. ¿Cómo evoluciona?",
    options: ["Hacia los reactivos", "Hacia los productos", "No cambia: está en equilibrio", "Depende del signo de ΔH"], answer: 0,
    steps: [
      { say: "Q tiene los productos arriba, así que hay producto de más." },
      { say: "Para que Q baje hasta K hay que gastar producto y formar reactivo." },
    ],
  },
  {
    id: "qca7-calculo-q", lesson: "cociente-q-y-sentido",
    q: "Para $H_2 + I_2 \\rightleftharpoons 2\\,HI$, con $K_c = 50$, hay 1 M de cada una de las tres especies. ¿Qué ocurre?",
    options: ["$Q = 1$; se consume HI", "$Q = 1$; se forma HI", "$Q = 2$; se forma HI", "$Q = 50$; no cambia"], answer: 1,
    steps: [
      { say: "Calculamos el cociente:", tex: r`Q = \dfrac{1^2}{1 \cdot 1} = 1` },
      { say: "Es menor que la constante:", tex: r`1 < 50` },
    ],
  },
  {
    id: "qca7-tabla", lesson: "tabla-de-equilibrio",
    q: "En $N_2 + 3\\,H_2 \\rightleftharpoons 2\\,NH_3$, si se consumen x mol de $N_2$, ¿cuánto cambian el $H_2$ y el $NH_3$?",
    options: ["$-x$ y $+x$", "$-3x$ y $+x$", "$-3x$ y $+2x$", "$+3x$ y $-2x$"], answer: 2,
    steps: [
      { say: "Cada especie cambia en proporción a su coeficiente, que es 3 para el hidrógeno." },
      { say: "Los reactivos se gastan y el producto, con coeficiente 2, aparece." },
    ],
  },
  {
    id: "qca7-n2o4", lesson: "tabla-de-equilibrio",
    q: "$N_2O_4 \\rightleftharpoons 2\\,NO_2$, con $K_p = 0{,}32$ a 308 K. ¿Cuánto vale $K_c$ y hacia dónde va al reducir el volumen?",
    options: ["$K_c \\approx 0{,}0127$; hacia $N_2O_4$", "$K_c \\approx 0{,}0127$; hacia $NO_2$", "$K_c \\approx 8{,}08$; hacia $N_2O_4$", "$K_c \\approx 8{,}08$; hacia $NO_2$"], answer: 0,
    steps: [
      { say: "Con un mol de gas más en productos:", tex: r`K_c = \dfrac{0{,}32}{0{,}082 \cdot 308} \approx 0{,}0127` },
      { say: "Al comprimir se va al lado con menos moles de gas, el del dímero." },
    ],
  },
  {
    id: "qca7-presion", lesson: "le-chatelier",
    q: "En $2\\,SO_2(g) + O_2(g) \\rightleftharpoons 2\\,SO_3(g)$ se reduce el volumen a temperatura constante. ¿Qué pasa?",
    options: ["Se forma más $SO_2$", "No se desplaza", "Se forma más $SO_3$", "Cambia el valor de K"], answer: 2,
    steps: [
      { say: "Al comprimir suben las presiones y la mezcla busca ocupar menos." },
      { say: "Contamos los moles de gas a cada lado:", tex: r`3 \to 2` },
    ],
  },
  {
    id: "qca7-nitrato", lesson: "le-chatelier",
    q: "En $NH_4NO_3(s) \\rightleftharpoons N_2O(g) + 2\\,H_2O(g)$, exotérmica: ¿hacia dónde se desplaza, por este orden, al calentar, al añadir sólido y al duplicar el volumen?",
    options: ["Derecha; no se desplaza; derecha", "Izquierda; no se desplaza; derecha", "Izquierda; derecha; derecha", "Izquierda; no se desplaza; izquierda"], answer: 1,
    steps: [
      { say: "Al calentar una exotérmica, la constante baja." },
      { say: "Un sólido puro no está en la expresión de la constante." },
      { say: "Más volumen favorece el lado con más moles de gas:", tex: r`0 \to 3` },
    ],
  },
  {
    id: "qca7-catalizador", lesson: "le-chatelier",
    q: "¿Qué efecto tiene añadir un catalizador a una mezcla que ya está en equilibrio?",
    options: ["Desplaza hacia los productos", "Aumenta el valor de K", "Desplaza hacia los reactivos", "No cambia la composición"], answer: 3,
    steps: [
      { say: "Rebaja la energía de activación de los dos sentidos a la vez." },
      { say: "Las dos velocidades crecen por igual y siguen compensadas." },
    ],
  },
  {
    id: "qca7-inerte", lesson: "le-chatelier",
    q: "Se añade un gas inerte a un equilibrio gaseoso a volumen y temperatura constantes. ¿Qué ocurre?",
    options: ["Nada: las parciales no cambian", "Va hacia menos moles de gas", "Va hacia más moles de gas", "Aumenta el valor de Kp"], answer: 0,
    steps: [
      { say: "Cada presión parcial depende solo de sus moles, del volumen y de T:", tex: r`P_i = \dfrac{n_i RT}{V}` },
      { say: "Sube la presión total, pero Q usa las parciales." },
    ],
  },
  {
    id: "qca7-signo-g", lesson: "gibbs-y-van-t-hoff",
    q: "Una reacción tiene $\\Delta G^\\circ > 0$ a una temperatura. ¿Cómo es su constante a esa temperatura?",
    options: ["$K < 0$", "$0 < K < 1$", "$K = 0$", "$K > 1$"], answer: 1,
    steps: [
      { say: "Despejamos el logaritmo, que sale negativo:", tex: r`\ln K = -\dfrac{\Delta G^\circ}{RT} < 0` },
      { say: "La exponencial de un número negativo está entre cero y uno." },
    ],
  },
  {
    id: "qca7-hoff", lesson: "gibbs-y-van-t-hoff",
    q: "Se calienta un equilibrio de una reacción endotérmica. ¿Qué le ocurre a K?",
    options: ["Disminuye", "No cambia", "Aumenta", "Cambia de signo"], answer: 2,
    steps: [
      { say: "El calor actúa como un reactivo y se favorece el sentido que lo absorbe." },
      { say: "Con van 't Hoff, si ΔH° es positiva y T sube, el logaritmo del cociente es positivo:", tex: r`\ln \dfrac{K_2}{K_1} > 0` },
    ],
  },
  {
    id: "qca7-solido-masa", lesson: "descomposicion-de-un-solido",
    q: "$NH_4HS(s) \\rightleftharpoons NH_3(g) + H_2S(g)$ en un recipiente vacío: la presión total en equilibrio es 0,60 atm. ¿Cuánto vale Kp?",
    options: ["0,36", "0,60", "0,30", "0,09"], answer: 3,
    steps: [
      { say: "Los dos gases salen a partes iguales:", tex: r`p = \dfrac{0{,}60}{2} = 0{,}30` },
      { say: "Multiplicamos las dos presiones:", tex: r`K_p = 0{,}30^2 = 0{,}09` },
    ],
  },
];

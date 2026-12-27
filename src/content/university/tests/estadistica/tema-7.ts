import type { TestQuestion } from "../types";

const r = String.raw;

export const TEMA_7: TestQuestion[] = [
  {
    id: "est7-definicion", lesson: "funcion-de-fiabilidad",
    q: "¿Qué relación hay entre la fiabilidad $R(t)$ y la función de distribución $F(t)$ de la vida?",
    options: ["$R(t) = F(t) - 1$", "$R(t) = 1 - F(t)$", "$R(t) = 1 / F(t)$", "$R(t) = F'(t)$"], answer: 1,
    steps: [{ say: "Fiabilidad es seguir funcionando pasado t:", tex: r`R(t) = P(T > t)` }, { say: "Es lo contrario de haber fallado hasta t:", tex: r`P(T > t) = 1 - P(T \le t)` }],
  },
  {
    id: "est7-forma", lesson: "funcion-de-fiabilidad",
    q: "¿Cómo es la función de fiabilidad de cualquier componente?",
    options: ["Crece desde 0 hasta 1", "Toma valores mayores que 1 al envejecer", "Va de 1 hacia 0 y nunca sube", "Es constante en el tiempo"], answer: 2,
    steps: [{ say: "Es una probabilidad, así que está entre 0 y 1." }, { say: "Cuanto más tiempo se exige, menos piezas siguen vivas." }],
  },
  {
    id: "est7-tasa", lesson: "funcion-de-fiabilidad",
    q: "La tasa de fallo de cierta enfermedad es $h(t) = 0{,}5\\,(t/5)^{1{,}5}$. ¿Qué indica?",
    options: ["El riesgo es mayor al principio", "El riesgo no depende del tiempo", "Nadie llega a 5 unidades de tiempo", "El riesgo es mayor en etapas avanzadas"], answer: 3,
    steps: [{ say: "El exponente de t es positivo:", tex: r`h(t) \propto t^{1{,}5}` }, { say: "La función crece con t: el riesgo aumenta cuanto más se ha vivido." }],
  },
  {
    id: "est7-complementario", lesson: "funcion-de-fiabilidad",
    q: "Un equipo tiene fiabilidad $R$ en cierto instante. ¿Cuál es la probabilidad de que no funcione?",
    options: ["$1 - R$", "$R - 1$", "$1 / R$", "$R^2$"], answer: 0,
    steps: [{ say: "Funcionar y no funcionar son sucesos complementarios." }, { say: "Sus probabilidades suman 1:", tex: r`P(\bar S) = 1 - R` }],
  },
  {
    id: "est7-serie-formula", lesson: "sistemas-en-serie",
    q: "¿Cómo se obtiene la fiabilidad de componentes independientes en serie?",
    options: ["Sumando sus fiabilidades", "Multiplicando sus fiabilidades", "Tomando la mayor de ellas", "Multiplicando sus fallos"], answer: 1,
    steps: [{ say: "En serie hacen falta todos a la vez." }, { say: "Con independencia, la intersección es un producto:", tex: r`R = R_1 R_2 \cdots R_n` }],
  },
  {
    id: "est7-serie-n", lesson: "sistemas-en-serie",
    q: "Se añade un componente más a una serie. ¿Qué le ocurre a su fiabilidad?",
    options: ["Sube si el nuevo es muy bueno", "Se queda igual que la del peor", "Baja, o como mucho no cambia", "Sube siempre que sea independiente"], answer: 2,
    steps: [{ say: "Se multiplica por un factor que no pasa de 1:", tex: r`R_{n+1} = R_n \cdot p \le R_n` }, { say: "Por bueno que sea, no puede mejorar la serie." }],
  },
  {
    id: "est7-nombre", lesson: "sistemas-en-paralelo",
    q: "Un sistema de dos componentes solo deja de funcionar cuando fallan los dos. ¿Cómo están conectados?",
    options: ["En serie", "Sin relación entre ellos", "En serie con redundancia", "En paralelo"], answer: 3,
    steps: [{ say: "Con uno vivo el sistema sigue: basta con uno." }, { say: "Eso es un paralelo; en serie bastaría un fallo para pararlo." }],
  },
  {
    id: "est7-tres", lesson: "sistemas-en-paralelo",
    q: "Tres componentes independientes de fiabilidad 0,8 están en paralelo. ¿Cuál es la fiabilidad del conjunto?",
    options: ["0,992", "0,512", "0,800", "0,998"], answer: 0,
    steps: [{ say: "Fallan los tres a la vez:", tex: r`0{,}2^3 = 0{,}008` }, { say: "Se toma el complementario:", tex: r`1 - 0{,}008 = 0{,}992` }],
  },
  {
    id: "est7-pasiva", lesson: "sistemas-en-paralelo",
    q: "Los componentes de reserva que solo arrancan cuando falla otro forman una redundancia:",
    options: ["activa", "pasiva", "en serie", "de mayoría"], answer: 1,
    steps: [{ say: "En la activa todos trabajan desde el principio." }, { say: "Si la reserva espera apagada, la redundancia es pasiva." }],
  },
  {
    id: "est7-vida", lesson: "sistemas-en-paralelo",
    q: "Redundancia pasiva con cambio perfecto y vidas $T_1$ y $T_2$. ¿Cuánto dura el sistema?",
    options: ["$\\max(T_1, T_2)$", "$\\min(T_1, T_2)$", "$T_1 + T_2$", "$T_1 \\cdot T_2$"], answer: 2,
    steps: [{ say: "El segundo empieza a trabajar cuando muere el primero." }, { say: "Las vidas van una detrás de otra:", tex: r`T = T_1 + T_2` }],
  },
  {
    id: "est7-comparar", lesson: "sistemas-en-paralelo",
    q: "Con dos componentes iguales y un cambio que no falla, ¿qué redundancia da más fiabilidad?",
    options: ["La activa", "Las dos la misma", "Depende de cuál se encienda antes", "La pasiva"], answer: 3,
    steps: [{ say: "La activa dura lo que el más longevo; la pasiva, la suma de ambas vidas." }, { say: "La suma supera al máximo:", tex: r`T_1 + T_2 \ge \max(T_1, T_2)` }],
  },
  {
    id: "est7-paralelo-formula", lesson: "sistemas-mixtos",
    q: "En un grupo en paralelo de componentes independientes, $R_i$ es la fiabilidad de cada uno y $F_i = 1 - R_i$. La fiabilidad del grupo es:",
    options: ["1 menos el producto de las $F_i$", "el producto de las $F_i$", "1 menos el producto de las $R_i$", "la suma de las $R_i$"], answer: 0,
    steps: [{ say: "Cada probabilidad de fallo es la F del componente." }, { say: "Falla el grupo si fallan todos:", tex: r`R = 1 - F_1 F_2 \cdots F_n` }],
  },
  {
    id: "est7-mejor", lesson: "sistemas-mixtos",
    q: "¿Puede un grupo en paralelo ser menos fiable que alguno de sus componentes?",
    options: ["Sí, si hay muchos", "No, nunca", "Sí, si son distintos", "Solo si son dependientes del tiempo"], answer: 1,
    steps: [{ say: "Cada copia añade un camino sin quitar ninguno." }, { say: "Si funciona uno de ellos, el grupo ya funciona." }],
  },
  {
    id: "est7-exponencial", lesson: "componentes-con-distribucion",
    q: "Dos componentes independientes, exponenciales de tasas $\\lambda_1$ y $\\lambda_2$, están en serie. ¿Cuál es $R(t)$?",
    options: ["$e^{-\\lambda_1 \\lambda_2 t}$", "$e^{-\\lambda_1 t} + e^{-\\lambda_2 t}$", "$e^{-(\\lambda_1 + \\lambda_2) t}$", "$1 - e^{-(\\lambda_1 + \\lambda_2) t}$"], answer: 2,
    steps: [{ say: "En serie se multiplican las fiabilidades:", tex: r`e^{-\lambda_1 t} \cdot e^{-\lambda_2 t}` }, { say: "Al multiplicar potencias se suman los exponentes:", tex: r`e^{-(\lambda_1 + \lambda_2) t}` }],
  },
  {
    id: "est7-averiado", lesson: "componente-averiado",
    q: "$A$ está en serie con el grupo en paralelo de $B$ y $C$, todos independientes. Si se sabe que $B$ ha fallado, la fiabilidad es:",
    options: ["0", "$R_A$", "$R_C$", "$R_A R_C$"], answer: 3,
    steps: [{ say: "Se pone B a 0: del grupo solo queda C." }, { say: "Quedan A y C en serie:", tex: r`R = R_A \cdot R_C` }],
  },
];

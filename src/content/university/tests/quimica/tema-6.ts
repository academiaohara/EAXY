import type { TestQuestion } from "../types";

const r = String.raw;

export const TEMA_6: TestQuestion[] = [
  {
    id: "qca6-orden-global", lesson: "velocidad",
    q: "En una reacción $A + B \\rightarrow C$, ¿cuál de estas frases es verdadera?",
    options: ["El orden total es siempre 2, porque reaccionan dos moléculas", "Los órdenes hay que medirlos: no salen de la reacción global", "El orden de cada reactivo es su coeficiente estequiométrico", "El orden total es siempre 1, porque se forma un solo producto"], answer: 1,
    steps: [
      { say: "La ecuación de velocidad lleva exponentes por determinar:", tex: r`v = k\,[A]^m\,[B]^n` },
      { say: "Solo en una etapa elemental coinciden con los coeficientes, y no sabemos si esta lo es." },
    ],
  },
  {
    id: "qca6-unidades-segundo", lesson: "velocidad",
    q: "¿Qué unidades tiene la constante de una reacción de orden total 2?",
    options: ["$\\text{mol}\\,\\text{L}^{-1}\\,\\text{s}^{-1}$", "$\\text{s}^{-1}$", "$\\text{L}\\,\\text{mol}^{-1}\\,\\text{s}^{-1}$", "$\\text{L}^{2}\\,\\text{mol}^{-2}\\,\\text{s}^{-1}$"], answer: 2,
    steps: [
      { say: "Se despeja k de la ecuación de orden 2:", tex: r`k = \dfrac{v}{[A]^2}` },
      { say: "Se operan las unidades:", tex: r`\dfrac{\text{mol}\,\text{L}^{-1}\,\text{s}^{-1}}{\text{mol}^2\,\text{L}^{-2}}` },
    ],
  },
  {
    id: "qca6-duplicar", lesson: "velocidad",
    q: "Si se duplica la concentración de un reactivo, sin tocar las demás, ¿qué pasa con la velocidad?",
    options: ["Se duplica siempre, sea cual sea el orden", "No cambia nunca, porque k es constante", "Se multiplica por 2 elevado al orden de ese reactivo", "Se multiplica por 2 elevado al coeficiente de ese reactivo"], answer: 2,
    steps: [
      { say: "Se comparan las dos velocidades; lo demás se cancela:", tex: r`\dfrac{v_2}{v_1} = \left(\dfrac{2[A]}{[A]}\right)^m = 2^m` },
      { say: "Así que el factor depende del orden m, que se mide con experimentos." },
    ],
  },
  {
    id: "qca6-pareja", lesson: "ordenes",
    q: "Al triplicar $[A]$, con $[B]$ fija, la velocidad se multiplica por 9. ¿Cuál es el orden respecto de A?",
    options: ["1", "2", "3", "9"], answer: 1,
    steps: [
      { say: "El factor de la velocidad es el factor de la concentración elevado al orden:", tex: r`9 = 3^m` },
      { say: "Se despeja:", tex: r`m = 2` },
    ],
  },
  {
    id: "qca6-tabla-k", lesson: "ordenes",
    q: "$A + 2\\,B \\rightarrow C$: con $[A] = [B] = 0{,}1$ M, $v = 5{,}5 \\cdot 10^{-6}$ M/s; al duplicar A, v se cuadruplica; al triplicar B, v se triplica. ¿Qué ecuación y constante son correctas?",
    options: ["$v = k[A][B]$; $k = 5{,}5 \\cdot 10^{-4}$", "$v = k[A][B]^2$; $k = 5{,}5 \\cdot 10^{-3}$", "$v = k[A]^2[B]$; $k = 5{,}5 \\cdot 10^{-4}$", "$v = k[A]^2[B]$; $k = 5{,}5 \\cdot 10^{-3}$"], answer: 3,
    steps: [
      { say: "Orden de A y de B:", tex: r`4 = 2^2; \quad 3 = 3^1` },
      { say: "Se despeja k:", tex: r`k = \dfrac{5{,}5 \cdot 10^{-6}}{0{,}1^2 \cdot 0{,}1} = 5{,}5 \cdot 10^{-3}` },
    ],
  },
  {
    id: "qca6-tabla-cero", lesson: "ordenes",
    q: "$A + B \\rightarrow C$: al reducir $[B]$ a la tercera parte, $v$ no cambia; al duplicar $[A]$, $v$ pasa de $2{,}5 \\cdot 10^{-5}$ a $1{,}0 \\cdot 10^{-4}$ M/s, con $[A]$ inicial 0,030 M. ¿Cuánto vale k?",
    options: ["$2{,}8 \\cdot 10^{-2}$ $\\text{L}/(\\text{mol}\\,\\text{s})$", "$2{,}8 \\cdot 10^{-2}$ $\\text{mol}/(\\text{L}\\,\\text{s})$", "$8{,}3 \\cdot 10^{-4}$ $\\text{L}/(\\text{mol}\\,\\text{s})$", "$1{,}4 \\cdot 10^{-2}$ $\\text{L}/(\\text{mol}\\,\\text{s})$"], answer: 0,
    steps: [
      { say: "B tiene orden 0 y A orden 2:", tex: r`4 = 2^m \Rightarrow m = 2` },
      { say: "Se despeja k:", tex: r`k = \dfrac{2{,}5 \cdot 10^{-5}}{0{,}030^2} \approx 2{,}8 \cdot 10^{-2}` },
    ],
  },
  {
    id: "qca6-catalizador-t", lesson: "arrhenius",
    q: "¿Qué es cierto de una reacción con catalizador?",
    options: ["Su velocidad ya no depende de la temperatura", "Tiene menor energía de activación y su k aún depende de T", "Tiene menor ΔH, y por eso se desprende menos calor", "Su constante de equilibrio es mayor que sin catalizador"], answer: 1,
    steps: [
      { say: "El catalizador ofrece un camino con menor E_a, pero sigue valiendo Arrhenius:", tex: r`k = A\,e^{-E_a/RT}` },
      { say: "Baja la barrera, pero la temperatura sigue en el exponente." },
    ],
  },
  {
    id: "qca6-perfil", lesson: "arrhenius",
    q: "En un perfil, los reactivos están a 60 kJ, la cima a 240 kJ y los productos a 50 kJ. ¿Qué valores son correctos?",
    options: ["$E_a = 240$ kJ; ΔH = −10 kJ", "$E_a = 180$ kJ; ΔH = +10 kJ", "$E_a = 190$ kJ; ΔH = −10 kJ", "$E_a = 180$ kJ; ΔH = −10 kJ"], answer: 3,
    steps: [
      { say: "La E_a va de los reactivos a la cima:", tex: r`E_a = 240 - 60 = 180` },
      { say: "ΔH es productos menos reactivos:", tex: r`\Delta H = 50 - 60 = -10` },
    ],
  },
  {
    id: "qca6-dos-t", lesson: "arrhenius",
    q: "Una reacción tiene $E_a > 0$. Al subir la temperatura, ¿qué ocurre?",
    options: ["La k aumenta, porque más moléculas superan la barrera", "La k no cambia, porque es una constante", "La $E_a$ disminuye, y por eso va más rápida", "La k disminuye si la reacción es exotérmica"], answer: 0,
    steps: [
      { say: "En la exponencial, al crecer T el exponente es menos negativo:", tex: r`k = A\,e^{-E_a/RT}` },
      { say: "Con eso k crece: hay más moléculas capaces de superar la barrera." },
    ],
  },
  {
    id: "qca6-elemental", lesson: "mecanismos",
    q: "Si la reacción $A \\rightarrow B + C$ es elemental, ¿cuál es su ecuación de velocidad?",
    options: ["$v = k[A]^2$", "$v = k[B][C]$", "$v = k[A]$", "$v = k[A]/[B]$"], answer: 2,
    steps: [
      { say: "En una etapa elemental los exponentes son los coeficientes de los reactivos:", tex: r`v = k\,[A]^1` },
      { say: "Solo A es reactivo, con coeficiente 1; los productos no entran." },
    ],
  },
  {
    id: "qca6-intermedio", lesson: "mecanismos",
    q: "Con las etapas $NO_2 + NO_2 \\rightarrow NO_3 + NO$ y $NO_3 + CO \\rightarrow NO_2 + CO_2$, ¿qué especie es un intermedio?",
    options: ["$CO$", "$NO_3$", "$CO_2$", "$NO$"], answer: 1,
    steps: [
      { say: "Se busca la especie que se forma en una etapa y se gasta en otra, y no está en la global:", tex: r`NO_2 + CO \rightarrow NO + CO_2` },
      { say: "La especie que no aparece en la suma es el NO₃." },
    ],
  },
  {
    id: "qca6-rango", lesson: "mecanismos",
    q: "A alta temperatura se mide $v = k[NO_2][CO]$ para $NO_2 + CO \\rightarrow CO_2 + NO$. ¿Qué mecanismo lo explica directamente?",
    options: ["Una etapa lenta con dos $NO_2$ y otra rápida con $CO$", "Una sola etapa elemental entre $NO_2$ y $CO$", "Una etapa lenta en la que $NO_2$ se descompone solo", "Una etapa lenta con dos $CO$ y otra rápida con $NO_2$"], answer: 1,
    steps: [
      { say: "En una etapa elemental los exponentes son los coeficientes:", tex: r`v = k\,[NO_2]\,[CO]` },
      { say: "Esos dos reactivos, con exponente 1 cada uno, chocan en un solo paso." },
    ],
  },
  {
    id: "qca6-previo", lesson: "equilibrio-previo",
    q: "Mecanismo: $I_2 \\rightleftharpoons 2\\,I$ (rápida) y la etapa lenta $I + H_2 \\rightarrow HI + H$. ¿Qué ecuación de velocidad predice?",
    options: ["$v = k[I][H_2]$", "$v = k[I_2][H_2]$", "$v = k[I_2]^2[H_2]$", "$v = k[I_2]^{1/2}[H_2]$"], answer: 3,
    steps: [
      { say: "La etapa lenta lleva el intermedio I:", tex: r`v = k_2\,[I]\,[H_2]` },
      { say: "Se despeja del equilibrio:", tex: r`[I] = \sqrt{K\,[I_2]}` },
    ],
  },
  {
    id: "qca6-previo-nocl", lesson: "equilibrio-previo",
    q: "$NO + Cl_2 \\rightleftharpoons NOCl_2$ (rápida) y $NOCl_2 + NO \\rightarrow 2\\,NOCl$ (lenta). ¿Cuál es el orden total?",
    options: ["1", "2", "3", "4"], answer: 2,
    steps: [
      { say: "La lenta lleva el intermedio, que se despeja del equilibrio:", tex: r`[NOCl_2] = K\,[NO][Cl_2]` },
      { say: "Queda la ecuación final:", tex: r`v = k\,[NO]^2[Cl_2]` },
    ],
  },
];

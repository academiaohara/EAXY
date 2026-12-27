import type { TestQuestion } from "../types";

const r = String.raw;

export const TEMA_5: TestQuestion[] = [
  {
    id: "qca5-signos", lesson: "calor-trabajo",
    q: "Un gas cede 300 J de calor y, a la vez, se comprime con 800 J de trabajo. ¿Cuánto vale $\\Delta U$?",
    options: ["+1100 J", "−500 J", "+500 J", "−1100 J"], answer: 2,
    steps: [
      { say: "El calor sale y el trabajo entra:", tex: r`q = -300 \ \text{J} ; \quad W = +800 \ \text{J}` },
      { say: "Aplicamos el primer principio:", tex: r`\Delta U = q + W = -300 + 800 = +500 \ \text{J}` },
    ],
  },
  {
    id: "qca5-agua", lesson: "calor-trabajo",
    q: "Un agua recibe 95,6 kJ de calor y hace 19,3 kJ de trabajo al evaporarse en parte. ¿Qué $\\Delta U$ tiene?",
    options: ["114,9 kJ", "76,3 kJ", "95,6 kJ", "19,3 kJ"], answer: 1,
    steps: [
      { say: "El trabajo lo hace el agua, luego es negativo:", tex: r`W = -19{,}3 \ \text{kJ}` },
      { say: "Sumamos al calor recibido:", tex: r`\Delta U = 95{,}6 - 19{,}3 = 76{,}3 \ \text{kJ}` },
    ],
  },
  {
    id: "qca5-plomo", lesson: "calorimetria",
    q: "Masas iguales de plomo, c = 0,128 J/(g·°C), y de agua, c = 4,18 J/(g·°C), reciben el mismo calor. ¿Qué pasa?",
    options: ["El agua sube más grados", "Suben los mismos grados", "No se puede saber sin la masa", "El plomo sube más grados"], answer: 3,
    steps: [
      { say: "Despejamos la subida de temperatura:", tex: r`\Delta T = \dfrac{q}{m c}` },
      { say: "Con q y m iguales, manda c: cuanto menor, mayor subida." },
    ],
  },
  {
    id: "qca5-molar", lesson: "calorimetria",
    q: "Al quemar 60,0 g de ácido oxálico (M = 90 g/mol) en una bomba de 4,60 kJ/°C, la temperatura sube 54,6 °C. ¿Cuál es el calor molar de combustión?",
    options: ["−376,7 kJ/mol", "−251,2 kJ/mol", "−4,19 kJ/mol", "−54,6 kJ/mol"], answer: 0,
    steps: [
      { say: "Calor que gana el calorímetro:", tex: r`q = 4{,}60 \cdot 54{,}6 = 251{,}16 \ \text{kJ}` },
      { say: "Moles quemados:", tex: r`n = \dfrac{60}{90} = \dfrac{2}{3}` },
      { say: "Cambiamos el signo y dividimos:", tex: r`-\dfrac{251{,}16}{2/3} = -376{,}74 \ \text{kJ/mol}` },
    ],
  },
  {
    id: "qca5-niso4", lesson: "entalpias-hess",
    q: r`¿Cuál es la reacción que define la entalpía de formación del $\text{NiSO}_4 \text{(s)}$?`,
    options: [r`$\text{NiO(s)} + \text{SO}_3 \text{(g)} \to \text{NiSO}_4 \text{(s)}$`, r`$\text{Ni}^{2+} + \text{SO}_4^{2-} \to \text{NiSO}_4 \text{(s)}$`, r`$\text{Ni(s)} + \tfrac{1}{8} \text{S}_8 \text{(s)} + 2 \text{O}_2 \text{(g)} \to \text{NiSO}_4 \text{(s)}$`, r`$\text{Ni(s)} + \text{S(g)} + 4 \text{O(g)} \to \text{NiSO}_4 \text{(s)}$`], answer: 2,
    steps: [
      { say: "Partimos de los elementos en su forma estable: Ni sólido, S₈ sólido y O₂ gas." },
      { say: "Ajustamos para obtener exactamente un mol de compuesto." },
    ],
  },
  {
    id: "qca5-hcl", lesson: "entalpias-hess",
    q: r`¿Qué ecuación corresponde a la entalpía de formación del $\text{HCl(g)}$?`,
    options: [r`$\text{H}^{+} + \text{Cl}^{-} \to \text{HCl(g)}$`, r`$\tfrac{1}{2} \text{H}_2 \text{(g)} + \tfrac{1}{2} \text{Cl}_2 \text{(g)} \to \text{HCl(g)}$`, r`$\text{H}_2 \text{(g)} + \text{Cl}_2 \text{(g)} \to 2 \text{HCl(g)}$`, r`$\text{H(g)} + \text{Cl(g)} \to \text{HCl(g)}$`], answer: 1,
    steps: [
      { say: "Los reactivos han de ser los elementos en estado estándar, no átomos ni iones." },
      { say: "Y el producto, un solo mol." },
    ],
  },
  {
    id: "qca5-propano", lesson: "entalpias-hess",
    q: "La combustión del propano (M = 44 g/mol) tiene $\\Delta H$ = −2044 kJ/mol. ¿Qué calor desprenden 2,5 g?",
    options: ["126 kJ/mol", "818 kJ", "5110 kJ", "116 kJ"], answer: 3,
    steps: [
      { say: "Pasamos a moles:", tex: r`n = \dfrac{2{,}5}{44} \approx 0{,}0568` },
      { say: "Multiplicamos por el calor de un mol:", tex: r`0{,}0568 \cdot 2044 \approx 116 \ \text{kJ}` },
    ],
  },
  {
    id: "qca5-o2", lesson: "entropia",
    q: r`Para el $\text{O}_2 \text{(g)}$ a 25 °C y 1 bar, ¿cuál es correcta?`,
    options: [r`$\Delta H_f = 0 \ \text{y} \ S^\circ > 0$`, r`$\Delta H_f = 0 \ \text{y} \ S^\circ = 0$`, r`$\Delta H_f > 0 \ \text{y} \ S^\circ = 0$`, r`$\Delta H_f < 0 \ \text{y} \ S^\circ > 0$`], answer: 0,
    steps: [
      { say: "Es un elemento en su forma estable: su entalpía de formación es cero." },
      { say: "La entropía solo se anula en un cristal perfecto a 0 K; a 298 K es positiva." },
    ],
  },
  {
    id: "qca5-naftalina", lesson: "entropia",
    q: "¿En qué proceso disminuye la entropía del sistema?",
    options: ["Sublimar naftalina", "Fundir hielo", "Condensar vapor de agua", "Evaporar etanol"], answer: 2,
    steps: [
      { say: "Las partículas se ordenan al pasar de gas a líquido." },
      { say: "Sublimar, fundir y evaporar dan más libertad y suben la entropía." },
    ],
  },
  {
    id: "qca5-gas", lesson: "entropia",
    q: r`¿Qué reacción tiene $\Delta S$ claramente positiva?`,
    options: [r`$\text{N}_2 \text{(g)} + 3 \text{H}_2 \text{(g)} \to 2 \text{NH}_3 \text{(g)}$`, r`$2 \text{SO}_2 \text{(g)} + \text{O}_2 \text{(g)} \to 2 \text{SO}_3 \text{(g)}$`, r`$\text{CaO(s)} + \text{CO}_2 \text{(g)} \to \text{CaCO}_3 \text{(s)}$`, r`$\text{NH}_4 \text{Cl(s)} \to \text{NH}_3 \text{(g)} + \text{HCl(g)}$`], answer: 3,
    steps: [
      { say: "Contamos los moles de gas en cada lado." },
      { say: "Solo una pasa de cero moles de gas a dos; las demás pierden gas." },
    ],
  },
  {
    id: "qca5-depende", lesson: "gibbs-temperatura",
    q: "Una reacción tiene $\\Delta H > 0$ y $\\Delta S > 0$. ¿Qué se puede afirmar?",
    options: ["Es espontánea siempre", "Es espontánea a temperatura alta", "No es espontánea nunca", "Es espontánea a temperatura baja"], answer: 1,
    steps: [
      { say: "Miramos la expresión de Gibbs:", tex: r`\Delta G = \Delta H - T \Delta S` },
      { say: "El término positivo de ΔH solo lo vence TΔS cuando T es grande." },
    ],
  },
  {
    id: "qca5-siempre", lesson: "gibbs-temperatura",
    q: "Si $\\Delta H < 0$ y $\\Delta S > 0$, ¿qué ocurre?",
    options: ["Es espontánea a cualquier T", "Solo lo es a T alta", "Solo lo es a T baja", "Está siempre en equilibrio"], answer: 0,
    steps: [
      { say: "Los dos términos son negativos:", tex: r`\Delta H < 0 ; \quad -T \Delta S < 0` },
      { say: "Su suma no puede ser positiva, sea cual sea T." },
    ],
  },
  {
    id: "qca5-corte", lesson: "gibbs-temperatura",
    q: "Para una descomposición, $\\Delta H$ = 129,1 kJ y $\\Delta S$ = 334,1 J/K. ¿Desde qué T es espontánea?",
    options: ["0,386 K", "2588 K", "386 K", "298 K"], answer: 2,
    steps: [
      { say: "Ponemos las dos en julios:", tex: r`\Delta H = 129\,100 \ \text{J}` },
      { say: "Igualamos ΔG a cero:", tex: r`T = \dfrac{129\,100}{334{,}1} \approx 386 \ \text{K}` },
    ],
  },
  {
    id: "qca5-k", lesson: "problema-completo",
    q: "A 298 K una reacción tiene $\\Delta G^\\circ$ = +29,5 kJ. ¿Qué dice de su constante?",
    options: ["K es negativa", "K es mayor que 1", "K vale exactamente 0", "K es mucho menor que 1"], answer: 3,
    steps: [
      { say: "Despejamos la constante:", tex: r`K = e^{-\Delta G^\circ / RT}` },
      { say: "Con exponente negativo y grande, K queda muy pequeña pero positiva:", tex: r`K \approx 7 \cdot 10^{-6}` },
    ],
  },
];

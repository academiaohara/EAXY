/** Química; Tema 3: preguntas de test. */
import type { TestQuestion } from "../types";

const r = String.raw;

export const TEMA_3: TestQuestion[] = [
  {
    id: "qca3-enlace-h", lesson: "fuerzas-intermoleculares",
    q: "¿En cuál de estas sustancias NO hay puentes de hidrógeno?",
    options: ["$NH_3$", "$CH_4$", "$HF$", "$CH_3OH$"], answer: 1,
    steps: [
      { say: "Hace falta H unido a F, O o N:", tex: r`\mathrm{F - H, \; O - H, \; N - H}` },
      { say: "En el metano el H está unido al carbono:", tex: r`\mathrm{C - H} \Rightarrow \text{solo London}` },
    ],
  },
  {
    id: "qca3-fuerzas-cf4", lesson: "fuerzas-intermoleculares",
    q: "¿Qué fuerzas hay entre las moléculas de $CF_4$?",
    options: ["Solo de London", "Dipolo-dipolo y London", "Puentes de hidrógeno y London", "Enlaces covalentes polares"], answer: 0,
    steps: [
      { say: "La molécula es tetraédrica y los dipolos se anulan:", tex: r`\mu_{total} = 0` },
      { say: "Una molécula apolar y sin H solo tiene dispersión:", tex: r`\text{apolar} \Rightarrow \text{London}` },
    ],
  },
  {
    id: "qca3-yodo", lesson: "puntos-de-ebullicion",
    q: "A temperatura ambiente el $I_2$ es sólido y el $Br_2$ líquido. ¿Por qué?",
    options: ["El $I_2$ es una molécula más polar", "El $I_2$ forma puentes de hidrógeno", "El enlace I-I es más fuerte que el Br-Br", "El $I_2$ es más polarizable"], answer: 3,
    steps: [
      { say: "Las dos moléculas son apolares:", tex: r`\mu = 0` },
      { say: "El yodo tiene más electrones y su nube se deforma más:", tex: r`106 > 70 \Rightarrow \text{London mayor}` },
    ],
  },
  {
    id: "qca3-orden-grupo16", lesson: "puntos-de-ebullicion",
    q: "¿Cuál es el orden correcto de puntos de ebullición, de mayor a menor?",
    options: ["$H_2 > H_2O > H_2Te > H_2S$", "$H_2O > H_2S > H_2Se > H_2Te$", "$H_2O > H_2Te > H_2Se > H_2S$", "$H_2Te > H_2Se > H_2S > H_2O$"], answer: 2,
    steps: [
      { say: "El agua va primero por sus puentes de hidrógeno:", tex: r`\mathrm{H_2O}` },
      { say: "Las demás suben con el número de electrones:", tex: r`\mathrm{H_2Te > H_2Se > H_2S}` },
    ],
  },
  {
    id: "qca3-parejas", lesson: "puntos-de-ebullicion",
    q: "¿En qué opción las tres parejas están en orden creciente de punto de ebullición?",
    options: ["$CH_4 < SiH_4$; $HF < HCl$; $NCl_3 < BeF_2$", "$CH_4 < SiH_4$; $HCl < HF$; $NCl_3 < BeF_2$", "$CH_4 < SiH_4$; $HCl < HF$; $BeF_2 < NCl_3$", "$SiH_4 < CH_4$; $HCl < HF$; $NCl_3 < BeF_2$"], answer: 1,
    steps: [
      { say: "Entre apolares manda el número de electrones:", tex: r`\mathrm{CH_4 < SiH_4}` },
      { say: "HF tiene puentes de hidrógeno:", tex: r`\mathrm{HCl < HF}` },
      { say: "La red iónica gana a las moléculas sueltas:", tex: r`\mathrm{NCl_3 < BeF_2}` },
    ],
  },
  {
    id: "qca3-duro", lesson: "solidos-y-celda",
    q: "Un sólido muy duro, de punto de fusión muy alto, no conduce ni sólido ni fundido. ¿De qué tipo es?",
    options: ["De red covalente", "Iónico", "Metálico", "Molecular"], answer: 0,
    steps: [
      { say: "No conducir fundido descarta iones y electrones libres:", tex: r`\text{ni iónico ni metálico}` },
      { say: "La dureza y la fusión tan alta indican átomos en red:", tex: r`\text{red covalente}` },
    ],
  },
  {
    id: "qca3-caras", lesson: "solidos-y-celda",
    q: "¿Cuántos átomos pertenecen a una celda cúbica centrada en las caras?",
    options: ["14", "6", "2", "4"], answer: 3,
    steps: [
      { say: "Los 8 vértices aportan un octavo cada uno:", tex: r`8 \cdot \dfrac{1}{8} = 1` },
      { say: "Las 6 caras aportan la mitad cada una:", tex: r`6 \cdot \dfrac{1}{2} = 3; \quad 1 + 3 = 4` },
    ],
  },
  {
    id: "qca3-vertice", lesson: "solidos-y-celda",
    q: "¿Entre cuántas celdas se comparte un átomo situado en un vértice de una celda cúbica?",
    options: ["2", "6", "8", "4"], answer: 2,
    steps: [
      { say: "En un vértice se juntan dos capas de cuatro cubos:", tex: r`2 \cdot 4 = 8` },
      { say: "A cada celda le toca una parte igual:", tex: r`\dfrac{1}{8}` },
    ],
  },
  {
    id: "qca3-hervir", lesson: "propiedades-de-liquidos",
    q: "¿Qué presión de vapor tiene el etanol a su temperatura de ebullición, cuando hierve a 1 atm?",
    options: ["Cero, porque todo pasa a ser gas", "760 mmHg", "Depende de la cantidad de etanol", "Menos que el agua a esa temperatura"], answer: 1,
    steps: [
      { say: "Hervir exige igualar la presión exterior:", tex: r`p_v = p_{ext}` },
      { say: "La presión exterior es de una atmósfera:", tex: r`1\,\text{atm} = 760\,\text{mmHg}` },
    ],
  },
  {
    id: "qca3-eter", lesson: "propiedades-de-liquidos",
    q: "A la misma temperatura, el éter tiene más presión de vapor que el agua. ¿Por qué?",
    options: ["Sus fuerzas intermoleculares son más débiles", "Sus moléculas pesan menos que las del agua", "Forma más puentes de hidrógeno que el agua", "Sus enlaces covalentes se rompen antes"], answer: 0,
    steps: [
      { say: "El éter no tiene H unido al oxígeno:", tex: r`\text{sin puentes de H}` },
      { say: "Con menos atracción escapan más moléculas:", tex: r`\text{fuerzas débiles} \Rightarrow p_v \text{ alta}` },
    ],
  },
  {
    id: "qca3-viscosidad", lesson: "propiedades-de-liquidos",
    q: "¿Cómo se llama la resistencia de un líquido a fluir?",
    options: ["Tensión superficial", "Presión de vapor", "Adhesión", "Viscosidad"], answer: 3,
    steps: [
      { say: "Fluir es moverse unas capas sobre otras:", tex: r`\text{resistencia a fluir} = \text{viscosidad}` },
      { say: "La tensión superficial trata de la superficie:", tex: r`\text{tensión} \to \text{ampliar el área}` },
    ],
  },
  {
    id: "qca3-menisco", lesson: "propiedades-de-liquidos",
    q: "En un tubo de vidrio, el menisco del agua es cóncavo y el del mercurio convexo. ¿De qué depende?",
    options: ["De la densidad de cada líquido", "De la presión de vapor de cada uno", "De la competencia entre cohesión y adhesión", "De la electronegatividad de sus átomos"], answer: 2,
    steps: [
      { say: "En el agua gana la atracción con la pared:", tex: r`\text{adhesión} > \text{cohesión} \Rightarrow \text{cóncavo}` },
      { say: "En el mercurio gana la atracción interna:", tex: r`\text{cohesión} > \text{adhesión} \Rightarrow \text{convexo}` },
    ],
  },
  {
    id: "qca3-sublimar", lesson: "diagrama-de-fases",
    q: "¿Cómo se pasa de sólido a vapor sin cambiar la temperatura, por debajo de la del punto triple?",
    options: ["Subiendo p hasta superar el punto crítico", "Bajando p hasta cruzar la curva sólido-gas", "Bajando p hasta cruzar la curva sólido-líquido", "Subiendo p hasta cruzar la curva sólido-gas"], answer: 1,
    steps: [
      { say: "A temperatura constante el punto se mueve en vertical:", tex: r`T = \text{cte}` },
      { say: "El gas está por debajo de la curva de sublimación:", tex: r`p < p_{\text{sólido-gas}}` },
    ],
  },
  {
    id: "qca3-pendiente", lesson: "diagrama-de-fases",
    q: "¿Por qué la curva de fusión del agua tiene pendiente negativa?",
    options: ["El hielo es menos denso que el agua líquida", "El hielo es más denso que el agua líquida", "Su punto triple está por debajo de 1 atm", "El agua tiene una masa molar muy pequeña"], answer: 0,
    steps: [
      { say: "Al apretar se favorece la fase más densa:", tex: r`p \uparrow \Rightarrow \text{fase densa}` },
      { say: "En el agua la densa es el líquido, y funde a menor temperatura:", tex: r`\rho_l > \rho_s` },
    ],
  },
];

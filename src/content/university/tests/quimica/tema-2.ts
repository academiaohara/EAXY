import type { TestQuestion } from "../types";

const r = String.raw;

export const TEMA_2: TestQuestion[] = [
  {
    id: "qca2-neutrones", lesson: "particulas-orbitales",
    q: r`El ion $^{50}_{24}X^{2+}$ tiene:`,
    options: ["24 protones, 50 neutrones y 22 electrones", "24 protones, 26 neutrones y 22 electrones", "22 protones, 28 neutrones y 24 electrones", "24 protones, 26 neutrones y 26 electrones"], answer: 1,
    steps: [
      { say: "Z son los protones y A − Z los neutrones:", tex: r`50 - 24 = 26` },
      { say: "La carga 2+ quita dos electrones:", tex: r`24 - 2 = 22` },
    ],
  },
  {
    id: "qca2-subcapa", lesson: "particulas-orbitales",
    q: r`Sobre la subcapa con $n = 5$ y $l = 1$, ¿qué afirmación es verdadera?`,
    options: ["Es la 5d y tiene 5 orbitales", "Es la 5p y tiene 5 orbitales", "Es la 5p y tiene 3 orbitales", "Es la 5s y tiene 1 orbital"], answer: 2,
    steps: [
      { say: "l = 1 es una subcapa p:", tex: r`5p` },
      { say: "Se cuentan los valores de m:", tex: r`2l+1 = 3` },
    ],
  },
  {
    id: "qca2-energia", lesson: "particulas-orbitales",
    q: r`Se comparan dos electrones con $(n, l, m)$ igual a $(2,1,1)$ y $(3,1,0)$. ¿Cuál es verdadera?`,
    options: ["El (2,1,1) tiene más energía porque su m es mayor", "El (3,1,0) tiene más energía porque su n + l es mayor", "Tienen la misma energía porque los dos son p", "El (2,1,1) no puede existir"], answer: 1,
    steps: [
      { say: "Se suma n + l en cada uno:", tex: r`2+1 = 3; \quad 3+1 = 4` },
      { say: "A mayor suma, mayor energía:", tex: r`3p > 2p` },
    ],
  },
  {
    id: "qca2-estano", lesson: "configuracion-electronica",
    q: r`El estaño está en el periodo 5 y el grupo 14. Sus orbitales y electrones de valencia son:`,
    options: ["5p, con 2 electrones", "4d y 5s, con 12 electrones", "4p, con 5 electrones", "5s y 5p, con 4 electrones"], answer: 3,
    steps: [
      { say: "La capa externa es la 5:", tex: r`5s^{2}\,5p^{2}` },
      { say: "Se suman los de s y p:", tex: r`2+2 = 4` },
    ],
  },
  {
    id: "qca2-isoelectronicos", lesson: "configuracion-electronica",
    q: r`¿Qué grupo de especies es isoelectrónico? Z: O 8; F 9; Ne 10; Na 11; Mg 12; Cl 17; K 19.`,
    options: ["Na, Mg y Ne", "$F^{-}$, $Na^{+}$ y $Mg^{2+}$", "$O^{2-}$, $Cl^{-}$ y $K^{+}$", "F, Ne y Na"], answer: 1,
    steps: [
      { say: "Se resta la carga a Z en cada una:", tex: r`9+1 = 11-1 = 12-2 = 10` },
      { say: "Las tres comparten la configuración del neón:", tex: r`1s^{2}\,2s^{2}\,2p^{6}` },
    ],
  },
  {
    id: "qca2-radio", lesson: "propiedades-periodicas",
    q: r`Según la tendencia general, el radio atómico aumenta:`,
    options: ["Al subir en un grupo y hacia la derecha", "Al bajar en un grupo y hacia la derecha", "Al bajar en un grupo y hacia la izquierda", "Al subir en un grupo y hacia la izquierda"], answer: 2,
    steps: [
      { say: "Al bajar se añaden capas:", tex: r`n \uparrow \Rightarrow r \uparrow` },
      { say: "Hacia la izquierda la carga efectiva es menor:", tex: r`Z_{ef} \downarrow \Rightarrow r \uparrow` },
    ],
  },
  {
    id: "qca2-fluoruro", lesson: "propiedades-periodicas",
    q: r`Compara el radio de $F$ y de $F^{-}$.`,
    options: ["$F^{-}$ es mayor, porque el electrón extra aumenta la repulsión", "$F^{-}$ es menor, porque tiene más electrones que atraer", "Son iguales, porque tienen los mismos protones", "F es mayor, porque es un átomo neutro"], answer: 0,
    steps: [
      { say: "Los dos tienen los mismos protones:", tex: r`Z = 9` },
      { say: "El anión tiene un electrón más y se repelen más:", tex: r`10 > 9` },
    ],
  },
  {
    id: "qca2-ionizacion", lesson: "propiedades-periodicas",
    q: r`Orden creciente de la primera energía de ionización de C, Si, Ca y Sr (Z = 6, 14, 20, 38):`,
    options: ["C < Si < Ca < Sr", "Sr < Ca < Si < C", "Ca < Sr < C < Si", "Si < C < Sr < Ca"], answer: 1,
    steps: [
      { say: "El carbono y el silicio son del grupo 14; el calcio y el estroncio, del 2:", tex: r`C, Si; \; Ca, Sr` },
      { say: "Cuesta más al subir y hacia la derecha:", tex: r`Sr < Ca < Si < C` },
    ],
  },
  {
    id: "qca2-tamano", lesson: "propiedades-periodicas",
    q: r`Ordena por tamaño creciente $K^{+}$, $Cl^{-}$, $Na^{+}$, $S^{2-}$ y $Se^{2-}$.`,
    options: ["$Cl^{-}$ < $S^{2-}$ < $K^{+}$ < $Na^{+}$ < $Se^{2-}$", "$S^{2-}$ < $Na^{+}$ < $Cl^{-}$ < $Se^{2-}$ < $K^{+}$", "$Na^{+}$ < $K^{+}$ < $Cl^{-}$ < $S^{2-}$ < $Se^{2-}$", "$K^{+}$ < $Na^{+}$ < $Cl^{-}$ < $Se^{2-}$ < $S^{2-}$"], answer: 2,
    steps: [
      { say: "Se cuentan las capas:", tex: r`Na^{+}: 2; \; K^{+}, Cl^{-}, S^{2-}: 3; \; Se^{2-}: 4` },
      { say: "Con 18 electrones manda Z:", tex: r`K^{+} < Cl^{-} < S^{2-}` },
    ],
  },
  {
    id: "qca2-metalico", lesson: "tipos-de-enlace",
    q: r`En el enlace metálico:`,
    options: ["Los electrones forman la red y los cationes se mueven", "Los átomos comparten pares fijos entre dos vecinos", "Hay cationes y aniones alternados", "Los cationes forman la red y los electrones se mueven"], answer: 3,
    steps: [
      { say: "El metal cede sus electrones de valencia:", tex: r`M \rightarrow M^{n+} + n\,e^{-}` },
      { say: "Los cationes quedan fijos y los electrones libres:", tex: r`e^{-} \text{ deslocalizados}` },
    ],
  },
  {
    id: "qca2-mismo-enlace", lesson: "tipos-de-enlace",
    q: r`Sobre $CO_{2}$, $H_{2}S$ y $CaCl_{2}$, ¿qué es verdadero?`,
    options: ["Los tres tienen enlace covalente", "$CO_{2}$ y $H_{2}S$ son covalentes; $CaCl_{2}$ es iónico", "Los tres son compuestos iónicos", "$CO_{2}$ es iónico y los otros dos covalentes"], answer: 1,
    steps: [
      { say: "Entre no metales se comparten electrones:", tex: r`C{-}O; \quad H{-}S` },
      { say: "El calcio es un metal y cede dos electrones:", tex: r`Ca^{2+}, \; 2\,Cl^{-}` },
    ],
  },
  {
    id: "qca2-octeto", lesson: "estructuras-de-lewis",
    q: r`¿En cuál el átomo central tiene más de 8 electrones?`,
    options: ["$CF_{4}$", "$PH_{3}$", "$SF_{4}$", "$NH_{4}^{+}$"], answer: 2,
    steps: [
      { say: "Se cuentan los electrones del SF₄:", tex: r`N = 6 + 4 \cdot 7 = 34` },
      { say: "El S queda con cuatro enlaces y un par:", tex: r`4 \cdot 2 + 2 = 10` },
    ],
  },
  {
    id: "qca2-polar", lesson: "geometria-y-polaridad",
    q: r`Una molécula con enlaces polares:`,
    options: ["Siempre es polar", "Puede ser apolar si los dipolos se anulan por simetría", "Es apolar si tiene un par libre en el central", "Es siempre iónica"], answer: 1,
    steps: [
      { say: "El momento total es la suma vectorial:", tex: r`\vec{\mu} = \sum \vec{\mu}_{i}` },
      { say: "En el CO₂ son opuestos y se anulan:", tex: r`\vec{\mu} = 0` },
    ],
  },
  {
    id: "qca2-so2", lesson: "geometria-y-polaridad",
    q: r`La geometría del $SO_{2}$ es:`,
    options: ["Lineal, como el $CO_{2}$", "Trigonal plana", "Angular", "Tetraédrica"], answer: 2,
    steps: [
      { say: "El S tiene dos átomos unidos y un par libre:", tex: r`AB_{2}E` },
      { say: "Tres zonas, de las que se ven dos átomos:", tex: r`\approx 120^{\circ}` },
    ],
  },
];

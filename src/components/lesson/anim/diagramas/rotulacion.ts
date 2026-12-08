import { lin, poli, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Tema 17 (normalización: rotulación normalizada), siguiendo el libro (págs. 163-168, UNE 1034 / ISO 3098).
 * Las letras se dibujan con trazos de palo seco (no con una fuente) para que sus medidas sean las de la norma:
 * altura de mayúsculas h, de minúsculas c, espacio entre caracteres a, interlínea b, espacio entre palabras e y
 * anchura del trazo d (escritura A: d = h/14; escritura B: d = h/10).
 */

const TINTA: Color = "blanco";
const F = 1.3;
const G = 3.4;

type Trazo = Pt[];
/** Letras de trazo recto en una rejilla de altura 1 (mayúsculas) y ancho propio; `k` es la altura de las minúsculas. */
function glifo(ch: string, k: number): { w: number; t: Trazo[] } {
  switch (ch) {
    case "T": return { w: 0.6, t: [[[0, 1], [0.6, 1]], [[0.3, 1], [0.3, 0]]] };
    case "I": return { w: 0, t: [[[0, 0], [0, 1]]] };
    case "Z": return { w: 0.6, t: [[[0, 1], [0.6, 1], [0, 0], [0.6, 0]]] };
    case "A": return { w: 0.62, t: [[[0, 0], [0.31, 1], [0.62, 0]], [[0.1, 0.32], [0.52, 0.32]]] };
    case "V": return { w: 0.62, t: [[[0, 1], [0.31, 0], [0.62, 1]]] };
    case "E": return { w: 0.5, t: [[[0.5, 1], [0, 1], [0, 0], [0.5, 0]], [[0, 0.52], [0.42, 0.52]]] };
    case "L": return { w: 0.5, t: [[[0, 1], [0, 0], [0.5, 0]]] };
    case "N": return { w: 0.6, t: [[[0, 0], [0, 1], [0.6, 0], [0.6, 1]]] };
    case "1": return { w: 0.36, t: [[[0.06, 0.78], [0.36, 1], [0.36, 0]]] };
    case "4": return { w: 0.6, t: [[[0.46, 0], [0.46, 1], [0, 0.3], [0.6, 0.3]]] };
    case "7": return { w: 0.56, t: [[[0, 1], [0.56, 1], [0.16, 0]]] };
    case "x": return { w: 0.48, t: [[[0, 0], [0.48, k]], [[0, k], [0.48, 0]]] };
    case "v": return { w: 0.5, t: [[[0, k], [0.25, 0], [0.5, k]]] };
    case "z": return { w: 0.48, t: [[[0, k], [0.48, k], [0, 0], [0.48, 0]]] };
    case "l": return { w: 0, t: [[[0, 0], [0, 1]]] };
    case "i": return { w: 0, t: [[[0, 0], [0, k]], [[0, k + 0.16], [0, k + 0.2]]] };
    case "t": return { w: 0.34, t: [[[0.12, 0.92], [0.12, 0], [0.34, 0]], [[0, k], [0.34, k]]] };
    default: return { w: 0.4, t: [] };
  }
}

type Escritura = { d: number; a: number; e: number; k: number };
/** Escritura A (d = h/14) y B (d = h/10), con las relaciones de las Tablas 1 y 2. */
const ESC_A: Escritura = { d: 1 / 14, a: 2 / 14, e: 6 / 14, k: 10 / 14 };
const ESC_B: Escritura = { d: 1 / 10, a: 2 / 10, e: 6 / 10, k: 7 / 10 };

/**
 * Escribe un texto con letras de trazo: altura h (px), origen en la línea base, inclinación de 15° si `cursiva`.
 * Devuelve los trazos y la posición x donde empieza cada carácter (para acotar los espacios).
 */
function rotula(texto: string, x0: number, base: number, h: number, esc: Escritura, c: Color = TINTA, cursiva = false) {
  const items: Item[] = [];
  const inicio: number[] = [];
  const fin: number[] = [];
  const sh = cursiva ? Math.tan((15 * Math.PI) / 180) : 0;
  let x = x0;
  for (const ch of texto) {
    if (ch === " ") {
      x += esc.e * h - esc.a * h;
      inicio.push(x);
      fin.push(x);
      continue;
    }
    const g = glifo(ch, esc.k);
    inicio.push(x);
    for (const tr of g.t) items.push(lin(tr.map(([u, v]) => [x + u * h + sh * v * h, base - v * h] as Pt), c, false, (esc.d * h) / 0.62));
    x += g.w * h + esc.a * h + esc.d * h;
    fin.push(x - esc.a * h);
  }
  return { items, inicio, fin, fin_x: x };
}

const fina = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, false, F);
const flecha = (a: Pt, b: Pt, c: Color = "azul"): Item => ({ t: "fl", a, b, c, w: F, h: 8 });
/** Cota vertical pequeña (en azul) con su letra a la izquierda. */
function cotaV(y0: number, y1: number, x: number, s: string): Item[] {
  const m = (y0 + y1) / 2;
  return [flecha([x, m], [x, y0]), flecha([x, m], [x, y1]), txt([x - 8, m + 6], s, "azul", 17, "end")];
}
/** Cota horizontal pequeña (en azul) entre x0 y x1, con la letra encima. */
function cotaH(x0: number, x1: number, y: number, s: string): Item[] {
  return [fina([x0, y - 8], [x0, y + 8], "azul"), fina([x1, y - 8], [x1, y + 8], "azul"), flecha([x0 - 14, y], [x0, y]), flecha([x1 + 14, y], [x1, y]), txt([(x0 + x1) / 2, y - 8], s, "azul", 16)];
}
const caja = (x: number, y: number, w: number, h: number, titulo: string, sub: string, c: Color): Item[] => [
  poli([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], c, 0.1), txt([x + w / 2, y + h / 2 - 4], titulo, c, 18), txt([x + w / 2, y + h / 2 + 18], sub, "gris", 13),
];

/* ───────────── 1. Objeto y características ───────────── */

const objeto = (): Diagrama => ({
  label: "Objeto y características de la rotulación normalizada",
  pasos: [
    {
      solo: true,
      texto: "La **rotulación** es muy importante: con ella se escriben en el plano las medidas, los materiales, los acabados y las especificaciones. Se hace a mano alzada, con plantilla o con ordenador, y está normalizada (**UNE 1034**, que concuerda con la **ISO 3098**).",
      items: [poli([[80, 100], [520, 100], [520, 260], [80, 260]], "gris", 0.03), lin([[90, 108], [512, 108], [512, 252], [90, 252], [90, 108]], TINTA, false, G),
        poli([[300, 200], [512, 200], [512, 252], [300, 252]], "azul", 0.08), fina([300, 200], [512, 200], TINTA), fina([300, 200], [300, 252], TINTA), fina([440, 200], [440, 252], TINTA),
        ...rotula("TAZA", 310, 236, 22, ESC_A).items, ...rotula("147", 450, 236, 22, ESC_A).items, txt([370, 194], "título", "gris", 12), txt([476, 194], "número", "gris", 12)],
    },
    {
      solo: true,
      texto: "La escritura debe ser **legible** (que se lea con facilidad y no se confundan unos caracteres con otros), **homogénea** (anchura de trazo y separación constantes) y **apta para el microfilm**: la distancia entre dos líneas contiguas, o entre letras, es como mínimo el **doble** de la anchura del trazo.",
      items: [...caja(40, 130, 160, 90, "Legible", "sin confusiones", "azul"), ...caja(220, 130, 160, 90, "Homogénea", "trazos iguales", "naranja"), ...caja(400, 130, 160, 90, "Microfilm", "espacios ≥ 2 · d", "verde")],
    },
  ],
});

/* ───────────── 2. Medidas de las letras (Fig. 1) ───────────── */

const medidas = (): Diagrama => {
  const h = 70;
  const base1 = 170;
  const base2 = base1 + (20 / 14) * h; // interlínea b = (20/14) h
  const l1 = rotula("TIZA 14 vxz", 90, base1, h, ESC_A);
  const l2 = rotula("AV 7", 90, base2, h, ESC_A);
  const guia = (y: number): Item => fina([70, y], [560, y], "gris");
  const k = ESC_A.k * h;
  return {
    label: "Medidas de las letras y las cifras: h, c, a, b, e y d (Fig. 1)",
    pasos: [
      {
        texto: "La **altura h** de las mayúsculas es la medida **nominal** de la escritura. Se escribe entre dos **líneas de guía**, finas, trazadas a lápiz.",
        items: [guia(base1), guia(base1 - h), ...l1.items, ...cotaV(base1 - h, base1, 60, "h")],
      },
      {
        texto: "La **altura c** de las minúsculas (sin los trazos que salen por arriba o por abajo) es $\\tfrac{10}{14}h$ en la escritura A.",
        items: [guia(base1 - k), ...cotaV(base1 - k, base1, 575, "c")],
        dura: 3,
      },
      {
        texto: "El **espacio entre caracteres a** es $\\tfrac{2}{14}h$, y el **espacio mínimo entre palabras e**, $\\tfrac{6}{14}h$.",
        dura: 1,
        items: [...cotaH(l1.fin[0]!, l1.inicio[1]!, base1 + 28, "a"), ...cotaH(l1.fin[3]!, l1.inicio[5]!, base1 + 28, "e")],
      },
      {
        texto: "El **espacio mínimo entre líneas de apoyo** de la escritura (la **interlínea b**) es $\\tfrac{20}{14}h$: deja sitio a los trazos que salen de las minúsculas.",
        items: [guia(base2), guia(base2 - h), ...l2.items, fina([500, base1], [575, base1], "azul"), fina([500, base2], [575, base2], "azul"), ...cotaV(base1, base2, 545, "b")],
      },
      {
        texto: "La **anchura del trazo d** es $\\tfrac{1}{14}h$ en la escritura A. Es la misma para las mayúsculas y las minúsculas.",
        items: [poli([[l2.inicio[3]! - 16, base2 - h - 6], [l2.inicio[3]! + 60, base2 - h - 6], [l2.inicio[3]! + 60, base2 - h + 16], [l2.inicio[3]! - 16, base2 - h + 16]], "azul", 0.08), txt([l2.inicio[3]! + 80, base2 - h + 10], "d = h / 14", "azul", 17, "start")],
      },
    ],
  };
};

const alturas = (): Diagrama => {
  const H = [2.5, 3.5, 5, 7, 10, 14, 20];
  const fila = (vals: number[], y: number, c: Color) => vals.map((v, i) => txt([110 + i * 66, y], String(v).replace(".", ","), c, 17));
  return {
    label: "Alturas de escritura normalizadas y anchuras de trazo",
    pasos: [
      {
        solo: true,
        texto: "Las **alturas h** normalizadas son **2,5 · 3,5 · 5 · 7 · 10 · 14 · 20 mm**. Cada una es la anterior por $\\sqrt{2}$, la misma razón que los **formatos** de papel: al ampliar o reducir un plano de un formato A a otro, la escritura sigue siendo normalizada.",
        items: [...H.flatMap((v, i) => { const x = 60 + i * 78; return [...rotula("A", x, 240, v * 5, ESC_A).items, txt([x + 0.31 * v * 5, 270], String(v).replace(".", ","), "azul", 16)]; }), txt([300, 305], "h en mm", "gris", 15)],
      },
      {
        solo: true,
        texto: "Las **anchuras de trazo** normalizadas son **0,18 · 0,25 · 0,35 · 0,5 · 0,7 · 1 · 1,4 · 2 mm** (serie 1). La serie 2 (0,1 · 0,2 · 0,3 · 0,4 · 0,5 · 0,6 · 0,8 · 1,2) solo se incluye para aprovechar instrumentos antiguos.",
        items: [...[0.18, 0.25, 0.35, 0.5, 0.7, 1, 1.4, 2].flatMap((v, i) => [seg([90 + i * 60, 120], [90 + i * 60, 240], TINTA, false, (v * 5) / 0.62), txt([90 + i * 60, 268], String(v).replace(".", ","), "azul", 15)]), txt([300, 300], "anchura del trazo en mm (serie 1)", "gris", 15)],
      },
      {
        solo: true,
        texto: "Las alturas $h$ y $c$ **no** deben ser menores de **2,5 mm**. Por eso un texto cuya altura máxima sea 2,5 mm solo puede escribirse con **mayúsculas**: sus minúsculas medirían menos.",
        items: [txt([60, 116], "h", "azul", 20), txt([60, 156], "c", "azul", 20), ...fila(H, 116, TINTA), txt([110, 156], "—", "rojo", 17), ...fila([2.5, 3.5, 5, 7, 10, 14], 156, TINTA).map((it) => (it.t === "txt" ? { ...it, p: [it.p[0] + 66, it.p[1]] as Pt } : it)),
          poli([[86, 92], [134, 92], [134, 166], [86, 166]], "rojo", 0.08), txt([110, 200], "h = 2,5:", "rojo", 15), txt([110, 220], "solo mayúsculas", "rojo", 15)],
      },
    ],
  };
};

/* ───────────── 3. Escritura A y B ───────────── */

const escrituras = (): Diagrama => {
  const h = 56;
  const tabla = (x: number, y: number, filas: [string, string, string][], c: Color): Item[] =>
    filas.flatMap(([n, rel, v], i) => [txt([x, y + i * 24], n, c, 15, "start"), txt([x + 40, y + i * 24], rel, "gris", 15, "start"), txt([x + 140, y + i * 24], v, TINTA, 15, "start")]);
  const guias = (base: number): Item[] => [fina([60, base], [330, base]), fina([60, base - h], [330, base - h])];
  return {
    label: "Escritura A (estrecha) y B (corriente), derecha y cursiva (Tablas 1 y 2, Figs. 2 a 5)",
    pasos: [
      {
        solo: true,
        texto: "La **escritura A** (estrecha) tiene una anchura de trazo $d = h/14$: minúsculas de $\\tfrac{10}{14}h$, espacio entre caracteres de $\\tfrac{2}{14}h$, interlínea de $\\tfrac{20}{14}h$ y espacio entre palabras de $\\tfrac{6}{14}h$. Aquí, para $h = 10$ mm.",
        items: [...guias(170), ...rotula("TAZA lv", 70, 170, h, ESC_A).items, txt([195, 210], "escritura A", "azul", 17),
          ...tabla(370, 90, [["h", "", "10"], ["c", "(10/14) h", "7"], ["a", "(2/14) h", "1,4"], ["b", "(20/14) h", "14"], ["e", "(6/14) h", "4,2"], ["d", "(1/14) h", "0,7"]], "azul")],
      },
      {
        solo: true,
        texto: "La **escritura B** (corriente) es más gruesa: $d = h/10$, minúsculas de $\\tfrac{7}{10}h$, espacio entre caracteres de $\\tfrac{2}{10}h$, interlínea de $\\tfrac{14}{10}h$ y espacio entre palabras de $\\tfrac{6}{10}h$. Las dos relaciones, $1/14$ y $1/10$, son las más económicas: piden pocas anchuras de trazo distintas.",
        items: [...guias(170), ...rotula("TAZA lv", 70, 170, h, ESC_B).items, txt([195, 210], "escritura B", "naranja", 17),
          ...tabla(370, 90, [["h", "", "10"], ["c", "(7/10) h", "7"], ["a", "(2/10) h", "2"], ["b", "(14/10) h", "14"], ["e", "(6/10) h", "6"], ["d", "(1/10) h", "1"]], "naranja")],
      },
      {
        solo: true,
        texto: "Las dos pueden ser **verticales** (derechas) o **cursivas**, inclinadas **15° hacia la derecha**. En un mismo plano se mantiene un solo tipo.",
        items: [...guias(150), ...rotula("ZETA", 70, 150, h, ESC_B).items, txt([150, 185], "derecha", "azul", 16),
          fina([340, 150], [580, 150]), fina([340, 150 - h], [580, 150 - h]), ...rotula("ZETA", 350, 150, h, ESC_B, TINTA, true).items, txt([440, 185], "cursiva", "azul", 16),
          fina([350, 270], [350, 210], "azul"), fina([350, 270], [350 + 60 * Math.tan((15 * Math.PI) / 180), 210], "azul"), txt([372, 242], "15°", "azul", 15, "start")],
      },
    ],
  };
};

/* ───────────── 4. Rotulación a mano y con plantilla ───────────── */

const mano = (): Diagrama => {
  const h = 60;
  const base = 160;
  /** Trazo con su orden: flecha en el sentido en que se dibuja y número junto a su inicio. */
  const orden = (a: Pt, b: Pt, n: number, dx = -14, dy = 0): Item[] => [{ t: "fl", a, b, c: "azul", w: 2.6, h: 10 }, txt([a[0] + dx, a[1] + dy + 5], String(n), "rojo", 15)];
  return {
    label: "Rotulación a mano: posición de la pluma, líneas de guía y orden de los trazos (Figs. 6 a 8)",
    pasos: [
      {
        solo: true,
        texto: "Se rotula con **plumillas de punta redonda** (de platillo), designadas por el diámetro del platillo: **0,25 · 0,5 · 0,75 · 1 · 1,5 · 2 mm**. La pluma se coge como un lápiz, **inclinada unos 60°** respecto al papel, con el platillo **completamente apoyado** para que el trazo salga uniforme.",
        items: [fina([80, 250], [520, 250], TINTA), poli([[170, 248], [182, 248], [262, 110], [250, 104]], "azul", 0.35, false), lin([...Array(11).keys()].map((i) => { const a = (i * 6 * Math.PI) / 180; return [176 + 46 * Math.cos(a), 250 - 46 * Math.sin(a)] as Pt; }), "naranja", false, F), txt([226, 236], "60°", "naranja", 16, "start"),
          txt([200, 290], "posición correcta", "verde", 16)],
      },
      {
        solo: true,
        texto: "Antes de rotular se trazan a lápiz duro y muy fino unas **líneas de guía** que limitan la altura de las letras ($h$ y $c$). En la cursiva se añaden guías inclinadas a **75°** con la horizontal. Conviene empezar rotulando a lápiz, con una mina poco dura (HB).",
        items: [fina([60, base], [560, base]), fina([60, base - h], [560, base - h]), fina([60, base - ESC_B.k * h], [560, base - ESC_B.k * h]),
          ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => fina([80 + i * 60, base + 6], [80 + i * 60 + 70 * Math.tan((15 * Math.PI) / 180), base - h - 4])),
          ...rotula("ZETA lizt", 86, base, h, ESC_B, TINTA, true).items, txt([300, 220], "guías horizontales y a 75°", "gris", 15)],
      },
      {
        solo: true,
        texto: "Los trazos de cada letra se hacen en un **orden** y un **sentido** fijos: de arriba abajo y de izquierda a derecha. La escritura es de **palo seco**: el grosor de todos los palos es el mismo, igual a la anchura de la pluma, y la presión sobre el papel, constante.",
        items: [fina([60, 240], [560, 240]), fina([60, 240 - 120], [560, 240 - 120]),
          ...orden([110, 120], [80, 240], 1, -16), ...orden([110, 120], [140, 240], 2, 14), ...orden([92, 200], [128, 200], 3, -14),
          ...orden([200, 120], [200, 240], 1, -16), ...orden([200, 120], [256, 120], 2, 0, -14), ...orden([200, 180], [248, 180], 3, 0, -14), ...orden([200, 240], [256, 240], 4, 0, 18),
          ...orden([300, 120], [372, 120], 1, -14), ...orden([336, 120], [336, 240], 2, 14, 14),
          ...orden([420, 120], [420, 240], 1, -16), ...orden([420, 120], [480, 240], 2, 0, -14), ...orden([480, 240], [480, 120], 3, 16)],
      },
    ],
  };
};

const plantilla = (): Diagrama => ({
  label: "Rotulación con plantilla: normógrafo y pluma de rotular (Figs. 9 a 13)",
  pasos: [
    {
      solo: true,
      texto: "Las **plantillas** o **normógrafos** son placas de plástico con las letras, números y símbolos **troquelados**. Llevan en sus bordes unos listones que las separan del papel y se apoyan en la **regla**, sobre la que se deslizan para mantener la línea de escritura.",
      items: [poli([[60, 140], [540, 140], [540, 230], [60, 230]], "azul", 0.12), fina([60, 146], [540, 146], "azul"), fina([60, 224], [540, 224], "azul"),
        ...rotula("AEILNTVZ147", 84, 205, 44, ESC_B, "gris").items, poli([[40, 230], [560, 230], [560, 262], [40, 262]], "naranja", 0.18), txt([300, 252], "regla", "naranja", 15), txt([300, 125], "plantilla (normógrafo)", "azul", 16)],
    },
    {
      solo: true,
      texto: "La **pluma de rotular** se mantiene **perpendicular** al papel: su punta tubular, del diámetro de la anchura de trazo, entra en el troquel de la letra y recorre su contorno. Hay un juego de plumas para cada **anchura de trazo** normalizada.",
      items: [fina([80, 260], [520, 260], TINTA), poli([[292, 258], [308, 258], [312, 120], [288, 120]], "azul", 0.35, false), poli([[284, 120], [316, 120], [318, 60], [282, 60]], "gris", 0.25, false),
        poli([[200, 236], [400, 236], [400, 258], [200, 258]], "azul", 0.1), fina([320, 200], [360, 200], "verde"), fina([320, 200], [320, 160], "verde"), txt([368, 200], "90°", "verde", 15, "start"),
        ...[0.25, 0.35, 0.5, 0.7, 1].flatMap((v, i) => [seg([430 + i * 34, 90], [430 + i * 34, 160], TINTA, false, (v * 5) / 0.62), txt([430 + i * 34, 182], String(v).replace(".", ","), "gris", 12)])],
    },
    {
      solo: true,
      texto: "La pluma ha de estar **siempre perpendicular** al papel para que el trazo sea correcto. Las **plantillas** se lavan con frecuencia con jabón y, si la tinta está seca, se dejan en remojo; las **plumas**, instrumentos muy precisos, se desmontan y se lavan con un chorro de agua.",
      items: [...caja(70, 140, 220, 90, "Pluma", "perpendicular al papel", "azul"), ...caja(310, 140, 220, 90, "Limpieza", "plantillas y plumas", "verde")],
    },
  ],
});

export const DIAGRAMAS_ROTULACION: Record<string, Diagrama> = {
  "d17-objeto": objeto(),
  "d17-medidas": medidas(),
  "d17-alturas": alturas(),
  "d17-escrituras": escrituras(),
  "d17-mano": mano(),
  "d17-plantilla": plantilla(),
};

import { lin, poli, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Tema 18 (normalización: acotación), siguiendo el libro (págs. 169-183, norma UNE 1-039-94).
 * Lápices: contornos vistos en continua gruesa; líneas de cota, auxiliares y de referencia en continua fina; ejes en
 * fina de trazo y punto. Las cifras se escriben por el Método 1: encima de la línea de cota y legibles desde abajo o
 * desde la derecha (las verticales, giradas).
 */

const TINTA: Color = "blanco";
const G = 3.4;
const F = 1.3;
const EJE = "14 4 2 4";
const NUM = 15;

const rect = (x0: number, y0: number, x1: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const pieza = (p: Pt[], c: Color = TINTA, f = 0.08): Item => ({ t: "poli", p, c, f, w: G });
const gruesa = (a: Pt, b: Pt, c: Color = TINTA): Item => seg(a, b, c, false, G);
const fina = (a: Pt, b: Pt, c: Color = TINTA): Item => seg(a, b, c, false, F);
const eje = (a: Pt, b: Pt): Item => seg(a, b, "gris", EJE, F);
const oculta = (a: Pt, b: Pt): Item => seg(a, b, TINTA, true, F);
const flecha = (a: Pt, b: Pt, c: Color = TINTA): Item => ({ t: "fl", a, b, c, w: F, h: 9 });
const circulo = (c: Pt, r: number, w = G, col: Color = TINTA): Item => ({ t: "circ", c, r, col, f: 0, w });
const arcoPts = (c: Pt, r: number, a0: number, a1: number, n = 24): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    return [c[0] + r * Math.cos(a), c[1] - r * Math.sin(a)] as Pt;
  });
/** Etiqueta de un elemento con una flecha fina que lo señala. */
const senal = (texto: Pt, a: Pt, s: string, anchor: "start" | "middle" | "end" = "start"): Item[] => [txt(texto, s, "azul", 15, anchor), flecha([texto[0] + (anchor === "end" ? 4 : anchor === "start" ? -4 : 0), texto[1] - 5], a, "azul")];

/**
 * Cota horizontal entre x0 y x1: auxiliares desde la pieza (yA en x0, yB en x1) hasta pasar 7 de la línea de cota en `y`,
 * flechas hacia dentro y cifra encima (Método 1). La pieza puede estar por encima o por debajo de la cota.
 */
function cotaH(x0: number, x1: number, yA: number, yB: number, y: number, cifra: string, c: Color = TINTA): Item[] {
  const sA = y > yA ? 1 : -1;
  const sB = y > yB ? 1 : -1;
  const m: Pt = [(x0 + x1) / 2, y];
  const items: Item[] = [flecha(m, [x0, y], c), flecha(m, [x1, y], c), txt([m[0], y - 6], cifra, c, NUM)];
  if (yA !== y) items.push(fina([x0, yA + 3 * sA], [x0, y + 7 * sA], c));
  if (yB !== y) items.push(fina([x1, yB + 3 * sB], [x1, y + 7 * sB], c));
  return items;
}
/** Cota vertical entre y0 e y1, con la línea de cota en `x` y la cifra girada (se lee desde la derecha). */
function cotaV(y0: number, y1: number, xA: number, xB: number, x: number, cifra: string, c: Color = TINTA): Item[] {
  const sA = x > xA ? 1 : -1;
  const sB = x > xB ? 1 : -1;
  const m: Pt = [x, (y0 + y1) / 2];
  const items: Item[] = [flecha(m, [x, y0], c), flecha(m, [x, y1], c), txt([x - 6, m[1]], cifra, c, NUM, "middle", -90)];
  if (xA !== x) items.push(fina([xA + 3 * sA, y0], [x + 7 * sA, y0], c));
  if (xB !== x) items.push(fina([xB + 3 * sB, y1], [x + 7 * sB, y1], c));
  return items;
}
const mal = (p: Pt, s = "incorrecto"): Item => txt(p, `✗ ${s}`, "rojo", 15);
const bien = (p: Pt, s = "correcto"): Item => txt(p, `✓ ${s}`, "verde", 15);

/* ───────────── 1. La acotación ───────────── */

const tipos = (): Diagrama => {
  const cabeza = rect(80, 120, 130, 220);
  const cana = rect(130, 145, 380, 195);
  return {
    label: "Cota, cotas funcionales, no funcionales y auxiliares en un pasador (Fig. 1)",
    pasos: [
      {
        texto: "**Acotar** una pieza es poner en el dibujo las **dimensiones** que se toman con los instrumentos de medida. Una **cota** es ese valor numérico, en las unidades apropiadas, representado con líneas, símbolos y notas.",
        items: [pieza(cabeza), pieza(cana), eje([66, 170], [394, 170])],
      },
      {
        texto: "Una **cota funcional (F)** es esencial para que la pieza o el hueco cumplan su función: aquí, el diámetro y la longitud de la caña que entra en el agujero.",
        items: [...cotaH(130, 380, 145, 145, 100, "F", "azul"), ...cotaV(145, 195, 380, 380, 415, "F", "azul")],
      },
      {
        texto: "Una **cota no funcional (NF)** no es esencial para la función: la longitud y el diámetro de la cabeza.",
        items: [...cotaH(80, 130, 220, 220, 250, "NF", "naranja"), ...cotaV(120, 220, 80, 80, 50, "NF", "naranja")],
      },
      {
        texto: "Una **cota auxiliar (AUX)** es solo informativa: se deduce de otras, no decide nada en la fabricación ni en el control, se escribe **entre paréntesis** y nunca lleva tolerancia. La longitud total es una de ellas.",
        items: [...cotaH(80, 380, 220, 195, 290, "(AUX)", "verde")],
      },
    ],
  };
};

const reglas = (): Diagrama => {
  /* placa de 100 × 60 × 15 con un agujero de Ø20; 2 px = 1 mm */
  const alzado = (): Item[] => [pieza(rect(80, 100, 280, 130)), oculta([170, 100], [170, 130]), oculta([210, 100], [210, 130]), eje([190, 92], [190, 138])];
  const planta = (): Item[] => [pieza(rect(80, 170, 280, 290)), circulo([190, 230], 20), eje([162, 230], [218, 230]), eje([190, 202], [190, 258])];
  return {
    label: "Aplicación de las cotas: una sola vez, en la vista más clara y solo las necesarias",
    pasos: [
      {
        solo: true,
        texto: "**Cada elemento se acota una sola vez** en el dibujo. El largo de la placa se acota en la planta; repetirlo en el alzado sobra, aunque también se vea allí.",
        items: [...alzado(), ...planta(), ...cotaH(80, 280, 290, 290, 320, "100"), ...cotaH(80, 280, 100, 100, 70, "100", "rojo"), mal([380, 74], "cota repetida")],
      },
      {
        solo: true,
        texto: "Las cotas se ponen en la vista que **representa más claramente** el elemento. El agujero se acota en la planta, donde se ve su forma, y no sobre las aristas ocultas del alzado.",
        items: [...alzado(), ...planta(), fina([176, 216], [140, 152]), fina([140, 152], [96, 152]), txt([118, 146], "Ø20", TINTA, NUM), ...cotaH(170, 210, 100, 100, 70, "Ø20", "rojo"), mal([300, 74], "sobre aristas ocultas")],
      },
      {
        solo: true,
        texto: "Todas las cotas van en la **misma unidad** (milímetros), sin escribirla, y se ponen **solo las necesarias** para definir la pieza: largo, ancho, espesor, posición y diámetro del agujero.",
        items: [...alzado(), ...planta(),
          ...cotaV(100, 130, 280, 280, 310, "15"),
          ...cotaH(80, 190, 290, 258, 315, "55"), ...cotaH(80, 280, 290, 290, 345, "100"),
          ...cotaV(170, 230, 280, 218, 310, "30"), ...cotaV(170, 290, 280, 280, 345, "60"),
          fina([176, 216], [140, 152]), fina([140, 152], [96, 152]), txt([118, 146], "Ø20", TINTA, NUM)],
      },
    ],
  };
};

/* ───────────── 2. Elementos de la acotación ───────────── */

const elementos = (): Diagrama => {
  const p: Pt[] = [[120, 120], [380, 120], [400, 140], [400, 220], [120, 220]];
  return {
    label: "Elementos de una cota: auxiliares, línea de cota, extremos, cifra y línea de referencia (Figs. 2 y 3)",
    pasos: [
      {
        texto: "Las **líneas auxiliares de cota** parten del elemento que se mide, **perpendiculares** a él, y se prolongan **ligeramente** más allá de la línea de cota. Se dibujan con línea **continua fina**, separadas un poco de la pieza.",
        items: [pieza(p), fina([120, 223], [120, 277]), fina([400, 223], [400, 277]), ...senal([430, 300], [404, 262], "línea auxiliar de cota")],
      },
      {
        texto: "La **línea de cota** es **paralela** al elemento que se acota, también en continua fina. No se usa como línea de cota ni un eje ni un contorno.",
        items: [fina([120, 270], [400, 270]), ...senal([215, 335], [215, 273], "línea de cota", "middle")],
      },
      {
        texto: "Los **extremos** de la línea de cota llevan **flechas** que tocan las auxiliares. Encima, centrada y un poco separada, va la **cifra de cota**, siempre con la medida **real**.",
        items: [flecha([260, 270], [120, 270]), flecha([260, 270], [400, 270]), txt([260, 263], "140", TINTA, NUM), ...senal([60, 335], [123, 274], "extremo"), ...senal([330, 335], [272, 262], "cifra de cota", "start")],
      },
      {
        texto: "Las **líneas de referencia** (finas) señalan un elemento para anotarlo: aquí, el chaflán $2 \\times 45°$. Si acaban en el contorno, terminan en una flecha.",
        items: [flecha([440, 90], [392, 132]), fina([440, 90], [500, 90]), txt([470, 84], "2 × 45°", TINTA, NUM), ...senal([520, 50], [496, 88], "línea de referencia", "middle")],
      },
    ],
  };
};

const extremos = (): Diagrama => {
  const muestra = (x: number, y: number, tipo: string): Item[] => {
    const base: Item[] = [fina([x, y - 22], [x, y + 22]), fina([x, y], [x + 90, y])];
    switch (tipo) {
      case "abierta": return [...base, fina([x, y], [x + 12, y - 4]), fina([x, y], [x + 12, y + 4])];
      case "cerrada": return [...base, poli([[x, y], [x + 12, y - 4], [x + 12, y + 4]], TINTA, 0, false)];
      case "llena": return [...base, { t: "poli", p: [[x, y], [x + 12, y - 4], [x + 12, y + 4]], c: TINTA, f: 1, w: F }];
      case "oblicuo": return [...base, seg([x - 6, y + 6], [x + 6, y - 6], TINTA, false, 2.6)];
      default: return [fina([x, y - 22], [x, y + 22]), fina([x + 4, y], [x + 90, y]), circulo([x, y], 4, F)];
    }
  };
  return {
    label: "Extremos de las líneas de cota e indicación de origen; flechas dentro y fuera (Figs. 11 a 14)",
    pasos: [
      {
        solo: true,
        texto: "El extremo más habitual es la **flecha**: dos trazos cortos que forman entre $15°$ y $90°$; puede ser **abierta**, **cerrada** o **llena**. También se usa el **trazo oblicuo**. La **indicación de origen** es un pequeño **círculo** de unos 3 mm. En un mismo dibujo, un solo tipo y tamaño de extremo.",
        items: [
          ...muestra(60, 120, "abierta"), txt([105, 165], "abierta", "azul", 14),
          ...muestra(230, 120, "cerrada"), txt([275, 165], "cerrada", "azul", 14),
          ...muestra(400, 120, "llena"), txt([445, 165], "llena", "azul", 14),
          ...muestra(145, 250, "oblicuo"), txt([190, 295], "trazo oblicuo", "azul", 14),
          ...muestra(355, 250, "origen"), txt([400, 295], "indicación de origen", "azul", 14),
        ],
      },
      {
        solo: true,
        texto: "Las flechas se colocan **dentro** de los límites de la línea de cota. Si no hay espacio, van **por fuera**, y la línea de cota se prolonga para poner la cifra. Si tampoco caben, se sustituyen por un **trazo oblicuo** o un **punto**.",
        items: [
          pieza(rect(60, 120, 240, 170)), ...cotaH(60, 240, 170, 170, 205, "40"), txt([150, 250], "dentro", "azul", 15),
          pieza(rect(290, 120, 362, 170)), gruesa([340, 120], [340, 170]), gruesa([348, 120], [348, 170]),
          fina([340, 173], [340, 212]), fina([348, 173], [348, 212]), flecha([318, 205], [340, 205]), flecha([370, 205], [348, 205]), fina([370, 205], [395, 205]), txt([386, 199], "2", TINTA, NUM), txt([340, 250], "fuera", "azul", 15),
          pieza(rect(420, 120, 556, 170)), ...[460, 468, 476].map((x) => gruesa([x, 120], [x, 170])),
          ...[420, 460, 468, 476, 556].map((x) => fina([x, 173], [x, 212])), fina([420, 205], [556, 205]),
          seg([454, 211], [466, 199], TINTA, false, 2.4), seg([462, 211], [474, 199], TINTA, false, 2.4), seg([470, 211], [482, 199], TINTA, false, 2.4),
          flecha([440, 205], [420, 205]), flecha([516, 205], [556, 205]), txt([440, 199], "20", TINTA, 13), txt([464, 222], "2", TINTA, 12), txt([472, 236], "2", TINTA, 12), txt([516, 199], "20", TINTA, 13),
          txt([488, 250], "trazos oblicuos", "azul", 15),
        ],
      },
    ],
  };
};

const lineasCota = (): Diagrama => ({
  label: "Reglas de las líneas de cota y auxiliares (Figs. 4 a 10)",
  pasos: [
    {
      solo: true,
      texto: "Las líneas de cota se separan lo suficiente para leer bien las cifras, y la **más corta** va **más cerca** de la pieza: así las auxiliares de una no cortan a las otras líneas de cota. Las líneas de cota **nunca se cortan** entre sí.",
      items: [pieza([[80, 140], [130, 140], [130, 155], [330, 155], [330, 185], [130, 185], [130, 200], [80, 200]]), eje([66, 170], [344, 170]),
        ...cotaH(130, 330, 185, 185, 230, "100"), ...cotaH(80, 330, 200, 185, 262, "125")],
    },
    {
      solo: true,
      texto: "**No** se usa como línea de cota un **eje** ni un **contorno**: el diámetro se acota con su propia línea de cota y sus auxiliares, que sí pueden prolongar los ejes o los contornos.",
      items: [
        pieza(rect(60, 110, 260, 250)), circulo([160, 180], 36), eje([110, 180], [210, 180]), eje([160, 130], [160, 230]),
        flecha([160, 180], [124, 180], "rojo"), flecha([160, 180], [196, 180], "rojo"), txt([140, 174], "16", "rojo", NUM), mal([160, 290]),
        pieza(rect(330, 110, 530, 250)), circulo([430, 180], 36), eje([380, 180], [480, 180]), eje([430, 130], [430, 230]),
        ...cotaH(394, 466, 110, 110, 85, "Ø16"), bien([430, 290]),
      ],
    },
    {
      solo: true,
      texto: "La línea de cota se dibuja **sin interrupción** aunque la pieza esté representada con una **vista interrumpida**: la cifra da siempre la longitud **real** completa.",
      items: [pieza([[80, 150], [250, 150], [250, 210], [80, 210]]), pieza([[330, 150], [500, 150], [500, 210], [330, 210]]),
        lin([[250, 150], [244, 165], [256, 180], [244, 195], [250, 210]], TINTA, false, F), lin([[330, 150], [324, 165], [336, 180], [324, 195], [330, 210]], TINTA, false, F),
        ...cotaH(80, 500, 210, 210, 250, "1200"), eje([66, 180], [514, 180])],
    },
    {
      solo: true,
      texto: "Las auxiliares son, en general, **perpendiculares** al elemento; si hace falta, pueden ser **oblicuas**, pero paralelas entre sí. En una arista redondeada, la auxiliar sale del **punto de intersección** de las líneas de construcción, que se prolongan un poco.",
      items: [
        lin([[100, 250], [100, 140], ...arcoPts([140, 140], 40, 180, 90), [330, 100], [330, 250], [100, 250]], TINTA, false, G),
        fina([100, 140], [100, 92]), fina([140, 100], [92, 100]), fina([100, 97], [100, 60]), fina([330, 97], [330, 60]),
        flecha([215, 68], [100, 68]), flecha([215, 68], [330, 68]), txt([215, 62], "115", TINTA, NUM),
        txt([215, 300], "auxiliar desde la intersección", "azul", 15),
      ],
    },
  ],
});

/* ───────────── 3. Cifras de cota y símbolos ───────────── */

const cifras = (): Diagrama => {
  const p: Pt[] = [[140, 120], [360, 120], [420, 180], [420, 220], [140, 220]];
  const n: Pt = [Math.SQRT1_2, -Math.SQRT1_2];
  const a: Pt = [360, 120];
  const b: Pt = [420, 180];
  const o = (q: Pt, k: number): Pt => [q[0] + k * n[0], q[1] + k * n[1]];
  return {
    label: "Inscripción de las cifras de cota: Método 1 y Método 2 (Figs. 16 a 21)",
    pasos: [
      {
        solo: true,
        texto: "**Método 1**: las cifras se colocan **paralelas** a su línea de cota, hacia el **centro**, **encima** y un poco separadas de ella. Se leen desde **abajo** o desde la **derecha** del plano; en las líneas oblicuas, girando con ellas. Ninguna línea debe cruzar una cifra.",
        items: [pieza(p), ...cotaH(140, 420, 220, 220, 255, "140"), ...cotaV(120, 220, 140, 140, 110, "50"),
          fina(o(a, 3), o(a, 34)), fina(o(b, 3), o(b, 34)), flecha(o([390, 150], 28), o(a, 28)), flecha(o([390, 150], 28), o(b, 28)), txt(o([390, 150], 36), "85", TINTA, NUM, "middle", 45)],
      },
      {
        solo: true,
        texto: "En cualquier dirección, la cifra se orienta para leerse desde abajo o desde la derecha, girando con su línea de cota.",
        items: [...Array.from({ length: 12 }, (_, i) => i * 30).flatMap((ang) => {
          const r = (ang * Math.PI) / 180;
          const d: Pt = [Math.cos(r), -Math.sin(r)];
          const c: Pt = [300, 185];
          const p1: Pt = [c[0] + 50 * d[0], c[1] + 50 * d[1]];
          const p2: Pt = [c[0] + 130 * d[0], c[1] + 130 * d[1]];
          let rot = -ang;
          while (rot <= -90) rot += 180;
          while (rot > 90) rot -= 180;
          const nn: Pt = [Math.cos(((rot - 90) * Math.PI) / 180), Math.sin(((rot - 90) * Math.PI) / 180)];
          const m: Pt = [(p1[0] + p2[0]) / 2 + 8 * nn[0], (p1[1] + p2[1]) / 2 + 8 * nn[1]];
          return [flecha(p1, p2), txt(m, "20", TINTA, 14, "middle", rot)];
        })],
      },
      {
        solo: true,
        texto: "**Método 2**: todas las cifras se escriben **horizontales**, para leerse desde abajo; las líneas de cota no horizontales se **interrumpen** hacia el centro para poner la cifra. En un mismo dibujo se usa **un solo método**.",
        items: [pieza(p), ...cotaH(140, 420, 220, 220, 255, "140"),
          fina([137, 120], [103, 120]), fina([137, 220], [103, 220]), flecha([110, 158], [110, 120]), flecha([110, 182], [110, 220]), txt([110, 176], "50", TINTA, NUM)],
      },
    ],
  };
};

const cifrasCasos = (): Diagrama => ({
  label: "Cifras de cota cuando falta espacio y cotas que no están a escala (Figs. 24 a 26)",
  pasos: [
    {
      texto: "Si falta espacio, la cifra se coloca **encima de la prolongación** de la línea de cota, por fuera de uno de los extremos.",
      items: [pieza(rect(60, 120, 260, 180)), gruesa([150, 120], [150, 180]), gruesa([160, 120], [160, 180]),
        fina([150, 183], [150, 222]), fina([160, 183], [160, 222]), flecha([128, 215], [150, 215]), flecha([182, 215], [160, 215]), fina([182, 215], [215, 215]), txt([200, 209], "2,5", TINTA, NUM)],
    },
    {
      texto: "O se pone sobre el extremo de una **línea de referencia** muy corta que termina en la línea de cota.",
      items: [pieza(rect(330, 120, 530, 180)), gruesa([420, 120], [420, 180]), gruesa([428, 120], [428, 180]),
        fina([420, 183], [420, 222]), fina([428, 183], [428, 222]), flecha([398, 215], [420, 215]), flecha([450, 215], [428, 215]),
        fina([424, 215], [444, 245]), fina([444, 245], [468, 245]), txt([456, 239], "2", TINTA, NUM)],
    },
    {
      texto: "Si una cota **no está a escala** (por ejemplo, tras modificar la pieza sin redibujarla), su cifra se **subraya** con un trazo continuo grueso.",
      items: [pieza(rect(150, 310, 450, 350)), fina([150, 307], [150, 273]), fina([450, 307], [450, 273]), flecha([300, 280], [150, 280]), flecha([300, 280], [450, 280]), txt([300, 268], "28", TINTA, NUM), gruesa([291, 272], [309, 272])],
    },
  ],
});

const simbolos = (): Diagrama => ({
  label: "Símbolos que preceden a la cifra de cota: Ø, R, □, SØ y SR (Figs. 15 y 27 a 31)",
  pasos: [
    {
      solo: true,
      texto: "Los **símbolos** preceden a la cifra y ayudan a identificar la forma: **Ø diámetro**. En un eje visto de lado, el diámetro se acota sin necesidad de dibujar la vista circular.",
      items: [pieza([[120, 130], [200, 130], [200, 140], [360, 140], [360, 200], [200, 200], [200, 210], [120, 210]]), eje([106, 170], [374, 170]),
        ...cotaV(130, 210, 120, 120, 90, "Ø40"), ...cotaV(140, 200, 360, 360, 395, "Ø30")],
    },
    {
      solo: true,
      texto: "**R radio**: la línea de cota sale del centro (o de su dirección) y lleva **una sola flecha**, que toca el arco por dentro o por fuera según su tamaño. Si el radio se deduce de otras cotas, basta la flecha y la letra R, sin cifra.",
      items: [lin([[150, 120], [330, 120], ...arcoPts([330, 170], 50, 90, 0).slice(1), [380, 260], [150, 260], [150, 120]], TINTA, false, G),
        fina([324, 170], [336, 170]), fina([330, 164], [330, 176]), flecha([330, 170], [365.4, 134.6]), txt([344, 140], "R25", TINTA, NUM, "middle", -45)],
    },
    {
      solo: true,
      texto: "**□ cuadrado**: una barra de sección cuadrada se acota con una sola cota. Las diagonales finas cruzadas indican que esa cara es **plana**.",
      items: [pieza(rect(200, 140, 400, 220)), fina([200, 140], [400, 220]), fina([200, 220], [400, 140]), ...cotaV(140, 220, 400, 400, 430, ""), txt([424, 186], "40", TINTA, NUM, "middle", -90), poli([[414, 205], [424, 205], [424, 195], [414, 195]], TINTA, 0, false)],
    },
    {
      solo: true,
      texto: "**SØ** y **SR** son el diámetro y el radio de una **esfera**. Los símbolos Ø y □ pueden omitirse si la forma se ve con claridad en el dibujo.",
      items: [circulo([300, 200], 60), eje([228, 200], [372, 200]), eje([300, 128], [300, 272]), ...cotaH(240, 360, 200, 200, 115, "SØ50")],
    },
  ],
});

/* ───────────── 4. Disposición de las cotas ───────────── */

/** Perfil escalonado de las Figs. 32 a 35: los escalones suben hacia la derecha; las cotas, por encima. */
const X = [80, 180, 300, 400];
const TOP = [200, 170, 140, 140];
const perfil = (): Item => pieza([[80, 250], [80, 200], [180, 200], [180, 170], [300, 170], [300, 140], [400, 140], [400, 250]]);

const sistemas = (): Diagrama => ({
  label: "Acotación en serie, en paralelo, con cotas superpuestas y combinada (Figs. 32 a 35 y 41)",
  pasos: [
    {
      solo: true,
      texto: "**En serie** (en cadena): cada cota empieza donde acaba la anterior. Los errores de cada medida se **acumulan**, así que solo se usa cuando esa acumulación no afecta a la función de la pieza.",
      items: [perfil(), ...cotaH(80, 180, 200, 170, 110, "50"), ...cotaH(180, 300, 170, 140, 110, "60"), ...cotaH(300, 400, 140, 140, 110, "50")],
    },
    {
      solo: true,
      texto: "**En paralelo**: todas las cotas de una misma dirección parten de un **elemento común**, con las líneas de cota paralelas y bien separadas. El error de cada una no depende de las demás.",
      items: [perfil(), ...cotaH(80, 180, 200, 170, 110, "50"), ...cotaH(80, 300, 200, 140, 85, "110"), ...cotaH(80, 400, 200, 140, 60, "160")],
    },
    {
      solo: true,
      texto: "**Con cotas superpuestas**: una acotación en paralelo simplificada, para cuando falta espacio. Una sola línea de cota con la **indicación de origen** y una flecha en cada elemento; las cifras, junto a la flecha y alineadas con su auxiliar.",
      items: [perfil(), fina([80, 110], [400, 110]), circulo([80, 110], 4, F),
        ...X.flatMap((x, i) => [fina([x, TOP[i] - 3], [x, 103]), ...(i > 0 ? [flecha([x - 20, 110], [x, 110])] : []), txt([x - 5, 100], String([0, 50, 110, 160][i]), TINTA, NUM, "start", -90)])],
    },
    {
      solo: true,
      texto: "**Combinada**: en un mismo dibujo se mezclan cotas únicas, en serie y desde un elemento común, según lo que importe en cada caso. Aquí, los dos primeros escalones en serie y la longitud total desde el origen.",
      items: [perfil(), ...cotaH(80, 180, 200, 170, 110, "50"), ...cotaH(180, 300, 170, 140, 110, "60"), ...cotaH(80, 400, 200, 140, 75, "160")],
    },
  ],
});

const coordenadas = (): Diagrama => {
  const O: Pt = [100, 300];
  const agujeros: [Pt, number][] = [[[130, 270], 10], [[130, 120], 8], [[230, 150], 12], [[210, 230], 9], [[300, 190], 14]];
  const mm = (px: number) => String(px / 2).replace(".", ",");
  return {
    label: "Acotación por coordenadas con una tabla (Fig. 37)",
    pasos: [
      {
        texto: "Cuando hay muchos elementos, en lugar de dibujar todas las cotas se puede acotar **por coordenadas**: cada elemento se numera y se da su posición respecto de unos **ejes X e Y** con origen en la pieza.",
        items: [pieza(rect(100, 80, 340, 300)), flecha(O, [370, 300], "azul"), flecha(O, [100, 50], "azul"), txt([378, 306], "X", "azul", 16, "start"), txt([100, 42], "Y", "azul", 16), txt([92, 318], "0", "azul", 15),
          ...agujeros.flatMap(([c, r], i) => [circulo(c, r), eje([c[0] - r - 5, c[1]], [c[0] + r + 5, c[1]]), eje([c[0], c[1] - r - 5], [c[0], c[1] + r + 5]), txt([c[0] + r + 8, c[1] - r], String(i + 1), "azul", 14, "start")])],
      },
      {
        texto: "Las cifras se reúnen en una **tabla**: para cada número, su X, su Y y su diámetro. El dibujo queda limpio y las medidas se leen de un vistazo.",
        items: [
          fina([400, 90], [580, 90]), fina([400, 120], [580, 120]), ...agujeros.map((_, i) => fina([400, 150 + i * 30], [580, 150 + i * 30])),
          ...[400, 440, 490, 535, 580].map((x) => fina([x, 90], [x, 270])),
          ...["", "X", "Y", "Ø"].map((s, j) => txt([[420, 465, 512, 557][j], 111], s, "azul", 15)),
          ...agujeros.flatMap(([c, r], i) => [txt([420, 141 + i * 30], String(i + 1), "azul", 14), txt([465, 141 + i * 30], mm(c[0] - O[0]), TINTA, 14), txt([512, 141 + i * 30], mm(O[1] - c[1]), TINTA, 14), txt([557, 141 + i * 30], mm(2 * r), TINTA, 14)]),
        ],
      },
    ],
  };
};

/* ───────────── 5. Indicaciones especiales ───────────── */

const arcos = (): Diagrama => {
  const sector = (cx: number, cy: number): Item[] => [lin(arcoPts([cx, cy], 90, 50, 130), TINTA, false, G), lin(arcoPts([cx, cy], 60, 50, 130), TINTA, false, G),
    gruesa(arcoPts([cx, cy], 60, 50, 50, 1)[0]!, arcoPts([cx, cy], 90, 50, 50, 1)[0]!), gruesa(arcoPts([cx, cy], 60, 130, 130, 1)[0]!, arcoPts([cx, cy], 90, 130, 130, 1)[0]!)];
  const pa = (cx: number, cy: number, r: number, a: number): Pt => [cx + r * Math.cos((a * Math.PI) / 180), cy - r * Math.sin((a * Math.PI) / 180)];
  return {
    label: "Acotación de cuerdas, arcos y ángulos (Fig. 43)",
    pasos: [
      {
        texto: "Una **cuerda** se acota con una línea de cota **recta** entre sus extremos.",
        items: [...sector(110, 300), ...cotaH(pa(110, 300, 90, 130)[0], pa(110, 300, 90, 50)[0], pa(110, 300, 90, 130)[1], pa(110, 300, 90, 50)[1], 175, "116"), txt([110, 335], "cuerda", "azul", 15)],
      },
      {
        texto: "Un **arco** se acota con una línea de cota **concéntrica** con él; sobre la cifra se pone el signo $\\frown$.",
        items: [...sector(300, 300), fina(pa(300, 300, 93, 50), pa(300, 300, 122, 50)), fina(pa(300, 300, 93, 130), pa(300, 300, 122, 130)),
          lin(arcoPts([300, 300], 115, 52, 128), TINTA, false, F), flecha(pa(300, 300, 115, 60), pa(300, 300, 115, 50)), flecha(pa(300, 300, 115, 120), pa(300, 300, 115, 130)), txt([300, 177], "⌒126", TINTA, NUM), txt([300, 335], "arco", "azul", 15)],
      },
      {
        texto: "Un **ángulo** se acota con un arco de cota cuyo centro es el **vértice**; las auxiliares son la prolongación de los lados.",
        items: [...sector(490, 300), fina(pa(490, 300, 93, 50), pa(490, 300, 125, 50)), fina(pa(490, 300, 93, 130), pa(490, 300, 125, 130)),
          lin(arcoPts([490, 300], 118, 52, 128), TINTA, false, F), flecha(pa(490, 300, 118, 60), pa(490, 300, 118, 50)), flecha(pa(490, 300, 118, 120), pa(490, 300, 118, 130)), txt([490, 172], "80°", TINTA, NUM), txt([490, 335], "ángulo", "azul", 15)],
      },
    ],
  };
};

const repetidos = (): Diagrama => {
  const xs = [0, 1, 2, 3, 4, 5].map((k) => 120 + 72 * k);
  const barra = (): Item[] => [pieza(rect(60, 150, 540, 200)), ...xs.flatMap((x) => [circulo([x, 175], 9), eje([x - 14, 175], [x + 14, 175]), eje([x, 161], [x, 189])])];
  return {
    label: "Elementos equidistantes y repetitivos (Figs. 45 a 50)",
    pasos: [
      {
        solo: true,
        texto: "Los **elementos equidistantes** se acotan de forma simplificada: el número de intervalos por su longitud y, entre paréntesis, la longitud total, que es una cota auxiliar: $5 \\times 18\\ (= 90)$.",
        items: [...barra(), ...cotaH(60, 120, 200, 189, 235, "15"), ...cotaH(120, 480, 189, 189, 235, "5 × 18 (= 90)")],
      },
      {
        solo: true,
        texto: "Los **elementos repetitivos** del mismo tamaño no se acotan uno a uno: se indica el número de elementos y su medida, $6 \\times Ø8$ (o «6 agujeros Ø8»), con una línea de referencia a uno de ellos.",
        items: [...barra(), flecha([160, 110], [126, 168]), fina([160, 110], [250, 110]), txt([205, 104], "6 × Ø8", TINTA, NUM), ...cotaH(60, 120, 200, 189, 235, "15"), ...cotaH(120, 480, 189, 189, 235, "5 × 18 (= 90)")],
      },
    ],
  };
};

const chaflanes = (): Diagrama => {
  const eje45 = (): Item[] => [pieza([[150, 140], [380, 140], [400, 160], [400, 200], [380, 220], [150, 220]]), gruesa([380, 140], [380, 220]), eje([136, 180], [414, 180])];
  /** Rayado a 45° (línea fina) de un rectángulo: cada raya es (k + t, y1 − t), recortada a [x0, x1]. */
  const rayado = (x0: number, y0: number, x1: number, y1: number): Item[] => {
    const h = y1 - y0;
    const out: Item[] = [];
    for (let k = x0 - h; k < x1; k += 10) {
      const ta = Math.max(0, x0 - k);
      const tb = Math.min(h, x1 - k);
      if (ta < tb) out.push(fina([k + ta, y1 - ta], [k + tb, y1 - tb], "gris"));
    }
    return out;
  };
  return {
    label: "Acotación de chaflanes y avellanados (Figs. 52 a 55)",
    pasos: [
      {
        solo: true,
        texto: "Un **chaflán** se acota con su **longitud** y su **ángulo**.",
        items: [...eje45(), ...cotaH(380, 400, 140, 160, 105, ""), txt([416, 99], "2", TINTA, NUM), lin(arcoPts([380, 220], 34, 0, 45), TINTA, false, F), txt([428, 214], "45°", TINTA, NUM, "start")],
      },
      {
        solo: true,
        texto: "Si el ángulo es de **45°**, la acotación se simplifica: **longitud × 45°** junto a una línea de referencia, $2 \\times 45°$.",
        items: [...eje45(), flecha([440, 110], [392, 150]), fina([440, 110], [500, 110]), txt([470, 104], "2 × 45°", TINTA, NUM)],
      },
      {
        solo: true,
        texto: "Un **avellanado** (el asiento cónico de un tornillo de cabeza plana) se acota con el **diámetro** de la boca y el **ángulo** del cono: $Ø14 \\times 90°$.",
        items: [pieza([[150, 150], [270, 150], [290, 170], [290, 230], [150, 230]], TINTA, 0), pieza([[450, 150], [330, 150], [310, 170], [310, 230], [450, 230]], TINTA, 0), ...rayado(150, 170, 290, 230), ...rayado(150, 150, 270, 170), ...rayado(310, 170, 450, 230), ...rayado(330, 150, 450, 170), eje([300, 120], [300, 245]),
          ...cotaH(270, 330, 150, 150, 92, "Ø14"), fina([270, 150], [252, 132]), fina([330, 150], [348, 132]), lin(arcoPts([300, 180], 58, 45, 135), TINTA, false, F), txt([348, 128], "90°", TINTA, NUM, "start")],
      },
    ],
  };
};

const otras = (): Diagrama => ({
  label: "Letras de referencia, piezas simétricas dibujadas a medias y superficies con especificación particular (Figs. 56, 57 y 59)",
  pasos: [
    {
      solo: true,
      texto: "Para no repetir la misma cota ni trazar largas líneas de referencia, se usan **letras de referencia** asociadas a una nota: $A = 3 \\times Ø12$, $B = 3 \\times Ø8{,}5$.",
      items: [circulo([230, 190], 120), lin(arcoPts([230, 190], 80, 0, 360, 48), "gris", EJE, F),
        ...[0, 1, 2, 3, 4, 5].flatMap((k) => {
          const a = (k * 60 + 30) * Math.PI / 180;
          const c: Pt = [230 + 80 * Math.cos(a), 190 - 80 * Math.sin(a)];
          const r = k % 2 === 0 ? 16 : 11;
          return [circulo(c, r), txt([c[0] + (Math.cos(a) > 0 ? 24 : -24), c[1] - 14], k % 2 === 0 ? "A" : "B", "azul", 16)];
        }),
        txt([390, 300], "A = 3 × Ø12", TINTA, 16, "start"), txt([390, 324], "B = 3 × Ø8,5", TINTA, 16, "start")],
    },
    {
      solo: true,
      texto: "En vistas de **piezas simétricas** dibujadas solo en parte, la línea de cota se prolonga un poco **más allá del eje de simetría** y la segunda flecha se **suprime**.",
      items: [lin([[300, 110], [160, 110], [160, 250], [300, 250]], TINTA, false, G), eje([300, 90], [300, 270]), fina([160, 253], [160, 297]), flecha([318, 290], [160, 290]), txt([240, 284], "200", TINTA, NUM)],
    },
    {
      solo: true,
      texto: "Si una zona de una superficie lleva una **especificación particular** (un tratamiento, por ejemplo), se marca con una línea **gruesa de trazo y punto**, por fuera y paralela a la superficie, y se acotan su posición y su longitud.",
      items: [pieza(rect(120, 170, 480, 240)), eje([106, 205], [494, 205]), seg([300, 158], [430, 158], TINTA, "16 5 3 5", G),
        ...cotaH(120, 300, 170, 158, 120, "90"), ...cotaH(300, 430, 158, 158, 120, "65")],
    },
  ],
});

export const DIAGRAMAS_ACOTACION: Record<string, Diagrama> = {
  "d18-tipos": tipos(),
  "d18-reglas": reglas(),
  "d18-elementos": elementos(),
  "d18-extremos": extremos(),
  "d18-lineas": lineasCota(),
  "d18-cifras": cifras(),
  "d18-cifras-casos": cifrasCasos(),
  "d18-simbolos": simbolos(),
  "d18-sistemas": sistemas(),
  "d18-coordenadas": coordenadas(),
  "d18-arcos": arcos(),
  "d18-repetidos": repetidos(),
  "d18-chaflanes": chaflanes(),
  "d18-otras": otras(),
};

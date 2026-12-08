import { fl, lin, poli, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Dibujo Técnico 2º Bachillerato, tema 1: la geometría en la arquitectura y la ingeniería (RD 243/2022, saber A).
 * No hay libro de 2.º: se sigue el currículo. Lápices: construcciones finas; formas resultantes en grueso.
 */

const TINTA: Color = "blanco";
const G = 3.2;
const F = 1.3;
const fina = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, false, F);
const gruesa = (a: Pt, b: Pt, c: Color = TINTA): Item => seg(a, b, c, false, G);
const circulo = (c: Pt, r: number, col: Color = TINTA, w = G, f = 0): Item => ({ t: "circ", c, r, col, f, w });

/* ───────────── 1. Desde la Revolución Industrial ───────────── */

const revolucion = (): Diagrama => {
  /* Crystal Palace: retícula modular; Torre Eiffel: celosía triangulada; puente colgante: cable parabólico */
  const reticula: Item[] = [];
  for (let i = 0; i <= 6; i += 1) reticula.push(fina([40 + i * 25, 120], [40 + i * 25, 250], "azul"));
  for (let j = 0; j <= 5; j += 1) reticula.push(fina([40, 120 + j * 26], [190, 120 + j * 26], "azul"));
  const torre: Item[] = [lin([[250, 270], [300, 100], [350, 270]], TINTA, false, G), ...[0.25, 0.5, 0.75].map((t) => fina([300 - 50 * t, 100 + 170 * t], [300 + 50 * t, 100 + 170 * t], TINTA)),
    ...[0, 1, 2].flatMap((k) => { const t0 = 0.25 * (k + 1); const t1 = 0.25 * (k + 2); return [fina([300 - 50 * t0, 100 + 170 * t0], [300 + 50 * t1, 100 + 170 * t1], "gris"), fina([300 + 50 * t0, 100 + 170 * t0], [300 - 50 * t1, 100 + 170 * t1], "gris")]; })];
  /* el cable cuelga entre las torres: arriba en los apoyos (y = 120) y abajo en el centro (y = 195) */
  const cableY = (x: number) => { const u = (x - 490) / 90; return 195 - 75 * u * u; };
  const parab = Array.from({ length: 31 }, (_, i) => { const x = 400 + (i / 30) * 180; return [x, cableY(x)] as Pt; });
  return {
    label: "La Revolución Industrial: nuevos materiales y estructuras geométricas",
    pasos: [
      {
        texto: "La **Revolución Industrial** (siglos XVIII-XIX) trae el **hierro**, el **acero**, el **vidrio** plano y después el **hormigón armado**. Aparece la **prefabricación**: piezas repetidas sobre una **retícula modular**, como en el **Crystal Palace** de Paxton (Londres, 1851).",
        items: [...reticula, poli([[40, 120], [190, 120], [190, 250], [40, 250]], "azul", 0.06), txt([115, 285], "módulo repetido", "azul", 15)],
      },
      {
        texto: "La **ingeniería** se acerca a la arquitectura: la forma sale del **cálculo**. La **Torre Eiffel** (1889) es una celosía de barras **trianguladas**: el triángulo es indeformable y reparte los esfuerzos.",
        items: [...torre, txt([300, 295], "celosía triangulada", TINTA, 15)],
      },
      {
        texto: "En los **puentes colgantes** el cable, con el tablero colgado de forma uniforme, adopta la forma de una **parábola**. El dibujo técnico se convierte en el **lenguaje común** de quien proyecta, calcula y construye.",
        items: [lin(parab, "naranja", false, G), gruesa([400, 210], [580, 210]), gruesa([400, 210], [400, 120]), gruesa([580, 210], [580, 120]), ...[430, 460, 490, 520, 550].map((x) => fina([x, 210], [x, cableY(x)], "gris")), txt([490, 245], "cable parabólico", "naranja", 15)],
      },
    ],
  };
};

const cosh = (x: number) => (Math.exp(x) + Math.exp(-x)) / 2;
const autores = (): Diagrama => {
  /* catenaria y parábola con la misma luz (200) y flecha (150) */
  const a = 38; // parámetro de la catenaria (pequeño: se separa más de la parábola)
  const xm = 100;
  const k = 150 / (cosh(xm / a) - 1);
  /* la cadena cuelga: extremos arriba (y = 90) y centro abajo (y = 240) */
  const cat = Array.from({ length: 41 }, (_, i) => { const x = -xm + (i / 40) * 2 * xm; return [160 + x, 240 - k * (cosh(x / a) - 1)] as Pt; });
  const par = Array.from({ length: 41 }, (_, i) => { const x = -xm + (i / 40) * 2 * xm; return [160 + x, 240 - 150 * (x / xm) ** 2] as Pt; });
  /* invertida: arco con los arranques abajo (y = 330) y la clave arriba (y = 180) */
  const arco = Array.from({ length: 41 }, (_, i) => { const x = -xm + (i / 40) * 2 * xm; return [160 + x, 180 + k * (cosh(x / a) - 1)] as Pt; });
  /* paraboloide hiperbólico: dos familias de rectas en un cuadrilátero alabeado (perspectiva sencilla) */
  const H = (u: number, v: number): Pt => { const x = (u - 0.5) * 160; const y = (v - 0.5) * 160; const z = (x * y) / 140; return [450 + x + 0.45 * y, 210 - z - 0.3 * y]; };
  const hypar: Item[] = [];
  for (let i = 0; i <= 8; i += 1) {
    hypar.push(fina(H(i / 8, 0), H(i / 8, 1), "verde"), fina(H(0, i / 8), H(1, i / 8), "verde"));
  }
  return {
    label: "Gaudí y la catenaria, Candela y el paraboloide hiperbólico, Fuller y la cúpula geodésica",
    pasos: [
      {
        texto: "**Antoni Gaudí** colgaba cadenas con pesos (maquetas **funiculares**): una cadena colgada adopta la forma de la **catenaria** y solo trabaja a **tracción**. Invertida, el arco trabaja todo a **compresión**. Con la misma luz y flecha, la catenaria es algo más abierta que la **parábola**.",
        items: [lin(cat, "azul", false, G), lin(par, "naranja", true, 1.8), txt([160, 70], "cadena colgada", "azul", 15), txt([280, 160], "catenaria", "azul", 15, "start"), txt([280, 182], "parábola", "naranja", 15, "start")],
        dura: 1,
      },
      {
        texto: "Invertida, la catenaria da el **arco catenario** de Gaudí (Casa Batlló, Colegio de las Teresianas): sin flexiones, la piedra o el ladrillo trabajan solo a compresión.",
        items: [lin(arco, "azul", false, G), gruesa([40, 330], [280, 330]), txt([160, 355], "arco catenario", "azul", 15)],
      },
      {
        texto: "**Félix Candela** construyó **cascarones** de hormigón muy finos con forma de **paraboloide hiperbólico**: una superficie de doble curvatura que se encofra con **tablas rectas**. **Buckminster Fuller** popularizó la **cúpula geodésica**, de triángulos, y **Frei Otto**, las cubiertas **tensadas** de cables y membranas.",
        items: [...hypar, poli([H(0, 0), H(1, 0), H(1, 1), H(0, 1)], "verde", 0.08), txt([450, 330], "paraboloide hiperbólico", "verde", 15)],
      },
    ],
  };
};

/* ───────────── 2. Superficies regladas ───────────── */

const regladas = (): Diagrama => {
  const cil: Item[] = [];
  for (let i = 0; i <= 8; i += 1) { const x = 60 + i * 15; cil.push(fina([x, 120], [x, 260], "azul")); }
  const cono: Item[] = [];
  for (let i = 0; i <= 8; i += 1) cono.push(fina([300, 110], [240 + i * 15, 260], "naranja"));
  return {
    label: "Superficies regladas: generadas por el movimiento de una recta",
    pasos: [
      {
        texto: "Una **superficie reglada** se genera con el movimiento de una **recta**, la **generatriz**: por cada uno de sus puntos pasa al menos una recta contenida en ella. El **cilindro**: la generatriz se mueve paralela a sí misma por una curva directriz.",
        items: [...cil, gruesa([60, 120], [180, 120], "azul"), gruesa([60, 260], [180, 260], "azul"), txt([120, 290], "cilindro", "azul", 15)],
      },
      {
        texto: "El **cono**: todas las generatrices pasan por un punto, el **vértice**. También son regladas el **plano**, el **helicoide**, el **hiperboloide de una hoja** y el **paraboloide hiperbólico**; **no** lo son la esfera, el elipsoide ni el toro.",
        items: [...cono, gruesa([240, 260], [360, 260], "naranja"), pt([300, 110], "V", "naranja", 12, -6), txt([300, 290], "cono", "naranja", 15)],
      },
      {
        texto: "Por eso son tan útiles en construcción: tienen **formas curvas** pero se fabrican con **barras rectas**, tablas o encofrados rectilíneos.",
        items: [txt([480, 190], "curvas con rectas", "verde", 18)],
      },
    ],
  };
};

const hiperboloide = (): Diagrama => {
  /* alzado de un hiperboloide de una hoja: generatrices entre la circunferencia de abajo y la de arriba girada 120° */
  const R = 110;
  const cx = 300;
  const ya = 90;
  const yb = 310;
  const giro = (120 * Math.PI) / 180;
  const gen: Item[] = [];
  const n = 16;
  for (let i = 0; i < n; i += 1) {
    const t = (i / n) * 2 * Math.PI;
    const xb = cx + R * Math.cos(t);
    const xa = cx + R * Math.cos(t + giro);
    gen.push(fina([xb, yb], [xa, ya], Math.sin(t) < 0 ? "gris" : "azul"));
  }
  /* contorno: hipérbola del alzado, garganta de radio R·cos(giro/2) */
  const r0 = R * Math.cos(giro / 2);
  const cont = (s: 1 | -1) => Array.from({ length: 31 }, (_, i) => { const y = ya + (i / 30) * (yb - ya); const v = (y - (ya + yb) / 2) / ((yb - ya) / 2); return [cx + s * Math.sqrt(r0 * r0 + (R * R - r0 * r0) * v * v), y] as Pt; });
  return {
    label: "Hiperboloide de una hoja generado por rectas: torres de refrigeración y la obra de Shújov",
    pasos: [
      {
        texto: "Se unen con **rectas** los puntos de dos circunferencias paralelas, pero cada uno con el de arriba **girado** un ángulo. Las rectas se cruzan: ninguna es paralela al eje ni pasa por él.",
        items: [gruesa([cx - R, ya], [cx + R, ya]), gruesa([cx - R, yb], [cx + R, yb]), seg([cx, ya - 20], [cx, yb + 20], "gris", "14 4 2 4", F), ...gen],
      },
      {
        texto: "La superficie que forman es un **hiperboloide de una hoja**: su contorno es una **hipérbola** y su sección más estrecha, la **garganta**. Cuanto más se gira, más estrecha es la garganta. Es la forma de las **torres de refrigeración** y de las torres de celosía de **Shújov**.",
        items: [lin(cont(1), "naranja", false, G), lin(cont(-1), "naranja", false, G), fl([cx, (ya + yb) / 2], [cx + r0, (ya + yb) / 2], "naranja", 1.6), txt([cx + r0 + 10, (ya + yb) / 2 + 5], "garganta", "naranja", 15, "start")],
      },
    ],
  };
};

/* ───────────── 3. Técnicas digitales ───────────── */

const parametrico = (): Diagrama => {
  const fachada = (A: Pt, c: Color): Item[] => {
    const out: Item[] = [poli([[60, 80], [540, 80], [540, 320], [60, 320]], TINTA, 0.04)];
    for (let i = 0; i < 12; i += 1) {
      for (let j = 0; j < 6; j += 1) {
        const p: Pt = [80 + i * 40, 100 + j * 40];
        const d = Math.hypot(p[0] - A[0], p[1] - A[1]);
        const r = Math.max(3, 17 - d / 18);
        out.push(circulo(p, r, c, 1.6, 0.25));
      }
    }
    return out;
  };
  return {
    label: "Diseño paramétrico: una regla y un parámetro generan la fachada",
    pasos: [
      {
        solo: true,
        texto: "En el **diseño paramétrico** la forma se describe con **parámetros y reglas**. Aquí, una fachada de huecos circulares con una regla: el radio de cada hueco **disminuye** con su distancia a un punto **atractor**.",
        items: [...fachada([150, 140], "azul"), pt([150, 140], "atractor", "rojo", 0, -16)],
      },
      {
        solo: true,
        texto: "Si se mueve el atractor (un **parámetro**), el modelo se **recalcula** solo y sale otra fachada. Es la base del CAD paramétrico y del **BIM**, que guarda la geometría y los datos de todo el edificio en un modelo.",
        items: [...fachada([440, 270], "verde"), pt([440, 270], "atractor", "rojo", 0, -16)],
      },
    ],
  };
};

const fabricacion = (): Diagrama => {
  const malla: Item[] = [];
  for (let i = 0; i < 5; i += 1) for (let j = 0; j < 3; j += 1) {
    const x = 40 + i * 30;
    const y = 160 + j * 30;
    malla.push(poli([[x, y], [x + 30, y], [x, y + 30]], "azul", 0.05 + 0.08 * ((i + j) % 3), false), poli([[x + 30, y], [x + 30, y + 30], [x, y + 30]], "azul", 0.05 + 0.08 * ((i + j + 1) % 3), false));
  }
  return {
    label: "Del modelo digital a la obra: simulación, fabricación digital y gemelo digital",
    pasos: [
      {
        texto: "Desde el **Sketchpad** de Ivan Sutherland (1963) el ordenador dibuja. Antes de construir, la **simulación** por **elementos finitos** divide la pieza en una **malla** y calcula cómo trabaja; la optimización topológica quita el material que no trabaja.",
        items: [...malla, txt([115, 275], "malla de elementos finitos", "azul", 14)],
      },
      {
        texto: "La **fabricación digital** (corte y fresado **CNC**, **impresión 3D**, robots) convierte el modelo en piezas exactas. Las formas libres de **Frank Gehry** (Guggenheim de Bilbao, 1997) se definieron así, panel a panel.",
        items: [poli([[250, 260], [370, 260], [370, 280], [250, 280]], TINTA, 0.15), lin([[260, 260], [275, 220], [295, 245], [315, 205], [340, 240], [360, 225], [360, 260]], "naranja", false, G), seg([310, 150], [310, 200], TINTA, false, 4), poli([[300, 130], [320, 130], [320, 150], [300, 150]], TINTA, 0.3), txt([310, 305], "impresión 3D", "naranja", 14)],
      },
      {
        texto: "El **gemelo digital** enlaza el modelo con el edificio real mediante sensores, para mantenerlo; la **realidad aumentada** lo superpone a la obra para replantear. El reto: que todo siga teniendo una **geometría rigurosa** que se pueda construir.",
        items: [poli([[430, 150], [530, 150], [530, 270], [430, 270]], "verde", 0.08), lin([[430, 150], [480, 110], [530, 150]], "verde", false, G), ...([[455, 190], [505, 190], [455, 235], [505, 235]] as Pt[]).map((p) => circulo(p, 6, "rojo", 1.6, 0.6)), txt([480, 305], "gemelo digital", "verde", 14)],
      },
    ],
  };
};

export const DIAGRAMAS_DT2_ARQUITECTURA: Record<string, Diagrama> = {
  "d2-1-revolucion": revolucion(),
  "d2-1-autores": autores(),
  "d2-1-regladas": regladas(),
  "d2-1-hiperboloide": hiperboloide(),
  "d2-1-parametrico": parametrico(),
  "d2-1-fabricacion": fabricacion(),
};

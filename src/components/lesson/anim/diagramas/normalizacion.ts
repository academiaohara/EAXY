import { fl, lin, poli, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Tema 16 (normalización: principios generales de representación), en la hoja de dibujo y siguiendo el libro (págs. 147-162).
 * Lápices normalizados (Tabla 1): contornos y aristas vistos, continua gruesa (A); cotas, auxiliares, proyección y
 * referencia, continua fina (B); aristas ocultas, fina de trazos (F); ejes, fina de trazo y punto (G).
 * Las lecciones de formatos y simbología no salen del libro: mantienen el temario del curso con el mismo estilo.
 */

const TINTA: Color = "blanco";
/** Grosores en la hoja (se multiplican por 0,62 al dibujar). */
const G = 3.4;
const F = 1.3;
const EJE = "14 4 2 4";
const DOBLE = "14 4 2 4 2 4";

const rect = (x0: number, y0: number, x1: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
/** Contorno visto (continua gruesa) de un polígono cerrado. */
const vista = (p: Pt[], c: Color = TINTA, f = 0): Item => ({ t: "poli", p, c, f, w: G });
const gruesa = (a: Pt, b: Pt, c: Color = TINTA): Item => seg(a, b, c, false, G);
const fina = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, false, F);
const oculta = (a: Pt, b: Pt, c: Color = TINTA): Item => seg(a, b, c, true, F);
const eje = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, EJE, F);
/** Caja de un esquema: rectángulo suave con su texto centrado (una o dos líneas). */
function caja(x: number, y: number, w: number, h: number, lineas: string[], c: Color, size = 17): Item[] {
  const items: Item[] = [poli(rect(x, y, x + w, y + h), c, 0.1)];
  const y0 = y + h / 2 - ((lineas.length - 1) * (size + 4)) / 2 + size / 3;
  lineas.forEach((s, i) => items.push(txt([x + w / 2, y0 + i * (size + 4)], s, i === 0 ? c : "gris", i === 0 ? size : size - 4)));
  return items;
}
/** Muestras de puntos de un arco (ángulos en grados, sentido antihorario con y hacia arriba). */
const arcoPts = (c: Pt, r: number, a0: number, a1: number, n = 24): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    return [c[0] + r * Math.cos(a), c[1] - r * Math.sin(a)] as Pt;
  });
/** Cota horizontal (Método 1): auxiliares, línea de cota con flechas y cifra encima. */
function cotaH(x0: number, x1: number, yPieza: number, y: number, cifra: string): Item[] {
  const m: Pt = [(x0 + x1) / 2, y];
  return [fina([x0, yPieza + 3], [x0, y + 7]), fina([x1, yPieza + 3], [x1, y + 7]), fl(m, [x0, y], "gris", F), fl(m, [x1, y], "gris", F), txt([m[0], y - 7], cifra, TINTA, 15)];
}

/* ───────────── La pieza de las vistas ─────────────
 * Base de largo 120, fondo 70 y alto 30; encima, en la parte de atrás, un bloque de fondo 30 que llega a 75 de alto. */
const LA = 120;
const LB = 70;
const LH = 75;
const LC = 30;
const LBL = 30; // fondo del bloque alto

/** Caballera sencilla del tema 11: x a la derecha, y hacia arriba, z hacia el fondo (sube y se desplaza a la derecha). */
const cab3 = (o: Pt) => (x: number, y: number, z: number): Pt => [o[0] + x + 0.5 * z, o[1] - y - 0.32 * z];
/** Caras vistas de la pieza (de atrás hacia delante), con la pieza en (x0, y0, z0): z0 es la cara de delante. */
function piezaCaras(P: (x: number, y: number, z: number) => Pt, x0: number, y0: number, z0: number, c: Color = "azul"): Item[] {
  const zb = z0 + LB - LBL; // cara delantera del bloque alto
  const z1 = z0 + LB;
  const x1 = x0 + LA;
  const yc = y0 + LC;
  const yh = y0 + LH;
  const cara = (pts: [number, number, number][], f: number) => poli(pts.map(([x, y, z]) => P(x, y, z)), c, f);
  return [
    cara([[x1, yc, zb], [x1, yc, z1], [x1, yh, z1], [x1, yh, zb]], 0.32), // lado derecho del bloque
    cara([[x0, yh, zb], [x1, yh, zb], [x1, yh, z1], [x0, yh, z1]], 0.2), // techo del bloque
    cara([[x0, yc, zb], [x1, yc, zb], [x1, yh, zb], [x0, yh, zb]], 0.12), // frente del bloque
    cara([[x1, y0, z0], [x1, y0, z1], [x1, yc, z1], [x1, yc, z0]], 0.32), // lado derecho de la base
    cara([[x0, yc, z0], [x1, yc, z0], [x1, yc, zb], [x0, yc, zb]], 0.2), // techo de la base
    cara([[x0, y0, z0], [x1, y0, z0], [x1, yc, z0], [x0, yc, z0]], 0.12), // frente de la base
  ];
}

/* ───────────── 1. Normalización ───────────── */

const normalizacion = (): Diagrama => ({
  label: "Qué es la normalización: documentos técnicos, objetivos y clasificación de las normas",
  pasos: [
    {
      solo: true,
      texto: "La **normalización** es el conjunto de especificaciones, reglamentos y **normas** que, con la experiencia, se han establecido para mejorar la calidad de vida. Si un cliente encarga un tornillo **normalizado**, cliente y proveedor se someten a la **misma norma**.",
      items: [
        ...caja(30, 150, 150, 70, ["Cliente", "encarga el tornillo"], "azul"),
        ...caja(420, 150, 150, 70, ["Proveedor", "lo fabrica"], "naranja"),
        ...caja(225, 135, 150, 100, ["Norma", "la misma", "para los dos"], "verde", 19),
        fl([180, 185], [222, 185], "gris", 2.4), fl([420, 185], [378, 185], "gris", 2.4),
      ],
    },
    {
      solo: true,
      texto: "La normalización se expresa en **documentos técnicos**: las **normas** (acuerdos de aceptación general), las **especificaciones** (condiciones que fija el cliente al proveedor, el «pliego de condiciones») y los **reglamentos** (obligatorios por ley, como el Reglamento Electrotécnico de Baja Tensión).",
      items: [
        ...caja(20, 130, 180, 110, ["Normas", "acuerdos de", "aceptación general"], "verde"),
        ...caja(210, 130, 180, 110, ["Especificaciones", "las fija el cliente", "al proveedor"], "azul"),
        ...caja(400, 130, 180, 110, ["Reglamentos", "obligatorios", "por ley"], "rojo"),
      ],
    },
    {
      solo: true,
      texto: "Sus **objetivos** son **definir** (materiales, productos y procesos: garantiza la calidad), **tipificar** (soluciones tipo que permiten la intercambiabilidad y las grandes series) y **simplificar** (menos productos y operaciones). Los fines últimos: **intercambiabilidad**, **garantía** y **economía**.",
      items: [
        ...caja(20, 110, 180, 110, ["Definir", "evita la", "indeterminación"], "azul"),
        ...caja(210, 110, 180, 110, ["Tipificar", "soluciones tipo,", "grandes series"], "naranja"),
        ...caja(400, 110, 180, 110, ["Simplificar", "menos productos", "y operaciones"], "verde"),
        txt([300, 275], "Intercambiabilidad · garantía · economía", TINTA, 19),
      ],
    },
    {
      solo: true,
      texto: "Por su campo de aplicación, las normas son **nacionales** (oficiales, de sector o de empresa) o **internacionales** (ISO, CEI…). En España las oficiales son las **UNE**, que publica la asociación UNE (antes AENOR) a través de sus comisiones técnicas de normalización.",
      items: [
        ...caja(30, 165, 120, 50, ["Normas"], TINTA, 19),
        lin([[150, 190], [190, 190], [190, 110], [230, 110]], "gris", false, 2), lin([[190, 190], [190, 270], [230, 270]], "gris", false, 2),
        ...caja(230, 85, 160, 50, ["Nacionales"], "azul", 19),
        ...caja(230, 245, 160, 50, ["Internacionales"], "naranja", 19),
        txt([410, 85], "oficiales (UNE)", "azul", 16, "start"), txt([410, 112], "de sector", "azul", 16, "start"), txt([410, 139], "de empresa (Renfe…)", "azul", 16, "start"),
        txt([410, 255], "ISO", "naranja", 16, "start"), txt([410, 282], "CEI, CEN…", "naranja", 16, "start"),
      ],
    },
  ],
});

const normas = (): Diagrama => ({
  label: "El código de una norma UNE y los organismos de normalización",
  pasos: [
    {
      solo: true,
      texto: "El código de una norma UNE tiene tres partes: el **comité técnico** al que pertenece (A), el **número** de la norma, con R, M o C si es una revisión, modificación o complemento (B), y el **año de edición** (C). La UNE 1 032 2R 82 es la norma 32 del comité 1, en su segunda revisión, de 1982: «Dibujos técnicos: principios generales de representación».",
      items: [
        txt([140, 120], "UNE", TINTA, 34), txt([235, 120], "1", "azul", 34), txt([340, 120], "032 2R", "naranja", 34), txt([470, 120], "82", "verde", 34),
        fl([235, 135], [235, 190], "azul", 2), fl([340, 135], [340, 240], "naranja", 2), fl([470, 135], [470, 290], "verde", 2),
        txt([235, 212], "A · comité técnico", "azul", 16), txt([340, 262], "B · número y revisión", "naranja", 16), txt([470, 312], "C · año", "verde", 16),
      ],
    },
    {
      solo: true,
      texto: "Cada país tiene sus normas oficiales: **DIN** en Alemania, **NF** en Francia, **UNI** en Italia, **BS** en el Reino Unido, **JIS** en Japón… Las **internacionales** las elabora un organismo como la **ISO**; en Europa, el **CEN**, el **CENELEC** (electrotecnia) y otros.",
      items: [
        ...[["España", "UNE"], ["Alemania", "DIN"], ["Francia", "NF"], ["Italia", "UNI"], ["Reino Unido", "BS"], ["Japón", "JIS"]].flatMap(([p, s], i) => [txt([80, 80 + i * 40], p, "gris", 17, "start"), txt([240, 80 + i * 40], s, "azul", 19, "start")]),
        ...[["ISO", "internacional"], ["CEN", "europeo"], ["CENELEC", "europeo, electrotecnia"], ["CEI", "electrotécnico internacional"]].flatMap(([s, d], i) => [txt([340, 100 + i * 50], s, "naranja", 19, "start"), txt([340, 120 + i * 50], d, "gris", 14, "start")]),
      ],
    },
    {
      solo: true,
      texto: "Un ejemplo: la norma de líneas fija que los **ejes de simetría** se dibujan con línea **fina de trazo y punto**. Así, quien lea el plano lo interpreta sin ambigüedad: el plano no tiene «faltas de ortografía».",
      items: [
        vista(rect(180, 110, 420, 250)), { t: "circ", c: [300, 180], r: 38, col: TINTA, f: 0, w: G },
        eje([160, 180], [440, 180]), eje([300, 92], [300, 268]),
        txt([450, 172], "eje de simetría", "gris", 16, "start"), txt([450, 192], "fina de trazo y punto", "gris", 14, "start"),
      ],
    },
  ],
});

/* ───────────── 2. Las vistas: los tres planos y su abatimiento (Figs. 2 y 3) ───────────── */

const vistasPlanos = (): Diagrama => {
  const P = cab3([40, 360]);
  const ZV = 170; // plano vertical PV (fondo)
  const XP = 300; // plano de perfil PP
  const x0 = 60;
  const y0 = 40;
  const z0 = 30;
  const x1 = x0 + LA;
  const zb = z0 + LB - LBL;
  const z1 = z0 + LB;
  const yc = y0 + LC;
  const yh = y0 + LH;
  const planos: Item[] = [
    poli([P(0, 0, ZV), P(XP, 0, ZV), P(XP, 190, ZV), P(0, 190, ZV)], "gris", 0.05),
    poli([P(0, 0, 0), P(XP, 0, 0), P(XP, 0, ZV), P(0, 0, ZV)], "gris", 0.05),
    poli([P(XP, 0, 0), P(XP, 0, ZV), P(XP, 190, ZV), P(XP, 190, 0)], "gris", 0.05),
    txt(P(12, 172, ZV), "PV", "gris", 18, "start"), txt(P(8, 0, 14), "PH", "gris", 18, "start"), txt(P(XP + 8, 172, 20), "PP", "gris", 18, "start"),
  ];
  const alzado = [[x0, y0], [x1, y0], [x1, yh], [x0, yh]].map(([x, y]) => P(x, y, ZV));
  const planta = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].map(([x, z]) => P(x, 0, z));
  const perfil = [[z0, y0], [z1, y0], [z1, yh], [zb, yh], [zb, yc], [z0, yc]].map(([z, y]) => P(XP, y, z));
  return {
    label: "Las tres proyecciones de una pieza sobre los planos vertical, horizontal y de perfil (Fig. 2)",
    pasos: [
      {
        texto: "Se representa la pieza con proyecciones **ortogonales** sobre tres planos perpendiculares: el **vertical PV**, el **horizontal PH** y el **de perfil PP** (como la pared del fondo, el suelo y una pared lateral). Cada proyección se llama **vista**.",
        items: [...planos, ...piezaCaras(P, x0, y0, z0)],
      },
      {
        texto: "**Alzado**: se mira la pieza desde delante, perpendicularmente a PV, y se proyecta sobre él. Es la vista principal: la que da mejor idea de la forma, en la posición de uso o de montaje.",
        items: [vista(alzado, "azul", 0.18), gruesa(P(x0, yc, ZV), P(x1, yc, ZV), "azul"), txt(P(x0 + 4, yh + 14, ZV), "alzado", "azul", 16, "start")],
      },
      {
        texto: "Las rectas de mirada (**rayos proyectantes**) son perpendiculares al plano: cada vértice de la pieza va a parar a su proyección.",
        dura: 1,
        items: [fl(P(120, 15, -120), P(120, 15, -10), "azul", 2.4), txt(P(120, 15, -134), "F₁", "azul", 18), seg(P(x0, yh, zb), P(x0, yh, ZV), "verde", true, 1.6), seg(P(x1, yc, z0), P(x1, yc, ZV), "verde", true, 1.6), seg(P(x1, y0, z1), P(x1, y0, ZV), "verde", true, 1.6)],
      },
      {
        texto: "**Planta**: se mira desde arriba, perpendicularmente a PH. Con el alzado y la planta la pieza aún no queda definida: no se conoce la forma de sus caras laterales.",
        items: [vista(planta, "naranja", 0.18), gruesa(P(x0, 0, zb), P(x1, 0, zb), "naranja"), txt(P(x1 + 6, 0, z0 - 6), "planta", "naranja", 16, "start"), fl(P(30, 200, 65), P(30, 130, 65), "naranja", 2.4), txt(P(30, 214, 65), "F₂", "naranja", 18)],
      },
      {
        texto: "**Perfil**: se mira desde la izquierda, perpendicularmente a PP. Es la **tercera proyección**: aquí muestra la forma en L que las otras dos no dejaban ver.",
        items: [vista(perfil, "verde", 0.18), txt(P(XP, yh + 30, z1), "perfil", "verde", 16, "start"), fl(P(-80, 80, 65), P(-10, 80, 65), "verde", 2.4), txt(P(-80, 94, 65), "F₃", "verde", 18), seg(P(x0, yh, z0 + LB - LBL), P(XP, yh, zb), "verde", true, 1.4)],
      },
    ],
  };
};

/** Coordenadas del dibujo de taller (Fig. 3): LT en y = 200 y la charnela OA en x = 340. */
const T = { lt: 200, oa: 340, x0: 100, top: 85, paso: 130, base: 160, pAtras: 270, pPaso: 300, pDelante: 340 };
const tAlzado = (): Item[] => [vista(rect(T.x0, T.top, T.x0 + LA, T.base), "azul", 0.16), gruesa([T.x0, T.paso], [T.x0 + LA, T.paso], "azul")];
const tPlanta = (): Item[] => [vista(rect(T.x0, T.pAtras, T.x0 + LA, T.pDelante), "naranja", 0.16), gruesa([T.x0, T.pPaso], [T.x0 + LA, T.pPaso], "naranja")];
/** Perfil izquierdo: a la izquierda (junto a OA) la cara de atrás. */
const tPerfil = (): Item[] => {
  const a = T.oa + (T.pAtras - T.lt);
  const b = T.oa + (T.pPaso - T.lt);
  const d = T.oa + (T.pDelante - T.lt);
  return [vista([[a, T.base], [d, T.base], [d, T.paso], [b, T.paso], [b, T.top], [a, T.top]], "verde", 0.16)];
};

const vistasAbatimiento = (): Diagrama => {
  const a = T.oa + (T.pAtras - T.lt);
  const b = T.oa + (T.pPaso - T.lt);
  const d = T.oa + (T.pDelante - T.lt);
  const xR = T.x0 + LA;
  return {
    label: "Abatimiento de los planos de proyección sobre el papel y correspondencia de las vistas (Fig. 3)",
    pasos: [
      {
        texto: "Para llevar las tres vistas al papel se **abaten** los planos. Primero, el plano de perfil **PP gira alrededor de OA** hasta confundirse con el vertical: el perfil queda a la **derecha** del alzado.",
        dura: 4,
        items: [fina([40, T.lt], [560, T.lt], TINTA), fina([T.oa, 40], [T.oa, 360], TINTA), txt([52, T.lt - 8], "L", TINTA, 15), txt([548, T.lt - 8], "T", TINTA, 15), txt([T.oa + 10, 54], "A", TINTA, 15), txt([T.oa - 12, T.lt + 18], "O", TINTA, 15),
          txt([60, 60], "PV", "gris", 17, "start"), txt([560, 60], "PP", "gris", 17, "end"), ...tAlzado(), ...tPerfil()],
      },
      {
        texto: "Después, el plano vertical **gira alrededor de la línea de tierra LT** hasta confundirse con el horizontal, que es el plano del dibujo: la **planta** queda **debajo** del alzado.",
        dura: 3,
        items: [txt([60, 350], "PH", "gris", 17, "start"), ...tPlanta()],
      },
      {
        texto: "Las vistas **se corresponden**: alzado y planta en la dirección **perpendicular a LT** (comparten el largo); alzado y perfil en la dirección **paralela a LT** (comparten la altura).",
        dura: 2,
        items: [fina([T.x0, T.base], [T.x0, T.pAtras]), fina([xR, T.base], [xR, T.pAtras]), fina([xR, T.top], [a, T.top]), fina([xR, T.paso], [b, T.paso]), fina([xR, T.base], [a, T.base])],
      },
      {
        texto: "Planta y perfil comparten el **fondo**: se relacionan con arcos de 90° con centro en O o, más cómodo, con una **recta a 45°** con LT. Lo que en la planta se aleja de LT, en el perfil se aleja de OA.",
        dura: 1,
        items: [fina([T.oa, T.lt], [T.oa + 160, T.lt + 160]), fina([xR, T.pAtras], [a, T.pAtras]), fina([xR, T.pPaso], [b, T.pPaso]), fina([xR, T.pDelante], [d, T.pDelante]), fina([a, T.pAtras], [a, T.base]), fina([b, T.pPaso], [b, T.paso]), fina([d, T.pDelante], [d, T.base]), txt([T.oa + 168, T.lt + 150], "45°", "gris", 15, "start")],
      },
      {
        solo: true,
        texto: "Por último se borran LT y los límites de los planos: queda el **plano** o **dibujo de taller**. Con las **cotas** necesarias, el plano está completo.",
        items: [...tAlzado(), ...tPlanta(), ...tPerfil(), txt([T.x0 + LA / 2, T.top - 12], "alzado", "azul", 16), txt([T.x0 + LA / 2, T.pDelante + 22], "planta", "naranja", 16), txt([(a + d) / 2, T.top - 12], "perfil", "verde", 16)],
      },
    ],
  };
};

/* ───────────── 3. Denominación y posición de las vistas (Figs. 4 a 8) ───────────── */

const denominacion = (): Diagrama => {
  const P = cab3([150, 290]);
  const cx = LA / 2;
  return {
    label: "Las seis direcciones de observación y el nombre de cada vista (Fig. 4)",
    pasos: [
      {
        texto: "Cualquier pieza puede proyectarse sobre las **seis caras** de un paralelepípedo que la envuelva. Las tres primeras vistas: según **A**, **vista de frente o alzado**; según **B**, **planta superior**; según **C** (desde la izquierda), **perfil izquierdo**.",
        items: [...piezaCaras(P, 0, 0, 0),
          fl(P(cx, 15, -130), P(cx, 15, -10), "azul", 2.4), txt(P(cx - 14, 15, -130), "A", "azul", 19),
          fl(P(cx, 160, 50), P(cx, 88, 50), "azul", 2.4), txt(P(cx + 12, 164, 50), "B", "azul", 19, "start"),
          fl(P(-110, 40, 35), P(-12, 40, 35), "azul", 2.4), txt(P(-118, 40, 35), "C", "azul", 19, "end"),
          txt([450, 90], "A · alzado", "azul", 17, "start"), txt([450, 118], "B · planta superior", "azul", 17, "start"), txt([450, 146], "C · perfil izquierdo", "azul", 17, "start")],
      },
      {
        texto: "Las otras tres: según **D** (desde la derecha), **perfil derecho**; según **E** (desde abajo), **planta inferior**; según **F** (desde detrás), **alzado posterior**. Se dibujan solo las **necesarias** para definir la pieza: casi siempre bastan tres.",
        items: [fl(P(LA + 80, 40, 35), P(LA + 10, 40, 35), "naranja", 2.4), txt(P(LA + 86, 40, 35), "D", "naranja", 19, "start"),
          fl(P(cx, -100, 35), P(cx, -12, 35), "naranja", 2.4), txt(P(cx + 12, -96, 35), "E", "naranja", 19, "start"),
          fl(P(cx + 30, 40, LB + 120), P(cx + 30, 40, LB + 10), "naranja", 2.4), txt(P(cx + 42, 40, LB + 120), "F", "naranja", 19, "start"),
          txt([450, 190], "D · perfil derecho", "naranja", 17, "start"), txt([450, 218], "E · planta inferior", "naranja", 17, "start"), txt([450, 246], "F · alzado posterior", "naranja", 17, "start")],
      },
    ],
  };
};

/** Las seis vistas de la pieza (a escala s), cada una con su origen arriba a la izquierda. */
const S = 0.62;
const vA = (x: number, y: number, c: Color): Item[] => [vista(rect(x, y, x + LA * S, y + LH * S), c, 0.14), gruesa([x, y + (LH - LC) * S], [x + LA * S, y + (LH - LC) * S], c)];
const vB = (x: number, y: number, c: Color): Item[] => [vista(rect(x, y, x + LA * S, y + LB * S), c, 0.14), gruesa([x, y + LBL * S], [x + LA * S, y + LBL * S], c)];
const vE = (x: number, y: number, c: Color): Item[] => [vista(rect(x, y, x + LA * S, y + LB * S), c, 0.14), oculta([x, y + (LB - LBL) * S], [x + LA * S, y + (LB - LBL) * S], c)];
const vF = (x: number, y: number, c: Color): Item[] => [vista(rect(x, y, x + LA * S, y + LH * S), c, 0.14)];
/** Perfil izquierdo: la parte alta (atrás) a la izquierda. */
const vC = (x: number, y: number, c: Color): Item[] => {
  const h = (v: number) => y + (LH - v) * S;
  return [vista([[x, h(0)], [x + LB * S, h(0)], [x + LB * S, h(LC)], [x + LBL * S, h(LC)], [x + LBL * S, h(LH)], [x, h(LH)]], c, 0.14)];
};
/** Perfil derecho: la parte alta (atrás) a la derecha. */
const vD = (x: number, y: number, c: Color): Item[] => {
  const h = (v: number) => y + (LH - v) * S;
  const w = LB * S;
  return [vista([[x, h(0)], [x + w, h(0)], [x + w, h(LH)], [x + w - LBL * S, h(LH)], [x + w - LBL * S, h(LC)], [x, h(LC)]], c, 0.14)];
};
const nombre = (x: number, y: number, s: string, c: Color): Item => txt([x, y], s, c, 17);
/** Símbolo del método: tronco de cono en dos vistas; `circDerecha` en el primer diedro. */
function simbolo(cx: number, cy: number, circDerecha: boolean): Item[] {
  const trap = (x: number): Item => vista([[x, cy - 7], [x + 30, cy - 14], [x + 30, cy + 14], [x, cy + 7]]);
  const xc = circDerecha ? cx + 26 : cx - 26;
  const xt = circDerecha ? cx - 36 : cx + 6;
  return [trap(xt), { t: "circ", c: [xc, cy], r: 14, col: TINTA, f: 0, w: G }, { t: "circ", c: [xc, cy], r: 7, col: TINTA, f: 0, w: G }, eje([cx - 46, cy], [cx + 46, cy]), eje([xc, cy - 20], [xc, cy + 20])];
}

const primerDiedro = (): Diagrama => {
  const gap = 24;
  const ax = 200;
  const ay = 150;
  const wA = LA * S;
  const hA = LH * S;
  const wB = LB * S;
  return {
    label: "Posición de las vistas en el método del primer diedro (sistema europeo) y su símbolo (Figs. 5 y 6)",
    pasos: [
      {
        texto: "En el **método del primer diedro** (sistema europeo, antes «método E») la pieza está entre el observador y el plano. Se dibuja primero el **alzado A**.",
        items: [...vA(ax, ay, "azul"), nombre(ax + wA / 2, ay + hA + 18, "A", "azul")],
      },
      {
        texto: "La **planta superior B** se coloca **debajo** del alzado; el **perfil izquierdo C**, a su **derecha**, y el **perfil derecho D**, a su **izquierda**: cada vista queda en el lado **opuesto** al que se mira.",
        items: [...vB(ax, ay + hA + gap + 8, "naranja"), nombre(ax + wA + 14, ay + hA + gap + 8 + wB / 2 + 6, "B", "naranja"),
          ...vC(ax + wA + gap, ay, "verde"), nombre(ax + wA + gap + wB / 2, ay + hA + 18, "C", "verde"),
          ...vD(ax - gap - wB, ay, "verde"), nombre(ax - gap - wB / 2, ay + hA + 18, "D", "verde")],
      },
      {
        texto: "La **planta inferior E** va **encima** del alzado, y el **alzado posterior F**, a la izquierda de D o a la derecha de C. La arista del escalón no se ve desde abajo: en E es **oculta**.",
        items: [...vE(ax, ay - gap - 8 - wB, "morado"), nombre(ax + wA + 14, ay - gap - 8 - wB / 2 + 6, "E", "morado"),
          ...vF(ax + wA + 2 * gap + wB, ay, "gris"), nombre(ax + wA + 2 * gap + wB + wA / 2, ay + hA + 18, "F", "gris")],
      },
      {
        texto: "El plano dibujado por este método se indica con su **símbolo**: un tronco de cono en dos vistas, con las **circunferencias a la derecha** del trapecio (el perfil izquierdo va a la derecha). Se coloca en el cuadro de rotulación, junto a la escala.",
        items: [...simbolo(130, 320, true), txt([210, 326], "primer diedro", "gris", 16, "start")],
      },
    ],
  };
};

const tercerDiedro = (): Diagrama => {
  const gap = 24;
  const ax = 200;
  const ay = 150;
  const wA = LA * S;
  const hA = LH * S;
  const wB = LB * S;
  return {
    label: "Posición de las vistas en el método del tercer diedro (sistema americano) y su símbolo (Figs. 7 y 8)",
    pasos: [
      {
        texto: "En el **método del tercer diedro** (americano, antes «método A») el plano está entre el observador y la pieza: cada vista se coloca en el **mismo lado** desde el que se mira. La **planta B** va **encima** del alzado y la **inferior E**, **debajo**.",
        items: [...vA(ax, ay, "azul"), nombre(ax + wA / 2, ay + hA + 18, "A", "azul"),
          ...vB(ax, ay - gap - 8 - wB, "naranja"), nombre(ax + wA + 14, ay - gap - 8 - wB / 2 + 6, "B", "naranja"),
          ...vE(ax, ay + hA + gap + 8, "morado"), nombre(ax + wA + 14, ay + hA + gap + 8 + wB / 2 + 6, "E", "morado")],
      },
      {
        texto: "El **perfil izquierdo C** va a la **izquierda** del alzado y el **derecho D**, a la **derecha**; el **posterior F**, junto a uno de los perfiles. Las vistas son las mismas que en el primer diedro: solo cambia su **posición**.",
        items: [...vC(ax - gap - wB, ay, "verde"), nombre(ax - gap - wB / 2, ay + hA + 18, "C", "verde"),
          ...vD(ax + wA + gap, ay, "verde"), nombre(ax + wA + gap + wB / 2, ay + hA + 18, "D", "verde"),
          ...vF(ax + wA + 2 * gap + wB, ay, "gris"), nombre(ax + wA + 2 * gap + wB + wA / 2, ay + hA + 18, "F", "gris")],
      },
      {
        texto: "Su **símbolo** es el mismo tronco de cono, pero con las **circunferencias a la izquierda** del trapecio: la vista desde la izquierda se pone a la izquierda, al contrario que en el sistema europeo.",
        items: [...simbolo(130, 320, false), txt([210, 326], "tercer diedro", "gris", 16, "start")],
      },
    ],
  };
};

/** Contorno de un colisero (ranura de extremos redondos) de centro en yc, de x0 a x1 y semiancho r. */
const colisero = (x0: number, x1: number, yc: number, r: number): Pt[] => [...arcoPts([x1, yc], r, -90, 90, 12), ...arcoPts([x0, yc], r, 90, 270, 12), [x1, yc + r]];

const eleccion = (): Diagrama => {
  /* Escuadra con un brazo inclinado a 45° (vista particular, Figs. 9 y 10). */
  const d: Pt = [Math.SQRT1_2, -Math.SQRT1_2];
  const n: Pt = [Math.SQRT1_2, Math.SQRT1_2];
  const c: Pt = [240.5, 188.5];
  const en = (p: Pt, k: number, v: Pt): Pt => [p[0] + k * v[0], p[1] + k * v[1]];
  return {
    label: "Elección del alzado, vistas particulares y vistas locales",
    pasos: [
      {
        solo: true,
        texto: "La vista **más característica** se elige como **alzado**, en la posición de uso o de fabricación. En esta pieza es la que muestra la **L**. Después se añaden solo las vistas necesarias para definirla sin ambigüedad, evitando contornos ocultos y detalles repetidos.",
        items: [
          vista([[120, 225], [120 + LB, 225], [120 + LB, 225 - LC], [120 + LBL, 225 - LC], [120 + LBL, 225 - LH], [120, 225 - LH]], "azul", 0.14),
          txt([155, 255], "alzado elegido", "azul", 17),
          vista(rect(330, 150, 330 + LA, 225)), gruesa([330, 225 - LC], [330 + LA, 225 - LC]),
          txt([390, 255], "define peor la pieza", "gris", 16),
        ],
      },
      {
        solo: true,
        texto: "Una **vista particular** se usa cuando una parte no puede verse en verdadera forma en ninguna de las seis direcciones, o la vista no está en su sitio: se indica la dirección de observación con una **flecha** y una **letra**, y bajo la vista se escribe «**Vista en dirección A**».",
        items: [
          vista([[60, 220], [195, 220], [275, 140], [289, 154], [203, 240], [60, 240]]),
          oculta(en(en(c, 7, d), -10, n), en(en(c, 7, d), 10, n)), oculta(en(en(c, -7, d), -10, n), en(en(c, -7, d), 10, n)), eje(en(c, -18, n), en(c, 18, n)),
          fl(en(c, -80, n), en(c, -16, n), "azul", 2.4), txt(en(en(c, -88, n), -6, d), "A", "azul", 19),
          vista(rect(380, 80, 493, 130)), { t: "circ", c: [436.5, 105], r: 7, col: TINTA, f: 0, w: G }, eje([424, 105], [449, 105]), eje([436.5, 92], [436.5, 118]),
          txt([436.5, 160], "Vista en dirección A", "azul", 16),
        ],
      },
      {
        solo: true,
        texto: "En elementos simétricos se puede dar una **vista local** en lugar de una vista completa, si no resulta ambigua. Se dibuja con **línea gruesa**, por el método del tercer diedro, y se une a la vista principal con una línea **fina de trazo y punto**.",
        items: [
          vista([[80, 200], [200, 200], [200, 208], [280, 208], [280, 200], [380, 200], [380, 250], [80, 250]]), eje([66, 225], [394, 225]),
          vista(colisero(208, 272, 128, 8)), eje([240, 116], [240, 214]),
          txt([300, 132], "vista local del chavetero", "gris", 16, "start"),
        ],
      },
    ],
  };
};

/* ───────────── 4. Clases de líneas (Tabla 1 y Figs. 13 a 18) ───────────── */

function muestra(tipo: string, x0: number, x1: number, y: number): Item[] {
  switch (tipo) {
    case "A": return [seg([x0, y], [x1, y], TINTA, false, G)];
    case "B": return [seg([x0, y], [x1, y], TINTA, false, F)];
    case "C": return [lin(Array.from({ length: 33 }, (_, i) => [x0 + ((x1 - x0) * i) / 32, y + 3 * Math.sin(i * 0.9) + 1.5 * Math.sin(i * 2.3)] as Pt), TINTA, false, F)];
    case "D": { const m = (x0 + x1) / 2; return [lin([[x0, y], [m - 10, y], [m - 4, y - 8], [m + 4, y + 8], [m + 10, y], [x1, y]], TINTA, false, F)]; }
    case "E": return [seg([x0, y], [x1, y], TINTA, "10 6", G)];
    case "F": return [seg([x0, y], [x1, y], TINTA, "8 5", F)];
    case "G": return [seg([x0, y], [x1, y], TINTA, EJE, F)];
    case "H": return [seg([x0 + 18, y], [x1 - 18, y], TINTA, EJE, F), seg([x0, y], [x0 + 18, y], TINTA, false, G), seg([x1 - 18, y], [x1, y], TINTA, false, G)];
    case "J": return [seg([x0, y], [x1, y], TINTA, "16 5 3 5", G)];
    case "K": return [seg([x0, y], [x1, y], TINTA, DOBLE, F)];
    default: return [];
  }
}

const TABLA: [string, string, string][] = [
  ["A", "Continua gruesa", "contornos y aristas vistos"],
  ["B", "Continua fina", "cotas, auxiliares, proyección, referencia, rayados"],
  ["C", "Fina a mano alzada", "límites de vistas o cortes parciales"],
  ["D", "Fina con zigzag", "lo mismo, en dibujos hechos a máquina"],
  ["E", "Gruesa de trazos", "contornos y aristas ocultos"],
  ["F", "Fina de trazos", "contornos y aristas ocultos"],
  ["G", "Fina de trazos y puntos", "ejes, trazas de planos de simetría, trayectorias"],
  ["H", "Fina de trazo y punto, gruesa en extremos", "trazas de planos de corte"],
  ["J", "Gruesa de trazos y puntos", "superficies con especificaciones particulares"],
  ["K", "Fina de trazos y doble punto", "piezas adyacentes, posiciones extremas, centros de gravedad"],
];
const filas = (desde: number, hasta: number): Item[] =>
  TABLA.slice(desde, hasta).flatMap(([l, nom, uso], i) => {
    const y = 70 + i * 52;
    return [txt([40, y + 6], l, "azul", 20), ...muestra(l, 70, 230, y), txt([250, y - 2], nom, TINTA, 16, "start"), txt([250, y + 18], uso, "gris", 14, "start")];
  });

const lineasTipos = (): Diagrama => ({
  label: "Clases de líneas del dibujo industrial (Tabla 1)",
  pasos: [
    {
      solo: true,
      texto: "Cada **clase de línea** tiene una designación (una letra) y unas aplicaciones fijas. Las **continuas**: la **gruesa A** para lo que se ve; la **fina B** para cotas, auxiliares, proyección, referencia y rayados; la **fina a mano alzada C** o **con zigzag D** para límites de vistas parciales.",
      items: filas(0, 4),
    },
    {
      solo: true,
      texto: "Las **de trazos** son para lo que **no se ve**: gruesa (E) o fina (F), pero solo un tipo en un mismo dibujo.",
      items: filas(4, 6),
    },
    {
      solo: true,
      texto: "Las **de trazos y puntos**: la **fina G** para ejes y simetrías; la **H**, fina pero **gruesa en los extremos** y en los cambios de dirección, para los planos de corte; la **gruesa J** para superficies con especificaciones particulares, y la de **doble punto K** para piezas adyacentes o posiciones extremas.",
      items: filas(6, 10),
    },
  ],
});

const lineasPieza = (): Diagrama => {
  const leyenda = (i: number, letra: string, s: string, c: Color): Item[] => [txt([420, 90 + i * 34], letra, c, 19), txt([440, 90 + i * 34], s, "gris", 15, "start")];
  return {
    label: "Aplicación de las líneas en el alzado y la planta de una placa con un agujero",
    pasos: [
      {
        texto: "Una placa con un agujero pasante, en alzado y planta. Lo que **se ve** (contornos y aristas) se dibuja con línea **continua gruesa (A)**.",
        items: [vista(rect(120, 60, 360, 160)), vista(rect(120, 200, 360, 300)), { t: "circ", c: [240, 250], r: 22, col: TINTA, f: 0, w: G }, ...leyenda(0, "A", "contornos vistos", "azul")],
      },
      {
        texto: "En el alzado el agujero **no se ve**: sus generatrices se dibujan con línea **fina de trazos (F)**.",
        items: [oculta([218, 60], [218, 160]), oculta([262, 60], [262, 160]), ...leyenda(1, "F", "aristas ocultas", "azul")],
      },
      {
        texto: "Los **ejes** del agujero, con línea **fina de trazo y punto (G)**: sobresalen un poco del contorno y en la planta se cruzan en el centro de la circunferencia, sobre dos trazos.",
        items: [eje([240, 50], [240, 170]), eje([206, 250], [274, 250]), eje([240, 216], [240, 284]), ...leyenda(2, "G", "ejes", "azul")],
      },
      {
        texto: "Las **cotas** y sus **líneas auxiliares**, con línea **continua fina (B)**. La cifra va encima de la línea de cota y siempre indica la medida **real**.",
        items: [...cotaH(120, 360, 300, 335, "120"), ...leyenda(3, "B", "cotas y auxiliares", "azul")],
      },
    ],
  };
};

const ANCHOS = [0.18, 0.25, 0.35, 0.5, 0.7, 1, 1.4, 2];
const lineasReglas = (): Diagrama => ({
  label: "Anchura, espaciamiento y orden de prioridad de las líneas (Fig. 15)",
  pasos: [
    {
      solo: true,
      texto: "La **anchura** de las líneas se elige, según el tamaño y el tipo de dibujo, en la gama **0,18 · 0,25 · 0,35 · 0,5 · 0,7 · 1 · 1,4 · 2 mm**: cada una es la anterior por $\\sqrt{2}$. No conviene bajar de 0,18 mm, porque la línea se pierde al reproducir el plano.",
      items: ANCHOS.flatMap((a, i) => {
        const x = i < 4 ? 70 : 340;
        const y = 90 + (i % 4) * 60;
        return [seg([x, y], [x + 160, y], TINTA, false, a * 7), txt([x + 175, y + 6], `${String(a).replace(".", ",")} mm`, "gris", 16, "start")];
      }),
    },
    {
      solo: true,
      texto: "La relación entre la línea **gruesa** y la **fina** no debe ser menor que **2**, y es la misma en todas las vistas de una pieza dibujadas a la misma escala. El **espaciamiento** entre dos líneas paralelas es, como mínimo, **el doble** de la anchura de la más gruesa, y nunca menor de **0,7 mm**.",
      items: [
        seg([70, 100], [290, 100], TINTA, false, 0.7 * 7), txt([305, 106], "gruesa 0,7 mm", "gris", 16, "start"),
        seg([70, 140], [290, 140], TINTA, false, 0.35 * 7), txt([305, 146], "fina 0,35 mm", "gris", 16, "start"),
        seg([70, 230], [290, 230], TINTA, false, 0.7 * 7), seg([70, 262], [290, 262], TINTA, false, 0.7 * 7),
        fl([320, 205], [320, 228], "azul", 1.6), fl([320, 287], [320, 264], "azul", 1.6), txt([335, 252], "separación ≥ 2 · 0,7 mm", "azul", 16, "start"),
      ],
    },
    {
      solo: true,
      texto: "Si coinciden dos o más líneas de distinta clase, se dibuja la de **más prioridad**: 1, contorno visto; 2, contorno oculto; 3, traza de plano de corte; 4, eje o traza de simetría; 5, línea de centros de gravedad; 6, línea de proyección.",
      items: [["A", "contorno o arista vistos"], ["F", "contorno o arista ocultos"], ["H", "traza de plano de corte"], ["G", "eje o traza de simetría"], ["K", "línea de centros de gravedad"], ["B", "línea de proyección"]].flatMap(([l, s], i) => {
        const y = 60 + i * 48;
        return [txt([60, y + 6], `${i + 1}`, "azul", 20), ...muestra(l, 90, 230, y), txt([250, y + 6], s, TINTA, 16, "start")];
      }),
    },
  ],
});

const lineasReferencia = (): Diagrama => {
  const caso = (cx: number): Item[] => [lin(arcoPts([cx, 250], 55, 0, 180), TINTA, false, G), gruesa([cx - 55, 250], [cx + 55, 250])];
  return {
    label: "Terminación de las líneas de referencia (Figs. 16, 17 y 18)",
    pasos: [
      {
        texto: "Una **línea de referencia** (continua fina) señala un elemento: una cara, una nota, una cota. Si acaba **dentro del contorno** del objeto, termina en un **punto**.",
        items: [...caso(110), lin([[118, 232], [160, 150], [200, 150]], "gris", false, F), pt([118, 232], undefined, TINTA), txt([110, 300], "dentro: punto", "azul", 16)],
      },
      {
        texto: "Si acaba **sobre el contorno**, termina en una **flecha**.",
        items: [...caso(300), lin([[350, 150], [390, 150]], "gris", false, F), fl([350, 150], [328, 203], "gris", F), txt([300, 300], "en el contorno: flecha", "azul", 16)],
      },
      {
        texto: "Si acaba **en una línea de cota**, no lleva **ni punto ni flecha**.",
        items: [gruesa([440, 250], [550, 250]), fina([440, 254], [440, 290]), fina([550, 254], [550, 290]), fl([495, 282], [440, 282], "gris", F), fl([495, 282], [550, 282], "gris", F),
          lin([[515, 282], [545, 200], [580, 200]], "gris", false, F), txt([495, 320], "en una cota: nada", "azul", 16)],
      },
    ],
  };
};

/* ───────────── 5. Formatos y doblado ───────────── */

const formatos = (): Diagrama => {
  const k = 0.3;
  const X = 40;
  const Y = 60;
  const W = 1189 * k;
  const H = 841 * k;
  const etiqueta = (x0: number, y0: number, x1: number, y1: number, s: string, size = 18): Item => txt([(x0 + x1) / 2, (y0 + y1) / 2 + 6], s, "azul", size);
  return {
    label: "Serie A de formatos: el A0 y sus mitades, y la relación √2 entre los lados",
    pasos: [
      {
        texto: "Los formatos de la **serie A** parten del **A0**: un rectángulo de **1 m²** de superficie y lados **841 × 1189 mm**.",
        dura: 1,
        items: [vista(rect(X, Y, X + W, Y + H), "azul", 0.08), txt([X + W / 2, Y - 10], "1189", "gris", 15), txt([X - 8, Y + H / 2], "841", "gris", 15, "end"), txt([X + W / 2, Y + H / 2 + 6], "A0 · 1 m²", "azul", 22)],
      },
      {
        texto: "Cada formato es la **mitad** del anterior, cortado por la mitad de su lado **mayor**: A1 (594 × 841), A2 (420 × 594), A3 (297 × 420), **A4 (210 × 297)**… Cada uno tiene la mitad de superficie: en un A0 caben 16 hojas A4.",
        items: [
          vista(rect(X, Y, X + W, Y + H), "azul", 0.04), txt([X + W / 2, Y - 10], "1189", "gris", 15), txt([X - 8, Y + H / 2], "841", "gris", 15, "end"),
          fina([X + W / 2, Y], [X + W / 2, Y + H], "azul"), etiqueta(X + W / 2, Y, X + W, Y + H, "A1", 22),
          fina([X, Y + H / 2], [X + W / 2, Y + H / 2], "azul"), etiqueta(X, Y + H / 2, X + W / 2, Y + H, "A2", 20),
          fina([X + W / 4, Y], [X + W / 4, Y + H / 2], "azul"), etiqueta(X + W / 4, Y, X + W / 2, Y + H / 2, "A3", 18),
          fina([X, Y + H / 4], [X + W / 4, Y + H / 4], "azul"), etiqueta(X, Y + H / 4, X + W / 4, Y + H / 2, "A4", 16),
          fina([X + W / 8, Y], [X + W / 8, Y + H / 4], "azul"), etiqueta(X + W / 8, Y, X + W / 4, Y + H / 4, "A5", 13),
        ],
      },
      {
        texto: "Todos los formatos son **semejantes**: la razón entre sus lados es $\\sqrt{2} \\approx 1{,}414$. Por eso, al partir uno por la mitad, sale otro de la misma forma: $297 / 210 \\approx 420 / 297 \\approx \\sqrt{2}$.",
        items: [vista(rect(450, 90, 450 + 210 * 0.5, 90 + 297 * 0.5), "naranja", 0.14), txt([450 + 52, 82], "210", "gris", 15), txt([450 + 105 + 8, 90 + 74], "297", "gris", 15, "start"), txt([502, 175], "A4", "naranja", 20), txt([502, 275], "297 / 210 ≈ √2", "naranja", 17)],
      },
    ],
  };
};

const recuadro = (): Diagrama => {
  const k = 0.8;
  const X = 60;
  const Y = 50;
  const W = 420 * k;
  const H = 297 * k;
  const m = 10 * k;
  const ml = 20 * k;
  const cw = 180 * k;
  const ch = 36 * k;
  return {
    label: "Recuadro, margen de archivo y cuadro de rotulación de un formato A3",
    pasos: [
      {
        texto: "El dibujo se encierra en un **recuadro** de línea continua gruesa, separado del borde del papel por un **margen**: 10 mm en los formatos pequeños (A4, A3, A2) y 20 mm en los grandes (A1, A0).",
        items: [poli(rect(X, Y, X + W, Y + H), "gris", 0.03), vista(rect(X + ml, Y + m, X + W - m, Y + H - m)), txt([X + W / 2, Y + H / 2], "A3 · 420 × 297", "gris", 18), txt([X + W + 8, Y + 14], "10", "gris", 14, "start")],
      },
      {
        texto: "A la **izquierda** el margen es de **20 mm** en todos los formatos: es la franja para **archivar** el plano (perforarlo o encuadernarlo).",
        items: [poli(rect(X, Y, X + ml, Y + H), "naranja", 0.25), fl([X - 40, Y + H / 2], [X - 2, Y + H / 2], "naranja", 2), txt([X - 44, Y + H / 2 - 10], "20 mm", "naranja", 15, "end")],
      },
      {
        texto: "En la esquina **inferior derecha**, dentro del recuadro, va el **cuadro de rotulación**: título, escala, símbolo del método, autor, fecha… Se lee en la posición normal del plano.",
        items: [poli(rect(X + W - m - cw, Y + H - m - ch, X + W - m, Y + H - m), "azul", 0.15), gruesa([X + W - m - cw, Y + H - m - ch], [X + W - m, Y + H - m - ch]), gruesa([X + W - m - cw, Y + H - m - ch], [X + W - m - cw, Y + H - m]), txt([X + W - m - cw / 2, Y + H - m - ch / 2 + 5], "cuadro de rotulación", "azul", 12)],
      },
    ],
  };
};

const plegado = (): Diagrama => {
  const k = 0.5;
  const X = 40;
  const Y = 70;
  const W = 594 * k;
  const H = 420 * k;
  const cw = 170 * k;
  const ch = 28 * k;
  const v1 = X + W - 210 * k;
  const v0 = X + (W - 210 * k) / 2;
  const h0 = Y + (420 - 297) * k;
  return {
    label: "Doblado de un plano A2 hasta el tamaño A4",
    pasos: [
      {
        texto: "Los planos mayores que el A4 se **pliegan** hasta el tamaño **A4** (210 × 297 mm) para archivarlos, de modo que el **cuadro de rotulación** quede a la vista. Aquí, un **A2** (594 × 420).",
        items: [poli(rect(X, Y, X + W, Y + H), "gris", 0.05), vista(rect(X + 8, Y + 4, X + W - 4, Y + H - 4)), poli(rect(X + W - 4 - cw, Y + H - 4 - ch, X + W - 4, Y + H - 4), "azul", 0.3)],
      },
      {
        texto: "Primero se dobla en **acordeón** con pliegues **verticales**: la última hoja, la del cuadro de rotulación, mide **210 mm**, y el resto se reparte en partes iguales.",
        items: [seg([v1, Y], [v1, Y + H], "naranja", true, 2), seg([v0, Y], [v0, Y + H], "naranja", true, 2), txt([(v1 + X + W) / 2, Y - 8], "210", "naranja", 15), txt([(v0 + v1) / 2, Y - 8], "192", "gris", 14), txt([(X + v0) / 2, Y - 8], "192", "gris", 14)],
      },
      {
        texto: "Después se dobla con un pliegue **horizontal** hasta el alto del A4, **297 mm**, llevando la parte de arriba hacia atrás para que el cuadro de rotulación quede delante.",
        items: [seg([X, h0], [X + W, h0], "verde", true, 2), txt([X + W + 8, (h0 + Y + H) / 2], "297", "verde", 15, "start")],
      },
      {
        texto: "Queda un paquete **A4** con el cuadro de rotulación **visible abajo a la derecha**. Si el plano se archiva en carpeta, se deja libre la franja de **20 mm** de la izquierda.",
        items: [poli(rect(440, 120, 440 + 105, 120 + 148.5), "gris", 0.1), vista(rect(440, 120, 545, 268.5)), poli(rect(545 - 4 - cw, 268.5 - 4 - ch, 541, 264.5), "azul", 0.3), txt([492, 110], "210 × 297", "gris", 15)],
      },
    ],
  };
};

/* ───────────── 6. Simbología ───────────── */

const resistencia = (x: number, y: number): Item[] => [seg([x, y], [x + 25, y], TINTA, false, 2), poli(rect(x + 25, y - 12, x + 75, y + 12), TINTA, 0, false), seg([x + 75, y], [x + 100, y], TINTA, false, 2)];
const lampara = (x: number, y: number): Item[] => [seg([x, y], [x + 30, y], TINTA, false, 2), { t: "circ", c: [x + 50, y], r: 20, col: TINTA, f: 0, w: 2.6 }, seg([x + 36, y - 14], [x + 64, y + 14], TINTA, false, 2), seg([x + 64, y - 14], [x + 36, y + 14], TINTA, false, 2), seg([x + 70, y], [x + 100, y], TINTA, false, 2)];
const interruptor = (x: number, y: number): Item[] => [seg([x, y], [x + 30, y], TINTA, false, 2), seg([x + 30, y], [x + 64, y - 26], TINTA, false, 2.6), pt([x + 30, y], undefined, TINTA), pt([x + 70, y], undefined, TINTA), seg([x + 70, y], [x + 100, y], TINTA, false, 2)];
const pila = (x: number, y: number): Item[] => [seg([x, y], [x + 44, y], TINTA, false, 2), seg([x + 44, y - 22], [x + 44, y + 22], TINTA, false, 2.6), seg([x + 56, y - 11], [x + 56, y + 11], TINTA, false, 5), seg([x + 56, y], [x + 100, y], TINTA, false, 2)];

const simbolosElectricos = (): Diagrama => ({
  label: "Símbolos eléctricos: resistencia, lámpara, interruptor y pila, y un circuito con ellos",
  pasos: [
    {
      solo: true,
      texto: "En los **esquemas eléctricos** cada componente se dibuja con su **símbolo normalizado** (UNE-EN 60617): la **resistencia**, un rectángulo; la **lámpara**, un círculo con dos diagonales; el **interruptor**, una cuchilla inclinada si está abierto; la **pila**, una línea larga (+) y otra corta y gruesa (−).",
      items: [
        ...resistencia(30, 150), txt([80, 200], "resistencia", "azul", 15),
        ...lampara(170, 150), txt([220, 200], "lámpara", "azul", 15),
        ...interruptor(310, 150), txt([360, 200], "interruptor", "azul", 15),
        ...pila(450, 150), txt([500, 200], "pila", "azul", 15),
      ],
    },
    {
      solo: true,
      texto: "Un **circuito**: la pila alimenta la lámpara a través del interruptor y la resistencia. En un esquema importa la **conexión**, no la forma ni el tamaño real: se ordena para que se lea con facilidad.",
      items: [
        ...pila(150, 100), ...interruptor(330, 100),
        ...lampara(150, 260), ...resistencia(330, 260),
        seg([100, 100], [150, 100], TINTA, false, 2), seg([250, 100], [330, 100], TINTA, false, 2), seg([430, 100], [480, 100], TINTA, false, 2),
        seg([100, 260], [150, 260], TINTA, false, 2), seg([250, 260], [330, 260], TINTA, false, 2), seg([430, 260], [480, 260], TINTA, false, 2),
        seg([100, 100], [100, 260], TINTA, false, 2), seg([480, 100], [480, 260], TINTA, false, 2),
      ],
    },
  ],
});

const simbolosArquitectura = (): Diagrama => {
  const e = 14;
  const X0 = 70;
  const X1 = 530;
  const Y0 = 50;
  const Y1 = 320;
  const pu = [250, 330] as const; // hueco de la puerta (muro de abajo)
  const ve = [150, 270] as const; // hueco de la ventana (muro de arriba)
  /* muros: líneas gruesas exterior e interior, interrumpidas en los huecos */
  const muros: Item[] = [
    gruesa([X0, Y0], [ve[0], Y0]), gruesa([ve[1], Y0], [X1, Y0]), gruesa([X0 + e, Y0 + e], [ve[0], Y0 + e]), gruesa([ve[1], Y0 + e], [X1 - e, Y0 + e]),
    gruesa([X0, Y1], [pu[0], Y1]), gruesa([pu[1], Y1], [X1, Y1]), gruesa([X0 + e, Y1 - e], [pu[0], Y1 - e]), gruesa([pu[1], Y1 - e], [X1 - e, Y1 - e]),
    gruesa([X0, Y0], [X0, Y1]), gruesa([X0 + e, Y0 + e], [X0 + e, Y1 - e]), gruesa([X1, Y0], [X1, Y1]), gruesa([X1 - e, Y0 + e], [X1 - e, Y1 - e]),
    gruesa([ve[0], Y0], [ve[0], Y0 + e]), gruesa([ve[1], Y0], [ve[1], Y0 + e]), gruesa([pu[0], Y1 - e], [pu[0], Y1]), gruesa([pu[1], Y1 - e], [pu[1], Y1]),
  ];
  const rayado: Item[] = [];
  for (let x = X0 + 4; x + e <= X1 - 2; x += 12) {
    if (x + e < ve[0] || x > ve[1]) rayado.push(fina([x, Y0 + e], [x + e, Y0], "gris"));
    if (x + e < pu[0] || x > pu[1]) rayado.push(fina([x, Y1], [x + e, Y1 - e], "gris"));
  }
  for (let y = Y0 + e + 10; y <= Y1 - 4; y += 12) {
    rayado.push(fina([X0, y], [X0 + e, y - e], "gris"), fina([X1 - e, y], [X1, y - e], "gris"));
  }
  return {
    label: "Símbolos arquitectónicos en la planta de una habitación: muros, puerta, ventana y escalera",
    pasos: [
      {
        texto: "En los planos de **arquitectura** los elementos se dibujan **a escala** con signos convencionales. Los **muros** cortados: dos líneas gruesas con el **rayado** de su material.",
        items: [...muros, ...rayado],
      },
      {
        texto: "La **puerta**: el hueco en el muro, la **hoja** abierta y un **arco fino** que indica hacia dónde abre. A escala 1:100, una puerta de 0,9 m mide 9 mm.",
        items: [seg([pu[0], Y1 - e], [pu[0], Y1 - e - 80], TINTA, false, 2.4), lin(arcoPts([pu[0], Y1 - e], 80, 0, 90), TINTA, false, F)],
      },
      {
        texto: "La **ventana**: el hueco en el muro con **tres líneas finas** que representan el marco y el vidrio.",
        items: [fina([ve[0], Y0], [ve[1], Y0], TINTA), fina([ve[0], Y0 + e / 2], [ve[1], Y0 + e / 2], TINTA), fina([ve[0], Y0 + e], [ve[1], Y0 + e], TINTA)],
      },
      {
        texto: "La **escalera**: las **huellas** como líneas paralelas y la **línea de huella**, que empieza en un pequeño círculo en el primer peldaño y acaba en una **flecha** que indica hacia dónde se **sube**.",
        items: [vista(rect(400, 110, 490, 290)), ...[1, 2, 3, 4, 5, 6, 7, 8].map((i) => fina([400, 110 + i * 20], [490, 110 + i * 20], TINTA)), { t: "circ", c: [445, 280], r: 4, col: TINTA, f: 0, w: F }, fl([445, 276], [445, 120], TINTA, F)],
      },
    ],
  };
};

const simbolosMecanicos = (): Diagrama => ({
  label: "Símbolos mecánicos: eje de simetría, agujero pasante, agujero roscado y plano de corte",
  pasos: [
    {
      texto: "En **mecánica**: los **ejes de simetría**, con línea **fina de trazo y punto** que sobresale un poco del contorno.",
      items: [vista(rect(70, 60, 230, 140)), eje([150, 46], [150, 154]), txt([150, 180], "eje de simetría", "azul", 15)],
    },
    {
      texto: "Un **agujero pasante** visto de frente: su circunferencia en línea gruesa y sus **dos ejes** cruzados, que se cortan en dos trazos.",
      items: [{ t: "circ", c: [450, 100], r: 26, col: TINTA, f: 0, w: G }, eje([414, 100], [486, 100]), eje([450, 64], [450, 136]), txt([450, 180], "agujero pasante", "azul", 15)],
    },
    {
      texto: "Un **agujero roscado** de frente: la circunferencia **gruesa** es el diámetro del agujero y la **fina de tres cuartos**, mayor, el **fondo de la rosca**. En un tornillo es al revés: la gruesa por fuera y la fina por dentro.",
      items: [{ t: "circ", c: [150, 275], r: 22, col: TINTA, f: 0, w: G }, lin(arcoPts([150, 275], 30, 0, 270), TINTA, false, F), eje([110, 275], [190, 275]), eje([150, 235], [150, 315]), txt([150, 345], "agujero roscado", "azul", 15)],
    },
    {
      texto: "La **traza de un plano de corte**: línea **fina de trazo y punto, gruesa en los extremos** (tipo H). Las **flechas** indican el sentido de observación y la letra da nombre al corte: «Corte A-A».",
      items: [...muestra("H", 370, 530, 290), fl([379, 290], [379, 250], TINTA, 1.6), fl([521, 290], [521, 250], TINTA, 1.6), txt([396, 258], "A", TINTA, 17), txt([504, 258], "A", TINTA, 17), txt([450, 345], "plano de corte", "azul", 15)],
    },
  ],
});

export const DIAGRAMAS_NORMALIZACION: Record<string, Diagrama> = {
  "d16-normalizacion": normalizacion(),
  "d16-normas": normas(),
  "d16-vistas-planos": vistasPlanos(),
  "d16-vistas-abatimiento": vistasAbatimiento(),
  "d16-denominacion": denominacion(),
  "d16-primer-diedro": primerDiedro(),
  "d16-tercer-diedro": tercerDiedro(),
  "d16-eleccion": eleccion(),
  "d16-lineas-tipos": lineasTipos(),
  "d16-lineas-pieza": lineasPieza(),
  "d16-lineas-reglas": lineasReglas(),
  "d16-lineas-referencia": lineasReferencia(),
  "d16-formatos": formatos(),
  "d16-recuadro": recuadro(),
  "d16-plegado": plegado(),
  "d16-simbolos-electricos": simbolosElectricos(),
  "d16-simbolos-arquitectura": simbolosArquitectura(),
  "d16-simbolos-mecanicos": simbolosMecanicos(),
};

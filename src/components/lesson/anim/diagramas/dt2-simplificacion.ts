import { arc, lin, poli, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Dibujo Técnico 2º Bachillerato, tema 19 del libro (Donostiarra): simplificación de dibujos. Vistas de piezas
 * simétricas, símbolos de diámetro y de cuadrado, taladros simplificados, acotación simplificada y simbología.
 */

const TINTA: Color = "blanco";
const AUX: Color = "gris";
const RES: Color = "rojo";
const COTA: Color = "azul";
const G = 2.6;

const caja = (x0: number, y0: number, x1: number, y1: number, c: Color = TINTA): Item => poli([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], c, 0);
const eje = (a: Pt, b: Pt): Item => seg(a, b, AUX, "14 4 2 4", 1.1);
const circ = (c: Pt, r: number, col: Color = TINTA, w = G): Item => ({ t: "circ", c, r, col, f: 0, w });
/** Marca de simetría: dos trazos cortos paralelos, perpendiculares al eje, en su extremo. */
const marcaSim = (p: Pt, horizontal: boolean): Item[] => horizontal
  ? [seg([p[0] - 7, p[1] - 3], [p[0] + 7, p[1] - 3], RES, false, 1.8), seg([p[0] - 7, p[1] + 3], [p[0] + 7, p[1] + 3], RES, false, 1.8)]
  : [seg([p[0] - 3, p[1] - 7], [p[0] - 3, p[1] + 7], RES, false, 1.8), seg([p[0] + 3, p[1] - 7], [p[0] + 3, p[1] + 7], RES, false, 1.8)];
const cotaH = (x0: number, x1: number, y: number, texto: string): Item[] => [seg([x0, y], [x1, y], COTA, false, 1), seg([x0, y - 6], [x0, y + 6], COTA, false, 1), seg([x1, y - 6], [x1, y + 6], COTA, false, 1), txt([(x0 + x1) / 2, y - 6], texto, COTA, 13)];

/* ───────────── Piezas simétricas ───────────── */

const simetria = (): Diagrama => {
  /* placa con escalón y dos agujeros, simétrica respecto de un eje vertical */
  const placa: Pt[] = [[60, 110], [140, 110], [140, 90], [220, 90], [220, 110], [300, 110], [300, 210], [60, 210]];
  const media: Pt[] = [[380, 110], [440, 110], [440, 90], [480, 90], [480, 210], [380, 210]];
  return {
    label: "Vistas de piezas simétricas",
    pasos: [
      {
        texto: "Si una vista es **simétrica**, basta con dibujar **la mitad**: el eje de simetría se marca en sus extremos con **dos trazos cortos paralelos**, perpendiculares a él.",
        items: [lin([...placa, placa[0]], TINTA, false, G), circ([110, 165], 18), circ([250, 165], 18), eje([180, 70], [180, 230]), lin([...media, media[0]], RES, false, G), circ([410, 165], 18, RES), eje([480, 70], [480, 230]), ...marcaSim([480, 70], true), ...marcaSim([480, 230], true)],
      },
      {
        texto: "Con **dos ejes** de simetría perpendiculares, basta con **un cuadrante**. Así se ahorra tiempo de dibujo sin perder información.",
        items: [caja(60, 270, 300, 370), ...([[100, 300], [260, 300], [100, 340], [260, 340]] as Pt[]).map((c) => circ(c, 12)), eje([180, 255], [180, 385]), eje([45, 320], [315, 320]), poli([[380, 270], [480, 270], [480, 320], [380, 320]], RES, 0), circ([410, 300], 12, RES), eje([480, 255], [480, 335]), eje([365, 320], [495, 320]), ...marcaSim([480, 255], true), ...marcaSim([365, 320], false)],
      },
    ],
  };
};

/* ───────────── Símbolos Ø y □ ───────────── */

const simbolos = (): Diagrama => ({
  label: "Símbolos de diámetro y de cuadrado",
  pasos: [
    {
      texto: "Un **cilindro** necesitaría dos vistas: el alzado (un rectángulo) y la planta (una circunferencia).",
      items: [caja(80, 80, 160, 200), eje([120, 65], [120, 215]), circ([120, 290], 40), eje([70, 290], [170, 290]), eje([120, 240], [120, 340]), ...cotaH(80, 160, 230, "80")],
    },
    {
      texto: "Con el **símbolo de diámetro Ø** delante de la cota, el alzado solo basta. Del mismo modo, el **símbolo de cuadrado □** dice que la sección es cuadrada y ahorra la otra vista.",
      items: [caja(300, 80, 380, 200, RES), eje([340, 65], [340, 215]), ...cotaH(300, 380, 230, "Ø 80"), caja(440, 80, 520, 200, RES), seg([440, 80], [520, 200], RES, false, 1), seg([520, 80], [440, 200], RES, false, 1), ...cotaH(440, 520, 230, "    80"), poli([[454, 212], [464, 212], [464, 222], [454, 222]], COTA, 0)],
    },
  ],
});

/* ───────────── Taladros ───────────── */

const taladros = (): Diagrama => {
  const x = [100, 220, 340, 460];
  const tradicional = (cx: number, fondo: number, roscado: boolean): Item[] => [
    circ([cx, 90], 20), ...(roscado ? [arc([cx, 90], 25, 0, 270, AUX, 1)] : []), eje([cx - 30, 90], [cx + 30, 90]), eje([cx, 60], [cx, 120]),
    seg([cx - 20, 150], [cx - 20, 150 + fondo], AUX, "6 4", 1.2), seg([cx + 20, 150], [cx + 20, 150 + fondo], AUX, "6 4", 1.2), seg([cx - 20, 150 + fondo], [cx, 165 + fondo], AUX, "6 4", 1.2), seg([cx + 20, 150 + fondo], [cx, 165 + fondo], AUX, "6 4", 1.2), seg([cx - 45, 150], [cx + 45, 150], TINTA, false, G),
  ];
  const simple = (cx: number, nota: string): Item[] => [seg([cx - 8, 300], [cx + 8, 300], RES, false, 2.2), seg([cx, 292], [cx, 308], RES, false, 2.2), eje([cx, 270], [cx, 380]), seg([cx - 45, 340], [cx + 45, 340], TINTA, false, G), txt([cx, 262], nota, RES, 13)];
  return {
    label: "Representación simplificada de taladros",
    pasos: [
      {
        texto: "En la representación **tradicional**, un taladro se dibuja con su circunferencia de frente y sus paredes con líneas ocultas de perfil; la rosca, con su arco de tres cuartos.",
        items: [...tradicional(x[0], 60, false), ...tradicional(x[1], 40, false), ...tradicional(x[2], 60, true), ...tradicional(x[3], 40, true)],
      },
      {
        texto: "En la **simplificada**, de frente basta una **pequeña cruz** en el centro; de perfil, solo el **eje**, y una nota indica el tipo: **Ø15** (pasante), **Ø15 × 40** (ciego, con profundidad), **M16** (roscado pasante), **M16 × 30** (roscado ciego).",
        items: [...simple(x[0], "Ø15"), ...simple(x[1], "Ø15 × 40"), ...simple(x[2], "M16"), ...simple(x[3], "M16 × 30")],
      },
    ],
  };
};

/* ───────────── Acotación simplificada ───────────── */

const acotado = (): Diagrama => {
  /* eje escalonado: tramos de 80, 20, 50, 15 y 35 mm (escala 2) desde la cara de referencia */
  const L = [80, 20, 50, 15, 35];
  const xs = L.reduce<number[]>((a, l) => [...a, a[a.length - 1] + 2 * l], [60]);
  const r = [24, 36, 30, 44, 18];
  const perfil: Pt[] = [];
  xs.slice(0, -1).forEach((x, i) => { perfil.push([x, 170 - r[i]]); perfil.push([xs[i + 1], 170 - r[i]]); });
  const abajo = perfil.map(([px, py]) => [px, 340 - py] as Pt).reverse();
  const tick = (x: number, y: number): Item => seg([x - 5, y + 5], [x + 5, y - 5], COTA, false, 1.6);
  return {
    label: "Acotación simplificada",
    pasos: [
      {
        texto: "En lugar de flechas se pueden usar **pequeños trazos oblicuos** o puntos, y acotar **en cadena** los tramos sencillos. Es la forma habitual en arquitectura y en tuberías, pero los errores de cada tramo **se suman**.",
        dura: 1,
        items: [lin([...perfil, ...abajo, perfil[0]], TINTA, false, G), eje([40, 170], [xs[5] + 20, 170]), seg([xs[0], 250], [xs[5], 250], COTA, false, 1), ...xs.map((x) => tick(x, 250)), ...L.map((l, i) => txt([(xs[i] + xs[i + 1]) / 2, 243], String(l), COTA, 13))],
      },
      {
        texto: "La **acotación respecto de un plano de referencia** da todas las cotas desde la misma cara: los errores **no se acumulan**. Es la que conviene al fabricar, porque el operario no tiene que sumar ni restar.",
        items: [lin([...perfil, ...abajo, perfil[0]], TINTA, false, G), eje([40, 170], [xs[5] + 20, 170]), seg([60, 90], [60, 360], RES, false, 2.4), txt([60, 80], "referencia", RES, 13),
          ...xs.slice(1).flatMap((x, i) => { const y = 240 + i * 24; return [seg([60, y], [x, y], COTA, false, 1), tick(x, y), txt([x + 8, y + 5], String((x - 60) / 2), COTA, 13, "start")]; })],
      },
    ],
  };
};

/* ───────────── Simbología ───────────── */

const simbologia = (): Diagrama => {
  const valvula = (c: Pt): Item => poli([[c[0] - 14, c[1] - 9], [c[0] + 14, c[1] + 9], [c[0] + 14, c[1] - 9], [c[0] - 14, c[1] + 9]], TINTA, 0);
  return {
    label: "Simbología para planos industriales",
    pasos: [
      {
        texto: "En los planos de instalaciones, los elementos se sustituyen por **símbolos normalizados**: la tubería es un trazo continuo; la **válvula**, dos triángulos opuestos; la **bomba**, una circunferencia con su salida; la **brida**, un trazo corto perpendicular.",
        items: [seg([60, 160], [540, 160], TINTA, false, 2.4), valvula([180, 160]), circ([320, 160], 20), seg([320, 140], [340, 140], TINTA, false, 2.4), seg([420, 148], [420, 172], TINTA, false, 2.4), seg([426, 148], [426, 172], TINTA, false, 2.4), txt([180, 200], "válvula", AUX, 13), txt([320, 200], "bomba", AUX, 13), txt([423, 200], "brida", AUX, 13)],
      },
      {
        texto: "En electricidad, por ejemplo, un **transformador** se dibuja con dos circunferencias que se cortan. Cada especialidad tiene sus símbolos; el plano se lee con su **leyenda**.",
        items: [seg([150, 290], [230, 290], TINTA, false, 2), circ([248, 290], 20), circ([272, 290], 20), seg([290, 290], [370, 290], TINTA, false, 2), txt([260, 330], "transformador", AUX, 13)],
      },
    ],
  };
};

export const DIAGRAMAS_DT2_SIMPLIFICACION: Record<string, Diagrama> = {
  "d2-t19-simetria": simetria(),
  "d2-t19-simbolos": simbolos(),
  "d2-t19-taladros": taladros(),
  "d2-t19-acotado": acotado(),
  "d2-t19-simbologia": simbologia(),
};

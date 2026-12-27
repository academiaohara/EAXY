/** Expresión Gráfica; Tema 5: piezas y láminas. Sin React. */
import {
  bridaOvalada, caja, cilindro, colisa, corteGirado, corteParcial, cortePlanos, corteTotal, escalonado, mas, medioCorte, nervio, pieza,
  prisma, revolucion, taladro, taladroCiego, taladrosEnCirculo, vista, type Corte, type Modelo, type NombreVista, type Pieza,
} from "./pieza";
import { definirLamina } from "./lamina-datos";

export const LEVEL = "Expresión Gráfica; Tema 5";

// ── 1. Corte total ──────────────────────────────────────────────────────

/** Brida ovalada con un cilindro, agujero escalonado y dos taladros. Centrada en x = 0, y = 0. */
export const BRIDA = pieza("Brida ovalada", [
  bridaOvalada([0, 0], 46, 30, 15, 0, 14),
  mas(cilindro("z", [0, 0], 50, 14, 46)),
  escalonado("z", [0, 0], 46, [[34, 26], [18, 0]]),
  taladro("z", [-46, 0], 13, 0, 14),
  taladro("z", [46, 0], 13, 0, 14),
]);
export const BRIDA_AA = corteTotal("alzado", 0);

/** Placa con tres taladros en el plano y = 20 (no en la mitad de la base) y un listón detrás que se sigue viendo. */
export const PLACA = pieza("Placa con cilindro", [
  mas(caja(0, 120, 0, 60, 0, 20)),
  mas(caja(0, 120, 46, 60, 20, 32)),
  mas(cilindro("z", [60, 20], 40, 20, 52)),
  escalonado("z", [60, 20], 52, [[26, 36], [14, 0]]),
  taladro("z", [20, 20], 14, 0, 20),
  taladro("z", [100, 20], 18, 0, 20),
]);
export const L1 = definirLamina({
  modelo: PLACA, vistas: ["alzado", "planta"], trabajo: "alzado", tareas: ["tipos", "rayar"],
  cortes: [{ corte: corteTotal("alzado", 20) }],
  plano: {
    modo: "desliza", min: -5, max: 60, paso: 5, inicial: -5,
    aviso: "Ese plano no pasa por las cruces de los taladros: el corte no enseñaría su diámetro. No tiene por qué ir por la mitad de la base.",
  },
  bien: "Eso es: el plano pasa por los tres ejes, no queda ninguna oculta, la arista del escalón cruza el agujero y el listón del fondo se ve sin rayar.",
});

/** Para el papel: base rectangular con cilindro y agujero escalonado por debajo. */
export const SOPORTE = pieza("Soporte", [
  mas(caja(-40, 40, -30, 30, 0, 14)),
  mas(cilindro("z", [0, 0], 44, 14, 60)),
  escalonado("z", [0, 0], 0, [[30, 22], [18, 60]]),
  taladro("z", [-31, 0], 10, 0, 14),
  taladro("z", [31, 0], 10, 0, 14),
]);
export const SOPORTE_AA = corteTotal("alzado", 0);

// ── 2. Medio corte y corte parcial ──────────────────────────────────────

/** Manguito con plato, de eje vertical. */
export const MANGUITO = pieza("Manguito con plato", [
  revolucion({ eje: "z", exterior: [[0, 70], [12, 70], [12, 44], [50, 44]], interior: [[0, 30], [20, 30], [20, 18], [50, 18]] }),
]);
export const MANGUITO_MC = medioCorte("alzado", 0, 0);
/** Placa con un único agujero ciego: basta una rotura. */
export const TACO = pieza("Taco con agujero ciego", [mas(caja(0, 100, 0, 40, 0, 40)), taladroCiego("z", [25, 20], 16, 40, 16)]);
export const TACO_CP = corteParcial("alzado", 20, [[8, 50], [42, 50], [45, 30], [40, 16], [42, 4], [25, 6], [10, 5], [7, 26]]);
/** Para la lámina: casquillo de tres diámetros. */
export const CASQUILLO = pieza("Casquillo", [
  revolucion({ eje: "z", exterior: [[0, 80], [10, 80], [10, 50], [40, 50], [40, 60], [50, 60]], interior: [[0, 36], [15, 36], [15, 24], [50, 24]] }),
]);
export const CASQUILLO_MC = medioCorte("alzado", 0, 0);
export const L2 = definirLamina({
  modelo: CASQUILLO, vistas: ["alzado", "planta"], trabajo: "alzado", tareas: ["tipos", "rayar"],
  cortes: [{ corte: CASQUILLO_MC }],
  bien: "Eso es: a la derecha del eje se ve el interior rayado, a la izquierda el exterior, y no queda ninguna oculta.",
});

// ── 3. Corte por planos paralelos y corte girado ────────────────────────

export const DOS_PLANOS = pieza("Placa con dos agujeros desalineados", [
  mas(caja(0, 110, 0, 60, 0, 24)),
  taladro("z", [25, 15], 16, 0, 24),
  escalonado("z", [80, 40], 24, [[28, 14], [14, 0]]),
]);
export const DOS_PLANOS_AA = cortePlanos("alzado", [{ en: 15, hasta: 50 }, { en: 40 }]);
export const BRIDA3 = pieza("Brida de tres taladros", [
  revolucion({ exterior: [[0, 100], [14, 100], [14, 52], [44, 52]], interior: [[0, 28], [44, 28]] }),
  taladrosEnCirculo("x", [0, 0], { n: 3, D: 74, d: 12, desde: 0, hasta: 14, giro: 90 }),
]);
export const BRIDA3_AA = corteGirado(BRIDA3, 60);
export const PALETA = pieza("Base de dos taladros", [
  mas(caja(0, 120, 0, 70, 0, 20)),
  mas(caja(45, 75, 50, 70, 20, 40)),
  taladro("z", [20, 20], 18, 0, 20),
  escalonado("z", [95, 45], 20, [[24, 12], [12, 0]]),
]);
export const PALETA_AA = cortePlanos("alzado", [{ en: 20, hasta: 60 }, { en: 45 }]);
export const L3 = definirLamina({
  modelo: PALETA, vistas: ["alzado", "planta"], trabajo: "alzado", tareas: ["tipos", "rayar"], plano: { modo: "elige" },
  cortes: [
    { nombre: "Dos planos paralelos", corte: PALETA_AA },
    { nombre: "Un plano por y = 20", corte: corteTotal("alzado", 20), valido: false, porque: "Ese plano solo pasa por el agujero de la izquierda: el escalonado sigue oculto." },
    { nombre: "Un plano por y = 45", corte: corteTotal("alzado", 45), valido: false, porque: "Ese plano solo pasa por el agujero de la derecha: el otro no se ve cortado." },
  ],
  bien: "Eso es: el plano quebrado pasa por los dos ejes y el salto, por dentro de la zona maciza, no dibuja ninguna línea.",
});

// ── 4. Lo que no se corta ───────────────────────────────────────────────

export const APOYO = pieza("Apoyo con nervios", [
  mas(caja(-60, 60, -30, 30, 0, 12)),
  mas(cilindro("z", [0, 0], 40, 12, 60)),
  nervio(prisma("y", [[-50, 12], [-18, 12], [-18, 46]], -5, 5)),
  nervio(prisma("y", [[18, 12], [50, 12], [18, 46]], -5, 5)),
  taladro("z", [0, 0], 22, 0, 60),
]);
export const APOYO_AA = corteTotal("alzado", 0);
export const CASQ_EJE: readonly Pieza[] = [
  pieza("Casquillo", [revolucion({ exterior: [[0, 46], [50, 46]], interior: [[0, 24], [50, 24]] })]),
  pieza("Eje", [revolucion({ exterior: [[-20, 24], [70, 24]] })], { entera: true }),
];
export const CASQ_EJE_AA = corteTotal("alzado", 0);
export const ESCUADRA = pieza("Escuadra con nervio", [
  mas(caja(0, 90, -30, 30, 0, 14)),
  mas(caja(0, 16, -30, 30, 14, 70)),
  nervio(prisma("y", [[16, 14], [66, 14], [16, 58]], -6, 6)),
  taladro("z", [76, 0], 16, 0, 14),
]);
export const ESCUADRA_AA = corteTotal("alzado", 0);
export const L4 = definirLamina({
  modelo: ESCUADRA, vistas: ["alzado", "planta"], trabajo: "alzado", tareas: ["rayar"],
  cortes: [{ corte: ESCUADRA_AA }],
  bien: "Eso es: se rayan la base y la pared, y el nervio se queda en blanco aunque el plano lo atraviese.",
});

// ── 5. Sección y detalle ────────────────────────────────────────────────

const chavetero = (x0: number, x1: number, ancho: number, fondo: number, r: number) => colisa("z", [x0, 0], [x1, 0], ancho, fondo, r);
export const EJE_CH = pieza("Eje con chavetero y ranura", [
  revolucion({ exterior: [[0, 30], [30, 30], [30, 40], [96, 40], [96, 34], [100, 34], [100, 40], [110, 40], [110, 24], [140, 24]] }),
  chavetero(45, 75, 10, 15, 24),
]);
export const EJE_CP = corteParcial("alzado", 0, [[36, 26], [86, 26], [83, 11], [72, 9], [56, 11], [44, 9], [37, 14]]);
export const EJE_SEC = corteTotal("perfil", 60);
/** La sección sola: una rodaja del eje a la altura del chavetero. */
export const SECCION = pieza("Sección A-A", [mas(cilindro("x", [0, 0], 40, 59, 61)), chavetero(45, 75, 10, 15, 24)]);
export const L5 = definirLamina({
  modelo: EJE_CH, vistas: ["alzado", "perfil"], trabajo: "perfil", tareas: ["tipos", "rayar"],
  cortes: [50, 60, 70].map((x) => ({ corte: corteTotal("perfil", x) })),
  plano: { modo: "desliza", min: 10, max: 130, paso: 10, inicial: 10, aviso: "Ese plano no atraviesa el chavetero: su sección no diría ni el ancho ni la profundidad." },
  bien: "Eso es: el corte por el chavetero deja ver su ancho y su fondo, y lo que se raya es la cara cortada.",
});

// ── 6. Corregir una pieza mal dibujada ──────────────────────────────────

export const MALA = pieza("Soporte nervado", [
  mas(caja(-55, 55, -30, 30, 0, 14)),
  mas(cilindro("z", [0, 0], 44, 14, 56)),
  nervio(prisma("y", [[-48, 14], [-20, 14], [-20, 42]], -5, 5)),
  nervio(prisma("y", [[20, 14], [48, 14], [20, 42]], -5, 5)),
  escalonado("z", [0, 0], 56, [[30, 34], [18, 0]]),
]);
export const MALA_AA = corteTotal("alzado", 0);
const zonasConNervio = vista(MALA, "alzado", MALA_AA).zonas.flatMap((z, k) => (z.rayada || z.nervio ? [k] : []));
export const L6 = definirLamina({
  modelo: MALA, vistas: ["alzado", "planta"], trabajo: "alzado", tareas: ["tipos", "rayar"],
  cortes: [{ corte: MALA_AA }],
  inicial: (sol, geo) => {
    // Las dos ocultas que sobran: la pared del cilindro prolongada dentro de la base.
    if (sol === "nada" && geo.k === "seg" && Math.abs(geo.a[0]) === 22 && geo.a[0] === geo.b[0]) return "oculta";
    if (geo.k === "seg" && geo.a[1] === 34 && geo.b[1] === 34 && sol === "vista") return "nada";
    return sol;
  },
  zonasIniciales: zonasConNervio,
  sobrantes: [-22, 22].map((u) => ({ tipo: "oculta" as const, geo: { k: "seg" as const, a: [u, 0] as const, b: [u, 14] as const } })),
  bien: "Corregida: sin ocultas, con la arista del escalón y con los nervios en blanco.",
});

// ── Ejercicios: piezas y láminas ────────────────────────────────────────

export type LaminaEj = {
  modelo: Modelo; vistas: readonly NombreVista[]; cortes: readonly Corte[];
  /** Cota que da el enunciado: medida real y lo que mide en la lámina. */
  escala?: { papel: number; real: number; de: readonly [number, number]; a: readonly [number, number]; vista: NombreVista };
};

const EJ_BRIDA = pieza("Brida con cilindro", [
  bridaOvalada([0, 0], 60, 38, 18, 0, 20),
  mas(cilindro("z", [0, 0], 60, 20, 76)),
  escalonado("z", [0, 0], 76, [[40, 30], [24, 0]]),
  taladro("z", [-60, 0], 14, 0, 20),
  taladro("z", [60, 0], 14, 0, 20),
]);
const EJ_BIELA = pieza("Biela de dos cubos", [
  mas(prisma("z", [[0, -14], [110, -28], [110, 28], [0, 14]], 0, 16)),
  mas(cilindro("z", [0, 0], 28, 0, 16)),
  mas(cilindro("z", [110, 0], 60, 0, 44)),
  mas(cilindro("z", [110, 0], 44, 44, 58)),
  taladro("z", [0, 0], 12, 0, 16),
  taladro("z", [110, 0], 28, 0, 58),
]);
const EJ_CARRETE = pieza("Carrete de dos platos", [
  revolucion({ exterior: [[0, 48], [12, 48], [12, 120], [30, 120], [30, 48], [66, 48], [66, 120], [84, 120], [84, 48], [96, 48]], interior: [[0, 26], [96, 26]] }),
  taladrosEnCirculo("x", [0, 0], { n: 4, D: 86, d: 12, desde: 12, hasta: 30, giro: 90 }),
  taladrosEnCirculo("x", [0, 0], { n: 4, D: 86, d: 12, desde: 66, hasta: 84, giro: 90 }),
]);
const EJ_TAPA = pieza("Racor", [
  revolucion({ eje: "z", exterior: [[0, 90], [14, 90], [14, 56], [48, 56], [48, 40], [64, 40]], interior: [[0, 44], [18, 44], [18, 24], [64, 24]] }),
]);
const EJ_GUIA = pieza("Barra con agujero ciego", [mas(caja(0, 140, 0, 44, 0, 36)), taladroCiego("z", [112, 22], 18, 36, 12)]);
const EJ_GUIA_CP = corteParcial("alzado", 22, [[94, 46], [130, 46], [133, 26], [128, 10], [130, 1], [112, 3], [96, 2], [92, 22]]);
const EJ_PLANOS = pieza("Placa de tres agujeros", [
  mas(caja(0, 140, 0, 80, 0, 26)),
  taladro("z", [22, 22], 16, 0, 26),
  escalonado("z", [70, 56], 26, [[30, 12], [18, 0]]),
  taladro("z", [118, 56], 14, 0, 26),
]);
const EJ_GIRADA = pieza("Tapa de tres taladros", [
  revolucion({ exterior: [[0, 120], [16, 120], [16, 60], [50, 60]], interior: [[0, 44], [8, 44], [8, 30], [50, 30]] }),
  taladrosEnCirculo("x", [0, 0], { n: 3, D: 90, d: 14, desde: 0, hasta: 16, giro: 90 }),
]);
const EJ_NERVIOS = pieza("Pie de columna", [
  mas(caja(-70, 70, -35, 35, 0, 14)),
  mas(cilindro("z", [0, 0], 48, 14, 72)),
  nervio(prisma("y", [[-60, 14], [-22, 14], [-22, 56]], -6, 6)),
  nervio(prisma("y", [[22, 14], [60, 14], [22, 56]], -6, 6)),
  escalonado("z", [0, 0], 72, [[32, 40], [20, 0]]),
]);
const EJ_EJE = pieza("Árbol con chavetero", [
  revolucion({ exterior: [[0, 36], [56, 36], [56, 50], [90, 50], [90, 30], [130, 30]] }),
  chavetero(12, 44, 10, 13, 22),
]);
const EJ_EJE_CP = corteParcial("alzado", 0, [[4, 22], [52, 22], [50, 9], [38, 7], [24, 10], [12, 7], [5, 12]]);
const EJ_MALA = pieza("Soporte de rótula", [
  mas(caja(0, 120, -28, 28, 0, 14)),
  mas(cilindro("z", [40, 0], 44, 14, 54)),
  nervio(prisma("y", [[60, 14], [100, 14], [60, 44]], -5, 5)),
  escalonado("z", [40, 0], 54, [[28, 32], [16, 0]]),
  taladro("z", [108, 0], 12, 0, 14),
]);
/** El mismo soporte con el nervio macizo: así sale dibujado cuando se raya por error. */
export const EJ_MALA_ERRONEA = pieza("Soporte de rótula mal rayado", [
  mas(caja(0, 120, -28, 28, 0, 14)),
  mas(cilindro("z", [40, 0], 44, 14, 54)),
  mas(prisma("y", [[60, 14], [100, 14], [60, 44]], -5, 5)),
  escalonado("z", [40, 0], 54, [[28, 32], [16, 0]]),
  taladro("z", [108, 0], 12, 0, 14),
]);

const AA = corteTotal("alzado", 0);
export const EJ: readonly LaminaEj[] = [
  { modelo: EJ_BRIDA, vistas: ["alzado", "planta"], cortes: [AA], escala: { vista: "planta", de: [-60, 0], a: [60, 0], papel: 60, real: 120 } },
  { modelo: EJ_BIELA, vistas: ["alzado", "planta"], cortes: [AA], escala: { vista: "planta", de: [0, 0], a: [110, 0], papel: 55, real: 110 } },
  { modelo: EJ_CARRETE, vistas: ["alzado", "perfil"], cortes: [AA] },
  { modelo: EJ_TAPA, vistas: ["alzado", "planta"], cortes: [medioCorte("alzado", 0, 0)] },
  { modelo: EJ_GUIA, vistas: ["alzado", "planta"], cortes: [EJ_GUIA_CP] },
  { modelo: EJ_PLANOS, vistas: ["alzado", "planta"], cortes: [cortePlanos("alzado", [{ en: 22, hasta: 45 }, { en: 56 }])] },
  { modelo: EJ_GIRADA, vistas: ["alzado", "perfil"], cortes: [corteGirado(EJ_GIRADA, 60)] },
  { modelo: EJ_NERVIOS, vistas: ["alzado", "planta"], cortes: [AA] },
  { modelo: EJ_EJE, vistas: ["alzado", "perfil"], cortes: [EJ_EJE_CP, corteTotal("perfil", 28)] },
  { modelo: EJ_MALA, vistas: ["alzado", "planta"], cortes: [AA] },
];

/** Expresión Gráfica; Tema 7: conjuntos, láminas y cuentas (sin React). */
import { arandela, rodamiento, tornillo, tuerca } from "./conjunto-datos";
import { definirLamina } from "./lamina-datos";
import {
  caja, cilindro, colisa, corteTotal, mas, menos, nervio, pieza, revolucion, roscado, roscaExterior, taladro, taladrosEnCirculo, type Pieza,
} from "./pieza";

export const LEVEL = "Expresión Gráfica; Tema 7";
export const AA = corteTotal("alzado", 0);

// ── 7.1 Polea tensora: soporte, eje, casquillo, polea, arandela y tuerca ──
export const TENSOR: readonly Pieza[] = [
  pieza("Soporte", [mas(caja(0, 14, -30, 30, -40, 40)), taladro("x", [0, 0], 16, 0, 14)]),
  pieza("Eje", [
    mas(cilindro("x", [0, 0], 26, -8, 0)), mas(cilindro("x", [0, 0], 16, 0, 14)), mas(cilindro("x", [0, 0], 14, 14, 44)),
    roscaExterior("x", [0, 0], 12, 44, 62),
  ], { entera: true }),
  pieza("Casquillo", [revolucion({ exterior: [[14, 22], [44, 22]], interior: [[14, 14], [44, 14]] })]),
  pieza("Polea", [revolucion({ exterior: [[15, 66], [21, 66], [26, 48], [32, 48], [37, 66], [43, 66]], interior: [[15, 22], [43, 22]] })]),
  arandela(44, 12, 28, 3),
  tuerca(47, 12),
];
export const L1 = definirLamina({
  modelo: TENSOR, vistas: ["alzado"], trabajo: "alzado", tareas: ["rayar"], cortes: [{ nombre: "A-A", corte: AA }], marcar: 3,
  bien: "Eso es: la polea es todo lo que lleva ese mismo rayado, arriba y abajo del eje.",
});

// ── 7.2 Unión atornillada con agujero ciego roscado ──
export const BASE_R = pieza("Base", [mas(caja(-24, 24, -18, 18, 0, 30)), roscado("z", [0, 0], 10, 30, 10, 5, true)]);
export const CHAPA = pieza("Chapa", [mas(caja(-24, 24, -18, 18, 30, 42)), taladro("z", [0, 0], 11, 30, 42)]);
const ARANDELA_Z = pieza("Arandela", [mas(cilindro("z", [0, 0], 20, 42, 44)), taladro("z", [0, 0], 10.5, 42, 44)], { entera: true });
export const M10 = tornillo({ eje: "z", centro: [0, 0], cara: 44, M: 10, L: 30, sentido: -1, rosca: 20 });
export const UNION: readonly Pieza[] = [BASE_R, CHAPA, ARANDELA_Z, M10];
export const L2 = definirLamina({
  modelo: UNION, vistas: ["alzado"], trabajo: "alzado", tareas: ["rayar"], cortes: [{ nombre: "A-A", corte: AA }],
  bien: "Eso es: se rayan la base y la chapa. El tornillo y la arandela se quedan enteros.",
});

// ── 7.3 Eje montado sobre rodamiento, con anillo y lengüeta ──
export const EJE3 = pieza("Eje", [
  revolucion({ exterior: [[-8, 20], [-1.6, 20], [-1.6, 18], [0, 18], [0, 20], [12, 20], [12, 27], [18, 27], [18, 20], [48, 20]] }),
  colisa("z", [25, 0], [39, 0], 6, 6.5, 12),
], { entera: true });
export const CARCASA = pieza("Alojamiento", [revolucion({ exterior: [[0, 62], [12, 62]], interior: [[0, 42], [12, 42]] })]);
export const CUBO = pieza("Cubo", [revolucion({ exterior: [[18, 48], [46, 48]], interior: [[18, 20], [46, 20]] }), menos(caja(18, 46, -3, 3, 0, 12.8))]);
export const LENGUETA = pieza("Lengüeta", [mas(caja(22, 42, -3, 3, 6.5, 12.5))], { entera: true });
export const MONTAJE: readonly Pieza[] = [CARCASA, EJE3, ...rodamiento(0, 20, 42, 12), arandela(-1.6, 18, 27, 1.6, "Anillo elástico"), CUBO, LENGUETA];
export const FICHAS3 = ["Rodamiento", "Lengüeta", "Anillo elástico", "Arandela", "Retén", "Engrasador"] as const;

// ── 7.4 Rueda dentada de módulo 2 y 30 dientes ──
export const rueda = (m: number, z: number) => ({ dp: m * z, de: m * (z + 2), df: m * (z - 2.5) });
export const R4 = rueda(2, 30);
/** Los dientes van como un nervio: el plano los recorre y no se rayan; el cuerpo, hasta el diámetro de fondo, sí. */
export const RUEDA = pieza("Rueda", [
  nervio(cilindro("x", [0, 0], R4.de, 10, 26)),
  revolucion({ exterior: [[0, 36], [10, 36], [10, R4.df], [26, R4.df]], interior: [[0, 18], [26, 18]] }),
  taladrosEnCirculo("x", [0, 0], { n: 4, D: 44, d: 8, desde: 10, hasta: 26, giro: 90 }),
]);
export const RUEDA_1 = pieza("Rueda", [
  revolucion({ exterior: [[0, 36], [10, 36], [10, R4.de], [26, R4.de]], interior: [[0, 18], [26, 18]] }),
  taladrosEnCirculo("x", [0, 0], { n: 4, D: 44, d: 8, desde: 10, hasta: 26, giro: 90 }),
]);
export const L4 = definirLamina({
  modelo: RUEDA, vistas: ["alzado"], trabajo: "alzado", tareas: ["tipos", "rayar"], cortes: [{ nombre: "A-A", corte: AA }],
  // El fondo de los dientes se da a trazos en el alzado sin cortar.
  inicial: (_, geo, antes) => (geo.k === "seg" && geo.a[1] === geo.b[1] && Math.abs(Math.abs(geo.a[1]) - R4.df / 2) < 1e-6 ? "oculta" : antes),
  bien: "Eso es: agujeros a la vista, cuerpo rayado y dientes en blanco.",
});
export const TAPA = pieza("Tapa", [
  revolucion({ exterior: [[0, 80], [10, 80], [10, 44], [26, 44]], interior: [[0, 30], [8, 30], [8, 18], [26, 18]] }),
  taladrosEnCirculo("x", [0, 0], { n: 4, D: 62, d: 9, desde: 0, hasta: 10, giro: 90 }),
]);

// ── 7.5 Eje con extremo roscado, garganta y chavetero ──
export const EJE5 = pieza("Eje", [
  roscaExterior("x", [0, 0], 16, 0, 19), mas(cilindro("x", [0, 0], 13, 19, 22)), mas(cilindro("x", [0, 0], 22, 22, 80)),
  mas(cilindro("x", [0, 0], 30, 80, 90)), mas(cilindro("x", [0, 0], 20, 90, 130)),
  colisa("y", [101, 0], [119, 0], 6, -12, -6.5),
]);
export const SECCION = (x: number) => corteTotal("perfil", x);
export const L5 = definirLamina({
  modelo: EJE5, vistas: ["alzado", "perfil"], trabajo: "perfil", tareas: ["rayar"],
  plano: { modo: "desliza", min: 30, max: 125, paso: 5, inicial: 50, aviso: "Ese plano no corta el chavetero: la sección saldría redonda y no diría nada." },
  cortes: [105, 110, 115].map((x) => ({ corte: SECCION(x) })),
  bien: "Eso es: la sección por el chavetero enseña su ancho y su profundidad.",
});

// ── 7.6 Base de una mordaza ──
export const MORDAZA = pieza("Base de mordaza", [
  mas(caja(0, 90, 0, 50, 0, 12)), mas(caja(0, 18, 0, 50, 12, 40)), mas(caja(70, 90, 0, 50, 12, 36)),
  roscado("x", [25, 26], 12, 90, 70),
  taladro("z", [44, 10], 9, 0, 12), taladro("z", [44, 40], 9, 0, 12),
]);
export const CENTRO = corteTotal("alzado", 25);
export const L6 = definirLamina({
  modelo: MORDAZA, vistas: ["alzado", "planta"], trabajo: "alzado", tareas: ["tipos", "rayar"], plano: { modo: "elige" },
  cortes: [
    { nombre: "Por el centro", corte: CENTRO },
    { nombre: "Por un taladro", corte: corteTotal("alzado", 10), valido: false, porque: "Ese plano enseña un taladro de la base, pero no el agujero roscado, que es lo que manda." },
  ],
  bien: "Eso es: el corte por el centro enseña la rosca; los taladros se ven en la planta.",
});

// ── 7.7 Ajustes (ISO 286, de 18 a 30 mm; desviaciones en micras) ──
export const ISO = {
  H7: { inf: 0, sup: 21 }, g6: { inf: -20, sup: -7 }, p6: { inf: 22, sup: 35 }, h6: { inf: -13, sup: 0 }, F8: { inf: 20, sup: 53 },
} as const;
/** Holguras extremas en micras; una holgura negativa es un apriete. */
export const juego = (a: { inf: number; sup: number }, e: { inf: number; sup: number }) => ({ max: a.sup - e.inf, min: a.inf - e.sup });
export const FICHAS7 = ["H7/g6", "H7/h6", "H7/p6", "Ra 0,8", "Ra 6,3"] as const;

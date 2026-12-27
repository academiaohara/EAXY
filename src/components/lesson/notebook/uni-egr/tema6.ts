/** Expresión Gráfica; Tema 6: piezas, láminas de acotar y ejercicios. Sin React. */
import { cd, cl, type Acotar, type HojaCotas, type Medida } from "./acotar-datos";
import type { CotaDe } from "./vistas";
import { caja, cilindro, corteTotal, mas, pieza, prisma, revolucion, roscado, taladro, taladrosEnCirculo, escalonado, bridaOvalada } from "./pieza";

export const LEVEL = "Expresión Gráfica; Tema 6";

// ── 1. Tope escalonado ──────────────────────────────────────────────────
export const TOPE = pieza("Tope escalonado", [
  mas(caja(0, 90, 0, 50, 0, 15)),
  mas(caja(0, 30, 0, 50, 15, 40)),
  taladro("z", [65, 25], 14, 0, 15),
]);
export const HOJA_TOPE: HojaCotas = { modelo: TOPE, vistas: ["alzado", "planta"], w: 580, h: 440, margen: [100, 58], hueco: 96 };
export const L1: Acotar = {
  ...HOJA_TOPE,
  bien: "Eso es: forma, situación y totales. Cada medida sale una vez y ninguna cadena queda cerrada.",
  medidas: [
    { id: "x90", nombre: "Largo total, 90", grupo: "anchos", entre: ["0", "90"], total: true, lados: [
      { donde: "Alzado, debajo", cota: cl("alzado", "abajo", [0, 0], [90, 0]) }, { donde: "Planta, debajo", cota: cl("planta", "abajo", [0, 0], [90, 0]) }] },
    { id: "x30", nombre: "Izquierda a escalón, 30", grupo: "anchos", entre: ["0", "30"], lados: [
      { donde: "Alzado, encima", cota: cl("alzado", "arriba", [0, 40], [30, 40]) }, { donde: "Planta, encima", cota: cl("planta", "arriba", [0, 50], [30, 50]) }] },
    { id: "x60", nombre: "Escalón a derecha, 60", grupo: "anchos", entre: ["30", "90"], lados: [
      { donde: "Alzado, encima", cota: cl("alzado", "arriba", [30, 40], [90, 15]) }, { donde: "Planta, encima", cota: cl("planta", "arriba", [30, 50], [90, 50]) }] },
    { id: "x65", nombre: "Izquierda a eje del taladro, 65", grupo: "anchos", entre: ["0", "65"], lados: [
      { donde: "Planta, debajo", cota: cl("planta", "abajo", [0, 0], [65, 25]) },
      { donde: "Alzado, debajo", cota: cl("alzado", "abajo", [0, 0], [65, 0]), mal: "El taladro se sitúa donde se ve su círculo, en la planta. En el alzado está oculto." }] },
    { id: "borde", nombre: "Derecha a borde del taladro, 18", mal: "Un taladro se sitúa por su centro, nunca por el borde: la broca se apoya en el eje.", lados: [
      { donde: "Planta, debajo", cota: cl("planta", "abajo", [72, 25], [90, 0]) }] },
    { id: "z40", nombre: "Altura total, 40", grupo: "alturas", entre: ["0", "40"], total: true, lados: [
      { donde: "Alzado, izquierda", cota: cl("alzado", "izq", [0, 0], [0, 40]) }, { donde: "Alzado, derecha", cota: cl("alzado", "der", [90, 0], [30, 40]) }] },
    { id: "z15", nombre: "Altura de la base, 15", grupo: "alturas", entre: ["0", "15"], lados: [
      { donde: "Alzado, derecha", cota: cl("alzado", "der", [90, 0], [90, 15]) }, { donde: "Alzado, izquierda", cota: cl("alzado", "izq", [0, 0], [30, 15]), mal: "Por la izquierda la base no tiene arista vista: la línea auxiliar cruzaría la pieza." }] },
    { id: "z25", nombre: "Altura del escalón, 25", grupo: "alturas", entre: ["15", "40"], lados: [
      { donde: "Alzado, derecha", cota: cl("alzado", "der", [90, 15], [30, 40]) }] },
    { id: "y50", nombre: "Fondo total, 50", grupo: "fondo", entre: ["0", "50"], total: true, lados: [
      { donde: "Planta, izquierda", cota: cl("planta", "izq", [0, 0], [0, 50]) }, { donde: "Planta, derecha", cota: cl("planta", "der", [90, 0], [90, 50]) }] },
    { id: "y25", nombre: "Borde a eje del taladro, 25", mal: "El taladro está en el eje de simetría del fondo: el eje ya dice que va centrado.", lados: [
      { donde: "Planta, derecha", cota: cl("planta", "der", [90, 0], [65, 25]) }] },
    { id: "d14", nombre: "Diámetro del taladro, Ø14", grupo: "diámetros", entre: ["eje", "d14"], lados: [
      { donde: "Planta, en el círculo", cota: cd("planta", [65, 25], 14, 35) },
      { donde: "Alzado, a trazos", cota: cl("alzado", "arriba", [58, 15], [72, 15], { pre: "Ø" }), mal: "No se acota sobre líneas ocultas. El diámetro va donde se ve el círculo." }] },
    { id: "r7", nombre: "Radio del taladro, R7", mal: "Una circunferencia completa se acota por su diámetro: la broca se pide en Ø.", lados: [
      { donde: "Planta, en el círculo", cota: { vista: "planta", t: "radio", c: [65, 25], r: 7, ang: -40 } }] },
  ],
};

// ── 2. Brida de revolución ──────────────────────────────────────────────
export const BRIDA6 = pieza("Tapa con cuello", [
  revolucion({ exterior: [[0, 80], [14, 80], [14, 44], [38, 44], [40, 40]], interior: [[0, 20], [40, 20]] }),
  taladrosEnCirculo("x", [0, 0], { n: 4, D: 62, d: 9, desde: 0, hasta: 14, giro: 90 }),
]);
export const BRIDA6_AA = corteTotal("alzado", 0);
export const HOJA_BRIDA: HojaCotas = { modelo: BRIDA6, vistas: ["alzado", "perfil"], cortes: [BRIDA6_AA], w: 640, h: 430, margen: [98, 80], hueco: 150 };
export const L2: Acotar = {
  ...HOJA_BRIDA,
  bien: "Eso es: cada diámetro con su Ø, los taladros con su número, el chaflán en una sola cota y ninguna medida repetida.",
  medidas: [
    { id: "x40", nombre: "Largo total: 40", grupo: "largos", entre: ["0", "40"], total: true, lados: [{ donde: "Alzado, debajo", cota: cl("alzado", "abajo", [0, -40], [40, -20]) }] },
    { id: "x14", nombre: "Espesor del plato: 14", grupo: "largos", entre: ["0", "14"], lados: [{ donde: "Alzado, encima", cota: cl("alzado", "arriba", [0, 40], [14, 40]) }] },
    { id: "d80", nombre: "Plato: Ø80", grupo: "diámetros", entre: ["eje", "80"], total: true, lados: [{ donde: "Alzado, izquierda", cota: cl("alzado", "izq", [0, -40], [0, 40], { pre: "Ø" }) }] },
    { id: "s80", nombre: "Plato: 80", mal: "Sin el símbolo Ø, 80 parece el ancho de una pieza plana. Un diámetro lleva Ø delante.", lados: [{ donde: "Alzado, izquierda", cota: cl("alzado", "izq", [0, -40], [0, 40]) }] },
    { id: "d44", nombre: "Cuello: Ø44", grupo: "diámetros", entre: ["eje", "44"], lados: [{ donde: "Alzado, derecha", cota: cl("alzado", "der", [38, -22], [38, 22], { pre: "Ø" }) }] },
    { id: "d20", nombre: "Agujero: Ø20", grupo: "diámetros", entre: ["eje", "20"], lados: [{ donde: "Alzado, derecha", cota: cl("alzado", "der", [40, -10], [40, 10], { pre: "Ø" }) }] },
    { id: "D62", nombre: "Círculo de taladros: Ø62", grupo: "diámetros", entre: ["eje", "62"], lados: [{ donde: "Perfil, en el círculo", cota: cd("perfil", [0, 0], 62, 40, "Ø62", 40) }] },
    { id: "R31", nombre: "Círculo de taladros: R31", mal: "El círculo de taladros se da por su diámetro: así se mide y así se traza en el taller.", lados: [{ donde: "Perfil, en el círculo", cota: cd("perfil", [0, 0], 62, 140, "R31", 40) }] },
    { id: "t4", nombre: "Taladros: 4 × Ø9", grupo: "diámetros", entre: ["eje", "9"], lados: [{ donde: "Perfil, en un taladro", cota: cd("perfil", [0, -31], 9, -30, "4 × Ø9", 42) }] },
    { id: "t1", nombre: "Taladros: Ø9", mal: "Falta decir cuántos son: se escribe una sola vez, como 4 × Ø9.", lados: [{ donde: "Perfil, en un taladro", cota: cd("perfil", [0, -31], 9, -130, "Ø9") }] },
    { id: "ch", nombre: "Chaflán: 2 × 45°", grupo: "chaflán", entre: ["0", "2"], lados: [{ donde: "Alzado, encima", cota: cl("alzado", "arriba", [38, 22], [40, 20], { texto: "2 × 45°" }) }] },
  ],
};

// ── 3. Soporte con casquillo ────────────────────────────────────────────
export const APOYO = pieza("Apoyo", [
  mas(caja(-50, 50, -30, 30, 0, 12)),
  mas(cilindro("z", [0, 0], 36, 12, 45)),
  taladro("z", [0, 0], 20, 0, 45),
  taladro("z", [-38, 0], 10, 0, 12),
  taladro("z", [38, 0], 10, 0, 12),
]);
export const APOYO_AA = corteTotal("alzado", 0);
export const HOJA_APOYO: HojaCotas = { modelo: APOYO, vistas: ["alzado", "planta"], cortes: [APOYO_AA], w: 620, h: 470, margen: [112, 74], hueco: 104 };
const enPlanta = "Este diámetro se lee mejor en el corte, donde se ve el agujero o el cilindro de perfil junto a sus alturas. En la planta los círculos se amontonan.";
export const L3: Acotar = {
  ...HOJA_APOYO,
  bien: "Eso es: fuera de las vistas, sobre líneas vistas, los diámetros en el corte y los taladros donde se ven sus círculos.",
  medidas: [
    { id: "x100", nombre: "Largo total, 100", grupo: "anchos", entre: ["-50", "50"], total: true, lados: [
      { donde: "Alzado, debajo", cota: cl("alzado", "abajo", [-50, 0], [50, 0]) }, { donde: "Planta, debajo", cota: cl("planta", "abajo", [-50, -30], [50, -30]) }] },
    { id: "x76", nombre: "Entre centros, 76", grupo: "centros", entre: ["-38", "38"], lados: [
      { donde: "Planta, debajo", cota: cl("planta", "abajo", [-38, 0], [38, 0]) }, { donde: "Planta, encima", cota: cl("planta", "arriba", [-38, 0], [38, 0]) }] },
    { id: "d36", nombre: "Cilindro, Ø36", grupo: "diámetros", entre: ["eje", "36"], lados: [
      { donde: "Alzado, encima", cota: cl("alzado", "arriba", [-18, 45], [18, 45], { pre: "Ø" }) }, { donde: "Planta, en el círculo", cota: cd("planta", [0, 0], 36, 55, undefined, 40), mal: enPlanta }] },
    { id: "d20", nombre: "Agujero central, Ø20", grupo: "diámetros", entre: ["eje", "20"], lados: [
      { donde: "Alzado, encima", cota: cl("alzado", "arriba", [-10, 45], [10, 45], { pre: "Ø" }) }, { donde: "Planta, en el círculo", cota: cd("planta", [0, 0], 20, 125, undefined, 56), mal: enPlanta }] },
    { id: "d10", nombre: "Taladros, 2 × Ø10", grupo: "diámetros", entre: ["eje", "10"], lados: [
      { donde: "Planta, en el círculo", cota: cd("planta", [38, 0], 10, 50, "2 × Ø10") },
      { donde: "Alzado, encima", cota: cl("alzado", "arriba", [33, 12], [43, 12], { texto: "2 × Ø10" }), mal: "Que son dos se ve en la planta: allí se acotan." }] },
    { id: "z45", nombre: "Altura total, 45", grupo: "alturas", entre: ["0", "45"], total: true, lados: [
      { donde: "Alzado, izquierda", cota: cl("alzado", "izq", [-50, 0], [-18, 45]) }, { donde: "Alzado, derecha", cota: cl("alzado", "der", [50, 0], [18, 45]) }] },
    { id: "z12", nombre: "Espesor de la base, 12", grupo: "alturas", entre: ["0", "12"], lados: [
      { donde: "Alzado, izquierda", cota: cl("alzado", "izq", [-50, 0], [-50, 12]) }, { donde: "Alzado, derecha", cota: cl("alzado", "der", [50, 0], [50, 12]) },
      { donde: "Alzado, sobre el rayado", cota: cl("alzado", "der", [24, 0], [24, 12], { en: 24 }), mal: "Las cotas van fuera de la vista: dentro, cruzan el rayado y se confunden con la pieza." }] },
    { id: "z33", nombre: "Altura del cilindro, 33", grupo: "alturas", entre: ["12", "45"], lados: [
      { donde: "Alzado, derecha", cota: cl("alzado", "der", [50, 12], [18, 45]) }] },
    { id: "y60", nombre: "Fondo, 60", grupo: "fondo", entre: ["-30", "30"], total: true, lados: [
      { donde: "Planta, izquierda", cota: cl("planta", "izq", [-50, -30], [-50, 30]) }, { donde: "Planta, derecha", cota: cl("planta", "der", [50, -30], [50, 30]) }] },
  ],
};

// ── 4. Palanca de dos ojos ──────────────────────────────────────────────
export const PALANCA = pieza("Palanca", [
  mas(prisma("z", [[2.5, -19.843], [81.25, -9.922], [81.25, 9.922], [2.5, 19.843]], 0, 10)),
  mas(cilindro("z", [0, 0], 40, 0, 30)),
  mas(cilindro("z", [80, 0], 20, 0, 16)),
  taladro("z", [0, 0], 22, 0, 30),
  taladro("z", [80, 0], 10, 0, 16),
]);
export const PALANCA_AA = corteTotal("alzado", 0);
export const HOJA_PALANCA: HojaCotas = { modelo: PALANCA, vistas: ["alzado", "planta"], cortes: [PALANCA_AA], w: 640, h: 450, margen: [108, 78], hueco: 100 };
export const L4: Acotar = {
  ...HOJA_PALANCA,
  bien: "Lámina cerrada: entre centros, tres alturas y cuatro diámetros. Los lados inclinados salen solos, tangentes a los dos ojos.",
  medidas: [
    { id: "c80", nombre: "Entre centros, 80", grupo: "anchos", entre: ["0", "80"], lados: [
      { donde: "Planta, debajo", cota: cl("planta", "abajo", [0, 0], [80, 0]) }, { donde: "Alzado, debajo", cota: cl("alzado", "abajo", [0, 0], [80, 0]) }] },
    { id: "x110", nombre: "Largo total, 110", mal: "Con extremos redondos no se pone el total: sale de 20 + 80 + 10 y cerraría la cadena.", lados: [
      { donde: "Planta, encima", cota: cl("planta", "arriba", [-20, 0], [90, 0]) }] },
    { id: "d40", nombre: "Ojo grande, Ø40", grupo: "diámetros", entre: ["eje", "40"], lados: [
      { donde: "Planta, en el círculo", cota: cd("planta", [0, 0], 40, 130) }, { donde: "Alzado, encima", cota: cl("alzado", "arriba", [-20, 30], [20, 30], { pre: "Ø" }) }] },
    { id: "r20", nombre: "Ojo grande, R20", mal: "El ojo grande es un cilindro completo: se acota por diámetro, Ø40.", lados: [
      { donde: "Planta, en el círculo", cota: { vista: "planta", t: "radio", c: [0, 0], r: 20, ang: 225 } }] },
    { id: "d20", nombre: "Ojo pequeño, Ø20", grupo: "diámetros", entre: ["eje", "20"], lados: [
      { donde: "Planta, en el círculo", cota: cd("planta", [80, 0], 20, 55) }, { donde: "Alzado, encima", cota: cl("alzado", "arriba", [70, 16], [90, 16], { pre: "Ø" }) }] },
    { id: "d22", nombre: "Agujero grande, Ø22", grupo: "diámetros", entre: ["eje", "22"], lados: [
      { donde: "Alzado, encima", cota: cl("alzado", "arriba", [-11, 30], [11, 30], { pre: "Ø" }) }, { donde: "Planta, en el círculo", cota: cd("planta", [0, 0], 22, 45, undefined, 44) }] },
    { id: "d10", nombre: "Agujero pequeño, Ø10", grupo: "diámetros", entre: ["eje", "10"], lados: [
      { donde: "Alzado, encima", cota: cl("alzado", "arriba", [75, 16], [85, 16], { pre: "Ø" }) }, { donde: "Planta, en el círculo", cota: cd("planta", [80, 0], 10, -45, undefined, 34) }] },
    { id: "z30", nombre: "Altura total, 30", grupo: "alturas", entre: ["0", "30"], total: true, lados: [
      { donde: "Alzado, izquierda", cota: cl("alzado", "izq", [-20, 0], [-20, 30]) }] },
    { id: "z10", nombre: "Espesor del brazo, 10", grupo: "alturas", entre: ["0", "10"], lados: [
      { donde: "Alzado, derecha", cota: cl("alzado", "der", [90, 0], [70, 10]) }] },
    { id: "z16", nombre: "Altura del ojo pequeño, 16", grupo: "alturas", entre: ["0", "16"], lados: [
      { donde: "Alzado, derecha", cota: cl("alzado", "der", [90, 0], [90, 16]) }] },
    { id: "z20", nombre: "Del brazo a arriba, 20", grupo: "alturas", entre: ["10", "30"], lados: [
      { donde: "Alzado, izquierda", cota: cl("alzado", "izq", [-20, 10], [-20, 30]) }] },
  ],
};

export const PALANCA_SOL = ["c80", "d40", "d20", "d22", "d10", "z30", "z10", "z16"];
/** Las cotas de una lista de medidas, con la primera colocación. Para las figuras. */
export const cotasDe = (a: Acotar, ids: readonly string[]): CotaDe[] => ids.map((id) => (a.medidas.find((m) => m.id === id) as Medida).lados[0]!.cota);

// ── Ejercicios: láminas resueltas paso a paso ───────────────────────────

export type Paso = { say: string; cotas?: readonly CotaDe[] };
export type Lamina6 = HojaCotas & { pasos: readonly Paso[] };

// 1. Guía en T
const GUIA = pieza("Guía", [mas(caja(0, 80, 0, 44, 0, 14)), mas(caja(20, 56, 0, 44, 14, 36))]);
// 2. Escuadra con taladro
const ESCUADRA = pieza("Escuadra", [mas(caja(0, 70, 0, 40, 0, 12)), mas(caja(0, 14, 0, 40, 12, 50)), taladro("z", [48, 20], 12, 0, 12)]);
// 3. Tapa de seis taladros
const TAPA6 = pieza("Tapa", [
  revolucion({ exterior: [[0, 100], [12, 100], [12, 60], [30, 60]], interior: [[0, 36], [10, 36], [10, 24], [30, 24]] }),
  taladrosEnCirculo("x", [0, 0], { n: 6, D: 80, d: 11, desde: 0, hasta: 12, giro: 90 }),
]);
// 4. Tapón roscado
const TAPON = pieza("Taco roscado", [mas(cilindro("z", [0, 0], 46, 0, 40)), roscado("z", [0, 0], 16, 40, 22, 10, true)]);
// 5. Brida ovalada
const OVAL = pieza("Brida ovalada", [
  bridaOvalada([0, 0], 42, 28, 14, 0, 12),
  mas(cilindro("z", [0, 0], 40, 12, 34)),
  taladro("z", [0, 0], 22, 0, 34),
  taladro("z", [-42, 0], 12, 0, 12),
  taladro("z", [42, 0], 12, 0, 12),
]);
// 6. Soporte de eje
const SOPORTE6 = pieza("Soporte de eje", [
  mas(caja(-30, 30, -10, 40, 0, 12)),
  mas(caja(-22, 22, 24, 40, 12, 50)),
  mas(cilindro("y", [0, 50], 44, 24, 40)),
  taladro("y", [0, 50], 24, 24, 40),
  taladro("z", [-18, 6], 10, 0, 12),
  taladro("z", [18, 6], 10, 0, 12),
]);
// 7. Casquillo (escala)
const CASQ = pieza("Casquillo", [revolucion({ exterior: [[0, 76], [16, 76], [16, 52], [108, 52]], interior: [[0, 32], [108, 32]] })]);
// 8. Palanca
const PAL8 = pieza("Manivela", [
  mas(prisma("z", [[2.88, -23.826], [101.44, -11.913], [101.44, 11.913], [2.88, 23.826]], 0, 12)),
  mas(cilindro("z", [0, 0], 48, 0, 36)),
  mas(cilindro("z", [100, 0], 24, 0, 20)),
  taladro("z", [0, 0], 28, 0, 36),
  taladro("z", [100, 0], 12, 0, 20),
]);
// 9. Cuerpo con taladro escalonado
const CUERPO = pieza("Cuerpo", [
  mas(caja(-45, 45, -28, 28, 0, 16)),
  mas(cilindro("z", [0, 0], 48, 16, 52)),
  escalonado("z", [0, 0], 52, [[32, 34], [18, 0]]),
  taladro("z", [-33, 0], 11, 0, 16),
  taladro("z", [33, 0], 11, 0, 16),
]);

const AA = corteTotal("alzado", 0);
export const LAMINAS: readonly Lamina6[] = [
  { modelo: GUIA, vistas: ["alzado", "planta"], w: 480, h: 380, margen: [88, 52], hueco: 64, pasos: [
    { say: "Primero, los totales: largo 80, alto 36 y fondo 44. Con ellos se sabe qué trozo de material hace falta.", cotas: [cl("alzado", "abajo", [0, 0], [80, 0]), cl("alzado", "izq", [0, 0], [20, 36]), cl("planta", "izq", [0, 0], [0, 44])] },
    { say: "Forma: la base tiene 14 de alto. El resalte no se acota en altura, porque es 36 − 14 y cerraría la cadena.", cotas: [cl("alzado", "der", [80, 0], [80, 14])] },
    { say: "Forma: el resalte mide 36 de ancho.", cotas: [cl("alzado", "arriba", [20, 36], [56, 36])] },
    { say: "Situación: el resalte empieza a 20 de la cara izquierda. El hueco de la derecha, 24, sale solo y no se pone.", cotas: [cl("alzado", "arriba", [0, 14], [20, 36])] },
  ] },
  { modelo: ESCUADRA, vistas: ["alzado", "planta"], w: 480, h: 390, margen: [88, 52], hueco: 70, pasos: [
    { say: "Totales: largo 70, alto 50 y fondo 40.", cotas: [cl("alzado", "abajo", [0, 0], [70, 0]), cl("alzado", "izq", [0, 0], [0, 50]), cl("planta", "izq", [0, 0], [0, 40])] },
    { say: "Forma de la L: 12 de espesor en la base y 14 en la pared, medidos donde se ve la L de perfil.", cotas: [cl("alzado", "der", [70, 0], [70, 12]), cl("alzado", "arriba", [0, 50], [14, 50])] },
    { say: "Situación del taladro: a 48 de la cara exterior de la pared (la izquierda), hasta su eje, en la planta. En el fondo está centrado y lo dice el eje.", cotas: [cl("planta", "abajo", [0, 0], [48, 20])] },
    { say: "Tamaño del taladro: Ø12, sobre el círculo de la planta.", cotas: [cd("planta", [48, 20], 12, 40)] },
  ] },
  { modelo: TAPA6, vistas: ["alzado", "perfil"], cortes: [AA], w: 560, h: 400, margen: [100, 64], hueco: 118, pasos: [
    { say: "Largos sobre el corte: total 30 y espesor del plato 12.", cotas: [cl("alzado", "abajo", [0, -50], [30, -30]), cl("alzado", "arriba", [0, 50], [12, 50])] },
    { say: "Diámetros exteriores, con Ø: 100 el plato y 60 el cuello.", cotas: [cl("alzado", "izq", [0, -50], [0, 50], { pre: "Ø" }), cl("alzado", "der", [30, -30], [30, 30], { pre: "Ø" })] },
    { say: "El agujero escalonado: Ø36 con 10 de profundidad y Ø24 en el resto.", cotas: [cl("alzado", "izq", [0, -18], [0, 18], { pre: "Ø" }), cl("alzado", "arriba", [0, 18], [10, 18]), cl("alzado", "der", [30, -12], [30, 12], { pre: "Ø" })] },
    { say: "Los taladros se acotan en el perfil: círculo de taladros Ø80 y, una sola vez, 6 × Ø11.", cotas: [cd("perfil", [0, 0], 80, 45, "Ø80", 34), cd("perfil", [0, -40], 11, -30, "6 × Ø11", 44)] },
  ] },
  { modelo: TAPON, vistas: ["alzado", "planta"], cortes: [AA], w: 460, h: 420, margen: [100, 60], hueco: 62, pasos: [
    { say: "Forma exterior: cilindro de Ø46 y 40 de alto.", cotas: [cl("alzado", "abajo", [-23, 0], [23, 0], { pre: "Ø" }), cl("alzado", "izq", [-23, 0], [-23, 40])] },
    { say: "La rosca se designa por su diámetro nominal: M16, que es la línea fina del agujero.", cotas: [cl("alzado", "arriba", [-8, 40], [8, 40], { texto: "M16" })] },
    { say: "Profundidad útil de la rosca: 18, desde la boca hasta la raya gruesa que cierra la línea fina.", cotas: [cl("alzado", "der", [8, 22], [23, 40])] },
    { say: "Profundidad del agujero previo: 30 (18 de rosca más 12 de salida). La punta de 120° la deja la broca y no se acota.", cotas: [cl("alzado", "der", [6.6, 10], [23, 40])] },
  ] },
  { modelo: OVAL, vistas: ["alzado", "planta"], cortes: [AA], w: 540, h: 430, margen: [100, 70], hueco: 96, pasos: [
    { say: "Alturas sobre el corte: 34 la total y 12 el espesor de la brida.", cotas: [cl("alzado", "izq", [-56, 0], [-20, 34]), cl("alzado", "der", [56, 0], [56, 12])] },
    { say: "Diámetros del cilindro y del agujero central, en el corte.", cotas: [cl("alzado", "arriba", [-20, 34], [20, 34], { pre: "Ø" }), cl("alzado", "arriba", [-11, 34], [11, 34], { pre: "Ø" })] },
    { say: "Situación de los taladros: 84 entre centros, en la planta.", cotas: [cl("planta", "abajo", [-42, 0], [42, 0])] },
    { say: "Taladros: 2 × Ø12, una sola vez.", cotas: [cd("planta", [42, 0], 12, 75, "2 × Ø12", 34)] },
    { say: "Contorno: R14 en los extremos y R28 en el arco central. Son arcos, así que van por radio. El largo total (84 + 28) no se pone.", cotas: [
      { vista: "planta", t: "radio", c: [-42, 0], r: 14, ang: 215 }, { vista: "planta", t: "radio", c: [0, 0], r: 28, ang: 118, largo: 20 }] },
  ] },
  { modelo: SOPORTE6, vistas: ["alzado", "planta", "perfil"], w: 660, h: 500, margen: [92, 60], hueco: 74, pasos: [
    { say: "Base: ancho 60 y espesor 12 en el alzado, fondo 50 en la planta.", cotas: [cl("alzado", "abajo", [-30, 0], [30, 0]), cl("alzado", "izq", [-30, 0], [-30, 12]), cl("planta", "izq", [-30, -10], [-30, 40])] },
    { say: "La pared: 16 de grueso, medido en el perfil. Su ancho es el diámetro de la cabeza redonda.", cotas: [cl("perfil", "arriba", [-40, 72], [-24, 72])] },
    { say: "Situación del eje: a 50 sobre la cara de apoyo. Es la medida que más importa en un soporte.", cotas: [cl("alzado", "der", [30, 0], [0, 50])] },
    { say: "Cabeza y agujero, donde se ven redondos: R22 y Ø24.", cotas: [{ vista: "alzado", t: "radio", c: [0, 50], r: 22, ang: 135 }, cd("alzado", [0, 50], 24, 30, undefined, 38)] },
    { say: "Taladros de la base, en la planta, donde se ven sus círculos: 36 entre ejes, a 34 de la cara de atrás y 2 × Ø10.", cotas: [
      cl("planta", "abajo", [-18, 6], [18, 6]), cl("planta", "der", [18, 6], [30, 40]), cd("planta", [18, 6], 10, -40, "2 × Ø10", 24)] },
  ] },
  { modelo: CASQ, vistas: ["alzado"], cortes: [AA], w: 460, h: 320, margen: [100, 68], hueco: 40, pasos: [
    { say: "Escala: 54 mm de papel representan 108 mm reales, así que la lámina está a 1:2." },
    { say: "Las cotas llevan la medida real, sea cual sea la escala: 108 de largo; los 8 mm de grueso del plato son 16.", cotas: [cl("alzado", "abajo", [0, -38], [108, -26]), cl("alzado", "arriba", [0, 38], [16, 38])] },
    { say: "Diámetros: 38 mm de papel son Ø76 reales; 26 mm son Ø52.", cotas: [cl("alzado", "izq", [0, -38], [0, 38], { pre: "Ø" }), cl("alzado", "der", [108, -26], [108, 26], { pre: "Ø" })] },
    { say: "Agujero pasante: 16 mm de papel son Ø32. Con los Ø y una sola vista la pieza queda definida.", cotas: [cl("alzado", "der", [108, -16], [108, 16], { pre: "Ø" })] },
  ] },
  { modelo: PAL8, vistas: ["alzado", "planta"], cortes: [AA], w: 560, h: 420, margen: [100, 70], hueco: 80, pasos: [
    { say: "Vistas: planta, donde se ven los dos ojos redondos, y alzado cortado por el plano de simetría, que enseña agujeros y alturas." },
    { say: "Situación: 100 entre los centros de los ojos.", cotas: [cl("planta", "abajo", [0, 0], [100, 0])] },
    { say: "Ojos: Ø48 y Ø24, sobre sus círculos.", cotas: [cd("planta", [0, 0], 48, 135, undefined, 18), cd("planta", [100, 0], 24, 55)] },
    { say: "Agujeros: Ø28 y Ø12, en el corte.", cotas: [cl("alzado", "arriba", [-14, 36], [14, 36], { pre: "Ø" }), cl("alzado", "arriba", [94, 20], [106, 20], { pre: "Ø" })] },
    { say: "Alturas desde la cara de apoyo: 36 la total, 20 el ojo pequeño y 12 el brazo. Ni el largo total ni los lados inclinados llevan cota.", cotas: [
      cl("alzado", "izq", [-24, 0], [-24, 36]), cl("alzado", "der", [112, 0], [112, 20]), cl("alzado", "der", [112, 0], [88, 12])] },
  ] },
  { modelo: CUERPO, vistas: ["alzado", "planta"], cortes: [AA], w: 560, h: 460, margen: [104, 72], hueco: 80, pasos: [
    { say: "Elegimos alzado en corte total y planta. No hace falta perfil: no enseñaría nada nuevo." },
    { say: "Totales y base: 90 de largo, 56 de fondo, 52 de alto y 16 de base.", cotas: [cl("planta", "abajo", [-45, -28], [45, -28]), cl("planta", "izq", [-45, -28], [-45, 28]), cl("alzado", "izq", [-45, 0], [-24, 52]), cl("alzado", "der", [45, 0], [45, 16])] },
    { say: "Cilindro Ø48 y agujero escalonado: Ø32 con 18 de profundidad, medidos desde la cara de arriba, y Ø18 en el resto.", cotas: [
      cl("alzado", "arriba", [-24, 52], [24, 52], { pre: "Ø" }), cl("alzado", "arriba", [-16, 52], [16, 52], { pre: "Ø" }), cl("alzado", "abajo", [-9, 0], [9, 0], { pre: "Ø" }), cl("alzado", "der", [16, 34], [24, 52])] },
    { say: "Taladros de la base: 66 entre centros y 2 × Ø11, en la planta.", cotas: [cl("planta", "arriba", [-33, 0], [33, 0]), cd("planta", [33, 0], 11, 45, "2 × Ø11", 30)] },
  ] },
];

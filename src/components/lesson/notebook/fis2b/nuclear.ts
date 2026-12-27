/** Símbolos químicos para los retos del tema 10 de Física 2.º Bachillerato. */
export const SYMBOLS_Z: Record<number, string> = {
  30: "Zn", 31: "Ga", 32: "Ge", 33: "As", 34: "Se", 35: "Br", 36: "Kr", 37: "Rb", 38: "Sr", 39: "Y", 40: "Zr", 41: "Nb", 42: "Mo",
};

const SUP = ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶", "⁷", "⁸", "⁹"];
/** Número en superíndice: 92 → ⁹². */
export const sup = (n: number) => String(n).split("").map((d) => SUP[Number(d)]).join("");

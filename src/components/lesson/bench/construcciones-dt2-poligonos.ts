import type { Construccion, Nota, Op, P } from "./construcciones-datos";

/**
 * Dibujo Técnico 2º Bachillerato, tema 3 del libro (Donostiarra): polígonos.
 * Triángulo rectángulo dados la hipotenusa y la diferencia (§4) o la suma (§5) de los catetos, y cuadrado
 * dada la suma de la diagonal y el lado (§9). Lápices: construcción fina; resultado en grueso.
 */

export const ETIQUETAS_DT2_POLIGONOS: Record<string, string> = {
  rdC: "C", rdL: "", rdD: "D", rdB: "B", rdA: "A",
  rsC: "C", rsL: "", rsD: "D", rsB: "B", rsB2: "B'", rsA: "A", rsA2: "A'",
  cqC: "C", cqB: "B", cqTop: "", cqA: "A", cqE: "E", cqD: "D",
};

function lista() {
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  return { ops, notas, add };
}

/* ───────────── Hipotenusa a y diferencia de catetos b − c (Fig. 7) ───────────── */

function hipotenusaDiferencia(): Construccion {
  const b = 200, c = 130;
  const a = Math.hypot(b, c);
  const C: P = [400, 90];
  const D: P = [C[0], C[1] + (b - c)];
  const A: P = [C[0], C[1] + b];
  const B: P = [C[0] - c, A[1]];
  const { ops, notas, add } = lista();
  add({ k: "medir", de: "rdd1", a: "rdd2" }, { title: "Diferencia b − c", text: "Si sobre el cateto $b = CA$ se lleva $c$ desde $A$, el punto $D$ queda a $b - c$ de $C$. Se toma $b - c$." });
  add({ k: "arco", c: "rdC", hacia: "rdD", ang: [-10, 10] }, { title: "El punto D", text: "Se lleva sobre la recta del cateto $b$, desde $C$: el punto $D$." });
  add({ k: "marca", p: "rdD" });
  add({ k: "angulo", v: "rdD", base: -90, obj: 45, signo: -1, largo: 220 }, { title: "45° en D", text: "$ADB$ es un triángulo rectángulo **isósceles** ($AD = AB = c$): su ángulo en $D$ es de **45°**. Se traza la recta a 45° por $D$." });
  add({ k: "medir", de: "rda1", a: "rda2" }, { title: "La hipotenusa", text: "Se toma la hipotenusa $a$." });
  add({ k: "arco", c: "rdC", hacia: "rdB", ang: [-10, 10] }, { title: "Vértice B", text: "Con centro en $C$ y radio $a$ se corta la recta de 45°: el vértice $B$." });
  add({ k: "marca", p: "rdB" });
  add({ k: "perp", recta: ["rdC", "rdL"], punto: "rdB", traza: ["rdB", "rdA"] }, { title: "Ángulo recto en A", text: "Por $B$, la perpendicular a la recta de $b$: el pie es el vértice $A$ del ángulo recto.", fact: "90°" });
  add({ k: "marca", p: "rdA" });
  add({ k: "lados", pts: ["rdA", "rdB", "rdC"] }, { title: "El triángulo", text: "$ABC$ es rectángulo en $A$, tiene hipotenusa $a$ y la diferencia de sus catetos es $b - c$." });
  return {
    titulo: "Triángulo rectángulo: hipotenusa y diferencia de catetos",
    intro: "Se conocen la **hipotenusa** $a$ y la **diferencia** de los catetos $b - c$. El vértice $C$ y la recta del cateto $b$ están dibujados.",
    pts: { rdC: C, rdL: [C[0], 345], rdD: D, rdB: B, rdA: A, rdd1: [24, 40], rdd2: [24 + (b - c), 40], rda1: [24, 70], rda2: [24 + a, 70] },
    rotulos: { rdC: [8, -6], rdD: [8, 4], rdB: [-16, 14], rdA: [8, 14] },
    dados: ["rdC", "rdd1", "rdd2", "rda1", "rda2"],
    datos: [{ a: "rdd1", b: "rdd2", nombre: "b − c", color: "azul" }, { a: "rda1", b: "rda2", nombre: "a", color: "ambar" }],
    base: [["rdC", "rdL"]],
    suave: [["rdC", "rdL"]],
    radioMin: 30,
    radioMax: 250,
    ops,
    notas,
  };
}

/* ───────────── Hipotenusa a y suma de catetos b + c (Fig. 8) ───────────── */

function hipotenusaSuma(): Construccion {
  const b = 200, c = 110;
  const a = Math.hypot(b, c);
  const C: P = [100, 300];
  const D: P = [C[0] + b + c, C[1]];
  const A: P = [C[0] + b, C[1]];
  const B: P = [A[0], A[1] - c];
  /* segunda solución: los catetos intercambiados */
  const A2: P = [C[0] + c, C[1]];
  const B2: P = [A2[0], A2[1] - b];
  const { ops, notas, add } = lista();
  add({ k: "medir", de: "rsd1", a: "rsd2" }, { title: "Suma b + c", text: "Si se prolonga el cateto $b = CA$ con $AD = c$, el triángulo $ABD$ es rectángulo **isósceles**. Se toma $b + c$." });
  add({ k: "arco", c: "rsC", hacia: "rsD", ang: [-10, 10] }, { title: "El punto D", text: "Se lleva sobre la recta desde $C$: el punto $D$, con $CD = b + c$." });
  add({ k: "marca", p: "rsD" });
  add({ k: "angulo", v: "rsD", base: 180, obj: 45, signo: -1, largo: 300 }, { title: "45° en D", text: "En $D$ el ángulo es de **45°**: se traza la recta a 45° hacia arriba." });
  add({ k: "medir", de: "rsa1", a: "rsa2" }, { title: "La hipotenusa", text: "Se toma la hipotenusa $a$." });
  add({ k: "arco", c: "rsC", hacia: "rsB", ang: [-8, 8] }, { title: "Vértice B", text: "Con centro en $C$ y radio $a$ se corta la recta de 45° en **dos** puntos, $B$ y $B'$." });
  add({ k: "arco", c: "rsC", hacia: "rsB2", ang: [-8, 8] });
  add({ k: "marca", p: "rsB" });
  add({ k: "marca", p: "rsB2" });
  add({ k: "perp", recta: ["rsC", "rsL"], punto: "rsB", traza: ["rsB", "rsA"] }, { title: "Ángulo recto en A", text: "La perpendicular por $B$ a $CD$ da el vértice $A$.", fact: "90°" });
  add({ k: "marca", p: "rsA" });
  add({ k: "lados", pts: ["rsA", "rsB", "rsC"] }, { title: "El triángulo", text: "$ABC$ cumple los datos." });
  add({ k: "perp", recta: ["rsC", "rsL"], punto: "rsB2", traza: ["rsB2", "rsA2"] }, { title: "La otra solución", text: "Con $B'$ sale el triángulo $A'B'C$: es **igual** al anterior, con los catetos intercambiados.", fact: "90°" });
  add({ k: "marca", p: "rsA2" });
  add({ k: "lados", pts: ["rsA2", "rsB2", "rsC"] });
  return {
    titulo: "Triángulo rectángulo: hipotenusa y suma de catetos",
    intro: "Se conocen la **hipotenusa** $a$ y la **suma** de los catetos $b + c$. El vértice $C$ y la recta del cateto $b$ están dibujados.",
    pts: { rsC: C, rsL: [560, C[1]], rsD: D, rsB: B, rsB2: B2, rsA: A, rsA2: A2, rsd1: [24, 40], rsd2: [24 + b + c, 40], rsa1: [24, 70], rsa2: [24 + a, 70] },
    rotulos: { rsC: [-16, 14], rsD: [6, 14], rsB: [8, -6], rsB2: [8, -6], rsA: [-4, 18], rsA2: [-4, 18] },
    dados: ["rsC", "rsd1", "rsd2", "rsa1", "rsa2"],
    datos: [{ a: "rsd1", b: "rsd2", nombre: "b + c", color: "azul" }, { a: "rsa1", b: "rsa2", nombre: "a", color: "ambar" }],
    base: [["rsC", "rsL"]],
    suave: [["rsC", "rsL"]],
    radioMax: 320,
    ops,
    notas,
  };
}

/* ───────────── Cuadrado conocida la suma de diagonal y lado (Fig. 13) ───────────── */

function cuadradoDiagonalLado(): Construccion {
  const L = 150;
  const C: P = [70, 300];
  const B: P = [C[0] + L * Math.SQRT2 + L, C[1]];
  const A: P = [B[0], B[1] - L];
  const E: P = [B[0] - L, B[1]];
  const D: P = [E[0], A[1]];
  const { ops, notas, add } = lista();
  add({ k: "perp", recta: ["cqC", "cqB"], punto: "cqB", traza: ["cqB", "cqTop"] }, { title: "Perpendicular en B", text: "$CB$ es la suma $D + L$. En su extremo $B$ se levanta la perpendicular.", fact: "90°" });
  add({ k: "angulo", v: "cqC", base: 0, obj: 22.5, signo: 1, largo: 420 }, { title: "22° 30' en C", text: "En $C$ se lleva un ángulo de **22° 30'** (la cuarta parte de 90°): corta a la perpendicular en $A$." });
  add({ k: "marca", p: "cqA" });
  add({ k: "medir", de: "cqB", a: "cqA" }, { title: "El lado", text: "$AB$ es el **lado** $L$ del cuadrado: el triángulo $CEA$ es isósceles y $CE = EA = D$. Se toma $AB$." });
  add({ k: "arco", c: "cqB", hacia: "cqE", ang: [-10, 10] }, { title: "Vértice E", text: "Se lleva $L$ sobre $BC$ desde $B$: el vértice $E$." });
  add({ k: "marca", p: "cqE" });
  add({ k: "perp", recta: ["cqC", "cqB"], punto: "cqE", traza: ["cqE", "cqD"] }, { title: "Cuarto vértice", text: "La perpendicular por $E$ hasta la altura de $A$ da el vértice $D$.", fact: "90°" });
  add({ k: "marca", p: "cqD" });
  add({ k: "lados", pts: ["cqE", "cqB", "cqA", "cqD"] }, { title: "El cuadrado", text: "$EBAD$ es el cuadrado: su diagonal más su lado suman $CB$." });
  return {
    titulo: "Cuadrado conocida la suma de la diagonal y el lado",
    intro: "Se conoce la suma $D + L$ de la diagonal y el lado de un cuadrado, dibujada como el segmento $CB$.",
    pts: { cqC: C, cqB: B, cqTop: [B[0], 30], cqA: A, cqE: E, cqD: D },
    rotulos: { cqC: [-16, 14], cqB: [6, 14], cqA: [8, -4], cqE: [-4, 18], cqD: [-16, -6] },
    dados: ["cqC", "cqB"],
    datos: [],
    base: [["cqC", "cqB"]],
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_DT2_POLIGONOS = {
  "rectangulo-hipotenusa-diferencia": hipotenusaDiferencia(),
  "rectangulo-hipotenusa-suma": hipotenusaSuma(),
  "cuadrado-diagonal-mas-lado": cuadradoDiagonalLado(),
} satisfies Record<string, Construccion>;

import type { Construccion, Dato, Nota, Op, P } from "./construcciones-datos";

/**
 * Tema 20 (ampliación: historia y fundamentos geométricos): ángulo recto con la terna 3-4-5 y arco capaz de 60°.
 * Lápices: arcos, mediatriz y auxiliares finos; el resultado (triángulo, arco capaz) en grueso.
 */

export const ETIQUETAS_HISTORIA: Record<string, string> = {
  hgA: "A", hgB: "B", hgC: "C",
  kcA: "A", kcB: "B", kcM1: "M", kcM2: "", kcT: "t", kcO: "O", kcP: "", kcN: "",
};

function lista() {
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  return { ops, notas, add };
}

/** Triángulo de lados 3, 4 y 5 (cuerda de doce nudos): el ángulo en A es recto. */
function ternaPitagorica(): Construccion {
  const u = 40;
  const A: P = [220, 300];
  const B: P = [220 + 4 * u, 300];
  const C: P = [220, 300 - 3 * u];
  const dato = (id: string, largo: number, y: number, nombre: string): { pts: Record<string, P>; d: Dato } => ({ pts: { [`${id}1`]: [24, y], [`${id}2`]: [24 + largo, y] }, d: { a: `${id}1`, b: `${id}2`, nombre, color: "ambar" } });
  const d3 = dato("tb", 3 * u, 70, "3 u");
  const d5 = dato("tc", 5 * u, 100, "5 u");
  const { ops, notas, add } = lista();
  add({ k: "medir", de: "tb1", a: "tb2" }, { title: "Tres unidades", text: "El lado $AB$ mide 4 unidades. Se toma con el compás el segmento de **3 unidades**.", fact: "Abertura 3 u" });
  add({ k: "arco", c: "hgA", hacia: "hgC" }, { title: "Arco desde A", text: "Con centro en $A$ y radio 3 u se traza un arco por encima de $A$." });
  add({ k: "medir", de: "tc1", a: "tc2" }, { title: "Cinco unidades", text: "Se toma el segmento de **5 unidades**, la hipotenusa.", fact: "Abertura 5 u" });
  add({ k: "arco", c: "hgB", hacia: "hgC" }, { title: "Arco desde B", text: "Con centro en $B$ y radio 5 u, otro arco: corta al anterior en $C$." });
  ops.push({ k: "marca", p: "hgC" });
  add({ k: "lados", pts: ["hgA", "hgB", "hgC"] }, { title: "El ángulo recto", text: "El triángulo de lados 3, 4 y 5 es **rectángulo** en $A$, porque $3^2 + 4^2 = 5^2$: $AC$ es perpendicular a $AB$. Así trazaban los ángulos rectos con la cuerda de doce nudos." });
  return {
    titulo: "Ángulo recto con la terna 3-4-5",
    intro: "Se conoce el lado $AB$, de **4 unidades**. Con el compás se busca el punto $C$ que está a **3 unidades** de $A$ y a **5** de $B$: el triángulo $ABC$ es rectángulo en $A$ (Pitágoras).",
    pts: { ...d3.pts, ...d5.pts, hgA: A, hgB: B, hgC: C },
    dados: ["hgA", "hgB", "tb1", "tb2", "tc1", "tc2"],
    datos: [d3.d, d5.d],
    base: [["hgA", "hgB"]],
    radioMin: 30,
    radioMax: 230,
    ops,
    notas,
  };
}

/** Arco capaz de 60° sobre AB: centro en la mediatriz y en la perpendicular por A a la recta que forma 60° con AB. */
function arcoCapaz60(): Construccion {
  const A: P = [220, 220];
  const B: P = [380, 220];
  const AB = B[0] - A[0];
  const h = (AB * Math.sqrt(3)) / 2;
  const M1: P = [300, 220 - h];
  const M2: P = [300, 220 + h];
  const R = AB / Math.sqrt(3);
  const O: P = [300, 220 - Math.sqrt(R * R - (AB / 2) ** 2)];
  const T: P = [A[0] + 130 * Math.cos(Math.PI / 3), A[1] + 130 * Math.sin(Math.PI / 3)]; // 60° por debajo de AB
  const N: P = [A[0] + 240 * Math.cos(Math.PI / 6), A[1] - 240 * Math.sin(Math.PI / 6)]; // perpendicular a AT por A
  const Ptop: P = [300, O[1] - R];
  const { ops, notas, add } = lista();
  add({ k: "medir", de: "kcA", a: "kcB" }, { title: "Abertura AB", text: "Para la **mediatriz** de $AB$ se abre el compás con la medida $AB$ (cualquier abertura mayor que la mitad sirve).", fact: "Abertura AB" });
  add({ k: "arco", c: "kcA", hacia: "kcB", ang: [-75, 75] }, { title: "Arco desde A", text: "Con centro en $A$, un arco por encima y por debajo del segmento." });
  add({ k: "arco", c: "kcB", hacia: "kcA", ang: [-75, 75] }, { title: "Arco desde B", text: "Con centro en $B$ y la misma abertura, otro arco que corta al primero en dos puntos." });
  ops.push({ k: "marca", p: "kcM1" }, { k: "marca", p: "kcM2" });
  add({ k: "recta", a: "kcM1", b: "kcM2" }, { title: "Mediatriz de AB", text: "La recta por los dos cortes es la **mediatriz**: el centro $O$ del arco capaz, que equidista de $A$ y $B$, está en ella." });
  add({ k: "angulo", v: "kcA", base: 0, obj: 60, signo: -1, largo: 130 }, { title: "Ángulo de 60° en A", text: "Por $A$ se traza con el cartabón la recta $t$ que forma **60°** con $AB$, **por debajo** del segmento: será la **tangente** al arco en $A$.", fact: "60°" });
  add({ k: "perp", recta: ["kcA", "kcT"], punto: "kcA", traza: ["kcA", "kcN"] }, { title: "Perpendicular a la tangente", text: "El radio $OA$ es perpendicular a la tangente: por $A$ se traza la **perpendicular** a $t$. Corta a la mediatriz en el centro $O$.", fact: "90°" });
  ops.push({ k: "marca", p: "kcO" });
  add({ k: "medir", de: "kcO", a: "kcA" }, { title: "Radio OA", text: "Se abre el compás de $O$ a $A$: es el radio del arco capaz.", fact: "Radio OA" });
  add({ k: "solucion", c: "kcO", hacia: "kcA", hasta: "kcB", por: "kcP" }, { title: "El arco capaz", text: "Con centro en $O$ se traza en grueso el arco de $A$ a $B$ por **encima** del segmento: desde cualquiera de sus puntos, $AB$ se ve bajo **60°**. El corte de arriba de la mediatriz, $M$, también está en él: el triángulo $ABM$ es equilátero." });
  return {
    titulo: "Arco capaz de 60° sobre un segmento",
    intro: "Se quiere el lugar de los puntos desde los que el segmento $AB$ se ve bajo un ángulo de **60°**: su **arco capaz**. El centro está en la **mediatriz** de $AB$ y en la **perpendicular** por $A$ a la recta que forma 60° con $AB$.",
    pts: { kcA: A, kcB: B, kcM1: M1, kcM2: M2, kcT: T, kcN: N, kcO: O, kcP: Ptop },
    rotulos: { kcO: [10, -4], kcT: [8, 10] },
    dados: ["kcA", "kcB"],
    datos: [],
    base: [["kcA", "kcB"]],
    radioMin: 30,
    radioMax: 230,
    escala: 0.8,
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_HISTORIA = {
  "terna-pitagorica": ternaPitagorica(),
  "arco-capaz-60": arcoCapaz60(),
} satisfies Record<string, Construccion>;

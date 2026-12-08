import type { Construccion, Nota, Op, P } from "./construcciones-datos";
import { EXPLANACION } from "@/components/lesson/datos-explanacion";

/**
 * Dibujo Técnico 2º Bachillerato, tema 7: planos acotados. Explanación en desmonte: se gradúa el talud desde el borde
 * de la plataforma y se halla la línea de ceros con las curvas de nivel del terreno. Mismos datos que el dibujo `d2-7-explanacion`.
 */

export const ETIQUETAS_DT2_SISTEMAS: Record<string, string> = {
  veE1: "", veE2: "", veT1: "11", veT2: "12", veT3: "", veP0: "", veP1: "", veP2: "",
  ve10a: "10", ve10b: "", ve11a: "11", ve11b: "", ve12a: "12", ve12b: "", ve13a: "13", ve13b: "",
};

function lista() {
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  return { ops, notas, add };
}

function explanacion(): Construccion {
  const { curva, borde, i, ceros } = EXPLANACION;
  /* copias mutables de los puntos del dibujo */
  const cp = (q: readonly number[]): P => [q[0], q[1]];
  const [E1, E2] = borde.map(cp);
  const pts: Record<string, P> = { veE1: E1, veE2: E2, veT1: [E2[0], E2[1] - i], veT2: [E2[0], E2[1] - 2 * i], veT3: [E2[0], E2[1] - 3 * i], veP0: cp(ceros[0]), veP1: cp(ceros[1]), veP2: cp(ceros[2]), vei1: [24, 40], vei2: [24 + i, 40] };
  [10, 11, 12, 13].forEach((c) => { const [a, b] = curva(c); pts[`ve${c}a`] = cp(a); pts[`ve${c}b`] = b[1] > 355 ? [a[0] + ((355 - a[1]) / (b[1] - a[1])) * (b[0] - a[0]), 355] : cp(b); /* la curva 10 se corta en el borde del papel */ });
  const { ops, notas, add } = lista();
  add({ k: "perp", recta: ["veE1", "veE2"], punto: "veE2", traza: ["veE2", "veT3"] }, { title: "Escala del talud", text: "El talud de desmonte sube desde el borde de la plataforma, perpendicular a él. En el extremo del borde se levanta la perpendicular para **graduarlo**.", fact: "90°" });
  add({ k: "medir", de: "vei1", a: "vei2" }, { title: "El intervalo", text: "El talud 1:1 sube 1 m por cada metro en horizontal: su **intervalo** $i$ (1 m a la escala del plano). Se toma con el compás." });
  add({ k: "arco", c: "veE2", hacia: "veT1", ang: [-10, 10] }, { title: "Cota 11", text: "Desde el borde (cota 10) se lleva $i$: el punto de cota 11 del talud." });
  add({ k: "marca", p: "veT1" });
  add({ k: "arco", c: "veT1", hacia: "veT2", ang: [-10, 10] }, { title: "Cota 12", text: "Otro intervalo: cota 12." });
  add({ k: "marca", p: "veT2" });
  add({ k: "marca", p: "veP0" }, { title: "Punto de cota 10", text: "El borde de la plataforma (cota 10) corta a la curva de nivel 10 del terreno: ahí empieza la **línea de ceros**." });
  add({ k: "paralelas", recta: ["veE1", "veE2"], marcas: ["veT1"], cortes: ["veP1"] }, { title: "Horizontal 11 del talud", text: "Por el punto 11 se traza la **paralela al borde**: es la horizontal de cota 11 del talud. Se lleva hasta que corta a la **curva 11 del terreno**.", fact: "Paralela" });
  add({ k: "marca", p: "veP1" });
  add({ k: "paralelas", recta: ["veE1", "veE2"], marcas: ["veT2"], cortes: ["veP2"] }, { title: "Horizontal 12 del talud", text: "Igual con la cota 12: su corte con la curva 12 del terreno.", fact: "Paralela" });
  add({ k: "marca", p: "veP2" });
  add({ k: "lados", pts: ["veP0", "veP2"] }, { title: "Línea de ceros", text: "Los puntos de **igual cota** del talud y del terreno están alineados (los dos son planos): la recta que los une es la **línea de ceros**, donde el talud muere en el terreno. Entre ella y el borde se excava." });
  return {
    titulo: "Explanación en desmonte",
    intro: "El terreno se da por sus **curvas de nivel** (cotas 10 a 13 m). La plataforma, de cota 10, tiene el borde dibujado en grueso. Detrás el terreno es más alto: hay que excavar con un **talud 1:1**. Se busca dónde corta el talud al terreno.",
    pts,
    rotulos: { veT1: [8, 4], veT2: [8, 4], ve10a: [-20, 4], ve11a: [-20, 4], ve12a: [-20, 4], ve13a: [-20, 4] },
    soloRotulo: ["ve10a", "ve11a", "ve12a", "ve13a"],
    dados: ["veE1", "veE2", "ve10a", "ve11a", "ve12a", "ve13a", "vei1", "vei2"],
    datos: [{ a: "vei1", b: "vei2", nombre: "i", color: "ambar" }],
    base: [["veE1", "veE2"], ["ve10a", "ve10b"], ["ve11a", "ve11b"], ["ve12a", "ve12b"], ["ve13a", "ve13b"]],
    suave: [["ve10a", "ve10b"], ["ve11a", "ve11b"], ["ve12a", "ve12b"], ["ve13a", "ve13b"]],
    radioMin: 20,
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_DT2_SISTEMAS = {
  "explanacion-desmonte": explanacion(),
} satisfies Record<string, Construccion>;

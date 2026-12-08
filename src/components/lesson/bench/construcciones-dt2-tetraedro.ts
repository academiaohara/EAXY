import type { Construccion, Nota, Op, P } from "./construcciones-datos";

/**
 * Dibujo Técnico 2º Bachillerato, tema 11 del libro (Donostiarra): alzado de un tetraedro regular apoyado por una cara
 * en el plano horizontal (§3, Fig. 1). La altura sale de un triángulo rectángulo; las aristas del alzado, en grueso.
 */

export const ETIQUETAS_DT2_TETRAEDRO: Record<string, string> = {
  thL1: "", thL2: "", th1: "1'", th2: "2'", th3: "3'", th4: "4'", thK: "K", th1v: "1''", th2v: "2''", th3v: "3''", th4o: "", th4v: "4''",
};

function tetraedroAltura(): Construccion {
  const Y0 = 150;
  const a = 120;
  const R = a / Math.sqrt(3);
  const c: P = [300, 255];
  const ver = [15, 135, 255].map((g) => [c[0] + R * Math.cos((g * Math.PI) / 180), c[1] - R * Math.sin((g * Math.PI) / 180)] as P);
  const H = a * Math.sqrt(2 / 3);
  const u: P = [(ver[1][0] - c[0]) / R, (ver[1][1] - c[1]) / R];
  const K: P = [c[0] + u[1] * H, c[1] - u[0] * H];
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  add({ k: "medir", de: "th1", a: "th2" }, { title: "La arista", text: "La cara $1'2'3'$ está en verdadera forma. Se toma con el compás la **arista** $a = 1'2'$." });
  add({ k: "perp", recta: ["th4", "th2"], punto: "th4", traza: ["th4", "thK"] }, { title: "Cateto 4'2'", text: "La altura es un cateto de un triángulo rectángulo cuyo otro cateto es $4'2'$. Por $4'$ se traza la perpendicular a $4'2'$.", fact: "90°" });
  add({ k: "arco", c: "th2", hacia: "thK", ang: [-12, 12] }, { title: "Hipotenusa a", text: "Con centro en $2'$ y radio $a$ (la arista lateral $4\\,2$ en verdadera magnitud) se corta la perpendicular: $K$." });
  add({ k: "marca", p: "thK" });
  add({ k: "medir", de: "th4", a: "thK" }, { title: "La altura h", text: "$4'K$ es la **altura** del tetraedro, $h = a\\sqrt{2/3}$. Se toma con el compás." });
  add({ k: "perp", recta: ["thL1", "thL2"], punto: "th4", traza: ["th4", "th4v"] }, { title: "Referencia de 4", text: "Línea de referencia de $4'$ hasta el alzado.", fact: "90°" });
  add({ k: "marca", p: "th4o" });
  add({ k: "arco", c: "th4o", hacia: "th4v", ang: [-12, 12] }, { title: "Se lleva h", text: "Desde la L.T. se lleva la altura sobre la referencia: $4''$." });
  add({ k: "marca", p: "th4v" });
  add({ k: "lados", pts: ["th4v", "th1v"] }, { title: "Aristas laterales", text: "Se une $4''$ con $1''$, $2''$ y $3''$, que están en la L.T." });
  add({ k: "lados", pts: ["th4v", "th2v"] });
  add({ k: "lados", pts: ["th4v", "th3v"] }, { title: "Alzado del tetraedro", text: "Queda el alzado. La arista que va al vértice de más atrás quedaría oculta si la tapara otra cara." });
  return {
    titulo: "Alzado de un tetraedro",
    intro: "Un tetraedro regular apoya la cara $1\\,2\\,3$ en el plano horizontal; se conoce su planta. Falta la **altura** para dibujar el alzado.",
    pts: {
      thL1: [40, Y0], thL2: [560, Y0], th1: ver[0], th2: ver[1], th3: ver[2], th4: c, thK: K,
      th1v: [ver[0][0], Y0], th2v: [ver[1][0], Y0], th3v: [ver[2][0], Y0], th4o: [c[0], Y0], th4v: [c[0], Y0 - H],
    },
    rotulos: { th1: [10, 4], th2: [-18, -6], th3: [-18, 14], th4: [10, 14], thK: [-16, 6], th1v: [6, 16], th2v: [-18, 16], th3v: [-4, 18], th4v: [10, -4] },
    dados: ["th1", "th2", "th3", "th4", "th1v", "th2v", "th3v"],
    datos: [],
    base: [["thL1", "thL2"], ["th1", "th2"], ["th2", "th3"], ["th3", "th1"], ["th4", "th1"], ["th4", "th2"], ["th4", "th3"], ["th1", "th1v"], ["th2", "th2v"], ["th3", "th3v"]],
    suave: [["th1", "th1v"], ["th2", "th2v"], ["th3", "th3v"]],
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_DT2_TETRAEDRO = {
  "tetraedro-altura": tetraedroAltura(),
} satisfies Record<string, Construccion>;

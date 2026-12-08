import type { Construccion, Nota, Op, P } from "./construcciones-datos";

/**
 * Dibujo Técnico 2º Bachillerato, tema 9 del libro (Donostiarra): distancia entre dos puntos en diédrico por el
 * triángulo de verdadera magnitud (§14, Fig. 21). La distancia, resultado, en grueso.
 */

export const ETIQUETAS_DT2_DISTANCIAS: Record<string, string> = {
  dpL1: "", dpL2: "", dpA1: "A'", dpA2: "A''", dpB1: "B'", dpB2: "B''", dpK: "", dpN: "N",
};

function distanciaPuntos(): Construccion {
  const Y0 = 190;
  const A = { x: 170, al: 110, co: 140 }, B = { x: 380, al: 45, co: 60 };
  const A1: P = [A.x, Y0 + A.al], A2: P = [A.x, Y0 - A.co];
  const B1: P = [B.x, Y0 + B.al], B2: P = [B.x, Y0 - B.co];
  const K: P = [A.x, Y0 - B.co];
  const h = A.co - B.co;
  const d = Math.hypot(B1[0] - A1[0], B1[1] - A1[1]);
  const n: P = [-(B1[1] - A1[1]) / d, (B1[0] - A1[0]) / d];
  const s = n[1] > 0 ? -1 : 1; // hacia arriba, para que N quede dentro de la hoja
  const N: P = [A1[0] + s * n[0] * h, A1[1] + s * n[1] * h];
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  add({ k: "recta", a: "dpA1", b: "dpB1" }, { title: "Proyección horizontal", text: "Se unen $A'$ y $B'$: la proyección horizontal $d'$ del segmento. Es un cateto del triángulo de verdadera magnitud." });
  add({ k: "recta", a: "dpA2", b: "dpB2" }, { title: "Proyección vertical", text: "Y $A''B''$, la proyección vertical $d''$." });
  add({ k: "perp", recta: ["dpA1", "dpA2"], punto: "dpB2", traza: ["dpB2", "dpK"] }, { title: "Diferencia de cotas", text: "Por $B''$ se traza la paralela a la L.T. hasta la referencia de $A$: el tramo que queda hasta $A''$ es la **diferencia de cotas** $h$.", fact: "90°" });
  add({ k: "marca", p: "dpK" });
  add({ k: "medir", de: "dpA2", a: "dpK" }, { title: "Se toma h", text: "Se toma con el compás la diferencia de cotas $h$." });
  add({ k: "perp", recta: ["dpA1", "dpB1"], punto: "dpA1", traza: ["dpA1", "dpN"] }, { title: "Cateto h", text: "Por $A'$ se levanta la perpendicular a $d'$.", fact: "90°" });
  add({ k: "arco", c: "dpA1", hacia: "dpN", ang: [-12, 12] }, { title: "Se lleva h", text: "Sobre ella se lleva $A'N = h$." });
  add({ k: "marca", p: "dpN" });
  add({ k: "lados", pts: ["dpB1", "dpN"] }, { title: "La distancia", text: "La hipotenusa $B'N$ es la **verdadera magnitud** de $AB$: la distancia entre los dos puntos." });
  return {
    titulo: "Distancia entre dos puntos",
    intro: "Se conocen las proyecciones de los puntos $A$ y $B$. Su distancia es la verdadera magnitud del segmento $AB$, que se halla con el **triángulo rectángulo** formado por una proyección y la diferencia de cotas.",
    pts: { dpL1: [40, Y0], dpL2: [560, Y0], dpA1: A1, dpA2: A2, dpB1: B1, dpB2: B2, dpK: K, dpN: N },
    rotulos: { dpA1: [-24, 4], dpA2: [-24, -4], dpB1: [10, 4], dpB2: [10, -4], dpN: [-18, -6] },
    dados: ["dpA1", "dpA2", "dpB1", "dpB2"],
    datos: [],
    base: [["dpL1", "dpL2"], ["dpA1", "dpA2"], ["dpB1", "dpB2"]],
    suave: [["dpA1", "dpA2"], ["dpB1", "dpB2"]],
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_DT2_DISTANCIAS = {
  "distancia-dos-puntos": distanciaPuntos(),
} satisfies Record<string, Construccion>;

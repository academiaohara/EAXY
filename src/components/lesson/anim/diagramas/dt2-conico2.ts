import { lin, poli, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Dibujo Técnico 2º Bachillerato, tema 16 del libro (Donostiarra): sistema cónico II. Pirámide por el método de las
 * visuales (planta y perspectiva relacionadas), caja en perspectiva oblicua con puntos de fuga y puntos métricos,
 * cilindro de eje vertical e interior en perspectiva frontal. Todo calculado por proyección central.
 */

type P3 = [number, number, number];
const TINTA: Color = "blanco";
const AUX: Color = "gris";
const RES: Color = "rojo";
const LHC: Color = "azul";

/** Proyección central: observador a distancia d del cuadro y a altura h; x medida desde el punto principal. */
const camara = (PX: number, YLT: number, d: number, h: number) => ({
  per: (p: P3): Pt => { const k = d / (d + p[1]); return [PX + p[0] * k, YLT - h + (h - p[2]) * k]; },
  ojo: [0, -d, h] as P3,
});
const marco = (PX: number, YLT: number, h: number, x0: number, x1: number): Item[] => [
  seg([x0, YLT], [x1, YLT], TINTA, false, 2), txt([x1 + 6, YLT + 4], "L.T.", TINTA, 13, "start"),
  seg([x0, YLT - h], [x1, YLT - h], LHC, false, 1.6), txt([x1 + 6, YLT - h + 4], "L.H.", LHC, 13, "start"), pt([PX, YLT - h], "P", LHC, -4, -10),
];
/** Aristas de un poliedro convexo; una cara se ve si su normal exterior apunta al ojo. */
function aristas(vs: P3[], caras: number[][], per: (p: P3) => Pt, ojo: P3, col: Color = TINTA, w = 2.4): Item[] {
  const cen: P3 = [0, 1, 2].map((j) => vs.reduce((acc, v) => acc + v[j], 0) / vs.length) as P3;
  const visible = caras.map((f) => {
    const [a, b, c] = f.map((i) => vs[i]);
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    if (n[0] * (a[0] - cen[0]) + n[1] * (a[1] - cen[1]) + n[2] * (a[2] - cen[2]) < 0) n = n.map((x) => -x);
    return n[0] * (ojo[0] - a[0]) + n[1] * (ojo[1] - a[1]) + n[2] * (ojo[2] - a[2]) > 1e-9;
  });
  const mapa = new Map<string, boolean>();
  caras.forEach((f, k) => f.forEach((i, j) => {
    const a = i, b = f[(j + 1) % f.length];
    const key = a < b ? `${a}-${b}` : `${b}-${a}`;
    mapa.set(key, (mapa.get(key) ?? false) || visible[k]);
  }));
  return [...mapa.entries()].map(([key, vis]) => { const [a, b] = key.split("-").map(Number); return seg(per(vs[a]), per(vs[b]), col, vis ? false : "6 5", w); });
}
const RAD = Math.PI / 180;

/* ───────────── Pirámide por el método de las visuales ───────────── */

const piramide = (): Diagrama => {
  const PX = 300, YLT = 200, d = 170, h = 130;
  const { per, ojo } = camara(PX, YLT, d, h);
  /* planta: la traza del cuadro en y = 330; la profundidad sube en la planta; el observador queda debajo */
  const YC = 380;
  const pl = (p: P3): Pt => [PX + p[0], YC - p[1]];
  const V: Pt = [PX, YC + d];
  const c: [number, number] = [10, 75];
  const base = Array.from({ length: 6 }, (_, k) => [c[0] + 70 * Math.cos((k * 60 + 15) * RAD), c[1] + 70 * Math.sin((k * 60 + 15) * RAD), 0] as P3);
  const cima: P3 = [c[0], c[1], 190];
  const enCuadro = (p: P3): Pt => [PX + p[0] * (d / (d + p[1])), YC];
  return {
    label: "Perspectiva de una pirámide por el método de las visuales",
    pasos: [
      {
        texto: "**Método de las visuales**: se dibuja la **planta** del cuerpo y del observador $V$, con la traza del cuadro como recta. Arriba, la L.T. y la L.H. a la altura del ojo.",
        items: [...marco(PX, YLT, h, 110, 500), seg([110, YC], [500, YC], AUX, false, 1.6), txt([502, YC + 4], "cuadro", AUX, 13, "start"), poli(base.map(pl), TINTA, 0.06), ...base.map((b) => seg(pl(cima), pl(b), TINTA, false, 1.2)), pt(V, "V", RES, 8, 4)],
      },
      {
        texto: "Las **visuales** desde $V$ a cada vértice cortan al cuadro: esos puntos dan la posición horizontal de cada vértice en la perspectiva. Se suben con verticales.",
        items: [...[...base, cima].map((p) => seg(V, pl(p), AUX, false, 0.9)), ...[...base, cima].map((p) => seg(enCuadro(p), [enCuadro(p)[0], per(p)[1]], AUX, "6 4", 0.9))],
      },
      {
        texto: "La **altura** de cada punto se obtiene con su profundidad (por ejemplo, con las rectas que fugan en $P$ desde su traza en la L.T.). Uniendo los vértices queda la pirámide; las aristas de las caras que no ven el ojo, **ocultas**.",
        items: [...aristas([...base, cima], [[0, 1, 2, 3, 4, 5], ...base.map((_, i) => [i, (i + 1) % 6, 6])], per, ojo, RES, 2.6)],
      },
    ],
  };
};

/* ───────────── Caja en perspectiva oblicua: puntos de fuga y métricos ───────────── */

const cajaOblicua = (): Diagrama => {
  const PX = 300, YLT = 300, d = 200, h = 120;
  const { per, ojo } = camara(PX, YLT, d, h);
  const a = 35 * RAD;
  const u1: P3 = [Math.cos(a), Math.sin(a), 0], u2: P3 = [-Math.sin(a), Math.cos(a), 0];
  const fx = (u: P3) => PX + d * (u[0] / u[1]);
  const F: Pt = [fx(u1), YLT - h], F2: Pt = [fx(u2), YLT - h];
  const dist = (Fp: Pt) => Math.hypot(Fp[0] - PX, d);
  const M: Pt = [F[0] - dist(F), YLT - h], M2: Pt = [F2[0] + dist(F2), YLT - h];
  const A: P3 = [-20, 0, 0];
  const L1 = 110, L2 = 80, alto = 70;
  const B: P3 = [A[0] + L1 * u1[0], A[1] + L1 * u1[1], 0], C: P3 = [A[0] + L2 * u2[0], A[1] + L2 * u2[1], 0];
  const Dp: P3 = [B[0] + L2 * u2[0], B[1] + L2 * u2[1], 0];
  const up = (p: P3): P3 => [p[0], p[1], alto];
  const vs = [A, B, Dp, C, up(A), up(B), up(Dp), up(C)];
  const pA = per(A);
  return {
    label: "Perspectiva oblicua: puntos de fuga y puntos métricos",
    pasos: [
      {
        texto: "Una caja **girada** respecto del cuadro tiene sus aristas horizontales en dos direcciones: fugan en $F$ y $F'$, en la L.H. Para medir sobre ellas se usan los **puntos métricos** $M$ y $M'$: $FM$ es igual a la distancia de $F$ al ojo.",
        items: [...marco(PX, YLT, h, 20, 650), pt(F, "F", LHC, -4, -10), pt(F2, "F′", LHC, -4, -10), pt(M, "M", "morado", -4, -10), pt(M2, "M′", "morado", -4, -10)],
      },
      {
        texto: "Desde la esquina $A$, en la L.T., las aristas de la base van hacia $F$ y $F'$. Sus longitudes reales se llevan **sobre la L.T.** y se proyectan hacia los puntos métricos: los cortes son $B$ y $C$.",
        items: [seg(pA, F, AUX, false, 1.1), seg(pA, F2, AUX, false, 1.1), pt(pA, "A", TINTA, -6, 18), seg([pA[0] + L1, YLT], M, "morado", "6 4", 1.1), seg([pA[0] - L2, YLT], M2, "morado", "6 4", 1.1), pt([pA[0] + L1, YLT], "", "morado"), pt([pA[0] - L2, YLT], "", "morado"), pt(per(B), "B", RES, 6, 16), pt(per(C), "C", RES, -14, 16)],
      },
      {
        texto: "La arista vertical de $A$ está en el cuadro: su **altura es real**. Las demás se obtienen con rectas que fugan en $F$ y $F'$. Se completa la caja; las aristas de detrás, ocultas.",
        items: [seg(pA, per(up(A)), "verde", false, 2), ...aristas(vs, [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]], per, ojo, RES, 2.6)],
      },
    ],
  };
};

/* ───────────── Cilindro de eje vertical ───────────── */

const cilindro = (): Diagrama => {
  const PX = 300, YLT = 300, d = 200, h = 130;
  const { per } = camara(PX, YLT, d, h);
  const C: P3 = [-30, 60, 0], R = 50, Hc = 90;
  const circ = (z: number) => Array.from({ length: 145 }, (_, k) => per([C[0] + R * Math.cos(k * 2.5 * RAD), C[1] + R * Math.sin(k * 2.5 * RAD), z]));
  const b = circ(0), t = circ(Hc);
  let iMin = 0, iMax = 0;
  b.forEach((p, k) => { if (p[0] < b[iMin][0]) iMin = k; if (p[0] > b[iMax][0]) iMax = k; });
  /* el arco de la base que se ve es el de delante (seno negativo: más cerca del cuadro) */
  const delante = (k: number) => Math.sin(k * 2.5 * RAD) < 0;
  const tramos: Item[] = [];
  let cur: Pt[] = [b[0]], v0 = delante(0);
  for (let k = 1; k < b.length; k += 1) { cur.push(b[k]); const vk = delante(k); if (vk !== v0 || k === b.length - 1) { tramos.push(lin(cur, TINTA, v0 ? false : "6 5", 2.4)); cur = [b[k]]; v0 = vk; } }
  const cuad = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => per([C[0] + sx * R, C[1] + sy * R, 0]));
  return {
    label: "Perspectiva de un cilindro de eje vertical",
    pasos: [
      {
        texto: "La base, una circunferencia del geometral, se inscribe en un **cuadrado** que se dibuja en perspectiva frontal (dos lados paralelos a la L.T., dos que fugan en $P$). La circunferencia se ve como una **elipse** tangente a sus lados.",
        items: [...marco(PX, YLT, h, 60, 540), poli(cuad, AUX, 0.05), seg(cuad[0], [PX, YLT - h], AUX, "6 4", 0.9), seg(cuad[1], [PX, YLT - h], AUX, "6 4", 0.9), ...tramos],
      },
      {
        texto: "La base superior se dibuja igual a la altura del cilindro. El **contorno aparente** son las dos generatrices verticales tangentes a las elipses; la parte de atrás de la base inferior queda **oculta**.",
        items: [lin(t, RES, false, 2.6), seg(b[iMin], t[iMin], RES, false, 2.6), seg(b[iMax], t[iMax], RES, false, 2.6)],
      },
    ],
  };
};

/* ───────────── Interior en perspectiva frontal ───────────── */

const interior = (): Diagrama => {
  const PX = 300, YLT = 330, d = 260, h = 130;
  const { per } = camara(PX, YLT, d, h);
  const W = 180, Hh = 250, fondo = 300;
  const q = (x: number, y: number, z: number) => per([x, y, z]);
  const pared = [q(-W, fondo, 0), q(W, fondo, 0), q(W, fondo, Hh), q(-W, fondo, Hh)];
  const puerta = [q(-35, fondo, 0), q(35, fondo, 0), q(35, fondo, 170), q(-35, fondo, 170)];
  const ventana = [q(W, 120, 80), q(W, 200, 80), q(W, 200, 190), q(W, 120, 190)];
  return {
    label: "Perspectiva frontal de un interior",
    pasos: [
      {
        texto: "Un **interior** en perspectiva frontal: la pared del fondo es paralela al cuadro y se ve sin deformar, solo reducida. Las aristas del suelo, el techo y las paredes laterales fugan en $P$.",
        items: [...marco(PX, YLT, h, 60, 540), poli(pared, TINTA, 0.06), ...[[-W, 0], [W, 0], [W, Hh], [-W, Hh]].map(([x, z]) => seg(q(x, 0, z), q(x, fondo, z), TINTA, false, 2.2))],
      },
      {
        texto: "La puerta del fondo se dibuja a escala en la pared; la ventana lateral, con sus aristas horizontales hacia $P$ y sus profundidades llevadas con el punto de distancia.",
        items: [poli(puerta, "naranja", 0.2), poli(ventana, "azul", 0.15)],
      },
      {
        texto: "El suelo de baldosas, como un **embaldosado**: juntas hacia $P$ y transversales paralelas a la L.T.",
        items: [...[-3, -2, -1, 0, 1, 2, 3].map((i) => seg(q(i * 60, 0, 0), q(i * 60, fondo, 0), AUX, false, 0.9)), ...[0, 60, 120, 180, 240, 300].map((y) => seg(q(-W, y, 0), q(W, y, 0), AUX, false, 0.9))],
      },
    ],
  };
};

export const DIAGRAMAS_DT2_CONICO2: Record<string, Diagrama> = {
  "d2-t16-piramide": piramide(),
  "d2-t16-caja-oblicua": cajaOblicua(),
  "d2-t16-cilindro": cilindro(),
  "d2-t16-interior": interior(),
};

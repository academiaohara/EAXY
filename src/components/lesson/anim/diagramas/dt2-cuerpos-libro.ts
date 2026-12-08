import { lin, poli, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";
import { C_H, C_V, h, ltDibujo, v, type P3 } from "./diedrico-modelo";

/**
 * Dibujo Técnico 2º Bachillerato, tema 11 del libro (Donostiarra): sistema diédrico IV. Tetraedro y octaedro,
 * esfera (punto de su superficie y sección por un plano proyectante) e intersección de una recta con una pirámide.
 * Sobre el dibujo de `diedrico-modelo.ts`; lo pedido, en rojo.
 */

const AUX: Color = "gris";
const RES: Color = "rojo";
const DS = 1.15;
const ref = (p: P3): Item => seg(h(p), v(p), AUX, true, 1.1);
const sH = (a: P3, b: P3, c: Color = C_H, w = 2.4, d = false): Item => seg(h(a), h(b), c, d, w);
const sV = (a: P3, b: P3, c: Color = C_V, w = 2.4, d = false): Item => seg(v(a), v(b), c, d, w);
const cerca = (a: Pt, b: Pt, t: number): Pt => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];

/* ───────────── Tetraedro ───────────── */

const tetraedro = (): Diagrama => {
  const a = 110;
  const R = a / Math.sqrt(3);
  const c: [number, number] = [140, 85];
  const base: P3[] = [15, 135, 255].map((g) => [c[0] + R * Math.cos((g * Math.PI) / 180), c[1] - R * Math.sin((g * Math.PI) / 180), 0] as P3);
  const H = a * Math.sqrt(2 / 3);
  const V: P3 = [c[0], c[1], H];
  /* triángulo para la altura: cateto R (de 4' a un vértice) e hipotenusa a */
  const u: Pt = [(h(base[1])[0] - h(V)[0]) / (DS * R), (h(base[1])[1] - h(V)[1]) / (DS * R)];
  const K: Pt = [h(V)[0] + u[1] * DS * H, h(V)[1] - u[0] * DS * H];
  return {
    label: "Tetraedro con una cara en el plano horizontal",
    pasos: [
      {
        texto: "El **tetraedro** tiene cuatro caras que son triángulos equiláteros. Con una cara $1\\,2\\,3$ apoyada en el horizontal, la planta muestra esa cara en verdadera forma y el vértice $4'$ en su **centro**.",
        items: [...ltDibujo(), poli(base.map(h), C_H, 0.12), ...base.map((p, i) => pt(h(p), `${i + 1}′`, C_H, i === 0 ? 10 : -16, i === 2 ? 16 : -6)), ...base.map((p) => sH(V, p, C_H, 1.8)), pt(h(V), "4′", C_H, 8, 14)],
      },
      {
        texto: "La **altura** $h$ es un cateto de un triángulo rectángulo con el otro cateto $4'2'$ (dos tercios de la altura de la cara) y la **arista** $a$ como hipotenusa: $h = a\\sqrt{2/3}$.",
        dura: 1,
        items: [seg(h(V), K, AUX, false, 1.4), seg(h(base[1]), K, AUX, false, 1.6), pt(K, "", AUX), txt(cerca(h(V), K, 0.5), "h", RES, 16), txt(cerca(h(base[1]), K, 0.45), "a", AUX, 15)],
      },
      {
        texto: "En el alzado, la base está en la L.T. y el vértice $4''$ a la altura $h$ sobre la referencia de $4'$. Las aristas que van a vértices de detrás quedan **ocultas**.",
        items: [...base.map(ref), ref(V), ...base.map((p) => sV(V, p, RES, 2.4)), sV(base[1], base[0], C_V, 2), sV(base[1], base[2], C_V, 2), pt(v(V), "4″", RES, 10, -4)],
      },
    ],
  };
};

/* ───────────── Octaedro ───────────── */

const octaedro = (): Diagrama => {
  const a = 85;
  const d = a * Math.SQRT2;
  const c: [number, number] = [140, 100];
  const cuad: P3[] = [20, 110, 200, 290].map((g) => [c[0] + (d / 2) * Math.cos((g * Math.PI) / 180), c[1] - (d / 2) * Math.sin((g * Math.PI) / 180), d / 2] as P3);
  const arriba: P3 = [c[0], c[1], d], abajo: P3 = [c[0], c[1], 0];
  return {
    label: "Octaedro con una diagonal vertical",
    pasos: [
      {
        texto: "El **octaedro** tiene ocho caras triangulares; sus tres diagonales son iguales y perpendiculares. Con una diagonal **vertical**, la planta es un **cuadrado** de lado igual a la arista, con los vértices $5$ y $6$ en el centro.",
        items: [...ltDibujo(), poli(cuad.map(h), C_H, 0.12), ...cuad.map((p) => sH(arriba, p, C_H, 1.8)), ...cuad.map((p, i) => pt(h(p), `${i + 1}′`, C_H, i === 0 ? 10 : i === 2 ? -18 : 6, i === 1 ? -8 : i === 3 ? 16 : 4)), pt(h(arriba), "5′≡6′", C_H, 8, 16)],
      },
      {
        texto: "La diagonal mide $d = a\\sqrt2$ (la diagonal del cuadrado). En el alzado, $6''$ está en la L.T., $5''$ a la altura $d$, y el cuadrado $1\\,2\\,3\\,4$ en un plano horizontal a **media altura**.",
        items: [...cuad.map(ref), ref(arriba), pt(v(arriba), "5″", RES, 10, -4), pt(v(abajo), "6″", RES, 10, 16), sV([c[0] - 80, 0, d / 2], [c[0] + 80, 0, d / 2], AUX, 1.1, true)],
      },
      {
        texto: "Se unen $5''$ y $6''$ con los cuatro vértices: el alzado es un **rombo**. Es como dos pirámides cuadrangulares unidas por la base.",
        items: [...cuad.flatMap((p) => [sV(arriba, p, RES, 2.4), sV(abajo, p, RES, 2.4)]), ...cuad.map((p, i) => pt(v(p), `${i + 1}″`, C_V, -6, -8 + (i % 2) * 22))],
      },
    ],
  };
};

/* ───────────── Esfera: punto y sección ───────────── */

const esfera = (): Diagrama => {
  const O: P3 = [140, 80, 90];
  const R = 62;
  const cir = (c: Pt, r: number, col: Color = C_V, w = 2.4, dash?: boolean): Item => ({ t: "circ", c, r, col, f: 0, w, d: dash });
  /* punto P de la superficie en un paralelo de cota zp */
  const zp = O[2] + 30;
  const rp = Math.sqrt(R * R - 30 * 30);
  const P: P3 = [O[0] + rp * Math.cos(-0.9), O[1] - rp * Math.sin(-0.9), zp];
  /* plano proyectante vertical: x = x0 + k·cota */
  const x0 = 60, k = 0.75;
  const xA = (z: number) => x0 + k * z;
  /* cortes de la traza con el contorno del alzado */
  const sol = (sgn: number) => {
    const A = 1 + k * k, B = 2 * k * (x0 - O[0]) - 2 * O[2], C = (x0 - O[0]) ** 2 + O[2] ** 2 - R * R;
    return (-B + sgn * Math.sqrt(B * B - 4 * A * C)) / (2 * A);
  };
  const z1 = sol(-1), z2 = sol(1);
  const Aa: P3 = [xA(z1), O[1], z1], Cc: P3 = [xA(z2), O[1], z2];
  const M = cerca(v(Aa), v(Cc), 0.5);
  const semi = (d2: number) => d2 / 2;
  const cuerda = Math.hypot(v(Cc)[0] - v(Aa)[0], v(Cc)[1] - v(Aa)[1]);
  const cxH = (h(Aa)[0] + h(Cc)[0]) / 2;
  const elipse = Array.from({ length: 73 }, (_, i) => { const t = (i / 72) * 2 * Math.PI; return [cxH + semi(Math.abs(h(Cc)[0] - h(Aa)[0])) * Math.cos(t), h(O)[1] + semi(cuerda) * Math.sin(t)] as Pt; });
  return {
    label: "La esfera: punto de su superficie y sección por un plano proyectante",
    pasos: [
      {
        texto: "Las dos proyecciones de una **esfera** son círculos de su radio, con centros $O'$ y $O''$. Para situar un punto $P$ de la superficie se usa un **paralelo**: la circunferencia horizontal que pasa por él.",
        items: [...ltDibujo(), cir(h(O), DS * R, C_H), cir(v(O), DS * R), ref(O), pt(h(O), "O′", C_H, 8, 14), pt(v(O), "O″", C_V, 8, 14), sV([O[0] - rp, 0, zp], [O[0] + rp, 0, zp], AUX, 1.4), cir(h(O), DS * rp, AUX, 1.2, true), pt(h(P), "P′", C_H, 10, 4), ref(P), pt(v(P), "P″", C_V, 8, -6)],
      },
      {
        texto: "Un plano **proyectante vertical** $\\alpha$ corta a la esfera según una circunferencia, que en el alzado se ve de canto: el segmento $A''C''$ sobre $\\alpha_2$.",
        items: [seg(v([xA(-10), 0, -10]), v([xA(200), 0, 200]), C_V, false, 2.2), txt(v([xA(205), 0, 205]), "α₂", C_V, 16), pt(v(Aa), "A″", RES, -18, 4), pt(v(Cc), "C″", RES, 10, 0), pt(M, "", RES)],
      },
      {
        texto: "En planta la sección es una **elipse**: $A'C'$ es su eje menor y el eje mayor $B'D'$, perpendicular a la L.T., mide lo mismo que $A''C''$ (el diámetro de la circunferencia de sección).",
        items: [ref(Aa), ref(Cc), pt(h(Aa), "A′", RES, -18, 4), pt(h(Cc), "C′", RES, 10, 4), seg([cxH, h(O)[1] - semi(cuerda)], [cxH, h(O)[1] + semi(cuerda)], AUX, false, 1.4), pt([cxH, h(O)[1] - semi(cuerda)], "B′", RES, 6, -6), pt([cxH, h(O)[1] + semi(cuerda)], "D′", RES, 6, 16), lin(elipse, RES, false, 2.6), seg(M, [cxH, M[1]], AUX, true, 1)],
      },
    ],
  };
};

/* ───────────── Intersección de una recta con una pirámide ───────────── */

const rectaPiramide = (): Diagrama => {
  const c: [number, number] = [140, 80];
  const r = 60;
  const base: P3[] = [30, 120, 210, 300].map((g) => [c[0] + r * Math.cos((g * Math.PI) / 180), c[1] - r * Math.sin((g * Math.PI) / 180), 0] as P3);
  const V: P3 = [c[0], c[1], 140];
  /* recta r: R1 → R2 */
  const R1: P3 = [20, 30, 25], R2: P3 = [260, 120, 110];
  /* plano proyectante vertical por r: en el alzado α₂ ≡ r''; corta a las aristas laterales */
  const cuts = base.map((B) => {
    /* punto de VB en el plano: x = R1x + m·(z − R1z), m de r'' */
    const m = (R2[0] - R1[0]) / (R2[2] - R1[2]);
    const t = (R1[0] + m * (B[2] - R1[2]) - B[0]) / (V[0] - B[0] - m * (V[2] - B[2]));
    return [B[0] + t * (V[0] - B[0]), B[1] + t * (V[1] - B[1]), B[2] + t * (V[2] - B[2])] as P3;
  });
  /* r' corta al polígono de sección en M' y N' */
  const seccion = cuts.map(h);
  const rp = [h(R1), h(R2)] as [Pt, Pt];
  const inter: Pt[] = [];
  for (let i = 0; i < 4; i += 1) {
    const a = seccion[i], b = seccion[(i + 1) % 4];
    const d1: Pt = [rp[1][0] - rp[0][0], rp[1][1] - rp[0][1]], d2: Pt = [b[0] - a[0], b[1] - a[1]];
    const den = d1[0] * d2[1] - d1[1] * d2[0];
    const t = ((a[0] - rp[0][0]) * d2[1] - (a[1] - rp[0][1]) * d2[0]) / den;
    const s = ((a[0] - rp[0][0]) * d1[1] - (a[1] - rp[0][1]) * d1[0]) / den;
    if (s >= 0 && s <= 1) inter.push([rp[0][0] + t * d1[0], rp[0][1] + t * d1[1]]);
  }
  const enR = (p: Pt): P3 => { const t = (p[0] - h(R1)[0]) / (h(R2)[0] - h(R1)[0]); return [R1[0] + t * (R2[0] - R1[0]), R1[1] + t * (R2[1] - R1[1]), R1[2] + t * (R2[2] - R1[2])]; };
  const MN = inter.slice(0, 2).map(enR);
  return {
    label: "Puntos de intersección de una recta con una pirámide",
    pasos: [
      {
        texto: "Se buscan los puntos donde la recta $r$ entra y sale de la pirámide. Esquema: se hace pasar por $r$ un **plano**, se halla la **sección** que produce en la pirámide y se ve dónde corta $r$ a esa sección.",
        items: [...ltDibujo(), poli(base.map(h), C_H, 0.1), ...base.map((b) => sH(V, b, C_H, 1.6)), ...base.map((b) => sV(V, b, C_V, 1.6)), sV(base[1], base[3], C_V, 1.6), sH(R1, R2, "blanco", 2.4), sV(R1, R2, "blanco", 2.4), txt(cerca(h(R1), h(R2), -0.04), "r′", "blanco", 15), txt(cerca(v(R1), v(R2), -0.04), "r″", "blanco", 15)],
      },
      {
        texto: "El plano más cómodo es el **proyectante vertical** que contiene a $r$: su traza $\\alpha_2$ coincide con $r''$ y corta a las aristas laterales en el alzado. Se bajan esos puntos a la planta: **sección** $A'B'C'D'$.",
        items: [...cuts.map(ref), ...cuts.map((p) => pt(v(p), "", AUX)), poli(seccion, AUX, 0.12), ...seccion.map((p, i) => pt(p, "ABCD"[i] + "′", AUX, 6, -6))],
      },
      {
        texto: "$r'$ corta a la sección en $M'$ y $N'$: los **puntos de intersección**. Se refieren a $r''$. Entre ellos la recta va por dentro del cuerpo.",
        items: [...MN.map(ref), ...MN.map((p, i) => pt(h(p), i ? "N′" : "M′", RES, 8, 16)), ...MN.map((p, i) => pt(v(p), i ? "N″" : "M″", RES, 8, -6)), sH(MN[0], MN[1], RES, 3, true), sV(MN[0], MN[1], RES, 3, true)],
      },
    ],
  };
};

export const DIAGRAMAS_DT2_CUERPOS_LIBRO: Record<string, Diagrama> = {
  "d2-t11-tetraedro": tetraedro(),
  "d2-t11-octaedro": octaedro(),
  "d2-t11-esfera": esfera(),
  "d2-t11-recta-piramide": rectaPiramide(),
};


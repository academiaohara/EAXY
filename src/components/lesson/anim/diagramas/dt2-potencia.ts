import { arc, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Dibujo Técnico 2º Bachillerato, tema 3: potencia, eje radical y tangencias (RD 243/2022, saber A).
 * No hay libro de 2.º: se sigue el currículo. Lápices: construcciones finas; datos y soluciones en grueso.
 * Todos los cortes, tangentes y centros se calculan.
 */

const TINTA: Color = "blanco";
const SOL: Color = "naranja";
const EJE: Color = "azul";
const G = 3.2;
const F = 1.3;
const fina = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, false, F);
const trazos = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, true, F);
const recta = (a: Pt, b: Pt, c: Color = TINTA): Item => seg(a, b, c, false, 2.2);
const eje = (a: Pt, b: Pt, c: Color = EJE): Item => seg(a, b, c, "14 4 2 4", 1.8);
const circulo = (c: Pt, r: number, col: Color = TINTA, w = G, d?: boolean): Item => ({ t: "circ", c, r, col, f: 0, w, d });

const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const sobre = (a: Pt, b: Pt, t: number): Pt => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
/** Cortes de la recta que pasa por p con dirección u (unitaria) con la circunferencia (c, r): parámetros t1 ≤ t2. */
function cortesRecta(p: Pt, u: Pt, c: Pt, r: number): [number, number] {
  const w: Pt = [p[0] - c[0], p[1] - c[1]];
  const b = u[0] * w[0] + u[1] * w[1];
  const disc = Math.sqrt(Math.max(0, b * b - (w[0] * w[0] + w[1] * w[1] - r * r)));
  return [-b - disc, -b + disc];
}
const en = (p: Pt, u: Pt, t: number): Pt => [p[0] + t * u[0], p[1] + t * u[1]];
const dir = (deg: number): Pt => [Math.cos((deg * Math.PI) / 180), -Math.sin((deg * Math.PI) / 180)];
/** Cortes de dos circunferencias. */
function cortesCirc(a: Pt, ra: number, b: Pt, rb: number): [Pt, Pt] {
  const d = dist(a, b);
  const x = (d * d + ra * ra - rb * rb) / (2 * d);
  const h = Math.sqrt(Math.max(0, ra * ra - x * x));
  const u: Pt = [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
  const m: Pt = [a[0] + u[0] * x, a[1] + u[1] * x];
  return [[m[0] + u[1] * h, m[1] - u[0] * h], [m[0] - u[1] * h, m[1] + u[0] * h]];
}
/** Puntos de tangencia desde un punto exterior P. */
const tangentes = (P: Pt, c: Pt, r: number) => cortesCirc(c, r, P, Math.sqrt(dist(P, c) ** 2 - r * r));

/* ───────────── Lección 1: potencia de un punto ───────────── */

const potencia = (): Diagrama => {
  const O: Pt = [380, 190];
  const r = 110;
  const P: Pt = [100, 250];
  const u1: Pt = (() => { const d = dist(P, O); return [(O[0] - P[0]) / d, (O[1] - P[1]) / d] as Pt; })();
  const [a1, b1] = cortesRecta(P, u1, O, r);
  const ang2 = (Math.atan2(-(O[1] - P[1]), O[0] - P[0]) * 180) / Math.PI + 14;
  const u2 = dir(ang2);
  const [a2, b2] = cortesRecta(P, u2, O, r);
  const [T] = tangentes(P, O, r).sort((x, y) => y[1] - x[1]);
  const A = en(P, u1, a1), B = en(P, u1, b1), C = en(P, u2, a2), D = en(P, u2, b2);
  return {
    label: "Potencia de un punto respecto de una circunferencia",
    pasos: [
      {
        texto: "Desde un punto $P$ se traza una **secante** a la circunferencia: la corta en $A$ y $B$. Se multiplican las dos distancias: $PA \\cdot PB$.",
        items: [circulo(O, r), pt(O, "O", TINTA, 8, -6), pt(P, "P", TINTA, -16, 4), fina(P, en(P, u1, b1 + 30)), pt(A, "A", SOL, -6, 20), pt(B, "B", SOL, 8, 20)],
      },
      {
        texto: "Con otra secante cualquiera por $P$, que corta en $C$ y $D$, el producto **no cambia**: $PA \\cdot PB = PC \\cdot PD$. Ese valor constante es la **potencia** de $P$.",
        items: [fina(P, en(P, u2, b2 + 30)), pt(C, "C", SOL, -8, -10), pt(D, "D", SOL, 6, -10)],
      },
      {
        texto: "Si $P$ es exterior, la secante límite es la **tangente**: $A$ y $B$ se juntan en $T$ y la potencia es $PT^2$. Como $OT \\perp PT$, por Pitágoras: $p = d^2 - r^2$.",
        items: [recta(P, T, SOL), pt(T, "T", SOL, -4, 20), fina(O, T, TINTA), txt(sobre(O, T, 0.5), "r", TINTA, 15), txt(sobre(P, O, 0.5), "d", "gris", 15)],
      },
    ],
  };
};

const signo = (): Diagrama => {
  const O: Pt = [300, 190];
  const r = 110;
  const Pe: Pt = [90, 120];
  const [Te] = tangentes(Pe, O, r);
  const Pi: Pt = [340, 230];
  const u = dir(25);
  const [ti, tf] = cortesRecta(Pi, u, O, r);
  const Ps: Pt = en(O, dir(140), r);
  return {
    label: "El signo de la potencia",
    pasos: [
      {
        texto: "$p > 0$: $P$ es **exterior**. Hay dos tangentes y cada una mide $\\sqrt{p}$.",
        solo: true,
        items: [circulo(O, r), pt(O, "O", TINTA, 8, -6), pt(Pe, "P", TINTA, -16, -4), recta(Pe, Te, SOL), pt(Te, "T", SOL, 8, -6), fina(O, Te)],
      },
      {
        texto: "$p = 0$: $P$ está **sobre la circunferencia**; la tangente en $P$ tiene longitud cero.",
        solo: true,
        items: [circulo(O, r), pt(O, "O", TINTA, 8, -6), pt(Ps, "P", SOL, -16, -6), fina(O, Ps)],
      },
      {
        texto: "$p < 0$: $P$ es **interior**. Ninguna recta por $P$ es tangente; $A$ y $B$ quedan a lados opuestos de $P$ y el producto se toma con signo negativo: $p = -PA \\cdot PB = d^2 - r^2$.",
        solo: true,
        items: [circulo(O, r), pt(O, "O", TINTA, -14, 6), fina(en(Pi, u, ti), en(Pi, u, tf)), pt(Pi, "P", TINTA, 4, 18), pt(en(Pi, u, ti), "A", SOL, -16, 10), pt(en(Pi, u, tf), "B", SOL, 8, -4)],
      },
    ],
  };
};

/* ───────────── Lección 2: eje radical y centro radical ───────────── */

const ejeRadical = (): Diagrama => {
  const C1: Pt = [160, 190];
  const r1 = 85;
  const C2: Pt = [440, 190];
  const r2 = 60;
  const D = dist(C1, C2);
  const x = C1[0] + (D * D + r1 * r1 - r2 * r2) / (2 * D);
  const M: Pt = [x, 60];
  const [T1] = tangentes(M, C1, r1).sort((a, b) => b[0] - a[0]);
  const [T2] = tangentes(M, C2, r2).sort((a, b) => a[0] - b[0]);
  /* secantes */
  const S1: Pt = [220, 190];
  const S2: Pt = [370, 190];
  const [k1, k2] = cortesCirc(S1, 100, S2, 80);
  const xs = (k1[0] + k2[0]) / 2;
  /* tangentes exteriores */
  const U1: Pt = [210, 190];
  const U2: Pt = [380, 190];
  const tg: Pt = [U1[0] + 100, 190];
  return {
    label: "Eje radical de dos circunferencias",
    pasos: [
      {
        texto: "El **eje radical** de dos circunferencias es el lugar de los puntos con **igual potencia** respecto de ambas. Es una recta **perpendicular a la línea de centros**.",
        dura: 2,
        items: [circulo(C1, r1), circulo(C2, r2), pt(C1, "O₁", TINTA, -8, 20), pt(C2, "O₂", TINTA, -8, 20), trazos(C1, C2), eje([x, 30], [x, 340]), txt([x + 8, 336], "e", EJE, 16, "start")],
      },
      {
        texto: "Desde un punto $M$ del eje, las **tangentes** a las dos circunferencias miden lo mismo: $MT_1 = MT_2$, porque $MT_1^2$ y $MT_2^2$ son las dos potencias.",
        dura: 1,
        items: [pt(M, "M", EJE, 8, -6), recta(M, T1, SOL), recta(M, T2, SOL), pt(T1, "T₁", SOL, -22, 0), pt(T2, "T₂", SOL, 4, 20)],
      },
      {
        texto: "Si las circunferencias son **secantes**, el eje radical es la recta que pasa por sus **dos puntos de corte** (tienen potencia cero respecto de ambas).",
        solo: true,
        items: [circulo(S1, 100), circulo(S2, 80), trazos(S1, S2), eje([xs, 30], [xs, 340]), pt(k1, "", SOL), pt(k2, "", SOL)],
      },
      {
        texto: "Si son **tangentes**, el eje radical es la **tangente común** en el punto de contacto. Si son **concéntricas**, no tienen eje radical.",
        solo: true,
        items: [circulo(U1, 100), circulo(U2, 70), trazos(U1, U2), eje([tg[0], 30], [tg[0], 340]), pt(tg, "", SOL)],
      },
    ],
  };
};

const centroRadical = (): Diagrama => {
  const C: Pt[] = [[140, 110], [460, 100], [300, 300]];
  const R = [70, 55, 50];
  /* eje radical i-j: 2(Cj − Ci)·X = |Cj|² − |Ci|² − rj² + ri² */
  const fila = (i: number, j: number): [number, number, number] => [2 * (C[j][0] - C[i][0]), 2 * (C[j][1] - C[i][1]), C[j][0] ** 2 + C[j][1] ** 2 - R[j] ** 2 - (C[i][0] ** 2 + C[i][1] ** 2 - R[i] ** 2)];
  const [a1, b1, c1] = fila(0, 1);
  const [a2, b2, c2] = fila(0, 2);
  const det = a1 * b2 - a2 * b1;
  const X: Pt = [(c1 * b2 - c2 * b1) / det, (a1 * c2 - a2 * c1) / det];
  const ejeDe = (i: number, j: number, l1: number, l2: number): Item => {
    const v: Pt = [C[j][0] - C[i][0], C[j][1] - C[i][1]];
    const n = Math.hypot(v[0], v[1]);
    const w: Pt = [-v[1] / n, v[0] / n];
    return eje([X[0] + w[0] * l1, X[1] + w[1] * l1], [X[0] + w[0] * l2, X[1] + w[1] * l2]);
  };
  const t = Math.sqrt(dist(X, C[0]) ** 2 - R[0] ** 2);
  return {
    label: "Centro radical de tres circunferencias",
    pasos: [
      {
        texto: "Con **tres** circunferencias de centros no alineados hay **tres** ejes radicales, uno por cada pareja.",
        items: [...C.map((c, i) => circulo(c, R[i])), ...C.map((c, i) => pt(c, `O${"₁₂₃"[i]}`, TINTA, -8, 20)), ejeDe(0, 1, -90, 220)],
      },
      {
        texto: "Los tres ejes se cortan en **un punto**, el **centro radical** $CR$: tiene la misma potencia respecto de las tres. Basta trazar dos ejes para hallarlo.",
        items: [ejeDe(0, 2, -150, 150), ejeDe(1, 2, -150, 150), pt(X, "CR", SOL, 10, -8)],
      },
      {
        texto: "Si $CR$ es exterior, las tangentes desde él a las tres miden lo mismo: la circunferencia de centro $CR$ y ese radio corta **ortogonalmente** a las tres.",
        items: [circulo(X, t, SOL, 2.2, true)],
      },
    ],
  };
};

/* ───────────── Lección 3: circunferencias por dos puntos tangentes a una recta ───────────── */

export const PPR = (() => {
  const y = 330;
  const A: Pt = [265, 150];
  const B: Pt = [290, 270];
  const P: Pt = sobre(A, B, (y - A[1]) / (B[1] - A[1]));
  const pt2 = dist(P, A) * dist(P, B);
  const PT = Math.sqrt(pt2);
  const T1: Pt = [P[0] - PT, y];
  const T2: Pt = [P[0] + PT, y];
  const M: Pt = sobre(A, B, 0.5);
  /* mediatriz de AB: (X − M)·(B − A) = 0 */
  const enMediatriz = (x: number): Pt => [x, M[1] - ((x - M[0]) * (B[0] - A[0])) / (B[1] - A[1])];
  const O1 = enMediatriz(T1[0]);
  const O2 = enMediatriz(T2[0]);
  return { y, A, B, P, PT, T1, T2, M, O1, O2, enMediatriz };
})();

const ppr = (): Diagrama => {
  const { y, A, B, P, T1, T2, O1, O2, enMediatriz } = PPR;
  const r1 = y - O1[1];
  const r2 = y - O2[1];
  return {
    label: "Circunferencias que pasan por dos puntos y son tangentes a una recta",
    pasos: [
      {
        texto: "Se buscan las circunferencias que pasan por $A$ y $B$ y son **tangentes a la recta** $r$. La recta $AB$ corta a $r$ en $P$.",
        items: [recta([40, y], [580, y]), txt([586, y + 4], "r", TINTA, 16, "start"), pt(A, "A", TINTA, -16, -2), pt(B, "B", TINTA, -16, 2), fina(A, P), pt(P, "P", SOL, 4, 20)],
      },
      {
        texto: "La potencia de $P$ respecto de cualquier solución es $PA \\cdot PB$; y como $r$ es tangente en $T$, también es $PT^2$. Así que $PT = \\sqrt{PA \\cdot PB}$: la **media proporcional**.",
        items: [arc(P, PPR.PT, 160, 200, "gris", F), arc(P, PPR.PT, -20, 20, "gris", F), pt(T1, "T₁", SOL, -8, 20), pt(T2, "T₂", SOL, -8, 20)],
      },
      {
        texto: "Cada centro está en la **perpendicular a $r$ por $T$** y en la **mediatriz de $AB$**. Hay **dos soluciones**.",
        items: [eje(enMediatriz(150), enMediatriz(500), "gris"), fina(T1, O1), fina(T2, O2), pt(O1, "O₁", SOL, -24, 0), pt(O2, "O₂", SOL, 8, -4), circulo(O1, r1, SOL), circulo(O2, r2, SOL)],
      },
    ],
  };
};

/* ───────────── Lección 4: problemas de Apolonio ───────────── */

const apolonio = (): Diagrama => {
  /* PPP: circunferencia circunscrita */
  const A: Pt = [170, 260], B: Pt = [420, 250], Cc: Pt = [260, 90];
  const D = 2 * (A[0] * (B[1] - Cc[1]) + B[0] * (Cc[1] - A[1]) + Cc[0] * (A[1] - B[1]));
  const ux = ((A[0] ** 2 + A[1] ** 2) * (B[1] - Cc[1]) + (B[0] ** 2 + B[1] ** 2) * (Cc[1] - A[1]) + (Cc[0] ** 2 + Cc[1] ** 2) * (A[1] - B[1])) / D;
  const uy = ((A[0] ** 2 + A[1] ** 2) * (Cc[0] - B[0]) + (B[0] ** 2 + B[1] ** 2) * (A[0] - Cc[0]) + (Cc[0] ** 2 + Cc[1] ** 2) * (B[0] - A[0])) / D;
  const U: Pt = [ux, uy];
  /* RRR: circunferencia inscrita */
  const a = dist(B, Cc), b = dist(A, Cc), c = dist(A, B);
  const I: Pt = [(a * A[0] + b * B[0] + c * Cc[0]) / (a + b + c), (a * A[1] + b * B[1] + c * Cc[1]) / (a + b + c)];
  const s = (a + b + c) / 2;
  const ri = Math.sqrt(((s - a) * (s - b) * (s - c)) / s);
  return {
    label: "El problema de Apolonio",
    pasos: [
      {
        texto: "**Apolonio de Perge** planteó hallar la circunferencia **tangente a tres elementos**: puntos (P), rectas (R) o circunferencias (C). Hay **10 casos**: PPP, PPR, PRR, RRR, PPC, PRC, RRC, PCC, RCC y CCC.",
        solo: true,
        items: [pt(A, "A", TINTA, -14, 14), pt(B, "B", TINTA, 8, 14), pt(Cc, "C", TINTA, -4, -10)],
      },
      {
        texto: "**PPP**: el centro equidista de los tres puntos; está en el corte de las **mediatrices**. Es la circunferencia circunscrita.",
        solo: true,
        items: [pt(A, "A", TINTA, -14, 14), pt(B, "B", TINTA, 8, 14), pt(Cc, "C", TINTA, -4, -10), fina(A, B), fina(B, Cc), fina(Cc, A), pt(U, "", SOL), circulo(U, dist(U, A), SOL)],
      },
      {
        texto: "**RRR**: el centro equidista de las tres rectas; está en el corte de las **bisectrices**. Los casos con puntos y circunferencias se reducen a estos con **potencia**, **eje radical** y **dilatación** (cambiar el radio de las circunferencias dadas).",
        solo: true,
        items: [recta(sobre(A, B, -0.2), sobre(A, B, 1.2)), recta(sobre(B, Cc, -0.2), sobre(B, Cc, 1.2)), recta(sobre(Cc, A, -0.2), sobre(Cc, A, 1.2)), fina(A, I), fina(B, I), fina(Cc, I), pt(I, "", SOL), circulo(I, ri, SOL)],
      },
    ],
  };
};

export const PRC = (() => {
  const y = 280;
  const T: Pt = [240, y];
  const C: Pt = [420, 150];
  const R = 45;
  const M: Pt = [T[0], y + R];
  /* centro X = (Tx, Y) con XC = XT + R = XM: cx² + (Cy − Y)² = (My − Y)² */
  const cx = C[0] - T[0];
  const Yx = (cx * cx + C[1] * C[1] - M[1] * M[1]) / (2 * (C[1] - M[1]));
  const X: Pt = [T[0], Yx];
  const rho = y - Yx;
  const K: Pt = sobre(C, X, R / dist(C, X));
  return { y, T, C, R, M, X, rho, K };
})();

const prc = (): Diagrama => {
  const { y, T, C, R, M, X, rho, K } = PRC;
  const Mm = sobre(C, M, 0.5);
  return {
    label: "Circunferencia tangente a una recta en un punto y a una circunferencia",
    pasos: [
      {
        texto: "Se busca la circunferencia tangente a la recta $r$ **en el punto** $T$ y **exterior** a la circunferencia de centro $C$ y radio $R$. Su centro $X$ está en la **perpendicular a $r$ por $T$**.",
        items: [recta([40, y], [580, y]), txt([586, y + 4], "r", TINTA, 16, "start"), pt(T, "T", TINTA, -16, 18), circulo(C, R), pt(C, "C", TINTA, 8, -6), fina([T[0], y + 60], [T[0], 20])],
      },
      {
        texto: "Se lleva el radio $R$ desde $T$ hacia fuera: $M$, con $TM = R$. Entonces $XM = XT + R = XC$: el centro **equidista de $C$ y de $M$**, así que está en la **mediatriz de $CM$**.",
        items: [pt(M, "M", "gris", -18, 8), fina(C, M), pt(Mm, "", "gris"), eje(sobre(Mm, [Mm[0] + (M[1] - C[1]), Mm[1] - (M[0] - C[0])], -0.55), sobre(Mm, [Mm[0] + (M[1] - C[1]), Mm[1] - (M[0] - C[0])], 0.75), "gris")],
      },
      {
        texto: "El corte es el centro $X$. La línea de centros $XC$ da el punto de tangencia $K$ con la circunferencia dada. (Llevando $R$ hacia el otro lado se obtiene la solución que **envuelve** a la circunferencia dada.)",
        items: [pt(X, "X", SOL, -20, -4), circulo(X, rho, SOL), fina(X, C), pt(K, "K", SOL, 2, -10)],
      },
    ],
  };
};

export const DIAGRAMAS_DT2_POTENCIA: Record<string, Diagrama> = {
  "d2-3-potencia": potencia(),
  "d2-3-signo": signo(),
  "d2-3-eje-radical": ejeRadical(),
  "d2-3-centro-radical": centroRadical(),
  "d2-3-ppr": ppr(),
  "d2-3-apolonio": apolonio(),
  "d2-3-prc": prc(),
};

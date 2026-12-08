import { arc, lin, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Dibujo Técnico 2º Bachillerato, tema 7 del libro (Donostiarra): problemas de cónicas. Tangentes paralelas a una
 * dirección, puntos de intersección con una recta, ejes a partir de diámetros conjugados, radios de curvatura,
 * hipérbola por sus asíntotas y parábola por dos tangentes. Lápices: construcciones finas; soluciones en grueso.
 * Todos los cortes se calculan.
 */

const TINTA: Color = "blanco";
const SOL: Color = "naranja";
const AUX: Color = "azul";
const VER: Color = "verde";
const F = 1.2;
const fina = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, false, F);
const trazos = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, true, F);
const eje = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, "14 4 2 4", 1.3);
const circulo = (c: Pt, r: number, col: Color = TINTA, w = 2.2, d?: boolean): Item => ({ t: "circ", c, r, col, f: 0, w, d });
const curva = (p: Pt[], c: Color = TINTA, w = 2.6): Item => lin(p, c, false, w);

const RAD = Math.PI / 180;
const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const sobre = (a: Pt, b: Pt, t: number): Pt => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
const mas = (p: Pt, u: Pt, t: number): Pt => [p[0] + t * u[0], p[1] + t * u[1]];
const unit = (a: Pt, b: Pt): Pt => { const d = dist(a, b); return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
const dir = (deg: number): Pt => [Math.cos(deg * RAD), -Math.sin(deg * RAD)];
const perp = (u: Pt): Pt => [-u[1], u[0]];
const angDe = (c: Pt, p: Pt) => Math.atan2(-(p[1] - c[1]), p[0] - c[0]) / RAD;
function corte(p: Pt, u: Pt, q: Pt, v: Pt): Pt {
  const den = u[0] * v[1] - u[1] * v[0];
  const t = ((q[0] - p[0]) * v[1] - (q[1] - p[1]) * v[0]) / den;
  return mas(p, u, t);
}
/** Cortes de la recta (p, u) con la circunferencia (c, r), ordenados según u. */
function cortesRC(p: Pt, u: Pt, c: Pt, r: number): [Pt, Pt] {
  const w: Pt = [p[0] - c[0], p[1] - c[1]];
  const b = u[0] * w[0] + u[1] * w[1];
  const disc = Math.sqrt(Math.max(0, b * b - (w[0] * w[0] + w[1] * w[1] - r * r)));
  return [mas(p, u, -b - disc), mas(p, u, -b + disc)];
}
function cortesCirc(a: Pt, ra: number, b: Pt, rb: number): [Pt, Pt] {
  const d = dist(a, b);
  const x = (d * d + ra * ra - rb * rb) / (2 * d);
  const h = Math.sqrt(Math.max(0, ra * ra - x * x));
  const u: Pt = [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
  const m: Pt = [a[0] + u[0] * x, a[1] + u[1] * x];
  return [[m[0] + u[1] * h, m[1] - u[0] * h], [m[0] - u[1] * h, m[1] + u[0] * h]];
}
const tangentes = (P: Pt, c: Pt, r: number) => cortesCirc(c, r, P, Math.sqrt(dist(P, c) ** 2 - r * r));
const simetrico = (p: Pt, a: Pt, u: Pt): Pt => { const t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]; const f = mas(a, u, t); return [2 * f[0] - p[0], 2 * f[1] - p[1]]; };
/** Recta larga por p con dirección u. */
const recta = (p: Pt, u: Pt, t1: number, t2 = t1, c: Color = TINTA, w = 2): Item => seg(mas(p, u, -t1), mas(p, u, t2), c, false, w);
/** Arco corto de la circunferencia (c, r) alrededor del punto p. */
const arcoEn = (c: Pt, r: number, p: Pt, ab = 18, col: Color = AUX): Item => { const a = angDe(c, p); return arc(c, r, a - ab, a + ab, col, F); };

/* ───────────── Datos de las cónicas ───────────── */

const OE: Pt = [300, 210];
const elipseDe = (a: number, b: number, O: Pt = OE, giro = 0): Pt[] => Array.from({ length: 121 }, (_, i) => {
  const t = (i / 120) * 2 * Math.PI;
  const x = a * Math.cos(t), y = b * Math.sin(t);
  const g = giro * RAD;
  return [O[0] + x * Math.cos(g) - y * Math.sin(g), O[1] - (x * Math.sin(g) + y * Math.cos(g))];
});

/* ───────────── Elipse: tangentes paralelas a una dirección ───────────── */

const elipseParalelas = (): Diagrama => {
  const a = 150, b = 95, c = Math.sqrt(a * a - b * b);
  const Fd: Pt = [OE[0] + c, OE[1]], Fi: Pt = [OE[0] - c, OE[1]];
  const ud = dir(28);
  const [M, N] = cortesRC(Fi, perp(ud), Fd, 2 * a);
  const tg = [M, N].map((X) => ({ X, m: sobre(Fi, X, 0.5), T: corte(Fd, unit(Fd, X), sobre(Fi, X, 0.5), ud) }));
  const D1: Pt = [60, 60];
  return {
    label: "Tangentes a la elipse paralelas a una dirección",
    pasos: [
      {
        texto: "Se buscan las tangentes a la elipse **paralelas a la dirección** $d$. Se conocen los focos $F$ y $F'$ y el eje mayor $2a$.",
        items: [curva(elipseDe(a, b)), eje([OE[0] - a - 20, OE[1]], [OE[0] + a + 20, OE[1]]), pt(Fd, "F", TINTA, 4, 18), pt(Fi, "F'", TINTA, -12, 18), seg(D1, mas(D1, ud, 110), TINTA, false, 2), txt(mas(D1, ud, 122), "d", TINTA, 16)],
      },
      {
        texto: "Es el caso de las tangentes desde un punto exterior con el punto en el **infinito**: la circunferencia de centro $P$ que pasa por $F'$ se convierte en la **perpendicular a $d$ por $F'$**. Corta a la circunferencia focal de $F$ (radio $2a$) en $M$ y $N$.",
        items: [recta(Fi, perp(ud), 40, 330, "gris", F), arcoEn(Fd, 2 * a, M), arcoEn(Fd, 2 * a, N), pt(M, "M", AUX, 8, -6), pt(N, "N", AUX, 8, 14), trazos(Fi, M), trazos(Fi, N)],
      },
      {
        texto: "Las **mediatrices** de $F'M$ y $F'N$ son las tangentes $t_1$ y $t_2$. Las rectas $FM$ y $FN$ dan los puntos de tangencia $T_1$ y $T_2$.",
        items: [...tg.map((g) => recta(g.T, ud, 170, 170, SOL, 2.4)), ...tg.map((g) => fina(Fd, g.X)), pt(tg[0].T, "T₁", SOL, -6, -10), pt(tg[1].T, "T₂", SOL, -6, 20)],
      },
    ],
  };
};

/* ───────────── Elipse: intersección con una recta ───────────── */

const elipseRecta = (): Diagrama => {
  const a = 130, b = 85, c = Math.sqrt(a * a - b * b);
  const Fd: Pt = [OE[0] + c, OE[1]], Fi: Pt = [OE[0] - c, OE[1]];
  const ur = dir(20);
  const R0: Pt = mas(OE, perp(dir(20)), -70);
  const F1 = simetrico(Fi, R0, ur);
  const Q = mas(R0, ur, 150);
  const rq = dist(Q, Fi);
  const [X1, X2] = cortesCirc(Fd, 2 * a, Q, rq);
  const Cr = corte(X1, unit(X1, X2), Fi, unit(Fi, F1));
  const [T1, T2] = tangentes(Cr, Fd, 2 * a);
  const I1 = corte(Fd, unit(Fd, T1), R0, ur), I2 = corte(Fd, unit(Fd, T2), R0, ur);
  return {
    label: "Puntos de intersección de una recta con una elipse",
    pasos: [
      {
        texto: "La elipse es el lugar de los centros de las circunferencias que **pasan por un foco** $F'$ y son **tangentes a la focal** del otro, $F$. Los cortes con la recta $r$ son los centros de esas circunferencias que están en $r$.",
        items: [curva(elipseDe(a, b), "gris", 1.4), pt(Fd, "F", TINTA, 4, 18), pt(Fi, "F'", TINTA, -12, 18), recta(R0, ur, 230, 230, TINTA, 2.2), txt(mas(R0, ur, 240), "r", TINTA, 16)],
      },
      {
        texto: "Si pasan por $F'$ y tienen el centro en $r$, también pasan por su **simétrico** $F'_1$. Queda un problema de Apolonio: circunferencias por $F'$ y $F'_1$ tangentes a la focal de $F$ (radio $2a$).",
        items: [pt(F1, "F'₁", AUX, 10, 6), trazos(Fi, F1), circulo(Fd, 2 * a, AUX, 1.3, true)],
      },
      {
        texto: "Una circunferencia auxiliar con centro en $r$ que pasa por $F'$ y $F'_1$ corta a la focal en $1$ y $2$. La cuerda $12$ y la recta $F'F'_1$ se cortan en el **centro radical** $C_r$.",
        items: [circulo(Q, rq, "gris", 1.1), pt(X1, "1", "gris", 10, -2), pt(X2, "2", "gris", 8, 14), fina(X2, Cr), fina(F1, Cr), pt(Cr, "Cᵣ", SOL, -26, 0)],
      },
      {
        texto: "Las tangentes desde $C_r$ a la focal tocan en $T_1$ y $T_2$. Las rectas $FT_1$ y $FT_2$ cortan a $r$ en los **puntos de intersección** $I_1$ e $I_2$.",
        items: [fina(Cr, T1), fina(Cr, T2), pt(T1, "T₁", AUX, -24, 4), pt(T2, "T₂", AUX, 8, -2), fina(Fd, T1), fina(Fd, T2), pt(I1, "I₁", SOL, 6, 20), pt(I2, "I₂", SOL, 4, -10)],
      },
    ],
  };
};

/* ───────────── Elipse: ejes a partir de dos diámetros conjugados (Rytz) ───────────── */

const elipseConjugados = (): Diagrama => {
  const a = 150, b = 85, giro = 15, t0 = 40 * RAD;
  const g = giro * RAD;
  const rot = (x: number, y: number): Pt => [OE[0] + x * Math.cos(g) - y * Math.sin(g), OE[1] - (x * Math.sin(g) + y * Math.cos(g))];
  const A = rot(a * Math.cos(t0), b * Math.sin(t0));
  const C = rot(-a * Math.sin(t0), b * Math.cos(t0));
  const Am: Pt = [2 * OE[0] - A[0], 2 * OE[1] - A[1]], Cm: Pt = [2 * OE[0] - C[0], 2 * OE[1] - C[1]];
  const v: Pt = [A[0] - OE[0], A[1] - OE[1]];
  const P: Pt = [OE[0] + v[1], OE[1] - v[0]];
  const O1 = sobre(P, C, 0.5);
  const rr = dist(O1, OE);
  const [X, Y] = cortesRC(O1, unit(P, C), O1, rr);
  /* el semieje sobre OX mide C'Y y el de OY, C'X: el mayor es el más largo */
  const mayorX = dist(C, Y) > dist(C, X);
  const R = mayorX ? X : Y, S = mayorX ? Y : X;
  const uR = unit(OE, R), uS = unit(OE, S);
  return {
    label: "Ejes de la elipse a partir de dos diámetros conjugados",
    pasos: [
      {
        texto: "Se conocen dos **diámetros conjugados** $A'B'$ y $C'D'$ de una elipse: cada uno es paralelo a las tangentes en los extremos del otro. Se buscan sus **ejes**.",
        items: [curva(elipseDe(a, b, OE, giro), "gris", 1.2), seg(A, Am, TINTA, false, 2.2), seg(C, Cm, TINTA, false, 2.2), pt(A, "A'", TINTA, 8, -4), pt(Am, "B'", TINTA, -20, 6), pt(C, "C'", TINTA, -8, -10), pt(Cm, "D'", TINTA, 6, 16), pt(OE, "O", TINTA, 8, 16)],
      },
      {
        texto: "Por $O$ se traza la perpendicular a $OA'$ y se lleva $OP = OA'$. Se une $P$ con $C'$ y se toma el punto medio $O_1$.",
        items: [fina(OE, P), arc(OE, dist(OE, A), angDe(OE, P) - 10, angDe(OE, P) + 10, "gris", F), pt(P, "P", AUX, -18, -4), fina(sobre(P, C, -0.5), sobre(P, C, 1.6)), pt(O1, "O₁", AUX, 8, -8)],
      },
      {
        texto: "La circunferencia de centro $O_1$ que pasa por $O$ corta a la recta $PC'$ en $R$ y $S$. Las rectas $OR$ y $OS$ son las **direcciones de los ejes**.",
        items: [circulo(O1, rr, "gris", 1.1), pt(R, "R", SOL, 8, -6), pt(S, "S", SOL, 8, -6), recta(OE, uR, 200, 200, SOL, 1.8), recta(OE, uS, 130, 130, SOL, 1.8)],
      },
      {
        texto: "Las magnitudes: el semieje sobre $OR$ mide $C'S$ y el semieje sobre $OS$ mide $C'R$. Ya se puede dibujar la elipse por cualquier método.",
        items: [trazos(C, S, AUX), trazos(C, R, AUX), curva(elipseDe(a, b, OE, giro), SOL, 2.8)],
      },
    ],
  };
};

/* ───────────── Elipse: radios de curvatura y trazado por arcos ───────────── */

const elipseCurvatura = (): Diagrama => {
  const a = 160, b = 100, c = Math.sqrt(a * a - b * b);
  const Fd: Pt = [OE[0] + c, OE[1]], Fi: Pt = [OE[0] - c, OE[1]];
  const t = 55 * RAD;
  const P: Pt = [OE[0] + a * Math.cos(t), OE[1] - b * Math.sin(t)];
  const n0 = unit(P, Fd), n1 = unit(P, Fi);
  const un = unit([0, 0], [n0[0] + n1[0], n0[1] + n1[1]]);
  const S = corte(P, un, OE, [1, 0]);
  const N = corte(S, perp(un), OE, unit(OE, P));
  const Cp = corte(N, [0, 1], P, un);
  const K: Pt = [OE[0] + a, OE[1] - b];
  const A: Pt = [OE[0] + a, OE[1]], C: Pt = [OE[0], OE[1] - b];
  const uAC = unit(A, C);
  const CA = corte(K, perp(uAC), OE, [1, 0]);
  const CC = corte(K, perp(uAC), OE, [0, 1]);
  const rA = dist(CA, A), rC = dist(CC, C);
  const CA2: Pt = [2 * OE[0] - CA[0], CA[1]], CC2: Pt = [CC[0], 2 * OE[1] - CC[1]];
  /* puntos de unión de los arcos: en la recta de los dos centros (del centro grande hacia el pequeño) */
  const j = angDe(CC, CA);
  return {
    label: "Radios de curvatura de la elipse y trazado por arcos",
    pasos: [
      {
        texto: "El **centro de curvatura** $C_P$ de un punto $P$ está en la **normal**, bisectriz de los radios vectores. La normal corta al eje mayor en $S$.",
        items: [curva(elipseDe(a, b), "gris", 1.3), eje([OE[0] - a - 20, OE[1]], [OE[0] + a + 20, OE[1]]), pt(Fd, "F", TINTA, 4, 18), pt(Fi, "F'", TINTA, -12, 18), pt(OE, "O", TINTA, -14, 18), pt(P, "P", TINTA, 6, -10), fina(P, Fd), fina(P, Fi), recta(P, un, 30, dist(P, Cp) + 30, AUX, 1.6), pt(S, "S", AUX, 8, 16)],
      },
      {
        texto: "Por $S$, la perpendicular a la normal corta a $OP$ en $N$; por $N$, la perpendicular al eje mayor corta a la normal en $C_P$. El radio de curvatura es $C_PP$.",
        items: [fina(OE, P), fina(S, N), pt(N, "N", "gris", -18, -2), fina(N, Cp), pt(Cp, "Cₚ", SOL, 8, 4), arc(Cp, dist(Cp, P), angDe(Cp, P) - 22, angDe(Cp, P) + 22, SOL, 2.4)],
        dura: 1,
      },
      {
        texto: "En los **vértices**, los centros salen del rectángulo de semiejes: la perpendicular desde su vértice $K$ a la diagonal $AC$ corta a los ejes en los centros de curvatura de $A$ y de $C$.",
        items: [trazos(A, K), trazos(C, K), fina(A, C), fina(K, CC), pt(K, "K", "gris", 6, -8), pt(CA, "", SOL), pt(CC, "", SOL), arc(CA, rA, -35, 35, SOL, 2.4), arc(CC, rC, 90 - 22, 90 + 22, SOL, 2.4)],
      },
      {
        texto: "Con los cuatro centros (y sus simétricos) se dibuja la elipse con **arcos tangentes**: cada unión está en la recta de los dos centros. Cuantos más puntos con su centro de curvatura, mejor se ajusta.",
        items: [arc(CA, rA, -j, j, SOL, 2.6), arc(CA2, rA, 180 - j, 180 + j, SOL, 2.6), arc(CC, rC, j, 180 - j, SOL, 2.6), arc(CC2, rC, 180 + j, 360 - j, SOL, 2.6), pt(CA2, "", SOL), pt(CC2, "", SOL), fina(CC, mas(CC, unit(CC, CA), rC)), fina(CC2, mas(CC2, unit(CC2, CA2), rC))],
      },
    ],
  };
};

/* ───────────── Hipérbola ───────────── */

const OH: Pt = [300, 210];
const HA = 60, HB = 55, HC = Math.sqrt(HA * HA + HB * HB);
const HF: Pt = [OH[0] + HC, OH[1]], HFi: Pt = [OH[0] - HC, OH[1]];
const rama = (s: 1 | -1, t0 = 1.7): Pt[] => Array.from({ length: 61 }, (_, i) => { const t = -t0 + (2 * t0 * i) / 60; return [OH[0] + s * HA * Math.cosh(t), OH[1] - HB * Math.sinh(t)]; });
const hiperbola = (c: Color = "gris", w = 1.4): Item[] => [curva(rama(1), c, w), curva(rama(-1), c, w), eje([OH[0] - 220, OH[1]], [OH[0] + 220, OH[1]]), pt(HF, "F", TINTA, 4, 18), pt(HFi, "F'", TINTA, -12, 18)];

const hiperbolaExterior = (): Diagrama => {
  const Q: Pt = [OH[0] + 25, OH[1] - 120];
  const [M, N] = cortesCirc(HF, 2 * HA, Q, dist(Q, HFi));
  const sol = [M, N].map((X) => { const m = sobre(HFi, X, 0.5); const u = unit(m, Q); return { X, u, T: corte(HF, unit(HF, X), Q, u) }; });
  return {
    label: "Tangentes a la hipérbola desde un punto exterior",
    pasos: [
      {
        texto: "Desde el punto $P$ se buscan las tangentes a la hipérbola de focos $F$ y $F'$ y eje real $2a$.",
        items: [...hiperbola(), pt(Q, "P", TINTA, 8, -6)],
      },
      {
        texto: "Los simétricos de $F'$ respecto de las tangentes están en la **circunferencia focal** de $F$ (radio $2a$) y, como las tangentes pasan por $P$, en la circunferencia de centro $P$ que pasa por $F'$. Se cortan en $M$ y $N$.",
        items: [circulo(HF, 2 * HA, AUX, 1.3, true), arcoEn(Q, dist(Q, HFi), M, 22, "gris"), arcoEn(Q, dist(Q, HFi), N, 22, "gris"), pt(M, "M", AUX, 8, -6), pt(N, "N", AUX, 8, 14), trazos(HFi, M), trazos(HFi, N)],
      },
      {
        texto: "Las **mediatrices** de $F'M$ y $F'N$ pasan por $P$: son las tangentes. Las rectas $FM$ y $FN$ dan los puntos de tangencia.",
        items: [...sol.map((s) => recta(Q, s.u, dist(Q, s.T) + 50, 40, SOL, 2.4)), ...sol.map((s) => fina(HF, s.T)), pt(sol[0].T, "T₁", SOL, 8, -4), pt(sol[1].T, "T₂", SOL, 8, 14)],
      },
    ],
  };
};

const hiperbolaParalelas = (): Diagrama => {
  const ud = dir(70);
  const [M, N] = cortesRC(HFi, perp(ud), HF, 2 * HA);
  const sol = [M, N].map((X) => { const m = sobre(HFi, X, 0.5); return { X, m, T: corte(HF, unit(HF, X), m, ud) }; });
  const D1: Pt = [90, 120];
  return {
    label: "Tangentes a la hipérbola paralelas a una dirección",
    pasos: [
      {
        texto: "Se buscan las tangentes **paralelas a la dirección** $d$. Para que existan, $d$ tiene que ser más inclinada que las asíntotas.",
        items: [...hiperbola(), seg(D1, mas(D1, ud, 90), TINTA, false, 2), txt(mas(D1, ud, 102), "d", TINTA, 16)],
      },
      {
        texto: "Como en la elipse: la perpendicular a $d$ por $F'$ corta a la circunferencia focal de $F$ en $M$ y $N$.",
        items: [circulo(HF, 2 * HA, AUX, 1.3, true), recta(HFi, perp(ud), 40, dist(HFi, N) + 40, "gris", F), pt(M, "M", AUX, 8, 14), pt(N, "N", AUX, 8, 14), trazos(HFi, M), trazos(HFi, N)],
      },
      {
        texto: "Las mediatrices de $F'M$ y $F'N$ son las tangentes; $FM$ y $FN$ dan los puntos de tangencia, uno en cada rama. Las **asíntotas** son el caso límite: las tangentes paralelas a su propia dirección, con el punto de tangencia en el infinito.",
        items: [...sol.map((s) => recta(s.T, ud, 140, 140, SOL, 2.4)), ...sol.map((s) => fina(HF, s.T)), pt(sol[0].T, "T₁", SOL, -24, 16), pt(sol[1].T, "T₂", SOL, -24, 4)],
      },
    ],
  };
};

const hiperbolaRecta = (): Diagrama => {
  const ur = dir(25);
  const R0: Pt = mas(OH, perp(dir(25)), -60);
  const F1 = simetrico(HFi, R0, ur);
  const Q = mas(R0, ur, 40);
  const rq = dist(Q, HFi);
  const [X1, X2] = cortesCirc(HF, 2 * HA, Q, rq);
  const Cr = corte(X1, unit(X1, X2), HFi, unit(HFi, F1));
  const [T1, T2] = tangentes(Cr, HF, 2 * HA);
  const I1 = corte(HF, unit(HF, T1), R0, ur), I2 = corte(HF, unit(HF, T2), R0, ur);
  return {
    label: "Puntos de intersección de una recta con una hipérbola",
    pasos: [
      {
        texto: "La hipérbola también es el lugar de los centros de las circunferencias que **pasan por** $F'$ y son **tangentes a la focal** de $F$. Se buscan las que tienen el centro en la recta $r$.",
        items: [...hiperbola(), recta(R0, ur, 200, 170, TINTA, 2.2), txt(mas(R0, ur, 182), "r", TINTA, 16)],
      },
      {
        texto: "Pasan también por el simétrico $F'_1$ de $F'$ respecto de $r$. Con una circunferencia auxiliar por $F'$ y $F'_1$ se halla el **centro radical** $C_r$ con la focal.",
        items: [pt(F1, "F'₁", AUX, 8, -6), trazos(HFi, F1), circulo(HF, 2 * HA, AUX, 1.3, true), circulo(Q, rq, "gris", 1.1), fina(sobre(X1, X2, -0.3), Cr), fina(F1, Cr), pt(X1, "1", "gris", -14, -2), pt(X2, "2", "gris", -14, 10), pt(Cr, "Cᵣ", SOL, 8, 4)],
      },
      {
        texto: "Las tangentes desde $C_r$ a la focal dan $T_1$ y $T_2$; las rectas $FT_1$ y $FT_2$ cortan a $r$ en $I_1$ e $I_2$.",
        items: [fina(Cr, T1), fina(Cr, T2), pt(T1, "T₁", AUX, 6, -8), pt(T2, "T₂", AUX, 6, 14), fina(HF, I1), fina(HF, I2), pt(I1, "I₁", SOL, 8, -2), pt(I2, "I₂", SOL, 8, 10)],
      },
    ],
  };
};

const hiperbolaAsintotas = (): Diagrama => {
  const O: Pt = [300, 230];
  const k = 0.75; // pendiente de las asíntotas
  const u1 = unit([0, 0], [1, -k]), u2 = unit([0, 0], [1, k]);
  /* hipérbola x²/a² − y²/b² = 1 con b/a = k; P en ella */
  const a = 70, b = a * k;
  const H = (t: number): Pt => [O[0] + a * Math.cosh(t), O[1] - b * Math.sinh(t)];
  const P = H(0.55);
  const rectas = [95, 70, 118].map((deg) => {
    const u = dir(deg);
    const A = corte(P, u, O, u1), D = corte(P, u, O, u2);
    return { A, D, C: [A[0] + D[0] - P[0], A[1] + D[1] - P[1]] as Pt };
  });
  const tramo = Array.from({ length: 61 }, (_, i) => H(-1.6 + (3.2 * i) / 60));
  return {
    label: "Puntos de una hipérbola dadas las asíntotas y un punto",
    pasos: [
      {
        texto: "Se conocen las **asíntotas** $a$ y $a'$ y un punto $P$ de la hipérbola. Propiedad: en cualquier secante, los tramos entre la curva y las asíntotas son **iguales**.",
        items: [recta(O, u1, 230, 230, TINTA, 1.8), recta(O, u2, 230, 230, TINTA, 1.8), txt(mas(O, u1, 244), "a", TINTA, 16), txt(mas(O, u2, 244), "a'", TINTA, 16), pt(O, "O", TINTA, -18, 4), pt(P, "P", TINTA, 8, -6)],
      },
      {
        texto: "Por $P$ se traza una recta cualquiera, que corta a las asíntotas en $A$ y $D$. Se lleva $DC = PA$: $C$ es otro punto de la curva.",
        items: [fina(rectas[0].A, rectas[0].D), pt(rectas[0].A, "A", "gris", 6, -8), pt(rectas[0].D, "D", "gris", 6, 16), pt(rectas[0].C, "C", SOL, 8, 4)],
      },
      {
        texto: "Con otras rectas por $P$ salen más puntos. La curva suave por todos ellos es la **hipérbola**.",
        items: [...rectas.slice(1).flatMap((r) => [fina(r.A, r.D), pt(r.C, "", SOL)]), curva(tramo, SOL, 2.8)],
      },
    ],
  };
};

/* ───────────── Parábola (eje horizontal, abierta a la derecha) ───────────── */

const PV: Pt = [210, 210];
const PP = 70; // distancia del foco a la directriz
const PF: Pt = [PV[0] + PP / 2, PV[1]];
const xd = PV[0] - PP / 2;
const enPar = (y: number): Pt => [PV[0] + ((y - PV[1]) ** 2) / (2 * PP), y];
const parabola = (c: Color = "gris", w = 1.4, y0 = 40, y1 = 380): Item[] => [
  curva(Array.from({ length: 81 }, (_, i) => enPar(y0 + ((y1 - y0) * i) / 80)), c, w),
  seg([xd, 30], [xd, 390], AUX, false, 2), txt([xd - 10, 40], "d", AUX, 16, "end"),
  eje([xd - 30, PV[1]], [PV[0] + 360, PV[1]]), pt(PF, "F", TINTA, 2, 18), pt(PV, "V", TINTA, -14, 18),
];

const parabolaTangente = (): Diagrama => {
  const M = enPar(110);
  const N: Pt = [xd, M[1]];
  const ut = unit([0, 0], [unit(M, N)[0] + unit(M, PF)[0], unit(M, N)[1] + unit(M, PF)[1]]);
  const utg = perp(ut);
  return {
    label: "Tangente y normal en un punto de la parábola",
    pasos: [
      {
        texto: "En un punto $M$ de la parábola, los **radios vectores** son $MF$ y $MN$, perpendicular a la directriz.",
        items: [...parabola(), pt(M, "M", TINTA, 6, -10), fina(M, PF), fina(M, N), pt(N, "N", AUX, -18, -4)],
      },
      {
        texto: "La **tangente** $t$ es la bisectriz del ángulo $NMF$ (la mediatriz de $NF$) y pasa por el punto medio de $NF$, en la tangente en el vértice. La **normal** $n$ es su perpendicular por $M$.",
        items: [trazos(N, PF), seg([PV[0], 40], [PV[0], 380], VER, true, 1.2), recta(M, ut, 170, 170, SOL, 2.4), recta(M, utg[0] > 0 ? utg : [-utg[0], -utg[1]], 30, 140, AUX, 1.8), txt(mas(M, ut, 182), "t", SOL, 16), txt(mas(M, utg[0] > 0 ? utg : [-utg[0], -utg[1]], 152), "n", AUX, 16)],
      },
    ],
  };
};

const parabolaParalela = (): Diagrama => {
  const ud = dir(35);
  const n = perp(ud);
  const M = corte(PF, n, [xd, 0], [0, 1]);
  const I = corte(PF, n, [PV[0], 0], [0, 1]);
  const T = corte([0, M[1]], [1, 0], I, ud);
  const D1: Pt = [380, 110];
  return {
    label: "Tangente a la parábola paralela a una dirección",
    pasos: [
      {
        texto: "Se busca la tangente **paralela a la dirección** $D$. En la parábola solo hay **una**.",
        items: [...parabola(), seg(D1, mas(D1, ud, 100), TINTA, false, 2), txt(mas(D1, ud, 112), "D", TINTA, 16)],
      },
      {
        texto: "Por el foco se traza la **perpendicular a $D$**: corta a la directriz en $M$ (el simétrico de $F$) y a la tangente en el vértice $t_v$ en $I$ (el pie de la perpendicular).",
        items: [seg([PV[0], 40], [PV[0], 380], VER, true, 1.2), txt([PV[0] + 6, 52], "tᵥ", VER, 14, "start"), fina(PF, sobre(PF, M, 1.12)), pt(M, "M", AUX, -18, 4), pt(I, "I", VER, 8, -6)],
      },
      {
        texto: "La tangente pasa por $I$ paralela a $D$. Su punto de tangencia $T$ está en la paralela al eje por $M$.",
        items: [recta(I, ud, 110, 260, SOL, 2.4), fina(M, T), pt(T, "T", SOL, -6, -10)],
      },
    ],
  };
};

const parabolaRecta = (): Diagrama => {
  const ur = dir(78);
  const R0: Pt = [PV[0] + 110, PV[1]];
  const F1 = simetrico(PF, R0, ur);
  const Oa = mas(R0, ur, -40);
  const ra = dist(Oa, PF);
  const Cr = corte(PF, unit(PF, F1), [xd, 0], [0, 1]);
  const k = Math.sqrt(dist(Cr, PF) * dist(Cr, F1));
  const A: Pt = [xd, Cr[1] - k], B: Pt = [xd, Cr[1] + k];
  const I1 = corte(A, [1, 0], R0, ur), I2 = corte(B, [1, 0], R0, ur);
  return {
    label: "Puntos de intersección de una recta con una parábola",
    pasos: [
      {
        texto: "Los puntos de la parábola son centros de circunferencias que **pasan por** $F$ y son **tangentes a la directriz**. Se buscan las que tienen el centro en $r$: pasan también por $F_1$, simétrico de $F$.",
        items: [...parabola(), recta(R0, ur, 190, 160, TINTA, 2.2), txt(mas(R0, ur, 172), "r", TINTA, 16), pt(F1, "F₁", AUX, 8, -4), trazos(PF, F1)],
      },
      {
        texto: "La recta $FF_1$ corta a la directriz en el **centro radical** $C_r$. Una circunferencia auxiliar de centro en $r$ por $F$ y $F_1$ da la tangente $C_rT$: es $\\sqrt K$.",
        items: [fina(F1, Cr), pt(Cr, "Cᵣ", SOL, -24, 4), circulo(Oa, ra, "gris", 1.1), ...(() => { const [T] = tangentes(Cr, Oa, ra); return [fina(Cr, T), pt(T, "T", "gris", 6, -8)]; })()],
      },
      {
        texto: "Se lleva $C_rT$ sobre la directriz: $A$ y $B$. Las paralelas al eje por $A$ y $B$ cortan a $r$ en los puntos de intersección $I_1$ e $I_2$.",
        items: [arc(Cr, k, 80, 100, "gris", F), arc(Cr, k, 260, 280, "gris", F), pt(A, "A", AUX, -18, 4), pt(B, "B", AUX, -18, 4), fina(A, I1), fina(B, I2), pt(I1, "I₁", SOL, 8, -4), pt(I2, "I₂", SOL, 8, 14)],
      },
    ],
  };
};

const parabolaDosTangentes = (): Diagrama => {
  const T1: Pt = [420, 70], T2: Pt = [430, 350], Nn: Pt = [90, 230];
  const Mm = sobre(T1, T2, 0.5);
  const Vp = sobre(Nn, Mm, 0.5);
  const div = 8;
  const lineas = Array.from({ length: div - 1 }, (_, i) => [sobre(Nn, T1, (i + 1) / div), sobre(T2, Nn, (i + 1) / div)] as [Pt, Pt]);
  const bez = Array.from({ length: 61 }, (_, i) => { const t = i / 60; return [(1 - t) ** 2 * T1[0] + 2 * t * (1 - t) * Nn[0] + t * t * T2[0], (1 - t) ** 2 * T1[1] + 2 * t * (1 - t) * Nn[1] + t * t * T2[1]] as Pt; });
  return {
    label: "Parábola dadas dos tangentes y sus puntos de contacto",
    pasos: [
      {
        texto: "Se conocen dos tangentes $t_1$ y $t_2$, que se cortan en $N$, y sus puntos de contacto $T_1$ y $T_2$.",
        items: [recta(Nn, unit(Nn, T1), 30, dist(Nn, T1) + 40), recta(Nn, unit(Nn, T2), 30, dist(Nn, T2) + 40), pt(Nn, "N", TINTA, -18, 4), pt(T1, "T₁", TINTA, 8, -4), pt(T2, "T₂", TINTA, 8, 14)],
      },
      {
        texto: "La recta que une $N$ con el punto medio $M$ de $T_1T_2$ da la **dirección del eje**. El punto medio de $NM$ es un punto de la curva, y su tangente es paralela a $T_1T_2$.",
        items: [fina(T1, T2), pt(Mm, "M", "gris", 8, 4), fina(Nn, Mm, AUX), pt(Vp, "P", SOL, -6, -10), recta(Vp, unit(T1, T2), 60, 60, SOL, 1.6)],
      },
      {
        texto: "Para más puntos: se dividen $NT_1$ y $NT_2$ en el mismo número de partes y se unen en orden inverso. Esas rectas son tangentes; la curva que las **envuelve** es la parábola.",
        items: [...lineas.map(([p, q]) => fina(p, q)), curva(bez, SOL, 2.8)],
      },
    ],
  };
};

const parabolaCurvatura = (): Diagrama => {
  const Cv: Pt = [PV[0] + PP, PV[1]];
  const P1 = enPar(120);
  const N1: Pt = [xd, P1[1]];
  const un = unit([0, 0], [unit(P1, PF)[0] + unit(P1, N1)[0], unit(P1, PF)[1] + unit(P1, N1)[1]]);
  const uN = perp(un);
  const un2: Pt = uN[1] > 0 ? uN : [-uN[0], -uN[1]];
  const S1 = corte(P1, un2, PV, [1, 0]);
  const A1 = corte(S1, perp(un2), P1, [1, 0]);
  const C1 = corte(A1, [0, 1], P1, un2);
  return {
    label: "Centro de curvatura de la parábola",
    pasos: [
      {
        texto: "En el **vértice**, el centro de curvatura $C_v$ está en el eje, a la distancia $p$ del vértice: $C_vF = VF$. Su arco se ajusta a la curva cerca de $V$.",
        items: [...parabola(), pt(Cv, "Cᵥ", SOL, 4, 18), arc(Cv, PP, 140, 220, SOL, 2.6)],
        dura: 1,
      },
      {
        texto: "En otro punto $P_1$: la **normal** (bisectriz exterior de $P_1F$ y de la paralela al eje) corta al eje en $S_1$. La perpendicular a la normal por $S_1$ corta en $A_1$ al radio vector paralelo al eje; por $A_1$, la perpendicular al eje corta a la normal en $C_1$, el **centro de curvatura**.",
        items: [...parabola(), pt(P1, "P₁", TINTA, -8, -10), fina(P1, PF), fina(N1, A1), recta(P1, un2, 10, dist(P1, C1) + 30, AUX, 1.6), pt(S1, "S₁", AUX, 4, 18), fina(S1, A1), pt(A1, "A₁", "gris", -20, -2), fina(A1, C1), pt(C1, "C₁", SOL, 8, 4), arc(C1, dist(C1, P1), angDe(C1, P1) - 20, angDe(C1, P1) + 20, SOL, 2.6)],
      },
    ],
  };
};

export const DIAGRAMAS_DT2_CONICAS_LIBRO: Record<string, Diagrama> = {
  "d2-t7-elipse-paralelas": elipseParalelas(),
  "d2-t7-elipse-recta": elipseRecta(),
  "d2-t7-elipse-conjugados": elipseConjugados(),
  "d2-t7-elipse-curvatura": elipseCurvatura(),
  "d2-t7-hiperbola-exterior": hiperbolaExterior(),
  "d2-t7-hiperbola-paralelas": hiperbolaParalelas(),
  "d2-t7-hiperbola-recta": hiperbolaRecta(),
  "d2-t7-hiperbola-asintotas": hiperbolaAsintotas(),
  "d2-t7-parabola-tangente": parabolaTangente(),
  "d2-t7-parabola-paralela": parabolaParalela(),
  "d2-t7-parabola-recta": parabolaRecta(),
  "d2-t7-parabola-dos-tangentes": parabolaDosTangentes(),
  "d2-t7-parabola-curvatura": parabolaCurvatura(),
};

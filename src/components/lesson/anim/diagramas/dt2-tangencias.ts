import { pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Dibujo Técnico 2º Bachillerato, tema 5 del libro (Donostiarra): tangencias resueltas con potencia (§2) y con
 * inversión (§3). Lápices: construcciones finas; datos y soluciones en grueso. Cortes, tangentes y centros calculados.
 */

const TINTA: Color = "blanco";
const SOL: Color = "naranja";
const AUX: Color = "azul";
const G = 3.2;
const F = 1.3;
const fina = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, false, F);
const recta = (a: Pt, b: Pt, c: Color = TINTA): Item => seg(a, b, c, false, 2.2);
const eje = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, "14 4 2 4", 1.6);
const circulo = (c: Pt, r: number, col: Color = TINTA, w = G, d?: boolean): Item => ({ t: "circ", c, r, col, f: 0, w, d });

const RAD = Math.PI / 180;
const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const sobre = (a: Pt, b: Pt, t: number): Pt => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
const dir = (deg: number): Pt => [Math.cos(deg * RAD), -Math.sin(deg * RAD)];
const mas = (p: Pt, u: Pt, t: number): Pt => [p[0] + t * u[0], p[1] + t * u[1]];
const unit = (a: Pt, b: Pt): Pt => { const d = dist(a, b); return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
/** Corte de las rectas (p, u) y (q, v). */
function corte(p: Pt, u: Pt, q: Pt, v: Pt): Pt {
  const den = u[0] * v[1] - u[1] * v[0];
  const t = ((q[0] - p[0]) * v[1] - (q[1] - p[1]) * v[0]) / den;
  return mas(p, u, t);
}
/** Segundo corte con la circunferencia (c, r) de la recta que sale de p (sobre ella o no) hacia q. */
function otroCorte(p: Pt, q: Pt, c: Pt, r: number, lejos = true): Pt {
  const u = unit(p, q);
  const w: Pt = [p[0] - c[0], p[1] - c[1]];
  const b = u[0] * w[0] + u[1] * w[1];
  const disc = Math.sqrt(Math.max(0, b * b - (w[0] * w[0] + w[1] * w[1] - r * r)));
  return mas(p, u, lejos ? -b + disc : -b - disc);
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
const perp = (u: Pt): Pt => [-u[1], u[0]];
/** Pie de la perpendicular desde p a la recta (a, u). */
const pie = (p: Pt, a: Pt, u: Pt): Pt => mas(a, u, (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]);
const simetrico = (p: Pt, a: Pt, u: Pt): Pt => { const f = pie(p, a, u); return [2 * f[0] - p[0], 2 * f[1] - p[1]]; };

/** Circunferencias tangentes a las rectas (V, ar) y (V, as) que pasan por P, por potencia (§2.2). */
function rrP(V: Pt, ar: number, as: number, P: Pt) {
  const ur = dir(ar), ub = dir((ar + as) / 2);
  const Q = simetrico(P, V, ub);
  const Cr = corte(P, unit(P, Q), V, ur);
  const k = Math.sqrt(dist(Cr, P) * dist(Cr, Q));
  const dC = dist(V, Cr);
  const T1 = mas(V, ur, dC - k), T2 = mas(V, ur, dC + k);
  const O1 = corte(T1, perp(ur), V, ub), O2 = corte(T2, perp(ur), V, ub);
  return { ur, ub, Q, Cr, k, T1, T2, O1, O2, r1: dist(O1, T1), r2: dist(O2, T2) };
}

/* ───────────── §2.2 Dos rectas y un punto ───────────── */

const rrp = (): Diagrama => {
  const V: Pt = [60, 380];
  const ar = 12, as = 62;
  const P = mas(V, dir(43), 250);
  const S = rrP(V, ar, as, P);
  const ub = S.ub;
  return {
    label: "Circunferencias tangentes a dos rectas que pasan por un punto",
    pasos: [
      {
        texto: "Se buscan las circunferencias **tangentes a las rectas** $r$ y $s$ que **pasan por el punto** $P$. Sus centros están en la **bisectriz** del ángulo que forman las rectas.",
        items: [recta(V, mas(V, dir(ar), 600)), recta(V, mas(V, dir(as), 420)), txt(mas(V, dir(ar), 612), "r", TINTA, 16, "start"), txt(mas(V, dir(as), 434), "s", TINTA, 16), pt(P, "P", TINTA, -6, -14), eje(V, mas(V, ub, 560))],
      },
      {
        texto: "Cada solución es simétrica respecto de la bisectriz, así que también pasa por $Q$, el **simétrico** de $P$. El problema se convierte en el de **dos puntos y una recta**.",
        items: [fina(P, S.Cr), pt(S.Q, "Q", TINTA, 6, -8), pt(S.Cr, "Cᵣ", SOL, 6, 20)],
      },
      {
        texto: "$C_r$, corte de $PQ$ con $r$, es el centro radical: $C_rT^2 = C_rP \\cdot C_rQ$. La media proporcional $\\sqrt K$ llevada sobre $r$ a ambos lados da los puntos de tangencia $T_1$ y $T_2$.",
        items: [pt(S.T1, "T₁", SOL, -8, 20), pt(S.T2, "T₂", SOL, -4, 20)],
      },
      {
        texto: "Las perpendiculares a $r$ por $T_1$ y $T_2$ cortan a la bisectriz en los centros $O_1$ y $O_2$. Dos soluciones.",
        items: [fina(S.T1, S.O1), fina(S.T2, S.O2), pt(S.O1, "O₁", SOL, -6, -10), pt(S.O2, "O₂", SOL, 8, -6), circulo(S.O1, S.r1, SOL), circulo(S.O2, S.r2, SOL)],
      },
    ],
  };
};

/* ───────────── §2.3 Dos rectas y una circunferencia (dilatación) ───────────── */

const rrc = (): Diagrama => {
  const V: Pt = [60, 390];
  const ar = 10, as = 66;
  const P = mas(V, dir(44), 230);
  const R = 32;
  const semi = (as - ar) / 2;
  const ub = dir((ar + as) / 2);
  const Vd = mas(V, ub, -R / Math.sin(semi * RAD));
  const S = rrP(Vd, ar, as, P);
  const ro1 = S.r1 - R, ro2 = S.r2 - R;
  return {
    label: "Circunferencias tangentes a dos rectas y a una circunferencia",
    pasos: [
      {
        texto: "Se buscan las circunferencias **tangentes a las rectas** $r$ y $s$ y **exteriores** a la circunferencia de centro $P$ y radio $R$.",
        items: [recta(V, mas(V, dir(ar), 600)), recta(V, mas(V, dir(as), 430)), txt(mas(V, dir(ar), 612), "r", TINTA, 16, "start"), txt(mas(V, dir(as), 444), "s", TINTA, 16), circulo(P, R), pt(P, "P", TINTA, -4, -40)],
      },
      {
        texto: "**Dilatación**: se reduce la circunferencia dada a su centro $P$ y, para compensar, las rectas se desplazan **hacia fuera** la misma distancia $R$: $r'$ y $s'$. Ahora el problema es el de **dos rectas y un punto**.",
        items: [fina(Vd, mas(Vd, dir(ar), 640), AUX), fina(Vd, mas(Vd, dir(as), 470), AUX), txt(mas(Vd, dir(ar), 652), "r'", AUX, 15, "start"), txt(mas(Vd, dir(as), 484), "s'", AUX, 15)],
      },
      {
        texto: "Se resuelve como antes: simétrico $Q$ respecto de la bisectriz, centro radical $C_r$ en $r'$ y puntos de tangencia con $r'$ a la distancia $\\sqrt K$.",
        items: [eje(Vd, mas(Vd, ub, 600)), fina(P, S.Cr), pt(S.Q, "Q", "gris", 12, 12), pt(S.Cr, "", "gris"), pt(S.T1, "", AUX), pt(S.T2, "", AUX), fina(S.T1, S.O1), fina(S.T2, S.O2)],
      },
      {
        texto: "Los centros $O_1$ y $O_2$ no cambian al **deshacer la dilatación**: a los radios hallados se les resta $R$. Las soluciones son tangentes a $r$, a $s$ y a la circunferencia dada.",
        items: [pt(S.O1, "O₁", SOL, -6, -10), pt(S.O2, "O₂", SOL, 8, -6), circulo(S.O1, ro1, SOL), circulo(S.O2, ro2, SOL), fina(S.O1, P), fina(S.O2, P)],
      },
    ],
  };
};

/* ───────────── §2.4 Dos puntos y una circunferencia ───────────── */

const ppc = (): Diagrama => {
  const C: Pt = [400, 250];
  const R = 95;
  const P: Pt = [150, 110], Q: Pt = [200, 250];
  const M = sobre(P, Q, 0.5);
  const um = perp(unit(P, Q));
  const s = um[0] > 0 ? 1 : -1; // la mediatriz, orientada hacia C
  const E = mas(M, um, s * 120);
  const rE = dist(E, P);
  const [A, B] = cortesCirc(E, rE, C, R);
  const Cr = corte(P, unit(P, Q), A, unit(A, B));
  const [T1, T2] = tangentes(Cr, C, R);
  const O1 = corte(C, unit(C, T1), M, um), O2 = corte(C, unit(C, T2), M, um);
  return {
    label: "Circunferencias que pasan por dos puntos y son tangentes a una circunferencia",
    pasos: [
      {
        texto: "Se buscan las circunferencias que **pasan por** $P$ y $Q$ y son **tangentes a la circunferencia** de centro $C$. Todas las que pasan por $P$ y $Q$ tienen el centro en la **mediatriz** de $PQ$ y su eje radical es la recta $PQ$.",
        items: [circulo(C, R), pt(C, "C", TINTA, 8, -6), pt(P, "P", TINTA, -16, -4), pt(Q, "Q", TINTA, -16, 6), eje(mas(M, um, -s * 80), mas(M, um, s * 330))],
      },
      {
        texto: "Una **circunferencia auxiliar** de centro $E$ que pase por $P$ y $Q$ corta a la dada en $A$ y $B$. La recta $AB$ es el eje radical de las dos.",
        items: [circulo(E, rE, AUX, 1.6), pt(E, "E", AUX, 8, -6), pt(A, "A", AUX, 8, -8), pt(B, "B", AUX, 8, 16), fina(sobre(A, B, -0.2), Cr), fina(sobre(P, Q, -0.3), Cr)],
      },
      {
        texto: "Los ejes $PQ$ y $AB$ se cortan en el **centro radical** $C_r$. Las tangentes desde $C_r$ a la circunferencia dada dan los puntos de tangencia $T_1$ y $T_2$: $C_rT^2 = C_rP \\cdot C_rQ$.",
        items: [pt(Cr, "Cᵣ", SOL, -8, 20), fina(Cr, T1), fina(Cr, T2), pt(T1, "T₁", SOL, -20, -4), pt(T2, "T₂", SOL, 8, 16)],
      },
      {
        texto: "Las rectas $CT_1$ y $CT_2$ cortan a la mediatriz en los centros $O_1$ y $O_2$. Dos soluciones.",
        items: [fina(C, O1), fina(C, O2), pt(O1, "O₁", SOL, -8, -10), pt(O2, "O₂", SOL, -24, 4), circulo(O1, dist(O1, P), SOL), circulo(O2, dist(O2, P), SOL)],
      },
    ],
  };
};

/* ───────────── §2.5 Circunferencia y recta conociendo el punto de tangencia en la circunferencia ───────────── */

export const CR_TC = (() => {
  const C: Pt = [400, 170];
  const R = 70;
  const y = 330;
  const Tc = mas(C, dir(200), R);
  const ur: Pt = [1, 0];
  const uc = unit(C, Tc);
  const Cr = corte(Tc, perp(uc), [0, y], ur);
  const k = dist(Cr, Tc);
  const T1: Pt = [Cr[0] - k, y], T2: Pt = [Cr[0] + k, y];
  const O1 = corte(C, uc, T1, [0, 1]), O2 = corte(C, uc, T2, [0, 1]);
  return { C, R, y, Tc, Cr, k, T1, T2, O1, O2 };
})();

const crTc = (): Diagrama => {
  const { C, R, y, Tc, Cr, T1, T2, O1, O2 } = CR_TC;
  return {
    label: "Circunferencias tangentes a una circunferencia en un punto y a una recta",
    pasos: [
      {
        texto: "Se buscan las circunferencias tangentes a la de centro $C$ **en el punto** $T_C$ y **tangentes a la recta** $r$. Sus centros están en la recta $CT_C$.",
        items: [recta([40, y], [600, y]), txt([606, y + 4], "r", TINTA, 16, "start"), circulo(C, R), pt(C, "C", TINTA, 8, -6), pt(Tc, "Tc", TINTA, -24, -2), fina(sobre(O1, O2, -0.12), sobre(O1, O2, 1.08))],
      },
      {
        texto: "Todas las circunferencias tangentes a la dada en $T_C$ tienen como eje radical la **tangente** $e$ en $T_C$. Corta a $r$ en el **centro radical** $C_r$.",
        items: [fina(sobre(Tc, Cr, -0.4), sobre(Tc, Cr, 1.1)), txt(sobre(Tc, Cr, -0.45), "e", "gris", 15), pt(Cr, "Cᵣ", SOL, -6, 20)],
      },
      {
        texto: "La potencia de $C_r$ vale $C_rT_C^2$: con centro $C_r$ y radio $C_rT_C$ se obtienen sobre $r$ los puntos de tangencia $T_1$ y $T_2$.",
        items: [{ t: "arc", c: Cr, r: CR_TC.k, a0: 0, a1: 180, col: "gris", w: F }, pt(T1, "T₁", SOL, -8, 20), pt(T2, "T₂", SOL, -6, 20)],
      },
      {
        texto: "Las perpendiculares a $r$ por $T_1$ y $T_2$ cortan a $CT_C$ en los centros $O_1$ y $O_2$.",
        items: [fina(T1, O1), fina(T2, O2), pt(O1, "O₁", SOL, -24, 2), pt(O2, "O₂", SOL, 8, -4), circulo(O1, dist(O1, T1), SOL), circulo(O2, dist(O2, T2), SOL)],
      },
    ],
  };
};

/* ───────────── §3.1 Circunferencia y recta conociendo el punto de tangencia en la recta (inversión) ───────────── */

const invCr = (): Diagrama => {
  const C: Pt = [380, 160];
  const R = 80;
  const y = 330;
  const T: Pt = [295, y];
  const M: Pt = [C[0], C[1] - R], N: Pt = [C[0], C[1] + R];
  const T1 = otroCorte(M, T, C, R, true);
  const T2 = otroCorte(N, T, C, R, false);
  const v: Pt = [0, 1];
  const O1 = corte(C, unit(C, T1), T, v), O2 = corte(C, unit(C, T2), T, v);
  return {
    label: "Tangentes a una circunferencia y a una recta en un punto, por inversión",
    pasos: [
      {
        texto: "Se buscan las circunferencias tangentes a la recta $r$ **en el punto** $T$ y a la circunferencia de centro $C$. La perpendicular a $r$ por $C$ corta a la circunferencia en $M$ y $N$.",
        items: [recta([40, y], [600, y]), txt([606, y + 4], "r", TINTA, 16, "start"), circulo(C, R), pt(C, "C", TINTA, 8, -6), pt(T, "T", TINTA, -14, 20), fina([C[0], M[1] - 30], [C[0], y]), pt(M, "M", "gris", 8, -8), pt(N, "N", "gris", 8, 16)],
      },
      {
        texto: "La **inversión positiva** de centro $M$ que deja fija una solución cambia $r$ por la circunferencia dada. El inverso de $T$ está alineado con $M$: la recta $MT$ da el punto de tangencia $T_1$.",
        items: [fina(M, T), pt(T1, "T₁", SOL, -22, -2)],
      },
      {
        texto: "El centro $O_1$ está en la recta $CT_1$ y en la perpendicular a $r$ por $T$.",
        items: [fina([T[0], y], [T[0], O1[1] - 20]), fina(C, O1), pt(O1, "O₁", SOL, -24, 0), circulo(O1, dist(O1, T), SOL)],
      },
      {
        texto: "Con la **inversión negativa** de centro $N$ se obtiene la otra: $NT$ corta a la circunferencia en $T_2$ y $CT_2$ da el centro $O_2$.",
        items: [fina(N, T), pt(T2, "T₂", SOL, 16, 6), fina(C, O2), pt(O2, "O₂", SOL, -24, 4), circulo(O2, dist(O2, T), SOL)],
      },
    ],
  };
};

/* ───────────── §3.3 Dos rectas y un punto (inversión / homotecia) ───────────── */

const invRrp = (): Diagrama => {
  const V: Pt = [60, 380];
  const ar = 10, as = 60;
  const ub = dir((ar + as) / 2);
  const P = mas(V, dir(39), 270);
  const E = mas(V, ub, 95);
  const rE = 95 * Math.sin(((as - ar) / 2) * RAD);
  const P1 = otroCorte(V, P, E, rE, false), P2 = otroCorte(V, P, E, rE, true);
  const O1 = corte(P, unit(E, P1), V, ub), O2 = corte(P, unit(E, P2), V, ub);
  const r1 = dist(O1, P), r2 = dist(O2, P);
  return {
    label: "Tangentes a dos rectas por un punto, por inversión",
    pasos: [
      {
        texto: "Otra vez las circunferencias tangentes a $r$ y $s$ que pasan por $P$. Se dibuja **cualquier** circunferencia de centro $E$ en la bisectriz, tangente a las dos rectas.",
        items: [recta(V, mas(V, dir(ar), 600)), recta(V, mas(V, dir(as), 430)), txt(mas(V, dir(ar), 612), "r", TINTA, 16, "start"), txt(mas(V, dir(as), 444), "s", TINTA, 16), pt(V, "M", TINTA, -16, 4), pt(P, "P", TINTA, 8, -8), eje(V, mas(V, ub, 560)), circulo(E, rE, AUX, 1.8), pt(E, "E", AUX, 12, 18)],
      },
      {
        texto: "Todas las tangentes a $r$ y $s$ se corresponden con ella en inversiones (y homotecias) de centro $M$. La recta $MP$ la corta en $P_1$ y $P_2$, que corresponden a $P$.",
        items: [fina(V, mas(V, unit(V, P), dist(V, P) + 30)), pt(P1, "P₁", AUX, -22, -2), pt(P2, "P₂", AUX, -6, -12), fina(E, P1, AUX), fina(E, P2, AUX)],
      },
      {
        texto: "Las **paralelas** por $P$ a $EP_1$ y a $EP_2$ cortan a la bisectriz en los centros $O_1$ y $O_2$.",
        items: [fina(O1, P), fina(O2, P), pt(O1, "O₁", SOL, 4, 20), pt(O2, "O₂", SOL, 12, 14), circulo(O1, r1, SOL), circulo(O2, r2, SOL)],
      },
    ],
  };
};

/* ───────────── §3.4 Dos circunferencias conociendo el punto de tangencia en una ───────────── */

const invCc = (): Diagrama => {
  const C1: Pt = [200, 200], r1 = 32;
  const C2: Pt = [440, 180], r2 = 76;
  const Tc = mas(C1, dir(340), r1);
  const u = unit(C1, Tc);
  /* centro O = Tc + ρ·u (ρ > 0, tangente exterior en Tc); tangente a C2 exterior (|OC2| = ρ + r2) o interior (|OC2| = ρ − r2) */
  const resuelve = (signo: 1 | -1) => {
    const w: Pt = [Tc[0] - C2[0], Tc[1] - C2[1]];
    // |w + ρu|² = (ρ + signo·r2)²  →  |w|² + 2ρ(w·u) = r2² + 2ρ·signo·r2
    const rho = (r2 * r2 - (w[0] * w[0] + w[1] * w[1])) / (2 * ((w[0] * u[0] + w[1] * u[1]) - signo * r2));
    const O = mas(Tc, u, rho);
    const T = signo === 1 ? mas(C2, unit(C2, O), r2) : mas(C2, unit(O, C2), r2);
    return { rho, O, T };
  };
  const S1 = resuelve(1), S2 = resuelve(-1);
  const M: Pt = [(r2 * C1[0] - r1 * C2[0]) / (r2 - r1), (r2 * C1[1] - r1 * C2[1]) / (r2 - r1)];
  const N: Pt = [(r2 * C1[0] + r1 * C2[0]) / (r1 + r2), (r2 * C1[1] + r1 * C2[1]) / (r1 + r2)];
  const S2T = S2.rho > 0 ? S2 : S1;
  return {
    label: "Tangentes a dos circunferencias en un punto de una de ellas, por inversión",
    pasos: [
      {
        texto: "Se buscan las circunferencias tangentes a la de centro $C_1$ **en el punto** $T_C$ y a la de centro $C_2$. Sus centros están en la recta $C_1T_C$.",
        items: [circulo(C1, r1), circulo(C2, r2), pt(C1, "C₁", TINTA, -30, -8), pt(C2, "C₂", TINTA, 8, -6), pt(Tc, "Tc", TINTA, -34, 6), fina(C1, mas(Tc, u, Math.max(S1.rho, S2T.rho) + 20))],
      },
      {
        texto: "La **inversión positiva** de centro $M$, centro de homotecia directa de las dos circunferencias, cambia una por otra y deja fija una solución. La recta $MT_C$ da en la segunda el punto de tangencia $T_1$; $C_2T_1$ corta a $C_1T_C$ en el centro $O_1$.",
        items: [fina(M, C2), pt(M, "M", "gris", -6, -10), fina(M, S1.T), pt(S1.T, "T₁", SOL, 6, 22), fina(C2, S1.O), pt(S1.O, "O₁", SOL, -4, 22), circulo(S1.O, S1.rho, SOL)],
      },
      {
        texto: "Con la **inversión negativa** de centro $N$ (centro de homotecia inversa) se obtiene la otra solución, que **envuelve** a la circunferencia $C_2$.",
        items: [pt(N, "N", "gris", -4, -12), fina(Tc, S2T.T), pt(S2T.T, "T₂", SOL, 8, -6), fina(C2, S2T.O), pt(S2T.O, "O₂", SOL, 10, 8), circulo(S2T.O, Math.abs(S2T.rho), SOL)],
      },
    ],
  };
};

export const DIAGRAMAS_DT2_TANGENCIAS: Record<string, Diagrama> = {
  "d2-t5-rrp": rrp(),
  "d2-t5-rrc": rrc(),
  "d2-t5-ppc": ppc(),
  "d2-t5-cr-tc": crTc(),
  "d2-t5-inv-cr": invCr(),
  "d2-t5-inv-rrp": invRrp(),
  "d2-t5-inv-cc": invCc(),
};

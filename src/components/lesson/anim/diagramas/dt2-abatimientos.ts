import { arc, lin, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";
import { C_H, N, h, ltDibujo, o, pH, pV, refD, rot, sH, sV, t1, trazasDibujo, v, type P3, type Plano } from "./diedrico-modelo";

/**
 * Dibujo Técnico 2º Bachillerato, tema 10 del libro (Donostiarra): sistema diédrico III. Abatimiento de la traza
 * vertical y de una circunferencia, cambio de plano y giro para hacer proyectante un plano, y ángulos (de dos rectas y
 * de un plano con el horizontal). Sobre el dibujo de `diedrico-modelo.ts`; lo pedido, en rojo.
 */

const AUX: Color = "gris";
const RES: Color = "rojo";
const DS = 1.15;

const d2 = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const u2 = (a: Pt, b: Pt): Pt => { const d = d2(a, b); return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
const en2 = (p: Pt, u: Pt, t: number): Pt => [p[0] + t * u[0], p[1] + t * u[1]];
const perp2 = (u: Pt): Pt => [-u[1], u[0]];
/** Pie de la perpendicular desde p a la recta (a, u). */
const pie2 = (p: Pt, a: Pt, u: Pt): Pt => en2(a, u, (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]);
const ang = (c: Pt, p: Pt) => (Math.atan2(-(p[1] - c[1]), p[0] - c[0]) * 180) / Math.PI;
/** Arco de centro c entre las direcciones de a y b (por el lado corto). */
function arcoAng(c: Pt, r: number, a: Pt, b: Pt, col: Color = RES, w = 2): Item {
  let a0 = ang(c, a), a1 = ang(c, b);
  if (a1 < a0) [a0, a1] = [a1, a0];
  if (a1 - a0 > 180) [a0, a1] = [a1, a0 + 360];
  return arc(c, r, a0, a1, col, w);
}
const recto = (p: Pt, a: Pt, b: Pt, c: Color = AUX, t = 9): Item => {
  const ua = u2(p, a), ub = u2(p, b);
  return lin([en2(p, ua, t), [p[0] + t * (ua[0] + ub[0]), p[1] + t * (ua[1] + ub[1])], en2(p, ub, t)], c, false, 1.6);
};
const AL: Plano = { n: 40, a: 1.1, b: 0.9 };

/* ───────────── Abatimiento de la traza vertical de un plano ───────────── */

const abatimientoTraza = (): Diagrama => {
  const A: P3 = [AL.n + AL.b * 120, 0, 120];
  const Nd = o(N(AL));
  const ua = u2(Nd, h(t1(AL, 100)));
  const Ap = o(A);
  const M = pie2(Ap, Nd, ua);
  const r = d2(Nd, v(A));
  const uu = u2(Ap, M);
  const A0 = en2(M, uu, Math.sqrt(r * r - d2(M, Nd) ** 2));
  return {
    label: "Abatimiento de la traza vertical de un plano sobre el horizontal",
    pasos: [
      {
        texto: "Se abate el plano $\\alpha$ sobre el horizontal. La **charnela** es la traza $\\alpha_1$: sus puntos no se mueven, y tampoco $N$. Para abatir $\\alpha_2$ basta con abatir **uno de sus puntos**, $A$.",
        items: [...ltDibujo(), ...trazasDibujo(AL, 130, 150), refD(A), pV(A, "A″", -18, -4), pH(A, "A′", 8, 18)],
      },
      {
        texto: "Por $A'$ se traza la perpendicular a la charnela, que la corta en $M$: por ella se moverá $A$ al abatirse.",
        items: [seg(Ap, en2(M, uu, d2(M, A0) + 20), AUX, false, 1.4), pt(M, "M", AUX, 8, -6), recto(M, Ap, h(t1(AL, 100)))],
      },
      {
        texto: "Como $A$ y $N$ están en el plano vertical, $NA''$ es su distancia **en verdadera magnitud**. Con centro $N$ y ese radio se corta la perpendicular: $(A)_0$.",
        items: [arcoAng(Nd, r, v(A), A0, AUX, 1.2), pt(A0, "(A)₀", RES, -30, 8)],
      },
      {
        texto: "La recta $N(A)_0$ es la traza vertical abatida $(\\alpha_2)_0$. El ángulo $B$ entre $\\alpha_1$ y $(\\alpha_2)_0$ es el ángulo **real** que forman las trazas en el espacio.",
        items: [seg(Nd, en2(Nd, u2(Nd, A0), r + 30), RES, false, 3), txt(en2(Nd, u2(Nd, A0), r + 46), "(α₂)₀", RES, 16), arcoAng(Nd, 34, h(t1(AL, 100)), A0), txt(en2(Nd, u2([0, 0], [ua[0] + u2(Nd, A0)[0], ua[1] + u2(Nd, A0)[1]]), 50), "B", RES, 16)],
      },
    ],
  };
};

/* ───────────── Proyección de una circunferencia de un plano oblicuo ───────────── */

const circunferencia = (): Diagrama => {
  const Nd = o(N(AL));
  const ua = u2(Nd, h(t1(AL, 100)));
  const un = perp2(ua); // hacia el lado contrario de la L.T.
  const lado = un[1] > 0 ? un : ([-un[0], -un[1]] as Pt);
  const cosF = AL.b / Math.sqrt(1 + AL.a * AL.a + AL.b * AL.b);
  const R = 50, D = 100, s = 150;
  const F = en2(Nd, ua, s);
  const O0 = en2(F, lado, D);
  const Op = en2(F, lado, -D * cosF);
  const A0 = en2(O0, ua, -R), B0 = en2(O0, ua, R), C0 = en2(O0, lado, R), D0 = en2(O0, lado, -R);
  const Ap = en2(Op, ua, -R), Bp = en2(Op, ua, R), Cp = en2(Op, lado, -R * cosF), Dp = en2(Op, lado, R * cosF);
  const elipse = Array.from({ length: 73 }, (_, i) => { const t = (i / 72) * 2 * Math.PI; return [Op[0] + R * Math.cos(t) * ua[0] - R * cosF * Math.sin(t) * lado[0], Op[1] + R * Math.cos(t) * ua[1] - R * cosF * Math.sin(t) * lado[1]] as Pt; });
  return {
    label: "Proyección horizontal de una circunferencia contenida en un plano oblicuo",
    pasos: [
      {
        texto: "Una circunferencia de radio $R$ está en el plano $\\alpha$. Se dibuja **abatida**, en verdadera forma: centro $(O)_0$ y radio $R$.",
        items: [...ltDibujo(), ...trazasDibujo(AL, 150, 150), { t: "circ", c: O0, r: R, col: AUX, f: 0, w: 2 }, pt(O0, "(O)₀", AUX, 8, 14)],
      },
      {
        texto: "Proyección y abatimiento son **afines**: eje $\\alpha_1$ y dirección perpendicular a él. El centro se desabate a $O'$.",
        items: [seg(O0, Op, AUX, true, 1.2), pt(Op, "O′", C_H, 10, -4)],
      },
      {
        texto: "El diámetro paralelo a la charnela, $A_0B_0$, se proyecta **en verdadera magnitud**: es el **eje mayor** $A'B'$ de la elipse.",
        items: [seg(A0, B0, AUX, false, 1.4), seg(Ap, Bp, C_H, false, 2.4), seg(A0, Ap, AUX, true, 1), seg(B0, Bp, AUX, true, 1), pt(Ap, "A′", C_H, -16, -4), pt(Bp, "B′", C_H, 8, 12)],
      },
      {
        texto: "El diámetro perpendicular, $C_0D_0$, se acorta por la afinidad: es el **eje menor** $C'D'$. Con los dos ejes se traza la elipse, proyección horizontal de la circunferencia. (La vertical se halla igual, con horizontales del plano.)",
        items: [seg(C0, D0, AUX, false, 1.4), seg(Cp, Dp, C_H, false, 2.4), pt(Cp, "C′", C_H, 8, -4), pt(Dp, "D′", C_H, 8, 10), lin(elipse, RES, false, 2.8)],
      },
    ],
  };
};

/* ───────────── Cambio de plano: plano oblicuo a proyectante ───────────── */

const cambioProyectante = (): Diagrama => {
  const A: Plano = { n: 60, a: 1.2, b: 1.0 };
  const K = h(t1(A, 70));
  const ua = u2(o(N(A)), h(t1(A, 100)));
  const ul = perp2(ua);
  const P: P3 = [A.n + A.b * 100, 0, 100];
  const Pp = o(P);
  const F = pie2(Pp, K, ul);
  const P1 = en2(F, u2(Pp, F), DS * P[2]);
  const L0 = en2(K, ul, -170), L1 = en2(K, ul, 120);
  return {
    label: "Cambio de plano vertical: un plano oblicuo pasa a ser proyectante",
    pasos: [
      {
        texto: "Para que $\\alpha$ sea **proyectante vertical**, el nuevo plano vertical tiene que ser perpendicular a $\\alpha$: se elige la nueva L.T. **perpendicular a $\\alpha_1$**, que no cambia.",
        items: [...ltDibujo(), ...trazasDibujo(A, 140, 150), seg(L0, L1, "blanco", false, 2.2), seg(en2(L1, ul, -18), en2(en2(L1, ul, -18), perp2(ul), 8), "blanco", false, 3), seg(en2(L1, ul, -18), en2(en2(L1, ul, -18), perp2(ul), -8), "blanco", false, 3), txt(en2(L1, ul, 14), "L.T.₁", "blanco", 14)],
      },
      {
        texto: "Se cambia un punto de $\\alpha_2$: $P$ ($P''$ en $\\alpha_2$, $P'$ en la L.T.). Por $P'$ se traza la perpendicular a la nueva L.T. y se lleva la **cota** de $P$: $P_1''$.",
        items: [refD(P), pV(P, "P″", -18, -4), pH(P, "P′", 8, 18), seg(Pp, P1, AUX, true, 1.3), pt(P1, "P₁″", RES, 10, -4)],
      },
      {
        texto: "La nueva traza vertical $\\alpha_2'$ pasa por $P_1''$ y por el punto $K$ donde $\\alpha_1$ corta a la nueva L.T. El plano se ve **de canto**: todo lo que contiene se proyecta sobre $\\alpha_2'$.",
        items: [pt(K, "K", "blanco", -18, 4), seg(K, en2(K, u2(K, P1), d2(K, P1) + 40), RES, false, 3.2), txt(en2(K, u2(K, P1), d2(K, P1) + 54), "α₂′", RES, 16)],
      },
    ],
  };
};

/* ───────────── Giro: plano oblicuo a proyectante ───────────── */

const giroProyectante = (): Diagrama => {
  const e: P3 = [130, 20, 0];
  const coP = (e[0] - AL.n - AL.a * e[1]) / AL.b;
  const P: P3 = [e[0], e[1], coP];
  const ep = h(e);
  const Nd = o(N(AL));
  const ua = u2(Nd, h(t1(AL, 100)));
  const T = pie2(ep, Nd, ua);
  const rho = d2(ep, T);
  const T1: Pt = [ep[0] + rho, ep[1]];
  const N1: Pt = [T1[0], o(N(AL))[1]];
  return {
    label: "Giro de un plano oblicuo hasta hacerlo proyectante vertical",
    pasos: [
      {
        texto: "Se gira $\\alpha$ alrededor de un **eje vertical** $e$. El punto $P$ donde el eje corta al plano no se mueve; se halla con una horizontal del plano.",
        items: [...ltDibujo(), ...trazasDibujo(AL, 150, 150), pt(ep, "e′", "blanco", -16, 4), seg(o(P), v([P[0], 0, 175]), AUX, "8 4 2 4", 1.4), txt(v([P[0], 0, 180]), "e″", AUX, 15), pV(P, "P″", -18, -4)],
      },
      {
        texto: "El radio de giro de $\\alpha_1$ es la perpendicular $e'T$ a la traza. Se gira $T$ hasta que $e'T_1$ sea **paralelo a la L.T.**",
        items: [seg(ep, T, AUX, false, 1.4), pt(T, "T", AUX, 6, 14), recto(T, ep, h(t1(AL, 100))), arcoAng(ep, rho, T, T1, AUX, 1.2), seg(ep, T1, AUX, false, 1.4), pt(T1, "T₁", RES, 8, 14)],
      },
      {
        texto: "La traza girada $\\alpha_1'$ es perpendicular a $e'T_1$ por $T_1$: **perpendicular a la L.T.** Corta a la L.T. en $N_1$, y $\\alpha_2'$ une $N_1$ con $P''$, que no se ha movido. El plano ya es **proyectante vertical**.",
        items: [seg(N1, [T1[0], T1[1] + 70], RES, false, 3.2), pt(N1, "N₁", RES, 10, -8), seg(N1, en2(N1, u2(N1, v(P)), d2(N1, v(P)) + 50), RES, false, 3.2), txt([T1[0] + 10, T1[1] + 60], "α₁′", RES, 16, "start"), txt(en2(N1, u2(N1, v(P)), d2(N1, v(P)) + 64), "α₂′", RES, 16)],
      },
    ],
  };
};

/* ───────────── Ángulo de dos rectas ───────────── */

const anguloRectas = (): Diagrama => {
  const M: P3 = [150, 55, 95];
  const H: P3 = [70, 135, 0], H1: P3 = [235, 125, 0];
  const Mp = h(M), Hp = h(H), H1p = h(H1);
  const uc = u2(Hp, H1p);
  const F = pie2(Mp, Hp, uc);
  const D = Math.sqrt(d2(Mp, F) ** 2 + (DS * M[2]) ** 2);
  const M0 = en2(F, u2(Mp, F), D);
  const Tri = en2(Mp, uc, DS * M[2]);
  return {
    label: "Ángulo de dos rectas que se cortan",
    pasos: [
      {
        texto: "Las rectas $r$ y $s$ se cortan en $M$. Determinan un plano; abatiéndolo se ve el ángulo en verdadera magnitud. Sus trazas horizontales $H$ y $H_1$ definen la traza $\\alpha_1$ del plano, que será la **charnela**.",
        items: [...ltDibujo(), sH(M, H, false, 2.4, "blanco"), sH(M, H1, false, 2.4, "blanco"), sV(M, [H[0], 0, 0], false, 2.4, "blanco"), sV(M, [H1[0], 0, 0], false, 2.4, "blanco"), refD(M), pH(M, "M′", 0, -12), pV(M, "M″", 10, -6), pH(H, "H′", -18, 6), pH(H1, "H₁′", 8, 10), seg(en2(Hp, uc, -30), en2(H1p, uc, 30), C_H, false, 2.2), rot(en2(H1p, uc, 30), "α₁", C_H, 14, 4)],
      },
      {
        texto: "Se abate $M$: perpendicular a la charnela por $M'$ y triángulo con la **cota** de $M$; la hipotenusa es el radio de abatimiento. Se obtiene $(M)_0$.",
        items: [seg(Mp, M0, AUX, false, 1.3), pt(F, "", AUX), seg(Mp, Tri, AUX, false, 1.3), seg(F, Tri, AUX, false, 1.3), recto(Mp, F, Tri), arcoAng(F, D, Tri, M0, AUX, 1.2), pt(M0, "(M)₀", RES, -8, 22)],
      },
      {
        texto: "$H'$ y $H_1'$ son dobles (están en la charnela). Las rectas $(M)_0H'$ y $(M)_0H_1'$ son las abatidas: el ángulo entre ellas es el **ángulo de $r$ y $s$** en verdadera magnitud.",
        items: [seg(M0, Hp, RES, false, 2.8), seg(M0, H1p, RES, false, 2.8), arcoAng(M0, 34, Hp, H1p)],
      },
    ],
  };
};

/* ───────────── Ángulo de un plano con el horizontal ───────────── */

const anguloPlanoH = (): Diagrama => {
  const xV = 150;
  const V: P3 = [xV, 0, (xV - AL.n) / AL.b];
  const Nd = o(N(AL));
  const ua = u2(Nd, h(t1(AL, 100)));
  const Vp = o(V);
  const Hp = pie2(Vp, Nd, ua);
  const V0 = en2(Vp, ua, DS * V[2]);
  return {
    label: "Ángulo de un plano con el plano horizontal",
    pasos: [
      {
        texto: "El ángulo de $\\alpha$ con el horizontal es el que forma con él su **línea de máxima pendiente**: $r' \\perp \\alpha_1$. Se toma $V'$ en la L.T. y se baja la perpendicular a $\\alpha_1$: $H'$.",
        items: [...ltDibujo(), ...trazasDibujo(AL, 140, 160), pt(Vp, "V′", C_H, 8, 18), seg(Vp, Hp, "blanco", false, 2.6), recto(Hp, Vp, h(t1(AL, 120))), pt(Hp, "H′", C_H, -18, 6), seg(Vp, v(V), AUX, true, 1.3), pV(V, "V″", 10, -4), seg(v(V), [Hp[0], Nd[1]], "blanco", false, 2.2)],
      },
      {
        texto: "Se abate el triángulo $V'V''H'$ sobre el horizontal, girando alrededor de $r'$: en $V'$, perpendicular a $r'$, se lleva la **cota** $V'V''$: $V_0$.",
        items: [seg(Vp, V0, AUX, false, 1.4), recto(Vp, Hp, V0), arcoAng(Vp, DS * V[2], v(V), V0, AUX, 1.1), pt(V0, "V₀", RES, 8, 4)],
      },
      {
        texto: "El ángulo $A$ en $H'$ entre $r'$ y $H'V_0$ es el **ángulo del plano con el horizontal**. Con la l.m.i. y el plano vertical se halla, igual, el ángulo con el vertical.",
        items: [seg(Hp, V0, RES, false, 3), arcoAng(Hp, 30, Vp, V0), txt(en2(Hp, u2([0, 0], [u2(Hp, Vp)[0] + u2(Hp, V0)[0], u2(Hp, Vp)[1] + u2(Hp, V0)[1]]), 46), "A", RES, 17)],
      },
    ],
  };
};

export const DIAGRAMAS_DT2_ABATIMIENTOS: Record<string, Diagrama> = {
  "d2-t10-abatimiento-traza": abatimientoTraza(),
  "d2-t10-circunferencia": circunferencia(),
  "d2-t10-cambio-proyectante": cambioProyectante(),
  "d2-t10-giro-proyectante": giroProyectante(),
  "d2-t10-angulo-rectas": anguloRectas(),
  "d2-t10-angulo-plano-h": anguloPlanoH(),
};


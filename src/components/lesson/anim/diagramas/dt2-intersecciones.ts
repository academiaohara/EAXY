import { arc, poli, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";
import {
  C_E, C_H, C_V, N, S, escena, h, ltDibujo, mix, o, pE, pH, pV, planoEspacio, refD, rot, sE, sH, sV, t1, t2, trazasDibujo, trazasEspacio, v,
  type P3, type Plano,
} from "./diedrico-modelo";

/**
 * Dibujo Técnico 2º Bachillerato, tema 8 del libro (Donostiarra): sistema diédrico I, intersección de planos y de recta
 * con plano. Cada dibujo sale del mismo modelo del espacio que los del tema 12 de 1.º (`diedrico-modelo.ts`): la vista
 * en el espacio a la izquierda y el dibujo a la derecha. Pocos elementos por paso; la intersección, en rojo.
 */

const AUX: Color = "gris";
const RES: Color = "rojo";

/** Punto del plano oblicuo `pl` con alejamiento `al` y cota `co`. */
const en = (pl: Plano, al: number, co: number): P3 => [pl.n + pl.a * al + pl.b * co, al, co];
/** Traza horizontal (H) y vertical (V) de la intersección de dos planos dados por x = n + a·alejamiento + b·cota. */
function interseccion(A: Plano, B: Plano): { H: P3; V: P3 } {
  const al = (B.n - A.n) / (A.a - B.a);
  const co = (B.n - A.n) / (A.b - B.b);
  return { H: en(A, al, 0), V: en(A, 0, co) };
}
/** Recta i (intersección) en el dibujo, prolongada un poco. */
const rectaD = (a: P3, b: P3, ext = 0.12, w = 3.4): Item[] => [sH(mix(a, b, -ext), mix(a, b, 1 + ext), false, w, RES), sV(mix(a, b, -ext), mix(a, b, 1 + ext), false, w, RES)];

/* ───────────── Método general y dos planos oblicuos ───────────── */

const metodo = (): Diagrama => {
  const A: Plano = { n: 10, a: 1.2, b: 0.6 };
  const B: Plano = { n: 250, a: -0.6, b: -1.2 };
  const { H, V } = interseccion(A, B);
  return {
    label: "Intersección de dos planos oblicuos",
    pasos: [
      {
        texto: "La intersección de dos planos es una **recta**: basta con hallar **dos de sus puntos**. Método general: se cortan los dos planos con un tercero; las dos rectas que salen se cortan en un punto de la intersección.",
        items: [...escena(), planoEspacio(A, 150, 160), planoEspacio(B, 150, 160, "morado", 0.12), ...trazasEspacio(A, 150, 160), ...trazasEspacio(B, 150, 160, "β")],
      },
      {
        texto: "Los planos auxiliares más cómodos son **los de proyección**. El plano horizontal corta a $\\alpha$ y a $\\beta$ según sus trazas $\\alpha_1$ y $\\beta_1$, que se cortan en $H$.",
        items: [pE(H, "H", 6, 22, RES), ...trazasDibujo(A, 185, 160, "α", false), ...trazasDibujo(B, 185, 160, "β", false), pH(H, "H′", 12, 20, RES), refD(H), pV(H, "H″", 10, -8, RES)],
      },
      {
        texto: "Con el plano vertical: $\\alpha_2$ y $\\beta_2$ se cortan en $V$. **$H$ y $V$ son las trazas de la recta intersección.**",
        items: [pE(V, "V", 12, -8, RES), pV(V, "V″", 12, -8, RES), refD(V), pH(V, "V′", -14, 20, RES)],
      },
      {
        texto: "Se unen: $i'$ pasa por $H'$ y $V'$; $i''$, por $H''$ y $V''$. Regla práctica: **se cortan las trazas del mismo nombre**.",
        items: [sE(H, V, RES, false, 3.6), rot(S(mix(H, V, 0.5)), "i", RES, 14, 0), ...rectaD(H, V), rot(h(mix(H, V, 0.5)), "i′", RES, 14, 8), rot(v(mix(H, V, 0.5)), "i″", RES, 14, 0)],
      },
    ],
  };
};

/* ───────────── Proyectante horizontal con proyectante vertical ───────────── */

const proyectantes = (): Diagrama => {
  const B: Plano = { n: 60, a: 1.2, b: 0 }; // proyectante horizontal
  const A: Plano = { n: 210, a: 0, b: -1 }; // proyectante vertical
  const { H, V } = interseccion(A, B);
  return {
    label: "Intersección de un plano proyectante horizontal y otro proyectante vertical",
    pasos: [
      {
        texto: "$\\beta$ es proyectante horizontal ($\\beta_2$ perpendicular a la L.T.) y $\\alpha$, proyectante vertical ($\\alpha_1$ perpendicular a la L.T.).",
        items: [...escena(), ...trazasDibujo(B, 150, 185, "β", false), ...trazasDibujo(A, 140, 165, "α", false)],
      },
      {
        texto: "La recta $i$ está en $\\beta$: su proyección horizontal cae **sobre $\\beta_1$**. Y está en $\\alpha$: su proyección vertical cae **sobre $\\alpha_2$**. No hay que construir nada.",
        items: [sH(V, H, false, 3.4, RES), sV(V, H, false, 3.4, RES), pH(H, "H′", 12, 20, RES), pV(V, "V″", -18, -6, RES), refD(H), refD(V), pV(H, "H″", 10, -8, RES), pH(V, "V′", -14, 20, RES), rot(h(mix(H, V, 0.4)), "i′", RES, 14, 8), rot(v(mix(H, V, 0.5)), "i″", RES, 14, -4)],
      },
      {
        texto: "En el espacio, la pared $\\beta$ y el plano $\\alpha$, que baja hacia delante, se cortan en esa recta $HV$.",
        items: [poli([S(N(B)), S(t1(B, 130)), S([t1(B, 130)[0], 130, 170]), S([60, 0, 170])], C_E, 0.12), poli([S(N(A)), S(t1(A, 140)), S(t2(A, 170))], "morado", 0.12), sE(H, V, RES, false, 3.6), pE(H, "H", 6, 22, RES), pE(V, "V", 12, -8, RES)],
      },
    ],
  };
};

/* ───────────── Oblicuo con horizontal ───────────── */

const conHorizontal = (): Diagrama => {
  const B: Plano = { n: 40, a: 1.0, b: 0.8 };
  const k = 90;
  const V = en(B, 0, k);
  const fin = en(B, 125, k);
  return {
    label: "Intersección de un plano oblicuo con un plano horizontal",
    pasos: [
      {
        texto: "Un plano **horizontal** $\\alpha$ de cota $k$ solo tiene traza vertical, $\\alpha_2$, paralela a la L.T.",
        items: [...escena(), planoEspacio(B, 130, 170), ...trazasEspacio(B, 130, 170, "β"), poli([S([0, 0, k]), S([260, 0, k]), S([260, 140, k]), S([0, 140, k])], "morado", 0.12), ...trazasDibujo(B, 130, 170, "β", false), sV([-10, 0, k], [270, 0, k], false, 3.4), rot(v([270, 0, k]), "α₂", C_V, 18, 4)],
      },
      {
        texto: "Lo corta según una **horizontal** del plano $\\beta$: $i''$ coincide con $\\alpha_2$, y su traza vertical $V''$ es el corte de $\\alpha_2$ con $\\beta_2$.",
        items: [pV(V, "V″", -16, -8, RES), pE(V, "V", -14, -8, RES), refD(V), pH(V, "V′", -14, 20, RES)],
      },
      {
        texto: "$i'$ pasa por $V'$ **paralela a $\\beta_1$**: las trazas $\\alpha_1$ (impropia) y $\\beta_1$ se cortan en el infinito.",
        items: [sE(V, fin, RES, false, 3.6), sH(V, fin, false, 3.4, RES), rot(h(fin), "i′", RES, 14, 4), rot(v(fin), "i″", RES, 14, -8)],
      },
    ],
  };
};

/* ───────────── Oblicuo con plano de perfil ───────────── */

const conPerfil = (): Diagrama => {
  const A: Plano = { n: 30, a: 0.9, b: 0.8 };
  const xp = 150;
  const H = en(A, (xp - A.n) / A.a, 0), V = en(A, 0, (xp - A.n) / A.b);
  /* tercera proyección: perfil a la derecha de la L.T., con el alejamiento hacia la derecha desde xp + 70 */
  const xq = xp + 75;
  const P3d = (p: P3): Pt => [v([xq + p[1], 0, 0])[0], v(p)[1]];
  return {
    label: "Intersección de un plano oblicuo con un plano de perfil",
    pasos: [
      {
        texto: "El plano $\\beta$ es **de perfil**: sus dos trazas están en una misma perpendicular a la L.T.",
        items: [...escena(), planoEspacio(A, 165, 185), ...trazasEspacio(A, 165, 185), poli([S([xp, 0, 0]), S([xp, 150, 0]), S([xp, 150, 175]), S([xp, 0, 175])], "morado", 0.12), ...trazasDibujo(A, 165, 185, "α", false), sH([xp, 0, 0], [xp, 150, 0], false, 3), sV([xp, 0, 0], [xp, 0, 175], false, 3), rot(h([xp, 150, 0]), "β₁", C_H, -16, 10), rot(v([xp, 0, 175]), "β₂", C_V, -16, 0)],
      },
      {
        texto: "La intersección es una **recta de perfil** $i$, con trazas $H$ ($\\alpha_1 \\cap \\beta_1$) y $V$ ($\\alpha_2 \\cap \\beta_2$). Sus dos proyecciones **coinciden con las trazas de $\\beta$**.",
        items: [sE(H, V, RES, false, 3.6), pE(H, "H", 6, 22, RES), pE(V, "V", 12, -6, RES), pH(H, "H′", 12, 18, RES), pV(V, "V″", 12, -6, RES), pH(V, "V′", 12, -10, RES), pV(H, "H″", 12, 18, RES)],
      },
      {
        texto: "Como una recta de perfil no queda clara con dos proyecciones, se lleva a una **tercera proyección**: el alejamiento de $H$ se gira hasta la L.T. y la recta $i'''$ une $H'''$ con $V'''$.",
        items: [arc(o([xq, 0, 0]), 1.15 * H[1], -90, 0, AUX, 1.2), seg(h(H), [v([xq, 0, 0])[0], h(H)[1]], AUX, true, 1.2), seg(P3d(V), [v([xq, 0, 0])[0], v(V)[1]], AUX, true, 1.2), seg(v([xq, 0, 0]), v([xq, 0, 175]), AUX, false, 1.4), seg(P3d(H), P3d(V), RES, false, 3.4), pt(P3d(H), "H‴", RES, 6, 18), pt(P3d(V), "V‴", RES, 8, -6), txt([P3d(mix(H, V, 0.5))[0] + 16, P3d(mix(H, V, 0.5))[1]], "i‴", RES, 17)],
      },
    ],
  };
};

/* ───────────── Dos planos paralelos a la L.T. ───────────── */

const paralelosLT = (): Diagrama => {
  const aA = 120, cA = 60; // α: traza horizontal de alejamiento 120 y vertical de cota 60
  const aB = 40, cB = 150;
  /* en el perfil: co = cA(1 − al/aA) y co = cB(1 − al/aB) */
  const al = (cB - cA) / (cB / aB - cA / aA);
  const co = cA * (1 - al / aA);
  const xq = 170;
  const Q = (al2: number, co2: number): Pt => [v([xq + al2, 0, 0])[0], v([0, 0, co2])[1]];
  const x0 = -10, x1 = xq - 15;
  return {
    label: "Intersección de dos planos paralelos a la L.T.",
    pasos: [
      {
        texto: "Los planos $\\alpha$ y $\\beta$ son **paralelos a la L.T.**: sus trazas son paralelas a ella y no se cortan. La intersección también es paralela a la L.T.; falta saber a qué cota y alejamiento.",
        items: [...ltDibujo(), sV([x0, 0, cA], [x1, 0, cA], false, 3), sH([x0, aA, 0], [x1, aA, 0], false, 3), sV([x0, 0, cB], [x1, 0, cB], false, 3, "morado"), sH([x0, aB, 0], [x1, aB, 0], false, 3, "morado"), rot(v([x0, 0, cA]), "α₂", C_V, -18, 4), rot(h([x0, aA, 0]), "α₁", C_H, -18, 4), rot(v([x0, 0, cB]), "β₂", "morado", -18, 4), rot(h([x0, aB, 0]), "β₁", "morado", -18, 4)],
      },
      {
        texto: "Con un **plano de perfil** los dos planos se ven de canto, como dos rectas $\\alpha_3$ y $\\beta_3$ que unen la cota de la traza vertical con el alejamiento de la horizontal. Se cortan en $I'''$.",
        items: [seg(v([xq, 0, 0]), v([xq, 0, 170]), AUX, false, 1.4), arc(o([xq, 0, 0]), 1.15 * aA, -90, 0, AUX, 1.1), arc(o([xq, 0, 0]), 1.15 * aB, -90, 0, AUX, 1.1), seg(Q(aA, 0), Q(0, cA), C_E, false, 2.6), seg(Q(aB, 0), Q(0, cB), "morado", false, 2.6), txt([Q(aA, 0)[0] + 6, Q(aA, 0)[1] - 8], "α₃", C_E, 16, "start"), txt([Q(aB, 0)[0] + 6, Q(aB, 0)[1] - 10], "β₃", "morado", 16, "start"), pt(Q(al, co), "I‴", RES, 10, -8)],
      },
      {
        texto: "La cota de $I'''$ da $i''$ y su alejamiento, girado de vuelta, da $i'$: las dos **paralelas a la L.T.**",
        items: [seg(Q(al, co), v([x0, 0, co]), RES, false, 3.2), arc(o([xq, 0, 0]), 1.15 * al, -90, 0, AUX, 1.1), seg(h([xq, al, 0]), h([x0, al, 0]), RES, false, 3.2), rot(v([60, 0, co]), "i″", RES, 0, 20), rot(h([60, al, 0]), "i′", RES, 0, -8)],
      },
    ],
  };
};

/* ───────────── Intersección con el segundo bisector ───────────── */

export const SEGUNDO = (A: Plano) => {
  /* puntos del plano con alejamiento = −cota: x = n + (b − a)·cota */
  const P = (co: number): P3 => [A.n + (A.b - A.a) * co, -co, co];
  return P;
};

const segundoBisector = (): Diagrama => {
  const A: Plano = { n: 140, a: 1.0, b: 0.6 };
  const c = 100;
  const V = en(A, 0, c);
  const uno = SEGUNDO(A)(c);
  return {
    label: "Intersección de un plano con el segundo bisector",
    pasos: [
      {
        texto: "Los puntos del **segundo bisector** tienen las dos proyecciones **confundidas**. La intersección de $\\alpha$ con él pasa por $N$, que está en la L.T.",
        items: [...ltDibujo(), ...trazasDibujo(A, 120, 150)],
      },
      {
        texto: "Se toma una horizontal del plano: $h''$ paralela a la L.T. y $h'$ por $V'$ paralela a $\\alpha_1$. Prolongadas, se cortan en $1' \\equiv 1''$: un punto con las dos proyecciones confundidas.",
        items: [sV(V, [uno[0] - 20, 0, c], false, 2.4, AUX), pV(V, "V″", 10, -8), refD(V), pt(o(V), "V′", AUX, 8, 18), seg(o(V), h([V[0] + A.a * 60, 60, 0]), AUX, false, 2), seg(o(V), v([uno[0] - 12, 0, c + 12]), AUX, true, 1.6), pt(v(uno), "1′≡1″", RES, -10, -12)],
      },
      {
        texto: "La recta que une $N$ con $1$ es la intersección $i' \\equiv i''$ del plano con el segundo bisector: sus dos proyecciones también coinciden.",
        items: [seg(v([A.n + 30 * (A.a - A.b), 0, -30]), v([uno[0] - 0.3 * (A.n - uno[0]), 0, c * 1.3]), RES, "10 6", 3)],
      },
    ],
  };
};

/* ───────────── Proyecciones de una figura plana por afinidad ───────────── */

const figuraAfinidad = (): Diagrama => {
  const A: Plano = { n: 130, a: 1.0, b: -1.0 };
  const C: [number, number] = [160, 70];
  const R = 35;
  const fig: P3[] = Array.from({ length: 5 }, (_, i) => {
    const t = Math.PI / 2 + (i * 2 * Math.PI) / 5;
    const x = C[0] + R * Math.cos(t), co = C[1] + R * Math.sin(t);
    return [x, (x - A.n - A.b * co) / A.a, co];
  });
  const B = SEGUNDO(A);
  const e0 = B(-30), e1 = B(120);
  /* afinidad: la recta 1''2'' corta al eje en X; X1' corta a la referencia de 2'' en 2' */
  const corteEje = (p: P3, q: P3): Pt => {
    const a = v(p), b = v(q), c = v(e0), d = v(e1);
    const r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]];
    const t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / (r[0] * s[1] - r[1] * s[0]);
    return [a[0] + r[0] * t, a[1] + r[1] * t];
  };
  const X = corteEje(fig[0], fig[1]);
  const Vh = en(A, 0, fig[0][2]);
  return {
    label: "Proyecciones de una figura plana por afinidad",
    pasos: [
      {
        texto: "Problema general: en el plano $\\alpha$ hay un pentágono del que se conoce la **proyección vertical**. Se busca la horizontal.",
        items: [...ltDibujo(), ...trazasDibujo(A, 150, 135), poli(fig.map(v), C_V, 0.2), ...fig.map((p, i) => pV(p, `${i + 1}″`, i === 0 ? 4 : i < 3 ? -18 : 12, i === 0 ? -10 : 4))],
      },
      {
        texto: "Las dos proyecciones de una figura plana son **afines**: dirección de afinidad perpendicular a la L.T. y **eje**, la intersección del plano con el **segundo bisector** (sus puntos son dobles).",
        items: [seg(v(e0), v(e1), RES, "12 6", 2.4), txt([v(e1)[0] - 4, v(e1)[1] - 10], "eje", RES, 15)],
      },
      {
        texto: "Un primer par de puntos afines con una horizontal: por $1''$ se traza $h''$, se halla $V'$ y por él $h'$ paralela a $\\alpha_1$, que corta a la referencia de $1''$ en $1'$.",
        dura: 1,
        items: [sV(Vh, fig[0], false, 1.6, AUX), refD(Vh), seg(o(Vh), h(fig[0]), AUX, false, 1.6), refD(fig[0]), pH(fig[0], "1′", 12, 4)],
      },
      {
        texto: "Los demás, por afinidad: la recta $1''2''$ corta al eje en $X$; $X1'$ corta a la referencia de $2''$ en $2'$. Igual con los otros vértices.",
        items: [pH(fig[0], "1′", 12, 4), seg(v(fig[0]), X, AUX, false, 1.4), seg(X, h(fig[0]), AUX, false, 1.4), pt(X, "X", AUX, -14, -6), refD(fig[1]), pH(fig[1], "2′", -18, 4)],
      },
      {
        texto: "Con todos los vértices se une la **proyección horizontal** del pentágono. Ninguna de las dos es un pentágono regular: el plano es oblicuo.",
        items: [...fig.slice(2).map(refD), poli(fig.map(h), C_H, 0.22), ...fig.slice(2).map((p, i) => pH(p, `${i + 3}′`, 12, 6))],
      },
    ],
  };
};

/* ───────────── Intersección de recta y plano ───────────── */

const rectaPlano = (): Diagrama => {
  const A: Plano = { n: 30, a: 1.0, b: 1.2 };
  const B: Plano = { n: 200, a: -1.0, b: 0 }; // proyectante horizontal que contiene a r
  const { H, V } = interseccion(A, B);
  const I = mix(H, V, 0.5);
  const d: P3 = [-1, 1, -0.6];
  const R1: P3 = [I[0] + 70 * d[0], I[1] + 70 * d[1], I[2] + 70 * d[2]];
  const R2: P3 = [I[0] - 40 * d[0], I[1] - 40 * d[1], I[2] - 40 * d[2]];
  return {
    label: "Intersección de una recta con un plano",
    pasos: [
      {
        texto: "Se busca el punto $I$ donde la recta $r$ corta al plano $\\alpha$. En el espacio: se hace pasar por $r$ un plano auxiliar $\\beta$, se halla la intersección $i$ de $\\alpha$ y $\\beta$, y $i$ corta a $r$ en $I$.",
        items: [...escena(), planoEspacio(A, 130, 140), ...trazasEspacio(A, 130, 140), sE(R1, R2, "blanco", false, 3.4), rot(S(R1), "r", "blanco", -10, 14)],
      },
      {
        texto: "En diédrico, el plano auxiliar más cómodo es el **proyectante** que contiene a $r$: aquí el horizontal, con $\\beta_1 \\equiv r'$ y $\\beta_2$ perpendicular a la L.T.",
        items: [...trazasDibujo(A, 130, 140, "α", false), sH(R1, R2, false, 3.2, "blanco"), sV(R1, R2, false, 3.2, "blanco"), rot(h(R1), "r′", "blanco", -14, 10), rot(v(R1), "r″", "blanco", -14, -4), sH(N(B), t1(B, 140), false, 1.8, "morado"), sV(N(B), [200, 0, 170], false, 1.8, "morado"), rot(v([200, 0, 170]), "β₂", "morado", 16, 4)],
      },
      {
        texto: "Intersección de $\\alpha$ y $\\beta$: $H = \\alpha_1 \\cap \\beta_1$ y $V = \\alpha_2 \\cap \\beta_2$. Como $\\beta$ es proyectante, $i' \\equiv \\beta_1$; basta con $i''$.",
        items: [pH(H, "H′", 12, 18, RES), refD(H), pV(H, "H″", 12, 18, RES), pV(V, "V″", 12, -6, RES), sV(mix(H, V, -0.1), mix(H, V, 1.1), false, 2.8, RES), rot(v(mix(H, V, 1.1)), "i″", RES, 14, 0), sE(H, V, RES, false, 3), poli([S(N(B)), S(t1(B, 140)), S([t1(B, 140)[0], 140, 170]), S([200, 0, 170])], "morado", 0.1)],
      },
      {
        texto: "$i''$ corta a $r''$ en $I''$; se refiere a $r'$ y se obtiene $I'$. Es el **punto de intersección** de la recta con el plano.",
        items: [pV(I, "I″", 12, -8, RES), refD(I), pH(I, "I′", 14, 4, RES), pE(I, "I", 12, -8, RES)],
      },
    ],
  };
};

export const DIAGRAMAS_DT2_INTERSECCIONES: Record<string, Diagrama> = {
  "d2-t8-oblicuos": metodo(),
  "d2-t8-proyectantes": proyectantes(),
  "d2-t8-horizontal": conHorizontal(),
  "d2-t8-perfil": conPerfil(),
  "d2-t8-paralelos-lt": paralelosLT(),
  "d2-t8-segundo-bisector": segundoBisector(),
  "d2-t8-figura-afinidad": figuraAfinidad(),
  "d2-t8-recta-plano": rectaPlano(),
};

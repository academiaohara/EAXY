import { lin, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";
import {
  C_H, C_V, N, S, escena, h, ltDibujo, mix, o, pE, pH, pV, planoEspacio, proyH, refD, rot, sE, sH, sV, t1, t2, trazasDibujo, trazasEspacio, v,
  type P3, type Plano,
} from "./diedrico-modelo";

/**
 * Dibujo Técnico 2º Bachillerato, tema 9 del libro (Donostiarra): sistema diédrico II, paralelismo, perpendicularidad
 * y distancias. Sobre el modelo del espacio de `diedrico-modelo.ts` (x sobre la L.T., alejamiento, cota); los planos
 * son x = n + a·alejamiento + b·cota y su recta perpendicular tiene la dirección (1, −a, −b). Lo pedido, en rojo.
 */

const AUX: Color = "gris";
const RES: Color = "rojo";

const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
const mas = (p: P3, u: P3, t: number): P3 => [p[0] + t * u[0], p[1] + t * u[1], p[2] + t * u[2]];
const menos = (a: P3, b: P3): P3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const normal = (pl: Plano): P3 => [1, -pl.a, -pl.b];
/** Pie de la perpendicular desde P al plano. */
const pie = (pl: Plano, P: P3): P3 => {
  const u = normal(pl);
  const t = (pl.n - (P[0] - pl.a * P[1] - pl.b * P[2])) / (u[0] - pl.a * u[1] - pl.b * u[2]);
  return mas(P, u, t);
};
/** Recta en el dibujo (las dos proyecciones) entre a y b. */
const recta2 = (a: P3, b: P3, c: Color = "blanco", w = 2.6): Item[] => [sH(a, b, false, w, c), sV(a, b, false, w, c)];
/** Marca de ángulo recto en el dibujo. */
const recto = (p: Pt, a: Pt, b: Pt, c: Color = AUX, t = 9): Item => {
  const u = (q: Pt): Pt => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [((q[0] - p[0]) / d) * t, ((q[1] - p[1]) / d) * t]; };
  const ua = u(a), ub = u(b);
  return lin([[p[0] + ua[0], p[1] + ua[1]], [p[0] + ua[0] + ub[0], p[1] + ua[1] + ub[1]], [p[0] + ub[0], p[1] + ub[1]]], c, false, 1.6);
};
/** Triángulo de verdadera magnitud sobre la proyección horizontal de AB: cateto A'N perpendicular a A'B' con la diferencia de cotas. */
function verdaderaMagnitud(A: P3, B: P3): { N: Pt; items: Item[] } {
  const a = h(A), b = h(B);
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const k = 1.15 * Math.abs(B[2] - A[2]);
  const n: Pt = [-(b[1] - a[1]) / d, (b[0] - a[0]) / d];
  const s = n[1] > 0 ? 1 : -1;
  const Np: Pt = [a[0] + s * n[0] * k, a[1] + s * n[1] * k];
  return { N: Np, items: [seg(a, Np, AUX, false, 1.6), recto(a, Np, b), pt(Np, "N", AUX, 8, 8), seg(b, Np, RES, false, 3.4)] };
}

/* ───────────── Paralelismo ───────────── */

const rectasParalelas = (): Diagrama => {
  const A: P3 = [20, 110, 25], B: P3 = [120, 25, 125];
  const u = menos(B, A);
  const C: P3 = [140, 90, 30];
  const D = mas(C, u, 0.85);
  const P: P3 = [190, 75, 55];
  return {
    label: "Rectas paralelas",
    pasos: [
      {
        texto: "Dos rectas paralelas en el espacio se proyectan sobre cualquier plano según **rectas paralelas**: $r' \\parallel s'$ y $r'' \\parallel s''$.",
        items: [...escena(), sE(A, B, "blanco", false, 3), sE(C, D, "blanco", false, 3), rot(S(B), "r", "blanco", 10, -4), rot(S(D), "s", "blanco", 10, -4), ...proyH(A), ...proyH(B), sE([A[0], A[1], 0], [B[0], B[1], 0], C_H, false, 2.4), sE([C[0], C[1], 0], [D[0], D[1], 0], C_H, false, 2.4), ...recta2(A, B), ...recta2(C, D)],
      },
      {
        texto: "Y al revés: si las proyecciones del mismo nombre son paralelas, las rectas lo son (salvo las **rectas de perfil**, que necesitan la tercera proyección).",
        dura: 1,
        items: [rot(h(B), "r′", C_H, 12, -2), rot(v(B), "r″", C_V, 12, -2), rot(h(D), "s′", C_H, 12, -2), rot(v(D), "s″", C_V, 12, -2)],
      },
      {
        texto: "Problema: por un punto $P$, la paralela a $r$. Por $P'$ se traza $s'$ paralela a $r'$ y por $P''$, $s''$ paralela a $r''$.",
        items: [refD(P), pH(P, "P′", 12, 18), pV(P, "P″", 12, -6), ...recta2(mas(P, u, -0.35), mas(P, u, 0.35), RES, 3)],
      },
    ],
  };
};

const planosParalelos = (): Diagrama => {
  const A: Plano = { n: 30, a: 1.0, b: 0.8 };
  const P: P3 = [190, 50, 70];
  const V: P3 = [P[0] - A.a * P[1], 0, P[2]];
  const B: Plano = { n: V[0] - A.b * P[2], a: A.a, b: A.b };
  return {
    label: "Plano paralelo a otro por un punto",
    pasos: [
      {
        texto: "Dos planos paralelos tienen sus **trazas del mismo nombre paralelas**: un tercer plano (el PH o el PV) los corta según rectas paralelas.",
        items: [...escena(), planoEspacio(A, 120, 150), ...trazasEspacio(A, 120, 150), planoEspacio(B, 120, 150, "morado", 0.12), ...trazasEspacio(B, 120, 150, "β"), ...trazasDibujo(A, 120, 150)],
      },
      {
        texto: "Problema: el plano paralelo a $\\alpha$ por $P$. Se traza por $P$ una **horizontal** del plano buscado: $h''$ paralela a la L.T. y $h'$ paralela a $\\alpha_1$. Su traza vertical es $V$.",
        items: [refD(P), pH(P, "P′", 12, 18), pV(P, "P″", 12, -6), sV(V, mas(P, [1, 0, 0], 30), false, 1.8, AUX), sH(V, mas(P, [A.a, 1, 0], 25), false, 1.8, AUX), refD(V), pV(V, "V″", -16, -8), pH(V, "V′", -14, 18)],
      },
      {
        texto: "Por $V''$ se traza $\\beta_2$ **paralela a $\\alpha_2$**; corta a la L.T. en $N_\\beta$, y por él $\\beta_1$ **paralela a $\\alpha_1$**.",
        items: [sH(N(B), t1(B, 120), false, 3.4, RES), sV(N(B), t2(B, 150), false, 3.4, RES), rot(h(t1(B, 120)), "β₁", RES, 16, 8), rot(v(t2(B, 150)), "β₂", RES, 16, 0)],
      },
    ],
  };
};

const rectaParalelaPlano = (): Diagrama => {
  const A: Plano = { n: 40, a: 1.1, b: 0.7 };
  const H: P3 = [A.n + A.a * 90, 90, 0], V: P3 = [A.n + A.b * 100, 0, 100];
  const u = menos(V, H);
  const P: P3 = [205, 60, 50];
  return {
    label: "Recta paralela a un plano",
    pasos: [
      {
        texto: "Una recta es **paralela a un plano** si es paralela a **una recta contenida** en él. Se toma en $\\alpha$ una recta cualquiera $r$, con sus trazas sobre las del plano.",
        items: [...ltDibujo(), ...trazasDibujo(A, 130, 150), ...recta2(H, V), refD(H), refD(V), pH(H, "H′", 12, 18), pV(V, "V″", -16, -6), pV(H, "H″", -4, 20), pH(V, "V′", -14, 18), rot(h(mix(H, V, 0.4)), "r′", C_H, 12, 10), rot(v(mix(H, V, 0.6)), "r″", C_V, 14, 2)],
      },
      {
        texto: "Por $P$ se trazan $s' \\parallel r'$ y $s'' \\parallel r''$. Hay **infinitas** soluciones: todas las paralelas por $P$ a rectas de $\\alpha$ forman el plano paralelo a $\\alpha$ por $P$.",
        items: [refD(P), pH(P, "P′", 12, 18), pV(P, "P″", 12, -6), ...recta2(mas(P, u, -0.4), mas(P, u, 0.35), RES, 3), rot(h(mas(P, u, 0.35)), "s′", RES, 12, 2), rot(v(mas(P, u, 0.35)), "s″", RES, 12, 2)],
      },
    ],
  };
};

/* ───────────── Perpendicularidad ───────────── */

/* Plano de referencia con α₁ hacia la derecha y α₂ hacia la izquierda: la perpendicular tiene sus trazas en el primer diedro. */
const AP: Plano = { n: 150, a: 0.6, b: -1.2 };

const tresPerpendiculares = (): Diagrama => {
  const P: P3 = [100, 40, 50];
  const u = normal(AP);
  const I = pie(AP, P);
  const r0 = mas(P, u, -45), r1 = mas(P, u, 40);
  return {
    label: "Recta perpendicular a un plano",
    pasos: [
      {
        texto: "**Teorema de las tres perpendiculares**: si una recta $r$ es perpendicular a un plano $\\alpha$, su proyección $r'$ es perpendicular a la traza $\\alpha_1$ (y $r''$ a $\\alpha_2$).",
        items: [...escena(), planoEspacio(AP, 130, 120), ...trazasEspacio(AP, 130, 120), sE(r0, r1, RES, false, 3.2), pE(I, "", 0, 0, RES), rot(S(r1), "r", RES, 10, -6)],
      },
      {
        texto: "La razón: $\\alpha_1$ es perpendicular a $r$ y a la proyectante de $r$, así que lo es a todo el plano proyectante, y en él está $r'$.",
        items: [sE([r0[0], r0[1], 0], [r1[0], r1[1], 0], C_H, false, 2.4), sE(r1, [r1[0], r1[1], 0], AUX, true, 1.3), sE(r0, [r0[0], r0[1], 0], AUX, true, 1.3)],
      },
      {
        texto: "En el dibujo: la perpendicular a $\\alpha$ por $P$ tiene $r'$ **perpendicular a $\\alpha_1$** por $P'$ y $r''$ **perpendicular a $\\alpha_2$** por $P''$. Es la única.",
        items: [...trazasDibujo(AP, 130, 120), refD(P), pH(P, "P′", -16, 6), pV(P, "P″", -16, -6), ...recta2(r0, r1, RES, 3), recto(h(corteH(P)), h(P), h(t1(AP, 130))), recto(v(corteV(P)), v(P), v(t2(AP, 120)))],
      },
    ],
  };
};
/** Punto de α₁ donde se ve el ángulo recto con r' (y de α₂ con r''). */
function corteH(P: P3): P3 {
  const u = normal(AP);
  /* r' : P' + t (1, −a); α₁ : x = n + a·al */
  const t = (AP.n + AP.a * P[1] - P[0]) / (u[0] - AP.a * u[1]);
  return [P[0] + t * u[0], P[1] + t * u[1], 0];
}
function corteV(P: P3): P3 {
  const u = normal(AP);
  const t = (AP.n + AP.b * P[2] - P[0]) / (u[0] - AP.b * u[2]);
  return [P[0] + t * u[0], 0, P[2] + t * u[2]];
}

const planoPerpendicularRecta = (): Diagrama => {
  const B: Plano = { n: 59, a: 0.9, b: 1.1 };
  const u = normal(B);
  const R0: P3 = [215, 100, 115];
  const r0 = mas(R0, u, -35), r1 = mas(R0, u, 35);
  const P: P3 = [170, 50, 60];
  const V: P3 = [P[0] - B.a * P[1], 0, P[2]];
  return {
    label: "Plano perpendicular a una recta por un punto",
    pasos: [
      {
        texto: "Se busca el plano perpendicular a la recta $r$ que pasa por $P$. Sus trazas serán **perpendiculares a las proyecciones del mismo nombre** de $r$.",
        items: [...ltDibujo(), ...recta2(r0, r1), rot(h(r1), "r′", C_H, 12, 4), rot(v(r1), "r″", C_V, 12, -2), refD(P), pH(P, "P′", 12, 18), pV(P, "P″", 12, -6)],
      },
      {
        texto: "Por $P$ pasa una **horizontal** del plano: $h''$ paralela a la L.T. y $h'$ **perpendicular a $r'$**. Su traza vertical es $V$.",
        items: [sV(V, mas(P, [1, 0, 0], 30), false, 1.8, AUX), sH(V, mas(P, [B.a, 1, 0], 30), false, 1.8, AUX), refD(V), pV(V, "V″", -16, -8), pH(V, "V′", -14, 18)],
      },
      {
        texto: "$\\alpha_2$ pasa por $V''$ **perpendicular a $r''$**; corta a la L.T. en $N$, y $\\alpha_1$ sale de $N$ **perpendicular a $r'$**.",
        items: [sH(N(B), t1(B, 130), false, 3.4, RES), sV(N(B), t2(B, 140), false, 3.4, RES), pt(o(N(B)), "N", RES, -12, 22), rot(h(t1(B, 130)), "α₁", RES, 16, 8), rot(v(t2(B, 140)), "α₂", RES, 16, 0)],
      },
    ],
  };
};

const planosPerpendiculares = (): Diagrama => {
  const P: P3 = [100, 40, 50];
  const u = normal(AP);
  const tH = -P[2] / u[2], tV = -P[1] / u[1];
  const Hr = mas(P, u, tH), Vr = mas(P, u, tV);
  const M: P3 = [15, 0, 0];
  return {
    label: "Plano perpendicular a otro por un punto",
    pasos: [
      {
        texto: "Dos planos son perpendiculares si uno **contiene una recta perpendicular** al otro. Por $P$ se traza la perpendicular $r$ a $\\alpha$.",
        items: [...ltDibujo(), ...trazasDibujo(AP, 130, 120), refD(P), pH(P, "P′", -16, 4), pV(P, "P″", -16, -6), ...recta2(Hr, Vr, "blanco", 2.6), rot(h(Hr), "r′", C_H, -14, 10), rot(v(Vr), "r″", C_V, 12, -4)],
      },
      {
        texto: "Las trazas de $r$: $H$ (cota nula) y $V$ (alejamiento nulo).",
        items: [pH(Hr, "H′", 12, 14), refD(Hr), pV(Hr, "H″", -4, 20), pV(Vr, "V″", 12, -6), refD(Vr), pH(Vr, "V′", 12, 18)],
      },
      {
        texto: "Cualquier plano que contenga a $r$ sirve: hay **infinitas** soluciones. Tomando un punto $M$ de la L.T., $\\beta_1$ une $M$ con $H'$ y $\\beta_2$ une $M$ con $V''$.",
        items: [pt(o(M), "M", RES, -6, 22), seg(o(M), lerp(o(M), h(Hr), 1.25), RES, false, 3.4), seg(o(M), lerp(o(M), v(Vr), 1.2), RES, false, 3.4), rot(lerp(o(M), h(Hr), 1.25), "β₁", RES, 12, 8), rot(lerp(o(M), v(Vr), 1.2), "β₂", RES, 12, 0)],
      },
    ],
  };
};

/* ───────────── Distancias ───────────── */

const distanciaPuntos = (): Diagrama => {
  const A: P3 = [55, 95, 140], B: P3 = [175, 35, 55];
  const vm = verdaderaMagnitud(A, B);
  return {
    label: "Distancia entre dos puntos",
    pasos: [
      {
        texto: "Todos los problemas de distancias acaban en este: la **verdadera magnitud** de un segmento. En el espacio, $AB$ es la hipotenusa de un triángulo rectángulo con un cateto igual a su proyección $d'$ y otro igual a la **diferencia de cotas** $h$.",
        items: [...escena(), sE(A, B, RES, false, 3.2), pE(A, "A", -14, -6), pE(B, "B", 12, -6), ...proyH(A, "A′", -16, 16), ...proyH(B, "B′", 12, 18), sE([A[0], A[1], 0], [B[0], B[1], 0], C_H, false, 2.4), sE(B, [A[0], A[1], B[2]], AUX, true, 1.3)],
      },
      {
        texto: "En el dibujo se conocen $d'$ y $d''$. La diferencia de cotas $h$ se lee en la proyección vertical.",
        items: [refD(A), refD(B), pH(A, "A′", -18, 4), pV(A, "A″", -18, -4), pH(B, "B′", 12, 4), pV(B, "B″", 12, -4), sH(A, B, false, 2.6), sV(A, B, false, 2.6), sV(B, [A[0], 0, B[2]], false, 1.4, AUX), txt([v(A)[0] - 14, (v(A)[1] + v([A[0], 0, B[2]])[1]) / 2], "h", AUX, 16)],
      },
      {
        texto: "Por $A'$ se levanta la perpendicular a $d'$ y se lleva $A'N = h$. El segmento $B'N$ es la **distancia** $D$ en verdadera magnitud. (También vale con $d''$ y la diferencia de alejamientos.)",
        items: [...vm.items, txt([(h(B)[0] + vm.N[0]) / 2 + 12, (h(B)[1] + vm.N[1]) / 2 + 6], "D", RES, 17)],
      },
    ],
  };
};

const distanciaPuntoPlano = (): Diagrama => {
  const A: Plano = { n: 40, a: 1.0, b: 1.6 };
  const u = normal(A);
  const P: P3 = [240, 20, 30];
  const I = pie(A, P);
  const r0 = mas(P, u, -42), r1 = mas(P, u, 10);
  const Bp: Plano = { n: P[0] + P[1], a: -1, b: 0 }; // proyectante horizontal que contiene a r
  const al = (Bp.n - A.n) / (A.a - Bp.a);
  const H: P3 = [A.n + A.a * al, al, 0];
  const V: P3 = [Bp.n, 0, (Bp.n - A.n) / A.b];
  const vm = verdaderaMagnitud(P, I);
  return {
    label: "Distancia de un punto a un plano",
    pasos: [
      {
        texto: "Esquema: por $P$ se traza la **perpendicular** $r$ al plano, se halla su **intersección** $I$ con él, y la distancia es la verdadera magnitud de $PI$.",
        items: [...ltDibujo(), ...trazasDibujo(A, 130, 140), refD(P), pH(P, "P′", 12, 14), pV(P, "P″", 12, -4), ...recta2(r0, r1), recto(h(P), h(r0), h(t1(A, 130))), rot(h(r0), "r′", C_H, -12, 10), rot(v(r0), "r″", C_V, -12, -6)],
      },
      {
        texto: "Intersección de $r$ con $\\alpha$: plano proyectante horizontal $\\beta$ con $\\beta_1 \\equiv r'$. Se cortan las trazas: $H = \\alpha_1 \\cap \\beta_1$, $V = \\alpha_2 \\cap \\beta_2$, y $i''$ une $H''$ con $V''$.",
        items: [sV([Bp.n, 0, 0], [Bp.n, 0, 150], false, 1.6, "morado"), pH(H, "H′", -18, 6, AUX), refD(H), pV(H, "H″", -4, 20, AUX), pV(V, "V″", -24, -2, AUX), sV(H, V, false, 1.8, AUX), rot(v(mix(H, V, 0.35)), "i″", AUX, -14, -4)],
      },
      {
        texto: "$i''$ corta a $r''$ en $I''$, y $I'$ se refiere sobre $r'$.",
        items: [pV(I, "I″", -18, -4, RES), refD(I), pH(I, "I′", -18, 4, RES)],
      },
      {
        texto: "Verdadera magnitud de $PI$ con el triángulo: cateto $P'I'$ y cateto la diferencia de cotas. La hipotenusa $I'N$ es la **distancia** $D$.",
        items: [...vm.items.map((it) => it), txt([(h(I)[0] + vm.N[0]) / 2, (h(I)[1] + vm.N[1]) / 2 + 20], "D", RES, 17)],
      },
    ],
  };
};

export const DIAGRAMAS_DT2_PARALELISMO: Record<string, Diagrama> = {
  "d2-t9-rectas-paralelas": rectasParalelas(),
  "d2-t9-planos-paralelos": planosParalelos(),
  "d2-t9-recta-paralela-plano": rectaParalelaPlano(),
  "d2-t9-recta-perpendicular": tresPerpendiculares(),
  "d2-t9-plano-perpendicular-recta": planoPerpendicularRecta(),
  "d2-t9-planos-perpendiculares": planosPerpendiculares(),
  "d2-t9-distancia-puntos": distanciaPuntos(),
  "d2-t9-distancia-punto-plano": distanciaPuntoPlano(),
};

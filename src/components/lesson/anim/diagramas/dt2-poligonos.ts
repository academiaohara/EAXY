import { arc, lin, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Dibujo Técnico 2º Bachillerato, tema 3 del libro (Donostiarra, págs. 29-36): polígonos.
 * Puntos notables, triángulos y cuadrados con datos combinados, polígonos estrellados y regulares dado el lado.
 * Todo se calcula.
 */

const TINTA: Color = "blanco";
const SOL: Color = "naranja";
const AUX: Color = "azul";
const G = 3;
const F = 1.2;
const fina = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, false, F);
const gruesa = (a: Pt, b: Pt, c: Color = SOL): Item => seg(a, b, c, false, G);
const tri = (p: Pt[], c: Color = TINTA, w = 2.4): Item => lin([...p, p[0]], c, false, w);
const circulo = (c: Pt, r: number, col: Color = "gris", w = 1.4, d?: boolean): Item => ({ t: "circ", c, r, col, f: 0, w, d });
const rad = (d: number) => (d * Math.PI) / 180;
const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const medio = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const sobre = (a: Pt, b: Pt, t: number): Pt => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
const pol = (c: Pt, r: number, deg: number): Pt => [c[0] + r * Math.cos(rad(deg)), c[1] - r * Math.sin(rad(deg))];
function corte(p1: Pt, p2: Pt, p3: Pt, p4: Pt): Pt {
  const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]);
  const t = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / d;
  return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])];
}
/** Subíndice: 7 → ₇, 12 → ₁₂. */
const sub = (n: number) => String(n).split("").map((x) => "₀₁₂₃₄₅₆₇₈₉"[Number(x)]).join("");
const pie = (p: Pt, a: Pt, b: Pt): Pt => { const d: Pt = [b[0] - a[0], b[1] - a[1]]; const t = ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2); return [a[0] + t * d[0], a[1] + t * d[1]]; };

/* ───────────── Lección 1: rectas y puntos notables (§1, Figs. 1-4) ───────────── */

const notables = (): Diagrama => {
  const A: Pt = [150, 300], B: Pt = [460, 300], C: Pt = [250, 70];
  const T = [A, B, C];
  const a = dist(B, C), b = dist(A, C), c = dist(A, B);
  /* circuncentro */
  const mAB = medio(A, B), mBC = medio(B, C), mCA = medio(C, A);
  const perpPor = (m: Pt, p: Pt, q: Pt): Pt => [m[0] - (q[1] - p[1]), m[1] + (q[0] - p[0])];
  const Cc = corte(mAB, perpPor(mAB, A, B), mBC, perpPor(mBC, B, C));
  /* baricentro */
  const Bc: Pt = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
  /* incentro */
  const Ic: Pt = [(a * A[0] + b * B[0] + c * C[0]) / (a + b + c), (a * A[1] + b * B[1] + c * C[1]) / (a + b + c)];
  const s = (a + b + c) / 2;
  const ri = Math.sqrt(((s - a) * (s - b) * (s - c)) / s);
  /* ortocentro y triángulo órtico */
  const L = pie(A, B, C), M = pie(B, C, A), N = pie(C, A, B);
  const Oc = corte(A, L, B, M);
  return {
    label: "Rectas y puntos notables del triángulo",
    pasos: [
      { texto: "Las **mediatrices** de los lados se cortan en el **circuncentro** $C_c$, centro de la circunferencia **circunscrita** (equidista de los tres vértices).", solo: true, items: [tri(T), ...[[mAB, A, B], [mBC, B, C], [mCA, C, A]].map(([m, p, q]) => fina(sobre(m, perpPor(m, p, q), -0.35), sobre(m, perpPor(m, p, q), 0.45), AUX)), circulo(Cc, dist(Cc, A)), pt(Cc, "Cc", SOL, 8, -6)] },
      { texto: "Las **medianas** (de cada vértice al punto medio del lado opuesto) se cortan en el **baricentro** $B_c$, centro de gravedad. Está a $1/3$ de cada mediana desde el lado.", solo: true, items: [tri(T), fina(A, mBC, AUX), fina(B, mCA, AUX), fina(C, mAB, AUX), pt(Bc, "Bc", SOL, 8, -6), pt(mBC, "", AUX), pt(mCA, "", AUX), pt(mAB, "", AUX)] },
      { texto: "Las **bisectrices** de los ángulos se cortan en el **incentro** $I_c$, que equidista de los lados: es el centro de la circunferencia **inscrita**.", solo: true, items: [tri(T), fina(A, corte(A, Ic, B, C), AUX), fina(B, corte(B, Ic, C, A), AUX), fina(C, corte(C, Ic, A, B), AUX), circulo(Ic, ri), pt(Ic, "Ic", SOL, 8, -6)] },
      { texto: "Las **alturas** se cortan en el **ortocentro** $O_c$. Los pies de las alturas forman el **triángulo órtico**, y $O_c$ es el centro de su circunferencia inscrita.", solo: true, items: [tri(T), fina(A, L, AUX), fina(B, M, AUX), fina(C, N, AUX), tri([L, M, N], SOL, 1.8), pt(Oc, "Oc", SOL, 8, -6)] },
    ],
  };
};

/* ───────────── Lección 2: triángulos con datos combinados (§2-3, Figs. 5-6) ───────────── */

const triangulos = (): Diagrama => {
  /* §2: lados a y c y el ángulo C opuesto a c */
  const C: Pt = [100, 300], Bv: Pt = [360, 300];
  const angC = 38, cl = 200;
  const u: Pt = [Math.cos(rad(angC)), -Math.sin(rad(angC))];
  const w: Pt = [C[0] - Bv[0], C[1] - Bv[1]];
  const bq = u[0] * w[0] + u[1] * w[1];
  const disc = Math.sqrt(bq * bq - (w[0] ** 2 + w[1] ** 2 - cl * cl));
  const A1: Pt = [C[0] + (-bq - disc) * u[0], C[1] + (-bq - disc) * u[1]];
  const A2: Pt = [C[0] + (-bq + disc) * u[0], C[1] + (-bq + disc) * u[1]];
  /* §3: triángulo dado por altura, mediana y bisectriz desde A */
  const B3: Pt = [130, 300], C3: Pt = [480, 300], A3: Pt = [210, 110];
  const H = pie(A3, B3, C3), M = medio(B3, C3);
  const ca = dist(A3, B3), cb = dist(A3, C3);
  const Dp = sobre(B3, C3, ca / (ca + cb));
  const S = corte(A3, Dp, M, [M[0], M[1] + 1]);
  const mAS = medio(A3, S);
  const N = corte(mAS, [mAS[0] - (S[1] - A3[1]), mAS[1] + (S[0] - A3[0])], M, [M[0], M[1] + 1]);
  return {
    label: "Triángulos con datos combinados",
    pasos: [
      {
        texto: `**Dos lados y el ángulo opuesto a uno de ellos** ($a$, $c$ y $\\hat C = ${angC}°$): se sitúa $a = CB$, en $C$ se lleva el ángulo $\\hat C$, y con centro en $B$ y radio $c$ se corta su lado: **dos soluciones** $A_1$ y $A_2$. Si el arco fuera tangente habría una; si no llegara, ninguna.`,
        solo: true,
        items: [gruesa(C, Bv, TINTA), fina(C, [C[0] + 460 * u[0], C[1] + 460 * u[1]], AUX), arc(C, 50, 0, angC, AUX, 1.4), arc(Bv, cl, 100, 175, "gris", F), tri([C, Bv, A1], SOL, 2.2), tri([C, Bv, A2], "verde", 1.6), pt(C, "C", TINTA, -16, 14), pt(Bv, "B", TINTA, 6, 14), pt(A1, "A₁", SOL, -10, -10), pt(A2, "A₂", "verde", 6, -8)],
      },
      {
        texto: "**Conocidas la altura, la mediana y la bisectriz** desde $A$: se dibuja la altura $AH$ y, con centro en $A$, se cortan la base con la mediana ($M$) y la bisectriz ($D$). La bisectriz prolongada corta en $S$ a la perpendicular por $M$, que es la **mediatriz** de $BC$.",
        solo: true,
        items: [fina([60, 300], [560, 300]), gruesa(A3, H, AUX), gruesa(A3, M, "verde"), gruesa(A3, Dp, SOL), fina(Dp, S, SOL), fina([M[0], 60], [M[0], 360], "gris"), pt(A3, "A", TINTA, -6, -10), pt(H, "H", AUX, -8, 18), pt(M, "M", "verde", 4, 18), pt(Dp, "D", SOL, -4, 18), pt(S, "S", SOL, 8, 6)],
        dura: 1,
      },
      {
        texto: "$S$ es el punto medio del arco $BC$ de la circunferencia circunscrita: la **mediatriz de $AS$** corta a la de $BC$ en el **circuncentro** $N$. La circunferencia de centro $N$ por $A$ corta la base en $B$ y $C$.",
        items: [fina([60, 300], [560, 300]), fina(A3, S, SOL), fina([M[0], 60], [M[0], 360], "gris"), fina(sobre(mAS, N, -0.4), sobre(mAS, N, 1.3), AUX), circulo(N, dist(N, A3), SOL, 1.6), tri([A3, B3, C3], TINTA, G), pt(N, "N", SOL, 8, -4), pt(B3, "B", TINTA, -16, 14), pt(C3, "C", TINTA, 6, 14), pt(A3, "A", TINTA, -6, -10)],
      },
    ],
  };
};

/* ───────────── Lección 3: triángulos rectángulos con sumas y diferencias (§4-7, Figs. 7-10) ───────────── */

const rectangulos = (): Diagrama => {
  /* §4: a y b − c */
  const A1: Pt = [400, 290], C1: Pt = [400, 90], B1: Pt = [270, 290], D1: Pt = [400, 160];
  /* §5: a y b + c */
  const C2: Pt = [100, 300], A2: Pt = [300, 300], B2: Pt = [300, 190], D2: Pt = [410, 300];
  /* §6: c y a + b; §7: c y a − b */
  const A3: Pt = [120, 300], B3: Pt = [120, 180], C3: Pt = [280, 300], N3: Pt = [480, 300];
  const A4: Pt = [200, 300], B4: Pt = [200, 180], C4: Pt = [360, 300], N4: Pt = [160, 300];
  return {
    label: "Triángulos rectángulos con sumas y diferencias de lados",
    pasos: [
      {
        texto: "**Hipotenusa $a$ y diferencia de catetos $b - c$**: si sobre $b$ se lleva $c$ desde $A$, el punto $D$ forma con $B$ un triángulo rectángulo isósceles: el ángulo en $D$ es de 45°. Se dibuja $CD = b - c$, la recta a 45° por $D$, y el arco de centro $C$ y radio $a$ da $B$.",
        solo: true,
        items: [gruesa(C1, D1, AUX), fina(D1, A1), fina(D1, [D1[0] - 200, D1[1] + 200], AUX), arc(C1, dist(C1, B1), 215, 245, "gris", F), tri([A1, B1, C1], SOL, G), fina(B1, D1, SOL), arc(D1, 30, 225, 270, AUX, 1.4), txt([D1[0] - 12, D1[1] + 40], "45°", AUX, 13, "end"), pt(A1, "A", TINTA, 6, 16), pt(B1, "B", TINTA, -16, 16), pt(C1, "C", TINTA, 6, -6), pt(D1, "D", AUX, 8, 4)],
      },
      {
        texto: "**Hipotenusa $a$ y suma de catetos $b + c$**: sobre la prolongación de $b$ se lleva $c$: el punto $D$ ve $B$ a 45°. Con $CD = b + c$, la recta a 45° por $D$ y el arco de centro $C$ y radio $a$ se obtiene $B$ (dos soluciones iguales).",
        solo: true,
        items: [gruesa(C2, D2, AUX), fina(D2, [D2[0] - 260, D2[1] - 260], AUX), arc(C2, dist(C2, B2), 20, 50, "gris", F), tri([A2, B2, C2], SOL, G), fina(B2, D2, SOL), pt(A2, "A", TINTA, -4, 18), pt(B2, "B", TINTA, -6, -10), pt(C2, "C", TINTA, -16, 14), pt(D2, "D", AUX, 6, 14), txt([D2[0] - 40, D2[1] - 12], "45°", AUX, 13)],
      },
      {
        texto: "**Cateto $c$ y suma $a + b$**: si se prolonga $b$ con $CN = CB = a$, el triángulo $BCN$ es isósceles, así que $C$ está en la **mediatriz de $BN$**. Se dibujan $AN = a + b$ y la perpendicular $AB = c$; la mediatriz de $BN$ da $C$.",
        solo: true,
        items: [gruesa(A3, N3, AUX), gruesa(A3, B3, "verde"), fina(B3, N3), fina(medio(B3, N3), sobre(medio(B3, N3), C3, 2.2), "gris"), tri([A3, B3, C3], SOL, G), fina(C3, N3, SOL), pt(A3, "A", TINTA, -16, 14), pt(B3, "B", TINTA, -16, -4), pt(C3, "C", SOL, -4, 18), pt(N3, "N", AUX, 6, 14)],
      },
      {
        texto: "**Cateto $c$ y diferencia $a - b$**: se lleva $AN = a - b$ hacia el otro lado de $A$; ahora $CN = CB = a$ y $C$ vuelve a estar en la **mediatriz de $BN$**.",
        solo: true,
        items: [gruesa(N4, A4, AUX), fina(A4, [560, 300]), gruesa(A4, B4, "verde"), fina(B4, N4), fina(medio(B4, N4), sobre(medio(B4, N4), C4, 1.4), "gris"), tri([A4, B4, C4], SOL, G), fina(C4, N4, SOL), pt(A4, "A", TINTA, -4, 18), pt(B4, "B", TINTA, -16, -4), pt(C4, "C", SOL, -4, 18), pt(N4, "N", AUX, -16, 14)],
      },
    ],
  };
};

/* ───────────── Lección 4: cuadrados (§9-10, Figs. 12-14) ───────────── */

const cuadrados = (): Diagrama => {
  const L = 140;
  const D = L * Math.SQRT2;
  const C: Pt = [90, 300], B: Pt = [90 + D + L, 300];
  const A: Pt = [B[0], B[1] - L];
  const E: Pt = [B[0] - L, B[1]];
  const Dq: Pt = [E[0], A[1]];
  /* mitad de la suma de tres cuadrados */
  const L1 = 110, L2 = 80, L3 = 60;
  const P0: Pt = [140, 300], P1: Pt = [140 + L1, 300], P2: Pt = [140 + L1, 300 - L2];
  const h1 = dist(P0, P2);
  const u: Pt = [(P2[0] - P0[0]) / h1, (P2[1] - P0[1]) / h1];
  const P3: Pt = [P2[0] + u[1] * L3, P2[1] - u[0] * L3];
  const h2 = dist(P0, P3);
  const Mq = medio(P0, P3);
  const ang0 = (Math.atan2(-(P3[1] - P0[1]), P3[0] - P0[0]) * 180) / Math.PI;
  const Q = pol(Mq, h2 / 2, ang0 + 90);
  return {
    label: "Cuadrados con datos combinados",
    pasos: [
      {
        texto: "**Cuadrado conocida la suma de la diagonal y el lado** ($D + L$): sobre $CB = D + L$ se levanta la perpendicular en $B$ y en $C$ se lleva un ángulo de **22° 30'** (la cuarta parte de 90°). Se cortan en $A$, y $AB$ es el lado del cuadrado.",
        items: [gruesa(C, B, AUX), fina(B, [B[0], 60]), fina(C, [C[0] + 420 * Math.cos(rad(22.5)), C[1] - 420 * Math.sin(rad(22.5))], AUX), arc(C, 70, 0, 22.5, AUX, 1.4), txt([C[0] + 80, C[1] - 12], "22° 30'", AUX, 13, "start"), lin([E, B, A, Dq, E], SOL, false, G), fina(E, A, SOL), pt(C, "C", TINTA, -16, 14), pt(B, "B", TINTA, 6, 14), pt(A, "A", SOL, 8, -4), pt(E, "E", TINTA, -4, 18)],
        dura: 1,
      },
      {
        texto: "Por qué funciona: el triángulo $CEA$ tiene en $E$ un ángulo de 135° y en $C$ 22° 30', así que en $A$ queda 22° 30': es **isósceles** y $CE = EA = D$. Por eso $CB = D + L$.",
        items: [lin([E, B, A, Dq, E], SOL, false, G), fina(C, A, AUX), gruesa(C, E, "verde"), gruesa(E, A, "verde"), txt(medio(C, E), "D", "verde", 15), pt(C, "C", TINTA, -16, 14), pt(E, "E", TINTA, -4, 18), pt(A, "A", SOL, 8, -4), pt(B, "B", TINTA, 6, 14)],
        dura: 1,
      },
      {
        texto: "**Cuadrado de área mitad de la suma de otros tres**: $2L^2 = L_1^2 + L_2^2 + L_3^2$. Con dos triángulos rectángulos encadenados se obtiene la hipotenusa $h = \\sqrt{L_1^2 + L_2^2 + L_3^2}$, que es la **diagonal** del cuadrado buscado: $L = h/\\sqrt2$, el cateto del triángulo rectángulo isósceles inscrito en la semicircunferencia de diámetro $h$.",
        items: [gruesa(P0, P1, AUX), gruesa(P1, P2, AUX), fina(P0, P2), gruesa(P2, P3, AUX), fina(P0, P3), arc(Mq, h2 / 2, ang0, ang0 + 180, "gris", F), gruesa(P0, Q), fina(Q, P3, SOL), txt(medio(P0, P1), "L₁", AUX, 14), txt([P1[0] + 14, (P1[1] + P2[1]) / 2], "L₂", AUX, 14, "start"), txt(medio(P2, P3), "L₃", AUX, 14), txt(medio(P0, Q), "L", SOL, 16), txt([300, 345], "2L² = L₁² + L₂² + L₃²", SOL, 15)],
      },
    ],
  };
};

/* ───────────── Lección 5: polígonos estrellados (§11, Figs. 15-16) ───────────── */

const estrellados = (): Diagrama => {
  const O: Pt = [300, 190];
  const R = 140;
  const vert = (n: number) => Array.from({ length: n }, (_, i) => pol(O, R, 90 - (360 * i) / n));
  const estrella = (n: number, p: number): Item[] => {
    const v = vert(n);
    const out: Item[] = [];
    for (let i = 0; i < n; i += 1) out.push(seg(v[i], v[(i + p) % n], SOL, false, 2.2));
    return out;
  };
  const base = (n: number) => [circulo(O, R), ...vert(n).map((p, i) => pt(p, String(i + 1), "gris", (p[0] - O[0]) / 10, (p[1] - O[1]) / 10 + 4))];
  return {
    label: "Polígonos regulares estrellados",
    pasos: [
      { texto: "Un **polígono estrellado** se obtiene uniendo los puntos de división de la circunferencia de $p$ en $p$ (de 2 en 2, de 3 en 3…). Con 5 divisiones, de 2 en 2, sale el **pentágono estrellado**: se dan **dos vueltas** para cerrarlo.", solo: true, items: [...base(5), ...estrella(5, 2)] },
      { texto: "Con 7 divisiones hay **dos** heptágonos estrellados: de 2 en 2 y de 3 en 3. Los pasos válidos son los enteros mayores que 1, menores que $n/2$ y **primos con $n$**.", solo: true, items: [...base(7), ...estrella(7, 2), ...estrella(7, 3).map((it) => (it.t === "seg" ? { ...it, c: AUX as Color, w: 1.4 } : it))] },
      { texto: "**Género** $g$ (número de lados), **especie** $e$ (vueltas para cerrar) y **paso** $p$: $g \\cdot p = n \\cdot e$. Si $p$ divide a $n$, no sale una estrella sino varios polígonos: con 6 divisiones de 2 en 2, dos triángulos (el hexagrama).", solo: true, items: [...base(6), ...estrella(6, 2)] },
    ],
  };
};

/* ───────────── Lección 5: polígonos regulares dado el lado, método general (§13-14, Figs. 21-22) ───────────── */

const metodoGeneral = (): Diagrama => {
  const A: Pt = [230, 320], B: Pt = [370, 320];
  const L = dist(A, B);
  const M = medio(A, B);
  const Cn: Pt = [M[0], M[1] - L * Math.sin(rad(60))]; // O6: centro del hexágono
  /* arco BC de centro A dividido en 6 partes; arcos de centro C hasta la mediatriz */
  const div = Array.from({ length: 7 }, (_, k) => pol(A, L, 60 * (k / 6)));
  /* divisiones numeradas desde O₆ hacia B: la más cercana a O₆ da O₇ y B da O₁₂ */
  const desdeC = [5, 4, 3, 2, 1, 0].map((k) => div[k]);
  const centros = desdeC.map((p) => [M[0], Cn[1] - dist(Cn, p)] as Pt);
  const exacto = (n: number) => [M[0], M[1] - (L / 2) / Math.tan(Math.PI / n)] as Pt;
  const O8 = centros[1];
  const R8 = dist(O8, A);
  const octo = Array.from({ length: 8 }, (_, i) => { const a0 = Math.atan2(-(A[1] - O8[1]), A[0] - O8[0]); return [O8[0] + R8 * Math.cos(a0 - (2 * Math.PI * i) / 8), O8[1] - R8 * Math.sin(a0 - (2 * Math.PI * i) / 8)] as Pt; });
  return {
    label: "Polígonos regulares dado el lado: método general",
    pasos: [
      {
        texto: "Dado el lado $AB$, el centro de cada polígono regular está en la **mediatriz** de $AB$. El del **hexágono**, $O_6$, es el vértice del triángulo equilátero: el corte del arco de centro $A$ y radio $AB$.",
        items: [gruesa(A, B, TINTA), fina([M[0], 340], [M[0], 10]), arc(A, L, 0, 60, "gris", F), pt(Cn, "O₆", SOL, 8, 4), pt(A, "A", TINTA, -16, 14), pt(B, "B", TINTA, 6, 14)],
      },
      {
        texto: "Se divide el arco $BO_6$ en **seis partes** iguales y, con centro en $O_6$, se llevan sobre la mediatriz las distancias a cada división: salen $O_7$, $O_8$… $O_{12}$, centros (aproximados) de los polígonos de 7 a 12 lados.",
        items: [...div.slice(1, 6).map((p) => pt(p, "", "gris")), ...desdeC.map((p) => { const a0 = (Math.atan2(-(p[1] - Cn[1]), p[0] - Cn[0]) * 180) / Math.PI; return arc(Cn, dist(Cn, p), a0, 90, "gris", 0.8); }), ...centros.map((c, i) => pt(c, `O${sub(i + 7)}`, SOL, 8, 4))],
      },
      {
        texto: `Por ejemplo, la circunferencia de centro $O_8$ por $A$ y $B$ contiene el **octógono** de lado $AB$. Es un método **aproximado**: para el octógono el error del radio es de ${(Math.abs(dist(O8, A) - dist(exacto(8), A)) / L * 100).toFixed(1)} % del lado. Para 13 a 24 lados se repite desde $O_{12}$.`,
        items: [circulo(O8, R8, SOL, 1.4, true), lin([...octo, octo[0]], SOL, false, 2.2)],
      },
    ],
  };
};

export const DIAGRAMAS_DT2_POLIGONOS: Record<string, Diagrama> = {
  "d2-t3-notables": notables(),
  "d2-t3-triangulos": triangulos(),
  "d2-t3-rectangulos": rectangulos(),
  "d2-t3-cuadrados": cuadrados(),
  "d2-t3-estrellados": estrellados(),
  "d2-t3-metodo-general": metodoGeneral(),
};

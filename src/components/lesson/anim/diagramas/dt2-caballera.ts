import { lin, poli, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Dibujo Técnico 2º Bachillerato, tema 14 del libro (Donostiarra): perspectiva caballera. Recta y sus trazas, plano
 * por sus trazas e intersección de planos, cuerpos (con partes ocultas calculadas) y puntos de intersección de una
 * recta con una pirámide. X a la derecha, Z arriba, Y hacia abajo a la izquierda a 135° con coeficiente μ = 0,5.
 */

type P3 = [number, number, number];
const TINTA: Color = "blanco";
const AUX: Color = "gris";
const RES: Color = "rojo";
const MU = 0.5, C45 = Math.SQRT1_2;
const cab = (O: Pt, s = 1) => (p: P3): Pt => [O[0] + s * (p[0] - MU * C45 * p[1]), O[1] + s * (-p[2] + MU * C45 * p[1])];
/** Dirección de proyección (hacia el observador): los puntos de esta recta caen en el mismo punto del dibujo. */
const VISTA: P3 = [MU * C45, 1, MU * C45];
const RAD = Math.PI / 180;

const ejes = (I: (p: P3) => Pt, lx = 220, ly = 190, lz = 170): Item[] => [
  seg(I([0, 0, 0]), I([lx, 0, 0]), AUX, false, 1.2), seg(I([0, 0, 0]), I([0, ly, 0]), AUX, false, 1.2), seg(I([0, 0, 0]), I([0, 0, lz]), AUX, false, 1.2),
  txt(I([lx + 12, 0, 0]), "X", AUX, 15), txt(I([0, ly + 14, 0]), "Y", AUX, 15), txt(I([0, 0, lz + 12]), "Z", AUX, 15), pt(I([0, 0, 0]), "O", AUX, -12, -6),
];

/** Aristas de un poliedro convexo con su visibilidad (cara vista si su normal exterior apunta al observador). */
function aristas(vs: P3[], caras: number[][], I: (p: P3) => Pt, col: Color = TINTA, w = 2.4): Item[] {
  const cen: P3 = [0, 1, 2].map((j) => vs.reduce((acc, v) => acc + v[j], 0) / vs.length) as P3;
  const visible = caras.map((f) => {
    const [a, b, c] = f.map((i) => vs[i]);
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    if (n[0] * (a[0] - cen[0]) + n[1] * (a[1] - cen[1]) + n[2] * (a[2] - cen[2]) < 0) n = n.map((x) => -x);
    return n[0] * VISTA[0] + n[1] * VISTA[1] + n[2] * VISTA[2] > 1e-9;
  });
  const mapa = new Map<string, boolean>();
  caras.forEach((f, k) => f.forEach((i, j) => {
    const a = i, b = f[(j + 1) % f.length];
    const key = a < b ? `${a}-${b}` : `${b}-${a}`;
    mapa.set(key, (mapa.get(key) ?? false) || visible[k]);
  }));
  return [...mapa.entries()].map(([key, vis]) => { const [a, b] = key.split("-").map(Number); return seg(I(vs[a]), I(vs[b]), col, vis ? false : "6 5", w); });
}
const mix = (a: P3, b: P3, t: number): P3 => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1]), a[2] + t * (b[2] - a[2])];

/* ───────────── La recta y sus trazas ───────────── */

const recta = (): Diagrama => {
  const I = cab([170, 230], 1.05);
  const P: P3 = [150, 70, 90];
  const A: P3 = [60, 110, 30], B: P3 = [200, 30, 130];
  /* trazas: H con XOY (z = 0), V con ZOX (y = 0) */
  const H = mix(A, B, -A[2] / (B[2] - A[2]));
  const V = mix(A, B, -A[1] / (B[1] - A[1]));
  const en = (p: P3, k: number): P3 => (k === 2 ? [p[0], p[1], 0] : [p[0], 0, p[2]]);
  return {
    label: "El punto y la recta en perspectiva caballera",
    pasos: [
      {
        texto: "Un punto $P$ se sitúa por sus coordenadas: $x$ sobre $X$, $y$ reducida por el coeficiente sobre $Y$ y $z$ sobre $Z$. Sus proyecciones son $P'$ en $XOY$ y $P''$ en $ZOX$.",
        dura: 1,
        items: [...ejes(I), seg(I([P[0], 0, 0]), I(en(P, 2)), AUX, true, 1.2), seg(I(en(P, 2)), I(P), AUX, true, 1.2), seg(I([P[0], 0, 0]), I(en(P, 1)), AUX, true, 1.2), seg(I(en(P, 1)), I(P), AUX, true, 1.2), pt(I(P), "P", RES, 8, -6), pt(I(en(P, 2)), "P′", "naranja", 8, 10), pt(I(en(P, 1)), "P″", "azul", 8, -6)],
      },
      {
        texto: "Una recta se representa por su **perspectiva** $r$ y una proyección, por ejemplo la horizontal $r'$, sobre $XOY$.",
        items: [...ejes(I), seg(I(mix(A, B, -0.3)), I(mix(A, B, 1.45)), TINTA, false, 2.6), seg(I(en(mix(A, B, -0.3), 2)), I(en(mix(A, B, 1.45), 2)), "naranja", false, 1.8), txt(I(mix(A, B, 0.9)), "r", TINTA, 16), txt(I(en(mix(A, B, 0.9), 2)), "r′", "naranja", 15)],
      },
      {
        texto: "**Trazas**: la horizontal $H$ es donde $r$ corta a $r'$ (cota nula); la vertical $V$ está en $ZOX$, con su proyección $V'$ sobre el eje $X$.",
        items: [pt(I(H), "H", RES, -14, 14), pt(I(V), "V", RES, 8, -6), seg(I(V), I([V[0], 0, 0]), AUX, true, 1.2), pt(I([V[0], 0, 0]), "V′", "naranja", 6, 14)],
      },
    ],
  };
};

/* ───────────── Planos e intersección ───────────── */

const planos = (): Diagrama => {
  const I = cab([150, 240], 1.05);
  /* planos por sus cortes con los ejes */
  const a = [200, 150, 130] as const, b = [90, 210, 170] as const;
  const corte = (p: readonly number[], q: readonly number[], i: number, j: number): P3 => {
    /* en el plano coordenado de los ejes i, j: x_i/p_i + x_j/p_j = 1 y x_i/q_i + x_j/q_j = 1 */
    const det = (1 / p[i]) * (1 / q[j]) - (1 / p[j]) * (1 / q[i]);
    const xi = (1 / q[j] - 1 / p[j]) / det, xj = (1 / p[i] - 1 / q[i]) / det;
    const r: P3 = [0, 0, 0]; r[i] = xi; r[j] = xj; return r;
  };
  const I1 = corte(a, b, 0, 1), I2 = corte(a, b, 0, 2);
  const ex = (v: number, k: number): P3 => { const r: P3 = [0, 0, 0]; r[k] = v; return r; };
  return {
    label: "Planos por sus trazas e intersección de dos planos",
    pasos: [
      {
        texto: "Un plano $\\alpha$ se representa por sus **trazas** con los planos coordenados: $\\alpha_1$ en $XOY$, $\\alpha_2$ en $ZOX$ y $\\alpha_3$ en $ZOY$. Forman un triángulo con vértices en los ejes.",
        items: [...ejes(I, 240, 230, 190), poli([ex(a[0], 0), ex(a[1], 1), ex(a[2], 2)].map(I), "verde", 0.12), seg(I(ex(a[0], 0)), I(ex(a[1], 1)), "naranja", false, 2.4), seg(I(ex(a[0], 0)), I(ex(a[2], 2)), "azul", false, 2.4), seg(I(ex(a[1], 1)), I(ex(a[2], 2)), "morado", false, 2.4), txt(I(mix(ex(a[0], 0), ex(a[1], 1), 0.5)), "α₁", "naranja", 15), txt(I(mix(ex(a[0], 0), ex(a[2], 2), 0.6)), "α₂", "azul", 15)],
      },
      {
        texto: "Otro plano $\\beta$. Como en diédrico, la **intersección** se halla cortando las trazas del mismo nombre: $\\alpha_1 \\cap \\beta_1 = I_1$ y $\\alpha_2 \\cap \\beta_2 = I_2$.",
        items: [poli([ex(b[0], 0), ex(b[1], 1), ex(b[2], 2)].map(I), "morado", 0.08), seg(I(ex(b[0], 0)), I(ex(b[1], 1)), "naranja", "8 4", 2), seg(I(ex(b[0], 0)), I(ex(b[2], 2)), "azul", "8 4", 2), pt(I(I1), "I₁", RES, -18, 10), pt(I(I2), "I₂", RES, 8, -6)],
      },
      {
        texto: "La recta $I_1I_2$ es la intersección $i$ de los dos planos. Para la de una **recta con un plano** se hace pasar por la recta un plano auxiliar, como en diédrico.",
        items: [seg(I(mix(I1, I2, -0.15)), I(mix(I1, I2, 1.15)), RES, false, 3), txt(I(mix(I1, I2, 1.22)), "i", RES, 16)],
      },
    ],
  };
};

/* ───────────── Cuerpos ───────────── */

const cuerpos = (): Diagrama => {
  const I = cab([210, 250], 1.1);
  /* pirámide cuadrada con la base en XOY */
  const c: P3 = [100, 80, 0];
  const base = [45, 135, 225, 315].map((g) => [c[0] + 60 * Math.cos(g * RAD), c[1] + 60 * Math.sin(g * RAD), 0] as P3);
  const V: P3 = [c[0], c[1], 150];
  /* cilindro de eje paralelo a Y: sus bases están en planos paralelos a ZOX y se ven en verdadera forma */
  const C1: P3 = [100, 0, 70], C2: P3 = [100, 140, 70], R = 55;
  const circ = (C: P3) => Array.from({ length: 145 }, (_, k) => I([C[0] + R * Math.cos(k * 2.5 * RAD), C[1], C[2] + R * Math.sin(k * 2.5 * RAD)]));
  const d: Pt = [-C45, C45];
  const n: Pt = [C45, C45];
  const s = 1.1 * R;
  const t1 = (C: P3): Pt => [I(C)[0] + s * n[0], I(C)[1] + s * n[1]], t2 = (C: P3): Pt => [I(C)[0] - s * n[0], I(C)[1] - s * n[1]];
  /* la base de atrás (C1) queda en parte tapada: el semicírculo del lado de la base delantera */
  const atras = circ(C1);
  const tapado = (p: Pt) => (p[0] - I(C1)[0]) * d[0] + (p[1] - I(C1)[1]) * d[1] > 0;
  const tramos = (pts: Pt[]): Item[] => {
    const out: Item[] = []; let cur: Pt[] = [pts[0]]; let h = tapado(pts[0]);
    for (let k = 1; k < pts.length; k += 1) { cur.push(pts[k]); const hk = tapado(pts[k]); if (hk !== h || k === pts.length - 1) { out.push(lin(cur, TINTA, h ? "6 5" : false, 2.4)); cur = [pts[k]]; h = hk; } }
    return out;
  };
  return {
    label: "Cuerpos en perspectiva caballera",
    pasos: [
      {
        texto: "**Pirámide** de base cuadrada en $XOY$: la base se dibuja con las medidas en $Y$ reducidas y la altura, en verdadera magnitud sobre el centro. Se ven las caras cuya normal mira al observador; el resto de aristas, **ocultas**.",
        solo: true,
        items: [...ejes(I), ...aristas([...base, V], [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]], I), pt(I(V), "V", TINTA, 8, -6)],
      },
      {
        texto: "**Cilindro** con el eje paralelo a $Y$: las bases están en planos paralelos a $ZOX$, el del cuadro, y se dibujan como **circunferencias** en verdadera forma, con el compás. El contorno lo forman las dos tangentes comunes paralelas a $Y$. Por eso conviene colocar las caras curvas **paralelas al cuadro**.",
        solo: true,
        items: [...ejes(I), lin(circ(C2), TINTA, false, 2.4), ...tramos(atras), seg(t1(C1), t1(C2), TINTA, false, 2.4), seg(t2(C1), t2(C2), TINTA, false, 2.4), seg(I(C1), I(C2), AUX, "10 4 2 4", 1.1)],
      },
    ],
  };
};

/* ───────────── Recta y pirámide ───────────── */

const rectaPiramide = (): Diagrama => {
  const I = cab([210, 250], 1.1);
  const c: P3 = [110, 80, 0];
  const base = [0, 90, 180, 270].map((g) => [c[0] + 70 * Math.cos(g * RAD), c[1] + 70 * Math.sin(g * RAD), 0] as P3);
  const V: P3 = [c[0], c[1], 160];
  const R1: P3 = [-10, 60, 95], R2: P3 = [230, 110, 15];
  const ur: P3 = [R2[0] - R1[0], R2[1] - R1[1], R2[2] - R1[2]];
  /* plano por V y r: trazas en XOY de r y de V–R1 */
  const trazaH = (a: P3, b: P3): P3 => mix(a, b, -a[2] / (b[2] - a[2]));
  const Hr = trazaH(R1, R2), Hs = trazaH(V, R1);
  /* corte de la traza HrHs con los lados de la base */
  const lados: P3[] = [];
  for (let k = 0; k < 4; k += 1) {
    const p = base[k], q = base[(k + 1) % 4];
    const d1 = [Hs[0] - Hr[0], Hs[1] - Hr[1]], d2 = [q[0] - p[0], q[1] - p[1]];
    const den = d1[0] * d2[1] - d1[1] * d2[0];
    if (Math.abs(den) < 1e-9) continue;
    const s = ((p[0] - Hr[0]) * d1[1] - (p[1] - Hr[1]) * d1[0]) / den;
    if (s >= 0 && s <= 1) lados.push([p[0] + s * d2[0], p[1] + s * d2[1], 0]);
  }
  /* la generatriz V–k corta a r */
  const sobreR = (k: P3): P3 => {
    /* V + t(k − V) = R1 + u·ur, se resuelve en x e y */
    const a1 = k[0] - V[0], b1 = -ur[0], c1 = R1[0] - V[0];
    const a2 = k[1] - V[1], b2 = -ur[1], c2 = R1[1] - V[1];
    const t = (c1 * b2 - c2 * b1) / (a1 * b2 - a2 * b1);
    return mix(V, k, t);
  };
  const E = lados.slice(0, 2).map(sobreR);
  return {
    label: "Puntos de intersección de una recta con una pirámide",
    pasos: [
      {
        texto: "Para hallar dónde la recta $r$ atraviesa la pirámide, se hace pasar por $r$ y por el **vértice** $V$ un plano: corta a la pirámide según dos generatrices.",
        items: [...ejes(I), ...aristas([...base, V], [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]], I), pt(I(V), "V", TINTA, 8, -6), seg(I(mix(R1, R2, -0.05)), I(mix(R1, R2, 1.05)), "verde", false, 2.6), txt(I(mix(R1, R2, 1.1)), "r", "verde", 16)],
      },
      {
        texto: "Traza del plano en $XOY$: une la traza $H_r$ de $r$ con la traza $H_s$ de la recta $VR_1$, que también está en el plano. Corta a la base en $1$ y $2$.",
        items: [seg(I(V), I(Hs), AUX, true, 1.2), pt(I(Hr), "Hᵣ", AUX, 6, 14), pt(I(Hs), "Hₛ", AUX, -18, 10), seg(I(Hr), I(Hs), "naranja", false, 1.6), ...lados.map((p, i) => pt(I(p), String(i + 1), "naranja", 6, 14))],
      },
      {
        texto: "Las generatrices $V1$ y $V2$ cortan a $r$ en los puntos de **entrada y salida** $E_1$ y $E_2$. Entre ellos, la recta va por dentro del cuerpo.",
        items: [...lados.map((p) => seg(I(V), I(p), AUX, false, 1.4)), ...E.map((p, i) => pt(I(p), `E${i ? "₂" : "₁"}`, RES, 8, -8)), seg(I(E[0]), I(E[1]), RES, "6 5", 3)],
      },
    ],
  };
};

export const DIAGRAMAS_DT2_CABALLERA: Record<string, Diagrama> = {
  "d2-t14-recta": recta(),
  "d2-t14-planos": planos(),
  "d2-t14-cuerpos": cuerpos(),
  "d2-t14-recta-piramide": rectaPiramide(),
};

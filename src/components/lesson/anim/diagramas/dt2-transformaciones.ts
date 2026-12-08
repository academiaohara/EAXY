import { fl, lin, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Dibujo Técnico 2º Bachillerato, tema 4 del libro (Donostiarra, págs. 37-58): lo que faltaba de transformaciones.
 * Proyectividad y homografía (§1-6), datos de una homología y homologías especiales (§10-11), ejes de la elipse
 * afín de una circunferencia (§14) e inversión (§15-20). Todo se calcula.
 */

const TINTA: Color = "blanco";
const SOL: Color = "naranja";
const AUX: Color = "azul";
const G = 3;
const F = 1.2;
const fina = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, false, F);
const gruesa = (a: Pt, b: Pt, c: Color = SOL): Item => seg(a, b, c, false, G);
const recta = (a: Pt, b: Pt, c: Color = TINTA): Item => seg(a, b, c, false, 2);
const eje = (a: Pt, b: Pt, c: Color = AUX): Item => seg(a, b, c, "14 4 2 4", 1.8);
const circulo = (c: Pt, r: number, col: Color = TINTA, w = 2, d?: boolean): Item => ({ t: "circ", c, r, col, f: 0, w, d });
const tri = (p: Pt[], c: Color = TINTA, w = 2.4): Item => lin([...p, p[0]], c, false, w);

const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const sobre = (a: Pt, b: Pt, t: number): Pt => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
const medio = (a: Pt, b: Pt): Pt => sobre(a, b, 0.5);
const unit = (a: Pt, b: Pt): Pt => { const d = dist(a, b); return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
function corte(p1: Pt, p2: Pt, p3: Pt, p4: Pt): Pt {
  const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]);
  const t = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / d;
  return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])];
}
const enY = (a: Pt, b: Pt, y: number): Pt => corte(a, b, [0, y], [1, y]);
function cortesCirc(a: Pt, ra: number, b: Pt, rb: number): [Pt, Pt] {
  const d = dist(a, b);
  const x = (d * d + ra * ra - rb * rb) / (2 * d);
  const h = Math.sqrt(Math.max(0, ra * ra - x * x));
  const u: Pt = [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
  const m: Pt = [a[0] + u[0] * x, a[1] + u[1] * x];
  return [[m[0] + u[1] * h, m[1] - u[0] * h], [m[0] - u[1] * h, m[1] + u[0] * h]];
}

/* ───────────── Lección 1: proyectividad y homografía (§1-6) ───────────── */

const proyectividad = (): Diagrama => {
  const r1: Pt = [60, 280], r2: Pt = [560, 260];
  const enR = (x: number): Pt => [x, r1[1] + ((x - r1[0]) * (r2[1] - r1[1])) / (r2[0] - r1[0])];
  const serie = [130, 220, 320, 450].map(enR);
  const O: Pt = [250, 60];
  const s1: Pt = [80, 150], s2: Pt = [560, 210];
  const seccion = serie.map((p) => corte(O, p, s1, s2));
  /* segunda proyección desde O' (debajo de r) sobre t, por encima de s */
  const O2: Pt = [330, 350];
  const t1: Pt = [80, 70], t2: Pt = [560, 110];
  const seccion2 = seccion.map((p) => corte(O2, p, t1, t2));
  const nombres = ["A", "B", "C", "D"];
  return {
    label: "Proyectividad: proyección y sección",
    pasos: [
      {
        texto: "Las **formas fundamentales** de primera categoría son la **serie rectilínea** (puntos de una recta $r$) y el **haz de rectas** (rectas por un punto, el vértice). Al **proyectar** la serie $A, B, C, D$ desde un punto $O$ se obtiene un haz.",
        items: [recta(r1, r2), txt([566, 264], "r", TINTA, 15, "start"), ...serie.map((p, i) => pt(p, nombres[i], TINTA, -4, 18)), pt(O, "O", SOL, 8, -6), ...serie.map((p) => fina(O, sobre(O, p, 1.15), SOL))],
      },
      {
        texto: "Al **cortar** ese haz con otra recta $s$ se obtiene otra serie, $A', B', C', D'$. Las dos series son **perspectivas**: los pares de puntos correspondientes están alineados con $O$.",
        items: [recta(s1, s2, AUX), txt([566, 214], "s", AUX, 15, "start"), ...seccion.map((p, i) => pt(p, `${nombres[i]}'`, AUX, 6, -8))],
      },
      {
        texto: "Encadenando proyecciones y secciones (desde $O'$ sobre $t$) se pasa de una forma a otra: las formas así relacionadas son **proyectivas**. Una transformación que hace corresponder punto a punto y recta a recta es una **homografía**: traslación, giro, simetría, homotecia, **homología** y **afinidad**.",
        items: [recta(t1, t2, "verde"), pt(O2, "O'", "verde", 8, -6), ...seccion.map((p, i) => fina(O2, seccion2[i], "verde")), ...seccion2.map((p, i) => pt(p, `${nombres[i]}''`, "verde", -6, -10))],
      },
    ],
  };
};

/* ───────────── Lección 2: datos que definen una homología y homologías especiales (§10-11) ───────────── */

const homologiaDatos = (): Diagrama => {
  /* homología de eje horizontal y = e y centro O, definida por A → A' */
  const e = 300;
  const O: Pt = [300, 40];
  const A: Pt = [250, 120], B: Pt = [360, 150];
  const Ap = sobre(O, A, 1.9);
  const n1 = enY(A, B, e);
  const Bp = corte(n1, Ap, O, B);
  /* recta límite: puntos cuyo homólogo es impropio; RL a la altura y_L */
  const cr = (s: number) => s / (s - 1);
  const sA = (A[1] - O[1]) / (e - O[1]), sAp = (Ap[1] - O[1]) / (e - O[1]);
  const mu = cr(sA) / cr(sAp);
  const yL = O[1] + (mu / (mu - 1)) * (e - O[1]);
  const M = enY(A, B, yL);
  /* el homólogo de AB pasa por 1 y es paralelo a OM */
  const dirOM: Pt = [M[0] - O[0], M[1] - O[1]];
  const Ap2 = corte(n1, [n1[0] + dirOM[0], n1[1] + dirOM[1]], O, A);
  /* homologías especiales */
  const H: Pt = [140, 220];
  const T = [[200, 180], [260, 150], [250, 210]] as Pt[];
  const T2 = T.map((p) => sobre(H, p, 2.1));
  return {
    label: "Datos que definen una homología y homologías especiales",
    pasos: [
      {
        texto: "**Dados el centro $O$, el eje $e$ y un par $A$, $A'$**: el homólogo de otro punto $B$ está en el rayo $OB$ y en la recta $1A'$, siendo $1$ el corte de $AB$ con el eje. Se repite para cada vértice.",
        solo: true,
        items: [eje([60, e], [560, e]), txt([566, e + 4], "e", AUX, 15, "start"), pt(O, "O", "gris", 10, -2), fina(O, Ap), fina(O, sobre(O, Bp, 1.05)), fina(A, n1, TINTA), fina(n1, Bp, SOL), pt(A, "A", TINTA, -16, -2), pt(B, "B", TINTA, 8, -4), pt(Ap, "A'", SOL, -20, 4), pt(Bp, "B'", SOL, 8, 4), pt(n1, "1", AUX, -4, 18)],
      },
      {
        texto: "**Dados el centro, el eje y la recta límite $RL$**: la recta $AB$ corta a $RL$ en $M$, cuyo homólogo es impropio; así, la homóloga de $AB$ pasa por $1$ y es **paralela a $OM$**. Su corte con el rayo $OA$ es $A'$.",
        solo: true,
        items: [eje([60, e], [560, e]), txt([566, e + 4], "e", AUX, 15, "start"), eje([60, yL], [560, yL], "verde"), txt([566, yL + 4], "RL", "verde", 14, "start"), pt(O, "O", "gris", 10, -2), fina(A, n1, TINTA), fina(sobre(A, n1, -0.3), A, TINTA), pt(M, "M", "verde", 8, -6), fina(O, M, "verde"), fina(n1, sobre(n1, Ap2, 1.2), SOL), fina(O, Ap2), pt(A, "A", TINTA, -16, -2), pt(Ap2, "A'", SOL, -20, 4), pt(n1, "1", AUX, -4, 18)],
      },
      {
        texto: "**Homologías especiales**: con el **eje impropio** (en el infinito) las rectas homólogas son paralelas y queda una **homotecia** de centro $O$ ($OA'/OA$ constante); si además la razón es $-1$, una **simetría central**. Con el **centro impropio**, una **afinidad**; con eje y centro impropios, una **traslación**.",
        solo: true,
        items: [pt(H, "O", "gris", -16, 4), tri(T), tri(T2, SOL), ...T.map((p, i) => fina(H, T2[i])), txt([430, 340], "homotecia: OA'/OA = 2,1", SOL, 14)],
      },
    ],
  };
};

/* ───────────── Lección 4: ejes de la elipse afín de una circunferencia (§14, Figs. 38-39) ───────────── */

const elipseEjes = (): Diagrama => {
  /* afinidad de eje e (recta por E0 con dirección u), dirección d y razón K = −3/4 */
  const E0: Pt = [330, 210];
  const u = unit([280, 30], [380, 380]);
  const d = unit([0, 0], [1, -0.12]);
  const K = -0.75;
  /* coordenadas en la base (u, d): X = E0 + s·u + w·d */
  const base = (X: Pt) => { const det = u[0] * d[1] - u[1] * d[0]; const x = X[0] - E0[0], y = X[1] - E0[1]; return [(x * d[1] - y * d[0]) / det, (u[0] * y - u[1] * x) / det] as [number, number]; };
  const af = (X: Pt): Pt => { const [s, w] = base(X); return [E0[0] + s * u[0] + K * w * d[0], E0[1] + s * u[1] + K * w * d[1]]; };
  const Q: Pt = [170, 190];
  const R = 70;
  const Qp = af(Q);
  const circ = Array.from({ length: 73 }, (_, i) => { const t = (i / 72) * 2 * Math.PI; return [Q[0] + R * Math.cos(t), Q[1] - R * Math.sin(t)] as Pt; });
  const elipse = circ.map(af);
  /* diámetros perpendiculares cualesquiera y sus conjugados */
  const A: Pt = [Q[0], Q[1] - R], C: Pt = [Q[0], Q[1] + R], B: Pt = [Q[0] - R, Q[1]], Dd: Pt = [Q[0] + R, Q[1]];
  /* ejes: circunferencia por Q y Q' con centro P en el eje */
  const Mq = medio(Q, Qp);
  const perp: Pt = [Mq[0] - (Qp[1] - Q[1]), Mq[1] + (Qp[0] - Q[0])];
  const P = corte(Mq, perp, E0, [E0[0] + u[0], E0[1] + u[1]]);
  const rP = dist(P, Q);
  /* la circunferencia de centro P (en el eje) corta al eje en P ± r·u */
  const D1: Pt = [P[0] + rP * u[0], P[1] + rP * u[1]];
  const D2: Pt = [P[0] - rP * u[0], P[1] - rP * u[1]];
  const ejeA = (D: Pt) => { const v = unit(Q, D); return [[Q[0] - R * v[0], Q[1] - R * v[1]] as Pt, [Q[0] + R * v[0], Q[1] + R * v[1]] as Pt]; };
  const [a1, a2] = ejeA(D1);
  const [b1, b2] = ejeA(D2);
  return {
    label: "Ejes de la elipse afín de una circunferencia",
    pasos: [
      {
        texto: "Afinidad de eje $e$, dirección $d$ y razón $K = -3/4$. La circunferencia de centro $Q$ se transforma en una **elipse** de centro $Q'$: se halla $Q'$ por la paralela a $d$ y la razón.",
        items: [eje([E0[0] - 200 * u[0], E0[1] - 200 * u[1]], [E0[0] + 200 * u[0], E0[1] + 200 * u[1]]), txt([E0[0] + 206 * u[0], E0[1] + 206 * u[1]], "e", AUX, 15, "start"), fl([440, 60], [440 + 60 * d[0], 60 + 60 * d[1]], "gris", 1.6), txt([436, 56], "d", "gris", 14, "end"), lin(circ, TINTA, false, 2), pt(Q, "Q", TINTA, -16, 4), fina(Q, Qp), lin(elipse, SOL, false, G), pt(Qp, "Q'", SOL, 8, -6)],
      },
      {
        texto: "Dos diámetros **perpendiculares** de la circunferencia, $AC$ y $BD$, se transforman en dos diámetros **conjugados** de la elipse, $A'C'$ y $B'D'$, que en general **no** son perpendiculares.",
        items: [fina(A, C, TINTA), fina(B, Dd, TINTA), fina(af(A), af(C), SOL), fina(af(B), af(Dd), SOL)],
        dura: 1,
      },
      {
        texto: "Para los **ejes**: la circunferencia que pasa por $Q$ y $Q'$ con centro en el eje (en la mediatriz de $QQ'$) corta al eje en $1$ y $2$. Los diámetros $Q1$ y $Q2$ son perpendiculares (arco capaz de 90°) y sus homólogos $Q'1$ y $Q'2$ también: son los **ejes** de la elipse.",
        items: [circulo(P, rP, "verde", 1.3, true), pt(P, "", "verde"), pt(D1, "1", AUX, 8, 4), pt(D2, "2", AUX, 8, 4), fina(Q, D1, "verde"), fina(Q, D2, "verde"), gruesa(af(a1), af(a2)), gruesa(af(b1), af(b2)), fina(a1, a2, TINTA), fina(b1, b2, TINTA)],
      },
    ],
  };
};

/* ───────────── Lección 6: inversión (§15-18) ───────────── */

const inversion = (): Diagrama => {
  const O: Pt = [200, 200];
  const k = 100; // √K: radio de la circunferencia de puntos dobles
  const A: Pt = [420, 230];
  const OA = dist(O, A);
  const Ap = sobre(O, A, (k * k) / (OA * OA));
  const Am = sobre(O, A, -(k * k) / (OA * OA));
  /* tangente desde A a la c.p.d.: M en la circunferencia de diámetro OA */
  const [M] = cortesCirc(O, k, medio(O, A), OA / 2).sort((p, q) => p[1] - q[1]);
  /* dos pares de puntos inversos son concíclicos */
  const B: Pt = [380, 90];
  const OB = dist(O, B);
  const Bp = sobre(O, B, (k * k) / (OB * OB));
  /* circunferencia por A, A', B */
  const circ3 = (p: Pt, q: Pt, r: Pt) => { const D = 2 * (p[0] * (q[1] - r[1]) + q[0] * (r[1] - p[1]) + r[0] * (p[1] - q[1])); const ux = ((p[0] ** 2 + p[1] ** 2) * (q[1] - r[1]) + (q[0] ** 2 + q[1] ** 2) * (r[1] - p[1]) + (r[0] ** 2 + r[1] ** 2) * (p[1] - q[1])) / D; const uy = ((p[0] ** 2 + p[1] ** 2) * (r[0] - q[0]) + (q[0] ** 2 + q[1] ** 2) * (p[0] - r[0]) + (r[0] ** 2 + r[1] ** 2) * (q[0] - p[0])) / D; return [ux, uy] as Pt; };
  const Cc = circ3(A, Ap, B);
  return {
    label: "Inversión: definición, puntos dobles y antiparalelas",
    pasos: [
      {
        texto: "Una **inversión** de centro $O$ y potencia $K$ hace corresponder a cada punto $A$ otro $A'$ **alineado con $O$** tal que $OA \\cdot OA' = K$. Si $K > 0$, $A$ y $A'$ quedan al mismo lado de $O$ (**positiva**); si $K < 0$, a distinto lado (**negativa**).",
        items: [pt(O, "O", "gris", -16, 4), fina(sobre(O, A, -0.4), A, "gris"), pt(A, "A", TINTA, 6, 14), pt(Ap, "A'", SOL, -4, 18), pt(Am, "A'₋", AUX, -10, -12), txt([330, 330], "OA · OA' = K", SOL, 16)],
        dura: 1,
      },
      {
        texto: "Si $K > 0$, los puntos a distancia $\\sqrt K$ de $O$ son **dobles**: forman la **circunferencia de puntos dobles** (c.p.d.). Los puntos exteriores se invierten en interiores y al revés. Si $K < 0$ no hay puntos dobles.",
        items: [circulo(O, k, AUX, 1.6, true), txt([O[0] - k * 0.7 - 6, O[1] + k * 0.7 + 14], "c.p.d.", AUX, 14, "end"), fina(O, [O[0] + k * Math.cos(2.4), O[1] - k * Math.sin(2.4)], AUX), txt([O[0] - 40, O[1] - 46], "√K", AUX, 14), pt(O, "O", "gris", -16, 4), fina(O, A), pt(A, "A", TINTA, 6, 14), pt(Ap, "A'", SOL, -4, 18)],
        dura: 1,
      },
      {
        texto: "**Inverso de un punto con la c.p.d.**: desde $A$ se traza la tangente $AM$; la perpendicular por $M$ a $OA$ da $A'$. Es el **teorema del cateto** en el triángulo $OMA$: $OA \\cdot OA' = OM^2 = K$.",
        items: [circulo(O, k, AUX, 1.6, true), pt(O, "O", "gris", -16, 4), fina(O, A), fina(A, M, SOL), fina(O, M, AUX), fina(M, Ap, SOL), pt(M, "M", SOL, -4, -10), pt(A, "A", TINTA, 6, 14), pt(Ap, "A'", SOL, -4, 18)],
        dura: 1,
      },
      {
        texto: "Dos pares de puntos inversos $A, A'$ y $B, B'$ son **concíclicos**: están en una misma circunferencia. Las rectas $AB$ y $A'B'$ son **antiparalelas** respecto de $OA$ y $OB$. Con esto, conocidos $O$ y un par $A$, $A'$, se halla el inverso de cualquier otro punto $B$.",
        items: [pt(O, "O", "gris", -16, 4), fina(O, A), fina(O, B), pt(A, "A", TINTA, 6, 14), pt(Ap, "A'", SOL, -4, 18), pt(B, "B", TINTA, 6, -6), pt(Bp, "B'", SOL, -4, -10), circulo(Cc, dist(Cc, A), "verde", 1.4), fina(A, B, TINTA), fina(Ap, Bp, SOL)],
      },
    ],
  };
};

/* ───────────── Lección 7: figuras inversas de rectas y circunferencias (§19-20) ───────────── */

const inversionFiguras = (): Diagrama => {
  const O: Pt = [220, 210];
  const K = 110 * 110;
  /* recta r que no pasa por O: pie A, inverso A'; la figura inversa es la circunferencia de diámetro OA' */
  const r1: Pt = [90, 330], r2: Pt = [520, 330];
  const A: Pt = [O[0], 330];
  const Ap = sobre(O, A, K / dist(O, A) ** 2);
  const Cr = medio(O, Ap);
  const Bx: Pt = [400, 330];
  const Bp = sobre(O, Bx, K / dist(O, Bx) ** 2);
  /* circunferencia que no pasa por O: inversa homotética de razón K/P */
  const C: Pt = [440, 150];
  const R = 50;
  const dOC = dist(O, C);
  const P = dOC * dOC - R * R;
  const Cp = sobre(O, C, K / P);
  const Rp = (K * R) / P;
  return {
    label: "Figuras inversas de una recta y de una circunferencia",
    pasos: [
      {
        texto: "Una recta que **pasa por el centro** $O$ es **doble**: su inversa es ella misma. Una recta $r$ que **no pasa por $O$** se invierte en una **circunferencia que pasa por $O$**: con el pie $A$ de la perpendicular desde $O$ y su inverso $A'$, es la de diámetro $OA'$.",
        items: [recta(r1, r2), txt([526, 334], "r", TINTA, 15, "start"), pt(O, "O", "gris", -16, 4), fina(O, A), pt(A, "A", TINTA, 6, 16), pt(Ap, "A'", SOL, 8, 4), circulo(Cr, dist(Cr, O), SOL, 2.2), fina(O, Bx), pt(Bx, "B", TINTA, -4, 16), pt(Bp, "B'", SOL, 6, -6)],
        dura: 1,
      },
      {
        texto: "Al revés, una circunferencia que **pasa por $O$** se invierte en una **recta** perpendicular a la que une $O$ con su centro. Si la recta es tangente o secante a la c.p.d., los puntos comunes son dobles.",
        items: [recta(r1, r2), pt(O, "O", "gris", -16, 4), circulo(Cr, dist(Cr, O), SOL, 2.2), fina(O, A, AUX), circulo(O, Math.sqrt(K), AUX, 1.2, true)],
        dura: 1,
      },
      {
        texto: "Una circunferencia que **no pasa por $O$** se invierte en **otra circunferencia**, que además es **homotética** de la primera desde $O$, con razón $K/P$ ($P$: potencia de $O$ respecto de la circunferencia dada).",
        items: [pt(O, "O", "gris", -16, 4), circulo(C, R, TINTA, 2.2), pt(C, "C", TINTA, 6, -6), circulo(Cp, Rp, SOL, 2.2), pt(Cp, "", SOL), fina(O, sobre(O, C, 1.3)), fina(O, sobre(O, [C[0], C[1] - R], 1.25)), fina(O, sobre(O, [C[0], C[1] + R], 1.25)), circulo(O, Math.sqrt(K), AUX, 1.2, true)],
      },
    ],
  };
};

export const DIAGRAMAS_DT2_TRANSFORMACIONES: Record<string, Diagrama> = {
  "d2-t4-proyectividad": proyectividad(),
  "d2-t4-homologia-datos": homologiaDatos(),
  "d2-t4-elipse-ejes": elipseEjes(),
  "d2-t4-inversion": inversion(),
  "d2-t4-inversion-figuras": inversionFiguras(),
};

import { arc, fl, lin, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Dibujo Técnico 2º Bachillerato, tema 1 del libro (Donostiarra, págs. 11-18): trazados en el plano.
 * Todo se calcula: cortes, bisectrices, arcos capaces y medias proporcionales.
 */

const TINTA: Color = "blanco";
const SOL: Color = "naranja";
const AUX: Color = "azul";
const G = 3;
const F = 1.2;
const fina = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, false, F);
const gruesa = (a: Pt, b: Pt, c: Color = SOL): Item => seg(a, b, c, false, G);
const recta = (a: Pt, b: Pt, c: Color = TINTA): Item => seg(a, b, c, false, 2.2);
const circulo = (c: Pt, r: number, col: Color = TINTA, w = 2.2, d?: boolean): Item => ({ t: "circ", c, r, col, f: 0, w, d });

const rad = (d: number) => (d * Math.PI) / 180;
const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const sobre = (a: Pt, b: Pt, t: number): Pt => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
const pol = (c: Pt, r: number, deg: number): Pt => [c[0] + r * Math.cos(rad(deg)), c[1] - r * Math.sin(rad(deg))];
const ang = (c: Pt, p: Pt) => (Math.atan2(-(p[1] - c[1]), p[0] - c[0]) * 180) / Math.PI;

/* ───────────── Lección 1: bisectriz de un ángulo mixtilíneo (§5, Fig. 6) ───────────── */

const mixtilineo = (): Diagrama => {
  /* recta r horizontal por O' y arco s que sale de O' a 45° y se curva hacia abajo (centro C debajo a la derecha) */
  const O1: Pt = [100, 280];
  const r2: Pt = [560, 280];
  const R = 300;
  const C: Pt = [O1[0] + R * Math.SQRT1_2, O1[1] + R * Math.SQRT1_2];
  const a0 = ang(C, O1);
  const arcoS = arc(C, R, a0 - 70, a0, TINTA, 2.2);
  /* puntos que equidistan k de r (paralela y = 280 − k) y de s (concéntrica de radio R − k), los más cercanos a O' */
  const ks = [6, 12, 18, 24, 30, 36];
  const puntos: Pt[] = ks.map((k) => {
    const y = O1[1] - k;
    const dx = Math.sqrt((R - k) ** 2 - (y - C[1]) ** 2);
    return [C[0] - dx, y];
  });
  const paralela = (k: number) => fina([O1[0], O1[1] - k], [O1[0] + 300, O1[1] - k], AUX);
  return {
    label: "Bisectriz de un ángulo mixtilíneo",
    pasos: [
      {
        texto: "Un **ángulo mixtilíneo** lo forman una recta $r$ y un arco $s$ que se cortan en $O'$. Su bisectriz es el lugar de los puntos que **equidistan** de los dos lados: es una **curva**.",
        items: [recta(O1, r2), arcoS, pt(O1, "O'", TINTA, -18, 4), txt([r2[0] + 6, r2[1] + 4], "r", TINTA, 15, "start"), txt(pol(C, R + 16, a0 - 30), "s", TINTA, 15)],
      },
      {
        texto: "Se trazan **paralelas** a $r$ y **arcos concéntricos** a $s$ separados por distancias iguales ($1$, $2$, $3$…). Cada paralela corta al arco de la misma distancia en un punto que equidista de $r$ y de $s$.",
        items: ks.flatMap((k, i) => [paralela(k), arc(C, R - k, a0 - 30, a0 + 2, "gris", F), pt(puntos[i], "", SOL)]),
        dura: 1,
      },
      {
        texto: "Uniendo los puntos con $O'$ se obtiene la **bisectriz curva**. El ángulo **curvilíneo** (dos arcos) se resuelve igual, con arcos concéntricos a los dos lados.",
        items: [lin([O1, ...puntos], SOL, false, G), ...puntos.map((p) => pt(p, "", SOL))],
      },
    ],
  };
};

/* ───────────── Lección 2: ángulos con el compás (§7, Figs. 8-13) ───────────── */

const angulos = (): Diagrama => {
  const O: Pt = [300, 270];
  const R = 150;
  const base = [recta(O, pol(O, 230, 0)), txt(pol(O, 240, 0), "a", TINTA, 15)];
  const caso = (deg: number, nombre: string, texto: string, aux: Item[]) => ({
    texto,
    solo: true,
    items: [...base, ...aux, gruesa(O, pol(O, 230, deg)), arc(O, 60, 0, deg, SOL, 1.6), txt(pol(O, 82, deg / 2), nombre, SOL, 15)],
  });
  return {
    label: "Construcción de ángulos con el compás",
    pasos: [
      caso(37.5, "37° 30'", "**37° 30'**: es la mitad de 75° (= 60° + 15°). Se construye 75° y se traza su **bisectriz**.", [fina(O, pol(O, 230, 75)), arc(O, R, 0, 75, "gris", F), pt(pol(O, R, 75), "", "gris")]),
      caso(105, "105°", "**105° = 90° + 15°**: sobre la perpendicular se añade la mitad de 30°, llevando con el compás la cuerda correspondiente.", [fina(O, pol(O, 230, 90)), arc(O, R, 0, 105, "gris", F)]),
      caso(120, "120°", "**120° = 2 · 60°**: con el radio se llevan dos cuerdas iguales al radio sobre el arco desde $a$.", [arc(O, R, 0, 120, "gris", F), pt(pol(O, R, 60), "", "gris"), pt(pol(O, R, 120), "", "gris")]),
      caso(135, "135°", "**135° = 90° + 45°**: la bisectriz del ángulo recto entre la perpendicular y la prolongación de $a$.", [fina(O, pol(O, 230, 90)), fina(O, pol(O, 230, 180)), arc(O, R, 90, 180, "gris", F)]),
      caso(150, "150°", "**150° = 90° + 60°**: sobre la perpendicular se lleva una cuerda igual al radio.", [fina(O, pol(O, 230, 90)), arc(O, R, 90, 150, "gris", F), pt(pol(O, R, 150), "", "gris")]),
    ],
  };
};

/* ───────────── Lección 3: arco capaz (§8, Figs. 14-15) y cuadrilátero inscriptible (§10, Figs. 17-18) ───────────── */

const arcoCapaz = (): Diagrama => {
  const P: Pt = [190, 270], Q: Pt = [410, 270];
  const A = 55;
  const R = dist(P, Q) / (2 * Math.sin(rad(A)));
  const O: Pt = [(P[0] + Q[0]) / 2, P[1] - Math.sqrt(R * R - (dist(P, Q) / 2) ** 2)];
  const vertices = [100, 70, 140].map((d) => pol(O, R, d));
  /* arco capaz: de Q a P por arriba (ángulos crecientes) */
  const arcoP = ang(O, P) < ang(O, Q) ? ang(O, P) + 360 : ang(O, P);
  const r1 = pol(P, 160, -A);
  const perp = pol(P, 200, 90 - A);
  /* cuadrilátero inscrito */
  const C2: Pt = [300, 180];
  const R2 = 120;
  const ABCD = [110, 20, 290, 215].map((d) => pol(C2, R2, d));
  const ang3 = (a: Pt, b: Pt, c: Pt) => { const u = Math.atan2(a[1] - b[1], a[0] - b[0]), v = Math.atan2(c[1] - b[1], c[0] - b[0]); let d = Math.abs(u - v) * 180 / Math.PI; if (d > 180) d = 360 - d; return d; };
  const angA = ang3(ABCD[3], ABCD[0], ABCD[1]), angC = ang3(ABCD[1], ABCD[2], ABCD[3]);
  return {
    label: "Arco capaz y cuadrilátero inscriptible",
    pasos: [
      {
        texto: "Los ángulos inscritos en una circunferencia que abarcan la **misma cuerda** $PQ$ son **iguales**. El arco donde están sus vértices es el **arco capaz** del segmento $PQ$ para ese ángulo.",
        items: [circulo(O, R, "gris", 1.4), recta(P, Q), pt(P, "P", TINTA, -16, 14), pt(Q, "Q", TINTA, 6, 14), ...vertices.flatMap((V) => [fina(V, P, SOL), fina(V, Q, SOL), pt(V, "", SOL)]), txt(pol(O, R + 18, 100), `${A}°`, SOL, 14), txt(pol(O, R + 18, 70), `${A}°`, SOL, 14), txt(pol(O, R + 18, 140), `${A}°`, SOL, 14)],
        dura: 1,
      },
      {
        dura: 1,
        texto: `**Construcción**: mediatriz $m$ de $PQ$; en $P$ se dibuja la recta $r$ que forma ${A}° con $PQ$ (hacia el otro lado); la **perpendicular** a $r$ por $P$ corta a la mediatriz en el centro $O$. El arco de centro $O$ por $P$ y $Q$ es el arco capaz.`,
        items: [recta(P, Q), pt(P, "P", TINTA, -16, 14), pt(Q, "Q", TINTA, 6, 14), seg([O[0], 330], [O[0], 30], "gris", "14 4 2 4", 1.2), txt([O[0] + 6, 40], "m", "gris", 14, "start"), fina(P, r1, AUX), txt([r1[0] + 4, r1[1]], "r", AUX, 14, "start"), fina(P, perp), pt(O, "O", SOL, 8, 4), arc(O, R, ang(O, Q), arcoP, SOL, G), arc(P, 40, -A, 0, AUX, 1.4)],
      },
      {
        texto: "Un **cuadrilátero inscriptible** tiene sus cuatro vértices en una circunferencia. Sus **ángulos opuestos son suplementarios**: suman 180°, porque cada uno es arco capaz del arco que no abarca el otro.",
        solo: true,
        items: [circulo(C2, R2, "gris", 1.4), lin([...ABCD, ABCD[0]], SOL, false, G), ...["A", "B", "C", "D"].map((n, i) => pt(ABCD[i], n, TINTA, i === 1 ? 8 : -16, i === 2 ? 16 : -6)), txt([C2[0], C2[1] + R2 + 34], `Â + Ĉ = ${angA.toFixed(0)}° + ${angC.toFixed(0)}° = 180°`, SOL, 15)],
      },
    ],
  };
};

/* ───────────── Lección 4: proporcionales y teoremas del cateto y de la altura (§11-13, §19) ───────────── */

const proporcionales = (): Diagrama => {
  const a = 200, b = 90;
  /* media proporcional por el teorema del cateto: semicircunferencia de diámetro a, perpendicular en b */
  const O1: Pt = [120, 300];
  const ca = [O1, [O1[0] + a, O1[1]] as Pt];
  const xb = O1[0] + b;
  const Cc: Pt = [O1[0] + a / 2, O1[1]];
  const hC = Math.sqrt((a / 2) ** 2 - (xb - Cc[0]) ** 2);
  const Xc: Pt = [xb, O1[1] - hC];
  /* por la altura: diámetro a + b, perpendicular en el punto de unión */
  const O2: Pt = [80, 300];
  const C2: Pt = [O2[0] + (a + b) / 2, O2[1]];
  const xj = O2[0] + b;
  const Xa: Pt = [xj, O2[1] - Math.sqrt(((a + b) / 2) ** 2 - (xj - C2[0]) ** 2)];
  /* tercera y cuarta proporcional (Tales) */
  const T: Pt = [80, 300];
  const u: Pt = [Math.cos(rad(25)), -Math.sin(rad(25))];
  const ra = 150, rb = 100, rc = 120;
  const Pa: Pt = [T[0] + ra, T[1]], Pb: Pt = [T[0] + ra + rb, T[1]];
  const Qc: Pt = [T[0] + rc * u[0], T[1] + rc * u[1]];
  const k = (ra + rb) / ra;
  const Qx: Pt = [T[0] + rc * k * u[0], T[1] + rc * k * u[1]];
  return {
    label: "Cuarta, tercera y media proporcional",
    pasos: [
      {
        texto: "**Cuarta proporcional** a $a$, $b$ y $c$: el segmento $x$ con $\\dfrac{a}{b} = \\dfrac{c}{x}$. Se construye con el **teorema de Tales**: $a$ y $b$ en un lado, $c$ en el otro, y una paralela. (La **tercera proporcional** es el caso $c = b$.)",
        solo: true,
        items: [recta(T, [T[0] + 420, T[1]]), recta(T, [T[0] + 420 * u[0], T[1] + 420 * u[1]]), gruesa(T, Pa, AUX), gruesa(Pa, Pb, "verde"), gruesa(T, Qc, "gris"), fina(Pa, Qc), fina(Pb, Qx), gruesa(Qc, Qx), txt(sobre(T, Pa, 0.5), "a", AUX, 15), txt([(Pa[0] + Pb[0]) / 2, T[1] + 18], "b", "verde", 15), txt(sobre(T, Qc, 0.45), "c", "gris", 15), txt([(Qc[0] + Qx[0]) / 2 - 10, (Qc[1] + Qx[1]) / 2 - 8], "x", SOL, 16)],
      },
      {
        texto: "**Media proporcional** a $a$ y $b$: $x^2 = a \\cdot b$. **Teorema del cateto**: sobre $a$ como diámetro se levanta la perpendicular en el extremo de $b$; el **cateto** $x$ es media proporcional entre la hipotenusa $a$ y su proyección $b$.",
        solo: true,
        items: [{ t: "arc", c: Cc, r: a / 2, a0: 0, a1: 180, col: "gris", w: 1.4 }, recta(ca[0], ca[1]), gruesa(O1, [xb, O1[1]], AUX), fina([xb, O1[1]], Xc), gruesa(O1, Xc), txt([O1[0] + b / 2, O1[1] + 18], "b", AUX, 15), txt([O1[0] + a - 20, O1[1] + 18], "a", TINTA, 15), txt(sobre(O1, Xc, 0.5), "x", SOL, 16)],
      },
      {
        texto: "**Teorema de la altura**: sobre $a + b$ como diámetro, la perpendicular en el punto de unión es la **altura** $x$ del triángulo rectángulo, media proporcional entre los dos segmentos: $x^2 = a \\cdot b$. (También vale la **potencia**: la tangente desde un punto, $t^2 = a \\cdot b$.)",
        solo: true,
        items: [{ t: "arc", c: C2, r: (a + b) / 2, a0: 0, a1: 180, col: "gris", w: 1.4 }, recta(O2, [O2[0] + a + b, O2[1]]), gruesa(O2, [xj, O2[1]], AUX), gruesa([xj, O2[1]], [O2[0] + a + b, O2[1]], "verde"), gruesa([xj, O2[1]], Xa), fina(O2, Xa), fina([O2[0] + a + b, O2[1]], Xa), txt([O2[0] + b / 2, O2[1] + 18], "b", AUX, 15), txt([xj + a / 2, O2[1] + 18], "a", "verde", 15), txt([xj + 8, (O2[1] + Xa[1]) / 2], "x", SOL, 16, "start")],
      },
    ],
  };
};

const catetoAltura = (): Diagrama => {
  /* triángulo rectángulo en A con hipotenusa CB horizontal */
  const C: Pt = [100, 280], B: Pt = [500, 280];
  const m = 130;
  const D: Pt = [C[0] + m, C[1]];
  const h = Math.sqrt(m * (dist(C, B) - m));
  const A: Pt = [D[0], D[1] - h];
  return {
    label: "Teoremas del cateto y de la altura",
    pasos: [
      {
        texto: "En el triángulo rectángulo $CAB$ (recto en $A$), la **altura** $AD = h$ sobre la hipotenusa $a = CB$ la divide en dos segmentos, $m$ y $n$: las **proyecciones** de los catetos $b$ y $c$.",
        items: [lin([C, A, B, C], TINTA, false, G), fina(A, D, AUX), pt(A, "A", TINTA, -4, -10), pt(C, "C", TINTA, -16, 6), pt(B, "B", TINTA, 6, 6), pt(D, "D", AUX, -4, 18), txt([D[0] + 8, (A[1] + D[1]) / 2], "h", AUX, 15, "start"), txt([(C[0] + D[0]) / 2, C[1] + 20], "m", "verde", 15), txt([(D[0] + B[0]) / 2, C[1] + 20], "n", "verde", 15), txt(sobre(C, A, 0.5), "b", TINTA, 15, "end"), txt(sobre(A, B, 0.5), "c", TINTA, 15, "start")],
      },
      {
        texto: "Los triángulos $CAB$, $CDA$ y $ADB$ son **semejantes**. De ahí, **teorema del cateto**: $b^2 = a \\cdot m$ y $c^2 = a \\cdot n$. **Teorema de la altura**: $h^2 = m \\cdot n$.",
        items: [{ t: "poli", p: [C, D, A], c: "verde", f: 0.15, w: 0 }, { t: "poli", p: [D, B, A], c: AUX, f: 0.12, w: 0 }],
      },
      {
        texto: "Sumando los dos teoremas del cateto: $b^2 + c^2 = a(m + n) = a^2$, el **teorema de Pitágoras**. Un triángulo de lados 3, 4 y 5 es rectángulo porque $5^2 = 4^2 + 3^2$.",
        items: [txt([300, 340], "b² + c² = a·m + a·n = a²", SOL, 16)],
      },
    ],
  };
};

/* ───────────── Lección 5: problemas de máximos y mínimos (§14-15) y equivalencias (§16-18) ───────────── */

const minimos = (): Diagrama => {
  const y = 220;
  const corte = (p1: Pt, p2: Pt): Pt => { const t = (y - p1[1]) / (p2[1] - p1[1]); return [p1[0] + t * (p2[0] - p1[0]), y]; };
  /* máxima diferencia: A y B a distinto lado */
  const A1: Pt = [150, 60], B1: Pt = [330, 290];
  const B1s: Pt = [B1[0], 2 * y - B1[1]];
  const P1 = corte(A1, B1s);
  /* mínima suma: A y B al mismo lado */
  const A2: Pt = [150, 110], B2: Pt = [440, 80];
  const A2s: Pt = [A2[0], 2 * y - A2[1]];
  const P2 = corte(A2s, B2);
  return {
    label: "Problemas de máximos y mínimos con simetrías",
    pasos: [
      {
        texto: "**Diferencia máxima**: $A$ y $B$ están a distinto lado de $r$. Se halla el simétrico $B'$ de $B$; la recta $AB'$ corta a $r$ en $P$, y $PA - PB = AB'$ es la **mayor diferencia** posible.",
        solo: true,
        items: [recta([60, y], [540, y]), txt([546, y + 4], "r", TINTA, 15, "start"), pt(A1, "A", TINTA, -16, -4), pt(B1, "B", TINTA, 8, 4), pt(B1s, "B'", AUX, 8, -4), fina(B1, B1s, AUX), fina(A1, P1, SOL), gruesa(A1, B1s), pt(P1, "P", SOL, 6, -8)],
      },
      {
        texto: "**Suma mínima**: $A$ y $B$ están al mismo lado. Con el simétrico $A'$ de $A$, la recta $A'B$ corta a $r$ en $P$, y $PA + PB = A'B$ es la **menor suma**: el camino de un rayo de luz reflejado.",
        solo: true,
        items: [recta([60, y], [540, y]), txt([546, y + 4], "r", TINTA, 15, "start"), pt(A2, "A", TINTA, -16, -4), pt(B2, "B", TINTA, 8, -4), pt(A2s, "A'", AUX, -20, 4), fina(A2, A2s, AUX), fina(A2s, P2, AUX), gruesa(A2, P2), gruesa(P2, B2), pt(P2, "P", SOL, -4, -10)],
      },
    ],
  };
};

const equivalencias = (): Diagrama => {
  /* cuadratura del círculo: L² = π r · r, media proporcional entre π r y r */
  const r = 60;
  const M: Pt = [120, 300];
  const pr = Math.PI * r;
  const N: Pt = [M[0] + r + pr, M[1]];
  const Cm: Pt = [(M[0] + N[0]) / 2, M[1]];
  const Aj: Pt = [M[0] + r, M[1]];
  const L = Math.sqrt(r * pr);
  const D: Pt = [Aj[0], Aj[1] - L];
  /* círculo equivalente a una elipse: r² = a · b */
  const O: Pt = [300, 190];
  const ea = 160, eb = 80;
  const re = Math.sqrt(ea * eb);
  return {
    label: "Figuras equivalentes: cuadratura del círculo y círculo equivalente a una elipse",
    pasos: [
      {
        texto: "**Cuadratura del círculo**: el cuadrado de igual área que un círculo de radio $r$ tiene lado $L$ con $L^2 = \\pi r^2 = \\pi r \\cdot r$: es la **media proporcional** entre $r$ y la semicircunferencia rectificada $\\pi r$ (aproximada, porque $\\pi$ es irracional).",
        solo: true,
        items: [circulo([Aj[0] + 140, M[1] - r - 10], r, TINTA, 2), { t: "arc", c: Cm, r: (r + pr) / 2, a0: 0, a1: 180, col: "gris", w: 1.4 }, recta(M, N), gruesa(M, Aj, AUX), gruesa(Aj, N, "verde"), gruesa(Aj, D), { t: "poli", p: [Aj, D, [D[0] - L, D[1]], [Aj[0] - L, Aj[1]]], c: SOL, f: 0.12, w: 2.2 }, txt([(M[0] + Aj[0]) / 2, M[1] + 18], "r", AUX, 15), txt([(Aj[0] + N[0]) / 2, M[1] + 18], "π r", "verde", 15), txt([Aj[0] + 8, (Aj[1] + D[1]) / 2], "L", SOL, 16, "start")],
      },
      {
        texto: "**Círculo equivalente a una elipse**: $\\pi r^2 = \\pi a b$, luego $r^2 = a \\cdot b$. El radio es la **media proporcional** entre los semiejes.",
        solo: true,
        items: [lin(Array.from({ length: 73 }, (_, i) => { const t = (i / 72) * 2 * Math.PI; return [O[0] + ea * Math.cos(t), O[1] - eb * Math.sin(t)] as Pt; }), TINTA, false, G), circulo(O, re, AUX, 2.2), fina(O, [O[0] + ea, O[1]]), fina(O, [O[0], O[1] - eb]), txt([O[0] + ea / 2, O[1] + 18], "a", TINTA, 15), txt([O[0] - 12, O[1] - eb / 2], "b", TINTA, 15, "end"), txt([O[0] + re + 10, O[1] - 30], `r = √(a·b)`, AUX, 15, "start")],
      },
      {
        texto: "Con el mismo recurso se transforma un **pentágono** en un **triángulo** equivalente (con paralelas a las diagonales) y este en un **cuadrado** de lado $L = \\sqrt{b \\cdot h/2}$: siempre una media proporcional.",
        solo: true,
        items: [lin([...[90, 162, 234, 306, 18].map((d) => pol([300, 190], 110, d)), pol([300, 190], 110, 90)], TINTA, false, G), fl([430, 190], [500, 190], SOL, 2), { t: "poli", p: [[510, 120], [580, 120], [580, 190], [510, 190]], c: SOL, f: 0.12, w: 2.2 }],
      },
    ],
  };
};

export const DIAGRAMAS_DT2_TRAZADOS: Record<string, Diagrama> = {
  "d2-t1-mixtilineo": mixtilineo(),
  "d2-t1-angulos": angulos(),
  "d2-t1-arco-capaz": arcoCapaz(),
  "d2-t1-proporcionales": proporcionales(),
  "d2-t1-cateto-altura": catetoAltura(),
  "d2-t1-minimos": minimos(),
  "d2-t1-equivalencias": equivalencias(),
};

import { arc, lin, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Dibujo Técnico 2º Bachillerato, tema 2 del libro (Donostiarra, págs. 19-28): lo que faltaba de potencia.
 * Casos del eje radical (§3.3.2 y §3.5-3.7), circunferencias coaxiales (§4), sección áurea (§6-8) y rectángulo áureo (§9).
 */

const TINTA: Color = "blanco";
const SOL: Color = "naranja";
const AUX: Color = "azul";
const G = 3;
const F = 1.2;
const fina = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, false, F);
const gruesa = (a: Pt, b: Pt, c: Color = SOL): Item => seg(a, b, c, false, G);
const eje = (a: Pt, b: Pt, c: Color = AUX): Item => seg(a, b, c, false, 2.2);
const circulo = (c: Pt, r: number, col: Color = TINTA, w = 2.2, d?: boolean): Item => ({ t: "circ", c, r, col, f: 0, w, d });
const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const sobre = (a: Pt, b: Pt, t: number): Pt => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
const FI = (1 + Math.sqrt(5)) / 2;

/* ───────────── Casos del eje radical ───────────── */

const ejeRadicalCasos = (): Diagrama => {
  /* segundo procedimiento: punto medio de una tangente común exterior */
  const O1: Pt = [170, 210], r1 = 60, O2: Pt = [430, 210], r2 = 90;
  const D = dist(O1, O2);
  const d: Pt = [(O2[0] - O1[0]) / D, (O2[1] - O1[1]) / D];
  const s = (r2 - r1) / D;
  /* normal n con n·d = s (una de las dos tangentes exteriores) */
  const n: Pt = [s * d[0] + Math.sqrt(1 - s * s) * d[1], s * d[1] - Math.sqrt(1 - s * s) * d[0]];
  const T1: Pt = [O1[0] - r1 * n[0], O1[1] - r1 * n[1]];
  const T2: Pt = [O2[0] - r2 * n[0], O2[1] - r2 * n[1]];
  const P = sobre(T1, T2, 0.5);
  /* circunferencia y punto */
  const C1: Pt = [200, 200], rc = 80, Q: Pt = [440, 200];
  const xe = C1[0] + (dist(C1, Q) ** 2 + rc * rc) / (2 * dist(C1, Q));
  const M: Pt = [xe, 90];
  const tM = Math.sqrt(dist(M, C1) ** 2 - rc * rc);
  return {
    label: "Casos del eje radical",
    pasos: [
      {
        texto: "Circunferencias **exteriores**, segundo procedimiento: el punto medio $P$ de una **tangente común** $T_1T_2$ está a la misma distancia $\\sqrt{K}$ de los dos puntos de tangencia, así que tiene igual potencia. El eje radical es la perpendicular a $O_1O_2$ por $P$ (no la mediatriz de $T_1T_2$).",
        solo: true,
        items: [circulo(O1, r1), circulo(O2, r2), fina(O1, O2), seg(sobre(T1, T2, -0.2), sobre(T1, T2, 1.2), TINTA, false, 1.6), pt(T1, "T₁", TINTA, -10, -10), pt(T2, "T₂", TINTA, 4, -10), pt(P, "P", SOL, -4, -12), fina(O1, T1), fina(O2, T2), eje([P[0], 30], [P[0], 340]), pt(O1, "O₁", TINTA, -8, 18), pt(O2, "O₂", TINTA, -8, 18)],
      },
      {
        texto: "**Una circunferencia y un punto** $O_2$ (circunferencia de radio cero): la potencia respecto del punto es el cuadrado de la distancia. Desde un punto $M$ del eje, la tangente a la circunferencia mide lo mismo que $MO_2$.",
        solo: true,
        items: [circulo(C1, rc), pt(Q, "O₂", TINTA, 6, 16), pt(C1, "O₁", TINTA, -8, 18), eje([xe, 30], [xe, 340]), pt(M, "M", AUX, 8, -6), fina(M, Q, SOL), circulo(M, tM, SOL, 1.2, true)],
      },
      {
        texto: "**Dos puntos**: el eje radical es su **mediatriz**. **Una circunferencia y una recta** (circunferencia de radio infinito): el eje radical es **la propia recta**.",
        solo: true,
        items: [pt([140, 120], "O₁", TINTA, -8, -10), pt([260, 120], "O₂", TINTA, 4, -10), fina([140, 120], [260, 120]), eje([200, 40], [200, 200]), circulo([420, 220], 70), eje([330, 330], [540, 90]), txt([548, 90], "r = e", AUX, 15, "start")],
      },
    ],
  };
};

/* ───────────── Circunferencias coaxiales ───────────── */

const coaxiales = (): Diagrama => {
  const E: Pt = [300, 200]; // pie del eje radical en la recta de centros
  const k = 60; // √potencia del pie: puntos límite a ±k
  const familia = [75, 100, 135].flatMap((c) => [c, -c]).map((c) => ({ c: [E[0] + c, E[1]] as Pt, r: Math.sqrt(c * c - k * k) }));
  const ortogonales = [0, -70, 70].map((dy) => ({ c: [E[0], E[1] + dy] as Pt, r: Math.sqrt(k * k + dy * dy) }));
  return {
    label: "Circunferencias coaxiales",
    pasos: [
      {
        dura: 2,
        texto: "Las circunferencias que tienen **el mismo eje radical** forman un **haz de circunferencias coaxiales**. Sus centros están en una recta perpendicular al eje.",
        items: [fina([40, E[1]], [560, E[1]]), eje([E[0], 20], [E[0], 380]), ...familia.map((f) => circulo(f.c, f.r, TINTA, 1.8))],
      },
      {
        dura: 1,
        texto: "Desde cualquier punto del eje, las tangentes a todas las circunferencias del haz miden lo mismo, $\\sqrt{K}$: la circunferencia de ese radio las corta a todas **ortogonalmente**. Estas circunferencias forman otro haz, que pasa por los dos **puntos límite**.",
        items: [...ortogonales.map((o) => circulo(o.c, o.r, SOL, 1.4, true)), pt([E[0] - k, E[1]], "", SOL), pt([E[0] + k, E[1]], "", SOL)],
      },
      {
        texto: "Si las dos primeras circunferencias son **secantes**, todas las del haz pasan por sus dos puntos de corte; si son **tangentes**, todas son tangentes al eje en el mismo punto.",
        solo: true,
        items: [fina([40, E[1]], [560, E[1]]), eje([E[0], 20], [E[0], 380]), ...[-90, 0, 80, 160].map((c) => circulo([E[0] + c, E[1]], Math.sqrt(c * c + k * k), TINTA, 1.8)), pt([E[0], E[1] - k], "", SOL), pt([E[0], E[1] + k], "", SOL)],
      },
    ],
  };
};

/* ───────────── Sección áurea (§6-8, Fig. 28) ───────────── */

const seccionAurea = (): Diagrama => {
  const P: Pt = [110, 300], T: Pt = [390, 300];
  const m = dist(P, T);
  const O: Pt = [T[0], T[1] - m / 2];
  const PO = dist(P, O);
  const A = sobre(P, O, (PO - m / 2) / PO);
  const A2 = sobre(P, O, (PO + m / 2) / PO);
  const x = PO - m / 2;
  const S: Pt = [P[0] + x, P[1]];
  return {
    label: "Sección áurea de un segmento",
    pasos: [
      {
        texto: "El punto $A$ divide al segmento $m$ en **media y extrema razón** cuando la parte mayor $x$ es media proporcional entre el segmento entero y la parte menor: $\\dfrac{m}{x} = \\dfrac{x}{m - x}$. Entonces $x$ es la **sección áurea** de $m$, y $m = 1{,}618\\,x$ (el número de oro $\\varphi$).",
        items: [seg(P, T, TINTA, false, 2.2), gruesa(P, S), pt(P, "P", TINTA, -14, 16), pt(T, "T", TINTA, 6, 16), pt(S, "A", SOL, -4, 18), txt([(P[0] + S[0]) / 2, P[1] - 10], "x", SOL, 15), txt([(S[0] + T[0]) / 2, P[1] - 10], "m − x", TINTA, 15)],
        dura: 1,
      },
      {
        texto: "**Construcción**: como $m^2 = x(x + m)$, $m$ es la tangente desde $P$ a una circunferencia de **diámetro** $m$ tangente en $T$. La recta $PO$ la corta en $A$ y $A'$: $PA = x$ es la sección áurea de $m$, y $PA' = x + m$.",
        items: [seg(P, T, TINTA, false, 2.2), pt(P, "P", TINTA, -14, 16), pt(T, "T", TINTA, 6, 16), fina(T, [T[0], 20]), circulo(O, m / 2, "gris", 1.4), pt(O, "O", "gris", 8, 4), fina(P, A2), gruesa(P, A), pt(A, "A", SOL, -6, -10), pt(A2, "A'", TINTA, 6, -6), arc(P, x, 0, (Math.atan2(-(A[1] - P[1]), A[0] - P[0]) * 180) / Math.PI, "gris", F), pt(S, "", SOL)],
      },
      {
        texto: "Propiedades: si a $m$ se le suma su áureo, $x + m$ tiene a $m$ por sección áurea; y la parte menor $m - x$ es la sección áurea de $x$. Así sale una serie de segmentos en la que cada uno es la suma de los dos anteriores.",
        items: [txt([300, 345], `φ = (1 + √5)/2 ≈ ${FI.toFixed(3)}`, SOL, 16)],
      },
    ],
  };
};

/* ───────────── Rectángulo áureo (§9, Fig. 30) ───────────── */

const rectanguloAureo = (): Diagrama => {
  const A: Pt = [120, 300];
  const s = 160;
  const B: Pt = [A[0] + s, A[1]], C: Pt = [A[0] + s, A[1] - s], D: Pt = [A[0], A[1] - s];
  const M: Pt = [A[0] + s / 2, A[1]];
  const R = dist(M, C);
  const E: Pt = [M[0] + R, A[1]];
  const Fp: Pt = [E[0], D[1]];
  /* cuadrados sucesivos y arcos de la espiral */
  const cuadros: Item[] = [];
  let x0 = A[0], y0 = D[1], w = E[0] - A[0], h = s;
  let lado = h;
  let dir = 0;
  for (let i = 0; i < 6; i += 1) {
    lado = Math.min(w, h);
    let sq: [Pt, Pt, Pt, Pt];
    let cen: Pt, a0: number;
    if (dir === 0) { sq = [[x0, y0], [x0 + lado, y0], [x0 + lado, y0 + lado], [x0, y0 + lado]]; cen = [x0 + lado, y0 + lado]; a0 = 90; x0 += lado; w -= lado; }
    else if (dir === 1) { sq = [[x0 + w - lado, y0], [x0 + w, y0], [x0 + w, y0 + lado], [x0 + w - lado, y0 + lado]]; cen = [x0 + w - lado, y0 + lado]; a0 = 0; y0 += lado; h -= lado; }
    else if (dir === 2) { sq = [[x0 + w - lado, y0 + h - lado], [x0 + w, y0 + h - lado], [x0 + w, y0 + h], [x0 + w - lado, y0 + h]]; cen = [x0 + w - lado, y0 + h - lado]; a0 = -90; w -= lado; }
    else { sq = [[x0, y0 + h - lado], [x0 + lado, y0 + h - lado], [x0 + lado, y0 + h], [x0, y0 + h]]; cen = [x0 + lado, y0 + h - lado]; a0 = 180; h -= lado; }
    cuadros.push(lin([...sq, sq[0]], "gris", false, 1.2), arc(cen, lado, a0, a0 + 90, SOL, 2));
    dir = (dir + 1) % 4;
  }
  return {
    label: "Rectángulo áureo",
    pasos: [
      {
        texto: "Un **rectángulo áureo** tiene el lado menor igual a la **sección áurea** del mayor. Se construye desde un cuadrado $ABCD$: con centro en el punto medio $M$ de $AB$ y radio $MC$ se lleva un arco hasta la prolongación de $AB$: el punto $E$.",
        items: [lin([A, B, C, D, A], TINTA, false, 2.2), pt(A, "A", TINTA, -14, 16), pt(B, "B", TINTA, -4, 18), pt(C, "C", TINTA, -4, -10), pt(D, "D", TINTA, -14, -6), pt(M, "M", AUX, -4, 18), fina(M, C, AUX), arc(M, R, 0, (Math.atan2(-(C[1] - M[1]), C[0] - M[0]) * 180) / Math.PI, AUX, 1.4), fina(B, E), pt(E, "E", SOL, 4, 18)],
        dura: 1,
      },
      {
        texto: `El rectángulo $AEFD$ es áureo: $AE / AD = \\varphi ≈ ${(dist(A, E) / s).toFixed(3)}$. Al quitarle el cuadrado $ABCD$ queda $BEFC$, **semejante** al primero y también áureo.`,
        items: [lin([A, E, Fp, D, A], SOL, false, G), lin([A, B, C, D, A], TINTA, false, 1.6), fina(B, C, TINTA)],
        dura: 1,
      },
      {
        texto: "Repitiendo, se separan cuadrados cada vez menores y quedan rectángulos áureos sin fin; los arcos de cuarto de circunferencia en cada cuadrado dibujan la **espiral áurea**, presente en el arte y la naturaleza.",
        items: [lin([A, E, Fp, D, A], SOL, false, G), ...cuadros],
      },
    ],
  };
};

export const DIAGRAMAS_DT2_POTENCIA_LIBRO: Record<string, Diagrama> = {
  "d2-t2-eje-radical-casos": ejeRadicalCasos(),
  "d2-t2-coaxiales": coaxiales(),
  "d2-t2-seccion-aurea": seccionAurea(),
  "d2-t2-rectangulo-aureo": rectanguloAureo(),
};

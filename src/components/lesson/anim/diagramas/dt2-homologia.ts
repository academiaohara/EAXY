import { angleOf } from "@/components/lesson/anim/geometry";
import { arc, fl, lin, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Dibujo Técnico 2º Bachillerato, tema 2: homología y afinidad (RD 243/2022, saber A: transformaciones geométricas).
 * No hay libro de 2.º: se sigue el currículo. Lápices: construcciones finas; figuras dadas y resultados en grueso.
 * Todas las figuras homólogas se calculan, no se dibujan a ojo.
 */

const TINTA: Color = "blanco";
const IMAGEN: Color = "naranja";
const EJE: Color = "azul";
const G = 3.2;
const F = 1.3;
const fina = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, false, F);
const trazos = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, true, F);
const eje = (a: Pt, b: Pt, c: Color = EJE): Item => seg(a, b, c, "14 4 2 4", 1.8);
const figura = (p: Pt[], c: Color = TINTA, f = 0.08): Item => ({ t: "poli", p, c, f, w: G });
const circulo = (c: Pt, r: number, col: Color = TINTA, w = G, d?: string | boolean): Item => ({ t: "circ", c, r, col, f: 0, w, d });

/** Corte de las rectas p1p2 y p3p4. */
function corte(p1: Pt, p2: Pt, p3: Pt, p4: Pt): Pt {
  const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]);
  const t = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / d;
  return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])];
}
/** Punto de la recta ab prolongada: t = 0 en a, t = 1 en b. */
const sobre = (a: Pt, b: Pt, t: number): Pt => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];

/** Afinidad de eje horizontal y = e, dirección d y razón k (con signo). */
const afinidad = (e: number, d: Pt, k: number) => (X: Pt): Pt => {
  const t = ((e - X[1]) * (1 - k)) / d[1];
  return [X[0] + t * d[0], X[1] + t * d[1]];
};

/**
 * Homología de centro O y eje horizontal y = e, dada por el par A → A'.
 * Sobre cada rayo desde O, con O = 0 y el corte con el eje = 1, la razón doble (O, E; X, X') es constante.
 */
function homologia(O: Pt, e: number, A: Pt, Ap: Pt) {
  const param = (X: Pt) => (e - O[1]) / (X[1] - O[1]); // t del eje en O + t(X − O)
  const cr = (s: number) => s / (s - 1);
  const sA = 1 / param(A);
  const sAp = (Ap[1] - O[1]) / (e - O[1]);
  const mu = cr(sA) / cr(sAp);
  return (X: Pt): Pt => {
    const te = param(X);
    const q = cr(1 / te) / mu;
    const s = q / (q - 1);
    return [O[0] + s * te * (X[0] - O[0]), O[1] + s * te * (X[1] - O[1])];
  };
}

/* ───────────── Lección 1: transformaciones geométricas ───────────── */

const clasificacion = (): Diagrama => {
  const T: Pt[] = [[120, 230], [210, 230], [150, 160]];
  /* giro de 50° alrededor de C */
  const C: Pt = [250, 260];
  const gira = (p: Pt, deg: number): Pt => { const a = (deg * Math.PI) / 180; const x = p[0] - C[0]; const y = p[1] - C[1]; return [C[0] + x * Math.cos(a) + y * Math.sin(a), C[1] - x * Math.sin(a) + y * Math.cos(a)]; };
  const Tg = T.map((p) => gira(p, -70));
  /* homotecia de centro H y razón 1,8 */
  const H: Pt = [70, 300];
  const Th = T.map((p) => [H[0] + 1.8 * (p[0] - H[0]), H[1] + 1.8 * (p[1] - H[1])] as Pt);
  /* afinidad de eje y = 260 */
  const af = afinidad(260, [40, 100], -0.6);
  const Ta = T.map(af);
  /* giro: arco entre los radios de un vértice y de su homólogo (camino corto) */
  const g0 = angleOf(C, T[1]);
  let g1 = angleOf(C, Tg[1]);
  if (g1 - g0 > 180) g1 -= 360;
  if (g0 - g1 > 180) g1 += 360;
  /* homología de centro O y eje y = 320: triángulo propio, para que su homólogo no lo pise */
  const O: Pt = [300, 24];
  const Th0: Pt[] = [[285, 80], [245, 130], [335, 125]];
  const ho = homologia(O, 320, Th0[0], sobre(O, Th0[0], 2.3));
  const Tho = Th0.map(ho);
  return {
    label: "Clasificación de las transformaciones geométricas",
    pasos: [
      {
        texto: "Las **isometrías** (traslación, giro y simetría) mueven la figura sin deformarla: conservan **longitudes, ángulos y áreas**. Aquí, un **giro** alrededor del centro $C$.",
        solo: true,
        items: [figura(T), figura(Tg, IMAGEN), pt(C, "C", "gris", -16, 14), arc(C, 32, Math.min(g0, g1), Math.max(g0, g1), "gris", F), fina(C, T[1]), fina(C, Tg[1])],
      },
      {
        texto: "La **semejanza** cambia el tamaño pero no la forma: conserva los **ángulos**, y las longitudes se multiplican por la razón $k$. La **homotecia** es la semejanza con centro: cada punto y su homólogo están alineados con él.",
        solo: true,
        items: [figura(T), figura(Th, IMAGEN), pt(H, "O", "gris", -16, 14), ...Th.map((p) => fina(H, p)), txt([300, 330], "k = 1,8", IMAGEN, 15)],
      },
      {
        texto: "La **afinidad** tiene un **eje** de puntos dobles y una **dirección**: cada punto se mueve paralelo a ella. Deforma la figura pero conserva el **paralelismo**.",
        solo: true,
        items: [eje([40, 260], [420, 260]), txt([430, 264], "e", EJE, 16, "start"), figura(T), figura(Ta, IMAGEN), ...T.map((p, i) => trazos(p, Ta[i]))],
      },
      {
        texto: "La **homología** tiene un **centro** $O$ y un **eje** $e$: cada punto y su homólogo están **alineados con el centro**. Es la transformación más general de las cuatro: solo conserva la **alineación**.",
        solo: true,
        items: [eje([60, 320], [540, 320]), txt([546, 324], "e", EJE, 16, "start"), pt(O, "O", "gris", 12, 0), figura(Th0), figura(Tho, IMAGEN), ...Tho.map((p) => fina(O, p))],
      },
    ],
  };
};

const invariantes = (): Diagrama => {
  /* un cuadrado, su homólogo afín y su homólogo en una homología */
  const Q: Pt[] = [[90, 150], [190, 150], [190, 250], [90, 250]];
  const M: Pt = [190, 200];
  const af = afinidad(280, [50, 100], -0.5);
  const Qa = Q.map(af);
  const O: Pt = [470, 30];
  /* paralelogramo sin lados paralelos al eje: sus lados paralelos dejan de serlo */
  const Q2: Pt[] = [[410, 90], [480, 100], [470, 160], [400, 150]];
  const ho = homologia(O, 320, Q2[2], sobre(O, Q2[2], 1.8));
  const Qh = Q2.map(ho);
  const fuga = corte(Qh[0], Qh[3], Qh[1], Qh[2]);
  return {
    label: "Qué conserva cada transformación",
    pasos: [
      {
        texto: "En una **afinidad**, las rectas **paralelas** se transforman en paralelas: el cuadrado pasa a ser un **paralelogramo**.",
        items: [eje([40, 280], [290, 280]), txt([296, 284], "e", EJE, 16, "start"), figura(Q), figura(Qa, IMAGEN), ...Q.map((p, i) => trazos(p, Qa[i]))],
      },
      {
        texto: "También se conserva la **razón simple** de tres puntos alineados: el punto medio $M$ de un lado se transforma en el punto medio $M'$ del lado homólogo. Las áreas se multiplican por una constante.",
        items: [pt(M, "M", TINTA, 10, 4), pt(af(M), "M'", IMAGEN, 10, 4)],
      },
      {
        texto: "En una **homología**, las paralelas **no** se conservan: los lados paralelos del cuadrado pasan a cortarse. Solo se conserva la **alineación** (y la **razón doble** de cuatro puntos).",
        items: [eje([330, 320], [580, 320]), pt(O, "O", "gris"), figura(Q2), figura(Qh, IMAGEN), ...Qh.map((p) => fina(O, p)), trazos(Qh[3], fuga, IMAGEN), trazos(Qh[2], fuga, IMAGEN), pt(fuga, "", IMAGEN)],
      },
    ],
  };
};

/* ───────────── Lección 2: afinidad ───────────── */

const afinidadElementos = (): Diagrama => {
  const e = 260;
  const d: Pt = [50, 110];
  const af = afinidad(e, d, -0.7);
  const A: Pt = [220, 120];
  const B: Pt = [360, 170];
  const Ap = af(A);
  const Bp = af(B);
  const M = corte(A, B, [0, e], [1, e]);
  const A0 = corte(A, Ap, [0, e], [1, e]);
  return {
    label: "Elementos de una afinidad",
    pasos: [
      {
        texto: "Una **afinidad** queda definida por su **eje** $e$, una **dirección** $d$ y la **razón** $k$. Los puntos del eje son **dobles**: coinciden con su homólogo.",
        items: [eje([60, e], [560, e]), txt([54, e + 4], "e", EJE, 16, "end"), fl([90, 110], [90 + d[0] * 0.6, 110 + d[1] * 0.6], "gris", 1.6), txt([84, 104], "d", "gris", 16, "end")],
      },
      {
        texto: "Cada punto $A$ y su homólogo $A'$ están en una recta **paralela a la dirección**. La razón es $k = \\dfrac{A_0A'}{A_0A}$, con signo: aquí es negativa porque $A'$ queda al otro lado del eje.",
        items: [pt(A, "A", TINTA, -14, -4), pt(Ap, "A'", IMAGEN, -18, 6), trazos(A, Ap), pt(A0, "A₀", EJE, -20, -8)],
      },
      {
        texto: "Dos **rectas homólogas** $r$ y $r'$ se cortan siempre **en el eje**, en un punto doble $M$. Con este dato se halla el homólogo de cualquier otro punto $B$.",
        items: [fina(A, M, TINTA), fina(Ap, M, IMAGEN), pt(M, "M", EJE, 6, 18), pt(B, "B", TINTA, 8, -6), pt(Bp, "B'", IMAGEN, 4, 20), trazos(B, Bp), txt(sobre(A, M, 0.35), "r", TINTA, 15), txt(sobre(Ap, M, 0.35), "r'", IMAGEN, 15)],
      },
    ],
  };
};

const afinidadTipos = (): Diagrama => {
  const T: Pt[] = [[220, 90], [330, 120], [250, 180]];
  const caso = (d: Pt, k: number) => { const f = afinidad(220, d, k); return T.map(f); };
  const orto = caso([0, 1], -0.6);
  const obli = caso([60, 100], -0.6);
  const sim = caso([0, 1], -1);
  const ejeI = [eje([80, 220], [500, 220]), txt([506, 224], "e", EJE, 16, "start")];
  return {
    label: "Afinidad ortogonal, oblicua y simetría axial",
    pasos: [
      {
        texto: "Si la dirección es **perpendicular al eje**, la afinidad es **ortogonal**. Es la que transforma una circunferencia en una elipse, con el eje mayor como eje de afinidad.",
        solo: true,
        items: [...ejeI, figura(T), figura(orto, IMAGEN), ...T.map((p, i) => trazos(p, orto[i]))],
      },
      {
        texto: "Si la dirección **no es perpendicular** al eje, la afinidad es **oblicua**. Es la relación entre una figura plana y su proyección paralela, o entre la base de un prisma y una sección plana.",
        solo: true,
        items: [...ejeI, figura(T), figura(obli, IMAGEN), ...T.map((p, i) => trazos(p, obli[i]))],
      },
      {
        texto: "Con dirección perpendicular al eje y razón $k = -1$, cada punto y su homólogo equidistan del eje: es la **simetría axial**. La afinidad la generaliza.",
        solo: true,
        items: [...ejeI, figura(T), figura(sim, IMAGEN), ...T.map((p, i) => trazos(p, sim[i])), txt([540, 320], "k = −1", IMAGEN, 15)],
      },
    ],
  };
};

/* ───────────── Lección 3: la elipse como figura afín de la circunferencia ───────────── */

const O: Pt = [300, 180];
const elipsePts = (a: number, b: number): Pt[] => Array.from({ length: 73 }, (_, i) => { const t = (i / 72) * 2 * Math.PI; return [O[0] + a * Math.cos(t), O[1] - b * Math.sin(t)]; });

const elipseAfinidad = (): Diagrama => {
  const a = 150;
  const b = 90;
  const C0: Pt = [O[0], O[1] - a];
  const C: Pt = [O[0], O[1] - b];
  const th = (50 * Math.PI) / 180;
  const P: Pt = [O[0] + a * Math.cos(th), O[1] - a * Math.sin(th)];
  const Pp: Pt = [P[0], O[1] - b * Math.sin(th)];
  const n = corte(C0, P, [0, O[1]], [1, O[1]]);
  return {
    label: "La elipse, figura afín de su circunferencia principal",
    pasos: [
      {
        texto: "Se dibuja la **circunferencia principal**, de diámetro igual al eje mayor $AB$. Se toma $AB$ como **eje** de una afinidad **ortogonal** que lleva $C_0$, el punto más alto de la circunferencia, a $C$, extremo del eje menor.",
        items: [circulo(O, a, "gris", 1.6), eje([O[0] - a - 30, O[1]], [O[0] + a + 30, O[1]]), pt([O[0] - a, O[1]], "A", TINTA, -14, -6), pt([O[0] + a, O[1]], "B", TINTA, 8, -6), pt(C0, "C₀", "gris", 8, -6), pt(C, "C", IMAGEN, 8, 14), trazos(C0, C), txt([560, 340], "k = b/a", IMAGEN, 15)],
      },
      {
        texto: "Para un punto $P$ de la circunferencia: la recta $C_0P$ corta al eje en $N$; la recta $NC$ es su homóloga, y la perpendicular al eje por $P$ la corta en $P'$, punto de la **elipse**.",
        items: [pt(P, "P", "gris", 8, -6), fina(C0, n), pt(n, "N", EJE, 6, 18), fina(n, sobre(n, C, 1.15), IMAGEN), trazos(P, [P[0], O[1]]), pt(Pp, "P'", IMAGEN, 10, 4)],
        dura: 1,
      },
      {
        texto: "Repitiendo con otros puntos se obtiene la elipse completa: es la **figura afín** de su circunferencia principal, con razón $k = b/a$.",
        items: [lin(elipsePts(a, b), IMAGEN, false, G), pt(C, "C", IMAGEN, 8, 14), pt([O[0], O[1] + b], "D", IMAGEN, 8, -6)],
      },
    ],
  };
};

const elipseElementos = (): Diagrama => {
  const a = 160;
  const b = 96;
  const c = Math.sqrt(a * a - b * b);
  const A: Pt = [O[0] - a, O[1]];
  const B: Pt = [O[0] + a, O[1]];
  const C: Pt = [O[0], O[1] - b];
  const D: Pt = [O[0], O[1] + b];
  const Fd: Pt = [O[0] + c, O[1]];
  const Fi: Pt = [O[0] - c, O[1]];
  const ang = (140 * Math.PI) / 180;
  const P: Pt = [O[0] + a * Math.cos(ang), O[1] - b * Math.sin(ang)];
  const angF = (Math.atan2(b, c) * 180) / Math.PI;
  return {
    label: "Ejes, focos y excentricidad de la elipse",
    pasos: [
      {
        texto: "La elipse tiene dos **ejes** perpendiculares: el **mayor** $AB = 2a$ y el **menor** $CD = 2b$, que se cortan en el **centro** $O$.",
        items: [lin(elipsePts(a, b), TINTA, false, G), fina(A, B), fina(C, D), pt(A, "A", TINTA, -14, -6), pt(B, "B", TINTA, 8, -6), pt(C, "C", TINTA, 8, -8), pt(D, "D", TINTA, 8, 16), pt(O, "O", TINTA, -14, 16)],
      },
      {
        texto: "Los **focos** $F$ y $F'$ están en el eje mayor: con centro en $C$ y radio $a$ se corta el eje mayor. Por eso $c^2 = a^2 - b^2$.",
        items: [arc(C, a, -angF - 12, -angF + 12, "gris", F), arc(C, a, 180 + angF - 12, 180 + angF + 12, "gris", F), trazos(C, Fd), trazos(C, Fi), pt(Fd, "F", IMAGEN, 4, 18), pt(Fi, "F'", IMAGEN, -12, 18), txt(sobre(C, Fd, 0.55), "a", "gris", 15)],
      },
      {
        texto: "Para cualquier punto $P$ de la elipse, la suma de distancias a los focos es constante: $PF + PF' = 2a$. La **excentricidad** $e = c/a$ mide cuánto se aleja de la circunferencia ($e = 0$).",
        items: [pt(P, "P", TINTA, -12, -8), fina(P, Fd, IMAGEN), fina(P, Fi, IMAGEN)],
      },
    ],
  };
};

/* ───────────── Lección 4: homología ───────────── */

const homologiaElementos = (): Diagrama => {
  const Oc: Pt = [300, 24];
  const e = 320;
  const A: Pt = [285, 80];
  const B: Pt = [245, 130];
  const C: Pt = [335, 125];
  const Ap = sobre(Oc, A, 2.3);
  const ho = homologia(Oc, e, A, Ap);
  const Bp = ho(B);
  const Cp = ho(C);
  const n1 = corte(A, B, [0, e], [1, e]);
  return {
    label: "Elementos de una homología",
    pasos: [
      {
        texto: "Una **homología** plana tiene un **centro** $O$ y un **eje** $e$. Cada punto $A$ y su homólogo $A'$ están **alineados con el centro**.",
        items: [eje([60, e], [560, e]), txt([566, e + 4], "e", EJE, 16, "start"), pt(Oc, "O", "gris", 10, 0), fina(Oc, Ap), pt(A, "A", TINTA, 10, -2), pt(Ap, "A'", IMAGEN, 10, 4)],
      },
      {
        texto: "Dos **rectas homólogas** se cortan **en el eje**: la recta $AB$ lo corta en $1$, y su homóloga es $1A'$. El homólogo $B'$ está en ella y en el rayo $OB$.",
        items: [pt(B, "B", TINTA, -14, -2), fina(A, n1, TINTA), pt(n1, "1", EJE, -4, 18), fina(n1, Ap, IMAGEN), fina(Oc, Bp), pt(Bp, "B'", IMAGEN, -18, 4)],
      },
      {
        texto: "Igual con $C$, y queda el triángulo homólogo. El **eje** está formado por **puntos dobles**, y las rectas que pasan por el centro son **rectas dobles**.",
        items: [figura([A, B, C]), pt(C, "C", TINTA, 10, 4), fina(Oc, Cp), figura([Ap, Bp, Cp], IMAGEN), pt(Cp, "C'", IMAGEN, 10, 6)],
      },
    ],
  };
};

const rectasLimite = (): Diagrama => {
  /* A entre O y el eje, A' al otro lado del eje: las dos rectas límite quedan entre el centro y el eje */
  const Oc: Pt = [200, 30];
  const e = 300;
  const E: Pt = [260, e];
  const A = sobre(Oc, E, 0.6);
  const Ap = sobre(Oc, E, 1.56);
  const cr = (s: number) => s / (s - 1);
  const mu = cr(0.6) / cr(1.56);
  const yRL = Oc[1] + (mu / (mu - 1)) * (e - Oc[1]);
  const yRLp = Oc[1] + (1 / (1 - mu)) * (e - Oc[1]);
  /* recta r por A que corta al eje en N; r' = NA' */
  const N: Pt = [400, e];
  const L = corte(A, N, [0, yRL], [1, yRL]);
  const Lp = corte(Ap, N, [0, yRLp], [1, yRLp]);
  return {
    label: "Rectas límite de una homología",
    pasos: [
      {
        texto: "Se toma una recta $r$ por $A$, que corta al eje en $N$; su homóloga es $r' = NA'$. La paralela a $r'$ por el centro corta a $r$ en $L$: el homólogo de $L$ está **en el infinito**.",
        items: [eje([40, e], [560, e]), txt([566, e + 4], "e", EJE, 16, "start"), pt(Oc, "O", "gris", 12, -2), fina(Oc, Ap), pt(A, "A", TINTA, -16, -2), pt(Ap, "A'", IMAGEN, -20, 6), fina(L, N, TINTA), fina(Lp, Ap, IMAGEN), pt(N, "N", EJE, 6, 18), trazos(Oc, L), pt(L, "L", TINTA, -4, -10), txt(sobre(A, N, 0.6), "r", TINTA, 15), txt(sobre(N, Ap, 0.45), "r'", IMAGEN, 15)],
      },
      {
        texto: "La paralela al eje por $L$ es la **recta límite** $RL$: sus puntos tienen el homólogo en el infinito. Del mismo modo, la paralela a $r$ por $O$ corta a $r'$ en $L'$, por donde pasa la otra recta límite, $RL'$.",
        items: [eje([40, yRL], [560, yRL], "verde"), txt([566, yRL + 4], "RL", "verde", 15, "start"), trazos(Oc, Lp), pt(Lp, "L'", IMAGEN, 8, -8), eje([40, yRLp], [560, yRLp], "verde"), txt([566, yRLp + 4], "RL'", "verde", 15, "start")],
      },
      {
        texto: "Las dos rectas límite son **paralelas al eje**, y la distancia del centro a una es igual a la distancia de la otra al eje. Si el centro se va al infinito, la homología pasa a ser una **afinidad**.",
        items: [trazos([60, Oc[1]], Oc), fl([60, Oc[1]], [60, yRL], "gris", 1.4), fl([60, yRL], [60, Oc[1]], "gris", 1.4), fl([60, yRLp], [60, e], "gris", 1.4), fl([60, e], [60, yRLp], "gris", 1.4), txt([52, (Oc[1] + yRL) / 2 + 5], "d", "gris", 15, "end"), txt([52, (yRLp + e) / 2 + 5], "d", "gris", 15, "end")],
      },
    ],
  };
};

/* ───────────── Lección 5: aplicaciones ───────────── */

const abatimiento = (): Diagrama => {
  /* charnela (traza horizontal del plano) inclinada; afinidad ortogonal de razón 1/cos φ */
  const h0: Pt = [80, 300];
  const h1: Pt = [520, 120];
  const ux = h1[0] - h0[0];
  const uy = h1[1] - h0[1];
  const L = Math.hypot(ux, uy);
  const n: Pt = [uy / L, -ux / L]; // normal hacia arriba a la izquierda
  const k = 1 / Math.cos((50 * Math.PI) / 180);
  const proy = (s: number, dist: number): Pt => [h0[0] + (ux * s) / L + n[0] * dist, h0[1] + (uy * s) / L + n[1] * dist];
  const T = [proy(140, -40), proy(300, -55), proy(210, -110)];
  /* se abate hacia el otro lado de la charnela para que no pise la proyección */
  const Tab = [proy(140, 40 * k), proy(300, 55 * k), proy(210, 110 * k)];
  const m = corte(T[0], T[2], h0, h1);
  return {
    label: "El abatimiento como afinidad",
    pasos: [
      {
        texto: "Un plano oblicuo $\\alpha$ se **abate** sobre el horizontal girándolo alrededor de su traza $h_\\alpha$, la **charnela**. Se conoce la proyección horizontal $A'B'C'$ de un triángulo del plano.",
        items: [eje(h0, h1), txt([h1[0] + 8, h1[1] + 4], "hα", EJE, 16, "start"), figura(T), pt(T[0], "A'", TINTA, -22, 10), pt(T[1], "B'", TINTA, 10, 14), pt(T[2], "C'", TINTA, 10, 14)],
      },
      {
        texto: "Cada punto abatido está en la **perpendicular** a la charnela por su proyección, más lejos de ella: la distancia se divide por $\\cos\\varphi$. Las rectas homólogas $A'C'$ y $(A)(C)$ se cortan en la charnela.",
        items: [...T.map((p, i) => trazos(p, Tab[i])), fina(T[2], m, TINTA), fina(Tab[2], m, IMAGEN), pt(m, "", EJE)],
      },
      {
        texto: "La proyección y el abatimiento son figuras **afines**: eje = charnela, dirección perpendicular a ella. El triángulo abatido $(A)(B)(C)$ está en **verdadera magnitud**.",
        items: [figura(Tab, IMAGEN), pt(Tab[0], "(A)", IMAGEN, -36, 0), pt(Tab[1], "(B)", IMAGEN, 10, -4), pt(Tab[2], "(C)", IMAGEN, -12, -12)],
      },
    ],
  };
};

const secciones = (): Diagrama => {
  const pr = (x: number, y: number, z: number): Pt => [260 + x + 0.45 * y, 250 - z - 0.3 * y];
  const base: [number, number][] = [[-70, -50], [70, -50], [70, 50], [-70, 50]];
  const plano = (x: number) => 115 - 0.5 * x; // altura del plano de corte
  const xEje = 230; // el plano de corte corta al de la base en x = 230
  const ejeIt = [eje(pr(xEje, -90, 0), pr(xEje, 100, 0)), txt(suma(pr(xEje, 100, 0), [6, -4]), "e", EJE, 16, "start")];
  /* prisma recto de altura 180 */
  const B = base.map(([x, y]) => pr(x, y, 0));
  const Tp = base.map(([x, y]) => pr(x, y, 180));
  const Sp = base.map(([x, y]) => pr(x, y, plano(x)));
  const oculto = 3; // el vértice de atrás a la izquierda queda oculto
  const aristas = (P: Pt[], Q: Pt[], c: Color) => P.map((p, i) => (i === oculto ? trazos(p, Q[i], c) : fina(p, Q[i], c)));
  const contorno = (P: Pt[], c: Color, w = G) => P.map((p, i) => { const q = P[(i + 1) % P.length]; return i === oculto || (i + 1) % P.length === oculto ? seg(p, q, c, true, F) : seg(p, q, c, false, w); });
  /* los lados de la base y de la sección paralelos al eje x se cortan en el eje */
  const m1 = pr(xEje, -50, 0);
  /* pirámide de vértice V */
  const V3: [number, number, number] = [0, 0, 210];
  /* arista (x, y, 0)–V: punto (x(1 − t), y(1 − t), 210t) con 210t = plano(x(1 − t)) */
  const corteArista = (x: number, y: number) => { const t = (115 - 0.5 * x) / (210 - 0.5 * x); return pr(x * (1 - t), y * (1 - t), 210 * t); };
  const V = pr(...V3);
  const Spi = base.map(([x, y]) => corteArista(x, y));
  return {
    label: "Secciones planas: afinidad en el prisma y homología en la pirámide",
    pasos: [
      {
        texto: "Un plano corta a un **prisma**. La base y la sección son figuras **afines**: el eje es la recta en que el plano de corte corta al de la base, y la dirección es la de las **aristas laterales**.",
        solo: true,
        items: [...contorno(B, TINTA, F), ...aristas(B, Tp, "gris"), ...contorno(Tp, "gris", F), { t: "poli", p: Sp, c: IMAGEN, f: 0.18, w: 0 }, ...contorno(Sp, IMAGEN), ...ejeIt, trazos(B[1], m1, TINTA), trazos(Sp[1], m1, IMAGEN), pt(m1, "", EJE)],
      },
      {
        texto: "En una **pirámide**, la base y la sección son **homólogas**: el **centro** es el vértice $V$ y el eje, la misma recta de corte de los dos planos. Los lados homólogos se cortan en el eje.",
        solo: true,
        items: [...contorno(B, TINTA, F), ...B.map((p, i) => (i === oculto ? trazos(p, V) : fina(p, V))), pt(V, "V", "gris", 8, -6), { t: "poli", p: Spi, c: IMAGEN, f: 0.18, w: 0 }, ...contorno(Spi, IMAGEN), ...ejeIt, trazos(B[1], m1, TINTA), trazos(Spi[1], m1, IMAGEN), pt(m1, "", EJE)],
      },
    ],
  };
};
const suma = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]];

export const DIAGRAMAS_DT2_HOMOLOGIA: Record<string, Diagrama> = {
  "d2-2-clasificacion": clasificacion(),
  "d2-2-invariantes": invariantes(),
  "d2-2-afinidad-elementos": afinidadElementos(),
  "d2-2-afinidad-tipos": afinidadTipos(),
  "d2-2-elipse-afinidad": elipseAfinidad(),
  "d2-2-elipse-elementos": elipseElementos(),
  "d2-2-homologia-elementos": homologiaElementos(),
  "d2-2-rectas-limite": rectasLimite(),
  "d2-2-abatimiento": abatimiento(),
  "d2-2-secciones": secciones(),
};

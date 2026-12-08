import { arc, lin, poli, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Dibujo Técnico 2º Bachillerato, tema 5: sistema diédrico, métodos (RD 243/2022, saber B).
 * La representación del punto, la recta y el plano está en el tema 12 de 1.º; aquí: abatimiento, giro,
 * cambio de plano, verdadera magnitud y distancias. Épura: LT horizontal, alzado arriba y planta abajo.
 * Lápices: líneas de referencia y construcción finas; resultados en grueso. Todo se calcula.
 */

const TINTA: Color = "blanco";
const SOL: Color = "naranja";
const AUX: Color = "azul";
const G = 3.2;
const F = 1.3;
const fina = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, false, F);
const trazos = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, true, F);
const gruesa = (a: Pt, b: Pt, c: Color = SOL): Item => seg(a, b, c, false, G);
const proy = (a: Pt, b: Pt): Item => seg(a, b, TINTA, false, 2.4);
const lt = (x0: number, x1: number, y: number, nombre = "LT"): Item[] => [seg([x0, y], [x1, y], TINTA, false, 1.8), txt([x1 + 6, y + 5], nombre, TINTA, 13, "start")];

const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const sobre = (a: Pt, b: Pt, t: number): Pt => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
const unit = (a: Pt, b: Pt): Pt => { const d = dist(a, b); return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
const mas = (p: Pt, u: Pt, k: number): Pt => [p[0] + u[0] * k, p[1] + u[1] * k];
/** Pie de la perpendicular de p a la recta que pasa por a con dirección unitaria u. */
const pie = (p: Pt, a: Pt, u: Pt): Pt => mas(a, u, (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]);
const angDe = (c: Pt, p: Pt) => (Math.atan2(-(p[1] - c[1]), p[0] - c[0]) * 180) / Math.PI;

/**
 * Cambio de plano: se conserva la proyección `con`; la nueva proyección está en la perpendicular a la nueva LT
 * (punto a, dirección u) por `con`, al otro lado, a la distancia que separa la otra proyección de la LT antigua.
 */
function cambio(con: Pt, distVieja: number, a: Pt, u: Pt): Pt {
  const f = pie(con, a, u);
  const n = unit(con, f);
  return mas(f, n, distVieja);
}

/* ───────────── Lección 1: abatimiento (en el espacio) ───────────── */

const abatimientoEspacio = (): Diagrama => {
  const S = (x: number, y: number, z: number): Pt => [110 + x - 0.55 * y, 250 - z + 0.32 * y];
  const ph = [S(0, -150, 0), S(380, -150, 0), S(380, 190, 0), S(0, 190, 0)];
  const yh = 40;
  const phi = (52 * Math.PI) / 180;
  const plano = (t: number, x: number) => S(x, yh - t * Math.cos(phi), t * Math.sin(phi));
  const alfa = [plano(0, 0), plano(0, 380), plano(200, 380), plano(200, 0)];
  const tP = 130;
  const xP = 220;
  const P = plano(tP, xP);
  const Pp = S(xP, yh - tP * Math.cos(phi), 0);
  const M = S(xP, yh, 0);
  const Pab = S(xP, yh + tP, 0);
  const arco = lin(Array.from({ length: 31 }, (_, i) => { const th = phi + ((Math.PI - phi) * i) / 30; return S(xP, yh - tP * Math.cos(th), tP * Math.sin(th)); }), "verde", true, 2);
  return {
    label: "El abatimiento de un plano sobre el horizontal",
    pasos: [
      {
        texto: "Un plano oblicuo $\\alpha$ corta al horizontal en su traza $h_\\alpha$. Un punto $P$ del plano se proyecta en $P'$: su proyección está **deformada** respecto de la verdadera posición en el plano.",
        items: [poli(ph, "gris", 0.06), poli(alfa, AUX, 0.12), seg(S(0, yh, 0), S(380, yh, 0), AUX, false, 2.4), txt(mas(S(380, yh, 0), [1, 0], 8), "hα", AUX, 15, "start"), pt(P, "P", TINTA, 8, -6), pt(Pp, "P'", TINTA, 8, 14), trazos(P, Pp)],
      },
      {
        texto: "Se **abate** el plano: gira alrededor de $h_\\alpha$, la **charnela**, hasta coincidir con el horizontal. $P$ describe un arco en un plano perpendicular a la charnela y cae en $(P)$, sobre la **perpendicular a $h_\\alpha$ por $P'$**.",
        items: [arco, pt(Pab, "(P)", SOL, 8, 14), fina(Pp, Pab), pt(M, "M", AUX, 8, 14)],
      },
      {
        texto: "El radio del giro es $MP$, la distancia real de $P$ a la charnela. Es la hipotenusa del **triángulo de abatimiento** $MP'P$: un cateto es $MP'$ (en la planta) y el otro la **cota** de $P$.",
        items: [gruesa(M, P, "verde"), seg(Pp, P, "verde", false, 2), seg(M, Pp, "verde", false, 2)],
      },
    ],
  };
};

/* ───────────── Lección 3: giro con eje vertical ───────────── */

const giro = (): Diagrama => {
  const L = 180;
  const Ap: Pt = [220, 250], Av: Pt = [220, 110];
  const Bp: Pt = [360, 300], Bv: Pt = [360, 50];
  const r = dist(Ap, Bp);
  const B1p: Pt = [Ap[0] + r, Ap[1]];
  const B1v: Pt = [B1p[0], Bv[1]];
  const a0 = angDe(Ap, Bp);
  return {
    label: "Giro con eje vertical: verdadera magnitud de un segmento",
    pasos: [
      {
        texto: "Segmento $AB$ en proyecciones. Se elige un **eje vertical** $e$ que pase por $A$: $e'$ es un punto y $e''$ una recta perpendicular a la LT. $A$, en el eje, no se mueve.",
        items: [...lt(40, 560, L), proy(Ap, Bp), proy(Av, Bv), fina(Ap, Av), fina(Bp, Bv), pt(Ap, "A'=e'", TINTA, -48, 14), pt(Bp, "B'", TINTA, 8, 14), pt(Av, "A''", TINTA, -24, 0), pt(Bv, "B''", TINTA, -26, -6), seg([Av[0], 20], [Av[0], L], AUX, "14 4 2 4", 1.4), txt([Av[0] + 6, 30], "e''", AUX, 14, "start")],
      },
      {
        texto: "La planta de $B$ **gira** alrededor de $e'$ (un arco de centro $A'$) hasta que $A'B_1'$ es **paralela a la LT**. El segmento queda **frontal**.",
        items: [arc(Ap, r, Math.min(a0, 0), Math.max(a0, 0), "verde", 1.6), pt(B1p, "B₁'", SOL, 8, 14), proy(Ap, B1p)],
      },
      {
        texto: "En el giro con eje vertical la **cota no cambia**: $B''$ se mueve paralelo a la LT hasta la referencia de $B_1'$. $A''B_1''$ es la **verdadera magnitud**, y su ángulo con la LT es el que forma la recta con el plano horizontal.",
        items: [trazos(Bv, B1v), fina(B1p, B1v), pt(B1v, "B₁''", SOL, 8, -6), gruesa(Av, B1v)],
      },
    ],
  };
};

/* ───────────── Lección 4: cambio de plano vertical ───────────── */

const cambioPlano = (): Diagrama => {
  const L = 110;
  const Ap: Pt = [150, 170], Bp: Pt = [330, 200];
  const Av: Pt = [150, 70], Bv: Pt = [330, 20];
  const u = unit(Ap, Bp);
  const n: Pt = [-u[1], u[0]];
  const a1 = mas(Ap, n, 40);
  const A1 = cambio(Ap, L - Av[1], a1, u);
  const B1 = cambio(Bp, L - Bv[1], a1, u);
  const fA = pie(Ap, a1, u), fB = pie(Bp, a1, u);
  return {
    label: "Cambio de plano vertical: verdadera magnitud de un segmento",
    pasos: [
      {
        texto: "En un **cambio de plano** el objeto no se mueve: se sustituye el plano vertical por otro, también perpendicular al horizontal. Su traza con el PH es la nueva línea de tierra $LT_1$.",
        items: [...lt(40, 520, L), proy(Ap, Bp), proy(Av, Bv), fina(Ap, Av), fina(Bp, Bv), pt(Ap, "A'", TINTA, -20, 6), pt(Bp, "B'", TINTA, 8, -6), pt(Av, "A''", TINTA, -24, 0), pt(Bv, "B''", TINTA, 8, -6), seg(mas(a1, u, -100), mas(a1, u, 380), AUX, false, 1.8), txt(mas(a1, u, 386), "LT₁", AUX, 13, "start")],
      },
      {
        texto: "La planta se conserva y también la **cota**: cada nueva proyección está en la perpendicular a $LT_1$ por la planta, a la misma distancia de $LT_1$ que la antigua de la LT.",
        items: [fina(Ap, A1), fina(Bp, B1), pt(A1, "A₁''", SOL, -30, 4), pt(B1, "B₁''", SOL, 8, 4), seg(fA, A1, "verde", false, 2), seg([Av[0], L], Av, "verde", false, 2)],
      },
      {
        texto: "Con $LT_1$ **paralela a $A'B'$**, el segmento es frontal respecto del nuevo plano: $A_1''B_1''$ es su **verdadera magnitud**.",
        items: [gruesa(A1, B1), pt(fB, "", AUX)],
      },
    ],
  };
};

/* ───────────── Lección 5: triángulo de abatimiento ───────────── */

const triangulo = (): Diagrama => {
  const L = 150;
  const Ap: Pt = [180, 230], Bp: Pt = [380, 280];
  const Av: Pt = [180, 90], Bv: Pt = [380, 40];
  const dz = Av[1] - Bv[1];
  const dy = Bp[1] - Ap[1];
  const u = unit(Ap, Bp);
  const n: Pt = [-u[1], u[0]];
  const K = mas(Bp, n, dz);
  const uv = unit(Av, Bv);
  const nv: Pt = [uv[1], -uv[0]];
  const Kv = mas(Bv, nv, dy);
  const al = (Math.atan2(dz, dist(Ap, Bp)) * 180) / Math.PI;
  const be = (Math.atan2(dy, dist(Av, Bv)) * 180) / Math.PI;
  const aAB = angDe(Ap, Bp), aAK = angDe(Ap, K);
  const vAB = angDe(Av, Bv), vAK = angDe(Av, Kv);
  return {
    label: "Triángulo de abatimiento: verdadera magnitud y ángulos con los planos",
    pasos: [
      {
        texto: "Segmento $AB$ en proyecciones. La **diferencia de cotas** $\\Delta z$ se ve en el alzado; la **diferencia de alejamientos** $\\Delta y$, en la planta.",
        items: [...lt(60, 560, L), proy(Ap, Bp), proy(Av, Bv), fina(Ap, Av), fina(Bp, Bv), pt(Ap, "A'", TINTA, -20, 6), pt(Bp, "B'", TINTA, 8, 14), pt(Av, "A''", TINTA, -24, 0), pt(Bv, "B''", TINTA, 8, -6), trazos(Av, [Bv[0], Av[1]]), txt([Bv[0] + 6, (Av[1] + Bv[1]) / 2 + 4], "Δz", "verde", 14, "start")],
      },
      {
        texto: `Sobre la planta se levanta, en $B'$, la perpendicular y se lleva $\\Delta z$: $B'K$. La hipotenusa $A'K$ es la **verdadera magnitud**, y el ángulo en $A'$ es el que forma la recta con el **plano horizontal** (aquí, ${al.toFixed(0)}°).`,
        items: [fina(Bp, K, "verde"), pt(K, "K", "verde", 8, 4), gruesa(Ap, K), arc(Ap, 44, Math.min(aAB, aAK), Math.max(aAB, aAK), "verde", 1.6), txt(mas(Ap, unit(Ap, sobre(Bp, K, 0.5)), 60), "α", "verde", 15)],
      },
      {
        texto: `Del mismo modo en el alzado, con la **diferencia de alejamientos** $\\Delta y$: el ángulo en $A''$ es el que forma la recta con el **plano vertical** (aquí, ${be.toFixed(0)}°).`,
        items: [fina(Bv, Kv, AUX), gruesa(Av, Kv, AUX), arc(Av, 44, Math.min(vAB, vAK), Math.max(vAB, vAK), AUX, 1.6), txt(mas(Av, unit(Av, sobre(Bv, Kv, 0.5)), 62), "β", AUX, 15)],
      },
    ],
  };
};

/* ───────────── Lección 6: distancia de un punto a una recta (dos cambios de plano) ───────────── */

const distancia = (): Diagrama => {
  const L = 120;
  const Ap: Pt = [140, 190], Bp: Pt = [300, 220];
  const Av: Pt = [140, 70], Bv: Pt = [300, 30];
  const Pp: Pt = [250, 165], Pv: Pt = [250, 90];
  /* primer cambio: LT1 paralela a A'B', por debajo */
  const u1 = unit(Ap, Bp);
  const n1: Pt = [-u1[1], u1[0]];
  const a1 = mas(Ap, n1, 60);
  const A1 = cambio(Ap, L - Av[1], a1, u1);
  const B1 = cambio(Bp, L - Bv[1], a1, u1);
  const P1 = cambio(Pp, L - Pv[1], a1, u1);
  /* segundo cambio: LT2 perpendicular a A1B1, más allá de B1 */
  const u2: Pt = [-unit(A1, B1)[1], unit(A1, B1)[0]];
  const a2 = mas(B1, unit(A1, B1), 50);
  const dA = dist(Ap, pie(Ap, a1, u1));
  const dP = dist(Pp, pie(Pp, a1, u1));
  const R2 = cambio(A1, dA, a2, u2);
  const P2 = cambio(P1, dP, a2, u2);
  return {
    label: "Distancia de un punto a una recta con dos cambios de plano",
    pasos: [
      {
        texto: "Recta $r$ (por $A$ y $B$) y punto $P$. La distancia de $P$ a $r$ no se ve en proyecciones: hay que conseguir que la recta se vea **de punta**.",
        items: [...lt(60, 420, L), proy(Ap, Bp), proy(Av, Bv), pt(Ap, "A'", TINTA, -20, 6), pt(Bp, "B'", TINTA, 8, 6), pt(Av, "A''", TINTA, -24, 0), pt(Bv, "B''", TINTA, 8, -6), pt(Pp, "P'", SOL, -6, -10), pt(Pv, "P''", SOL, 8, 4), fina(Ap, Av), fina(Bp, Bv), fina(Pp, Pv)],
      },
      {
        texto: "**Primer cambio**: $LT_1$ paralela a $r'$. En el nuevo alzado la recta se ve en **verdadera magnitud** ($A_1B_1$), y $P$ en $P_1$.",
        items: [seg(mas(a1, u1, -60), mas(a1, u1, 300), AUX, false, 1.6), txt(mas(a1, u1, 306), "LT₁", AUX, 13, "start"), fina(Ap, A1), fina(Bp, B1), fina(Pp, P1), proy(A1, B1), pt(A1, "A₁", TINTA, -24, 4), pt(B1, "B₁", TINTA, 8, -4), pt(P1, "P₁", SOL, -24, 4)],
      },
      {
        texto: "**Segundo cambio**: $LT_2$ perpendicular a $A_1B_1$. La recta se proyecta como **un punto** $r_2$, y la distancia de $P_2$ a $r_2$ es la **distancia** buscada, en verdadera magnitud.",
        items: [seg(mas(a2, u2, -120), mas(a2, u2, 120), AUX, false, 1.6), txt(mas(a2, u2, 126), "LT₂", AUX, 13, "start"), trazos(A1, R2), trazos(P1, P2), pt(R2, "r₂", TINTA, 8, -6), pt(P2, "P₂", SOL, 8, 4), gruesa(R2, P2)],
      },
    ],
  };
};

export const DIAGRAMAS_DT2_DIEDRICO: Record<string, Diagrama> = {
  "d2-5-abatimiento": abatimientoEspacio(),
  "d2-5-giro": giro(),
  "d2-5-cambio": cambioPlano(),
  "d2-5-triangulo": triangulo(),
  "d2-5-distancia": distancia(),
};

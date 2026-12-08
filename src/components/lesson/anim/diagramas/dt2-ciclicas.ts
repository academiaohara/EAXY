import { arc, lin, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Dibujo Técnico 2º Bachillerato, tema 6 del libro (Donostiarra): curvas técnicas. Curvas cíclicas (cicloide,
 * epicicloide, hipocicloide y pericicloide, con sus variantes acortada y alargada) y envolvente de la circunferencia.
 * Lápices: construcción fina; curvas en grueso. Todas las posiciones se calculan.
 */

const TINTA: Color = "blanco";
const SOL: Color = "naranja";
const ACO: Color = "verde";
const ALA: Color = "azul";
const F = 1.2;
const fina = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, false, F);
const recta = (a: Pt, b: Pt, c: Color = TINTA): Item => seg(a, b, c, false, 2.2);
const eje = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, "14 4 2 4", 1.4);
const circulo = (c: Pt, r: number, col: Color = TINTA, w = 2.2, d?: boolean): Item => ({ t: "circ", c, r, col, f: 0, w, d });
const curva = (p: Pt[], c: Color = SOL, w = 3.2): Item => lin(p, c, false, w);

const RAD = Math.PI / 180;
const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const angDe = (c: Pt, p: Pt) => Math.atan2(-(p[1] - c[1]), p[0] - c[0]) / RAD;
const muestras = (n: number, f: (t: number) => Pt): Pt[] => Array.from({ length: n + 1 }, (_, i) => f(i / n));
const SUB = ["₀", "₁", "₂", "₃", "₄", "₅", "₆", "₇", "₈"];
function cortesCirc(a: Pt, ra: number, b: Pt, rb: number): [Pt, Pt] {
  const d = dist(a, b);
  const x = (d * d + ra * ra - rb * rb) / (2 * d);
  const h = Math.sqrt(Math.max(0, ra * ra - x * x));
  const u: Pt = [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
  const m: Pt = [a[0] + u[0] * x, a[1] + u[1] * x];
  return [[m[0] + u[1] * h, m[1] - u[0] * h], [m[0] - u[1] * h, m[1] + u[0] * h]];
}
/** Arco de centro c que va del punto a al punto b por el camino corto. */
function arcoEntre(c: Pt, a: Pt, b: Pt, col: Color = "gris"): Item {
  let a0 = angDe(c, a), a1 = angDe(c, b);
  if (a1 < a0) [a0, a1] = [a1, a0];
  if (a1 - a0 > 180) [a0, a1] = [a1, a0 + 360];
  return arc(c, dist(c, a), a0, a1, col, F);
}

/* ───────────── Cicloide (trocoide): ruleta de radio r sobre la base y = yb, punto a distancia d del centro ───────────── */

const CI = { x0: 110, yb: 300, r: 50 };
const CI_L = 2 * Math.PI * CI.r;
const yc = CI.yb - CI.r;
const centroCi = (th: number): Pt => [CI.x0 + CI.r * th, yc];
const trocoide = (th: number, d = CI.r): Pt => { const O = centroCi(th); return [O[0] - d * Math.sin(th), O[1] + d * Math.cos(th)]; };
const th = (i: number) => (i * Math.PI) / 4;

const ciclicas = (): Diagrama => {
  const pos = (2 * Math.PI) / 3;
  const O = centroCi(pos);
  const traza = muestras(60, (t) => trocoide(t * pos));
  return {
    label: "Curvas cíclicas: base, ruleta y punto generador",
    pasos: [
      {
        texto: "Una **curva cíclica** es la trayectoria de un punto $P$ de una circunferencia que **rueda sin resbalar** sobre una recta o sobre otra circunferencia. La que rueda es la **ruleta**; aquella sobre la que rueda, la **base**.",
        items: [recta([CI.x0 - 60, CI.yb], [CI.x0 + CI_L + 60, CI.yb]), txt([CI.x0 + CI_L + 66, CI.yb + 5], "base", TINTA, 15, "start"), circulo(centroCi(0), CI.r, "gris", 1.6), txt([CI.x0 - 62, yc - 40], "ruleta", "gris", 15), pt(centroCi(0), "O", "gris", -14, -6), pt(trocoide(0), "P", SOL, -16, 18)],
      },
      {
        texto: "Al rodar, lo que avanza el centro es igual al arco recorrido: tras una vuelta, $P$ vuelve a tocar la base a una distancia $2\\pi r$. Por el camino describe la curva.",
        items: [circulo(O, CI.r, "gris", 1.6), fina(O, trocoide(pos)), pt(O, "", "gris"), pt(trocoide(pos), "P", SOL, -20, -6), curva(traza, SOL, 2.6), fina(trocoide(0), [O[0], CI.yb], SOL)],
      },
      {
        texto: "Según la base y la ruleta: **cicloide** (base recta), **epicicloide** (ruleta exterior a la base), **hipocicloide** (ruleta interior) y **pericicloide** (la ruleta envuelve a la base). Si el punto está dentro o fuera de la ruleta, la curva es **acortada** o **alargada**. Se usan para trazar el perfil de los dientes de los **engranajes**.",
        items: [curva(muestras(90, (t) => trocoide(t * 2 * Math.PI)), SOL, 3), txt([CI.x0 + CI_L / 2, yc - CI.r - 26], "cicloide", SOL, 15)],
      },
    ],
  };
};

const cicloide = (): Diagrama => {
  const O0 = centroCi(0);
  const div = Array.from({ length: 8 }, (_, i) => [O0[0] + CI.r * Math.sin(th(i)), O0[1] + CI.r * Math.cos(th(i))] as Pt);
  const marcas = Array.from({ length: 9 }, (_, i) => [CI.x0 + (i * CI_L) / 8, CI.yb] as Pt);
  const centros = Array.from({ length: 9 }, (_, i) => centroCi(th(i)));
  const P = Array.from({ length: 9 }, (_, i) => trocoide(th(i)));
  const fin = CI.x0 + CI_L + 30;
  return {
    label: "Trazado de la cicloide por puntos",
    pasos: [
      {
        texto: "Se **rectifica** la ruleta sobre la base: el segmento $P$–$8'$ mide $2\\pi r$. Se divide en partes iguales, ocho aquí, y la ruleta también en ocho.",
        items: [recta([CI.x0 - 70, CI.yb], [fin + 20, CI.yb]), circulo(O0, CI.r), pt(O0, "O", TINTA, -16, -4), ...div.slice(1).map((p, i) => pt(p, String(i + 1), "gris", (p[0] - O0[0]) * 0.3, (p[1] - O0[1]) * 0.3 + 5)), pt(marcas[0], "P", SOL, -6, 20), ...marcas.slice(1).map((p, i) => pt(p, `${i + 1}'`, "gris", -2, 20))],
      },
      {
        texto: "Por los puntos $1', 2', 3'…$ (que son los puntos de contacto) se levantan perpendiculares hasta la paralela a la base por $O$: son los **centros** $O_1, O_2…$ de la ruleta en cada posición. Por las divisiones de la ruleta se trazan paralelas a la base.",
        items: [eje(O0, [fin, yc]), ...marcas.slice(1).map((m, i) => fina(m, centros[i + 1])), ...centros.slice(1).map((c, i) => pt(c, i + 1 === 3 || i + 1 === 8 ? `O${SUB[i + 1]}` : "", "gris", 6, -10)), ...[1, 2, 3].map((i) => fina(div[8 - i], [fin, div[i][1]])), fina(div[4], [fin, div[4][1]])],
      },
      {
        texto: "Con centro en $O_3$ y radio $r$ se corta la paralela que pasa por la división $3$: es el punto $P_3$, la posición de $P$ cuando la ruleta ha rodado tres partes. Igual con los demás centros.",
        items: [circulo(centros[3], CI.r, "gris", 1.3), pt(P[3], "P₃", SOL, -8, -10), ...[1, 2, 4, 5, 6, 7].map((i) => { const a = angDe(centros[i], P[i]); return arc(centros[i], CI.r, a - 14, a + 14, "gris", F); }), ...[1, 2, 4, 5, 6, 7].map((i) => pt(P[i], "", SOL))],
      },
      {
        texto: "Se unen los puntos con una curva suave, a mano alzada y después con plantilla: es una **arcada** de la cicloide. Su altura es $2r$ y su anchura $2\\pi r$.",
        items: [curva(muestras(80, (t) => trocoide(t * 2 * Math.PI))), pt(P[8], "", SOL)],
      },
    ],
  };
};

const cicloideVariantes = (): Diagrama => {
  const i3 = (3 * Math.PI) / 4;
  const O3 = centroCi(i3);
  const dA = 0.55 * CI.r, dL = 1.45 * CI.r;
  const P3 = trocoide(i3);
  const O2 = centroCi(Math.PI / 2);
  const P2 = trocoide(Math.PI / 2), R2 = trocoide(Math.PI / 2, dA), Q2 = trocoide(Math.PI / 2, dL);
  const contacto: Pt = [O3[0], CI.yb];
  const alto: Pt = [O3[0], yc - CI.r];
  const tg = [(P3[0] - contacto[0]), (P3[1] - contacto[1])];
  const n = Math.hypot(tg[0], tg[1]);
  const u: Pt = [-tg[1] / n, tg[0] / n];
  return {
    label: "Cicloide acortada y alargada; tangente y normal",
    pasos: [
      {
        texto: "Si el punto generador $R$ está **dentro** de la ruleta, unido a ella, describe la cicloide **acortada**. En cada posición se lleva la distancia $OR$ sobre el radio $O_iP_i$, como en $R_2$.",
        dura: 2,
        items: [recta([CI.x0 - 70, CI.yb], [CI.x0 + CI_L + 70, CI.yb]), curva(muestras(80, (t) => trocoide(t * 2 * Math.PI)), "gris", 1.4), circulo(O2, CI.r, "gris", 1.3), fina(O2, Q2), pt(O2, "O₂", "gris", 8, -8), pt(P2, "P₂", "gris", -10, -10), pt(R2, "R₂", ACO, 0, 20), curva(muestras(80, (t) => trocoide(t * 2 * Math.PI, dA)), ACO, 2.8)],
      },
      {
        texto: "Si el punto $Q$ está **fuera** de la ruleta, la curva es la **alargada**: baja por debajo de la base y forma un **lazo** cada vez que $Q$ pasa por abajo.",
        dura: 1,
        items: [pt(Q2, "Q₂", ALA, -8, 20), curva(muestras(120, (t) => trocoide(-0.6 + t * (2 * Math.PI + 1.2), dL)), ALA, 2.8)],
      },
      {
        texto: "La **normal** en un punto pasa por el punto de **contacto** de la ruleta con la base en esa posición; la **tangente** es perpendicular a ella y pasa por el punto más alto de la ruleta.",
        solo: true,
        items: [recta([CI.x0 - 70, CI.yb], [CI.x0 + CI_L + 70, CI.yb]), curva(muestras(80, (t) => trocoide(t * 2 * Math.PI))), circulo(O3, CI.r, "gris", 1.3), pt(P3, "P₃", SOL, 10, 10), pt(contacto, "3'", "gris", -4, 20), fina([contacto[0] - (P3[0] - contacto[0]) * 0.3, contacto[1] - (P3[1] - contacto[1]) * 0.3], [P3[0] + (P3[0] - contacto[0]) * 0.6, P3[1] + (P3[1] - contacto[1]) * 0.6]), txt([P3[0] + (P3[0] - contacto[0]) * 0.7, P3[1] + (P3[1] - contacto[1]) * 0.7], "n", "gris", 15), seg([P3[0] - u[0] * 90, P3[1] - u[1] * 90], [P3[0] + u[0] * 110, P3[1] + u[1] * 110], SOL, false, 1.8), pt(alto, "", "gris"), txt([P3[0] + u[0] * 124, P3[1] + u[1] * 124], "t", SOL, 15)],
      },
    ],
  };
};

/* ───────────── Epicicloide e hipocicloide ───────────── */

/** Curva de la ruleta de radio r que rueda sobre la base (Ob, R): exterior (epi), interior (hipo) o envolviendo (r > R, peri, fórmula de la hipo). */
function cicl(Ob: Pt, R: number, r: number, tipo: "epi" | "hipo", d = r) {
  const s = tipo === "epi" ? 1 : -1;
  const k = (R + s * r) / r;
  const centro = (f: number): Pt => [Ob[0] + (R + s * r) * Math.sin(f), Ob[1] - (R + s * r) * Math.cos(f)];
  const punto = (f: number): Pt => tipo === "epi"
    ? [Ob[0] + (R + r) * Math.sin(f) - d * Math.sin(k * f), Ob[1] - ((R + r) * Math.cos(f) - d * Math.cos(k * f))]
    : [Ob[0] + (R - r) * Math.sin(f) - d * Math.sin(k * f), Ob[1] - ((R - r) * Math.cos(f) + d * Math.cos(k * f))];
  return { centro, punto };
}

const epicicloide = (): Diagrama => {
  const Ob: Pt = [330, 360];
  const R = 150, r = 50;
  const n = (2 * Math.PI * r) / R;
  const E = cicl(Ob, R, r, "epi");
  const Ea = cicl(Ob, R, r, "epi", 0.55 * r), El = cicl(Ob, R, r, "epi", 1.45 * r);
  const f2 = n / 3;
  const C2 = E.centro(f2), P2 = E.punto(f2);
  const C0 = E.centro(0);
  const rho = dist(Ob, P2);
  const D = cortesCirc(Ob, rho, C0, r).sort((a, b) => b[0] - a[0])[0];
  const marcas = Array.from({ length: 7 }, (_, i) => { const f = (i * n) / 6; return [Ob[0] + R * Math.sin(f), Ob[1] - R * Math.cos(f)] as Pt; });
  return {
    label: "La epicicloide",
    pasos: [
      {
        texto: "La **ruleta** de centro $O$ y radio $r$ rueda por **fuera** de la **base**, de centro $O'$ y radio $R$. Una vuelta de la ruleta recorre en la base un arco de longitud $2\\pi r$, de ángulo $n = 360° \\cdot r/R$.",
        items: [arc(Ob, R, -40, 160, TINTA, 2.4), pt(Ob, "O'", TINTA, -6, 20), circulo(C0, r), pt(C0, "O", TINTA, 8, -6), pt(E.punto(0), "P", SOL, -16, 16), fina(Ob, marcas[0]), fina(Ob, marcas[6]), txt([Ob[0] + 30, Ob[1] - 50], "n", "gris", 16)],
      },
      {
        texto: "Se divide el arco $n$ en partes iguales (seis aquí) y la ruleta en las mismas. Los centros de la ruleta en cada posición están en la circunferencia de radio $R + r$.",
        items: [arc(Ob, R + r, 90 - (n / RAD) - 4, 94, "gris", F), ...marcas.slice(1).map((m, i) => pt(m, `${i + 1}'`, "gris", (m[0] - Ob[0]) * 0.1, (m[1] - Ob[1]) * 0.1 - 2)), pt(C2, "O₂", "gris", 10, -4)],
      },
      {
        texto: "La ruleta en la posición $2$ (centro $O_2$) y la circunferencia de centro $O'$ que pasa por la división $2$ de la ruleta inicial se cortan en $P_2$. Así, todos los puntos.",
        items: [circulo(C2, r, "gris", 1.3), pt(D, "2", "gris", 8, -4), arcoEntre(Ob, D, P2), pt(P2, "P₂", SOL, 10, -4)],
      },
      {
        texto: "La curva por los puntos es la **epicicloide**. Con un punto interior o exterior a la ruleta se obtienen la epicicloide **acortada** y la **alargada**.",
        items: [curva(muestras(80, (t) => E.punto(t * n))), curva(muestras(80, (t) => Ea.punto(t * n)), ACO, 2.2), curva(muestras(100, (t) => El.punto(-0.25 + t * (n + 0.5))), ALA, 2.2)],
      },
    ],
  };
};

const hipocicloide = (): Diagrama => {
  const Ob: Pt = [330, 330];
  const R = 220, r = 55;
  const n = (2 * Math.PI * r) / R;
  const H = cicl(Ob, R, r, "hipo");
  const Ha = cicl(Ob, R, r, "hipo", 0.55 * r), Hl = cicl(Ob, R, r, "hipo", 1.45 * r);
  const f = (2 * n) / 4;
  const C2 = H.centro(f), P2 = H.punto(f);
  const C0 = H.centro(0);
  const D = cortesCirc(Ob, dist(Ob, P2), C0, r).sort((p, q) => p[0] - q[0])[0];
  return {
    label: "La hipocicloide",
    pasos: [
      {
        texto: "La **ruleta** rueda por **dentro** de la base. El ángulo que abarca una vuelta es también $n = 360° \\cdot r/R$. Los centros de la ruleta están en la circunferencia de radio $R - r$.",
        items: [arc(Ob, R, -12, 150, TINTA, 2.4), pt(Ob, "O'", TINTA, -6, 20), circulo(C0, r), pt(C0, "O", TINTA, 8, -6), pt(H.punto(0), "P", SOL, -16, -6), arc(Ob, R - r, 90 - n / RAD - 4, 94, "gris", F)],
      },
      {
        texto: "Como antes: ruleta en cada posición y circunferencia concéntrica con la base que pasa por la división correspondiente; su corte es un punto de la curva, como $P_2$.",
        items: [circulo(C2, r, "gris", 1.3), pt(C2, "O₂", "gris", 8, -6), fina(Ob, C2), pt(D, "2", "gris", -14, 4), arcoEntre(Ob, D, P2), pt(P2, "P₂", SOL, 10, 4)],
      },
      {
        texto: "La curva es la **hipocicloide**, con sus variantes **acortada** y **alargada**. Si $r = R/2$, la hipocicloide es un **diámetro** de la base: así se convierte un giro en un movimiento rectilíneo.",
        items: [curva(muestras(80, (t) => H.punto(t * n))), curva(muestras(80, (t) => Ha.punto(t * n)), ACO, 2.2), curva(muestras(100, (t) => Hl.punto(-0.2 + t * (n + 0.4))), ALA, 2.2)],
      },
    ],
  };
};

const pericicloide = (): Diagrama => {
  const Ob: Pt = [320, 220];
  const R = 60, r = 100;
  const Pc = cicl(Ob, R, r, "hipo");
  const C0 = Pc.centro(0);
  const fa = Math.PI / 2;
  const Ca = Pc.centro(fa), Pa = Pc.punto(fa);
  const tope = 1.5 * Math.PI;
  return {
    label: "La pericicloide",
    pasos: [
      {
        texto: "En la **pericicloide**, la ruleta, mayor que la base, la **envuelve** y rueda sobre ella. El centro de la ruleta está en la circunferencia de radio $r - R$.",
        items: [circulo(Ob, R, TINTA, 2.4), pt(Ob, "O'", TINTA, -10, 18), circulo(C0, r, "gris", 1.6), pt(C0, "O", "gris", 10, 14), pt(Pc.punto(0), "P", SOL, -6, -10)],
      },
      {
        texto: "Tras girar la ruleta sobre la base un cuarto de vuelta de la base, su centro pasa a $O_1$ y el punto $P$ a $P_1$: el arco recorrido en la base y en la ruleta mide lo mismo.",
        items: [circulo(Ca, r, "gris", 1.3), pt(Ca, "O₁", "gris", -24, 4), fina(Ca, Pa), pt(Pa, "P₁", SOL, 14, -4)],
      },
      {
        texto: "La curva es la **pericicloide**. Coincide con una epicicloide de otra ruleta: las dos se usan en los perfiles de engranajes interiores.",
        items: [curva(muestras(120, (t) => Pc.punto(t * tope)))],
      },
    ],
  };
};

/* ───────────── Envolvente de la circunferencia ───────────── */

export const ENV = { O: [300, 220] as Pt, r: 36, n: 8 };
export const envolventePunto = (t: number): Pt => {
  const { O, r } = ENV;
  const D: Pt = [O[0] + r * Math.cos(t), O[1] - r * Math.sin(t)];
  return [D[0] + r * t * Math.sin(t), D[1] + r * t * Math.cos(t)];
};

const envolvente = (): Diagrama => {
  const { O, r, n } = ENV;
  const ts = Array.from({ length: n + 1 }, (_, i) => (i * 2 * Math.PI) / n);
  const D = ts.map((t) => [O[0] + r * Math.cos(t), O[1] - r * Math.sin(t)] as Pt);
  const P = ts.map(envolventePunto);
  return {
    label: "Envolvente de la circunferencia",
    pasos: [
      {
        texto: "La **envolvente** (o evolvente) es la curva que describe un punto de una **recta que rueda sin resbalar** sobre una circunferencia: como el extremo de un hilo tenso que se desenrolla. La base es la circunferencia; la ruleta, la recta tangente.",
        items: [circulo(O, r), pt(O, "O", TINTA, -6, 18), pt(D[0], "T", SOL, 10, 4), fina([D[0][0], D[0][1] + 120], [D[0][0], D[0][1] - 40]), txt([D[0][0] + 8, D[0][1] + 110], "t", "gris", 15, "start")],
      },
      {
        texto: "Se divide la base en partes iguales (ocho aquí) y se trazan las **tangentes** en los puntos de división. Sobre la tangente en la división $i$ se lleva la longitud del arco desenrollado: $i$ partes de $2\\pi r / 8$.",
        items: [...D.slice(1, n).map((d) => fina(O, d)), ...D.slice(1, n).map((d, i) => fina(d, P[i + 1])), ...D.slice(1, n).map((d) => pt(d, "", "gris"))],
      },
      {
        texto: "Los extremos son los puntos $P_1, P_2…$ de la curva; tras una vuelta, el segmento $TP_8$ mide $2\\pi r$, la longitud de la circunferencia.",
        items: [...P.slice(1).map((p, i) => { const d = dist(O, p); return pt(p, `P${SUB[i + 1]}`, SOL, ((p[0] - O[0]) / d) * 18 - 6, ((p[1] - O[1]) / d) * 18 + 6); }), fina(D[0], P[n])],
      },
      {
        texto: "La curva suave por los puntos es la **envolvente**. Con ella se trazan los perfiles de los dientes de casi todos los **engranajes** (perfil de evolvente): al engranar, el contacto se desplaza por una recta.",
        items: [curva(muestras(120, (t) => envolventePunto(t * 2 * Math.PI)))],
      },
    ],
  };
};

export const DIAGRAMAS_DT2_CICLICAS: Record<string, Diagrama> = {
  "d2-t6-ciclicas": ciclicas(),
  "d2-t6-cicloide": cicloide(),
  "d2-t6-cicloide-variantes": cicloideVariantes(),
  "d2-t6-epicicloide": epicicloide(),
  "d2-t6-hipocicloide": hipocicloide(),
  "d2-t6-pericicloide": pericicloide(),
  "d2-t6-envolvente": envolvente(),
};

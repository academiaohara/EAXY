import { lin, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Dibujo Técnico 2º Bachillerato, tema 4: curvas cónicas (RD 243/2022, saber A).
 * El trazado por puntos ya está en el tema 10 de 1.º; aquí: secciones del cono y esferas de Dandelin,
 * excentricidad y directriz, circunferencias principal y focal, tangentes y propiedad reflexiva.
 * Lápices: construcciones finas; curvas y soluciones en grueso. Todo se calcula.
 */

const TINTA: Color = "blanco";
const SOL: Color = "naranja";
const AUX: Color = "azul";
const G = 3.2;
const F = 1.3;
const fina = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, false, F);
const trazos = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, true, F);
const gruesa = (a: Pt, b: Pt, c: Color = SOL): Item => seg(a, b, c, false, G);
const eje = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, "14 4 2 4", 1.4);
const circulo = (c: Pt, r: number, col: Color = TINTA, w = G, d?: boolean): Item => ({ t: "circ", c, r, col, f: 0, w, d });
const curva = (p: Pt[], c: Color = TINTA, w = G): Item => lin(p, c, false, w);

const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const sobre = (a: Pt, b: Pt, t: number): Pt => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
const sim = (p: Pt, a: Pt, b: Pt): Pt => {
  /* simétrico de p respecto de la recta ab */
  const d: Pt = [b[0] - a[0], b[1] - a[1]];
  const t = ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]);
  const pie: Pt = [a[0] + t * d[0], a[1] + t * d[1]];
  return [2 * pie[0] - p[0], 2 * pie[1] - p[1]];
};
const pie = (p: Pt, a: Pt, b: Pt): Pt => sobre(sim(p, a, b), p, 0.5);
/** Recta por p con dirección u, alargada t a cada lado. */
const rectaPor = (p: Pt, u: Pt, t: number, c: Color = TINTA, w = 2): Item => { const n = Math.hypot(u[0], u[1]); return seg([p[0] - (u[0] / n) * t, p[1] - (u[1] / n) * t], [p[0] + (u[0] / n) * t, p[1] + (u[1] / n) * t], c, false, w); };

/* elipse de referencia */
const O: Pt = [300, 190];
const elipse = (a: number, b: number, c: Pt = O): Pt[] => Array.from({ length: 97 }, (_, i) => { const t = (i / 96) * 2 * Math.PI; return [c[0] + a * Math.cos(t), c[1] - b * Math.sin(t)]; });
const enElipse = (a: number, b: number, deg: number, c: Pt = O): Pt => { const t = (deg * Math.PI) / 180; return [c[0] + a * Math.cos(t), c[1] - b * Math.sin(t)]; };

/* ───────────── Lección 1: secciones del cono ───────────── */

const secciones = (): Diagrama => {
  const V: Pt = [300, 170];
  const ta = Math.tan((30 * Math.PI) / 180);
  const gen = (y: number, s: 1 | -1): Pt => [V[0] + s * (y - V[1]) * ta, y];
  /* cada generatriz pasa por V: mismo signo arriba y abajo (arriba, y − Vy < 0, queda al otro lado) */
  const cono = [fina(gen(20, 1), gen(340, 1), TINTA), fina(gen(20, -1), gen(340, -1), TINTA), eje([300, 10], [300, 350]), pt(V, "V", TINTA, 10, 4)];
  /* plano paralelo a la generatriz derecha inferior (dirección (sen 30°, cos 30°)) */
  const par0: Pt = [196, 230];
  const par1: Pt = sobre(par0, [par0[0] + 0.5, par0[1] + 0.866], 220);
  return {
    label: "Las cónicas como secciones de un cono",
    pasos: [
      {
        texto: "Un **cono de revolución** de dos hojas tiene un **eje**, un **vértice** $V$ y **generatrices** que forman con el eje el ángulo $\\alpha$. Se dibuja de perfil: el plano de corte se ve como una recta.",
        items: cono,
      },
      {
        texto: "Plano **perpendicular al eje**: la sección es una **circunferencia**.",
        solo: true,
        items: [gruesa([150, 300], [450, 300]), txt([460, 304], "circunferencia", SOL, 15, "start")],
      },
      {
        texto: "Plano que forma con el eje un ángulo $\\beta > \\alpha$: corta a **todas las generatrices de una hoja**. La sección es una **elipse**, cerrada.",
        solo: true,
        items: [gruesa([200, 330], [420, 250]), txt([428, 250], "elipse", SOL, 15, "start")],
      },
      {
        texto: "Plano **paralelo a una generatriz** ($\\beta = \\alpha$): la sección es una **parábola**, abierta.",
        solo: true,
        items: [gruesa(par0, par1), trazos(V, gen(340, 1), SOL), txt([par1[0] + 8, par1[1]], "parábola", SOL, 15, "start")],
      },
      {
        texto: "Plano con $\\beta < \\alpha$ (por ejemplo, paralelo al eje): corta a **las dos hojas**. La sección es una **hipérbola**, de dos ramas.",
        solo: true,
        items: [gruesa([360, 20], [360, 340]), txt([368, 40], "hipérbola", SOL, 15, "start")],
      },
    ],
  };
};

const dandelin = (): Diagrama => {
  const V: Pt = [300, 30];
  const al = (25 * Math.PI) / 180;
  const ta = Math.tan(al);
  const gen = (y: number, s: 1 | -1): Pt => [V[0] + s * (y - V[1]) * ta, y];
  const E1 = gen(230, -1);
  const E2 = gen(140, 1);
  /* esferas: centro (300, yc), radio (yc − Vy)·sen α, tangentes a la recta E1E2 */
  const u: Pt = [(E2[0] - E1[0]) / dist(E1, E2), (E2[1] - E1[1]) / dist(E1, E2)];
  const n: Pt = [-u[1], u[0]];
  const sd = (C: Pt) => (C[0] - E1[0]) * n[0] + (C[1] - E1[1]) * n[1];
  const esfera = (signo: 1 | -1) => {
    /* sd(300, yc) = k0 + n_y·yc = signo · (yc − Vy) sen α, lineal en yc */
    const k0 = sd([300, 0]);
    const k1 = n[1];
    const yc = (signo * -V[1] * Math.sin(al) - k0) / (k1 - signo * Math.sin(al));
    const C: Pt = [300, yc];
    return { C, r: (yc - V[1]) * Math.sin(al) };
  };
  const s1 = esfera(1);
  const s2 = esfera(-1);
  const [chica, grande] = s1.r < s2.r ? [s1, s2] : [s2, s1];
  const F1 = pie(chica.C, E1, E2);
  const F2 = pie(grande.C, E1, E2);
  /* puntos de contacto de cada esfera con la generatriz izquierda */
  const gI0 = gen(0 + V[1], -1), gI1 = gen(340, -1);
  const A = pie(chica.C, gI0, gI1);
  const B = pie(grande.C, gI0, gI1);
  const Ad = sim(A, [300, 0], [300, 1]);
  const Bd = sim(B, [300, 0], [300, 1]);
  return {
    label: "Las esferas de Dandelin",
    pasos: [
      {
        texto: "Un plano corta al cono en una **elipse**; de perfil, la elipse se ve como el segmento $E_1E_2$ (su eje mayor).",
        items: [fina(V, gen(340, -1), TINTA), fina(V, gen(340, 1), TINTA), eje([300, 20], [300, 350]), gruesa(E1, E2), pt(E1, "E₁", SOL, -24, 4), pt(E2, "E₂", SOL, 8, -4)],
      },
      {
        texto: "Hay dos **esferas** inscritas en el cono y tangentes al plano (las **esferas de Dandelin**). Tocan al plano en dos puntos: son los **focos** $F_1$ y $F_2$ de la elipse.",
        items: [circulo(chica.C, chica.r, AUX, 1.8), circulo(grande.C, grande.r, AUX, 1.8), pt(F1, "F₁", SOL, -22, 14), pt(F2, "F₂", SOL, 4, 18)],
      },
      {
        texto: "Cada esfera toca al cono en una circunferencia (de perfil, $AA'$ y $BB'$). Las tangentes desde un punto a una esfera son iguales: $E_1F_1 = E_1A$ y $E_1F_2 = E_1B$.",
        items: [trazos(A, Ad, AUX), trazos(B, Bd, AUX), pt(A, "A", AUX, -16, -2), pt(B, "B", AUX, -16, 6), seg(E1, F1, "verde", false, 2.4), seg(E1, A, "verde", false, 2.4), seg(E1, F2, "rojo", false, 1.6), seg(E1, B, "rojo", false, 1.6)],
      },
      {
        texto: "Así, para cualquier punto de la elipse, $PF_1 + PF_2 = AB$: la generatriz entre las dos circunferencias de contacto, que es **la misma** para todos los puntos. Es la definición de la elipse.",
        items: [gruesa(A, B, "verde"), txt(sobre(A, B, 0.5), "AB = 2a", "verde", 15, "end")],
      },
    ],
  };
};

const excentricidad = (): Diagrama => {
  const Fc: Pt = [300, 190];
  const p = 80;
  const xd = Fc[0] - p;
  const conica = (e: number) => {
    const pts: Pt[] = [];
    for (let i = 0; i <= 720; i += 1) {
      const th = (i / 720) * 2 * Math.PI;
      const den = 1 - e * Math.cos(th);
      if (den <= 0.02) { pts.push([NaN, NaN]); continue; }
      const r = (e * p) / den;
      const P: Pt = [Fc[0] + r * Math.cos(th), Fc[1] - r * Math.sin(th)];
      pts.push(P);
    }
    /* tramos dentro de la hoja */
    const tramos: Pt[][] = [[]];
    for (const P of pts) {
      if (Number.isNaN(P[0]) || P[1] < 15 || P[1] > 365 || P[0] > 590) { if (tramos[tramos.length - 1].length) tramos.push([]); continue; }
      tramos[tramos.length - 1].push(P);
    }
    return tramos.filter((t) => t.length > 1);
  };
  const caso = (e: number, deg: number, nombre: string): Item[] => {
    const th = (deg * Math.PI) / 180;
    const r = (e * p) / (1 - e * Math.cos(th));
    const P: Pt = [Fc[0] + r * Math.cos(th), Fc[1] - r * Math.sin(th)];
    const H: Pt = [xd, P[1]];
    return [...conica(e).map((t) => curva(t)), pt(P, "P", TINTA, 6, -8), seg(P, Fc, SOL, false, 2.2), seg(P, H, AUX, false, 2.2), pt(H, "", AUX), txt([560, 340], nombre, SOL, 16, "end")];
  };
  const base = [seg([xd, 10], [xd, 370], AUX, false, 2.2), txt([xd - 8, 26], "d", AUX, 16, "end"), pt(Fc, "F", SOL, 8, 16)];
  return {
    label: "Excentricidad: foco y directriz",
    pasos: [
      {
        texto: "Toda cónica (salvo la circunferencia) tiene un **foco** $F$ y una **directriz** $d$ asociada. Para cada punto $P$, el cociente $e = \\dfrac{PF}{P\\,d}$ es **constante**: la **excentricidad**.",
        items: base,
      },
      { texto: "$e < 1$: el punto está siempre más cerca del foco que de la directriz. La curva es una **elipse**.", solo: true, items: caso(0.6, 110, "e = 0,6") },
      { texto: "$e = 1$: el punto equidista del foco y de la directriz. Es la **parábola**.", solo: true, items: caso(1, 120, "e = 1") },
      { texto: "$e > 1$: está más lejos del foco que de la directriz. Es una **hipérbola** (aquí, la rama que rodea al foco).", solo: true, items: caso(1.5, 140, "e = 1,5") },
    ],
  };
};

/* ───────────── Lección 2: la elipse y sus circunferencias ───────────── */

const elipseCircunferencias = (): Diagrama => {
  const a = 110, b = 70;
  const c = Math.sqrt(a * a - b * b);
  const Fd: Pt = [O[0] + c, O[1]];
  const Fi: Pt = [O[0] - c, O[1]];
  const P = enElipse(a, b, 65);
  /* tangente en P: bisectriz exterior; el simétrico de F respecto de ella está en la focal de F' */
  const uF: Pt = [(Fd[0] - P[0]) / dist(P, Fd), (Fd[1] - P[1]) / dist(P, Fd)];
  const uFi: Pt = [(Fi[0] - P[0]) / dist(P, Fi), (Fi[1] - P[1]) / dist(P, Fi)];
  const tg: Pt = [uF[0] - uFi[0], uF[1] - uFi[1]];
  const P2: Pt = [P[0] + tg[0], P[1] + tg[1]];
  const Fs = sim(Fd, P, P2);
  const M = pie(Fd, P, P2);
  return {
    label: "Circunferencia principal y circunferencias focales de la elipse",
    pasos: [
      {
        texto: "Elipse de focos $F$ y $F'$ y eje mayor $2a$. Para cualquier punto $P$: $PF + PF' = 2a$.",
        items: [curva(elipse(a, b)), eje([O[0] - a - 20, O[1]], [O[0] + a + 20, O[1]]), pt(Fd, "F", SOL, 4, 18), pt(Fi, "F'", SOL, -12, 18), pt(O, "O", TINTA, -4, 18), pt(P, "P", TINTA, 6, -10), fina(P, Fd), fina(P, Fi)],
      },
      {
        texto: "La **tangente** en $P$ es la **bisectriz exterior** del ángulo $FPF'$. El simétrico de $F$ respecto de ella, $F_1$, está en la recta $F'P$, a distancia $2a$ de $F'$.",
        items: [rectaPor(P, tg, 160, SOL, 2.4), trazos(P, Fs), trazos(Fd, Fs), pt(Fs, "F₁", AUX, 6, -8), pt(M, "M", AUX, 6, -8)],
      },
      {
        texto: "Por eso los simétricos de un foco respecto de todas las tangentes forman la **circunferencia focal** de centro $F'$ y radio $2a$.",
        items: [circulo(Fi, 2 * a, AUX, 1.6, true)],
      },
      {
        texto: "Y los pies $M$ de las perpendiculares desde un foco a las tangentes forman la **circunferencia principal**, de centro $O$ y radio $a$. Las dos circunferencias sirven para trazar **tangentes**.",
        items: [circulo(O, a, "verde", 1.6, true)],
      },
    ],
  };
};

/* ───────────── Lección 3: la hipérbola ───────────── */

const hiperbolaCircunferencias = (): Diagrama => {
  const a = 60, b = 50;
  const c = Math.sqrt(a * a + b * b);
  const Fd: Pt = [O[0] + c, O[1]];
  const Fi: Pt = [O[0] - c, O[1]];
  const rama = (s: 1 | -1): Pt[] => Array.from({ length: 61 }, (_, i) => { const t = -1.6 + (3.2 * i) / 60; return [O[0] + s * a * Math.cosh(t), O[1] - b * Math.sinh(t)]; });
  const P: Pt = [O[0] + a * Math.cosh(0.7), O[1] - b * Math.sinh(0.7)];
  const uF: Pt = [(Fd[0] - P[0]) / dist(P, Fd), (Fd[1] - P[1]) / dist(P, Fd)];
  const uFi: Pt = [(Fi[0] - P[0]) / dist(P, Fi), (Fi[1] - P[1]) / dist(P, Fi)];
  const tg: Pt = [uF[0] + uFi[0], uF[1] + uFi[1]];
  const Fs = sim(Fd, P, [P[0] + tg[0], P[1] + tg[1]]);
  const k = 2.6;
  return {
    label: "Asíntotas, circunferencia principal y focal de la hipérbola",
    pasos: [
      {
        texto: "Hipérbola de eje real $2a$ y focos $F$ y $F'$: $|PF - PF'| = 2a$. Las **asíntotas** son las diagonales del rectángulo de lados $2a$ y $2b$, y $c^2 = a^2 + b^2$.",
        items: [curva(rama(1)), curva(rama(-1)), eje([O[0] - 190, O[1]], [O[0] + 190, O[1]]), seg([O[0] - a, O[1] - b], [O[0] + a, O[1] - b], "gris", true, F), seg([O[0] - a, O[1] + b], [O[0] + a, O[1] + b], "gris", true, F), seg([O[0] - a, O[1] - b], [O[0] - a, O[1] + b], "gris", true, F), seg([O[0] + a, O[1] - b], [O[0] + a, O[1] + b], "gris", true, F), fina([O[0] - k * a, O[1] + k * b], [O[0] + k * a, O[1] - k * b], AUX), fina([O[0] - k * a, O[1] - k * b], [O[0] + k * a, O[1] + k * b], AUX), pt(Fd, "F", SOL, 4, 18), pt(Fi, "F'", SOL, -12, 18)],
      },
      {
        texto: "La circunferencia de centro $O$ que pasa por los vértices del rectángulo tiene radio $c$: corta al eje real en los **focos**.",
        items: [circulo(O, c, "gris", 1.3, true)],
        dura: 1,
      },
      {
        texto: "La **tangente** en $P$ es la **bisectriz interior** del ángulo $FPF'$. Como en la elipse, el simétrico de un foco respecto de las tangentes está en la **circunferencia focal** del otro (radio $2a$), y los pies de las perpendiculares, en la **principal** (radio $a$).",
        items: [pt(P, "P", TINTA, 8, -6), fina(P, Fd), fina(P, Fi), rectaPor(P, tg, 120, SOL, 2.4), pt(Fs, "F₁", AUX, -6, -10), trazos(Fd, Fs), circulo(Fi, 2 * a, AUX, 1.4, true), circulo(O, a, "verde", 1.4, true)],
      },
    ],
  };
};

/* ───────────── Lección 4: la parábola ───────────── */

const parabolaElementos = (): Diagrama => {
  const yd = 320; // directriz
  const Fp: Pt = [300, 240];
  const V: Pt = [300, (yd + Fp[1]) / 2];
  const f = (x: number): number => V[1] - ((x - 300) ** 2) / (2 * (yd - Fp[1]));
  const par: Pt[] = Array.from({ length: 81 }, (_, i) => { const x = 140 + (i / 80) * 320; return [x, f(x)]; });
  const P: Pt = [400, f(400)];
  const H: Pt = [P[0], yd];
  /* tangente en P: mediatriz de FH, pasa por P */
  const M = sobre(Fp, H, 0.5);
  const tg: Pt = [P[0] - M[0], P[1] - M[1]];
  return {
    label: "La parábola: directriz, tangente en el vértice y tangentes",
    pasos: [
      {
        texto: "Parábola de foco $F$ y directriz $d$: cada punto equidista de los dos, $PF = PH$. El vértice $V$ está en el punto medio entre $F$ y $d$.",
        items: [curva(par), seg([120, yd], [480, yd], AUX, false, 2.2), txt([488, yd + 4], "d", AUX, 16, "start"), eje([300, 30], [300, 350]), pt(Fp, "F", SOL, 8, 4), pt(V, "V", TINTA, 8, 14), pt(P, "P", TINTA, 8, -6), fina(P, Fp), fina(P, H), pt(H, "H", AUX, 6, 18)],
      },
      {
        texto: "La **tangente** en $P$ es la **mediatriz** de $FH$ (la bisectriz del ángulo $FPH$). Su pie $M$ en $FH$ está en la **tangente en el vértice**.",
        items: [rectaPor(P, tg, 150, SOL, 2.4), trazos(Fp, H), pt(M, "M", "verde", -18, 4), seg([140, V[1]], [460, V[1]], "verde", true, 1.4)],
      },
      {
        texto: "La parábola es una elipse con un foco en el infinito: la **directriz** hace de circunferencia focal (radio infinito) y la **tangente en el vértice**, de circunferencia principal.",
        items: [txt([120, yd - 8], "«focal»", AUX, 14, "start"), txt([140, V[1] - 8], "«principal»", "verde", 14, "start")],
      },
    ],
  };
};

/* ───────────── Lección 5: tangentes y propiedad reflexiva ───────────── */

const reflexiva = (): Diagrama => {
  const a = 140, b = 90;
  const c = Math.sqrt(a * a - b * b);
  const Fd: Pt = [O[0] + c, O[1]];
  const Fi: Pt = [O[0] - c, O[1]];
  const rayosE = [70, 120, 230, 300].map((d) => enElipse(a, b, d));
  /* parábola de eje horizontal, abierta a la izquierda: foco Fp */
  const Fp: Pt = [420, 190];
  const fp = 60;
  const Vx = Fp[0] + fp;
  const par: Pt[] = Array.from({ length: 61 }, (_, i) => { const y = 30 + (i / 60) * 320; return [Vx - ((y - 190) ** 2) / (4 * fp), y]; });
  const ys = [80, 130, 250, 300];
  return {
    label: "Propiedad reflexiva de las cónicas",
    pasos: [
      {
        texto: "**Elipse**: la tangente forma ángulos iguales con los dos radios focales, así que un rayo que sale de un foco se refleja y pasa por el **otro foco**. Es el principio de las galerías de susurros y de algunos aparatos médicos.",
        solo: true,
        items: [curva(elipse(a, b)), pt(Fd, "F", SOL, 4, 18), pt(Fi, "F'", SOL, -12, 18), ...rayosE.flatMap((P) => [seg(Fi, P, SOL, false, 1.6), seg(P, Fd, AUX, false, 1.6)])],
      },
      {
        texto: "**Parábola**: un rayo que sale del foco se refleja **paralelo al eje**, y uno que llega paralelo al eje se refleja hacia el foco. Así funcionan las antenas, los faros y los telescopios reflectores.",
        solo: true,
        items: [curva(par), pt(Fp, "F", SOL, 8, 16), eje([120, 190], [500, 190]), ...ys.flatMap((y) => { const P: Pt = [Vx - ((y - 190) ** 2) / (4 * fp), y]; return [seg(Fp, P, SOL, false, 1.6), seg(P, [100, y], AUX, false, 1.6)]; })],
      },
      {
        texto: "**Hipérbola**: un rayo dirigido hacia un foco se refleja en la rama y sale hacia el **otro foco**. Se combina con la parábola en los telescopios de tipo Cassegrain.",
        solo: true,
        items: (() => {
          const ah = 70, bh = 70;
          const ch = Math.sqrt(ah * ah + bh * bh);
          const F1: Pt = [O[0] + ch, O[1]];
          const F2: Pt = [O[0] - ch, O[1]];
          const rama: Pt[] = Array.from({ length: 41 }, (_, i) => { const t = -1.3 + (2.6 * i) / 40; return [O[0] + ah * Math.cosh(t), O[1] - bh * Math.sinh(t)]; });
          const Ps = [-0.8, 0.6].map((t) => [O[0] + ah * Math.cosh(t), O[1] - bh * Math.sinh(t)] as Pt);
          return [curva(rama), pt(F1, "F", SOL, 4, 18), pt(F2, "F'", SOL, -12, 18), ...Ps.flatMap((P) => [seg(sobre(F1, P, 2.2), P, SOL, false, 1.6), trazos(P, F1, SOL), seg(P, F2, AUX, false, 1.6)])];
        })(),
      },
    ],
  };
};

export const DIAGRAMAS_DT2_CONICAS: Record<string, Diagrama> = {
  "d2-4-secciones": secciones(),
  "d2-4-dandelin": dandelin(),
  "d2-4-excentricidad": excentricidad(),
  "d2-4-elipse-circunferencias": elipseCircunferencias(),
  "d2-4-hiperbola": hiperbolaCircunferencias(),
  "d2-4-parabola": parabolaElementos(),
  "d2-4-reflexiva": reflexiva(),
};

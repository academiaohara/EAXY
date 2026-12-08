import { poli, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Tema 21 (ampliación: sistema cónico). No tiene capítulo en el libro: se sigue la teoría habitual de Bachillerato
 * (elementos del sistema, puntos de fuga, punto de distancia, perspectiva frontal y oblicua por el método de las visuales).
 * Lápices: líneas de construcción (fugas, visuales, LT, LH) finas; el resultado (aristas vistas) en grueso.
 */

const TINTA: Color = "blanco";
const G = 3.4;
const F = 1.3;
const fina = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, false, F);
const gruesa = (a: Pt, b: Pt, c: Color = TINTA): Item => seg(a, b, c, false, G);
const oculta = (a: Pt, b: Pt, c: Color = TINTA): Item => seg(a, b, c, true, F);
const corte = (a: Pt, b: Pt, c: Pt, d: Pt): Pt => {
  const den = (a[0] - b[0]) * (c[1] - d[1]) - (a[1] - b[1]) * (c[0] - d[0]);
  const t = ((a[0] - c[0]) * (c[1] - d[1]) - (a[1] - c[1]) * (c[0] - d[0])) / den;
  return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
};
/** Punto de la recta a→b a la altura y. */
const enY = (a: Pt, b: Pt, y: number): Pt => [a[0] + ((y - a[1]) * (b[0] - a[0])) / (b[1] - a[1]), y];

/* ───────────── 1. Elementos del sistema (vista en el espacio) ───────────── */

/** Caballera del tema 11: x a la derecha, y hacia arriba, z hacia el fondo. */
const O3: Pt = [60, 330];
const P3 = (x: number, y: number, z: number): Pt => [O3[0] + x + 0.5 * z, O3[1] - y - 0.32 * z];

const elementos = (): Diagrama => {
  const ZC = 120; // plano del cuadro
  const h = 95; // altura del punto de vista
  const V: [number, number, number] = [240, h, -40];
  const A: [number, number, number] = [330, 0, 260];
  const t = (ZC - V[2]) / (A[2] - V[2]);
  const Ap: [number, number, number] = [V[0] + t * (A[0] - V[0]), V[1] + t * (A[1] - V[1]), ZC];
  const w = (p: [number, number, number]) => P3(p[0], p[1], p[2]);
  return {
    label: "Elementos del sistema cónico: punto de vista, cuadro, geometral, línea de tierra y horizonte",
    pasos: [
      {
        texto: "El **sistema cónico** proyecta desde un **punto propio**, el **punto de vista V** (el ojo del observador): los rayos forman un **cono**. Se dibuja sobre el **plano del cuadro PC**, vertical; el objeto se apoya en el **plano geometral PG**, horizontal. Su intersección es la **línea de tierra LT**.",
        items: [poli([P3(0, 0, -60), P3(470, 0, -60), P3(470, 0, 300), P3(0, 0, 300)], "gris", 0.06), poli([P3(0, 0, ZC), P3(470, 0, ZC), P3(470, 190, ZC), P3(0, 190, ZC)], "azul", 0.08),
          gruesa(P3(0, 0, ZC), P3(470, 0, ZC), "azul"), txt(P3(478, 0, ZC), "LT", "azul", 17, "start"), txt(P3(10, 170, ZC), "PC", "azul", 17, "start"), txt(P3(10, 0, -45), "PG", "gris", 17, "start"),
          pt(w(V), "V", "rojo", -14, -8), fina(w(V), P3(V[0], 0, V[2]), "rojo")],
      },
      {
        texto: "El **plano del horizonte** es horizontal y pasa por V: corta al cuadro en la **línea del horizonte LH**, a la **altura** del observador. La proyección ortogonal de V sobre el cuadro es el **punto principal P**, y la distancia VP es la **distancia principal d**.",
        items: [fina(P3(0, h, ZC), P3(470, h, ZC), "naranja"), txt(P3(478, h, ZC), "LH", "naranja", 17, "start"), seg(w(V), P3(V[0], h, ZC), "verde", true, 2), pt(P3(V[0], h, ZC), "P", "verde", 12, -8), txt(P3(V[0] + 8, h + 8, (V[2] + ZC) / 2), "d", "verde", 17, "start")],
      },
      {
        texto: "La **perspectiva** de un punto A es el corte con el cuadro de la **visual** VA. El dibujo final es lo que queda sobre el cuadro: la perspectiva cónica reproduce cómo ve el ojo, con los objetos más **pequeños** cuanto más **lejos** están.",
        items: [pt(w(A), "A", TINTA, 12, -8), seg(w(V), w(A), "rojo", true, 1.6), pt(w(Ap), "A′", "rojo", 14, -6)],
      },
    ],
  };
};

/* ───────────── 2. Puntos de fuga y punto de distancia (en el cuadro) ───────────── */

const LT = 300;
const LH = 150;
const Px = 300;
const P: Pt = [Px, LH];
const base = (): Item[] => [fina([40, LT], [560, LT], TINTA), fina([40, LH], [560, LH], "naranja"), txt([570, LT + 5], "LT", TINTA, 16, "start"), txt([570, LH + 5], "LH", "naranja", 16, "start"), pt(P, "P", "verde", 0, -14)];

const fugas = (): Diagrama => {
  const dist = 200;
  const D1: Pt = [Px - dist, LH];
  const F: Pt = [470, LH];
  return {
    label: "Perspectiva de rectas: perpendiculares al cuadro, horizontales paralelas, paralelas al cuadro y punto de distancia",
    pasos: [
      {
        texto: "Las rectas **perpendiculares al cuadro** son paralelas a la visual VP: todas **fugan al punto principal P**. Sobre el geometral, parten de la LT y se juntan en P.",
        base: base(),
        dura: 2,
        items: [...[120, 200, 280, 360, 440].map((x) => fina([x, LT], P, "azul"))],
      },
      {
        texto: "Unas rectas **horizontales y paralelas entre sí** fugan a un mismo **punto de fuga F** de la **línea del horizonte**: el corte con el cuadro de la paralela a ellas trazada por V.",
        items: [...[60, 160, 260].map((x) => fina([x, LT], F, "rojo")), pt(F, "F", "rojo", 0, -14)],
        dura: 1,
      },
      {
        texto: "Las rectas **paralelas al cuadro** no tienen punto de fuga: las **verticales** siguen **verticales** y las horizontales paralelas a LT, **horizontales**. Si además están en el cuadro, se ven en **verdadera magnitud**.",
        items: [gruesa([150, LT], [150, LT - 90], TINTA), gruesa([150, LT - 90], [260, LT - 90], TINTA), gruesa([260, LT], [260, LT - 90], TINTA), gruesa([150, LT], [260, LT], TINTA), txt([205, LT + 22], "en el cuadro: verdadera forma", "gris", 14)],
        dura: 1,
      },
      {
        texto: "Las horizontales a **45°** con el cuadro fugan a los **puntos de distancia D**, sobre la LH a una distancia **d** del punto principal. Con ellos se miden **profundidades**: una diagonal a 45° avanza hacia el fondo lo mismo que hacia el lado.",
        items: [pt(D1, "D", "morado", 0, -14), pt([Px + dist, LH], "D′", "morado", 0, -14), fina([Px, LH - 30], [Px - dist, LH - 30], "morado"), fina([Px, LH - 36], [Px, LH - 24], "morado"), fina([Px - dist, LH - 36], [Px - dist, LH - 24], "morado"), txt([Px - dist / 2, LH - 38], "d", "morado", 16),
          fina([380, LT], D1, "morado"), fina([220, LT], [Px + dist, LH], "morado")],
      },
    ],
  };
};

/* ───────────── 3. Perspectiva frontal de un cubo ───────────── */

const frontal = (): Diagrama => {
  const dist = 220;
  const D: Pt = [Px - dist, LH];
  const A: Pt = [390, LT];
  const B: Pt = [510, LT];
  const s = B[0] - A[0];
  const B4 = corte(B, D, A, P); // fondo izquierdo
  const B3: Pt = [enY(B, P, B4[1])[0], B4[1]];
  const At: Pt = [A[0], LT - s];
  const Bt: Pt = [B[0], LT - s];
  const T4 = corte(At, P, [B4[0], B4[1]], [B4[0], 0]);
  const T3 = corte(Bt, P, [B3[0], B3[1]], [B3[0], 0]);
  return {
    label: "Perspectiva frontal de un cubo con el punto principal y el punto de distancia",
    pasos: [
      {
        texto: "En la **perspectiva frontal** una cara es **paralela al cuadro**. Si se apoya en la LT, su arista delantera AB está en **verdadera magnitud**. Las aristas de fondo, perpendiculares al cuadro, **fugan a P**.",
        items: [...base(), pt(D, "D", "morado", 0, -14), gruesa(A, B), pt(A, "A", TINTA, -12, 18), pt(B, "B", TINTA, 12, 18), fina(A, P, "azul"), fina(B, P, "azul")],
      },
      {
        texto: "La **profundidad** se mide con el **punto de distancia D**: la diagonal BD, a 45°, corta a la fuga de A en el vértice de fondo. Como la diagonal de un cuadrado, avanza hacia el fondo lo mismo que AB: el lado de la base es un **cuadrado**.",
        items: [fina(B, D, "morado"), pt(B4, undefined, "morado"), gruesa(A, B4), oculta(B, B3), oculta(B4, B3)],
      },
      {
        texto: "La cara delantera se levanta en **verdadera forma**: un cuadrado de lado AB. Por sus vértices de arriba se trazan las fugas a P, y las verticales desde la base dan la cara de atrás.",
        items: [gruesa(A, At), gruesa(B, Bt), gruesa(At, Bt), fina(At, P, "azul"), fina(Bt, P, "azul"), gruesa(B4, T4), oculta(B3, T3), gruesa(At, T4), gruesa(Bt, T3), gruesa(T4, T3)],
      },
      {
        texto: "Se repasan en **grueso** las aristas vistas y las ocultas quedan **de trazos**. Con el horizonte por encima del cubo se ve su **cara de arriba**; como el cubo está a la derecha de P, se ve también su **cara izquierda**, que se estrecha al fugar hacia P.",
        items: [poli([A, B, Bt, At], "azul", 0.12, false), poli([At, Bt, T3, T4], "verde", 0.12, false), poli([A, B4, T4, At], "naranja", 0.12, false)],
      },
    ],
  };
};

/* ───────────── 4. Perspectiva oblicua por el método de las visuales ───────────── */

const oblicua = (): Diagrama => {
  /* Planta arriba: traza del cuadro en y = 100, punto de vista V' en y = 180. Perspectiva abajo: LH en y = 235, LT en y = 330. */
  const YC = 110;
  const Vp: Pt = [330, 265];
  const ylt = 410;
  const ylh = 305;
  const K: Pt = [350, YC]; // esquina que toca el cuadro
  const ang = (30 * Math.PI) / 180;
  const L1 = 150;
  const L2 = 105;
  const u: Pt = [Math.cos(ang), -Math.sin(ang)];
  const w: Pt = [-Math.sin(ang), -Math.cos(ang)];
  const K1: Pt = [K[0] + L1 * u[0], K[1] + L1 * u[1]];
  const K2: Pt = [K[0] + L2 * w[0], K[1] + L2 * w[1]];
  const K3: Pt = [K1[0] + L2 * w[0], K1[1] + L2 * w[1]];
  /** Corte con la traza del cuadro de la recta por V' paralela a la dirección v. */
  const traza = (v: Pt): number => Vp[0] + ((YC - Vp[1]) * v[0]) / v[1];
  const F1x = traza(u);
  const F2x = traza(w);
  const F1: Pt = [F1x, ylh];
  const F2: Pt = [F2x, ylh];
  const visual = (q: Pt): number => Vp[0] + ((YC - Vp[1]) * (q[0] - Vp[0])) / (q[1] - Vp[1]);
  const k: Pt = [K[0], ylt];
  const k1p: Pt = corte(k, F1, [visual(K1), 0], [visual(K1), 400]);
  const k2p: Pt = corte(k, F2, [visual(K2), 0], [visual(K2), 400]);
  const k3p: Pt = corte(k1p, F2, k2p, F1);
  const H = 75;
  const kt: Pt = [k[0], ylt - H];
  const k1t = corte(kt, F1, k1p, [k1p[0], 0]);
  const k2t = corte(kt, F2, k2p, [k2p[0], 0]);
  const k3t = corte(k1t, F2, k2t, F1);
  return {
    label: "Perspectiva oblicua de un prisma por el método de las visuales, con dos puntos de fuga",
    pasos: [
      {
        texto: "En la **perspectiva oblicua** el objeto está **girado**: ninguna cara es paralela al cuadro. Se parte de la **planta**: la traza del cuadro, el punto de vista V′ a la distancia d y la base del prisma, con una esquina K tocando el cuadro y sus lados a 30° y 60°.",
        items: [fina([60, YC], [600, YC], "azul"), txt([610, YC + 5], "cuadro", "azul", 14, "start"), pt(Vp, "V′", "rojo", 14, 8), poli([K, K1, K3, K2], TINTA, 0.1), pt(K, "K", TINTA, 0, 18),
          fina([60, ylt], [600, ylt], TINTA), fina([60, ylh], [600, ylh], "naranja"), txt([610, ylt + 5], "LT", TINTA, 15, "start"), txt([610, ylh + 5], "LH", "naranja", 15, "start")],
      },
      {
        texto: "**Puntos de fuga**: por V′ se trazan **paralelas** a los dos lados de la base; donde cortan al cuadro están F′₁ y F′₂, que se bajan a la línea del horizonte: **F₁** y **F₂**.",
        items: [fina(Vp, [F1x, YC], "rojo"), fina(Vp, [F2x, YC], "rojo"), fina([F1x, YC], F1, "rojo"), fina([F2x, YC], F2, "rojo"), pt(F1, "F₁", "rojo", 0, -14), pt(F2, "F₂", "rojo", 0, -14)],
      },
      {
        texto: "K toca el cuadro: su perspectiva está en la **LT**. Desde allí, las fugas a F₁ y F₂ llevan las direcciones de los lados. Las **visuales** desde V′ a los otros vértices cortan al cuadro; bajando esos cortes se obtienen los vértices en la perspectiva.",
        items: [fina([K[0], YC], k, "gris"), fina(k, F1, "gris"), fina(k, F2, "gris"), ...[K1, K2].flatMap((q) => [seg(Vp, q, "verde", true, 1.2), fina([visual(q), YC], [visual(q), corte(k, q === K1 ? F1 : F2, [visual(q), 0], [visual(q), 400])[1]], "verde")]),
          fina(k1p, F2, "gris"), fina(k2p, F1, "gris"), gruesa(k, k1p), gruesa(k, k2p), oculta(k1p, k3p), oculta(k2p, k3p)],
      },
      {
        texto: "Las **alturas** se miden en **verdadera magnitud** sobre la arista de K, que está en el cuadro. Desde su extremo, fugas a F₁ y F₂; las verticales de los vértices dan la cara de arriba. Se repasan en grueso las aristas vistas.",
        items: [gruesa(k, kt), gruesa(k1p, k1t), gruesa(k2p, k2t), fina(kt, F1, "gris"), fina(kt, F2, "gris"), gruesa(kt, k1t), gruesa(kt, k2t), gruesa(k1t, k3t), gruesa(k2t, k3t), oculta(k3p, k3t),
          poli([k, k1p, k1t, kt], "azul", 0.12, false), poli([k, k2p, k2t, kt], "naranja", 0.12, false), poli([kt, k1t, k3t, k2t], "verde", 0.12, false), txt([k[0] - 12, ylt - H / 2], "H", "azul", 16, "end")],
      },
    ],
  };
};

export const DIAGRAMAS_CONICO: Record<string, Diagrama> = {
  "d21-elementos": elementos(),
  "d21-fugas": fugas(),
  "d21-frontal": frontal(),
  "d21-oblicua": oblicua(),
};

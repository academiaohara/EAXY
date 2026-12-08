import { poli, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Dibujo Técnico 2º Bachillerato, tema 15 del libro (Donostiarra): sistema cónico I. Puntos de fuga de rectas,
 * planos y su línea de fuga, escalas de anchuras, profundidades y alturas, y embaldosado en perspectiva frontal.
 * Todo sale de la proyección central: observador a distancia d del cuadro y a altura h sobre el geometral.
 */

const TINTA: Color = "blanco";
const AUX: Color = "gris";
const RES: Color = "rojo";
const LH_C: Color = "azul";

/* cuadro: L.T. en y = 300, punto principal P en x = 300; altura del horizonte h y distancia d (en unidades del dibujo) */
const Y0 = 300, PX = 300, H = 150, D = 220;
const LH = Y0 - H;
/** Perspectiva del punto (x a la derecha de P, profundidad y detrás del cuadro, cota z). */
const per = (x: number, y: number, z = 0): Pt => { const k = D / (D + y); return [PX + x * k, LH + (H - z) * k]; };
const marco = (x0 = 40, x1 = 560): Item[] => [
  seg([x0, Y0], [x1, Y0], TINTA, false, 2.2), txt([x1 + 6, Y0 + 4], "L.T.", TINTA, 14, "start"),
  seg([x0, LH], [x1, LH], LH_C, false, 1.8), txt([x1 + 6, LH + 4], "L.H.", LH_C, 14, "start"),
  pt([PX, LH], "P", LH_C, -4, -10),
];

/* ───────────── Rectas: traza y punto de fuga ───────────── */

const rectaFuga = (): Diagrama => {
  const Dd: Pt = [PX + D, LH], Di: Pt = [PX - D, LH];
  const T1: Pt = [PX - 120, Y0], T2: Pt = [PX - 60, Y0];
  const ang = 60; // ángulo con la L.T. de la recta general (en planta)
  const F: Pt = [PX + D / Math.tan((ang * Math.PI) / 180), LH];
  const T3: Pt = [PX - 160, Y0];
  return {
    label: "Traza y punto de fuga de una recta",
    pasos: [
      {
        texto: "En el dibujo: la **línea de tierra** (donde el geometral corta al cuadro), la **línea de horizonte** a la altura del ojo y el **punto principal** $P$. Los **puntos de distancia** $D$ y $D'$ están en la L.H. a la distancia del observador al cuadro.",
        items: [...marco(), pt(Dd, "D", LH_C, -4, -10), pt(Di, "D′", LH_C, -4, -10)],
      },
      {
        texto: "Una recta se dibuja uniendo su **traza** (donde toca al cuadro) con su **punto de fuga** (la perspectiva de su punto del infinito). Las rectas **perpendiculares al cuadro** fugan en $P$.",
        items: [seg(T1, [PX, LH], RES, false, 2.6), pt(T1, "T", RES, -6, 18), txt([(T1[0] + PX) / 2 - 18, (Y0 + LH) / 2], "r", RES, 16)],
      },
      {
        texto: "Las horizontales a **45°** con el cuadro fugan en los **puntos de distancia** $D$ o $D'$.",
        items: [seg(T2, Dd, "verde", false, 2.2), pt(T2, "T₂", "verde", -6, 18)],
      },
      {
        texto: "Cualquier recta **horizontal** fuga en la L.H.: su punto de fuga $F$ es donde la paralela por el ojo corta al cuadro. Rectas **paralelas** entre sí tienen el **mismo** punto de fuga.",
        items: [seg(T3, F, "morado", false, 2.2), seg([T3[0] + 70, Y0], F, "morado", "8 4", 1.6), pt(F, "F", "morado", -4, -10), pt(T3, "T₃", "morado", -6, 18)],
      },
    ],
  };
};

/* ───────────── Planos y línea de fuga ───────────── */

const planoFuga = (): Diagrama => {
  const ang = 50;
  const F: Pt = [PX + D / Math.tan((ang * Math.PI) / 180), LH];
  const T: Pt = [PX - 40, Y0];
  /* pared vertical que contiene la recta TF */
  const pie = (t: number): Pt => [T[0] + t * (F[0] - T[0]), Y0 + t * (LH - Y0)];
  const alto = (t: number, z: number): Pt => { const p = pie(t); const k = (p[1] - LH) / H; return [p[0], p[1] - z * k]; };
  return {
    label: "Planos: traza y línea de fuga",
    pasos: [
      {
        texto: "Un plano tiene una **traza** (su intersección con el cuadro) y una **línea de fuga**: donde lo corta el plano paralelo por el ojo. Las rectas del plano fugan en su línea de fuga. El **geometral** tiene como línea de fuga la **L.H.**",
        items: [...marco(), poli([[40, Y0], [560, Y0], [560, LH + 2], [40, LH + 2]], "naranja", 0.05)],
      },
      {
        texto: "Un plano **vertical** tiene la traza perpendicular a la L.T. y, como línea de fuga, la **vertical** por el punto de fuga $F$ de su traza en el geometral.",
        items: [seg(T, F, TINTA, false, 2), pt(F, "F", RES, 6, -10), seg([F[0], LH - 120], [F[0], LH + 60], RES, "8 4", 2), txt([F[0] + 6, LH - 110], "línea de fuga", RES, 14, "start"), poli([pie(0), pie(0.6), alto(0.6, 110), alto(0, 110)], "verde", 0.15), seg(alto(0, 110), alto(0.6, 110), "verde", false, 1.8)],
      },
      {
        texto: "Las rectas horizontales de la pared fugan en $F$, sobre la L.H.; la arista superior también, porque es paralela a la traza. Si el plano es **paralelo al cuadro**, no tiene línea de fuga: sus figuras se ven sin deformar, solo reducidas.",
        items: [seg(alto(0, 110), F, AUX, true, 1.2)],
      },
    ],
  };
};

/* ───────────── Escalas ───────────── */

const escalas = (): Diagrama => {
  const A: Pt = [PX - 140, Y0];
  const Di: Pt = [PX - D, LH];
  const u = 40; // un metro en el cuadro
  const prof = [1, 2, 3, 4].map((m) => per(-140, m * u));
  const alturas = [1, 2, 3].map((m) => [A[0], Y0 - m * u] as Pt);
  return {
    label: "Escalas de anchuras, profundidades y alturas",
    pasos: [
      {
        texto: "**Escala de anchuras**: en la L.T. (en el cuadro) las medidas son reales. Se marca la unidad (aquí, un metro) a partir de $A$.",
        items: [...marco(), pt(A, "A", TINTA, -6, 18), ...[1, 2, 3, 4].map((m) => pt([A[0] + m * u, Y0], String(m), TINTA, -4, 18))],
      },
      {
        texto: "**Escala de profundidades**: la recta $AP$ es perpendicular al cuadro. Las rectas desde las divisiones de la L.T. al punto de distancia $D'$ son de 45°: cortan a $AP$ a **1, 2, 3… metros** de fondo.",
        items: [pt(Di, "D′", LH_C, -4, -10), seg(A, [PX, LH], RES, false, 2.2), ...[1, 2, 3, 4].map((m) => seg([A[0] + m * u, Y0], Di, AUX, false, 1.1)), ...prof.map((p, i) => pt(p, i === 0 || i === 3 ? `${i + 1} m` : "", RES, 10, i === 0 ? 14 : -4))],
      },
      {
        texto: "**Escala de alturas**: en el cuadro, sobre $A$, las alturas son reales; las rectas que van a $P$ (o a cualquier punto de la L.H.) las llevan **hacia el fondo** conservando su medida.",
        items: [seg(A, [A[0], Y0 - 3.4 * u], "verde", false, 2), ...alturas.map((p, i) => pt(p, `${i + 1}`, "verde", -14, 4)), ...alturas.map((p) => seg(p, [PX, LH], "verde", "8 4", 1.1)), seg(prof[2], per(-140, 3 * u, 3 * u), "verde", false, 2.6), pt(per(-140, 3 * u, 3 * u), "", "verde")],
      },
    ],
  };
};

/* ───────────── Embaldosado ───────────── */

const embaldosado = (): Diagrama => {
  const n = 6, l = 50;
  const x0 = -n * l / 2;
  const Dd: Pt = [PX + D, LH];
  const div = Array.from({ length: n + 1 }, (_, i) => [PX + x0 + i * l, Y0] as Pt);
  const filas = Array.from({ length: n + 1 }, (_, j) => j * l);
  const loseta = (i: number, j: number): Pt[] => [per(x0 + i * l, j * l), per(x0 + (i + 1) * l, j * l), per(x0 + (i + 1) * l, (j + 1) * l), per(x0 + i * l, (j + 1) * l)];
  return {
    label: "Embaldosado en perspectiva frontal",
    pasos: [
      {
        texto: "Suelo de baldosas cuadradas con un lado apoyado en la L.T. Se divide la L.T. en el ancho de las baldosas y se une cada división con $P$: son las juntas **perpendiculares al cuadro**.",
        items: [...marco(), pt(Dd, "D", LH_C, -4, -10), ...div.map((p) => seg(p, per(p[0] - PX, n * l), AUX, false, 1.1))],
      },
      {
        texto: "La **diagonal** del embaldosado, a 45°, fuga en el punto de distancia $D$. Corta a las juntas en los puntos por donde pasan las juntas **paralelas al cuadro**.",
        items: [seg(div[0], per(x0 + n * l, n * l), RES, false, 1.8), seg(per(x0 + n * l, n * l), Dd, RES, "8 4", 1.1)],
      },
      {
        texto: "Por esos cortes se trazan paralelas a la L.T.: queda la cuadrícula del suelo, que se va estrechando hacia el fondo.",
        items: [...filas.map((y) => seg(per(x0, y), per(x0 + n * l, y), AUX, false, 1.1)), ...Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => ((i + j) % 2 === 0 ? [poli(loseta(i, j), "naranja", 0.25)] : []))).flat(2)],
      },
    ],
  };
};

export const DIAGRAMAS_DT2_CONICO: Record<string, Diagrama> = {
  "d2-t15-recta-fuga": rectaFuga(),
  "d2-t15-plano-fuga": planoFuga(),
  "d2-t15-escalas": escalas(),
  "d2-t15-embaldosado": embaldosado(),
};

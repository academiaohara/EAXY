import { fl, lin, poli, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Tema 20 (ampliación: historia y fundamentos geométricos). Lo histórico y las proporciones siguen el tema 19 del libro
 * («Arte y dibujo técnico», págs. 184-205); Pitágoras, los lugares geométricos y el arco capaz, la teoría habitual.
 * Lápices: construcciones finas; resultados en grueso.
 */

const TINTA: Color = "blanco";
const G = 3.2;
const F = 1.3;
const fina = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, false, F);
const gruesa = (a: Pt, b: Pt, c: Color = TINTA): Item => seg(a, b, c, false, G);
const eje = (a: Pt, b: Pt): Item => seg(a, b, "gris", "14 4 2 4", F);
const circulo = (c: Pt, r: number, col: Color = TINTA, w = G, f = 0): Item => ({ t: "circ", c, r, col, f, w });
const arcoPts = (c: Pt, r: number, a0: number, a1: number, n = 32): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    return [c[0] + r * Math.cos(a), c[1] - r * Math.sin(a)] as Pt;
  });
const en = (c: Pt, r: number, deg: number): Pt => [c[0] + r * Math.cos((deg * Math.PI) / 180), c[1] - r * Math.sin((deg * Math.PI) / 180)];
const ang = (a: Pt, b: Pt) => (Math.atan2(-(b[1] - a[1]), b[0] - a[0]) * 180) / Math.PI;
/** Arco pequeño que marca el ángulo en v entre las direcciones hacia a y hacia b. */
function marcaAngulo(v: Pt, a: Pt, b: Pt, r: number, c: Color, s?: string): Item[] {
  let a0 = ang(v, a);
  let a1 = ang(v, b);
  if (a1 < a0) [a0, a1] = [a1, a0];
  if (a1 - a0 > 180) [a0, a1] = [a1, a0 + 360];
  const m = en(v, r + 14, (a0 + a1) / 2);
  return [lin(arcoPts(v, r, a0, a1, 16), c, false, F), ...(s ? [txt([m[0], m[1] + 5], s, c, 15)] : [])];
}

/* ───────────── 1. Historia y campos del dibujo técnico ───────────── */

const historia = (): Diagrama => {
  const Y = 290;
  const X = [70, 190, 310, 430, 550];
  const hito = (i: number, era: string, quien: string, c: Color): Item[] => [fina([X[i]!, Y - 6], [X[i]!, Y + 6], TINTA), txt([X[i]!, Y + 26], era, c, 15), txt([X[i]!, Y + 46], quien, "gris", 12)];
  const cx = (i: number) => X[i]!;
  return {
    label: "El dibujo técnico a lo largo de la historia: de las primeras herramientas al CAD",
    pasos: [
      {
        texto: "Desde la **Prehistoria** el ser humano diseña: un **hacha de piedra** ya tiene forma pensada para su función. Las vasijas **íberas** y romanas muestran **simetría** y proporción entre sus partes.",
        base: [fina([30, Y], [590, Y], TINTA)],
        items: [lin([...arcoPts([cx(0), 190], 22, 0, 180, 12), [cx(0), 250], [cx(0) + 22, 190]], TINTA, false, G), ...hito(0, "Prehistoria", "herramientas", "azul"),
          lin([[cx(1) - 18, 250], [cx(1) - 26, 215], [cx(1) - 14, 180], [cx(1) - 20, 160], [cx(1) + 20, 160], [cx(1) + 14, 180], [cx(1) + 26, 215], [cx(1) + 18, 250], [cx(1) - 18, 250]], TINTA, false, G), eje([cx(1), 150], [cx(1), 260]), ...hito(1, "Edad Antigua", "simetría", "azul")],
      },
      {
        texto: "Los geómetras **griegos** (Tales, Pitágoras, Euclides) convierten las recetas de medida en **propiedades demostradas**. Vitruvio estudia las **proporciones** del cuerpo, que Leonardo dibuja inscrito en el círculo y el cuadrado.",
        items: [circulo([cx(2), 200], 46), poli([[cx(2) - 40, 160], [cx(2) + 40, 160], [cx(2) + 40, 240], [cx(2) - 40, 240]], TINTA, 0), ...hito(2, "Grecia", "geometría", "naranja")],
      },
      {
        texto: "En el **Renacimiento** (siglo XV) Brunelleschi y Alberti formulan la **perspectiva cónica**: las paralelas que se alejan concurren en un punto de fuga. Pintores como Masaccio la llevan al arte.",
        items: [fina([cx(3) - 50, 180], [cx(3) + 50, 180], "naranja"), ...[-50, -25, 0, 25, 50].map((d) => fina([cx(3) + d * 1.4, 255], [cx(3), 180], "azul")), gruesa([cx(3) - 70, 255], [cx(3) + 70, 255]), ...hito(3, "Renacimiento", "perspectiva", "naranja")],
      },
      {
        texto: "En el siglo **XVIII**, **Gaspard Monge** sistematiza la **geometría descriptiva**: con dos proyecciones (el sistema diédrico) un objeto queda definido sin ambigüedad. Es la base del dibujo de taller.",
        items: [fina([cx(4) - 50, 205], [cx(4) + 50, 205], TINTA), poli([[cx(4) - 30, 160], [cx(4) + 30, 160], [cx(4) + 30, 195], [cx(4) - 30, 195]], "azul", 0.15), poli([[cx(4) - 30, 215], [cx(4) + 30, 215], [cx(4) + 30, 250], [cx(4) - 30, 250]], "naranja", 0.15), ...hito(4, "Siglo XVIII", "Monge", "verde")],
      },
      {
        texto: "La **industrialización** necesita piezas **intercambiables**: llegan las **normas** (siglos XIX y XX). Hoy el dibujo se hace con **CAD**, pero el lenguaje es el mismo: vistas, escalas, cotas y símbolos normalizados.",
        items: [txt([310, 95], "Industria y normalización  →  CAD", "verde", 18)],
      },
    ],
  };
};

const campos = (): Diagrama => ({
  label: "Campos del dibujo técnico: arquitectura, mecánica, electricidad y topografía",
  pasos: [
    {
      texto: "En **arquitectura**, la **planta** organiza los espacios a escalas como 1:50 o 1:100: muros, huecos y puertas.",
      items: [poli([[40, 40], [270, 40], [270, 170], [40, 170]], TINTA, 0, false), gruesa([150, 40], [150, 120]), gruesa([40, 40], [270, 40]), lin(arcoPts([150, 170], 40, 90, 180, 12), TINTA, false, F), txt([155, 195], "arquitectura", "azul", 16)],
    },
    {
      texto: "En **mecánica**, el plano de una pieza lleva **cotas** y **tolerancias**: unas décimas pueden decidir si encaja.",
      items: [poli([[340, 70], [540, 70], [540, 140], [340, 140]], TINTA, 0.06), circulo([440, 105], 18), fina([340, 145], [340, 172]), fina([540, 145], [540, 172]), fl([440, 166], [340, 166], "gris", F), fl([440, 166], [540, 166], "gris", F), txt([440, 160], "100 ±0,1", TINTA, 14), txt([440, 195], "mecánica", "azul", 16)],
    },
    {
      texto: "En **electricidad**, el **esquema** prioriza las **conexiones**: importa cómo funciona el circuito, no su forma real.",
      items: [lin([[60, 230], [250, 230], [250, 320], [60, 320], [60, 230]], TINTA, false, 2), seg([120, 216], [120, 244], TINTA, false, 2.4), seg([130, 222], [130, 238], TINTA, false, 4.6), circulo([190, 320], 14, TINTA, 2.4), seg([180, 310], [200, 330], TINTA, false, 2), seg([200, 310], [180, 330], TINTA, false, 2), txt([155, 352], "electricidad", "azul", 16)],
    },
    {
      texto: "En **topografía**, el mapa usa **curvas de nivel** para representar el relieve sobre el papel (el sistema de planos acotados).",
      items: [...[60, 44, 28, 14].map((r, i) => lin(Array.from({ length: 33 }, (_, k) => { const a = (k / 32) * 2 * Math.PI; const rr = r * (1 + 0.12 * Math.sin(3 * a + i)); return [440 + rr * 1.5 * Math.cos(a), 278 + rr * Math.sin(a)] as Pt; }), "verde", false, i === 0 ? 2 : 1.4)), txt([440, 352], "topografía", "azul", 16)],
    },
  ],
});

/* ───────────── 2. Arte y geometría ───────────── */

const PHI = (1 + Math.sqrt(5)) / 2;
const proporciones = (): Diagrama => {
  const pent = (c: Pt, r: number) => [0, 1, 2, 3, 4].map((k) => en(c, r, 90 + 72 * k));
  const P5 = pent([300, 190], 120);
  return {
    label: "Proporciones del arte y la arquitectura: rectángulo áureo, pentágono estrellado, triángulo de Pitágoras y rectángulo √2 (tema 19 del libro)",
    pasos: [
      {
        solo: true,
        texto: "Desde la Antigüedad se buscan proporciones **armónicas**. La más célebre es la **sección áurea**, $\\varphi = \\tfrac{1+\\sqrt5}{2} \\approx 1{,}618$ (la «divina proporción» del Renacimiento): en el **rectángulo áureo**, el lado mayor es $\\varphi$ veces el menor, y al quitarle un cuadrado queda otro rectángulo áureo.",
        items: [poli([[150, 110], [150 + 150 * PHI, 110], [150 + 150 * PHI, 260], [150, 260]], "naranja", 0.1), gruesa([300, 110], [300, 260], "naranja"), pt([225, 260], undefined, "naranja"), fina([225, 260], [300, 110], "naranja"), lin(arcoPts([225, 260], 75 * Math.sqrt(5), 0, (Math.atan2(150, 75) * 180) / Math.PI, 20), "naranja", false, F),
          txt([225, 290], "m", "gris", 16), txt([150 + 75 * PHI, 95], "M = φ · m", "naranja", 16)],
      },
      {
        solo: true,
        texto: "El **pentágono estrellado** está lleno de secciones áureas: cada diagonal corta a otra en la proporción $\\varphi$. Fue el símbolo de los pitagóricos.",
        items: [poli(P5, "gris", 0.04), lin([P5[0]!, P5[2]!, P5[4]!, P5[1]!, P5[3]!, P5[0]!], "naranja", false, G), circulo([300, 190], 120, "gris", F)],
      },
      {
        solo: true,
        texto: "El **triángulo de Pitágoras**, de lados **3, 4 y 5**, es rectángulo: con una cuerda de doce nudos los constructores trazaban ángulos rectos. Inscrito en un círculo, su hipotenusa es un diámetro.",
        items: [...[0, 1, 2, 3, 4].map((i) => fina([180 + i * 60, 280], [180 + i * 60, 100])), ...[0, 1, 2, 3].map((j) => fina([180, 280 - j * 60], [420, 280 - j * 60])), poli([[180, 280], [420, 280], [180, 100]], "azul", 0.12), lin([[180, 280], [420, 280], [180, 100], [180, 280]], "azul", false, G), circulo([300, 190], 150, "gris", F),
          txt([300, 302], "4", "azul", 17), txt([162, 195], "3", "azul", 17), txt([316, 180], "5", "azul", 17)],
      },
      {
        solo: true,
        texto: "El **rectángulo $\\sqrt2$**, cuyo lado mayor es la diagonal del cuadrado del lado menor, es el de los **formatos** de papel: al partirlo por la mitad sale otro igual. El triángulo equilátero y el **hexágono** regular guiaron muchas construcciones góticas.",
        items: [poli([[110, 120], [230, 120], [230, 120 + 120 * Math.SQRT2], [110, 120 + 120 * Math.SQRT2]], "verde", 0.1), fina([110, 120], [230, 240], "verde"), lin(arcoPts([110, 120], 120 * Math.SQRT2, 270, 315, 12), "verde", false, F), fina([110, 240], [230, 240], "verde"), txt([170, 312], "1 : √2", "verde", 17),
          circulo([430, 210], 90, "gris", F), lin([...[0, 1, 2, 3, 4, 5].map((k) => en([430, 210], 90, 90 + 60 * k)), en([430, 210], 90, 90)], "azul", false, G), lin([en([430, 210], 90, 90), en([430, 210], 90, 210), en([430, 210], 90, 330), en([430, 210], 90, 90)], "naranja", false, F), lin([en([430, 210], 90, 30), en([430, 210], 90, 150), en([430, 210], 90, 270), en([430, 210], 90, 30)], "naranja", false, F)],
      },
    ],
  };
};

const pitagoras = (): Diagrama => {
  const u = 26;
  const A: Pt = [250, 250];
  const B: Pt = [250 + 4 * u, 250];
  const C: Pt = [250, 250 - 3 * u];
  const cuadrado = (p: Pt, q: Pt): Pt[] => {
    const d: Pt = [q[0] - p[0], q[1] - p[1]];
    const n: Pt = [-d[1], d[0]];
    return [p, q, [q[0] + n[0], q[1] + n[1]], [p[0] + n[0], p[1] + n[1]]];
  };
  const SA = cuadrado(A, B); // hacia abajo (b = 4)
  const SB = cuadrado(C, A); // hacia la izquierda (a = 3)
  const SC = cuadrado(B, C); // hacia fuera de la hipotenusa (c = 5)
  const rejilla = (sq: Pt[], n: number): Item[] => {
    const [p, q, , s] = sq as [Pt, Pt, Pt, Pt];
    const out: Item[] = [];
    for (let i = 1; i < n; i += 1) {
      const t = i / n;
      out.push(fina([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])], [s[0] + t * (q[0] - p[0]), s[1] + t * (q[1] - p[1])]), fina([p[0] + t * (s[0] - p[0]), p[1] + t * (s[1] - p[1])], [q[0] + t * (s[0] - p[0]), q[1] + t * (s[1] - p[1])]));
    }
    return out;
  };
  return {
    label: "El teorema de Pitágoras como igualdad de áreas y la cuerda de doce nudos",
    pasos: [
      {
        texto: "En un triángulo **rectángulo**, sobre cada lado se construye un **cuadrado**. Los de los catetos tienen áreas $a^2$ y $b^2$; el de la hipotenusa, $c^2$.",
        items: [poli([A, B, C], TINTA, 0.1), poli(SA, "naranja", 0.15), poli(SB, "morado", 0.15), poli(SC, "verde", 0.15), txt([A[0] + 2 * u, A[1] + 2 * u + 6], "b²", "naranja", 18), txt([A[0] - 1.5 * u, A[1] - 1.5 * u + 6], "a²", "morado", 18), txt([(B[0] + C[0]) / 2 + 1.5 * u, (B[1] + C[1]) / 2 - 2 * u + 6], "c²", "verde", 18)],
      },
      {
        texto: "Con catetos 3 y 4, los cuadrados tienen **9** y **16** cuadraditos, y el de la hipotenusa, **25**: $a^2 + b^2 = c^2$. Comprobarlo en un caso no es demostrarlo; la demostración de Euclides vale para **todo** triángulo rectángulo.",
        items: [...rejilla(SA, 4), ...rejilla(SB, 3), ...rejilla(SC, 5), txt([470, 120], "9 + 16 = 25", "azul", 19)],
      },
      {
        texto: "Los constructores egipcios trazaban el ángulo recto con una **cuerda de doce nudos** igualmente espaciados: tensada en un triángulo de lados 3, 4 y 5, el ángulo opuesto al lado 5 es **recto**.",
        items: [...[0, 1, 2, 3].map((k) => pt([A[0] + k * u, A[1]], undefined, "rojo")), ...[1, 2, 3].map((k) => pt([A[0], A[1] - k * u], undefined, "rojo")), ...[1, 2, 3, 4].map((k) => pt([B[0] + (k / 5) * (C[0] - B[0]), B[1] + (k / 5) * (C[1] - B[1])], undefined, "rojo")), poli([[A[0], A[1] - 14], [A[0] + 14, A[1] - 14], [A[0] + 14, A[1]]], "rojo", 0, false)],
      },
    ],
  };
};

/* ───────────── 3. Lugares geométricos ───────────── */

const lugares = (): Diagrama => ({
  label: "Lugares geométricos: circunferencia, mediatriz, bisectriz y paralelas",
  pasos: [
    {
      texto: "Un **lugar geométrico** es el conjunto de **todos** los puntos que cumplen una condición. Los que están a una distancia $r$ de un punto $O$ forman la **circunferencia** de centro $O$ y radio $r$.",
      items: [circulo([150, 100], 60, "azul"), pt([150, 100], "O", TINTA, -12, -6), ...[30, 140, 250].map((a) => fina([150, 100], en([150, 100], 60, a), "naranja")), txt([150, 185], "circunferencia", "azul", 15)],
    },
    {
      texto: "Los puntos que **equidistan** de dos puntos $A$ y $B$ forman la **mediatriz** de $AB$: la perpendicular por su punto medio.",
      items: [pt([370, 120], "A", TINTA, -12, 6), pt([510, 120], "B", TINTA, 12, 6), gruesa([440, 40], [440, 180], "azul"), pt([440, 70], "P", "naranja", 12, -6), fina([440, 70], [370, 120], "naranja"), fina([440, 70], [510, 120], "naranja"), txt([440, 205], "mediatriz", "azul", 15)],
    },
    {
      texto: "Los puntos que equidistan de los dos **lados de un ángulo** forman su **bisectriz**: la recta que lo divide en dos ángulos iguales.",
      items: [gruesa([60, 330], [260, 330]), gruesa([60, 330], en([60, 330], 210, 40)), gruesa([60, 330], en([60, 330], 220, 20), "azul"), pt(en([60, 330], 150, 20), "P", "naranja", 10, -8), fina(en([60, 330], 150, 20), [en([60, 330], 150, 20)[0], 330], "naranja"), txt([160, 355], "bisectriz", "azul", 15)],
    },
    {
      texto: "Los puntos que están a una distancia $d$ de una **recta** forman dos **paralelas** a ella, una a cada lado. Para resolver un problema, cada condición se traduce en un lugar y la solución está en sus **cortes**.",
      items: [gruesa([330, 280], [550, 280]), gruesa([330, 240], [550, 240], "azul"), gruesa([330, 320], [550, 320], "azul"), fl([440, 280], [440, 242], "naranja", F), txt([452, 264], "d", "naranja", 15, "start"), txt([440, 355], "paralelas", "azul", 15)],
    },
  ],
});

const interseccion = (): Diagrama => {
  const A: Pt = [180, 180];
  const B: Pt = [330, 80];
  const C: Pt = [430, 300];
  const r = 130;
  const M: Pt = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
  const d: Pt = [C[0] - B[0], C[1] - B[1]];
  const n: Pt = [-d[1], d[0]];
  const ln = Math.hypot(n[0], n[1]);
  const u: Pt = [n[0] / ln, n[1] / ln];
  /* cortes de la mediatriz (M + t·u) con la circunferencia de centro A y radio r */
  const w: Pt = [M[0] - A[0], M[1] - A[1]];
  const bq = w[0] * u[0] + w[1] * u[1];
  const cq = w[0] * w[0] + w[1] * w[1] - r * r;
  const disc = Math.sqrt(bq * bq - cq);
  const S1: Pt = [M[0] + (-bq + disc) * u[0], M[1] + (-bq + disc) * u[1]];
  const S2: Pt = [M[0] + (-bq - disc) * u[0], M[1] + (-bq - disc) * u[1]];
  return {
    label: "Dos condiciones, dos lugares geométricos: la solución está en sus cortes",
    pasos: [
      {
        texto: "Una antena debe quedar a **5 km** del pueblo $A$ y a la **misma distancia** de los pueblos $B$ y $C$. Primera condición: los puntos a 5 km de $A$ forman una **circunferencia** de centro $A$.",
        items: [pt(A, "A", TINTA, -14, 6), pt(B, "B", TINTA, 12, -6), pt(C, "C", TINTA, 12, 8), circulo(A, r, "azul", 2.4)],
      },
      {
        texto: "Segunda condición: los puntos que equidistan de $B$ y $C$ forman la **mediatriz** de $BC$.",
        items: [fina(B, C, "gris"), gruesa([M[0] - 200 * u[0], M[1] - 200 * u[1]], [M[0] + 230 * u[0], M[1] + 230 * u[1]], "naranja")],
      },
      {
        texto: "Las posiciones que cumplen **las dos** condiciones son los **cortes** de los dos lugares: aquí hay **dos** soluciones, $S_1$ y $S_2$, y haría falta otro dato para elegir. Si los lugares solo se tocaran habría una, y si no se cortaran, ninguna.",
        items: [pt(S1, "S₁", "rojo", 14, -6), pt(S2, "S₂", "rojo", 14, 12)],
      },
    ],
  };
};

/* ───────────── 4. El arco capaz ───────────── */

const arcoCapaz = (): Diagrama => {
  const A: Pt = [200, 260];
  const B: Pt = [400, 260];
  const alfa = 60;
  const R = (B[0] - A[0]) / (2 * Math.sin((alfa * Math.PI) / 180));
  const O: Pt = [300, 260 - Math.sqrt(R * R - 100 * 100)];
  const a0 = ang(O, B);
  const a1 = ang(O, A) + 360; // el arco mayor, por encima de AB
  const P = (deg: number) => en(O, R, deg);
  const Ps = [60, 90, 125].map(P);
  const T = en(A, 120, -alfa); // tangente en A, por debajo de AB
  return {
    label: "El arco capaz: lugar de los puntos desde los que se ve un segmento bajo el mismo ángulo",
    pasos: [
      {
        texto: "Desde un punto $P$, las visuales a los extremos de un segmento $AB$ forman un ángulo $\\alpha$. El **arco capaz** de $\\alpha$ sobre $AB$ es el lugar de **todos** los puntos desde los que $AB$ se ve bajo ese mismo ángulo.",
        base: [gruesa(A, B), pt(A, "A", TINTA, -14, 14), pt(B, "B", TINTA, 14, 14), lin(arcoPts(O, R, a0, a1), "azul", false, G)],
        dura: 2,
        items: [...Ps.flatMap((p, i) => [fina(p, A, "naranja"), fina(p, B, "naranja"), pt(p, `P${["₁", "₂", "₃"][i]}`, "naranja", 0, -14), ...marcaAngulo(p, A, B, 22, "naranja", i === 1 ? "60°" : undefined)])],
      },
      {
        texto: "Fuera del arco el ángulo **cambia**: desde un punto interior a la circunferencia se ve mayor, y desde uno exterior, menor. Solo los puntos del arco lo ven exactamente bajo $\\alpha$.",
        items: [pt([300, 190], "Q", "rojo", 12, -6), fina([300, 190], A, "rojo"), fina([300, 190], B, "rojo"), ...marcaAngulo([300, 190], A, B, 18, "rojo", "> 60°")],
        dura: 1,
      },
      {
        texto: "**Construcción**: el centro $O$ equidista de $A$ y $B$, así que está en la **mediatriz** de $AB$. Por $A$ se traza la recta que forma $\\alpha$ con $AB$ hacia abajo (la **tangente** en $A$) y su **perpendicular** por $A$: corta a la mediatriz en $O$. Con centro $O$ y radio $OA$ se traza el arco.",
        items: [fina([300, 60], [300, 320], "azul"), fina(A, T, "verde"), ...marcaAngulo(A, B, T, 30, "verde", "60°"), fina(A, en(A, 220, 90 - alfa), "verde"), pt(O, "O", "verde", 14, -4), fina(O, A, "verde")],
      },
      {
        texto: "Con $\\alpha = 90°$ el centro es el **punto medio** de $AB$ y el arco capaz es la **semicircunferencia** de diámetro $AB$: es la propiedad que se atribuye a **Tales**. El radio, en general, es $R = \\dfrac{AB}{2\\,\\operatorname{sen}\\alpha}$.",
        items: [lin(arcoPts([300, 260], 100, 0, 180), "morado", true, 1.8), txt([300, 145], "α = 90°", "morado", 16)],
      },
    ],
  };
};

export const DIAGRAMAS_HISTORIA: Record<string, Diagrama> = {
  "d20-historia": historia(),
  "d20-campos": campos(),
  "d20-proporciones": proporciones(),
  "d20-pitagoras": pitagoras(),
  "d20-lugares": lugares(),
  "d20-interseccion": interseccion(),
  "d20-arco-capaz": arcoCapaz(),
};

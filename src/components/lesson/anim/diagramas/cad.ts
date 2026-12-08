import { fl, lin, poli, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Tema 22 (ampliación: sistemas CAD). No tiene capítulo en el libro: sigue la teoría habitual de Bachillerato
 * (dibujo vectorial y coordenadas, curvas de Bézier y transformaciones, modelado 3D, diseño paramétrico).
 * Lápices: construcciones y ayudas finas; los elementos dibujados, en grueso.
 */

const TINTA: Color = "blanco";
const G = 3.2;
const F = 1.3;
const fina = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, false, F);
const gruesa = (a: Pt, b: Pt, c: Color = TINTA): Item => seg(a, b, c, false, G);
const circulo = (c: Pt, r: number, col: Color = TINTA, w = G, f = 0): Item => ({ t: "circ", c, r, col, f, w });
const caja = (x: number, y: number, w: number, h: number, titulo: string, sub: string, c: Color): Item[] => [
  poli([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], c, 0.1), txt([x + w / 2, y + h / 2 - 2], titulo, c, 17), txt([x + w / 2, y + h / 2 + 18], sub, "gris", 13),
];

/* ───────────── 1. Dibujo vectorial y coordenadas ───────────── */

const vectorial = (): Diagrama => {
  const pix: Item[] = [];
  const c: Pt = [160, 190];
  const s = 14;
  for (let i = -6; i <= 6; i += 1) {
    for (let j = -6; j <= 6; j += 1) {
      const d = Math.hypot(i, j);
      if (Math.abs(d - 4.6) < 0.7) pix.push(poli([[c[0] + i * s - s / 2, c[1] + j * s - s / 2], [c[0] + i * s + s / 2, c[1] + j * s - s / 2], [c[0] + i * s + s / 2, c[1] + j * s + s / 2], [c[0] + i * s - s / 2, c[1] + j * s + s / 2]], TINTA, 0.85, false));
    }
  }
  return {
    label: "Imagen vectorial frente a mapa de bits, y capas",
    pasos: [
      {
        texto: "**CAD** (*Computer Aided Design*) es el diseño asistido por ordenador. Una imagen de **mapa de bits** guarda **píxeles**: al ampliarla, la circunferencia se ve escalonada.",
        items: [...pix, txt([160, 310], "mapa de bits", "naranja", 16)],
      },
      {
        texto: "Una imagen **vectorial** guarda cada elemento con su **geometría**: esta circunferencia es solo «centro (x, y) y radio r». Se amplía **sin perder calidad**, se **mide** con precisión y se edita elemento a elemento. Es el formato de los planos técnicos.",
        items: [circulo([440, 190], 66), pt([440, 190], "C", "azul", 12, -8), fina([440, 190], [506, 190], "azul"), txt([473, 182], "r", "azul", 15), txt([440, 310], "vectorial", "azul", 16)],
      },
      {
        texto: "El dibujo se organiza en **capas** (contornos, ejes, cotas…) que se muestran, ocultan o bloquean por separado, cada una con su tipo y grosor de línea normalizados.",
        items: [...caja(30, 30, 150, 50, "contornos", "continua gruesa", "azul"), ...caja(225, 30, 150, 50, "ejes", "trazo y punto", "verde"), ...caja(420, 30, 150, 50, "cotas", "continua fina", "naranja")],
      },
    ],
  };
};

/** Rejilla de coordenadas: origen en (O[0], O[1]) y u píxeles por unidad. */
const O: Pt = [90, 320];
const U = 24;
const xy = (x: number, y: number): Pt => [O[0] + x * U, O[1] - y * U];

const coordenadas = (): Diagrama => {
  const rejilla: Item[] = [];
  for (let i = 0; i <= 18; i += 1) rejilla.push(seg(xy(i, 0), xy(i, 11), "cuadricula", false, 1));
  for (let j = 0; j <= 11; j += 1) rejilla.push(seg(xy(0, j), xy(18, j), "cuadricula", false, 1));
  const A = xy(4, 3);
  const B = xy(12, 9);
  return {
    label: "Coordenadas absolutas, relativas y polares en CAD",
    pasos: [
      {
        texto: "Los puntos se introducen con **coordenadas**, no «a ojo». En **absolutas** se dan respecto del **origen**: $A(4, 3)$ y $B(12, 9)$.",
        base: [...rejilla, fl(O, xy(19, 0), TINTA, 2), fl(O, xy(0, 12), TINTA, 2), txt([O[0] - 10, O[1] + 18], "0", TINTA, 15), txt(xy(19.3, 0.3), "X", TINTA, 15, "start"), txt(xy(0.3, 12.2), "Y", TINTA, 15, "start")],
        items: [pt(A, "A(4, 3)", "azul", 6, 24), pt(B, "B(12, 9)", "azul", 0, -14), fina([A[0], O[1]], A, "azul"), fina([O[0], A[1]], A, "azul"), fina([B[0], O[1]], B, "azul"), fina([O[0], B[1]], B, "azul")],
        dura: 1,
      },
      {
        texto: "En **relativas** se dan respecto del **último punto**: desde $A$, el punto $B$ está a $@8, 6$ (8 a la derecha y 6 hacia arriba).",
        items: [pt(A, "A", "azul", -12, 6), pt(B, "B", "azul", 12, -8), fl(A, [B[0], A[1]], "naranja", 2), fl([B[0], A[1]], B, "naranja", 2), txt([(A[0] + B[0]) / 2, A[1] + 20], "+8", "naranja", 16), txt([B[0] + 22, (A[1] + B[1]) / 2], "+6", "naranja", 16)],
        dura: 1,
      },
      {
        texto: "En **polares** se dan una **distancia** y un **ángulo** desde el último punto: $B$ está a $@10 < 36{,}87°$, porque $\\sqrt{8^2 + 6^2} = 10$. El mismo punto se puede escribir de **tres** maneras.",
        items: [pt(A, "A", "azul", -12, 6), pt(B, "B", "azul", 12, -8), gruesa(A, B, "verde"), fina(A, [A[0] + 120, A[1]], "verde"), lin(Array.from({ length: 13 }, (_, k) => { const a = (k / 12) * 36.87 * (Math.PI / 180); return [A[0] + 60 * Math.cos(a), A[1] - 60 * Math.sin(a)] as Pt; }), "verde", false, F), txt([A[0] + 78, A[1] - 14], "36,87°", "verde", 14, "start"), txt([(A[0] + B[0]) / 2 - 16, (A[1] + B[1]) / 2 - 8], "10", "verde", 16)],
      },
    ],
  };
};

const referencias = (): Diagrama => {
  const L1: [Pt, Pt] = [[80, 260], [300, 120]];
  const C: Pt = [440, 190];
  const r = 70;
  const marca = (p: Pt, forma: "cuadrado" | "triangulo" | "circulo" | "x", c: Color): Item => {
    const k = 8;
    if (forma === "cuadrado") return poli([[p[0] - k, p[1] - k], [p[0] + k, p[1] - k], [p[0] + k, p[1] + k], [p[0] - k, p[1] + k]], c, 0, false);
    if (forma === "triangulo") return poli([[p[0], p[1] - k], [p[0] + k, p[1] + k], [p[0] - k, p[1] + k]], c, 0, false);
    if (forma === "circulo") return circulo(p, k, c, 2);
    return lin([[p[0] - k, p[1] - k], [p[0] + k, p[1] + k], p, [p[0] + k, p[1] - k], [p[0] - k, p[1] + k]], c, false, 2);
  };
  const M: Pt = [(L1[0][0] + L1[1][0]) / 2, (L1[0][1] + L1[1][1]) / 2];
  return {
    label: "Referencias a objetos: extremo, punto medio, centro, intersección y tangente",
    pasos: [
      {
        texto: "Las **referencias a objetos** enganchan el cursor a puntos exactos de lo ya dibujado: el **extremo** de una línea (□) y su **punto medio** (△).",
        items: [gruesa(L1[0], L1[1]), marca(L1[1], "cuadrado", "azul"), marca(M, "triangulo", "verde"), txt([L1[1][0] + 14, L1[1][1] - 8], "extremo", "azul", 14, "start"), txt([M[0] + 14, M[1] + 14], "punto medio", "verde", 14, "start")],
      },
      {
        texto: "El **centro** de un círculo o un arco (○), la **intersección** de dos elementos (✕) y el punto de **tangencia** desde un punto dado: así se dibuja con **precisión numérica**, sin errores de cálculo.",
        items: [circulo(C, r), marca(C, "circulo", "naranja"), txt([C[0] + 14, C[1] + 4], "centro", "naranja", 14, "start"),
          /* corte de la recta (340,120)-(560,260) con la circunferencia: t = 0,2 */
          gruesa([340, 120], [560, 260]), marca([384, 148], "x", "rojo"), txt([372, 176], "intersección", "rojo", 14, "end")],
      },
    ],
  };
};

/* ───────────── 2. Curvas de Bézier y transformaciones ───────────── */

const bez = (p: Pt[], t: number): Pt => {
  let q = p;
  while (q.length > 1) q = q.slice(1).map((b, i) => [q[i]![0] + t * (b[0] - q[i]![0]), q[i]![1] + t * (b[1] - q[i]![1])] as Pt);
  return q[0]!;
};
const medio = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

const bezier = (): Diagrama => {
  const P: Pt[] = [[90, 290], [170, 80], [430, 80], [510, 290]];
  const curva = Array.from({ length: 41 }, (_, i) => bez(P, i / 40));
  const Q = [medio(P[0]!, P[1]!), medio(P[1]!, P[2]!), medio(P[2]!, P[3]!)];
  const R = [medio(Q[0]!, Q[1]!), medio(Q[1]!, Q[2]!)];
  const S = medio(R[0]!, R[1]!);
  return {
    label: "Curva de Bézier cúbica: nodos, manejadores y construcción por puntos medios (De Casteljau)",
    pasos: [
      {
        texto: "Para formas **libres** (carrocerías, letras, logotipos) se usan las **curvas de Bézier**. Una cúbica se define con **cuatro puntos**: dos **nodos** ($P_0$ y $P_3$), por los que pasa, y dos **manejadores** ($P_1$ y $P_2$), que la atraen sin tocarla.",
        items: [lin(P, "gris", true, F), ...P.map((p, i) => pt(p, `P${["₀", "₁", "₂", "₃"][i]}`, i === 0 || i === 3 ? TINTA : "naranja", i < 2 ? -14 : 14, -10)), lin(curva, "azul", false, G)],
      },
      {
        texto: "Un punto de la curva se construye con **puntos medios** (algoritmo de **De Casteljau**): los medios de los tres tramos del polígono de control, los medios de los dos segmentos que los unen, y el medio de ese último segmento. Ese punto $S$ está en la curva.",
        items: [...Q.map((q) => pt(q, undefined, "verde")), fina(Q[0]!, Q[1]!, "verde"), fina(Q[1]!, Q[2]!, "verde"), ...R.map((q) => pt(q, undefined, "morado")), fina(R[0]!, R[1]!, "morado"), pt(S, "S", "rojo", 0, 22)],
      },
      {
        texto: "La recta $R_0R_1$ es **tangente** a la curva en $S$. La curva siempre queda **dentro** del polígono de control, y la tangente en cada nodo va hacia su manejador: por eso dos curvas se **encadenan** sin quiebro si los manejadores del empalme están alineados.",
        items: [seg([R[0]![0] - 60, R[0]![1]], [R[1]![0] + 60, R[1]![1]], "rojo", false, 1.6)],
      },
    ],
  };
};

const transformaciones = (): Diagrama => {
  const T: Pt[] = [[0, 0], [3, 0], [0, 2]];
  const OT: Pt = [300, 200];
  const u = 30;
  const w = (p: Pt): Pt => [OT[0] + p[0] * u, OT[1] - p[1] * u];
  const fig = (pts: Pt[], c: Color, f = 0.18): Item => poli(pts.map(w), c, f);
  const ejes: Item[] = [fl([OT[0] - 7 * u, OT[1]], [OT[0] + 7.5 * u, OT[1]], "gris", 1.4), fl([OT[0], OT[1] + 5 * u], [OT[0], OT[1] - 5.5 * u], "gris", 1.4)];
  const rot = (p: Pt, deg: number): Pt => { const a = (deg * Math.PI) / 180; return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]; };
  return {
    label: "Transformaciones en 2D: traslación, giro, escala y simetría",
    pasos: [
      {
        texto: "**Traslación**: se suma un vector a todas las coordenadas, $(x, y) \\to (x + 3,\\ y + 2)$. La figura no cambia de forma ni de tamaño.",
        base: [...ejes, fig(T, TINTA, 0.25)],
        items: [fig(T.map(([x, y]) => [x + 3, y + 2] as Pt), "azul"), fl(w([0, 0]), w([3, 2]), "azul", 1.6)],
        dura: 1,
      },
      {
        texto: "**Giro** de $\\alpha$ alrededor del origen: $x' = x\\cos\\alpha - y\\,\\operatorname{sen}\\alpha$, $y' = x\\,\\operatorname{sen}\\alpha + y\\cos\\alpha$. Aquí, 90°.",
        items: [fig(T.map((p) => rot(p, 90)), "verde")],
        dura: 1,
      },
      {
        texto: "**Escala** de factor $k$: se multiplican las coordenadas por $k$. Con $k = 2$ la figura duplica sus lados y cuadruplica su área.",
        items: [fig(T.map(([x, y]) => [2 * x, 2 * y] as Pt), "naranja", 0.1)],
        dura: 1,
      },
      {
        texto: "**Simetría** respecto del eje Y: $(x, y) \\to (-x, y)$. Al combinar transformaciones importa el **orden**: girar y trasladar no da lo mismo que trasladar y girar.",
        items: [fig(T.map(([x, y]) => [-x, y] as Pt), "morado")],
      },
    ],
  };
};

/* ───────────── 3. Modelado 3D ───────────── */

/** Caballera sencilla: x a la derecha, y hacia arriba, z hacia el fondo. */
const P3 = (o: Pt) => (x: number, y: number, z: number): Pt => [o[0] + x + 0.5 * z, o[1] - y - 0.32 * z];
function cajaSolida(P: (x: number, y: number, z: number) => Pt, a: number, h: number, b: number, c: Color): Item[] {
  const q = (pts: [number, number, number][], f: number) => poli(pts.map(([x, y, z]) => P(x, y, z)), c, f);
  return [q([[a, 0, 0], [a, 0, b], [a, h, b], [a, h, 0]], 0.3), q([[0, h, 0], [a, h, 0], [a, h, b], [0, h, b]], 0.18), q([[0, 0, 0], [a, 0, 0], [a, h, 0], [0, h, 0]], 0.1)];
}
/**
 * Cilindro de eje vertical. Con la perspectiva oblicua las bases son elipses inclinadas: el contorno lo dan las dos
 * generatrices por los puntos de x mínima y máxima, y la parte vista de la base de abajo es el arco entre ellos más
 * cercano al observador (el de mayor y en la hoja).
 */
function cilindro(P: (x: number, y: number, z: number) => Pt, cx: number, cz: number, r: number, h: number, c: Color, y0 = 0): Item[] {
  const N = 72;
  const anillo = (y: number) => Array.from({ length: N }, (_, i) => { const a = (i / N) * 2 * Math.PI; return P(cx + r * Math.cos(a), y, cz + r * Math.sin(a)); });
  const ab = anillo(y0);
  const ar = anillo(y0 + h);
  const xs = ab.map((p) => p[0]);
  const iz = xs.indexOf(Math.min(...xs));
  const de = xs.indexOf(Math.max(...xs));
  const tramo = (desde: number, hasta: number) => { const out: number[] = []; for (let k = desde; ; k = (k + 1) % N) { out.push(k); if (k === hasta) break; } return out; };
  const t1 = tramo(iz, de);
  const t2 = tramo(de, iz).reverse();
  const media = (t: number[]) => t.reduce((acc, k) => acc + ab[k]![1], 0) / t.length;
  const frente = media(t1) > media(t2) ? t1 : t2;
  const fAb = frente.map((k) => ab[k]!);
  const fAr = frente.map((k) => ar[k]!);
  return [poli([...fAb, ...fAr.reverse()], c, 0.15, false), lin(fAb, c, false, G), poli([...ar, ar[0]!], c, 0.25), gruesa(ab[iz]!, ar[iz]!, c), gruesa(ab[de]!, ar[de]!, c)];
}

const primitivas = (): Diagrama => ({
  label: "Primitivas 3D y sólidos obtenidos por extrusión y revolución de un perfil",
  pasos: [
    {
      texto: "El **modelado 3D** crea un **modelo** con toda la geometría de la pieza: de él salen vistas, cortes, perspectivas, planos y el volumen. Se parte de **primitivas**, sólidos básicos con parámetros: **caja** (largo, ancho, alto) y **cilindro** (radio, altura)…",
      dura: 1,
      items: [...cajaSolida(P3([60, 300]), 120, 90, 80, "azul"), txt([130, 340], "caja", "azul", 16), ...cilindro(P3([300, 300]), 50, 40, 50, 110, "verde"), txt([370, 340], "cilindro", "verde", 16)],
    },
    {
      texto: "… y también se parte de un **boceto 2D** cerrado: con una **extrusión** se empuja en perpendicular, y con una **revolución** se gira alrededor de un eje. Un perfil en L extruido da una escuadra; un rectángulo girado, un cilindro.",
      solo: true,
      items: (() => {
        const P = P3([70, 300]);
        const L: [number, number][] = [[0, 0], [110, 0], [110, 30], [30, 30], [30, 100], [0, 100]];
        const del = L.map(([x, y]) => P(x, y, 0));
        const det = L.map(([x, y]) => P(x, y, 90));
        const R = P3([380, 300]);
        return [
          poli(det, "azul", 0.08), ...L.map((_, i) => fina(del[i]!, det[i]!, "azul")), poli(del, "azul", 0.25), txt([150, 340], "extrusión de un perfil en L", "azul", 15),
          poli([R(0, 0, 0), R(60, 0, 0), R(60, 110, 0), R(0, 110, 0)], "verde", 0.25), seg(R(0, -15, 0), R(0, 125, 0), "gris", "14 4 2 4", F),
          ...cilindro(R, 0, 0, 60, 110, "verde").map((it) => (it.t === "poli" ? { ...it, f: 0.06 } : it)), txt([430, 340], "revolución de un rectángulo", "verde", 15),
        ];
      })(),
    },
  ],
});

const booleanas = (): Diagrama => {
  const conjunto = (o: Pt, tipo: "union" | "diferencia" | "interseccion"): Item[] => {
    const P = P3(o);
    const base = tipo === "interseccion" ? [] : cajaSolida(P, 110, 50, 70, "azul");
    if (tipo === "union") return [...base, ...cilindro(P, 55, 35, 25, 60, "azul", 50)];
    if (tipo === "diferencia") {
      const borde = Array.from({ length: 37 }, (_, i) => { const a = (i / 36) * 2 * Math.PI; return P(55 + 25 * Math.cos(a), 50, 35 + 25 * Math.sin(a)); });
      return [...base, poli(borde, "gris", 0.6)];
    }
    return cilindro(P, 55, 35, 25, 50, "naranja");
  };
  return {
    label: "Operaciones booleanas entre una caja y un cilindro: unión, diferencia e intersección",
    pasos: [
      {
        texto: "Las **operaciones booleanas** combinan sólidos. **Unión** $A \\cup B$: el sólido que ocupa lo de $A$ o lo de $B$, como una base con un saliente. $V(A \\cup B) = V(A) + V(B) - V(A \\cap B)$.",
        items: [...conjunto([40, 280], "union"), txt([110, 330], "unión", "azul", 16)],
      },
      {
        texto: "**Diferencia** $A - B$: lo de $A$ que no está en $B$. Es la forma de hacer **agujeros**, vaciados y ranuras: el cilindro restado deja un taladro.",
        items: [...conjunto([230, 280], "diferencia"), txt([300, 330], "diferencia", "azul", 16)],
      },
      {
        texto: "**Intersección** $A \\cap B$: solo lo común a los dos. La pieza es un **árbol de operaciones** (modelado CSG): si se cambia una primitiva, todo se recalcula.",
        items: [...conjunto([420, 280], "interseccion"), txt([490, 330], "intersección", "naranja", 16)],
      },
    ],
  };
};

/* ───────────── 4. Diseño paramétrico y trabajo en grupo ───────────── */

const parametrico = (): Diagrama => ({
  label: "Pieza paramétrica: árbol de operaciones y parámetros",
  pasos: [
    {
      texto: "Una pieza compleja se forma **combinando** operaciones sencillas: una **base** (extrusión), un **saliente** (unión de un cilindro) y un **taladro** (diferencia). El **historial** las guarda en orden y permite volver atrás o corregir.",
      items: [...cajaSolida(P3([90, 300]), 200, 40, 110, "azul"), ...cilindro(P3([90, 300]), 100, 55, 40, 60, "azul", 40),
        poli(Array.from({ length: 37 }, (_, i) => { const a = (i / 36) * 2 * Math.PI; return P3([90, 300])(100 + 18 * Math.cos(a), 100, 55 + 18 * Math.sin(a)); }), "gris", 0.6),
        ...caja(400, 70, 170, 40, "1. Base", "extrusión", "azul"), ...caja(400, 125, 170, 40, "2. Saliente", "unión", "verde"), ...caja(400, 180, 170, 40, "3. Taladro", "diferencia", "naranja")],
    },
    {
      texto: "El modelo es **paramétrico**: las medidas son **parámetros** y las relaciones (paralelo, concéntrico, tangente) son **restricciones**. Si cambia el diámetro del saliente, el taladro sigue **concéntrico** y el modelo se actualiza solo. Del modelo se obtienen el **volumen**, la **masa** y el **centro de gravedad**.",
      items: [txt([485, 250], "Ø, altura, … = parámetros", "azul", 14), txt([485, 272], "concéntrico = restricción", "verde", 14)],
    },
  ],
});

const colaboracion = (): Diagrama => ({
  label: "Trabajo en grupo: componentes, ensamblaje y formatos de intercambio",
  pasos: [
    {
      texto: "Las piezas complejas se reparten: cada persona modela **componentes** que después se montan en un **ensamblaje**. Antes hay que acordar las **unidades**, la **nomenclatura** y el **origen de coordenadas**.",
      items: [...caja(40, 60, 150, 56, "Componente 1", "persona A", "azul"), ...caja(40, 150, 150, 56, "Componente 2", "persona B", "verde"), ...caja(40, 240, 150, 56, "Componente 3", "persona C", "naranja"),
        fl([195, 88], [330, 160], "gris", 2), fl([195, 178], [330, 178], "gris", 2), fl([195, 268], [330, 196], "gris", 2), ...caja(335, 140, 160, 76, "Ensamblaje", "el conjunto", "morado")],
    },
    {
      texto: "Se trabaja con **control de versiones** y en la **nube**, para que todos usen el archivo actualizado. Para pasar modelos entre programas se usan **formatos neutros**: STEP o IGES (3D), DXF o DWG (2D) y STL (impresión 3D).",
      items: [...caja(30, 320, 130, 46, "STEP · IGES", "modelos 3D", "azul"), ...caja(175, 320, 130, 46, "DXF · DWG", "dibujos 2D", "verde"), ...caja(320, 320, 130, 46, "STL", "impresión 3D", "naranja")],
    },
  ],
});

export const DIAGRAMAS_CAD: Record<string, Diagrama> = {
  "d22-vectorial": vectorial(),
  "d22-coordenadas": coordenadas(),
  "d22-referencias": referencias(),
  "d22-bezier": bezier(),
  "d22-transformaciones": transformaciones(),
  "d22-primitivas": primitivas(),
  "d22-booleanas": booleanas(),
  "d22-parametrico": parametrico(),
  "d22-colaboracion": colaboracion(),
};

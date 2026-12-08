import { fl, lin, poli, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Dibujo Técnico 2º Bachillerato, tema 9: sistemas CAD (RD 243/2022, saber C).
 * Croquis y restricciones, operaciones de modelado, vistas generadas desde el modelo y fabricación.
 * Lo básico (vectorial, primitivas, booleanas) está en el tema 22 de 1.º.
 */

const TINTA: Color = "blanco";
const SOL: Color = "naranja";
const AUX: Color = "azul";
const G = 2.6;
const F = 1.2;
const fino = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, false, F);
const grueso = (a: Pt, b: Pt, c: Color = TINTA): Item => seg(a, b, c, false, G);
const cota = (a: Pt, b: Pt, valor: string, off: Pt): Item[] => {
  const A: Pt = [a[0] + off[0], a[1] + off[1]], B: Pt = [b[0] + off[0], b[1] + off[1]];
  return [fino(a, A), fino(b, B), { t: "fl", a: [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], b: A, c: "gris", w: 1, h: 8 }, { t: "fl", a: [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], b: B, c: "gris", w: 1, h: 8 }, txt([(A[0] + B[0]) / 2 + (off[1] === 0 ? -8 : 0), (A[1] + B[1]) / 2 - (off[1] === 0 ? 0 : 6)], valor, TINTA, 13, off[1] === 0 ? "end" : "middle")];
};

/* ───────────── Lección 1: croquis y restricciones ───────────── */

const croquis = (): Diagrama => {
  /* croquis a mano: rectángulo algo torcido con un círculo */
  const tor: Pt[] = [[150, 260], [418, 252], [430, 108], [158, 118]];
  const rec: Pt[] = [[150, 260], [430, 260], [430, 110], [150, 110]];
  const simb = (p: Pt, s: string, c: Color = AUX): Item[] => [{ t: "poli", p: [[p[0] - 11, p[1] - 11], [p[0] + 11, p[1] - 11], [p[0] + 11, p[1] + 11], [p[0] - 11, p[1] + 11]], c, f: 0.15, w: 1 }, txt([p[0], p[1] + 5], s, c, 13)];
  return {
    label: "Croquis y restricciones en el modelado paramétrico",
    pasos: [
      {
        texto: "El **croquis** empieza a mano alzada: los elementos están aproximados. Está **infradefinido**: si se arrastra un vértice, la figura cambia de forma (se dibuja en azul).",
        solo: true,
        items: [lin([...tor, tor[0]], AUX, false, 2.2), { t: "circ", c: [300, 186], r: 34, col: AUX, f: 0, w: 2.2 }, ...tor.map((p) => pt(p, "", AUX))],
      },
      {
        texto: "**Restricciones geométricas**: horizontal (H), vertical (V), igualdad, concéntrico… y un vértice **fijo** al origen. La forma ya es un rectángulo, pero aún puede cambiar de tamaño.",
        dura: 1,
        items: [lin([...rec, rec[0]], AUX, false, 2.2), { t: "circ", c: [290, 185], r: 34, col: AUX, f: 0, w: 2.2 }, ...simb([290, 276], "H"), ...simb([290, 94], "H"), ...simb([134, 185], "V"), ...simb([446, 185], "V"), pt(rec[0], "", SOL), txt([138, 280], "fijo", SOL, 13, "end")],
      },
      {
        texto: "**Restricciones dimensionales** (cotas): largo, alto, posición y diámetro del agujero. Con todos los grados de libertad fijados, el croquis está **totalmente definido** (en negro). Cambiar una cota actualiza el modelo entero.",
        solo: true,
        items: [lin([...rec, rec[0]], TINTA, false, G), { t: "circ", c: [290, 185], r: 34, col: TINTA, f: 0, w: G }, ...cota(rec[0], rec[1], "140", [0, 34]), ...cota(rec[1], rec[2], "75", [34, 0]), ...cota([150, 185], [290, 185], "70", [0, -100]).slice(0, 4), txt([220, 79], "70", TINTA, 13), txt([340, 155], "Ø34", TINTA, 13, "start")],
      },
      {
        texto: "Si se añade una restricción que ya se deduce de otras (aquí, una cota del lado opuesto), el croquis queda **sobredefinido**: hay conflicto y el programa lo marca.",
        solo: true,
        items: [lin([...rec, rec[0]], TINTA, false, G), { t: "circ", c: [290, 185], r: 34, col: TINTA, f: 0, w: G }, ...cota(rec[0], rec[1], "140", [0, 34]), ...cota(rec[3], rec[2], "140", [0, -30]).map((it) => (it.t === "txt" ? { ...it, c: "rojo" as Color } : it)), txt([290, 330], "¡sobredefinido!", "rojo", 16)],
      },
    ],
  };
};

/* ───────────── Lección 1: operaciones ───────────── */

const c30 = Math.cos(Math.PI / 6);
const isoP = (o: Pt, e: number) => (x: number, y: number, z: number): Pt => [o[0] + (y - x) * c30 * e, o[1] + ((x + y) * 0.5 - z) * e];

const operaciones = (): Diagrama => {
  /* extrusión de un rectángulo con agujero */
  const P = isoP([300, 180], 1);
  const base = [[0, 0], [120, 0], [120, 80], [0, 80]] as Pt[];
  const h = 60;
  const ext = [lin([...base, base[0]].map(([x, y]) => P(x, y, 0)), AUX, false, 2), fl(P(60, 40, 0), P(60, 40, h), SOL, 2), ...[[120, 0], [120, 80], [0, 80]].map(([x, y]) => grueso(P(x, y, 0), P(x, y, h))), lin([...base, base[0]].map(([x, y]) => P(x, y, h)), TINTA, false, G), grueso(P(120, 0, 0), P(120, 80, 0)), grueso(P(120, 80, 0), P(0, 80, 0))];
  /* revolución de un perfil (pomo) alrededor de un eje vertical */
  const perfil: Pt[] = [[300, 300], [360, 300], [360, 270], [330, 260], [330, 200], [370, 180], [370, 140], [300, 130]];
  const sim = perfil.map(([x, y]) => [600 - x, y] as Pt);
  /* barrido: circunferencia a lo largo de un arco */
  const tray: Pt[] = Array.from({ length: 31 }, (_, i) => { const a = Math.PI + (i / 30) * Math.PI * 0.75; return [300 + 140 * Math.cos(a), 280 + 140 * Math.sin(a)]; });
  const offset = (d: number) => tray.map((p, i) => { const q = tray[Math.min(i + 1, tray.length - 1)], o = tray[Math.max(i - 1, 0)]; const tx = q[0] - o[0], ty = q[1] - o[1]; const L = Math.hypot(tx, ty); return [p[0] - (ty / L) * d, p[1] + (tx / L) * d] as Pt; });
  return {
    label: "Operaciones de modelado: extrusión, revolución y barrido",
    pasos: [
      {
        texto: "**Extrusión**: el croquis (azul) se estira una distancia en la dirección perpendicular a su plano. Es la operación más usada.",
        solo: true,
        items: ext,
      },
      {
        texto: "**Revolución**: un perfil gira 360° alrededor de un **eje**. Da piezas de revolución: ejes, pomos, piezas torneadas.",
        solo: true,
        items: [lin(perfil, AUX, false, 2.2), seg([300, 110], [300, 320], "gris", "14 4 2 4", 1.2), lin(sim, TINTA, false, G), lin(perfil, TINTA, false, G), fl([380, 230], [420, 230], SOL, 2), txt([426, 234], "360°", SOL, 14, "start")],
      },
      {
        texto: "**Barrido**: una sección (aquí una circunferencia) recorre una **trayectoria**. Da tubos, barandillas o perfiles curvos.",
        solo: true,
        items: [lin(tray, AUX, true, 1.6), lin(offset(22), TINTA, false, G), lin(offset(-22), TINTA, false, G), { t: "circ", c: tray[0], r: 22, col: SOL, f: 0.12, w: 2 }],
      },
      {
        texto: "**Cortes, vaciados, redondeos y chaflanes** quitan o suavizan material: son operaciones **booleanas** sobre el sólido. El modelo guarda el **historial** de operaciones, y cambiar una de ellas reconstruye las siguientes.",
        solo: true,
        items: [...ext, lin(Array.from({ length: 25 }, (_, i) => { const a = (i / 24) * 2 * Math.PI; return P(60 + 18 * Math.cos(a), 40 + 18 * Math.sin(a), h); }), SOL, false, 2.4), txt(P(60, 40, h + 30), "agujero (corte)", SOL, 14)],
      },
    ],
  };
};

/* ───────────── Lección 2: del modelo a las vistas ───────────── */

const vistas = (): Diagrama => {
  /* perfil en L: ala horizontal 60 × 10, ala vertical 10 × 50, extruido 40 (mm, a escala 2,4) */
  const e = 2.4;
  const P = isoP([420, 150], e);
  const L: [number, number][] = [[0, 0], [60, 0], [60, 10], [10, 10], [10, 50], [0, 50]]; // (x, z)
  const depth = 40;
  const back = L.map(([x, z]) => P(x, depth, z));
  /* caras vistas desde (1, 1, 1): y = 40 (perfil), x = 60, x = 10 (cara interior del ala), z = 10 y z = 50 */
  const iso: Item[] = [lin([...back, back[0]], TINTA, false, G), grueso(P(60, 0, 0), P(60, depth, 0)), grueso(P(60, 0, 10), P(60, depth, 10)), grueso(P(10, 0, 10), P(10, depth, 10)), grueso(P(10, 0, 50), P(10, depth, 50)), grueso(P(0, 0, 50), P(0, depth, 50)), grueso(P(60, 0, 0), P(60, 0, 10)), grueso(P(60, 0, 10), P(10, 0, 10)), grueso(P(10, 0, 10), P(10, 0, 50)), grueso(P(10, 0, 50), P(0, 0, 50))];
  /* vistas: alzado (x, z), planta (x, y) debajo, perfil (y, z) a la derecha */
  const s = 2;
  const ox = 70, oz = 170;
  const alz = L.map(([x, z]) => [ox + x * s, oz - z * s] as Pt);
  const pla: Pt[] = [[ox, oz + 30], [ox + 60 * s, oz + 30], [ox + 60 * s, oz + 30 + depth * s], [ox, oz + 30 + depth * s]];
  const per: Pt[] = [[ox + 60 * s + 30, oz], [ox + 60 * s + 30 + depth * s, oz], [ox + 60 * s + 30 + depth * s, oz - 50 * s], [ox + 60 * s + 30, oz - 50 * s]];
  return {
    label: "Del modelo 3D a las vistas del plano",
    pasos: [
      {
        texto: "Un **perfil en L** (alas de 60 y 50 mm, espesor 10) extruido 40 mm. El **modelo 3D** es la fuente única de la pieza: de él salen las vistas, las cotas, la masa y la fabricación.",
        solo: true,
        items: iso,
      },
      {
        texto: "Las **vistas** se generan **automáticamente** proyectando el modelo: alzado, planta y perfil, con las aristas vistas y ocultas según la norma.",
        items: [...iso, lin([...alz, alz[0]], TINTA, false, G), lin([...pla, pla[0]], TINTA, false, G), grueso([ox + 10 * s, oz + 30], [ox + 10 * s, oz + 30 + depth * s]), lin([...per, per[0]], TINTA, false, G), seg([per[0][0], oz - 10 * s], [per[1][0], oz - 10 * s], TINTA, true, 1.4)],
      },
      {
        texto: "El diseñador **añade** lo que el modelo no sabe: cotas funcionales, tolerancias, acabados y el cuadro de rotulación. Si cambia una cota del modelo, las vistas se **actualizan** solas.",
        items: [txt([ox + 30 * s, oz + 30 + depth * s + 26], "60", SOL, 14), txt([ox - 12, oz - 25 * s], "50", SOL, 14, "end"), txt([per[1][0] + 10, oz - 25 * s], "40", SOL, 14, "start")],
      },
    ],
  };
};

/* ───────────── Lección 2: fabricación ───────────── */

const fabricacion = (): Diagrama => {
  /* malla STL: circunferencia aproximada por facetas */
  const C: Pt = [180, 190];
  const facetas = (n: number, r: number) => Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * 2 * Math.PI; return [C[0] + r * Math.cos(a), C[1] + r * Math.sin(a)] as Pt; });
  /* capas de impresión: perfil de un jarrón en escalones */
  const perfil = (y: number) => 40 + 25 * Math.sin((y - 80) / 45) + (y - 80) * 0.15;
  const capas: Item[] = [];
  for (let y = 80; y < 300; y += 12) { const w = perfil(y); capas.push(seg([420 - w, y], [420 + w, y], TINTA, false, 1.4), seg([420 - w, y], [420 - w, y + 12], TINTA, false, 1.4), seg([420 + w, y], [420 + w, y + 12], TINTA, false, 1.4)); }
  const curva = (s: 1 | -1) => Array.from({ length: 23 }, (_, i) => { const y = 80 + i * 10; return [420 + s * perfil(y), y] as Pt; });
  /* CAM: vaciado rectangular en zigzag */
  const zig: Pt[] = [];
  for (let k = 0; k < 7; k += 1) { const y = 110 + k * 22; zig.push(...((k % 2 === 0 ? [[120, y], [480, y]] : [[480, y], [120, y]]) as Pt[])); }
  return {
    label: "Del modelo a la fabricación",
    pasos: [
      {
        texto: "Para **imprimir en 3D** se exporta una **malla** (formato STL): la superficie se aproxima con **triángulos**. Con pocas facetas, las curvas se ven poligonales; con más, el archivo pesa más.",
        solo: true,
        items: [lin(facetas(10, 90), TINTA, false, G), ...facetas(10, 90).slice(0, 10).map((p) => fino(C, p)), lin(facetas(48, 90), SOL, false, 1.2), txt([C[0], C[1] + 120], "10 facetas", TINTA, 14)],
      },
      {
        texto: "El programa de laminado **corta la malla en capas** horizontales: la pieza se fabrica capa a capa, y las curvas quedan **escalonadas** (cuanto más finas las capas, mejor acabado y más tiempo).",
        solo: true,
        items: [...capas, lin(curva(1), SOL, false, 1.6), lin(curva(-1), SOL, false, 1.6)],
      },
      {
        texto: "En el **mecanizado CNC**, el programa **CAM** calcula la **trayectoria de la herramienta**: aquí, un vaciado en zigzag. Para corte láser o plasma basta el contorno 2D (DXF). Los formatos neutros (**STEP**, DXF, STL) permiten pasar de un programa a otro.",
        solo: true,
        items: [poli([[100, 90], [500, 90], [500, 270], [100, 270]], TINTA, 0.06), lin(zig, SOL, false, 1.8), { t: "circ", c: zig[zig.length - 1], r: 11, col: AUX, f: 0.3, w: 1.4 }],
      },
    ],
  };
};

export const DIAGRAMAS_DT2_CAD: Record<string, Diagrama> = {
  "d2-9-croquis": croquis(),
  "d2-9-operaciones": operaciones(),
  "d2-9-vistas": vistas(),
  "d2-9-fabricacion": fabricacion(),
};

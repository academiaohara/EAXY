import { arc, fl, lin, poli, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Dibujo Técnico 2º Bachillerato, tema 8: normalización y proyecto (RD 243/2022, saber C; UNE-EN ISO 128, 6410, 286, 1302).
 * Roscas, cortes, secciones y roturas, tolerancias, planos de conjunto y fases del proyecto.
 * Líneas según norma: contornos vistos gruesos, ocultas discontinuas, ejes de trazo y punto, rayado fino a 45°.
 */

const TINTA: Color = "blanco";
const SOL: Color = "naranja";
const AUX: Color = "azul";
const G = 3;
const F = 1.2;
const grueso = (a: Pt, b: Pt, c: Color = TINTA): Item => seg(a, b, c, false, G);
const fino = (a: Pt, b: Pt, c: Color = TINTA): Item => seg(a, b, c, false, F);
const oculta = (a: Pt, b: Pt): Item => seg(a, b, TINTA, true, 1.6);
const eje = (a: Pt, b: Pt): Item => seg(a, b, "gris", "14 4 2 4", 1.2);
const rect = (x0: number, y0: number, x1: number, y1: number, c: Color = TINTA, w = G): Item => ({ t: "poli", p: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], c, f: 0, w });

/** Rayado a 45° de un rectángulo (x0, y0)–(x1, y1); `sentido` 1 sube a la derecha, −1 a la izquierda. */
function rayado(x0: number, y0: number, x1: number, y1: number, s = 9, sentido: 1 | -1 = 1, c: Color = "gris"): Item[] {
  const out: Item[] = [];
  if (sentido === 1) {
    /* rectas x + y = k */
    for (let k = x0 + y0 + s / 2; k < x1 + y1; k += s) {
      const xa = Math.max(x0, k - y1), xb = Math.min(x1, k - y0);
      if (xb > xa) out.push(seg([xa, k - xa], [xb, k - xb], c, false, 1));
    }
  } else {
    /* rectas y − x = k */
    for (let k = y0 - x1 + s / 2; k < y1 - x0; k += s) {
      const xa = Math.max(x0, y0 - k), xb = Math.min(x1, y1 - k);
      if (xb > xa) out.push(seg([xa, xa + k], [xb, xb + k], c, false, 1));
    }
  }
  return out;
}
/** Rayado a 45° de un círculo (cuerdas). */
function rayadoCirculo(c: Pt, r: number, s = 8): Item[] {
  const out: Item[] = [];
  for (let k = -r * Math.SQRT2 + s / 2; k < r * Math.SQRT2; k += s) {
    /* recta x + y = k (relativa al centro): distancia al centro |k|/√2 */
    const d = Math.abs(k) / Math.SQRT2;
    if (d >= r) continue;
    const h = Math.sqrt(r * r - d * d);
    const m: Pt = [k / 2, k / 2];
    out.push(seg([c[0] + m[0] - h / Math.SQRT2, c[1] + m[1] + h / Math.SQRT2], [c[0] + m[0] + h / Math.SQRT2, c[1] + m[1] - h / Math.SQRT2], "gris", false, 1));
  }
  return out;
}
const circulo = (c: Pt, r: number, col: Color = TINTA, w = G, d?: boolean): Item => ({ t: "circ", c, r, col, f: 0, w, d });
/** Indicación del plano de corte: trazo y punto fino, extremos gruesos, flechas y letras. */
function planoCorte(a: Pt, b: Pt, letra: string, haciaArriba: boolean): Item[] {
  const dy = haciaArriba ? -26 : 26;
  return [seg(a, b, TINTA, "14 4 2 4", 1), grueso(a, [a[0] + 18, a[1]]), grueso(b, [b[0] - 18, b[1]]), fl([a[0] + 6, a[1]], [a[0] + 6, a[1] + dy], TINTA, 1.6), fl([b[0] - 6, b[1]], [b[0] - 6, b[1] + dy], TINTA, 1.6), txt([a[0] - 6, a[1] + 5], letra, TINTA, 15, "end"), txt([b[0] + 6, b[1] + 5], letra, TINTA, 15, "start")];
}

/* ───────────── Lección 1: roscas ───────────── */

const roscas = (): Diagrama => {
  const y = 150;
  const R = 30, r = 24;
  const cabeza = [rect(100, y - 48, 140, y + 48), fino([100, y - 24], [140, y - 24]), fino([100, y + 24], [140, y + 24])];
  const vastago = [grueso([140, y - R], [400, y - R]), grueso([140, y + R], [400, y + R]), grueso([400, y - R], [400, y + R]), eje([90, y], [420, y])];
  /* rosca interior en corte: bloque con agujero roscado ciego */
  const by = 290;
  const bloque = [rect(150, by - 60, 400, by + 60)];
  const ri = 24, re = 30; // núcleo (grueso) y exterior (fino)
  const agujero = [grueso([150, by - ri], [330, by - ri]), grueso([150, by + ri], [330, by + ri]), fino([150, by - re], [320, by - re]), fino([150, by + re], [320, by + re]), grueso([320, by - re], [320, by + re]), lin([[330, by - ri], [350, by], [330, by + ri]], TINTA, false, G), eje([140, by], [410, by])];
  const rayas = [...rayado(150, by - 60, 400, by - re), ...rayado(150, by + re, 400, by + 60), ...rayado(350, by - ri, 400, by + ri)];
  return {
    label: "Representación normalizada de roscas",
    pasos: [
      {
        texto: "Un **tornillo** es una pieza **normalizada**: no se dibuja la hélice de la rosca, sino una **representación convencional**. Se designa por su norma y medidas, por ejemplo **M10 × 40** (rosca métrica de 10 mm, longitud 40).",
        items: [...cabeza, ...vastago, txt([270, y - 50], "M10 × 40", SOL, 15)],
      },
      {
        texto: "**Rosca exterior**: el diámetro exterior (las crestas) en **trazo grueso**, el del núcleo en **trazo fino**, y el **fin de rosca** con una línea gruesa. En la vista de frente, el núcleo es un **arco fino de tres cuartos**.",
        items: [fino([260, y - r], [400, y - r]), fino([260, y + r], [400, y + r]), grueso([260, y - R], [260, y + R]), circulo([500, y], R), arc([500, y], r, 100, 370, TINTA, F), eje([460, y], [540, y]), eje([500, y - 40], [500, y + 40])],
      },
      {
        texto: "**Rosca interior** (agujero roscado) en corte: es al revés, el **núcleo** (el diámetro menor) va en **grueso** y el exterior en **fino**. El **rayado** llega hasta la línea gruesa.",
        items: [...bloque, ...agujero, ...rayas],
      },
    ],
  };
};

/* ───────────── Lección 2: cortes ───────────── */

/** Placa con agujero pasante Ø40 y avellanado cilíndrico Ø70 × 25 en la cara superior (alzado y planta). */
const PL = { x0: 180, x1: 420, y0: 110, y1: 190, cx: 300, hR: 20, cR: 35, cP: 25 };
const placaVista = (): Item[] => {
  const { x0, x1, y0, y1, cx, hR, cR, cP } = PL;
  return [rect(x0, y0, x1, y1), oculta([cx - hR, y0 + cP], [cx - hR, y1]), oculta([cx + hR, y0 + cP], [cx + hR, y1]), oculta([cx - cR, y0], [cx - cR, y0 + cP]), oculta([cx + cR, y0], [cx + cR, y0 + cP]), oculta([cx - cR, y0 + cP], [cx + cR, y0 + cP]), eje([cx, y0 - 15], [cx, y1 + 15])];
};
const placaCorte = (desde = PL.x0, hasta = PL.x1): Item[] => {
  const { x0, x1, y0, y1, cx, hR, cR, cP } = PL;
  const izq = desde < cx;
  const der = hasta > cx;
  const out: Item[] = [];
  if (izq) out.push(...rayado(x0, y0, cx - cR, y0 + cP), ...rayado(x0, y0 + cP, cx - hR, y1), grueso([cx - cR, y0], [cx - cR, y0 + cP]), grueso([cx - cR, y0 + cP], [cx - hR, y0 + cP]), grueso([cx - hR, y0 + cP], [cx - hR, y1]));
  if (der) out.push(...rayado(cx + cR, y0, x1, y0 + cP), ...rayado(cx + hR, y0 + cP, x1, y1), grueso([cx + cR, y0], [cx + cR, y0 + cP]), grueso([cx + cR, y0 + cP], [cx + hR, y0 + cP]), grueso([cx + hR, y0 + cP], [cx + hR, y1]));
  return out;
};
const placaPlanta = (): Item[] => {
  const { x0, x1, cx } = PL;
  const c: Pt = [cx, 290];
  return [rect(x0, 240, x1, 340), circulo(c, PL.cR), circulo(c, PL.hR), eje([cx, 230], [cx, 350]), eje([x0 - 10, 290], [x1 + 10, 290])];
};

const cortes = (): Diagrama => {
  const { x0, x1, y0, y1, cx } = PL;
  return {
    label: "Corte total y medio corte",
    pasos: [
      {
        texto: "Placa con un agujero **avellanado**. En el alzado, el interior solo se ve con **líneas ocultas**, difíciles de leer.",
        solo: true,
        items: [...placaVista(), ...placaPlanta()],
      },
      {
        texto: "**Corte total**: se imagina la pieza cortada por el plano $A$-$A$ (indicado en la planta) y se retira la mitad delantera. Lo que toca el plano se **raya** a 45°; las aristas interiores pasan a verse en **grueso**.",
        solo: true,
        items: [rect(x0, y0, x1, y1), ...placaCorte(), eje([cx, y0 - 15], [cx, y1 + 15]), ...placaPlanta(), ...planoCorte([x0 - 30, 290], [x1 + 30, 290], "A", true), txt([cx, y0 - 22], "A-A", TINTA, 15)],
      },
      {
        texto: "**Medio corte**, solo en piezas **simétricas**: una mitad en vista y la otra en corte, separadas por el **eje**. En la mitad en vista no se dibujan las ocultas.",
        solo: true,
        items: [rect(x0, y0, x1, y1), ...placaCorte(cx, x1), eje([cx, y0 - 15], [cx, y1 + 15]), ...placaPlanta()],
      },
      {
        texto: "Normas del **rayado**: líneas finas a 45°, con la misma separación y sentido en toda la pieza. No se rayan nervios, ejes, tornillos ni chavetas cortados longitudinalmente.",
        solo: true,
        items: [rect(x0, y0, x1, y1), ...placaCorte(), eje([cx, y0 - 15], [cx, y1 + 15]), txt([cx, y1 + 30], "rayado fino a 45°, mismo sentido", SOL, 14)],
      },
    ],
  };
};

/* ───────────── Lección 3: secciones y roturas ───────────── */

const secciones = (): Diagrama => {
  const y = 130, R = 30;
  const eje1 = [grueso([80, y - R], [520, y - R]), grueso([80, y + R], [520, y + R]), grueso([80, y - R], [80, y + R]), grueso([520, y - R], [520, y + R]), eje([70, y], [530, y]), rect(200, y - R, 290, y - R + 10, TINTA, 2)];
  /* sección del eje con chavetero: círculo con una muesca arriba */
  const seccion = (c: Pt, r: number, w: number): Item[] => {
    const a0 = Math.asin(10 / r);
    const angs = Array.from({ length: 41 }, (_, i) => Math.PI / 2 + a0 + (i / 40) * (2 * Math.PI - 2 * a0));
    const arcoPts = angs.map((a) => [c[0] + r * Math.cos(a), c[1] - r * Math.sin(a)] as Pt);
    const muesca: Pt[] = [[c[0] + 10, c[1] - r * Math.cos(a0)], [c[0] + 10, c[1] - r + 8], [c[0] - 10, c[1] - r + 8], [c[0] - 10, c[1] - r * Math.cos(a0)]];
    return [lin([...arcoPts, ...muesca, arcoPts[0]], TINTA, false, w), ...rayadoCirculo(c, r - 1)];
  };
  return {
    label: "Secciones abatidas, desplazadas y roturas",
    pasos: [
      {
        dura: 3,
        texto: "Un **eje** con un **chavetero**. Una **sección** muestra solo lo que corta el plano, sin lo que hay detrás: es lo que se necesita para ver la forma del chavetero.",
        items: eje1,
      },
      {
        texto: "**Sección abatida**: se gira 90° sobre la propia vista, en el lugar del corte, y se dibuja con **línea fina**.",
        items: [...seccion([245, y], R - 2, 1.2)],
        dura: 1,
      },
      {
        texto: "**Sección desplazada**: se dibuja **fuera** de la vista, con contorno grueso, y se indica el plano de corte con letras ($A$-$A$).",
        dura: 1,
        items: [...seccion([245, 270], R, G), ...planoCorte([245, y - R - 30], [245, y + R + 30], "", false).slice(0, 1), txt([245, 220], "A-A", TINTA, 15), txt([210, y - R - 26], "A", TINTA, 15), txt([210, y + R + 38], "A", TINTA, 15)],
      },
      {
        texto: "**Rotura**: una pieza larga de sección constante se acorta y se interrumpe con líneas de rotura. Se acota siempre la **longitud real**.",
        solo: true,
        items: (() => {
          const yb = 190, Rb = 26;
          const rotura = (x: number): Item => lin([[x, yb - Rb], [x + 7, yb - 9], [x - 7, yb + 9], [x, yb + Rb]], TINTA, false, 1.6);
          return [grueso([80, yb - Rb], [300, yb - Rb]), grueso([80, yb + Rb], [300, yb + Rb]), grueso([80, yb - Rb], [80, yb + Rb]), rotura(300),
            grueso([360, yb - Rb], [520, yb - Rb]), grueso([360, yb + Rb], [520, yb + Rb]), grueso([520, yb - Rb], [520, yb + Rb]), rotura(360), eje([70, yb], [530, yb]),
            fino([80, yb + Rb + 30], [520, yb + Rb + 30]), fl([200, yb + Rb + 30], [80, yb + Rb + 30], TINTA, 1.2), fl([400, yb + Rb + 30], [520, yb + Rb + 30], TINTA, 1.2), txt([300, yb + Rb + 24], "1200", SOL, 15)];
        })(),
      },
    ],
  };
};

/* ───────────── Lección 4: tolerancias ───────────── */

const tolerancias = (): Diagrama => {
  const y0 = 200; // línea cero (medida nominal)
  const k = 6; // píxeles por micra
  const zona = (x: number, de: number, a: number, c: Color, nombre: string): Item[] => [poli([[x, y0 - a * k], [x + 70, y0 - a * k], [x + 70, y0 - de * k], [x, y0 - de * k]], c, 0.3), txt([x + 35, y0 - a * k - 8], nombre, c, 14)];
  const base = [seg([60, y0], [540, y0], TINTA, false, 1.6), txt([60, y0 - 8], "línea cero (Ø25)", TINTA, 13, "start")];
  const agujero = zona(120, 0, 21, AUX, "H7");
  return {
    label: "Tolerancias y ajustes",
    pasos: [
      {
        dura: 1,
        texto: "Ninguna pieza sale con la medida exacta: se da una **tolerancia**. El **agujero H7** de Ø25 admite de 25,000 a 25,021 mm: su zona arranca en la **línea cero** (la medida nominal).",
        items: [...base, ...agujero],
      },
      {
        texto: "**Ajuste con juego** (H7/g6): el eje es siempre **menor** que el agujero; las piezas giran o deslizan.",
        solo: true,
        items: [...base, ...agujero, ...zona(250, -20, -7, SOL, "g6"), txt([420, y0 - 60], "juego", SOL, 18, "start")],
      },
      {
        texto: "**Ajuste con apriete** (H7/p6): el eje es siempre **mayor**; se monta a presión.",
        solo: true,
        items: [...base, ...agujero, ...zona(250, 22, 35, SOL, "p6"), txt([420, y0 - 60], "apriete", SOL, 18, "start")],
      },
      {
        texto: "**Ajuste indeterminado** (H7/k6): las zonas se solapan; según las piezas reales sale con juego o con apriete. Sirve para **posicionar**.",
        solo: true,
        items: [...base, ...agujero, ...zona(250, 2, 15, SOL, "k6"), txt([420, y0 - 60], "indeterminado", SOL, 18, "start")],
      },
      {
        texto: "El **acabado superficial** se indica con un símbolo sobre la superficie y la **rugosidad** $Ra$ en µm: cuanto menor, más lisa y más cara.",
        solo: true,
        items: [grueso([120, 260], [480, 260]), lin([[280, 236], [290, 260], [310, 200], [370, 200]], TINTA, false, 1.6), fino([280, 236], [296, 236]), txt([340, 194], "Ra 1,6", SOL, 15)],
      },
    ],
  };
};

/* ───────────── Lección 5: plano de conjunto ───────────── */

const montaje = (): Diagrama => {
  /* dos chapas atornilladas, en corte: chapa 1 (rayado /), chapa 2 (rayado \), tornillo, arandela y tuerca sin rayar */
  const cx = 230;
  const chapa1 = [rect(80, 140, 380, 180), ...rayado(80, 140, cx - 12, 180), ...rayado(cx + 12, 140, 380, 180)];
  const chapa2 = [rect(80, 180, 380, 220), ...rayado(80, 180, cx - 12, 220, 9, -1), ...rayado(cx + 12, 180, 380, 220, 9, -1)];
  const tornillo = [rect(cx - 24, 120, cx + 24, 140), rect(cx - 10, 140, cx + 10, 262, TINTA, 2.4), rect(cx - 26, 220, cx + 26, 228, TINTA, 2.4), rect(cx - 22, 228, cx + 22, 248, TINTA, 2.4), eje([cx, 110], [cx, 272])];
  const globo = (n: number, c: Pt, a: Pt): Item[] => [fino(a, c), { t: "circ", c, r: 12, col: TINTA, f: 0, w: 1.4 }, txt([c[0], c[1] + 5], String(n), TINTA, 13), pt(a, "", TINTA)];
  const filas = [["1", "1", "Chapa superior", "S235"], ["2", "1", "Chapa inferior", "S235"], ["3", "1", "Tornillo M10×60", "ISO 4017"], ["4", "1", "Arandela 10", "ISO 7089"], ["5", "1", "Tuerca M10", "ISO 4032"]];
  const tx = 410;
  const tabla: Item[] = [rect(tx, 120, tx + 180, 120 + 22 * 6, TINTA, 1.4), ...[1, 2, 3, 4, 5].map((i) => fino([tx, 120 + 22 * i], [tx + 180, 120 + 22 * i])), fino([tx + 22, 120], [tx + 22, 252]), fino([tx + 128, 120], [tx + 128, 252]), txt([tx + 11, 136], "Nº", TINTA, 11), txt([tx + 75, 136], "Denominación", TINTA, 11), txt([tx + 154, 136], "Norma", TINTA, 11), ...filas.flatMap((f, i) => [txt([tx + 11, 158 + 22 * i], f[0], TINTA, 11), txt([tx + 75, 158 + 22 * i], f[2], TINTA, 10), txt([tx + 154, 158 + 22 * i], f[3], TINTA, 10)])];
  return {
    label: "Plano de conjunto y lista de piezas",
    pasos: [
      {
        texto: "Un **plano de conjunto** muestra cómo se montan las piezas. Aquí, dos chapas unidas con tornillo, arandela y tuerca, en **corte**: cada chapa se raya con **distinta inclinación**; el tornillo, la arandela y la tuerca **no se rayan**.",
        items: [...chapa1, ...chapa2, ...tornillo],
      },
      {
        texto: "Cada pieza lleva un **globo** con su número, unido a ella con una línea fina terminada en un punto. Los globos no se cruzan y se ordenan.",
        items: [...globo(1, [120, 90], [140, 160]), ...globo(2, [120, 290], [140, 205]), ...globo(3, [300, 90], [cx + 10, 150]), ...globo(4, [320, 290], [cx + 20, 224]), ...globo(5, [300, 320], [cx + 18, 240])],
      },
      {
        texto: "La **lista de piezas** recoge número, cantidad, denominación, material o **norma**. Las piezas **normalizadas** se compran por su designación; las especiales remiten a su **plano de taller**.",
        items: tabla,
      },
    ],
  };
};

/* ───────────── Lección 6: proyecto y ciclo de vida ───────────── */

const proyecto = (): Diagrama => {
  const fases = ["Necesidad", "Ideas y bocetos", "Desarrollo y planos", "Prototipo", "Evaluación", "Fabricación"];
  const caja = (p: Pt, t: string, c: Color = TINTA): Item[] => [{ t: "poli", p: [[p[0] - 70, p[1] - 20], [p[0] + 70, p[1] - 20], [p[0] + 70, p[1] + 20], [p[0] - 70, p[1] + 20]], c, f: 0.08, w: 1.6 }, txt([p[0], p[1] + 5], t, c, 13)];
  const pos: Pt[] = [[110, 100], [300, 100], [490, 100], [490, 260], [300, 260], [110, 260]];
  const flechas = pos.slice(0, -1).map((p, i) => { const q = pos[i + 1]; const d: Pt = [q[0] - p[0], q[1] - p[1]]; const L = Math.hypot(d[0], d[1]); const s = i === 2 ? 22 : 72; return fl([p[0] + (d[0] / L) * s, p[1] + (d[1] / L) * s], [q[0] - (d[0] / L) * s, q[1] - (d[1] / L) * s], "gris", 1.6); });
  const ciclo = ["Materias primas", "Fabricación", "Transporte", "Uso", "Fin de vida"];
  const C: Pt = [300, 190];
  return {
    label: "Fases del proyecto y ciclo de vida",
    pasos: [
      {
        texto: "Un **proyecto** avanza por fases, y el **dibujo técnico** es su lenguaje en todas: bocetos para las ideas, planos normalizados para desarrollar y fabricar. La evaluación puede obligar a **volver** a fases anteriores.",
        solo: true,
        items: [...fases.flatMap((t, i) => caja(pos[i], t, i === 2 ? SOL : TINTA)), ...flechas, fl([300, 240], [300, 122], AUX, 1.4)],
      },
      {
        texto: "El diseño decide el impacto del producto en todo su **ciclo de vida**: reducir material, elegir materiales reciclables, usar **piezas normalizadas** y facilitar la **reparación** y el **desmontaje**.",
        solo: true,
        items: [circulo(C, 110, "verde", 1.4, true), ...ciclo.flatMap((t, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / ciclo.length; const p: Pt = [C[0] + 110 * Math.cos(a), C[1] + 110 * Math.sin(a)]; return [pt(p, "", "verde"), txt([p[0] + (Math.cos(a) >= 0 ? 10 : -10), p[1] + 5], t, i === 4 ? SOL : TINTA, 14, Math.cos(a) >= 0 ? "start" : "end")]; })],
      },
    ],
  };
};

export const DIAGRAMAS_DT2_NORMALIZACION: Record<string, Diagrama> = {
  "d2-8-roscas": roscas(),
  "d2-8-cortes": cortes(),
  "d2-8-secciones": secciones(),
  "d2-8-tolerancias": tolerancias(),
  "d2-8-montaje": montaje(),
  "d2-8-proyecto": proyecto(),
};

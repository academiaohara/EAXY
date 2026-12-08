import { lin, poli, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Dibujo Técnico 2º Bachillerato, tema 18 del libro (Donostiarra): roscas. Perfiles del filete, roscas de una y varias
 * entradas (paso y avance), designación abreviada y unión de piezas roscadas en corte.
 */

const TINTA: Color = "blanco";
const AUX: Color = "gris";
const RES: Color = "rojo";
const COTA: Color = "azul";

/** Perfil de rosca repetido entre x0 y x1 sobre la base y; `diente` da los puntos de un paso (de 0 a 1 en x, altura en y). */
function perfil(x0: number, y: number, p: number, n: number, h: number, diente: [number, number][], c: Color = TINTA): Item {
  const pts: Pt[] = [];
  for (let k = 0; k < n; k += 1) for (const [u, v] of diente) pts.push([x0 + (k + u) * p, y - v * h]);
  pts.push([x0 + n * p, y - diente[0][1] * h]);
  return lin(pts, c, false, 2.4);
}
const caja = (x0: number, y: number, w: number, nombre: string, dientes: Item, base: number): Item[] => [
  dientes, seg([x0, y], [x0, base], AUX, false, 1), seg([x0 + w, y], [x0 + w, base], AUX, false, 1), seg([x0, base], [x0 + w, base], AUX, false, 1), txt([x0 + w / 2, base + 18], nombre, AUX, 14),
];

/* ───────────── Perfiles ───────────── */

const perfiles = (): Diagrama => {
  const p = 26, n = 4, h = 22, w = p * n;
  const tipos: [string, [number, number][]][] = [
    ["triangular", [[0, 0], [0.5, 1]]],
    ["cuadrada", [[0, 0], [0, 1], [0.5, 1], [0.5, 0]]],
    ["trapecial", [[0, 0], [0.15, 1], [0.5, 1], [0.65, 0]]],
    ["redonda", Array.from({ length: 9 }, (_, i) => [i / 8, 0.5 - 0.5 * Math.cos((i / 8) * 2 * Math.PI)] as [number, number])],
    ["diente de sierra", [[0, 0], [0.1, 1], [0.15, 1]]],
  ];
  const pos: Pt[] = [[60, 120], [240, 120], [420, 120], [140, 260], [330, 260]];
  return {
    label: "Perfiles del filete de una rosca",
    pasos: [
      {
        texto: "Según la **forma del filete**, la sección de la rosca es un triángulo, un cuadrado, un trapecio, un semicírculo o un trapecio escaleno (**diente de sierra**). La métrica y la Whitworth son triangulares.",
        items: tipos.flatMap(([nom, d], i) => caja(pos[i][0], pos[i][1], w, nom, perfil(pos[i][0], pos[i][1], p, n, h, d), pos[i][1] + 30)),
      },
      {
        texto: "El **paso** es la distancia entre dos filetes consecutivos, medida en paralelo al eje. Las trapeciales y cuadradas transmiten movimiento (husillos); el diente de sierra, esfuerzos en un solo sentido.",
        items: [seg([pos[0][0] + p * 0.5, pos[0][1] - h - 14], [pos[0][0] + p * 1.5, pos[0][1] - h - 14], COTA, false, 1.2), seg([pos[0][0] + p * 0.5, pos[0][1] - h - 20], [pos[0][0] + p * 0.5, pos[0][1] - h - 4], COTA, false, 1), seg([pos[0][0] + p * 1.5, pos[0][1] - h - 20], [pos[0][0] + p * 1.5, pos[0][1] - h - 4], COTA, false, 1), txt([pos[0][0] + p, pos[0][1] - h - 22], "paso", COTA, 14)],
      },
    ],
  };
};

/* ───────────── Entradas: paso y avance ───────────── */

const entradas = (): Diagrama => {
  const cuerpo = (x0: number): Item[] => [seg([x0, 80], [x0 + 240, 80], TINTA, false, 2.4), seg([x0, 200], [x0 + 240, 200], TINTA, false, 2.4), seg([x0, 80], [x0, 200], TINTA, false, 2), seg([x0 + 240, 80], [x0 + 240, 200], TINTA, false, 2)];
  const filetes = (x0: number, p: number, n: number, c: Color): Item[] => {
    const out: Item[] = [];
    const avance = p * n;
    for (let x = x0 - avance; x < x0 + 240; x += p) {
      const a: Pt = [x, 200], b: Pt = [x + avance / 2, 80];
      const ta = Math.max(0, (x0 - a[0]) / (b[0] - a[0])), tb = Math.min(1, (x0 + 240 - a[0]) / (b[0] - a[0]));
      if (tb > ta) out.push(seg([a[0] + ta * (b[0] - a[0]), a[1] + ta * (b[1] - a[1])], [a[0] + tb * (b[0] - a[0]), a[1] + tb * (b[1] - a[1])], c, false, 1.6));
    }
    return out;
  };
  return {
    label: "Roscas de una y de varias entradas",
    pasos: [
      {
        texto: "En una rosca de **una entrada** hay un solo filete enrollado en hélice: en una vuelta, la tuerca avanza **un paso**.",
        items: [...cuerpo(40), ...filetes(40, 30, 1, TINTA), txt([160, 230], "1 entrada: avance = paso", AUX, 14)],
      },
      {
        texto: "Con **varias entradas** hay varios filetes paralelos: entre dos filetes contiguos sigue habiendo un paso, pero en una vuelta se avanzan **n pasos**: avance = n · paso. Los filetes van más inclinados.",
        items: [...cuerpo(330), ...filetes(330, 30, 3, RES), txt([450, 230], "3 entradas: avance = 3 · paso", RES, 14)],
      },
    ],
  };
};

/* ───────────── Designación abreviada ───────────── */

const designacion = (): Diagrama => {
  const parte = (x: number, s: string, c: Color, expl: string, y: number): Item[] => [txt([x, 120], s, c, 30), seg([x, 132], [x, y - 14], c, false, 1), txt([x, y], expl, c, 13)];
  return {
    label: "Designación abreviada de una rosca",
    pasos: [
      {
        texto: "Una rosca se designa con una **letra** del tipo de rosca seguida de sus **medidas**. **M** es la rosca métrica: después va el **diámetro exterior** en mm.",
        items: [...parte(150, "M", RES, "tipo: métrica", 200), ...parte(230, "20", COTA, "diámetro exterior (mm)", 230)],
      },
      {
        texto: "Si el paso **no es el normal** (rosca fina) se añade: **× 1,5**. Si es **a izquierdas**, «izq.»; y si tiene varias entradas, cuántas. En la métrica normal, de una entrada y a derechas, todo eso se omite.",
        items: [...parte(320, "× 1,5", "verde", "paso fino (mm)", 200), ...parte(440, "izq.", "morado", "hélice a izquierdas", 230)],
      },
      {
        texto: "Otros tipos: **W** Whitworth (en pulgadas), **R** Whitworth de tubo, **Tr** trapecial (diámetro × paso), **Rd** redonda, **S** diente de sierra. Por ejemplo, **Tr 44 × 7 (2 entr.)**.",
        items: [poli([[60, 280], [540, 280], [540, 320], [60, 320]], AUX, 0.06), txt([300, 306], "W 1″ · R 1/2″ · Tr 44 × 7 · Rd 40 × 1/6″ · S 70 × 10", TINTA, 15)],
      },
    ],
  };
};

/* ───────────── Unión roscada en corte ───────────── */

const union = (): Diagrama => {
  /* pieza con agujero roscado (cortada) y tornillo roscado en ella hasta yM */
  const yT = 120, yB = 260, yM = 200;
  /** Rayado a 45° del rectángulo [x0, x1] × [ya, yb]. */
  const ray = (x0: number, x1: number, ya: number, yb: number): Item[] => {
    const out: Item[] = [];
    const hh = yb - ya;
    for (let k = x0 - hh; k < x1; k += 10) {
      const a: Pt = [Math.max(x0, k), yb - Math.max(0, x0 - k)], b: Pt = [Math.min(x1, k + hh), ya + Math.max(0, k + hh - x1)];
      if (a[0] < b[0]) out.push(seg(a, b, AUX, false, 1));
    }
    return out;
  };
  const dExt = 60, dNuc = 48, cx = 300;
  const contorno = poli([[180, yT], [420, yT], [420, yB], [180, yB]], TINTA, 0);
  /** Agujero roscado entre ya e yb: núcleo grueso, exterior fino, rayado hasta el núcleo. */
  const agujero = (ya: number, yb: number): Item[] => [
    ...ray(180, cx - dNuc / 2, ya, yb), ...ray(cx + dNuc / 2, 420, ya, yb),
    seg([cx - dNuc / 2, ya], [cx - dNuc / 2, yb], TINTA, false, 2.4), seg([cx + dNuc / 2, ya], [cx + dNuc / 2, yb], TINTA, false, 2.4),
    seg([cx - dExt / 2, ya], [cx - dExt / 2, yb], TINTA, false, 1), seg([cx + dExt / 2, ya], [cx + dExt / 2, yb], TINTA, false, 1),
  ];
  return {
    label: "Unión de piezas roscadas en corte",
    pasos: [
      {
        texto: "Pieza con un **agujero roscado**, en corte: el **núcleo** en trazo grueso, el **diámetro exterior** en fino y el rayado **hasta la línea gruesa**.",
        dura: 1,
        items: [contorno, ...agujero(yT, yB)],
      },
      {
        texto: "Al roscar el tornillo, la **rosca exterior oculta a la interior**: en la zona común se dibuja el tornillo (exterior en grueso, núcleo en fino) y el rayado de la pieza llega solo hasta el **diámetro exterior** del tornillo. Por debajo, el agujero sigue como antes.",
        items: [
          contorno, ...ray(180, cx - dExt / 2, yT, yM), ...ray(cx + dExt / 2, 420, yT, yM), ...agujero(yM, yB),
          seg([cx - dExt / 2, 40], [cx - dExt / 2, yM], RES, false, 2.6), seg([cx + dExt / 2, 40], [cx + dExt / 2, yM], RES, false, 2.6), seg([cx - dExt / 2, yM], [cx + dExt / 2, yM], RES, false, 2.6),
          seg([cx - dNuc / 2, 40], [cx - dNuc / 2, yM], RES, false, 1), seg([cx + dNuc / 2, 40], [cx + dNuc / 2, yM], RES, false, 1),
          seg([cx - 60, 40], [cx + 60, 40], RES, false, 2.6), txt([cx + 70, 60], "tornillo", RES, 14, "start"),
        ],
      },
    ],
  };
};

export const DIAGRAMAS_DT2_ROSCAS: Record<string, Diagrama> = {
  "d2-t18-perfiles": perfiles(),
  "d2-t18-entradas": entradas(),
  "d2-t18-designacion": designacion(),
  "d2-t18-union": union(),
};

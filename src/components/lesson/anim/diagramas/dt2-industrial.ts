import { arc, poli, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Dibujo Técnico 2º Bachillerato, tema 17 del libro (Donostiarra): dibujo industrial. Acotación funcional, rayado de
 * cortes en conjuntos, cortes por planos paralelos y concurrentes, y planta de arquitectura acotada.
 */

const TINTA: Color = "blanco";
const AUX: Color = "gris";
const RES: Color = "rojo";
const COTA: Color = "azul";
const G = 2.6;

/** Rayado a 45° (o −45°) de un rectángulo [x0, y0, x1, y1] con separación s. */
function rayado(r: [number, number, number, number], s = 9, sentido: 1 | -1 = 1, c: Color = AUX): Item[] {
  const [x0, y0, x1, y1] = r;
  const out: Item[] = [];
  const w = x1 - x0, h = y1 - y0;
  for (let k = -h; k < w; k += s) {
    /* recta x − x0 = k + sentido·(…) en coordenadas locales: puntos (k + t, t) o (k + t, h − t) */
    const pts: Pt[] = [];
    for (const t of [0, h]) { const x = k + t; if (x >= 0 && x <= w) pts.push([x0 + x, sentido === 1 ? y1 - t : y0 + t]); }
    for (const x of [0, w]) { const t = x - k; if (t >= 0 && t <= h) pts.push([x0 + x, sentido === 1 ? y1 - t : y0 + t]); }
    if (pts.length >= 2) out.push(seg(pts[0], pts[1], c, false, 1));
  }
  return out;
}
const rect = (r: [number, number, number, number], c: Color = TINTA): Item => poli([[r[0], r[1]], [r[2], r[1]], [r[2], r[3]], [r[0], r[3]]], c, 0, false);
const eje = (a: Pt, b: Pt): Item => seg(a, b, AUX, "14 4 2 4", 1.1);
/** Cota horizontal o vertical con flechas pequeñas y su cifra. */
function cota(a: Pt, b: Pt, texto: string, c: Color = COTA, desp: Pt = [0, -8]): Item[] {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
  const u: Pt = [dx / L, dy / L], n: Pt = [-u[1], u[0]];
  const fl = (p: Pt, s: number): Item => poli([p, [p[0] + s * 8 * u[0] + 3 * n[0], p[1] + s * 8 * u[1] + 3 * n[1]], [p[0] + s * 8 * u[0] - 3 * n[0], p[1] + s * 8 * u[1] - 3 * n[1]]], c, 1);
  return [seg(a, b, c, false, 1), fl(a, 1), fl(b, -1), txt([(a[0] + b[0]) / 2 + desp[0], (a[1] + b[1]) / 2 + desp[1]], texto, c, 14)];
}

/* ───────────── Acotación funcional ───────────── */

const acotacionFuncional = (): Diagrama => {
  /* pieza: valona (cabeza ancha) y caña; se apoya en el cuerpo por la cara inferior de la cabeza */
  const cab: [number, number, number, number] = [200, 90, 400, 140];
  const cana: [number, number, number, number] = [255, 140, 345, 280];
  return {
    label: "Acotación funcional",
    pasos: [
      {
        texto: "La **acotación funcional** pone en el plano las medidas que deciden que la pieza **funcione** en su conjunto. Primero se localiza la **superficie de referencia**: aquí, la cara de apoyo de la cabeza sobre el cuerpo.",
        items: [rect(cab), rect(cana), eje([300, 70], [300, 300]), seg([150, 140], [450, 140], RES, false, 3), txt([455, 144], "apoyo", RES, 14, "start")],
      },
      {
        texto: "Las **cotas funcionales** parten de esa referencia: la longitud útil de la caña $L$, que depende de dónde debe llegar, y el diámetro de ajuste. Son las que llevan tolerancia.",
        items: [...cota([370, 140], [370, 280], "L", RES, [10, 0]), ...cota([255, 300], [345, 300], "Ø ajuste", RES, [0, 16])],
      },
      {
        texto: "Las demás son **no funcionales** (la altura de la cabeza, su diámetro): se acotan después, sin repetir medidas. Si se cambia la referencia, cambia qué cotas son funcionales.",
        items: [...cota([420, 90], [420, 140], "e", COTA, [10, 0]), ...cota([200, 70], [400, 70], "Ø cabeza", COTA)],
      },
    ],
  };
};

/* ───────────── Rayado de un conjunto ───────────── */

const rayadoConjunto = (): Diagrama => {
  /* cuerpo (soporte) cortado, casquillo y eje */
  const izq: [number, number, number, number] = [150, 100, 250, 260], der: [number, number, number, number] = [350, 100, 450, 260];
  const casqI: [number, number, number, number] = [250, 120, 270, 240], casqD: [number, number, number, number] = [330, 120, 350, 240];
  const eje1: [number, number, number, number] = [270, 60, 330, 300];
  return {
    label: "Rayado de cortes en un conjunto",
    pasos: [
      {
        texto: "En un **corte**, las zonas macizas cortadas se **rayan** con líneas finas a **45°**. El rayado de una misma pieza es igual en todas sus partes, aunque estén separadas.",
        items: [rect(izq), rect(der), ...rayado(izq), ...rayado(der)],
      },
      {
        texto: "Las piezas **contiguas** se distinguen cambiando la **dirección** (o la separación) del rayado: el casquillo, a −45°.",
        items: [rect(casqI), rect(casqD), ...rayado(casqI, 6, -1), ...rayado(casqD, 6, -1)],
      },
      {
        texto: "Los **ejes**, tornillos, pasadores, chavetas y nervios **no se cortan longitudinalmente**: se dibujan enteros, sin rayar, aunque el plano los atraviese.",
        items: [rect(eje1, RES), eje([300, 45], [300, 315]), txt([335, 50], "eje sin rayar", RES, 14, "start")],
      },
    ],
  };
};

/* ───────────── Cortes por planos paralelos y concurrentes ───────────── */

const planosCorte = (): Diagrama => {
  /* placa con dos agujeros que no están alineados; vista en planta y corte A-A */
  const placa: [number, number, number, number] = [80, 200, 360, 320];
  const h1: Pt = [150, 235], h2: Pt = [290, 285];
  const yS = 130; // corte debajo... la sección se dibuja encima
  const sec: [number, number, number, number] = [80, yS - 40, 360, yS];
  const quebrada: Pt[] = [[60, 235], [220, 235], [220, 285], [380, 285]];
  return {
    label: "Cortes por planos paralelos",
    pasos: [
      {
        texto: "Los dos agujeros de la placa no están en una misma recta. Un **corte por planos paralelos** los atraviesa con un plano **quebrado**: se indica en la vista con trazo fino de cadena, gruesos en los extremos y los cambios de dirección, y flechas con la letra.",
        items: [rect(placa), { t: "circ", c: h1, r: 15, col: TINTA, f: 0, w: G }, { t: "circ", c: h2, r: 15, col: TINTA, f: 0, w: G }, seg(quebrada[0], quebrada[1], AUX, "14 4 2 4", 1.2), seg(quebrada[1], quebrada[2], AUX, "14 4 2 4", 1.2), seg(quebrada[2], quebrada[3], AUX, "14 4 2 4", 1.2), ...quebrada.map((p) => pt(p, "", RES)), txt([50, 228], "A", RES, 15), txt([388, 280], "A", RES, 15)],
      },
      {
        texto: "La vista cortada A-A se dibuja como si los dos planos fueran **uno solo**: los dos agujeros aparecen en el mismo corte. El cambio de plano **no se dibuja** en la vista cortada.",
        items: [rect(sec), ...rayado([80, yS - 40, 135, yS]), ...rayado([165, yS - 40, 275, yS]), ...rayado([305, yS - 40, 360, yS]), seg([135, yS - 40], [135, yS], TINTA, false, G), seg([165, yS - 40], [165, yS], TINTA, false, G), seg([275, yS - 40], [275, yS], TINTA, false, G), seg([305, yS - 40], [305, yS], TINTA, false, G), txt([220, yS - 52], "A-A", RES, 15)],
      },
      {
        texto: "En los cortes por **planos concurrentes** (piezas de revolución con elementos radiales), uno de los planos se **gira** hasta el plano del dibujo antes de proyectar. Y en los **cortes sucesivos**, cada sección se dibuja junto a su traza.",
        items: [arc([520, 250], 50, -60, 30, AUX, 1.2), seg([520, 250], [570, 250], AUX, "14 4 2 4", 1.1), seg([520, 250], [545, 207], AUX, "14 4 2 4", 1.1), txt([520, 320], "giro del plano", AUX, 13)],
      },
    ],
  };
};

/* ───────────── Planta de arquitectura ───────────── */

const arquitectura = (): Diagrama => {
  const e = 12; // grueso del muro (25 cm aprox.)
  const X0 = 100, Y0 = 80, W = 360, Hh = 220;
  const muro = (r: [number, number, number, number]): Item => poli([[r[0], r[1]], [r[2], r[1]], [r[2], r[3]], [r[0], r[3]]], TINTA, 0.8);
  const muros = [
    muro([X0, Y0, X0 + W, Y0 + e]), muro([X0, Y0 + Hh - e, X0 + 140, Y0 + Hh]), muro([X0 + 190, Y0 + Hh - e, X0 + W, Y0 + Hh]),
    muro([X0, Y0, X0 + e, Y0 + Hh]), muro([X0 + W - e, Y0, X0 + W, Y0 + 70]), muro([X0 + W - e, Y0 + 140, X0 + W, Y0 + Hh]),
    muro([X0 + 200, Y0, X0 + 200 + e / 2, Y0 + 90]), muro([X0 + 200, Y0 + 140, X0 + 200 + e / 2, Y0 + Hh]),
  ];
  return {
    label: "Planta de arquitectura acotada",
    pasos: [
      {
        texto: "Una **planta** es una sección horizontal del edificio por encima de las ventanas, vista desde arriba. Los muros cortados se dibujan con trazo grueso o **macizados**; lo que se ve por debajo, con trazo fino.",
        items: muros,
      },
      {
        texto: "Las **puertas** se dibujan con la hoja y el arco de apertura; las **ventanas**, con líneas finas en el hueco del muro.",
        items: [seg([X0 + 140, Y0 + Hh], [X0 + 140, Y0 + Hh - 50], TINTA, false, 1.6), arc([X0 + 140, Y0 + Hh], 50, 0, 90, AUX, 1), seg([X0 + 200, Y0 + 90], [X0 + 245, Y0 + 90], TINTA, false, 1.6), arc([X0 + 200, Y0 + 90], 45, -90, 0, AUX, 1), seg([X0 + W - e, Y0 + 70], [X0 + W - e, Y0 + 140], TINTA, false, 1), seg([X0 + W - e / 2, Y0 + 70], [X0 + W - e / 2, Y0 + 140], TINTA, false, 1), seg([X0 + W, Y0 + 70], [X0 + W, Y0 + 140], TINTA, false, 1), txt([X0 + 100, Y0 + 120], "salón", AUX, 15), txt([X0 + 280, Y0 + 60], "dormitorio", AUX, 15)],
      },
      {
        texto: "En arquitectura se acota en **cadena**, con trazos oblicuos en vez de flechas y medidas en metros o centímetros: los huecos y los macizos, y una **cota total** por fuera.",
        items: [seg([X0, Y0 - 22], [X0 + W, Y0 - 22], COTA, false, 1), ...[X0, X0 + 200, X0 + W].map((x) => seg([x - 4, Y0 - 18], [x + 4, Y0 - 26], COTA, false, 1.6)), txt([X0 + 100, Y0 - 28], "5,00", COTA, 13), txt([X0 + 280, Y0 - 28], "4,00", COTA, 13), seg([X0, Y0 - 46], [X0 + W, Y0 - 46], COTA, false, 1), seg([X0 - 4, Y0 - 42], [X0 + 4, Y0 - 50], COTA, false, 1.6), seg([X0 + W - 4, Y0 - 42], [X0 + W + 4, Y0 - 50], COTA, false, 1.6), txt([X0 + W / 2, Y0 - 52], "9,00", COTA, 13)],
      },
    ],
  };
};

export const DIAGRAMAS_DT2_INDUSTRIAL: Record<string, Diagrama> = {
  "d2-t17-acotacion-funcional": acotacionFuncional(),
  "d2-t17-rayado": rayadoConjunto(),
  "d2-t17-planos-corte": planosCorte(),
  "d2-t17-arquitectura": arquitectura(),
};

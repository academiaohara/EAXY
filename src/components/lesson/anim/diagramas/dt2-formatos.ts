import { poli, seg, txt, type Color, type Diagrama, type Item } from "./engine";

/**
 * Dibujo Técnico 2º Bachillerato, tema 20 del libro (Donostiarra): formatos. Hojas tipo X e Y, formatos alargados,
 * señales de centrado, orientación y corte, graduación métrica, sistema de coordenadas y archivo de planos.
 * La serie A, el recuadro y el plegado se reutilizan de 1.º (`d16-formatos`, `d16-recuadro`, `d16-plegado`).
 */

const TINTA: Color = "blanco";
const AUX: Color = "gris";
const RES: Color = "rojo";
const COTA: Color = "azul";

const rect = (x0: number, y0: number, x1: number, y1: number, c: Color, f = 0): Item => poli([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], c, f);
/** Borde del formato (fino) y recuadro (grueso) con margen m. */
const hoja = (x: number, y: number, w: number, h: number, m: number): Item[] => [
  rect(x, y, x + w, y + h, AUX),
  poli([[x + m, y + m], [x + w - m, y + m], [x + w - m, y + h - m], [x + m, y + h - m]], TINTA, 0),
];

/* ───────────── Hojas tipo X e Y ───────────── */

const tipos = (): Diagrama => {
  const conCuadro = (x: number, y: number, w: number, h: number, arriba: boolean): Item[] => {
    const m = 8;
    const cuadro = arriba
      ? rect(x + w - m - 22, y + m, x + w - m, y + m + 70, RES, 0.15)
      : rect(x + w - m - 70, y + h - m - 22, x + w - m, y + h - m, RES, 0.15);
    return [...hoja(x, y, w, h, m), cuadro];
  };
  return {
    label: "Hojas tipo X e Y y posición del cuadro de rotulación",
    pasos: [
      {
        texto: "La hoja **tipo X** se usa con el lado mayor **horizontal**, y la **tipo Y**, **vertical**. En las dos, el **cuadro de rotulación** va en el **ángulo inferior derecho** y se lee en el sentido del dibujo.",
        dura: 1,
        items: [...conCuadro(40, 80, 210, 148, false), txt([145, 250], "tipo X (horizontal)", AUX, 13), ...conCuadro(320, 50, 148, 210, false), txt([394, 280], "tipo Y (vertical)", AUX, 13)],
      },
      {
        texto: "Para aprovechar hojas preimpresas se permite usar la **X en vertical** y la **Y en horizontal**: entonces el cuadro queda en el **ángulo superior derecho**, girado, y se lee **desde la derecha** del dibujo.",
        items: [...conCuadro(40, 80, 210, 148, true), txt([145, 250], "tipo Y en horizontal", AUX, 13), ...conCuadro(320, 50, 148, 210, true), txt([394, 280], "tipo X en vertical", AUX, 13)],
      },
    ],
  };
};

/* ───────────── Formatos alargados ───────────── */

const alargados = (): Diagrama => {
  const k = 0.55;
  const w4 = 210 * k, h4 = 297 * k;
  return {
    label: "Formatos alargados: A4 × 3",
    pasos: [
      {
        texto: "Si hace falta una hoja más **alargada**, se usan los **formatos alargados**: se toma el lado **mayor** de un formato de la serie A y se **multiplica** el lado menor.",
        items: [rect(40, 60, 40 + w4, 60 + h4, TINTA), txt([40 + w4 / 2, 60 + h4 + 20], "A4: 210 × 297", AUX, 13)],
      },
      {
        texto: "**A4 × 3** mide 297 × **630** mm (3 · 210). Son de **segunda elección** A3 × 3, A3 × 4, A4 × 3, A4 × 4 y A4 × 5; los de **tercera elección**, para casos excepcionales, llegan a A0 × 3.",
        items: [rect(200, 60 + h4 - w4 * 0 - h4, 200 + 3 * w4, 60 + h4, RES), seg([200 + w4, 60], [200 + w4, 60 + h4], AUX, "6 4", 1), seg([200 + 2 * w4, 60], [200 + 2 * w4, 60 + h4], AUX, "6 4", 1),
          seg([200, 60 + h4 + 12], [200 + 3 * w4, 60 + h4 + 12], COTA, false, 1), txt([200 + 1.5 * w4, 60 + h4 + 30], "630 = 3 · 210", COTA, 13), txt([200 + 3 * w4 + 10, 60 + h4 / 2], "297", COTA, 13, "start")],
      },
    ],
  };
};

/* ───────────── Señales ───────────── */

const senales = (): Diagrama => {
  const x = 60, y = 50, w = 420, h = 280, m = 18;
  const cx = x + w / 2, cy = y + h / 2;
  const G = 2.6;
  return {
    label: "Señales de centrado, orientación y corte, y graduación métrica",
    pasos: [
      {
        texto: "Las **señales de centrado** son cuatro trazos gruesos (0,5 mm) en los extremos de los ejes de simetría de la hoja: salen del **borde** y pasan unos **5 mm** dentro del recuadro. Sirven para centrar el plano al reproducirlo o microfilmarlo.",
        items: [...hoja(x, y, w, h, m), seg([cx, y], [cx, y + m + 8], RES, false, G), seg([cx, y + h], [cx, y + h - m - 8], RES, false, G), seg([x, cy], [x + m + 8, cy], RES, false, G), seg([x + w, cy], [x + w - m - 8, cy], RES, false, G)],
      },
      {
        texto: "Las **señales de orientación** son dos flechas sobre el recuadro, en un lado corto y en uno largo, coincidiendo con las de centrado: indican cómo colocar la hoja en el tablero, con la flecha **hacia el dibujante**.",
        items: [poli([[cx - 9, y + h - m + 8], [cx + 9, y + h - m + 8], [cx, y + h - m - 10]], COTA, 0), poli([[x + w - m + 8, cy - 9], [x + w - m + 8, cy + 9], [x + w - m - 10, cy]], COTA, 0)],
      },
      {
        texto: "La **graduación métrica de referencia**, sin números, de al menos 100 mm dividida en centímetros, va en el margen y simétrica respecto de una señal de centrado: permite saber la escala de una copia reducida.",
        items: Array.from({ length: 10 }, (_, i) => rect(cx - 50 + i * 10, y + 5, cx - 40 + i * 10, y + 11, "verde", i % 2 ? 0 : 0.8)),
      },
      {
        texto: "Las **señales de corte**, en las cuatro esquinas del formato, son triángulos isósceles de unos **10 mm** de cateto: marcan por dónde cortar el papel hasta el tamaño final.",
        items: [poli([[x, y], [x + 12, y], [x, y + 12]], "morado", 0.9), poli([[x + w, y], [x + w - 12, y], [x + w, y + 12]], "morado", 0.9), poli([[x, y + h], [x + 12, y + h], [x, y + h - 12]], "morado", 0.9), poli([[x + w, y + h], [x + w - 12, y + h], [x + w, y + h - 12]], "morado", 0.9)],
      },
    ],
  };
};

/* ───────────── Sistema de coordenadas ───────────── */

const coordenadas = (): Diagrama => {
  const x = 40, y = 40, w = 480, h = 320, m = 20;
  const nc = 6, nf = 4;
  const ix0 = x + m, iy0 = y + m, iw = w - 2 * m, ih = h - 2 * m;
  const cw = iw / nc, fh = ih / nf;
  const marcas: Item[] = [];
  for (let i = 1; i < nc; i += 1) {
    const xx = ix0 + i * cw;
    marcas.push(seg([xx, y], [xx, iy0], AUX, false, 1), seg([xx, y + h], [xx, y + h - m], AUX, false, 1));
  }
  for (let j = 1; j < nf; j += 1) {
    const yy = iy0 + j * fh;
    marcas.push(seg([x, yy], [ix0, yy], AUX, false, 1), seg([x + w, yy], [x + w - m, yy], AUX, false, 1));
  }
  const rotulos: Item[] = [];
  for (let i = 0; i < nc; i += 1) rotulos.push(txt([ix0 + (i + 0.5) * cw, y + 14], String(i + 1), COTA, 12), txt([ix0 + (i + 0.5) * cw, y + h - 6], String(i + 1), COTA, 12));
  for (let j = 0; j < nf; j += 1) rotulos.push(txt([x + 10, iy0 + (j + 0.5) * fh + 4], "ABCD"[j], COTA, 12), txt([x + w - 10, iy0 + (j + 0.5) * fh + 4], "ABCD"[j], COTA, 12));
  return {
    label: "Sistema de coordenadas de un plano",
    pasos: [
      {
        texto: "El margen se divide en un número **par** de partes, de **25 a 75 mm**: **números** a lo largo de un lado y **letras mayúsculas** a lo largo del otro, empezando por el ángulo opuesto al cuadro de rotulación y repetidos en los lados opuestos.",
        items: [...hoja(x, y, w, h, m), rect(x + w - m - 150, y + h - m - 50, x + w - m, y + h - m, AUX), ...marcas, ...rotulos],
      },
      {
        texto: "Así cualquier detalle, añadido o modificación se localiza enseguida: este está en la casilla **C2**.",
        items: [rect(ix0 + cw, iy0 + 2 * fh, ix0 + 2 * cw, iy0 + 3 * fh, RES, 0.2), txt([ix0 + 1.5 * cw, iy0 + 2.5 * fh + 5], "C2", RES, 16)],
      },
    ],
  };
};

/* ───────────── Archivo de planos ───────────── */

const archivo = (): Diagrama => {
  const colgados: Item[] = [seg([40, 80], [220, 80], TINTA, false, 3)];
  for (let i = 0; i < 6; i += 1) colgados.push(rect(50 + i * 28, 80, 70 + i * 28, 200, TINTA, 0.06));
  const bandejas: Item[] = [];
  for (let i = 0; i < 5; i += 1) bandejas.push(rect(300, 90 + i * 24, 500, 108 + i * 24, TINTA, 0.06), seg([390, 99 + i * 24], [410, 99 + i * 24], AUX, false, 2));
  const rollos: Item[] = [];
  for (let i = 0; i < 4; i += 1) for (let j = 0; j < 2; j += 1) rollos.push({ t: "circ", c: [80 + i * 44, 300 + j * 44], r: 18, col: "verde", f: 0.1, w: 2 });
  const carpetas: Item[] = [seg([300, 270], [500, 270], TINTA, false, 3)];
  for (let i = 0; i < 6; i += 1) carpetas.push(poli([[310 + i * 32, 270], [336 + i * 32, 270], [336 + i * 32, 360], [310 + i * 32, 360]], "morado", 0.1));
  return {
    label: "Sistemas de archivo de planos",
    pasos: [
      {
        texto: "**Archivo vertical**: los planos cuelgan extendidos de unas varillas; se localizan enseguida y no se arrugan. **Archivo horizontal**: los planos se apilan en **bandejas** que se deslizan; ahorra espacio, pero cuesta más buscar.",
        items: [...colgados, txt([130, 230], "vertical", AUX, 14), ...bandejas, txt([400, 230], "horizontal (bandejas)", AUX, 14)],
      },
      {
        texto: "**En rollos**: cada proyecto, enrollado en un tubo; práctico para buscar proyectos completos. **Carpetas colgantes**, el más usado hoy: cada plano se **dobla a A4** y se guarda en carpetas que cuelgan de barras.",
        items: [...rollos, txt([146, 380], "rollos", AUX, 14), ...carpetas, txt([400, 385], "carpetas colgantes (A4)", AUX, 14)],
      },
    ],
  };
};

export const DIAGRAMAS_DT2_FORMATOS: Record<string, Diagrama> = {
  "d2-t20-tipos": tipos(),
  "d2-t20-alargados": alargados(),
  "d2-t20-senales": senales(),
  "d2-t20-coordenadas": coordenadas(),
  "d2-t20-archivo": archivo(),
};

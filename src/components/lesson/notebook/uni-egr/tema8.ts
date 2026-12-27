/** Expresión Gráfica; Tema 8: plano en CAD. Datos, cuentas y comprobación de los retos (sin React). Milímetros, y hacia arriba. */
export const LEVEL = "Expresión Gráfica; Tema 8";

export type V = readonly [number, number];
export type Capa = "0" | "Aristas" | "Ejes" | "Cotas" | "Ocultas" | "Rayado" | "Cajetin" | "Marco";
export type Item =
  | { k: "l"; a: V; b: V; c: Capa }
  | { k: "c"; o: V; r: number; c: Capa }
  | { k: "a"; o: V; r: number; a0: number; a1: number; c: Capa }
  | { k: "h"; pol: readonly V[]; sep: number }
  | { k: "ch" | "cv"; a: V; b: V; en: number; t: string }
  | { k: "cr"; o: V; r: number; ang: number; t: string; largo?: number }
  | { k: "t"; p: V; t: string; capa?: boolean };
/** `quita`: paso anterior (desde 0) cuyo trazado desaparece, porque la orden lo sustituye. */
export type Paso = { say: string; items: readonly Item[]; quita?: number };

export const l = (a: V, b: V, c: Capa = "Aristas"): Item => ({ k: "l", a, b, c });
export const circ = (o: V, r: number, c: Capa = "Aristas"): Item => ({ k: "c", o, r, c });
export const arco = (o: V, r: number, a0: number, a1: number, c: Capa = "Aristas"): Item => ({ k: "a", o, r, a0, a1, c });
export const ch = (a: V, b: V, en: number, t: string): Item => ({ k: "ch", a, b, en, t });
export const cv = (a: V, b: V, en: number, t: string): Item => ({ k: "cv", a, b, en, t });
/** `largo`: longitud de la línea de referencia, en píxeles del dibujo. */
export const cr = (o: V, r: number, ang: number, t: string, largo?: number): Item => ({ k: "cr", o, r, ang, t, largo });
export const tx = (p: V, t: string): Item => ({ k: "t", p, t });
export const poli = (pts: readonly V[], c: Capa = "Aristas"): Item[] => pts.map((p, i) => l(p, pts[(i + 1) % pts.length]!, c));
export const rect = (x0: number, y0: number, x1: number, y1: number, c: Capa = "Aristas") => poli([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], c);
export const cruz = (o: V, r: number): Item[] => [l([o[0] - r, o[1]], [o[0] + r, o[1]], "Ejes"), l([o[0], o[1] - r], [o[0], o[1] + r], "Ejes")];
export const polar = (o: V, r: number, grados: number): V => [o[0] + r * Math.cos((grados * Math.PI) / 180), o[1] + r * Math.sin((grados * Math.PI) / 180)];
/** Espejo respecto del eje x o del eje y que pasan por el origen. */
export const espejo = (p: V, eje: "x" | "y"): V => (eje === "x" ? [p[0], -p[1]] : [-p[0], p[1]]);

/** Tramos de rayado a 45° dentro de un polígono, cada `sep` mm. */
export function rayas(pol: readonly V[], sep: number): [V, V][] {
  const d = pol.map(([x, y]) => x - y);
  const paso = sep * Math.SQRT2;
  const out: [V, V][] = [];
  for (let k = Math.min(...d) + paso / 2; k < Math.max(...d); k += paso) {
    const ys: number[] = [];
    pol.forEach((a, i) => {
      const b = pol[(i + 1) % pol.length]!;
      const fa = a[0] - a[1] - k, fb = b[0] - b[1] - k;
      if (fa < 0 !== fb < 0) ys.push(a[1] + ((b[1] - a[1]) * fa) / (fa - fb));
    });
    ys.sort((p, q) => p - q);
    for (let i = 0; i + 1 < ys.length; i += 2) out.push([[ys[i]! + k, ys[i]!], [ys[i + 1]! + k, ys[i + 1]!]]);
  }
  return out;
}

/** Las capas que pide el enunciado (color de índice, grosor y tipo de línea), más la de rayado. */
export const CAPAS = [
  { n: "Aristas", color: 153, grosor: "0,30", tipo: "CONTINUOUS" },
  { n: "Ejes", color: 252, grosor: "0,15", tipo: "ACAD_ISO04W100" },
  { n: "Cotas", color: 7, grosor: "0,15", tipo: "CONTINUOUS" },
  { n: "Ocultas", color: 252, grosor: "0,15", tipo: "ACAD_ISO02W100" },
] as const;

/* ── A4 vertical: márgenes 20 a la izquierda y 10 en los demás lados; cajetín de 40 de alto ────────────── */
export const A4 = { ancho: 210, alto: 297, izq: 20, resto: 10, cajetin: 40 } as const;
export const UTIL = { ancho: A4.ancho - A4.izq - A4.resto, alto: A4.alto - 2 * A4.resto - A4.cajetin };
export const MARGENES: readonly Item[] = [
  ...rect(0, 0, 210, 297, "Marco"),
  ...rect(20, 10, 200, 287, "Cajetin"),
  l([20, 50], [200, 50], "Cajetin"),
  l([120, 10], [120, 50], "Cajetin"),
];
export const escalaCajetin = (e: string): Item[] => [tx([160, 30], `Escala ${e}`), tx([70, 30], "Nombre")];
export const ESCALAS = ["2:1", "1:1", "1:2", "1:5"] as const;
export type Escala = (typeof ESCALAS)[number];
export const factor = (e: Escala) => ({ "2:1": 2, "1:1": 1, "1:2": 0.5, "1:5": 0.2 })[e];
export const cabe = (ancho: number, alto: number, e: Escala) => ancho * factor(e) <= UTIL.ancho && alto * factor(e) <= UTIL.alto;

/* ── Reto 1: cada línea a su capa ─────────────────────────────────────────── */
export const OPCIONES_CAPA = ["0", "Aristas", "Ocultas", "Ejes", "Cotas"] as const;
/** Planta y alzado de un taco de 80 × 50 × 20 con un taladro de Ø20. Cada grupo se cambia de capa a la vez. */
export const GRUPOS: readonly { nombre: string; capa: Capa; items: readonly Item[]; boton: V }[] = [
  { nombre: "Contorno del alzado", capa: "Aristas", items: rect(0, 70, 80, 90), boton: [-14, 80] },
  { nombre: "Paredes del agujero en el alzado", capa: "Ocultas", items: [l([30, 70], [30, 90]), l([50, 70], [50, 90])], boton: [95, 86] },
  { nombre: "Eje del agujero en el alzado", capa: "Ejes", items: [l([40, 64], [40, 96])], boton: [40, 106] },
  { nombre: "Contorno de la planta", capa: "Aristas", items: rect(0, 0, 80, 50), boton: [-14, 25] },
  { nombre: "Circunferencia del agujero", capa: "Aristas", items: [circ([40, 25], 10)], boton: [62, 40] },
  { nombre: "Cruz de centro en la planta", capa: "Ejes", items: cruz([40, 25], 16), boton: [16, 25] },
  { nombre: "Cota del ancho", capa: "Cotas", items: [ch([0, 0], [80, 0], -14, "80")], boton: [95, -14] },
];
export const R1_INICIAL = GRUPOS.map(() => "0");
export function checkR1(v: readonly string[]) {
  const sin = v.filter((c) => c === "0").length;
  if (sin) return { ok: false, message: `Quedan ${sin} en la capa 0. Pulsa cada número hasta que la línea tome su capa.` };
  const mal = GRUPOS.findIndex((g, i) => v[i] !== g.capa);
  if (mal < 0) return { ok: true, message: "Eso es: aristas gruesas, ocultas a trazos, ejes de trazo y punto y cotas finas." };
  const g = GRUPOS[mal]!;
  return { ok: false, message: `Revisa el número ${mal + 1} (${g.nombre.toLowerCase()}): ${g.capa === "Ocultas" ? "¿se ve o lo tapa el material?" : g.capa === "Ejes" ? "marca un centro, no un borde." : g.capa === "Cotas" ? "es una medida, no una línea de la pieza." : "es un borde que se ve."}` };
}

/* ── Reto 2: la placa, orden a orden ──────────────────────────────────────── */
export const ORDENES = ["DESFASE", "CIRCULO", "SIMETRIA", "RECTANG", "EMPALME", "RECORTA"] as const;
export type Orden = (typeof ORDENES)[number];
const EJES0: Item[] = [l([-72, 0], [72, 0], "Ejes"), l([0, -38], [0, 38], "Ejes")];
const EJES2: Item[] = [...EJES0, l([-40, -14], [-40, 14], "Ejes"), l([40, -14], [40, 14], "Ejes")];
const HUECOS = [circ([0, 0], 14), circ([-40, 0], 7)];
const LADOS = rect(-60, -30, 60, 30);
const REDONDA: Item[] = [
  l([-48, 30], [48, 30]), l([60, 18], [60, -18]), l([48, -30], [-48, -30]), l([-60, -18], [-60, 18]),
  arco([48, 18], 12, 0, 90), arco([-48, 18], 12, 90, 180), arco([-48, -18], 12, 180, 270), arco([48, -18], 12, 270, 360),
];
const CON_MUESCA: Item[] = [...REDONDA.filter((_, i) => i !== 2), l([48, -30], [12, -30]), l([-12, -30], [-48, -30]), arco([0, -30], 12, 0, 180)];
export const PLACA2: readonly { orden: Orden; que: string; items: readonly Item[] }[] = [
  { orden: "DESFASE", que: "dos ejes paralelos, a 40 del central", items: EJES2 },
  { orden: "CIRCULO", que: "el agujero central de Ø28 y el izquierdo de Ø14", items: [...EJES2, ...HUECOS] },
  { orden: "SIMETRIA", que: "el agujero derecho, copiado del izquierdo", items: [...EJES2, ...HUECOS, circ([40, 0], 7)] },
  { orden: "RECTANG", que: "el contorno de 120 × 60", items: [...EJES2, ...HUECOS, circ([40, 0], 7), ...LADOS] },
  { orden: "EMPALME", que: "las cuatro esquinas con radio 12", items: [...EJES2, ...HUECOS, circ([40, 0], 7), ...REDONDA] },
  { orden: "CIRCULO", que: "una circunferencia de radio 12 en el borde inferior", items: [...EJES2, ...HUECOS, circ([40, 0], 7), ...REDONDA, circ([0, -30], 12)] },
  { orden: "RECORTA", que: "la media circunferencia de fuera y el trozo de borde", items: [...EJES2, ...HUECOS, circ([40, 0], 7), ...CON_MUESCA] },
];
export const PLACA2_INICIO = EJES0;
export const checkR2 = (n: number) =>
  n >= PLACA2.length
    ? { ok: true, message: "Placa terminada: cada orden ahorra repetir trazos y mantiene las medidas exactas." }
    : { ok: false, message: `Llevas ${n} de ${PLACA2.length} pasos. Elige la orden que consigue: ${PLACA2[n]!.que}.` };

/* ── Reto 3: ventana, escala y cajetín ───────────────────────────────────── */
/** Vistas que ocupan 190 × 340 mm a tamaño natural. */
export const PIEZA3 = { ancho: 190, alto: 340 } as const;
export type R3 = { e: Escala; c: Escala; m: "sí" | "no" };
export const R3_INICIAL: R3 = { e: "1:1", c: "1:1", m: "sí" };
export function checkR3(s: R3) {
  if (!cabe(PIEZA3.ancho, PIEZA3.alto, s.e)) return { ok: false, message: `A ${s.e} las vistas miden ${PIEZA3.ancho * factor(s.e)} × ${PIEZA3.alto * factor(s.e)} mm y el hueco es de ${UTIL.ancho} × ${UTIL.alto}: no caben.` };
  if (s.e !== "1:2") return { ok: false, message: "Caben, pero quedan diminutas. Elige la escala normalizada más grande que entre." };
  if (s.c !== s.e) return { ok: false, message: "El cajetín tiene que decir la misma escala que la ventana." };
  if (s.m !== "no") return { ok: false, message: "El marco de la ventana no puede salir en el PDF." };
  return { ok: true, message: "Eso es: ventana 1:2, el cajetín dice 1:2 y el marco no se imprime." };
}

/* ── Reto 4: el orden de trabajo ─────────────────────────────────────────── */
export const PASOS4 = ["Presentación A4 y cajetín", "Capas y vistas en Modelo", "Ventana a escala 1:2", "Acotar en el papel", "Guardar DWG y crear PDF"] as const;
export const R4_INICIAL: readonly number[] = [3, 4, 1, 0, 2];
export function checkR4(o: readonly number[]) {
  // Preparar el papel o dibujar en Modelo primero da igual: lo demás depende de lo anterior.
  const bien = o.join() === "0,1,2,3,4" || o.join() === "1,0,2,3,4";
  if (bien) return { ok: true, message: "Eso es: sin vistas no hay ventana, sin ventana no puedes acotar en el papel, y el PDF va al final." };
  const pos = (k: number) => o.indexOf(k);
  if (pos(2) < pos(1) || pos(2) < pos(0)) return { ok: false, message: "La ventana se abre en la presentación y enseña lo dibujado en Modelo: necesita las dos cosas antes." };
  if (pos(3) < pos(2)) return { ok: false, message: "Para acotar en el papel primero tiene que estar la ventana con su escala." };
  return { ok: false, message: "Guardar y crear el PDF va lo último, con todo terminado." };
}

/* ── Ejercicios resueltos: `dado` es la figura del enunciado y cada paso añade trazado ─────────────── */
export type Ejercicio = { dado: readonly Item[]; pasos: readonly Paso[] };

/** 1. Taco con escalón y taladro vertical: alzado y planta, capa a capa. */
const T1 = { largo: 100, fondo: 60, alto: 36, escalon: 16, x: 62, d: 18, cx: 28 } as const;
const t1Contorno = [...poli([[0, 80], [100, 80], [100, 96], [62, 96], [62, 116], [0, 116]]), ...rect(0, 0, 100, 60), l([62, 0], [62, 60]), circ([28, 30], 9)];
const t1Ejes = [l([28, 74], [28, 122], "Ejes"), ...cruz([28, 30], 14)];
const t1Ocultas = [l([19, 80], [19, 116], "Ocultas"), l([37, 80], [37, 116], "Ocultas")];
const t1Cotas = [
  ch([0, 0], [100, 0], -40, `${T1.largo}`), ch([0, 0], [62, 0], -26, `${T1.x}`), ch([0, 0], [28, 16], -12, `${T1.cx}`), cv([0, 0], [0, 60], -26, `${T1.fondo}`), cv([0, 0], [14, 30], -12, "30"),
  cv([0, 80], [0, 116], -12, `${T1.alto}`), cv([100, 80], [100, 96], 114, `${T1.escalon}`),
  cr([28, 30], 9, 50, `Ø${T1.d}`),
];
export const EJ1: Ejercicio = {
  dado: [...t1Contorno, ...t1Ejes, ...t1Ocultas, ...t1Cotas],
  pasos: [
    { say: "CAPA: crea Aristas (153; 0,30; CONTINUOUS) y ponla como actual. Dibuja el contorno visible de las dos vistas y la circunferencia del agujero, porque son bordes que se ven.", items: t1Contorno },
    { say: "Pasa a la capa Ejes (252; 0,15; ACAD_ISO04W100). Cruz de centro en la planta y eje en el alzado, sobresaliendo de la pieza: un cilindro siempre lleva eje.", items: t1Ejes },
    { say: "Capa Ocultas (252; 0,15; ACAD_ISO02W100): en el alzado, las paredes del agujero a 9 a cada lado del eje. Se trazan así porque las tapa el material.", items: t1Ocultas },
    { say: "Capa Cotas (7; 0,15). Cada medida una sola vez y donde mejor se vea la forma: el diámetro, en la vista donde el agujero es redondo.", items: t1Cotas },
  ],
};

/** 2. Brida ovalada: círculo central R35, orejas R20 a 55 del centro, tangentes. */
export const BR = { R: 35, r: 20, d: 55, D: 36, a: 16 } as const;
export const brTheta = (Math.acos((BR.R - BR.r) / BR.d) * 180) / Math.PI;
const g = polar([0, 0], BR.R, brTheta), p = polar([BR.d, 0], BR.r, brTheta);
const brEjes: Item[] = [l([-82, 0], [82, 0], "Ejes"), l([0, -42], [0, 42], "Ejes"), l([-55, -27], [-55, 27], "Ejes"), l([55, -27], [55, 27], "Ejes")];
const brCirc: Item[] = [circ([0, 0], 35, "0"), circ([55, 0], 20, "0"), circ([-55, 0], 20, "0")];
const brHuecos: Item[] = [circ([0, 0], 18), circ([55, 0], 8), circ([-55, 0], 8)];
const brTan1: Item[] = [l(g, p)];
const brTanTodas: Item[] = (["a", "b", "c"] as const).map((k) => {
  const f = (q: V): V => (k === "a" ? espejo(q, "x") : k === "b" ? espejo(q, "y") : espejo(espejo(q, "x"), "y"));
  return l(f(g), f(p));
});
const brArcos: Item[] = [
  arco([0, 0], 35, brTheta, 180 - brTheta), arco([0, 0], 35, 180 + brTheta, 360 - brTheta),
  arco([55, 0], 20, -brTheta, brTheta), arco([-55, 0], 20, 180 - brTheta, 180 + brTheta),
];
export const EJ2: Ejercicio = {
  dado: [...brEjes, ...brArcos, ...brTan1, ...brTanTodas, ...brHuecos, ch([-55, 0], [55, 0], -50, "110"), cr([0, 0], 35, 118, "R35"), cr([55, 0], 20, 40, "R20"), cr([0, 0], 18, 235, "Ø36"), cr([-55, 0], 8, 130, "2 × Ø16")],
  pasos: [
    { say: "Capa Ejes. Traza el eje horizontal y el central, y con DESFASE a 55 a cada lado saca los ejes de las dos orejas: 110 entre centros son 55 desde el medio.", items: brEjes },
    { say: "CIRCULO en cada cruce (referencia Intersección): radio 35 en el centro y radio 20 en los extremos. Todavía son líneas de construcción, porque sobrará parte.", items: brCirc },
    { say: "Capa Aristas: los tres agujeros. CIRCULO admite radio o diámetro: con la opción D das 36 y 16 sin dividir.", items: brHuecos },
    { say: "LINEA con la referencia Tangente en las dos circunferencias: pulsa arriba en la central y arriba en la de la derecha. AutoCAD calcula el punto exacto de contacto.", items: brTan1 },
    { say: "SIMETRIA de esa tangente respecto del eje horizontal y después de las dos respecto del vertical. Así las cuatro son idénticas.", items: brTanTodas },
    { say: "RECORTA los arcos interiores, los que quedan entre dos tangentes, y pasa los demás a la capa Aristas. Queda un contorno cerrado de cuatro arcos y cuatro rectas.", items: [...brArcos, ...brTan1, ...brTanTodas], quita: 1 },
  ],
};

/** 3. Placa 130 × 84 con esquinas R12, cuatro taladros concéntricos con ellas y agujero central. */
export const PL = { a: 130, b: 84, r: 12, d: 11, D: 44 } as const;
const plContorno = rect(0, 0, 130, 84);
const plRedonda: Item[] = [
  l([12, 0], [118, 0]), l([130, 12], [130, 72]), l([118, 84], [12, 84]), l([0, 72], [0, 12]),
  arco([118, 12], 12, 270, 360), arco([118, 72], 12, 0, 90), arco([12, 72], 12, 90, 180), arco([12, 12], 12, 180, 270),
];
const plUno: Item[] = [circ([12, 12], 5.5), ...cruz([12, 12], 10)];
const plResto: Item[] = ([[118, 12], [12, 72], [118, 72]] as V[]).flatMap((o) => [circ(o, 5.5), ...cruz(o, 10)]);
const plCentro: Item[] = [circ([65, 42], 22), ...cruz([65, 42], 28)];
export const EJ3: Ejercicio = {
  dado: [...plRedonda, ...plUno, ...plResto, ...plCentro, ch([0, 12], [130, 12], -20, "130"), cv([12, 0], [12, 84], -20, "84"), ch([12, 72], [118, 72], 96, "106"), cv([118, 12], [118, 72], 144, "60"), cr([118, 72], 12, 45, "R12"), cr([118, 12], 5.5, -45, "4 × Ø11"), cr([65, 42], 22, 80, "Ø44")],
  pasos: [
    { say: "Capa Aristas. RECTANG: primer punto 0,0 y segundo @130,84. La arroba cuenta desde el primer punto, así el tamaño es exacto.", items: plContorno },
    { say: "EMPALME con radio 12 en las cuatro esquinas. La opción Polilínea redondea las cuatro de una vez.", items: plRedonda, quita: 0 },
    { say: "CIRCULO de diámetro 11 con la referencia Centro sobre un arco del empalme. Añade su cruz en la capa Ejes: el agujero es concéntrico con la esquina.", items: plUno },
    { say: "SIMETRIA del agujero con su cruz respecto del eje vertical y luego del horizontal (por los puntos medios de los lados). Contesta que no borre el original.", items: plResto },
    { say: "Centro de la placa: rastrea desde los puntos medios y dibuja el agujero de diámetro 44 con sus ejes. 130 ÷ 2 = 65 y 84 ÷ 2 = 42.", items: plCentro },
  ],
};

/** 4. Casquillo con brida en corte: medio perfil, simetría, fondo y rayado. */
export const CQ = { brida: 90, largoBrida: 14, cuello: 56, largo: 38, taladro: 26, caja: 44, hondo: 9 } as const;
export const PERFIL: readonly V[] = [[0, 22], [0, 45], [14, 45], [14, 28], [38, 28], [38, 13], [9, 13], [9, 22]];
const cqEje = [l([-8, 0], [46, 0], "Ejes")];
const cqMedio = poli(PERFIL);
const cqEspejo = poli(PERFIL.map((q) => espejo(q, "x")));
const cqFondo = [l([0, -22], [0, 22]), l([9, -22], [9, 22]), l([38, -13], [38, 13])];
const cqRayado: Item[] = [{ k: "h", pol: PERFIL, sep: 3.5 }, { k: "h", pol: PERFIL.map((q) => espejo(q, "x")), sep: 3.5 }];
export const EJ4: Ejercicio = {
  dado: [...cqEje, ...cqMedio, ...cqEspejo, ...cqFondo, ...cqRayado,
    cv([0, -45], [0, 45], -14, "Ø90"), cv([38, -28], [38, 28], 52, "Ø56"), cv([38, -13], [38, 13], 44, "Ø26"), cv([0, -22], [0, 22], -6, "Ø44"),
    ch([0, -45], [14, -45], -54, "14"), ch([0, -45], [38, -28], -64, "38"), ch([0, 45], [9, 22], 54, "9")],
  pasos: [
    { say: "Capa Ejes: el eje de revolución. Sirve de referencia para todos los diámetros, que son el doble de lo que subes desde él.", items: cqEje },
    { say: "Capa Aristas, solo la mitad de arriba: LINEA por los puntos del perfil con radios 45, 28, 22 y 13 (la mitad de 90, 56, 44 y 26) y largos 9, 14 y 38.", items: cqMedio },
    { say: "SIMETRIA del medio perfil respecto del eje. En una pieza de revolución la mitad de abajo es idéntica: no se vuelve a medir.", items: cqEspejo },
    { say: "Con LINEA, las aristas que se ven al fondo del corte: la boca de diámetro 44, el escalón interior y la boca de diámetro 26. Sin ellas el dibujo está incompleto.", items: cqFondo },
    { say: "Capa de rayado, fina. SOMBREADO con el patrón ANSI31 pulsando dentro de cada mitad. Se raya solo el material cortado; el hueco queda en blanco.", items: cqRayado },
  ],
};

/** 5. Pletina de dos ojos en A4: elegir escala, ventana y acotar en el papel. */
export const PT = { ancho: 80, alto: 280, espesor: 40, sep: 40, entre: 200, d1: 36, d2: 30 } as const;
export const PT_CONJUNTO = { ancho: PT.ancho + PT.sep + PT.espesor, alto: PT.alto };
const ptModelo: Item[] = [
  l([0, 40], [0, 240]), l([80, 40], [80, 240]), arco([40, 240], 40, 0, 180), arco([40, 40], 40, 180, 360),
  circ([40, 40], 18), circ([40, 240], 15), ...cruz([40, 40], 26), ...cruz([40, 240], 22),
  ...rect(120, 0, 160, 280), ...[22, 58, 225, 255].map((y) => l([120, y], [160, y], "Ocultas")), l([114, 40], [166, 40], "Ejes"), l([114, 240], [166, 240], "Ejes"),
];
const enPapel = (i: Item): Item => {
  const P = (q: V): V => [70 + q[0] / 2, 90 + q[1] / 2];
  if (i.k === "l") return l(P(i.a), P(i.b), i.c);
  if (i.k === "c") return circ(P(i.o), i.r / 2, i.c);
  if (i.k === "a") return arco(P(i.o), i.r / 2, i.a0, i.a1, i.c);
  return i;
};
const hojaBase = [...MARGENES, tx([70, 30], "Nombre")];
export const EJ5: Ejercicio = {
  dado: [...ptModelo, ch([0, 40], [80, 40], -26, "80"), cv([160, 0], [160, 280], 188, "280"), cv([40, 40], [40, 240], -22, "200"), ch([120, 0], [160, 0], -26, "40"), cr([40, 240], 15, 130, "Ø30"), cr([40, 40], 18, 230, "Ø36")],
  pasos: [
    { say: "Presentación en A4 vertical: márgenes de 20 a la izquierda y 10 en el resto, y cajetín de 40. El hueco útil es 210 − 30 = 180 de ancho y 297 − 60 = 237 de alto.", items: hojaBase },
    { say: "Las vistas ocupan 80 + 40 + 40 = 160 de ancho y 280 de alto. A 1:1 el alto no cabe (280 es más que 237). A 1:2 son 80 × 140: caben y queda sitio para las cotas.", items: [] },
    { say: "VMULT para abrir la ventana y ZOOM 1/2xp para fijar la escala. Bloquea la ventana: así no cambia al usar la rueda del ratón.", items: ptModelo.map(enPapel) },
    { say: "Acota en el papel enganchando en las vistas. Miden 40 y 140 mm en la hoja, pero las cotas asociativas dicen la medida real: 80 y 280.", items: [ch([70, 110], [110, 110], 66, "80"), cv([150, 90], [150, 230], 178, "280"), cv([90, 110], [90, 210], 50, "200"), ch([130, 90], [150, 90], 66, "40"), cr([90, 210], 7.5, 130, "Ø30"), cr([90, 110], 9, 230, "Ø36")] },
    { say: "Anota «Escala 1:2» en el cajetín y pon el marco de la ventana en una capa que no se imprima.", items: [tx([160, 30], "Escala 1:2")] },
  ],
};

/** 6. Examen completo: chapa de 120 × 70 × 10, alzado y planta en A4. */
export const EX = { a: 120, b: 70, e: 10, sep: 30, d: 12, entre: 90, D: 32 } as const;
export const EX_CONJUNTO = { ancho: EX.a, alto: EX.b + EX.sep + EX.e };
const exPlanta: Item[] = [...rect(0, 0, 120, 70), circ([15, 35], 6), circ([105, 35], 6), circ([60, 35], 16), ...cruz([15, 35], 10), ...cruz([105, 35], 10), ...cruz([60, 35], 21)];
const exAlzado: Item[] = [...rect(0, 100, 120, 110), ...[9, 21, 44, 76, 99, 111].map((x) => l([x, 100], [x, 110], "Ocultas")), ...[15, 60, 105].map((x) => l([x, 96], [x, 114], "Ejes"))];
const a4 = (i: Item): Item => {
  const P = (q: V): V => [50 + q[0], 110 + q[1]];
  if (i.k === "l") return l(P(i.a), P(i.b), i.c);
  if (i.k === "c") return circ(P(i.o), i.r, i.c);
  return i;
};
export const EJ6: Ejercicio = {
  dado: [...exAlzado, ...exPlanta, ch([0, 0], [120, 0], -18, "120"), cv([0, 0], [0, 70], -14, "70"), cv([120, 100], [120, 110], 134, "10"), ch([15, 35], [105, 35], 82, "90"), cr([105, 35], 6, -40, "2 × Ø12"), cr([60, 35], 16, 50, "Ø32")],
  pasos: [
    { say: "Dibujo nuevo con acadiso.dwt y guárdalo ya como Vistas_NOMBRE_APELLIDOS.dwg. Presentación «Plano»: Microsoft Print to PDF.pc3, A4 vertical.", items: [...rect(0, 0, 210, 297, "Marco")] },
    { say: "En el papel, capa Cajetin: márgenes y cajetín a tamaño real, sin acotarlos.", items: hojaBase },
    { say: "En Modelo: la planta y, encima, el alzado alineado, cada línea en su capa. Ocupan 120 × 110 (70 de planta, 30 de separación y 10 de alzado).", items: [] },
    { say: "Escala: 2:1 daría 240 de ancho, más que los 180 útiles. 1:1 cabe. Abre la ventana y ponla con ZOOM 1xp.", items: [...exPlanta, ...exAlzado].map(a4) },
    { say: "Crea el estilo de cota y acota en el papel, en la capa Cotas. Los dos taladros iguales, una sola vez: 2 × Ø12.", items: [ch([50, 110], [170, 110], 60, "120"), cv([50, 110], [50, 180], 36, "70"), cv([170, 210], [170, 220], 193, "10"), ch([65, 145], [155, 145], 187, "90"), cr([65, 145], 6, -60, "2 × Ø12", 42), cr([110, 145], 16, -20, "Ø32")] },
    { say: "Cajetín: «Escala 1:1». Marco de la ventana en capa no imprimible, sin rejilla. Crea el PDF, ábrelo para revisarlo y sube el DWG y el PDF.", items: [tx([160, 30], "Escala 1:1")] },
  ],
};

export const EJ: readonly Ejercicio[] = [EJ1, EJ2, EJ3, EJ4, EJ5, EJ6];

import { lin, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";
import { EXPLANACION } from "@/components/lesson/datos-explanacion";

/**
 * Dibujo Técnico 2º Bachillerato, tema 7: axonométrico, caballera, cónico y acotados (RD 243/2022, saber B).
 * Una misma pieza (una casa: prisma con tejado a dos aguas) se dibuja en cada sistema. La visibilidad se calcula
 * con las normales de las caras (cuerpo convexo): una arista es vista si pertenece a una cara vista.
 */

const TINTA: Color = "blanco";
const SOL: Color = "naranja";
const AUX: Color = "azul";
const F = 1.3;
const fina = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, false, F);

type V3 = [number, number, number];
const resta = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cruz = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/* casa: x a lo largo (4), y en profundidad (3, hacia atrás), z hacia arriba; caballete a 3 */
const CASA_V: V3[] = [[0, 0, 0], [4, 0, 0], [4, 3, 0], [0, 3, 0], [0, 0, 2], [4, 0, 2], [4, 3, 2], [0, 3, 2], [0, 1.5, 3], [4, 1.5, 3]];
const CASA_F: number[][] = [[0, 1, 2, 3], [0, 1, 5, 4], [3, 2, 6, 7], [0, 4, 8, 7, 3], [1, 2, 6, 9, 5], [4, 5, 9, 8], [7, 8, 9, 6]];
const CENTRO: V3 = [2, 1.5, 1.4];

/** Aristas de un cuerpo convexo con su visibilidad: `ve(n, p)` dice si la cara de normal exterior n que pasa por p se ve. */
function aristas(ve: (n: V3, p: V3) => boolean) {
  const caras = CASA_F.map((f) => {
    const p = CASA_V[f[0]];
    let n = cruz(resta(CASA_V[f[1]], p), resta(CASA_V[f[2]], p));
    if (dot(n, resta(p, CENTRO)) < 0) n = [-n[0], -n[1], -n[2]];
    return { f, vis: ve(n, p) };
  });
  const mapa = new Map<string, { a: number; b: number; vis: boolean }>();
  for (const c of caras) {
    c.f.forEach((a, i) => {
      const b = c.f[(i + 1) % c.f.length];
      const k = a < b ? `${a}-${b}` : `${b}-${a}`;
      const e = mapa.get(k) ?? { a, b, vis: false };
      e.vis = e.vis || c.vis;
      mapa.set(k, e);
    });
  }
  return [...mapa.values()];
}
function dibuja(P: (p: V3) => Pt, ve: (n: V3, p: V3) => boolean, conOcultas = true): Item[] {
  return aristas(ve).filter((e) => e.vis || conOcultas).map((e) => seg(P(CASA_V[e.a]), P(CASA_V[e.b]), e.vis ? TINTA : "gris", !e.vis, e.vis ? 2.6 : 1.3));
}

/* ───────────── Lección 1: isométrica ───────────── */

const ESC = 42;
const c30 = Math.cos(Math.PI / 6);
const iso = (o: Pt) => (p: V3): Pt => [o[0] + (p[1] - p[0]) * c30 * ESC, o[1] + ((p[0] + p[1]) * 0.5 - p[2]) * ESC];
const veIso = (n: V3) => dot(n, [1, 1, 1]) > 1e-9;

const isometrica = (): Diagrama => {
  const P = iso([300, 170]);
  const ejes = [seg(P([0, 0, 0]), P([5.5, 0, 0]), AUX, false, 1.4), seg(P([0, 0, 0]), P([0, 4.5, 0]), AUX, false, 1.4), seg(P([0, 0, 0]), P([0, 0, 4]), AUX, false, 1.4), txt(P([5.8, 0, 0]), "X", AUX, 15), txt(P([0, 4.8, 0]), "Y", AUX, 15), txt(P([0, 0, 4.3]), "Z", AUX, 15)];
  const base = [[0, 0, 0], [4, 0, 0], [4, 3, 0], [0, 3, 0]].map((q) => P(q as V3));
  return {
    label: "Un sólido en perspectiva isométrica",
    pasos: [
      {
        texto: "Se dibujan los **ejes isométricos** (a 120°) y la **planta** en el plano XY, llevando las coordenadas de cada vértice sobre los ejes. En isométrica se suele dibujar a escala 1, sin reducir.",
        dura: 1,
        items: [...ejes, lin([...base, base[0]], TINTA, false, 2), ...base.map((q) => pt(q, "", TINTA))],
      },
      {
        texto: "Se levantan las **aristas verticales** con su altura, paralelas a Z, y se cierran la cara superior y el tejado: el vértice del hastial está sobre el punto medio del lado.",
        items: dibuja(P, veIso, false),
      },
      {
        texto: "El observador mira desde el lado positivo de los tres ejes. Una cara es **vista** si mira hacia él; una arista es vista si pertenece a una cara vista. Las demás, **ocultas**, se dibujan **discontinuas**.",
        items: dibuja(P, veIso, true).filter((it) => it.t === "seg" && it.d),
      },
    ],
  };
};

/* ───────────── Lección 2: caballera ───────────── */

const caballera = (): Diagrama => {
  const k = 0.5;
  const a = Math.PI / 4;
  const cab = (o: Pt) => (p: V3): Pt => [o[0] + (p[0] + k * Math.cos(a) * p[1]) * ESC, o[1] + (-p[2] - k * Math.sin(a) * p[1]) * ESC];
  /* cilindro de eje Y (bases frontales: circunferencias) y cilindro de eje Z (bases horizontales: elipses) */
  const C = cab([120, 260]);
  const r = 1.2, L = 3;
  const circ = (y: number) => Array.from({ length: 49 }, (_, i) => { const t = (i / 48) * 2 * Math.PI; return C([r * Math.cos(t), y, r + r * Math.sin(t)]); });
  /* tangentes comunes: generatrices de contorno, en la dirección de la fugante */
  const t0 = a + Math.PI / 2;
  const gen = [t0, t0 + Math.PI].map((t) => [C([r * Math.cos(t), 0, r + r * Math.sin(t)]), C([r * Math.cos(t), L, r + r * Math.sin(t)])] as [Pt, Pt]);
  const C2 = cab([390, 300]);
  const elipse = (z: number) => Array.from({ length: 49 }, (_, i) => { const t = (i / 48) * 2 * Math.PI; return C2([r * Math.cos(t), r * Math.sin(t), z]); });
  const cuadro = [[-r, -r], [r, -r], [r, r], [-r, r]].map(([x, y]) => C2([x, y, 0]));
  /* contorno del cilindro vertical: puntos extremos en x de la elipse */
  const ordenX = [...elipse(0)].sort((p, q) => p[0] - q[0]);
  const ext: [Pt, Pt] = [ordenX[0], ordenX[ordenX.length - 1]];
  return {
    label: "Circunferencias y cilindros en perspectiva caballera",
    pasos: [
      {
        texto: "En la **caballera** el plano frontal XZ es paralelo al cuadro: una circunferencia **frontal** se dibuja **sin deformar**. Un cilindro de eje Y tiene sus dos bases como circunferencias iguales, desplazadas por la fugante (aquí, 45° y $k = 0{,}5$).",
        items: [lin(circ(0), TINTA, false, 2.6), lin(circ(L), TINTA, false, 1.6), ...gen.map(([p, q]) => seg(p, q, TINTA, false, 2.6))],
      },
      {
        texto: "Una circunferencia **horizontal** (plano XY) se deforma en una **elipse**: se inscribe en el **paralelogramo** en que se convierte su cuadrado circunscrito, tangente en los puntos medios de los lados.",
        items: [lin([...cuadro, cuadro[0]], "gris", true, F), lin(elipse(0), SOL, false, 2.6)],
      },
      {
        texto: "Un cilindro de eje vertical: dos elipses iguales unidas por las **generatrices de contorno**, tangentes a ambas. Por eso conviene orientar las caras con círculos como **frontales**.",
        items: [lin(elipse(2.6), SOL, false, 2.6), seg(ext[0], [ext[0][0], ext[0][1] - 2.6 * ESC], SOL, false, 2.6), seg(ext[1], [ext[1][0], ext[1][1] - 2.6 * ESC], SOL, false, 2.6)],
      },
    ],
  };
};

/* ───────────── Lección 3: cónica oblicua (dos puntos de fuga) ───────────── */

const conica = (): Diagrama => {
  const E: V3 = [-3.5, -5.5, 1.6];
  const objetivo: V3 = [2, 1.5, 1.6];
  const fw0 = resta(objetivo, E);
  const fwL = Math.hypot(fw0[0], fw0[1]);
  const fw: V3 = [fw0[0] / fwL, fw0[1] / fwL, 0];
  const rt: V3 = [fw[1], -fw[0], 0];
  const f = 330;
  const O: Pt = [300, 160];
  const P = (p: V3): Pt => { const d = resta(p, E); const z = dot(d, fw); return [O[0] + (f * dot(d, rt)) / z, O[1] - (f * d[2]) / z]; };
  const fuga = (dir: V3): Pt => [O[0] + (f * dot(dir, rt)) / dot(dir, fw), O[1]];
  const FX = fuga([1, 0, 0]);
  const FY = fuga([0, 1, 0]);
  const ve = (n: V3, p: V3) => dot(n, resta(E, p)) > 1e-9;
  const lh = seg([Math.min(FX[0], FY[0]) - 30, O[1]], [Math.max(FX[0], FY[0]) + 30, O[1]], AUX, false, 1.4);
  const caja = aristas(ve).filter((e) => e.vis && e.a < 8 && e.b < 8);
  return {
    label: "Perspectiva cónica oblicua de una casa",
    pasos: [
      {
        texto: "Perspectiva **cónica oblicua**: las aristas horizontales de la casa no son paralelas al cuadro y fugan a **dos puntos de fuga**, $F_1$ y $F_2$, sobre la **línea del horizonte** (a la altura del ojo). Las verticales siguen verticales.",
        items: [lh, txt([Math.max(FX[0], FY[0]) + 36, O[1] + 4], "LH", AUX, 14, "start"), pt(FX, "F₁", AUX, -6, -10), pt(FY, "F₂", AUX, -6, -10), ...caja.map((e) => seg(P(CASA_V[e.a]), P(CASA_V[e.b]), TINTA, false, 2.6)), /* aristas en x fugan a F₁; en y, a F₂ */ ...[5, 1].map((i) => fina(P(CASA_V[i]), FX)), ...[4, 0].map((i) => fina(P(CASA_V[i]), FY))],
      },
      {
        texto: "El **hastial**: su vértice está en la vertical del punto medio del lado, a la altura del caballete. El punto medio se halla en perspectiva con las **diagonales** del rectángulo del lado.",
        items: [fina(P([0, 0, 0]), P([0, 3, 2])), fina(P([0, 3, 0]), P([0, 0, 2])), fina(P([0, 1.5, 0]), P([0, 1.5, 3])), ...dibuja(P, ve, false)],
      },
      {
        texto: "El **caballete** es paralelo a los aleros: fuga al **mismo punto** que ellos. Las rectas paralelas entre sí convergen siempre en el mismo punto de fuga.",
        items: [fina(P([4, 1.5, 3]), FX, SOL), seg(P([0, 1.5, 3]), P([4, 1.5, 3]), SOL, false, 2.6)],
      },
    ],
  };
};

/* ───────────── Lección 4: explanación (planos acotados) ───────────── */


const explanacion = (): Diagrama => {
  const { curva, borde, i, ceros } = EXPLANACION;
  const curvas = [10, 11, 12, 13, 14].flatMap((c) => { const [a, b] = curva(c); return [fina(a, b, "verde"), txt([b[0] + 6, b[1] + 4], String(c), "verde", 13, "start")]; });
  return {
    label: "Explanación en desmonte: talud y línea de ceros",
    pasos: [
      {
        texto: "El **terreno** se representa por sus **curvas de nivel** (cotas 10 a 14 m). Se quiere una **plataforma horizontal** de cota 10 cuyo borde es la recta gruesa: detrás del borde el terreno es más alto, así que hay que **excavar** (desmonte).",
        items: [...curvas, seg(borde[0], borde[1], TINTA, false, 3.2), txt([borde[0][0] - 6, borde[0][1] + 4], "10", TINTA, 13, "end")],
      },
      {
        texto: "El **talud** de desmonte es un plano inclinado (aquí 1:1) que sube desde el borde. Sus horizontales son **paralelas al borde**, a una distancia igual al **intervalo** $i$ por cada metro: cotas 11, 12…",
        items: [1, 2, 3].flatMap((k) => [seg([120, 300 - k * i], [560, 300 - k * i], AUX, true, 1.4), txt([112, 300 - k * i + 4], String(10 + k), AUX, 13, "end")]),
      },
      {
        texto: "Donde una horizontal del talud corta a la curva de nivel **de la misma cota**, el talud llega al terreno. Uniendo esos puntos se obtiene la **línea de ceros**: el límite de la excavación.",
        items: [...ceros.map((p) => pt(p, "", SOL)), seg(ceros[0], ceros[2], SOL, false, 3.2)],
      },
      {
        texto: "Si la plataforma quedara **por encima** del terreno habría que rellenar (**terraplén**): el talud baja desde el borde, con su propia pendiente, y el método es el mismo.",
        items: [txt([300, 225], "desmonte", SOL, 15)],
      },
    ],
  };
};

/* ───────────── Lección 5: el mismo objeto en cada sistema ───────────── */

const sistemas = (): Diagrama => {
  const k = 0.5, a = Math.PI / 4;
  const cab = (p: V3): Pt => [190 + (p[0] + k * Math.cos(a) * p[1]) * ESC, 260 + (-p[2] - k * Math.sin(a) * p[1]) * ESC];
  const D: V3 = [k * Math.cos(a), -1, k * Math.sin(a)];
  /* diédrico: alzado (mira desde delante, y < 0) y planta bajo la LT */
  const LTy = 190;
  const alz = (p: V3): Pt => [200 + p[0] * ESC, LTy - p[2] * ESC];
  const pla = (p: V3): Pt => [200 + p[0] * ESC, LTy + 20 + (3 - p[1]) * ESC];
  return {
    label: "El mismo objeto en cada sistema de representación",
    pasos: [
      {
        texto: "**Diédrico**: alzado y planta. Da las **medidas exactas** para construir, pero hay que leer las vistas juntas para entender la forma.",
        solo: true,
        items: [seg([150, LTy], [430, LTy], TINTA, false, 1.6), txt([436, LTy + 5], "LT", TINTA, 13, "start"), ...dibuja(alz, (n) => n[1] < -1e-9, true), ...dibuja(pla, (n) => n[2] > 1e-9, true)],
      },
      {
        texto: "**Isométrica**: una sola imagen que muestra la forma y conserva las medidas en las tres direcciones de los ejes. Útil para piezas industriales.",
        solo: true,
        items: dibuja(iso([300, 170]), veIso, true),
      },
      {
        texto: "**Caballera**: la cara frontal en verdadera magnitud. Rápida a mano alzada y cómoda si la pieza tiene una cara con círculos.",
        solo: true,
        items: dibuja(cab, (n) => dot(n, D) > 1e-9, true),
      },
      {
        texto: "**Cónica**: la imagen más **realista**, como la ve el ojo, pero las medidas no se conservan. Se usa para presentar arquitectura. En un proyecto se **combinan** los sistemas según lo que haya que comunicar.",
        solo: true,
        items: conica().pasos.slice(0, 3).flatMap((p) => p.items).filter((it) => !(it.t === "seg" && it.c === "gris" && !it.d)),
      },
    ],
  };
};

export const DIAGRAMAS_DT2_SISTEMAS: Record<string, Diagrama> = {
  "d2-7-isometrica": isometrica(),
  "d2-7-caballera": caballera(),
  "d2-7-conica": conica(),
  "d2-7-explanacion": explanacion(),
  "d2-7-sistemas": sistemas(),
};

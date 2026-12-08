import { lin, poli, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Dibujo Técnico 2º Bachillerato, tema 13 del libro (Donostiarra): sistema axonométrico ortogonal (isométrico).
 * Perspectiva de cuerpos (con partes ocultas calculadas), tetraedro, secciones del cono y paso del diédrico al
 * axonométrico. Proyección isométrica sin reducir: X hacia abajo a la derecha, Y hacia abajo a la izquierda, Z arriba.
 */

type P3 = [number, number, number];
const TINTA: Color = "blanco";
const AUX: Color = "gris";
const RES: Color = "rojo";
const C30 = Math.cos(Math.PI / 6), S30 = 0.5;
const isoEn = (O: Pt, s = 1) => (p: P3): Pt => [O[0] + s * (p[0] * C30 - p[1] * C30), O[1] + s * (p[0] * S30 + p[1] * S30 - p[2])];
const RAD = Math.PI / 180;

/** Ejes del sistema desde O. */
const ejes = (I: (p: P3) => Pt, l = 150): Item[] => [
  seg(I([0, 0, 0]), I([l, 0, 0]), AUX, false, 1.2), seg(I([0, 0, 0]), I([0, l, 0]), AUX, false, 1.2), seg(I([0, 0, 0]), I([0, 0, l * 1.1]), AUX, false, 1.2),
  txt(I([l + 12, 0, 0]), "X", AUX, 15), txt(I([0, l + 12, 0]), "Y", AUX, 15), txt(I([0, 0, l * 1.1 + 12]), "Z", AUX, 15),
];



/** Aristas de un poliedro convexo con su visibilidad: una cara se ve si su normal exterior apunta al observador (1, 1, 1). */
function aristas(vs: P3[], caras: number[][], I: (p: P3) => Pt, col: Color = TINTA, w = 2.4): Item[] {
  const cen: P3 = [0, 1, 2].map((j) => vs.reduce((acc, v) => acc + v[j], 0) / vs.length) as P3;
  const visible = caras.map((f) => {
    const [a, b, c] = f.map((i) => vs[i]);
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    if (n[0] * (a[0] - cen[0]) + n[1] * (a[1] - cen[1]) + n[2] * (a[2] - cen[2]) < 0) n = n.map((x) => -x);
    return n[0] + n[1] + n[2] > 1e-9;
  });
  const mapa = new Map<string, boolean>();
  caras.forEach((f, k) => f.forEach((i, j) => {
    const a = i, b = f[(j + 1) % f.length];
    const key = a < b ? `${a}-${b}` : `${b}-${a}`;
    mapa.set(key, (mapa.get(key) ?? false) || visible[k]);
  }));
  return [...mapa.entries()].map(([key, vis]) => { const [a, b] = key.split("-").map(Number); return seg(I(vs[a]), I(vs[b]), col, vis ? false : "6 5", w); });
}

/* ───────────── Perspectiva de cuerpos ───────────── */

const cuerpos = (): Diagrama => {
  const I = isoEn([300, 170], 1.15);
  const c: P3 = [70, 70, 0];
  /* pirámide hexagonal */
  const r = 50, Hp = 120;
  const base = Array.from({ length: 6 }, (_, k) => [c[0] + r * Math.cos(k * 60 * RAD), c[1] + r * Math.sin(k * 60 * RAD), 0] as P3);
  const V: P3 = [c[0], c[1], Hp];
  const piramide: Item[] = [
    ...aristas([...base, V], [[0, 1, 2, 3, 4, 5], ...base.map((_, i) => [i, (i + 1) % 6, 6])], I),
    pt(I(V), "V", TINTA, 8, -6),
  ];
  /* cono de revolución */
  const R = 55, Hc = 125;
  const circ = (z: number) => Array.from({ length: 145 }, (_, k) => I([c[0] + R * Math.cos((k * 2.5) * RAD), c[1] + R * Math.sin((k * 2.5) * RAD), z]));
  const bc = circ(0);
  const Vc = I([c[0], c[1], Hc]);
  const tang: number[] = [];
  for (let k = 0; k < 144; k += 1) {
    const f = (j: number) => { const q = bc[j], q2 = bc[j + 1]; return (q[0] - Vc[0]) * (q2[1] - q[1]) - (q[1] - Vc[1]) * (q2[0] - q[0]); };
    if (Math.sign(f(k)) !== Math.sign(f(k + 1 > 143 ? 0 : k + 1))) tang.push(k + 1);
  }
  const [t1, t2] = tang.length >= 2 ? [tang[0], tang[1]] : [0, 72];
  /* el arco de delante es el que contiene el punto de mayor x + y (θ = 45°, k = 18) */
  const delanteEn = (k: number) => (k >= t1 && k <= t2) === (18 >= t1 && 18 <= t2);
  const arcoBase = (pts: Pt[], vis: (k: number) => boolean): Item[] => {
    const out: Item[] = [];
    let tramo: Pt[] = [pts[0]], v0 = vis(0);
    for (let k = 1; k < pts.length; k += 1) {
      const vk = vis(k);
      tramo.push(pts[k]);
      if (vk !== v0 || k === pts.length - 1) { out.push(lin(tramo, TINTA, v0 ? false : "6 5", 2.4)); tramo = [pts[k]]; v0 = vk; }
    }
    return out;
  };
  const cono: Item[] = [...arcoBase(bc, delanteEn), seg(Vc, bc[t1], TINTA, false, 2.4), seg(Vc, bc[t2], TINTA, false, 2.4), pt(Vc, "V", TINTA, 8, -6)];
  /* cilindro de revolución */
  const top = circ(100);
  let iMin = 0, iMax = 0;
  bc.forEach((p, k) => { if (p[0] < bc[iMin][0]) iMin = k; if (p[0] > bc[iMax][0]) iMax = k; });
  const delanteCil = (k: number) => { const a = Math.min(iMin, iMax), b = Math.max(iMin, iMax); return (k >= a && k <= b) === (18 >= a && 18 <= b); };
  const cilindro: Item[] = [lin(top, TINTA, false, 2.4), ...arcoBase(bc, delanteCil), seg(bc[iMin], top[iMin], TINTA, false, 2.4), seg(bc[iMax], top[iMax], TINTA, false, 2.4), seg(I([c[0], c[1], -10]), I([c[0], c[1], 112]), AUX, "10 4 2 4", 1.2)];
  return {
    label: "Perspectiva isométrica de cuerpos geométricos",
    pasos: [
      {
        texto: "**Pirámide hexagonal** con la base en $XOY$: se dibuja la base en perspectiva, se levanta la altura sobre su centro y se une el vértice $V$. Las aristas que quedan detrás del cuerpo se dibujan **ocultas**.",
        solo: true,
        items: [...ejes(I), poli(base.map(I), TINTA, 0.06), ...piramide],
      },
      {
        texto: "**Cono de revolución** de eje paralelo a $Z$: la base es una **elipse**. El contorno aparente lo forman las dos generatrices **tangentes** a la elipse desde $V$; el arco de la base que queda detrás, entre ellas, está oculto.",
        solo: true,
        items: [...ejes(I), ...cono],
      },
      {
        texto: "**Cilindro de revolución**: dos elipses iguales y, como contorno, las generatrices que pasan por los extremos del eje mayor. La mitad trasera de la base inferior queda oculta.",
        solo: true,
        items: [...ejes(I), ...cilindro],
      },
    ],
  };
};

/* ───────────── Tetraedro ───────────── */

const tetraedro = (): Diagrama => {
  const I = isoEn([300, 175], 1.2);
  const a = 120;
  const A: P3 = [30, 20, 0], B: P3 = [30, 20 + a, 0];
  const N: P3 = [30, 20 + a / 2, 0];
  const hc = (a * Math.sqrt(3)) / 2;
  const C: P3 = [30 + hc, 20 + a / 2, 0];
  const O: P3 = [30 + hc / 3, 20 + a / 2, 0];
  const h = a * Math.sqrt(2 / 3);
  const D: P3 = [O[0], O[1], h];
  return {
    label: "Perspectiva isométrica de un tetraedro con una cara en XOY",
    pasos: [
      {
        texto: "La cara $ABC$ está en el plano $XOY$, con la arista $AB$ **paralela al eje $Y$**. Su altura $CN$ es paralela a $X$.",
        items: [...ejes(I), poli([A, B, C].map(I), TINTA, 0.08), pt(I(A), "A", TINTA, -16, 4), pt(I(B), "B", TINTA, -6, 16), pt(I(C), "C", TINTA, 8, 10), seg(I(N), I(C), AUX, true, 1.2), pt(I(N), "N", AUX, -16, 4)],
      },
      {
        texto: "El centro $O$ de la cara está a un tercio de $NC$ desde $N$. Sobre él se levanta, paralela a $Z$, la **altura** del tetraedro, $h = a\\sqrt{2/3}$, que se halla aparte en verdadera magnitud.",
        items: [pt(I(O), "O", AUX, 8, 12), seg(I(O), I(D), AUX, "8 4", 1.4), txt([I(O)[0] + 10, (I(O)[1] + I(D)[1]) / 2], "h", RES, 16, "start")],
      },
      {
        texto: "Se une el vértice $D$ con $A$, $B$ y $C$. Las aristas que solo pertenecen a caras que no se ven quedan **ocultas**.",
        items: [...aristas([A, B, C, D], [[0, 1, 2], [0, 1, 3], [1, 2, 3], [0, 2, 3]], I, RES, 2.8), pt(I(D), "D", RES, 8, -6)],
      },
    ],
  };
};

/* ───────────── Secciones del cono ───────────── */

const seccionesCono = (): Diagrama => {
  const I = isoEn([300, 230], 1.1);
  const R = 70, H = 150;
  const base = Array.from({ length: 121 }, (_, k) => I([R * Math.cos(k * 3 * RAD), R * Math.sin(k * 3 * RAD), 0]));
  const V = I([0, 0, H]);
  const cono: Item[] = [lin(base, TINTA, false, 2), seg(V, I([R * Math.cos(-45 * RAD), R * Math.sin(-45 * RAD), 0]), TINTA, false, 2), seg(V, I([R * Math.cos(135 * RAD), R * Math.sin(135 * RAD), 0]), TINTA, false, 2), seg(I([0, 0, -12]), I([0, 0, H + 15]), AUX, "10 4 2 4", 1.1)];
  /* plano z = z0 + m·(x cos φ + y sen φ): cada generatriz V + t·(R cosθ, R sinθ, −H) lo corta en t = (H − z0)/(H + m R cos(θ − φ)) */
  const seccion = (z0: number, m: number, fi = 0): P3[] => {
    const out: P3[] = [];
    for (let k = -179; k <= 179; k += 1) {
      const th = k * RAD;
      const t = (H - z0) / (H + m * R * Math.cos(th - fi));
      if (t > 0 && t <= 1.0001) out.push([t * R * Math.cos(th), t * R * Math.sin(th), H - t * H]);
    }
    return out;
  };
  const elipseH = seccion(70, 0);
  const elipseO = seccion(55, 0.55);
  const m = H / R;
  const par = seccion(H - m * R * 0.35, m, 225 * RAD);
  const genAux = (z0: number, mm: number) => [0, 60, 120, 180, 240, 300].map((g) => {
    const th = g * RAD;
    const t = (H - z0) / (H + mm * R * Math.cos(th));
    return t > 0 && t <= 1 ? [seg(V, I([R * Math.cos(th), R * Math.sin(th), 0]), AUX, false, 1), pt(I([t * R * Math.cos(th), t * R * Math.sin(th), H - t * H]), "", RES)] : [];
  }).flat();
  return {
    label: "Secciones planas de un cono en perspectiva isométrica",
    pasos: [
      {
        texto: "Un plano **perpendicular al eje** corta al cono según una **circunferencia**, que en perspectiva es una elipse con el eje mayor horizontal.",
        solo: true,
        items: [...cono, lin(elipseH.map(I), RES, false, 2.8)],
      },
      {
        texto: "Un plano **oblicuo** que corta a todas las generatrices da una **elipse**. Se obtiene por puntos: cada generatriz corta al plano en un punto de la sección.",
        solo: true,
        items: [...cono, ...genAux(55, 0.55), lin([...elipseO, elipseO[0]].map(I), RES, false, 2.8)],
      },
      {
        texto: "Si el plano es **paralelo a una generatriz**, la sección es una **parábola**; si es paralelo a dos, una **hipérbola**. Se trazan igual, por generatrices.",
        solo: true,
        items: [...cono, lin(par.map(I), RES, false, 2.8), seg(I(par[0]), I(par[par.length - 1]), RES, false, 2)],
      },
    ],
  };
};

/* ───────────── Del diédrico al axonométrico ───────────── */

const desdeDiedrico = (): Diagrama => {
  /* a la izquierda, el diédrico; a la derecha, la isométrica */
  const LT = 200, x0 = 40;
  const d = 70, a = 45, cc = 80;
  const P1: Pt = [x0 + d, LT + a], P2: Pt = [x0 + d, LT - cc], O: Pt = [x0, LT];
  const I = isoEn([470, 200], 1.0);
  const P: P3 = [d, a, cc];
  /* recta por sus trazas H (en XOY) y V (en XOZ) */
  const H: P3 = [40, 70, 0], Vt: P3 = [120, 0, 90];
  /* plano por sus cortes con los ejes */
  const Nx: P3 = [140, 0, 0], Hy: P3 = [0, 110, 0], Vz: P3 = [0, 0, 120];
  return {
    label: "Del sistema diédrico al axonométrico",
    pasos: [
      {
        texto: "Un punto $P$ dado en **diédrico** queda fijado por tres medidas: su distancia $d$ a un plano de perfil de referencia, su **alejamiento** $a$ y su **cota** $c$.",
        items: [seg([x0 - 20, LT], [x0 + 160, LT], TINTA, false, 2), seg([x0, LT - 110], [x0, LT + 80], AUX, true, 1.2), pt(P1, "P′", "naranja", 8, 14), pt(P2, "P″", "azul", 8, -6), seg(P1, P2, AUX, true, 1.2), txt([(O[0] + P1[0]) / 2, LT - 8], "d", RES, 15), txt([P1[0] + 10, LT + a / 2 + 4], "a", RES, 15, "start"), txt([P2[0] + 10, LT - cc / 2], "c", RES, 15, "start"), pt(O, "O", TINTA, -14, 16)],
      },
      {
        texto: "En la perspectiva se llevan $d$ sobre $X$, $a$ paralela a $Y$ y $c$ paralela a $Z$ (reducidas con el coeficiente del sistema si se quiere la perspectiva exacta). Se obtienen $P'$ en $XOY$ y el punto $P$.",
        items: [...ejes(I, 160), seg(I([0, 0, 0]), I([d, 0, 0]), RES, false, 2), seg(I([d, 0, 0]), I([d, a, 0]), RES, false, 2), seg(I([d, a, 0]), I(P), RES, false, 2), pt(I([d, a, 0]), "P′", "naranja", -20, 6), pt(I(P), "P", RES, 8, -6)],
      },
      {
        texto: "Una **recta** pasa a axonometría por sus trazas $H$ (en $XOY$) y $V$ (en $XOZ$), situadas igual. Y un **plano**, por los puntos $N$, $H$ y $V$ donde corta a los ejes: sus trazas son los lados del triángulo.",
        items: [seg(I(H), I(Vt), "verde", false, 2.6), pt(I(H), "H", "verde", -16, 8), pt(I(Vt), "V", "verde", 8, -6), poli([Nx, Hy, Vz].map(I), "morado", 0.08), pt(I(Nx), "N", "morado", 8, 6), pt(I(Hy), "H", "morado", -16, 6), pt(I(Vz), "V", "morado", -16, -4)],
      },
    ],
  };
};

export const DIAGRAMAS_DT2_AXONOMETRICO: Record<string, Diagrama> = {
  "d2-t13-cuerpos": cuerpos(),
  "d2-t13-tetraedro": tetraedro(),
  "d2-t13-secciones-cono": seccionesCono(),
  "d2-t13-desde-diedrico": desdeDiedrico(),
};

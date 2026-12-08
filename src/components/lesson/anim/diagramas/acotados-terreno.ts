import { img, lin, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Dibujos de teoría del tema 13 sobre el terreno: para qué sirve el sistema, cota y desnivel, curvas de nivel, perfiles, desmonte
 * y terraplén, explanación y símbolos topográficos (págs. 115-117 del libro).
 * Como en `acotados-espacio.ts`, todo sale de un modelo: una colina definida por su función de cota, de la que se calculan las
 * curvas de nivel, su vista en el espacio (con las partes ocultas quitadas), los perfiles y las líneas de desmonte y terraplén.
 */

type P3 = [number, number, number];
type V2 = [number, number];
const AUX: Color = "gris";
const C_E: Color = "verde";
const C_P: Color = "naranja";
const C_H: Color = "azul";
const DES: Color = "rojo";
const TER: Color = "azul";
const CAM: Color = "amarillo";

/** Relleno sin borde. */
const mancha = (p: Pt[], c: Color, f: number): Item => ({ t: "poli", p, c, f, w: 0 });
const rot = (p: Pt, s: string, c: Color, dx = 0, dy = 0, size = 16, anchor: "start" | "middle" | "end" = "middle"): Item => txt([p[0] + dx, p[1] + dy], s, c, size, anchor);

/* ───────────── Vista en el espacio y dibujo (como en acotados-espacio.ts) ───────────── */

const EX = 20;
const EY = 262;
/** Perspectiva: el fondo se aleja hacia arriba y a la derecha (algo más alzada que en acotados-espacio, para ver el relieve). */
const FX = 0.5, FY = 0.55;
const S = (p: P3): Pt => [EX + p[0] + FX * p[1], EY - (FY * p[1] + p[2])];
const AN = 250;
const FO = 150;
const DX = 420;
const DY = 262;
const KD = 1.4;
/** Planta (el dibujo acotado), vista desde arriba, algo ampliada. */
const D = (x: number, y: number): Pt => [DX + KD * x, DY - KD * y];

const plano = (c: Color = AUX, f = 0.1): Item => ({ t: "poli", p: [S([0, 0, 0]), S([AN, 0, 0]), S([AN, FO, 0]), S([0, FO, 0])], c, f, w: 1.6 });
/** Contorno del plano de comparación en el dibujo. */
const marcoPlanta = (): Item => ({ t: "poli", p: [D(0, 0), D(AN, 0), D(AN, FO), D(0, FO)], c: AUX, f: 0.05, w: 1.4 });
const titulos = (alto: number, izq = "En el espacio", der = "En el dibujo"): Item[] => [
  txt([S([AN / 2 + 40, 0, 0])[0], EY - alto], izq, AUX, 15), txt([D(AN / 2, 0)[0], EY - alto], der, AUX, 15),
];

/* ───────────── La colina ───────────── */

/** Centro y semiejes de la colina (en planta), altura y escala vertical (px por metro en la vista en el espacio). */
const CX = 125, CY = 75, RX = 62, RY = 38, HM = 52, KV = 1.9;
/** La base de la colina (cota 0) está en s = S0: así el terreno acaba dentro del plano. */
const S0 = 1.45;
const E0 = Math.exp(-S0 * S0);
/** Forma irregular: donde `rr` es pequeño las curvas se juntan (ladera abrupta), donde es grande se separan. */
const rr = (t: number) => 1 + 0.2 * Math.cos(t - 0.4) + 0.08 * Math.cos(2 * t + 1.2);
const cotaColina = (x: number, y: number): number => {
  const X = (x - CX) / RX, Y = (y - CY) / RY;
  const s = Math.hypot(X, Y) / rr(Math.atan2(Y, X));
  return Math.max(0, HM * (Math.exp(-s * s) - E0));
};
const sCota = (h: number) => Math.sqrt(-Math.log(h / HM + E0));
const enCurva = (h: number, t: number): V2 => {
  const k = sCota(h) * rr(t);
  return [CX + RX * k * Math.cos(t), CY + RY * k * Math.sin(t)];
};
/** Curva de nivel de cota `h` en planta (cerrada). */
const curva = (h: number, n = 140): V2[] => Array.from({ length: n + 1 }, (_, i) => enCurva(h, (i / n) * 2 * Math.PI));
const NIVELES = [10, 20, 30, 40];

/** Un punto del espacio queda oculto si, mirando hacia el observador (delante y arriba), la colina lo tapa. */
const oculto = (p: P3): boolean => {
  for (let t = 1.5; t < 260; t += 1.5) {
    const y = p[1] - t;
    if (y < 0) return false;
    if (cotaColina(p[0] + FX * t, y) * KV > p[2] + FY * t + 0.4) return true;
  }
  return false;
};
/** Trozos visibles de una línea del espacio. */
const visibles = (pts: P3[]): Pt[][] => {
  const trozos: Pt[][] = [];
  let act: Pt[] = [];
  for (const p of pts) {
    if (oculto(p)) {
      if (act.length > 1) trozos.push(act);
      act = [];
    } else act.push(S(p));
  }
  if (act.length > 1) trozos.push(act);
  return trozos;
};

/** Contorno aparente de la colina en el espacio (arriba) y su pie (abajo), por franjas verticales de la imagen. */
const silueta = (() => {
  const arriba = new Map<number, number>();
  const abajo = new Map<number, number>();
  for (let x = 0; x <= AN; x += 1.25) {
    for (let y = 0; y <= FO; y += 1.25) {
      const z = cotaColina(x, y) * KV;
      if (z <= 0.2) continue;
      const [sx, sy] = S([x, y, z]);
      const b = Math.round(sx / 3);
      arriba.set(b, Math.min(arriba.get(b) ?? Infinity, sy));
      abajo.set(b, Math.max(abajo.get(b) ?? -Infinity, sy));
    }
  }
  const bs = [...arriba.keys()].sort((a, b) => a - b);
  const suave = (m: Map<number, number>) => bs.map((b, i): Pt => {
    const vec = bs.slice(Math.max(0, i - 2), i + 3).map((k) => m.get(k)!);
    return [b * 3, vec.reduce((a, v) => a + v, 0) / vec.length];
  });
  return { arriba: suave(arriba), abajo: suave(abajo) };
})();

/** La colina en el espacio: relleno, contorno aparente y pie. */
const colinaEspacio = (): Item[] => [
  mancha([...silueta.arriba, ...[...silueta.abajo].reverse()], C_E, 0.13),
  lin(silueta.arriba, C_E, false, 3.4),
];
/** Curva de nivel en el espacio, solo lo que se ve. */
const curvaEspacio = (h: number, c: Color = C_H, w = 2.6): Item[] => visibles(curva(h, 220).map(([x, y]) => [x, y, h * KV])).map((t) => lin(t, c, false, w));

/** Curvas de nivel en planta, rotuladas a lo largo de la dirección `tRot` (en la ladera suave, donde caben los números). */
const curvasPlanta = (map: (x: number, y: number) => Pt, tRot = 0.4, c: Color = C_H, w = 2.6): Item[] => [
  ...NIVELES.map((h) => lin(curva(h).map(([x, y]) => map(x, y)), c, false, w)),
  ...NIVELES.map((h) => { const q = enCurva(h, tRot); return rot(map(q[0], q[1]), String(h), c, 0, 6, 15); }),
];

/* ───────────── Para qué sirve ───────────── */

/** Camino recto que cruza la ladera de la colina con pendiente constante. */
const CAM_A: V2 = [18, 40], CAM_B: V2 = [236, 66];
const CAM_ZA = 6, CAM_ZB = 12;

const uso = (): Diagrama => {
  const n = 80;
  const muestras = Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const p: V2 = [CAM_A[0] + (CAM_B[0] - CAM_A[0]) * t, CAM_A[1] + (CAM_B[1] - CAM_A[1]) * t];
    return { p, dif: cotaColina(p[0], p[1]) - (CAM_ZA + (CAM_ZB - CAM_ZA) * t) };
  });
  const L = Math.hypot(CAM_B[0] - CAM_A[0], CAM_B[1] - CAM_A[1]);
  const u: V2 = [(CAM_B[0] - CAM_A[0]) / L, (CAM_B[1] - CAM_A[1]) / L];
  const nn: V2 = [-u[1], u[0]];
  const borde = (s: number) => seg(D(CAM_A[0] + nn[0] * s, CAM_A[1] + nn[1] * s), D(CAM_B[0] + nn[0] * s, CAM_B[1] + nn[1] * s), CAM, false, 2.4);
  /* Símbolo de talud: trazos perpendiculares al camino, a los dos lados, alternando largo y corto. */
  const talud = muestras.filter((m, i) => i % 2 === 0 && Math.abs(m.dif) > 0.8).flatMap((m, j) => {
    const c = m.dif > 0 ? DES : TER;
    const largo = j % 2 ? 6 : 10;
    return [1, -1].map((lado) => seg(D(m.p[0] + nn[0] * 4 * lado, m.p[1] + nn[1] * 4 * lado), D(m.p[0] + nn[0] * (4 + largo) * lado, m.p[1] + nn[1] * (4 + largo) * lado), c, false, 1.8));
  });
  const pasos: V2[] = [];
  for (let i = 1; i <= n; i++) {
    const a = muestras[i - 1]!, b = muestras[i]!;
    if (a.dif * b.dif < 0) { const t = a.dif / (a.dif - b.dif); pasos.push([a.p[0] + (b.p[0] - a.p[0]) * t, a.p[1] + (b.p[1] - a.p[1]) * t]); }
  }
  const medio = muestras[Math.round(n * 0.5)]!.p;
  /* Dibujo de reserva mientras no esté el PNG: la colina en el espacio sobre su plano. */
  const reserva: Item[] = [plano(), ...colinaEspacio()];
  return {
    label: "Para qué sirve el sistema de planos acotados: relieve, caminos, desmontes y terraplenes",
    pasos: [
      { texto: "El sistema de planos acotados se usa sobre todo para representar el **terreno**. Una colina como la de la izquierda se dibuja en planta con sus **curvas de nivel**, cada una con su **cota** en metros.", items: [
        img("/lesson/anim/acotados-uso/colina.png", S([AN / 2, FO / 2, 22]), 340, 210, reserva), ...titulos(215, "El terreno", "Su plano acotado"), ...curvasPlanta(D, 2.3),
      ] },
      { texto: "Sobre ese plano se proyectan **obras**: caminos, canales o carreteras. El camino de la figura sube de la cota 6 a la 12 con **pendiente constante**, y cruza la ladera de la colina.", items: [borde(4), borde(-4), rot(D(CAM_A[0], CAM_A[1]), "6", CAM, -14, 6), rot(D(CAM_B[0], CAM_B[1]), "12", CAM, 18, 6)] },
      { texto: "Donde el terreno queda **por encima** del camino hay que excavar (**desmonte**); donde queda **por debajo**, hay que rellenar (**terraplén**). El sistema permite calcular dónde empieza cada uno y cuánta tierra mover.", items: [
        ...talud, ...pasos.map((p) => pt(D(p[0], p[1]), undefined, CAM)), rot(D(medio[0], medio[1]), "desmonte", DES, 0, 46, 16), rot(D(CAM_A[0], CAM_A[1]), "terraplén", TER, 30, 36, 16),
      ] },
    ],
  };
};

/* ───────────── Cota, desnivel y altitud ───────────── */

const cota = (): Diagrama => {
  const U = 20;
  const P: P3 = [70, 75, 8 * U], Q: P3 = [178, 75, -3 * U];
  const pie = (p: P3): P3 => [p[0], p[1], 0];
  const G = 290;
  return {
    label: "Cota, desnivel y altitud de un punto",
    pasos: [
      { texto: "La **cota** de un punto es la longitud de su segmento proyectante: su distancia al plano de comparación $\\pi$. En dibujo topográfico se mide en centímetros y en topografía, en metros. $P$ está 8 unidades por encima: se escribe $P'(8)$.", items: [
        plano(), rot(S([AN - 18, FO - 22, 0]), "π", AUX, 0, 6, 20), ...titulos(245), marcoPlanta(),
        seg(S(P), S(pie(P)), AUX, true, 1.8), pt(S(P), "P", C_E, 14, -6), pt(S(pie(P)), "P′", C_P, 16, 18), rot(S([P[0], P[1], P[2] / 2]), "8", C_E, -14, 6),
        pt(D(P[0], P[1]), "P′(8)", C_P, 0, -14),
      ] },
      { texto: "Si el punto está **por debajo** del plano, su cota es **negativa**: $Q$ está 3 unidades por debajo y se escribe $Q'(-3)$. Un punto del plano tiene cota cero.", items: [
        seg(S(Q), S(pie(Q)), DES, true, 1.8), pt(S(Q), "Q", DES, -14, 18), pt(S(pie(Q)), "Q′", C_P, 16, -8), rot(S([Q[0], Q[1], Q[2] / 2]), "3", DES, -14, 6),
        pt(D(Q[0], Q[1]), "Q′(−3)", C_P, 0, -14),
      ] },
      { texto: "El **desnivel** entre dos puntos es la **diferencia de sus cotas**, con su signo: entre $P$ y $Q$ es $8 - (-3) = 11$. Se lee directamente en el dibujo, sin volver al espacio.", items: [
        seg(S(P), S([G, P[1], P[2]]), AUX, true, 1.4), seg(S(Q), S([G, Q[1], Q[2]]), AUX, true, 1.4),
        seg(S([G, P[1], P[2]]), S([G, Q[1], Q[2]]), CAM, false, 3.6), seg(S([G - 6, P[1], P[2]]), S([G + 6, P[1], P[2]]), CAM, false, 3), seg(S([G - 6, Q[1], Q[2]]), S([G + 6, Q[1], Q[2]]), CAM, false, 3),
        rot(S([G, P[1], (P[2] + Q[2]) / 2]), "11", CAM, 20, 6, 20), rot(D(124, 30), "8 − (−3) = 11", CAM, 0, 0, 17),
      ] },
      { texto: "En topografía el plano de comparación es el **nivel medio del mar**. Entonces las cotas positivas son **altitudes** y las negativas, **profundidades** o sondas. En España las altitudes se miden desde el nivel del mar en Alicante.", items: [
        plano(C_H, 0.16), rot(S([0, FO, 0]), "nivel del mar", C_H, -8, 4, 15, "end"), rot(S([P[0], P[1], P[2] * 0.75]), "altitud", C_E, 40, 6, 15), rot(S(Q), "profundidad", DES, -26, 6, 15, "end"),
      ] },
    ],
  };
};

/* ───────────── Curvas de nivel ───────────── */

const curvasNivel = (): Diagrama => {
  const z = 20 * KV;
  const tA = 0.4 + Math.PI, tS = 1.0;
  const tramo = (t: number): [Pt, Pt] => { const a = enCurva(10, t), b = enCurva(40, t); return [D(a[0], a[1]), D(b[0], b[1])]; };
  const [a1, a2] = tramo(tA), [s1, s2] = tramo(tS);
  return {
    label: "Curvas de nivel: secciones horizontales del terreno y su proyección acotada",
    pasos: [
      { texto: "Un terreno no es un plano: se representa cortándolo con **planos horizontales equidistantes**. Cada uno corta a la colina según una línea cerrada, la **curva de nivel**, cuyos puntos tienen todos la misma cota.", base: [plano(), ...titulos(205), ...colinaEspacio(), ...curvaEspacio(20)], items: [
        { t: "poli", p: [S([0, 0, z]), S([AN, 0, z]), S([AN, FO, z]), S([0, FO, z])], c: C_H, f: 0.12, w: 1.4 }, rot(S([AN, FO / 2, z]), "plano de cota 20", C_H, 10, 6, 15, "start"),
      ], dura: 1 },
      { texto: "Con planos cada 10 m se obtienen las curvas de cotas 10, 20, 30 y 40. Esa distancia fija entre planos es la **equidistancia**.", items: [
        ...[10, 30, 40].flatMap((h) => curvaEspacio(h)), ...NIVELES.map((h) => { const q = enCurva(h, -1.2); return rot(S([q[0], q[1], h * KV]), String(h), C_H, 16, 8, 14); }),
      ] },
      { texto: "En el dibujo se proyectan todas sobre el plano de comparación, cada una con su cota. Como las cotas **crecen hacia dentro**, es un monte; si crecieran hacia fuera sería una **hondonada**.", items: curvasPlanta(D, -0.2) },
      { texto: "Donde las curvas están **más juntas**, el terreno sube los mismos 10 m en menos distancia: la **pendiente es mayor**. Donde se separan, la ladera es más suave.", items: [
        seg(a1, a2, DES, false, 3.6), rot(a1, "más pendiente", DES, -10, 22, 15, "end"), seg(s1, s2, CAM, false, 3.6), rot(s1, "menos pendiente", CAM, 8, -10, 15, "start"),
      ] },
    ],
  };
};

/* ───────────── Perfiles ───────────── */

const perfiles = (): Diagrama => {
  const K = 1.6, PX = 60, PY = 30 + 130 * K;
  const P = (x: number, y: number): Pt => [PX + K * x, PY - K * y];
  const yAB = CY - 6;
  const V = 1.8, YB = PY + 30 + 46 * V;
  const Z = (x: number, h: number): Pt => [PX + K * x, YB - h * V];
  const cortes: { x: number; h: number }[] = [];
  for (let x = 0; x < AN; x += 0.25) {
    for (const h of NIVELES) {
      const a = cotaColina(x, yAB) - h, b = cotaColina(x + 0.25, yAB) - h;
      if (a * b < 0) cortes.push({ x: x + 0.25 * (a / (a - b)), h });
    }
  }
  const x0 = 4, x1 = AN - 4;
  const perfil: Pt[] = Array.from({ length: 121 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / 120; return Z(x, cotaColina(x, yAB)); });
  return {
    label: "Perfil de un terreno por un plano vertical",
    pasos: [
      { texto: "Para ver la forma del terreno a lo largo de una línea se corta con un **plano vertical** (de perfil). En la planta acotada solo se ve su traza, la recta $AB$.", items: [
        ...curvasPlanta(P, 2.3), seg(P(0, yAB), P(AN, yAB), C_P, false, 3.2), rot(P(0, yAB), "A", C_P, -16, 6, 19), rot(P(AN, yAB), "B", C_P, 16, 6, 19),
      ] },
      { texto: "La traza $AB$ corta a las curvas de nivel en una serie de puntos. Cada uno tiene la **cota de su curva**, así que ya se sabe a qué altura está.", items: cortes.map((c) => pt(P(c.x, yAB), undefined, C_H)) },
      { texto: "Debajo se dibuja una línea de referencia y, paralelas a ella, las cotas 10, 20, 30 y 40 (a escala, a menudo mayor que la de la planta). Desde cada punto de corte se baja una **perpendicular** hasta la línea de su cota.", base: [
        seg(Z(0, 0), Z(AN, 0), AUX, false, 2.4), rot(Z(0, 0), "0", AUX, -14, 6, 14),
        ...NIVELES.flatMap((h) => [seg(Z(0, h), Z(AN, h), AUX, true, 1.2), rot(Z(0, h), String(h), AUX, -16, 6, 14)]),
        ...cortes.map((c) => pt(Z(c.x, c.h), undefined, C_E)),
      ], dura: 1, items: cortes.map((c) => seg(P(c.x, yAB), Z(c.x, c.h), AUX, true, 1.3)) },
      { texto: "Uniendo esos puntos con un trazo suave se obtiene el **perfil** del terreno: la sección de la colina por el plano vertical $AB$.", items: [
        mancha([Z(x0, 0), ...perfil, Z(x1, 0)], C_E, 0.14), lin(perfil, C_E, false, 3.6), rot(Z(x0, 0), "A", C_P, 0, 22, 17), rot(Z(x1, 0), "B", C_P, 0, 22, 17),
      ] },
    ],
  };
};
/* ───────────── Desmonte y terraplén de un camino (Fig. 13 del libro) ───────────── */

const desmonte = (): Diagrama => {
  /* Eje AB en planta (horizontal); el perfil se abate sobre el propio eje, tomando como base la cota 2 de A. */
  const L = 380, xB = 20, Y = 260, V = 30;
  const X = (u: number) => xB + L * u;
  const terreno = (u: number) => 7 - 5 * u + 0.6 * Math.sin(2 * Math.PI * u);
  const rasante = (u: number) => 7 - 5 * u;
  const H = (u: number, h: number): Pt => [X(u), Y - (h - 2) * V];
  /* Punto del eje donde el terreno tiene cota c (el terreno baja de B a A). */
  const enCota = (c: number) => {
    let lo = 0, hi = 1;
    for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (terreno(m) > c) lo = m; else hi = m; }
    return (lo + hi) / 2;
  };
  const COTAS = [7, 6, 5, 4, 3, 2];
  const us = COTAS.map(enCota);
  const curvaNivel = (u: number, c: number): Pt[] => Array.from({ length: 31 }, (_, i) => {
    const sy = -0.25 + (1.25 * i) / 30;
    return [X(u) + 22 * sy * sy - 10 * sy + 5 * Math.sin(3 * sy + c), Y + 95 * sy];
  });
  const tramo = (u0: number, u1: number, f: (u: number) => number): Pt[] => Array.from({ length: 41 }, (_, i) => { const u = u0 + ((u1 - u0) * i) / 40; return H(u, f(u)); });
  const perfil = tramo(0, 1, terreno);
  return {
    label: "Desmonte y terraplén entre dos puntos A y B del eje de un camino de pendiente uniforme",
    pasos: [
      { texto: "Se conocen las **curvas de nivel** del terreno (cotas 2 a 7) y el **eje $AB$** de un camino de pendiente constante, que va de $A$, a cota 2, a $B$, a cota 7.", items: [
        ...COTAS.flatMap((c, i) => { const cv = curvaNivel(us[i]!, c); return [lin(cv, C_H, false, 2), rot(cv[cv.length - 1]!, String(c), C_H, -8, 18, 15)]; }),
        seg([X(0), Y], [X(1), Y], C_P, false, 3.2), pt([X(0), Y], "B′", C_P, -18, 22), pt([X(1), Y], "A′ ≡ A", C_P, 30, 22),
      ] },
      { texto: "Se **abate** el perfil del terreno sobre el propio eje: en cada punto donde $AB$ corta a una curva se levanta una perpendicular con su altura sobre $A$ (cota menos 2). En $B$, $B'B = 5$ unidades.", items: [
        ...us.slice(0, -1).flatMap((u, i) => [seg([X(u), Y], H(u, COTAS[i]!), AUX, true, 1.4), pt(H(u, COTAS[i]!), undefined, C_E)]),
        rot(H(0, 4.5), "5", AUX, -14, 6, 15), pt(H(0, 7), "B", CAM, -16, -6),
      ] },
      { texto: "Uniendo esos puntos se tiene la **sección del terreno**. La recta $BA$ es la **rasante** del camino; la tangente del ángulo $B'AB$ es su pendiente.", items: [
        lin(perfil, C_E, false, 3.4), seg(H(0, 7), H(1, 2), CAM, false, 3.4),
      ] },
      { texto: "El terreno y la rasante se cortan en $N$, el **punto de paso**. Entre $B$ y $N$ el terreno queda por encima del camino: hay que excavar, es **desmonte**.", items: [
        mancha([...tramo(0, 0.5, terreno), ...tramo(0, 0.5, rasante).reverse()], DES, 0.35), pt(H(0.5, rasante(0.5)), "N", "blanco", 4, -16), rot(H(0.22, 6.4), "desmonte", DES, -10, -16, 16),
      ] },
      { texto: "Entre $N$ y $A$ el terreno queda por debajo: hay que rellenar hasta la rasante, es **terraplén**.", items: [
        mancha([...tramo(0.5, 1, rasante), ...tramo(0.5, 1, terreno).reverse()], TER, 0.35), rot(H(0.75, 2.6), "terraplén", TER, 10, 30, 16),
      ] },
    ],
  };
};

/* ───────────── Explanación (Figs. 14 y 15 del libro) ───────────── */

const explanacion = (): Diagrama => {
  /* Planta: el terreno sube hacia la derecha; curvas cada 5 m, separadas K px. */
  const K = 40, ZP = 50, XM = 230, Yc = 160;
  const w = (y: number) => 14 * Math.sin(y / 45 + 0.6) + 0.0025 * y * y;
  const zT = (x: number, y: number) => ZP + ((x - XM - w(y)) * 5) / K;
  const E = (x: number, y: number): Pt => [x, Yc - y];
  /* Plataforma de cota 50: rectángulo rematado por un semicírculo a la izquierda. */
  const X0 = 165, X1 = 315, R = 50;
  /* Intervalos de los taludes para 5 m de desnivel: desmonte p = 10/6 → 3 m; terraplén p = 10/9 → 4,5 m (a 4 px por metro). */
  const ID = 12, IT = 18;
  const fuera = (x: number, y: number) => (x < X0 ? Math.max(0, Math.hypot(x - X0, y) - R) : Math.max(0, Math.abs(y) - R, x - X1));
  const W0 = 20, W1 = 440, YM = 135;
  const dentro = (x: number, y: number) => x >= W0 && x <= W1 && Math.abs(y) <= YM;
  const COTAS = [30, 35, 40, 45, 50, 55, 60, 65];
  const curvaT = (c: number): Pt[] => Array.from({ length: 81 }, (_, i) => { const y = -YM + (2 * YM * i) / 80; return [XM + ((c - ZP) / 5) * K + w(y), y] as V2; }).filter(([x, y]) => dentro(x, y)).map(([x, y]) => E(x, y));
  /* Rayos desde un punto interior: borde de la plataforma, horizontales de los taludes y línea de corte con el terreno. */
  const C0: V2 = [X0 + 30, 0];
  const N = 720;
  const rayos = Array.from({ length: N }, (_, i) => {
    const t = (i / N) * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t);
    const at = (r: number): V2 => [C0[0] + c * r, C0[1] + s * r];
    let r = 0;
    while (fuera(...at(r)) <= 0) r += 0.5;
    const rb = r;
    const B = at(rb);
    const signo = zT(B[0], B[1]) >= ZP ? 1 : -1;
    for (; r < rb + 260; r += 0.5) {
      const [x, y] = at(r), d = fuera(x, y), z = zT(x, y);
      if (signo > 0 ? ZP + (5 * d) / ID >= z : ZP - (5 * d) / IT <= z) break;
    }
    /* Punto del rayo a distancia d de la plataforma. */
    const aDist = (d: number): V2 => { let q = rb; while (fuera(...at(q)) < d) q += 0.5; return at(q); };
    return { B: E(B[0], B[1]), C: E(...at(r)), Cv: at(r), signo, aDist };
  });
  const inicio = rayos.findIndex((r, i) => r.signo !== rayos[(i + N - 1) % N]!.signo);
  const orden = [...rayos.slice(inicio), ...rayos.slice(0, inicio)];
  const grupos: { signo: number; r: typeof rayos }[] = [];
  for (const r of orden) {
    const ult = grupos[grupos.length - 1];
    if (ult && ult.signo === r.signo) ult.r.push(r);
    else grupos.push({ signo: r.signo, r: [r] });
  }
  const zona = (signo: number, color: Color): Item[] => grupos.filter((g) => g.signo === signo).flatMap((g) => [
    mancha([...g.r.map((r) => r.B), ...[...g.r].reverse().map((r) => r.C)], color, 0.28), lin(g.r.map((r) => r.C), color, false, 3.4),
  ]);
  /* Horizontal del talud de cota c: curva a distancia fija de la plataforma, solo donde ese talud existe. */
  const horizontal = (c: number): Item[] => {
    const desm = c > ZP, col = desm ? DES : TER;
    const d = (Math.abs(c - ZP) / 5) * (desm ? ID : IT);
    const pts = rayos.map((r) => r.aDist(d));
    const trozos: Pt[][] = [];
    const extremos: Pt[] = [];
    let act: Pt[] = [];
    pts.forEach(([x, y], i) => {
      const ok = dentro(x, y) && (desm ? zT(x, y) >= c : zT(x, y) <= c);
      const prev = pts[(i + N - 1) % N]!;
      const okPrev = dentro(prev[0], prev[1]) && (desm ? zT(prev[0], prev[1]) >= c : zT(prev[0], prev[1]) <= c);
      if (ok !== okPrev && dentro(x, y)) extremos.push(E(x, y));
      if (ok) act.push(E(x, y));
      else if (act.length) { if (act.length > 1) trozos.push(act); act = []; }
    });
    if (act.length > 1) trozos.push(act);
    return [...trozos.map((t) => lin(t, col, true, 1.8)), ...extremos.map((p) => pt(p, undefined, col))];
  };
  const borde: Pt[] = [
    ...Array.from({ length: 37 }, (_, i) => { const a = Math.PI / 2 + (Math.PI * i) / 36; return E(X0 + R * Math.cos(a), R * Math.sin(a)); }),
    E(X1, -R), E(X1, R),
  ];
  /* Perfil transversal por el eje α₀ (y = 0), debajo de la planta. */
  const YB = Yc + YM + 95, VP = 2.4;
  const Pf = (x: number, h: number): Pt => [x, YB - (h - ZP) * VP];
  const cIzq = rayos[N / 2]!.Cv, cDer = rayos[0]!.Cv;
  const perfilT = Array.from({ length: 106 }, (_, i) => { const x = W0 + ((W1 - W0) * i) / 105; return Pf(x, zT(x, 0)); });
  return {
    label: "Explanación de una superficie topográfica y perfil transversal medio",
    pasos: [
      { texto: "Se quiere hacer una **explanación** de cota 50 con forma de rectángulo rematado por un semicírculo. El terreno sube hacia la derecha: a un lado de la curva 50 habrá que excavar y al otro, rellenar.", items: [
        ...COTAS.flatMap((c) => { const cv = curvaT(c); return cv.length ? [lin(cv, C_H, false, c === ZP ? 2.8 : 1.8), rot(cv[cv.length - 1]!, String(c), C_H, 0, -10, 14)] : []; }),
        { t: "poli", p: borde, c: CAM, f: 0.3, w: 3 }, rot(E(X0 + 70, 0), "50", CAM, 0, 7, 19),
      ] },
      { texto: "En la parte alta se excava con **taludes de desmonte** de pendiente $10/6$: planos desde los lados rectos y un **tronco de cono** desde el semicírculo. Sus horizontales de cotas 55, 60 y 65 se cortan con las **curvas de nivel de igual cota**.", dura: 2, items: [55, 60, 65].flatMap(horizontal) },
      { texto: "Uniendo esos puntos se obtiene la **línea de desmonte**, el borde superior de la excavación.", items: [...zona(1, DES), rot(E(X1 + 30, R + 34), "desmonte", DES, 0, 0, 16)] },
      { texto: "En la parte baja se rellena con **taludes de terraplén** de pendiente $10/9$, más tendidos. Sus horizontales de cotas 45, 40, 35 y 30 cortan a las curvas de igual cota.", dura: 2, items: [45, 40, 35, 30].flatMap(horizontal) },
      { texto: "Uniendo esos puntos se obtiene la **línea de terraplén**, el pie del relleno. Las dos líneas se juntan donde la curva 50 toca la plataforma.", items: [...zona(-1, TER), rot(E(X0 - 95, 34), "terraplén", TER, 0, 0, 16)] },
      { texto: "El **perfil transversal** se obtiene por el eje $\\alpha_0$: perpendiculares desde sus cortes con las curvas y, sobre ellas, las cotas. Se ven el terreno, la plataforma a cota 50 y los dos taludes.", items: [
        seg(E(W0, 0), E(W1, 0), AUX, true, 1.4), rot(E(W1, 0), "α₀", AUX, 16, 6, 16),
        seg(Pf(W0, ZP), Pf(W1, ZP), AUX, true, 1.2), rot(Pf(W1, ZP), "50", AUX, 18, 6, 14),
        lin(perfilT, C_E, false, 3), seg(Pf(X0 - R, ZP), Pf(X1, ZP), CAM, false, 4),
        seg(Pf(X0 - R, ZP), Pf(cIzq[0], zT(cIzq[0], 0)), TER, false, 3.2), seg(Pf(X1, ZP), Pf(cDer[0], zT(cDer[0], 0)), DES, false, 3.2),
      ] },
    ],
  };
};

/* ───────────── Símbolos del dibujo topográfico ───────────── */

/** Signos tomados de la tabla «Signos convencionales» del libro (pág. 118), en dos columnas: signo a la izquierda y nombre a la derecha. */
const simbolos = (): Diagrama => {
  const W = 110;
  const col = (x0: number) => {
    const onda = (y: number, amp: number, per: number): Pt[] => Array.from({ length: 41 }, (_, i) => { const x = x0 + (W * i) / 40; return [x, y + amp * Math.sin(((x - x0) / per) * 2 * Math.PI)]; });
    const fila = (y: number, s: string): Item => txt([x0 + W + 22, y + 6], s, "blanco", 17, "start");
    const cruz = (x: number, y: number, c: Color = "blanco"): Item[] => [seg([x - 5, y], [x + 5, y], c, false, 2.2), seg([x, y - 5], [x, y + 5], c, false, 2.2)];
    return { onda, fila, cruz };
  };
  const I = col(30);
  const D = col(350);
  const x0 = 30, x1 = 350;
  const y = [40, 88, 136, 184, 232, 280];
  /* Laguna: contorno cerrado y unas rayas horizontales dentro. */
  const laguna: Item[] = [
    lin(Array.from({ length: 41 }, (_, i) => { const t = (i / 40) * 2 * Math.PI; return [x0 + W / 2 + 34 * Math.cos(t) + 4 * Math.sin(3 * t), y[3]! + 13 * Math.sin(t)] as Pt; }), TER, false, 2.4),
    ...[-5, 0, 5].map((d) => seg([x0 + W / 2 - 18 + Math.abs(d), y[3]! + d], [x0 + W / 2 + 18 - Math.abs(d), y[3]! + d], TER, false, 1.4)),
  ];
  const prado: Item[] = [0, 1, 2, 3, 4].flatMap((k) => { const x = x0 + 12 + k * 22; return [seg([x, y[4]! - 6], [x, y[4]! + 6], C_E, false, 1.8), seg([x + 5, y[4]! - 6], [x + 5, y[4]! + 6], C_E, false, 1.8)]; });
  const monte: Item[] = [0, 1, 2, 3, 4, 5].map((k) => ({ t: "circ", c: [x0 + 12 + k * 18, y[5]! + (k % 2 ? 5 : -5)] as Pt, r: 4.5, col: C_E, f: 0, w: 2 }));
  const frontera: Item[] = [0, 1, 2, 3, 4].flatMap((k) => D.cruz(x1 + 10 + k * 22, y[2]!));
  const provincia: Item[] = [0, 1, 2].flatMap((k) => { const x = x1 + 6 + k * 40; return [...D.cruz(x, y[3]!), seg([x + 10, y[3]!], [x + 30, y[3]!], "blanco", false, 2.2)]; });
  const puente: Item[] = [
    seg([x1, y[4]! - 6], [x1 + W, y[4]! - 6], "blanco", false, 1.6), seg([x1, y[4]! + 6], [x1 + W, y[4]! + 6], "blanco", false, 1.6),
    lin([[x1 + 30, y[4]! - 16], [x1 + 38, y[4]! - 10], [x1 + 72, y[4]! - 10], [x1 + 80, y[4]! - 16]], "rojo", false, 2.6),
    lin([[x1 + 30, y[4]! + 16], [x1 + 38, y[4]! + 10], [x1 + 72, y[4]! + 10], [x1 + 80, y[4]! + 16]], "rojo", false, 2.6),
  ];
  return {
    label: "Signos convencionales del dibujo topográfico",
    pasos: [
      { texto: "El relieve se representa con **curvas de nivel acotadas**: las ordinarias con línea continua y las **intercalares**, que se añaden donde el terreno tiene poca pendiente, **a trazos**. Un **punto de altitud** da la cota de un lugar concreto.", items: [
        lin(I.onda(y[0]!, 9, 110), C_H, false, 2.4), I.fila(y[0]!, "Curva de nivel"),
        lin(I.onda(y[1]!, 9, 110), C_H, true, 2.2), I.fila(y[1]!, "Curva intercalar"),
        pt([x0 + 30, y[2]!], "125,3", "blanco", 36, 6), I.fila(y[2]!, "Punto de altitud"),
      ] },
      { texto: "Los **accidentes naturales** tienen su signo y su color: el agua en **azul** (lagunas, manantiales, pozos) y la vegetación en **verde** (prados, monte alto o bajo, olivares…).", items: [
        ...laguna, I.fila(y[3]!, "Laguna"), ...prado, I.fila(y[4]!, "Prado"), ...monte, I.fila(y[5]!, "Monte alto"),
      ] },
      { texto: "Las **vías de comunicación** también: el ferrocarril de vía ancha con línea gruesa y el de vía estrecha o el tranvía con línea fina.", items: [
        seg([x1, y[0]!], [x1 + W, y[0]!], "blanco", false, 5), D.fila(y[0]!, "F.C. de vía ancha"),
        seg([x1, y[1]!], [x1 + W, y[1]!], "blanco", false, 2), D.fila(y[1]!, "F.C. de vía estrecha"),
      ] },
      { texto: "Y las **obras y límites** hechos por el hombre: fronteras y límites de provincia con cruces y trazos, puentes, edificios… Los técnicos que hacen planos topográficos deben conocer estos signos.", items: [
        ...frontera, D.fila(y[2]!, "Frontera"), ...provincia, D.fila(y[3]!, "Límite de provincia"), ...puente, D.fila(y[4]!, "Puente"),
      ] },
    ],
  };
};

export const DIAGRAMAS_ACOTADOS_TERRENO: Record<string, Diagrama> = {
  "d13-uso": uso(), "d13-cota": cota(), "d13-curvas-nivel-teoria": curvasNivel(), "d13-perfiles": perfiles(),
  "d13-desmonte": desmonte(), "d13-explanacion": explanacion(), "d13-simbolos": simbolos(),
};

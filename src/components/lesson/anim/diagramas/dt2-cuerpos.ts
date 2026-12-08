import { arc, lin, poli, pt, seg, txt, type Color, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Dibujo Técnico 2º Bachillerato, tema 6: cuerpos en el sistema diédrico (RD 243/2022, saber B).
 * Épura: LT horizontal, alzado arriba y planta abajo. Prismas y pirámides, secciones por planos proyectantes,
 * cilindro y cono, poliedros regulares y desarrollos. Aristas vistas en trazo continuo, ocultas discontinuas.
 */

const TINTA: Color = "blanco";
const SOL: Color = "naranja";
const AUX: Color = "azul";
const G = 3.2;
const F = 1.3;
const fina = (a: Pt, b: Pt, c: Color = "gris"): Item => seg(a, b, c, false, F);
const arista = (a: Pt, b: Pt, oculta = false): Item => seg(a, b, TINTA, oculta ? true : false, oculta ? 1.6 : 2.4);
const lt = (x0: number, x1: number, y: number): Item[] => [seg([x0, y], [x1, y], TINTA, false, 1.6), txt([x1 + 6, y + 5], "LT", TINTA, 13, "start")];

const rad = (d: number) => (d * Math.PI) / 180;
const corte = (p1: Pt, p2: Pt, p3: Pt, p4: Pt): Pt => {
  const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]);
  const t = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / d;
  return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])];
};
const sobre = (a: Pt, b: Pt, t: number): Pt => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);

const LT = 170;
const C: Pt = [250, 265]; // centro de la base en planta

/* ───────────── Lección 1: prisma y pirámide ───────────── */

const solidos = (): Diagrama => {
  const r = 70;
  const h = 130;
  /* prisma hexagonal recto: vértices a 0°, 60°… (planta, y hacia abajo = delante) */
  const hex = Array.from({ length: 6 }, (_, i) => [C[0] + r * Math.cos(rad(60 * i)), C[1] + r * Math.sin(rad(60 * i))] as Pt);
  const xs = [...new Set(hex.map((p) => Math.round(p[0])))];
  /* pirámide cuadrada girada 30° */
  const P2: Pt = [C[0], C[1]];
  const cuad = [30, 120, 210, 300].map((a) => [P2[0] + r * Math.cos(rad(a)), P2[1] + r * Math.sin(rad(a))] as Pt);
  const V: Pt = [P2[0], LT - h];
  return {
    label: "Prisma y pirámide rectos en diédrico",
    pasos: [
      {
        texto: "**Prisma hexagonal recto** apoyado en el plano horizontal. En planta, la base se ve en **verdadera forma** y las aristas laterales, verticales, se proyectan como **puntos** (los vértices).",
        solo: true,
        items: [...lt(80, 420, LT), poli(hex, TINTA, 0.06), ...hex.map((p) => pt(p, "", TINTA)), ...xs.map((x) => arista([x, LT], [x, LT - h])), arista([Math.min(...xs), LT - h], [Math.max(...xs), LT - h]), ...xs.map((x) => fina([x, LT], [x, C[1] - 20]))],
      },
      {
        texto: "En el **alzado**, las aristas laterales se ven en **verdadera magnitud** (la altura) y la base queda sobre la LT. Las aristas de atrás coinciden con las de delante.",
        solo: true,
        items: [...lt(80, 420, LT), poli(hex, TINTA, 0.06), ...xs.map((x) => arista([x, LT], [x, LT - h])), arista([Math.min(...xs), LT - h], [Math.max(...xs), LT - h]), seg([Math.max(...xs) + 20, LT], [Math.max(...xs) + 20, LT - h], "verde", false, 1.6), txt([Math.max(...xs) + 26, LT - h / 2], "h", "verde", 15, "start")],
      },
      {
        texto: "**Pirámide recta de base cuadrada**, girada 30°. El vértice $V$ se proyecta en planta en el **centro** de la base. En el alzado, la arista que va al vértice de **detrás** a la derecha queda tapada por las caras de delante: es **oculta** y se dibuja **discontinua**.",
        items: [...lt(80, 420, LT), poli(cuad, TINTA, 0.06), ...cuad.map((p) => fina(P2, p, TINTA)), pt(P2, "V'", TINTA, 8, 14), pt(V, "V''", TINTA, 8, -6), ...cuad.map((p, i) => arista([p[0], LT], V, i === 3)), ...cuad.map((p) => fina(p, [p[0], LT]))],
      },
      {
        texto: "Para decidir qué es visible: en el **alzado** tapa lo que está **más cerca** del observador (mayor alejamiento, más abajo en la planta); en la **planta**, lo que está **más alto** (mayor cota).",
        items: [{ t: "fl", a: [C[0] + 130, C[1] + 90], b: [C[0] + 130, C[1] + 40], c: AUX, w: 2 }, txt([C[0] + 140, C[1] + 70], "mirada del alzado", AUX, 14, "start")],
      },
    ],
  };
};

/* ───────────── Lección 2: sección de un prisma por un plano proyectante ───────────── */

const seccionPrisma = (): Diagrama => {
  const r = 70;
  const h = 140;
  const hex = Array.from({ length: 6 }, (_, i) => [C[0] + r * Math.cos(rad(60 * i)), C[1] + r * Math.sin(rad(60 * i))] as Pt);
  const xs = [...new Set(hex.map((p) => Math.round(p[0] * 10) / 10))].sort((a, b) => a - b);
  /* plano de canto: v_α corta la LT en N y sube hacia la izquierda */
  const N: Pt = [380, LT];
  const Vt: Pt = [110, 50];
  const enV = (x: number): Pt => corte(N, Vt, [x, 0], [x, 1]);
  const sec = hex.map((p) => enV(p[0]));
  /* abatimiento del plano de canto sobre el PH, alrededor de h_α (perpendicular a la LT por N) */
  const ab = hex.map((p, i) => [N[0] + dist(N, sec[i]), p[1]] as Pt);
  return {
    label: "Sección de un prisma por un plano proyectante vertical",
    pasos: [
      {
        texto: "Un plano **proyectante vertical** (de canto) se ve en el alzado como una recta, su traza $v_\\alpha$. Su traza horizontal $h_\\alpha$ es perpendicular a la LT.",
        items: [...lt(60, 560, LT), poli(hex, TINTA, 0.06), ...xs.map((x) => arista([x, LT], [x, LT - h])), arista([xs[0], LT - h], [xs[xs.length - 1], LT - h]), seg(N, Vt, AUX, false, 2), txt([Vt[0] - 6, Vt[1]], "vα", AUX, 15, "end"), seg(N, [N[0], 350], AUX, false, 2), txt([N[0] + 6, 346], "hα", AUX, 15, "start")],
      },
      {
        texto: "En el alzado se leen directamente los puntos donde $v_\\alpha$ corta a las aristas laterales. En planta, como las caras laterales son verticales, la sección **coincide con la base**.",
        items: [...sec.map((p) => pt(p, "", SOL)), seg(sec[0], sec[3], SOL, false, G)],
      },
      {
        texto: "Para su **verdadera forma** se abate el plano sobre el horizontal alrededor de $h_\\alpha$: cada punto conserva su alejamiento y se separa de $h_\\alpha$ lo que dista de $N$ sobre $v_\\alpha$.",
        items: [...sec.flatMap((p, i) => { const sd = dist(N, p); const a0 = (Math.atan2(-(p[1] - N[1]), p[0] - N[0]) * 180) / Math.PI; return [arc(N, sd, 0, a0, "gris", F), fina([N[0] + sd, LT], ab[i])]; }), poli(ab, SOL, 0.15), seg(ab[0], ab[1], SOL, false, G), ...ab.map((q, i) => seg(q, ab[(i + 1) % 6], SOL, false, G))],
      },
    ],
  };
};

/* ───────────── Lección 3: sección del cono ───────────── */

const seccionCono = (): Diagrama => {
  const R = 85;
  const h = 140;
  const V: Pt = [C[0], LT - h];
  const N: Pt = [400, LT];
  const Vt: Pt = [120, 60];
  /* 36 generatrices para la curva; se dibujan una de cada tres */
  const gens = Array.from({ length: 36 }, (_, i) => rad(10 * i));
  const pts = gens.map((a) => {
    const B: Pt = [C[0] + R * Math.cos(a), C[1] + R * Math.sin(a)];
    const Bv: Pt = [B[0], LT];
    const S = corte(Bv, V, N, Vt);
    const t = (LT - S[1]) / h; // fracción de la generatriz recorrida hacia el vértice
    return { B, Bv, S, Sp: sobre(B, C, t) };
  });
  const curva = [...pts.map((p) => p.Sp), pts[0].Sp];
  return {
    label: "Sección de un cono por un plano proyectante",
    pasos: [
      {
        texto: "Cono de revolución de eje vertical: en planta, la base es una **circunferencia**; en alzado, un **triángulo**. Lo corta un plano de canto, menos inclinado que las generatrices.",
        items: [...lt(60, 560, LT), { t: "circ", c: C, r: R, col: TINTA, f: 0.05, w: 2.4 }, arista([C[0] - R, LT], V), arista([C[0] + R, LT], V), seg(N, Vt, AUX, false, 2), txt([Vt[0] - 6, Vt[1]], "vα", AUX, 15, "end")],
      },
      {
        texto: "Se trazan varias **generatrices** (radios en planta, rectas al vértice en alzado). El plano corta cada una en un punto que se lee en el alzado y se **baja** por su línea de referencia a la planta.",
        items: [...pts.filter((_, i) => i % 3 === 0).flatMap((p) => [fina(p.B, C), fina(p.Bv, V), fina(p.S, p.Sp, "gris"), pt(p.S, "", SOL), pt(p.Sp, "", SOL)])],
        dura: 1,
      },
      {
        texto: "Uniendo los puntos se obtiene la planta de la sección: una **elipse**. Si el plano fuera paralelo a una generatriz saldría una parábola, y más inclinado, una hipérbola (tema 4).",
        items: [lin(curva, SOL, false, G), seg(pts[0].S, pts[18].S, SOL, false, G)],
      },
    ],
  };
};

/* ───────────── Lección 4: poliedros regulares ───────────── */

type V3 = [number, number, number];
const fi = (1 + Math.sqrt(5)) / 2;
const SOLIDOS: { nombre: string; cvA: string; v: V3[] }[] = [
  { nombre: "Tetraedro", cvA: "4 caras triangulares, 4 vértices, 6 aristas", v: [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]] },
  { nombre: "Hexaedro (cubo)", cvA: "6 caras cuadradas, 8 vértices, 12 aristas", v: [-1, 1].flatMap((x) => [-1, 1].flatMap((y) => [-1, 1].map((z) => [x, y, z] as V3))) },
  { nombre: "Octaedro", cvA: "8 caras triangulares, 6 vértices, 12 aristas", v: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]] },
  {
    nombre: "Dodecaedro", cvA: "12 caras pentagonales, 20 vértices, 30 aristas",
    v: [...[-1, 1].flatMap((x) => [-1, 1].flatMap((y) => [-1, 1].map((z) => [x, y, z] as V3))),
      ...[-1, 1].flatMap((a) => [-1, 1].flatMap((b) => [[0, a / fi, b * fi], [a / fi, b * fi, 0], [a * fi, 0, b / fi]] as V3[]))],
  },
  { nombre: "Icosaedro", cvA: "20 caras triangulares, 12 vértices, 30 aristas", v: [-1, 1].flatMap((a) => [-1, 1].flatMap((b) => [[0, a, b * fi], [a, b * fi, 0], [a * fi, 0, b]] as V3[])) },
];
function dibujaSolido(v: V3[], c: Pt, escala: number): Item[] {
  const d = (p: V3, q: V3) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
  let min = Infinity;
  for (let i = 0; i < v.length; i += 1) for (let j = i + 1; j < v.length; j += 1) min = Math.min(min, d(v[i], v[j]));
  /* giro para verlo en perspectiva: alrededor de z y de x */
  const ay = rad(25), ax = rad(20);
  const rot = (p: V3): V3 => { const x1 = p[0] * Math.cos(ay) - p[1] * Math.sin(ay); const y1 = p[0] * Math.sin(ay) + p[1] * Math.cos(ay); return [x1, y1 * Math.cos(ax) - p[2] * Math.sin(ax), y1 * Math.sin(ax) + p[2] * Math.cos(ax)]; };
  const r = v.map(rot);
  const P = (p: V3): Pt => [c[0] + p[0] * escala, c[1] - p[2] * escala];
  const items: Item[] = [];
  for (let i = 0; i < v.length; i += 1) for (let j = i + 1; j < v.length; j += 1) {
    if (Math.abs(d(v[i], v[j]) - min) > 1e-6) continue;
    /* las aristas de atrás (y grande) se dibujan finas */
    const atras = (r[i][1] + r[j][1]) / 2 > 0.25;
    items.push(seg(P(r[i]), P(r[j]), atras ? "gris" : TINTA, atras, atras ? 1.2 : 2.4));
  }
  return items;
}
const poliedros = (): Diagrama => ({
  label: "Los cinco poliedros regulares",
  pasos: SOLIDOS.map((s, i) => {
    const esc = i === 3 ? 62 : i === 4 ? 70 : i === 0 ? 85 : 95;
    return {
      texto: i === 0
        ? `Un **poliedro regular** tiene todas sus caras iguales y regulares, y en cada vértice concurren las mismas. Solo hay **cinco**. **${s.nombre}**: ${s.cvA}.`
        : i === 4
          ? `**${s.nombre}**: ${s.cvA}. Todos cumplen la **relación de Euler** $C + V = A + 2$ y se inscriben en una esfera. Cubo y octaedro son **duales**, como dodecaedro e icosaedro.`
          : `**${s.nombre}**: ${s.cvA}.`,
      solo: true,
      items: [...dibujaSolido(s.v, [300, 190], esc), txt([300, 345], s.nombre, SOL, 16)],
    };
  }),
});

/* ───────────── Lección 5: desarrollos ───────────── */

const desarrollos = (): Diagrama => {
  /* prisma hexagonal: rectángulo de 6 caras */
  const l = 50, hp = 110;
  const pr: Item[] = [poli([[60, 100], [60 + 6 * l, 100], [60 + 6 * l, 100 + hp], [60, 100 + hp]], TINTA, 0.06), ...Array.from({ length: 5 }, (_, i) => fina([60 + (i + 1) * l, 100], [60 + (i + 1) * l, 100 + hp], TINTA))];
  /* cono: sector de radio g y ángulo 360·r/g */
  const r = 60, g = 160;
  const ang = (360 * r) / g;
  const Vc: Pt = [300, 40];
  const sector: Pt[] = [Vc, ...Array.from({ length: 41 }, (_, i) => { const a = rad(-90 - ang / 2 + (ang * i) / 40); return [Vc[0] + g * Math.cos(a), Vc[1] - g * Math.sin(a)] as Pt; })];
  const bottom: Pt = [Vc[0], Vc[1] + g + r];
  return {
    label: "Desarrollo de prismas y conos",
    pasos: [
      {
        texto: "El **desarrollo** extiende la superficie del cuerpo sobre un plano sin deformarla: es el patrón para construirlo en chapa o cartón. Un **prisma recto** se desarrolla en un rectángulo: largo el **perímetro** de la base y alto la **altura**.",
        solo: true,
        items: [...pr, txt([60 + 3 * l, 100 + hp + 26], "perímetro de la base", SOL, 14), txt([52, 100 + hp / 2], "h", SOL, 15, "end")],
      },
      {
        texto: "Un **cono** de radio $r$ y generatriz $g$ se desarrolla en un **sector circular** de radio $g$ y ángulo $\\dfrac{360° \\cdot r}{g}$; la base es un círculo tangente al arco.",
        solo: true,
        items: [poli(sector, TINTA, 0.06), { t: "circ", c: [bottom[0], bottom[1] - 0], r, col: TINTA, f: 0.06, w: 2.4 }, txt([Vc[0] + 10, Vc[1] + g / 2], "g", SOL, 15, "start"), txt([Vc[0], Vc[1] + 30], `${ang.toFixed(0)}°`, SOL, 14)],
      },
      {
        texto: "Una **pirámide** se desarrolla en tantos triángulos como caras laterales, unidos por el vértice; hace falta la **verdadera magnitud** de las aristas laterales (temas 5 y 6). La práctica lo hace paso a paso.",
        solo: true,
        items: (() => {
          const gp = 150, lado = 99;
          const da = 2 * Math.asin(lado / (2 * gp));
          const V: Pt = [300, 40];
          const ps = Array.from({ length: 5 }, (_, i) => { const a = -Math.PI / 2 - 2 * da + i * da; return [V[0] + gp * Math.cos(a), V[1] - gp * Math.sin(a)] as Pt; });
          return [poli([V, ...ps], TINTA, 0.06), ...ps.slice(1, 4).map((p) => fina(V, p, TINTA)), pt(V, "V", TINTA, 8, -6)];
        })(),
      },
    ],
  };
};

export const DIAGRAMAS_DT2_CUERPOS: Record<string, Diagrama> = {
  "d2-6-solidos": solidos(),
  "d2-6-seccion-prisma": seccionPrisma(),
  "d2-6-seccion-cono": seccionCono(),
  "d2-6-poliedros": poliedros(),
  "d2-6-desarrollos": desarrollos(),
};

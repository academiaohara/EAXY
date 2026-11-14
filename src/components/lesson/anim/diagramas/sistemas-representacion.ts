import { lin, poli, pt, seg, txt, arc, type Diagrama, type Item, type Pt } from "./engine";

/**
 * Tema 11 (geometría descriptiva y sistemas de representación): ilustraciones en la hoja de dibujo, con el mismo estilo que
 * el resto de diagramas. Todo se dibuja con una perspectiva caballera sencilla (x a la derecha, y hacia arriba, z hacia el
 * fondo) para que los planos de proyección se vean como en el libro.
 */

const O3: Pt = [40, 360];
/** Punto del espacio (x, y, z) en la hoja: la profundidad `z` sube y se desplaza a la derecha. */
const P3 = (x: number, y: number, z: number): Pt => [O3[0] + x + 0.5 * z, O3[1] - y - 0.32 * z];
const V3 = (p: [number, number, number]): Pt => P3(p[0], p[1], p[2]);
type P3D = [number, number, number];

/** Plano horizontal (y constante). */
const planoH = (x0: number, x1: number, z0: number, z1: number, y = 0): Pt[] => [P3(x0, y, z0), P3(x1, y, z0), P3(x1, y, z1), P3(x0, y, z1)];
/** Plano vertical (z constante). */
const planoV = (x0: number, x1: number, y0: number, y1: number, z: number): Pt[] => [P3(x0, y0, z), P3(x1, y0, z), P3(x1, y1, z), P3(x0, y1, z)];

/** El plano de proyección π de las figuras 1 a 3 del libro. */
const planoPi = (): Item[] => [poli(planoH(0, 440, 0, 240), "gris", 0.12), txt(P3(26, 0, 22), "π", "gris", 26)];

const A3: P3D = [110, 150, 40];
const B3: P3D = [220, 210, 120];
const C3: P3D = [330, 130, 60];
const orto = (p: P3D): P3D => [p[0], 0, p[2]];
const oblicua = (p: P3D): P3D => [p[0] + 0.6 * p[1], 0, p[2] + 0.18 * p[1]];
const V: P3D = [250, 340, 120];
const central = (p: P3D): P3D => {
  const t = V[1] / (V[1] - p[1]);
  return [V[0] + (p[0] - V[0]) * t, 0, V[2] + (p[2] - V[2]) * t];
};

/** Triángulo ABC, su proyección y los rayos, según la función de proyección. */
function figuraProyectada(proy: (p: P3D) => P3D, rayoColor: "verde" | "amarillo" | "rojo", desde?: P3D): Item[] {
  const pts: [string, P3D][] = [["A", A3], ["B", B3], ["C", C3]];
  const items: Item[] = [
    poli(pts.map(([, p]) => V3(p)), "azul", 0.2),
    poli(pts.map(([, p]) => V3(proy(p))), "naranja", 0.2),
  ];
  pts.forEach(([n, p], i) => {
    const q = proy(p);
    if (desde) items.push(seg(V3(desde), V3(q), rayoColor, true, 2));
    else items.push(seg(V3(p), V3(q), rayoColor, true, 2.4));
    items.push(pt(V3(p), n, "azul", i === 0 ? -14 : 12, -8), pt(V3(q), `${n}′`, "naranja", 14, 20));
  });
  return items;
}

const proyecciones = (): Diagrama => ({
  label: "Proyección de un punto y de una figura: rayos proyectantes, proyección paralela (ortogonal y oblicua) y central",
  pasos: [
    {
      solo: true,
      texto: "**Proyectar** un punto $A$ sobre un plano $\\pi$ es trazar por él una recta, el **rayo proyectante**, y ver dónde corta a $\\pi$. Ese corte es la **proyección** $A'$ del punto.",
      items: [...planoPi(), seg(V3(A3), V3(orto(A3)), "verde", true, 2.4), pt(V3(A3), "A", "azul", -14, -8), pt(V3(orto(A3)), "A′", "naranja", 14, 20), txt(P3(122, 78, 40), "rayo proyectante", "verde", 17, "start")],
    },
    {
      solo: true,
      texto: "Una figura se proyecta **punto a punto**: al proyectar los vértices $A$, $B$ y $C$ se obtiene la figura proyectada $A'B'C'$, que es lo que se dibuja en el plano.",
      items: [...planoPi(), ...figuraProyectada(orto, "verde")],
    },
    {
      solo: true,
      texto: "Todo depende de **cómo son los rayos**. Si son **paralelos entre sí**, la proyección es **paralela o cilíndrica**. Si todos parten de un **punto propio** $V$, es **central o cónica**.",
      items: [
        seg([60, 305], [290, 305], "gris", false, 2), seg([330, 305], [570, 305], "gris", false, 2),
        seg([80, 110], [140, 300], "azul", true, 2.4), seg([150, 100], [210, 290], "azul", true, 2.4), seg([220, 110], [280, 300], "azul", true, 2.4),
        txt([180, 70], "rayos paralelos", "azul", 21), txt([180, 345], "cilíndrica", "azul", 22),
        pt([450, 95], "V", "rojo", 14, -10), seg([450, 95], [360, 300], "rojo", true, 2.4), seg([450, 95], [450, 300], "rojo", true, 2.4), seg([450, 95], [540, 300], "rojo", true, 2.4),
        txt([450, 345], "cónica", "rojo", 22),
      ],
    },
    {
      solo: true,
      texto: "**Paralela ortogonal** (fig. 1): los rayos son paralelos y además **perpendiculares** al plano de proyección. Es la que usan el sistema diédrico, el de planos acotados y el axonométrico.",
      items: [...planoPi(), ...figuraProyectada(orto, "verde"), txt(P3(8, 262, 8), "rayos ⟂ π", "verde", 19, "start")],
    },
    {
      solo: true,
      texto: "**Paralela oblicua** (fig. 2): los rayos siguen siendo paralelos, pero **inclinados** respecto al plano. Es la proyección de la perspectiva caballera.",
      items: [...planoPi(), ...figuraProyectada(oblicua, "amarillo"), txt(P3(8, 262, 8), "rayos oblicuos a π", "amarillo", 19, "start")],
    },
    {
      solo: true,
      texto: "**Central o cónica** (fig. 3): los rayos parten de un **punto propio** $V$, el punto de vista u ojo del observador. Es la proyección de la perspectiva cónica.",
      items: [...planoPi(), pt(V3(V), "V", "rojo", 14, -8), ...figuraProyectada(central, "rojo", V)],
    },
    {
      solo: true,
      texto: "Cuando la figura es **paralela al plano** de proyección, su proyección ortogonal es **igual** a ella (**verdadera magnitud**): se pueden medir sus lados y ángulos directamente sobre el dibujo.",
      items: (() => {
        const T: [string, P3D][] = [["A", [110, 140, 50]], ["B", [310, 140, 50]], ["C", [200, 140, 170]]];
        return [
          ...planoPi(),
          poli(T.map(([, p]) => V3(p)), "azul", 0.2), poli(T.map(([, p]) => V3(orto(p))), "naranja", 0.2),
          ...T.flatMap(([n, p], i) => [seg(V3(p), V3(orto(p)), "verde", true, 2), pt(V3(p), n, "azul", i === 2 ? 10 : -14, -8), pt(V3(orto(p)), `${n}′`, "naranja", 14, 20)]),
        ];
      })(),
    },
    {
      solo: true,
      texto: "Pero **una sola proyección no basta**: todos los puntos de un mismo rayo tienen la **misma proyección**. Viendo solo $A'$ no se sabe si el punto está bajo ($A$), más alto ($B$) o más arriba aún ($C$).",
      items: (() => {
        const x = 220;
        const z = 90;
        return [
          ...planoPi(),
          seg(P3(x, 0, z), P3(x, 270, z), "verde", true, 2.4),
          pt(P3(x, 80, z), "A", "azul", -14, -2), pt(P3(x, 160, z), "B", "azul", -14, -2), pt(P3(x, 245, z), "C", "azul", -14, -2),
          pt(P3(x, 0, z), "A′ = B′ = C′", "naranja", 66, 22),
        ];
      })(),
    },
    {
      solo: true,
      texto: "Por eso el **sistema diédrico** proyecta sobre **dos planos perpendiculares**: el horizontal ($\\pi_1$) da $A'$ y el vertical ($\\pi_2$) da $A''$. Con las dos proyecciones, el punto queda **determinado** en el espacio.",
      items: (() => {
        const A: P3D = [190, 120, 100];
        const Ap = P3(A[0], 0, A[2]);
        const App = P3(A[0], A[1], 240);
        return [
          poli(planoH(0, 440, 0, 240), "gris", 0.1), poli(planoV(0, 440, 0, 230, 240), "gris", 0.16),
          seg(P3(0, 0, 240), P3(440, 0, 240), "blanco", false, 3.4),
          txt(P3(20, 0, 20), "π₁", "gris", 24), txt(P3(20, 205, 240), "π₂", "gris", 24),
          seg(V3(A), [Ap[0], Ap[1]], "verde", true, 2.2), seg(V3(A), [App[0], App[1]], "amarillo", true, 2.2),
          pt(V3(A), "A", "azul", -14, -8), pt(Ap, "A′", "naranja", 14, 20), pt(App, "A″", "naranja", 16, -6),
        ];
      })(),
    },
  ],
});

/* ───────────── Los cinco sistemas, con un icono de cada uno ───────────── */

const cx5 = [60, 176, 318, 440, 556];

function iconoDiedrico(cx: number): Item[] {
  return [
    poli([[cx - 28, 118], [cx + 28, 118], [cx + 28, 152], [cx - 28, 152]], "azul", 0.22),
    seg([cx - 44, 164], [cx + 44, 164], "gris", false, 2.4),
    poli([[cx - 28, 176], [cx + 28, 176], [cx + 28, 198], [cx - 28, 198]], "naranja", 0.22),
    seg([cx - 28, 152], [cx - 28, 176], "gris", true, 1.4), seg([cx + 28, 152], [cx + 28, 176], "gris", true, 1.4),
  ];
}
function iconoAcotados(cx: number): Item[] {
  return [
    poli([[cx - 46, 196], [cx + 30, 196], [cx + 50, 166], [cx - 26, 166]], "gris", 0.16),
    pt([cx - 4, 122], "", "azul"), seg([cx - 4, 122], [cx - 4, 182], "verde", true, 1.8), pt([cx - 4, 182], "", "naranja"),
    txt([cx + 22, 128], "A′(5)", "naranja", 15, "start"),
  ];
}
/** Cubo isométrico de centro `c` y arista `s`. */
function cuboIso(c: Pt, s: number, col: "verde" | "morado"): Item[] {
  const h = s * 0.866;
  const t: Pt = [c[0], c[1] - s], tr: Pt = [c[0] + h, c[1] - s / 2], br: Pt = [c[0] + h, c[1] + s / 2], b: Pt = [c[0], c[1] + s], bl: Pt = [c[0] - h, c[1] + s / 2], tl: Pt = [c[0] - h, c[1] - s / 2];
  return [poli([t, tr, c, tl], col, 0.12), poli([tl, c, b, bl], col, 0.26), poli([c, tr, br, b], col, 0.38)];
}
function iconoAxo(cx: number): Item[] {
  return cuboIso([cx, 158], 36, "verde");
}
function iconoCaballera(cx: number): Item[] {
  const f = (dx: number, dy: number): Pt[] => [[cx - 34 + dx, 152 + dy], [cx + 6 + dx, 152 + dy], [cx + 6 + dx, 192 + dy], [cx - 34 + dx, 192 + dy]];
  return [
    poli(f(24, -18), "naranja", 0.08), poli(f(0, 0), "naranja", 0.3),
    seg([cx - 34, 152], [cx - 10, 134], "naranja", false, 2), seg([cx + 6, 152], [cx + 30, 134], "naranja", false, 2), seg([cx + 6, 192], [cx + 30, 174], "naranja", false, 2),
  ];
}
function iconoConica(cx: number): Item[] {
  const fr: Pt[] = [[cx - 32, 146], [cx + 24, 146], [cx + 24, 196], [cx - 32, 196]];
  const bk: Pt[] = [[cx - 12, 156], [cx + 10, 156], [cx + 10, 178], [cx - 12, 178]];
  return [
    poli(bk, "morado", 0.1), poli(fr, "morado", 0.26),
    ...fr.map((p, i) => seg(p, bk[i]!, "morado", false, 1.8)),
    pt([cx - 1, 167], "F", "morado", 10, -2),
  ];
}

const nombreSistema = (cx: number, t: string, c: "azul" | "verde" | "naranja" | "morado"): Item => txt([cx, 226], t, c, 17);
const cabecera = (x: number, y: number, t: string, c: "verde" | "naranja" | "morado"): Item => txt([x, y], t, c, 18);

const sistemas = (): Diagrama => ({
  label: "Los cinco sistemas de representación, su proyección y su familia (representación o perspectiva)",
  pasos: [
    {
      solo: true,
      texto: "El **diédrico** y el de **planos acotados** usan la proyección paralela **ortogonal** sobre uno o dos planos. Son los **sistemas de representación**: dan la forma exacta, pero hay que interpretarlos.",
      items: [
        txt([118, 64], "SISTEMAS DE REPRESENTACIÓN", "azul", 17), seg([20, 76], [216, 76], "azul", false, 2.4),
        cabecera(118, 100, "proyección ortogonal", "verde"),
        ...iconoDiedrico(cx5[0]!), nombreSistema(cx5[0]!, "Diédrico", "azul"),
        ...iconoAcotados(cx5[1]!), nombreSistema(cx5[1]!, "Planos acotados", "azul"),
      ],
    },
    {
      solo: true,
      texto: "El **axonométrico** también es ortogonal; la **caballera** emplea la proyección paralela **oblicua**. Son **sistemas de perspectiva**: muestran el cuerpo en un solo dibujo, como se ve.",
      items: [
        txt([118, 64], "SISTEMAS DE REPRESENTACIÓN", "azul", 17), seg([20, 76], [216, 76], "azul", false, 2.4),
        cabecera(118, 100, "proyección ortogonal", "verde"),
        ...iconoDiedrico(cx5[0]!), nombreSistema(cx5[0]!, "Diédrico", "azul"),
        ...iconoAcotados(cx5[1]!), nombreSistema(cx5[1]!, "Planos acotados", "azul"),
        txt([427, 64], "SISTEMAS DE PERSPECTIVA", "naranja", 17), seg([256, 76], [598, 76], "naranja", false, 2.4),
        cabecera(318, 100, "ortogonal", "verde"), ...iconoAxo(cx5[2]!), nombreSistema(cx5[2]!, "Axonométrico", "verde"),
        cabecera(440, 100, "oblicua", "naranja"), ...iconoCaballera(cx5[3]!), nombreSistema(cx5[3]!, "Caballera", "naranja"),
      ],
    },
    {
      solo: true,
      texto: "La **perspectiva cónica** usa la proyección **central**, desde un punto de vista: es la más parecida a lo que ve el ojo.",
      items: [
        txt([118, 64], "SISTEMAS DE REPRESENTACIÓN", "azul", 17), seg([20, 76], [216, 76], "azul", false, 2.4),
        cabecera(118, 100, "proyección ortogonal", "verde"),
        ...iconoDiedrico(cx5[0]!), nombreSistema(cx5[0]!, "Diédrico", "azul"),
        ...iconoAcotados(cx5[1]!), nombreSistema(cx5[1]!, "Planos acotados", "azul"),
        txt([427, 64], "SISTEMAS DE PERSPECTIVA", "naranja", 17), seg([256, 76], [598, 76], "naranja", false, 2.4),
        cabecera(318, 100, "ortogonal", "verde"), ...iconoAxo(cx5[2]!), nombreSistema(cx5[2]!, "Axonométrico", "verde"),
        cabecera(440, 100, "oblicua", "naranja"), ...iconoCaballera(cx5[3]!), nombreSistema(cx5[3]!, "Caballera", "naranja"),
        cabecera(556, 100, "central", "morado"), ...iconoConica(cx5[4]!), nombreSistema(cx5[4]!, "Cónica", "morado"),
      ],
    },
  ],
});

/* ───────────── Sistema diédrico: dibujos de taller ───────────── */

/** Pieza en L (perfil en el plano xy, extruido en z entre z0 y z1). */
const PERFIL_L: [number, number][] = [[80, 30], [260, 30], [260, 90], [150, 90], [150, 170], [80, 170]];
const Z0 = 70;
const Z1 = 140;
const pieza = (): Item[] => {
  const f = PERFIL_L.map(([x, y]) => P3(x, y, Z0));
  const b = PERFIL_L.map(([x, y]) => P3(x, y, Z1));
  return [
    poli(b, "azul", 0.06, true),
    ...PERFIL_L.map((_, i) => seg(f[i]!, b[i]!, "azul", false, 1.8)),
    poli(f, "azul", 0.3),
  ];
};
const planosDiedrico = (): Item[] => [
  poli(planoH(0, 360, 0, 230), "gris", 0.1), poli(planoV(0, 360, 0, 230, 230), "gris", 0.16),
  seg(P3(0, 0, 230), P3(360, 0, 230), "blanco", false, 3.2),
  txt(P3(18, 0, 18), "plano horizontal", "gris", 17, "start"), txt(P3(18, 212, 230), "plano vertical", "gris", 17, "start"),
];

const diedricoTaller = (): Diagrama => {
  const alzado = PERFIL_L.map(([x, y]) => P3(x, y, 230));
  const planta: Pt[] = [P3(80, 0, Z0), P3(260, 0, Z0), P3(260, 0, Z1), P3(80, 0, Z1)];
  const proyectantes: Item[] = [
    ...[[80, 170], [150, 170], [150, 90], [260, 90]].map(([x, y]) => seg(P3(x!, y!, Z0), P3(x!, y!, 230), "verde", true, 1.6)),
    ...[[80, 30, Z0], [260, 30, Z0], [260, 30, Z1], [80, 30, Z1]].map(([x, y, z]) => seg(P3(x!, y!, z!), P3(x!, 0, z!), "amarillo", true, 1.6)),
  ];
  /* dibujo de taller (vistas planas): alzado arriba y planta debajo, alineados */
  const X0 = 110;
  const yLT = 250;
  const al = PERFIL_L.map(([x, y]) => [X0 + x, yLT - y] as Pt);
  const pl: Pt[] = [[X0 + 80, yLT + 20], [X0 + 260, yLT + 20], [X0 + 260, yLT + 90], [X0 + 80, yLT + 90]];
  const vistas = (): Item[] => [
    poli(al, "azul", 0.22), poli(pl, "naranja", 0.22), seg([X0 + 150, yLT + 20], [X0 + 150, yLT + 90], "naranja", false, 1.6),
    seg([X0 + 40, yLT], [X0 + 310, yLT], "blanco", false, 2.4),
  ];
  const alineaciones: Item[] = [[80], [150], [260]].map(([x]) => seg([X0 + x!, yLT + 20 - 0], [X0 + x!, yLT], "gris", true, 1.2));
  return {
    label: "Sistema diédrico: proyección de una pieza sobre dos planos perpendiculares, dibujo de taller y perfil",
    pasos: [
      {
        solo: true,
        texto: "El diédrico proyecta **ortogonalmente** el cuerpo sobre **dos planos perpendiculares**: uno **vertical**, donde se obtiene el **alzado** (vista frontal), y uno **horizontal**, donde se obtiene la **planta** (vista desde arriba).",
        items: [...planosDiedrico(), ...pieza()],
      },
      {
        solo: true,
        texto: "Cada vértice se proyecta con su rayo, perpendicular al plano. Sobre el plano vertical queda el **alzado** y sobre el horizontal, la **planta**.",
        items: [...planosDiedrico(), ...pieza(), ...proyectantes, poli(alzado, "naranja", 0.22), poli(planta, "naranja", 0.22), txt(P3(190, 100, 230), "alzado", "naranja", 20), txt(P3(190, 0, 110), "planta", "naranja", 20)],
      },
      {
        solo: true,
        texto: "Se abate el plano horizontal sobre el vertical: el **alzado** queda arriba y la **planta** debajo, **alineados** verticalmente. Esa pareja de vistas es el **dibujo de taller**.",
        items: [...vistas(), ...alineaciones, txt([X0 + 330, yLT - 60], "alzado", "azul", 20, "start"), txt([X0 + 330, yLT + 62], "planta", "naranja", 20, "start"), txt([X0 + 20, yLT - 4], "LT", "blanco", 16, "end")],
      },
      {
        solo: true,
        texto: "El inconveniente: una **cara perpendicular** a un plano de proyección se proyecta como una **recta**. En el alzado, la cara superior de la pieza es solo ese trazo: no se ve su forma ni su fondo.",
        items: [
          poli(al, "azul", 0.22), seg([X0 + 150, yLT - 90], [X0 + 260, yLT - 90], "naranja", false, 5),
          seg([X0 + 40, yLT], [X0 + 310, yLT], "blanco", false, 2.4), poli(pl, "gris", 0.1, true),
          txt([X0 + 330, yLT - 90], "cara en recta", "naranja", 19, "start"),
        ],
      },
      {
        solo: true,
        texto: "Con planta y alzado puede haber **más de un cuerpo posible**. La indeterminación se resuelve con un **tercer plano** perpendicular a los dos: el **perfil**, que muestra el fondo de la pieza.",
        items: (() => {
          const xp = X0 + 330;
          const perfil: Pt[] = [[xp, yLT - 30], [xp + 70, yLT - 30], [xp + 70, yLT - 170], [xp, yLT - 170]];
          return [
            poli(al, "azul", 0.22), poli(pl, "naranja", 0.22), seg([X0 + 150, yLT + 20], [X0 + 150, yLT + 90], "naranja", false, 1.6), seg([X0 + 40, yLT], [X0 + 310, yLT], "blanco", false, 2.4),
            poli(perfil, "verde", 0.22), seg([X0 + 260, yLT - 30], [xp, yLT - 30], "gris", true, 1.2), seg([X0 + 260, yLT - 170 + 80], [xp, yLT - 170 + 80], "gris", true, 1.2),
            txt([X0 + 135, yLT - 195], "alzado", "azul", 19), txt([xp + 35, yLT - 190], "perfil", "verde", 19), txt([X0 + 135, yLT + 116], "planta", "naranja", 19),
          ];
        })(),
      },
    ],
  };
};

/* ───────────── Axonométrico y perspectiva caballera ───────────── */

const axoCaballera = (): Diagrama => {
  const c: Pt = [210, 230];
  const s = 110;
  const h = s * 0.866;
  const top: Pt = [c[0], c[1] - s], tr: Pt = [c[0] + h, c[1] - s / 2], br: Pt = [c[0] + h, c[1] + s / 2], bt: Pt = [c[0], c[1] + s], bl: Pt = [c[0] - h, c[1] + s / 2], tl: Pt = [c[0] - h, c[1] - s / 2];
  const iso: Item[] = [poli([top, tr, c, tl], "verde", 0.12), poli([tl, c, bt, bl], "verde", 0.26), poli([c, tr, br, bt], "verde", 0.38)];
  const ejes: Item[] = [
    seg(c, [c[0], c[1] - s - 36], "blanco", false, 2.4), seg(c, [c[0] + h + 40, c[1] + s / 2 + 22], "blanco", false, 2.4), seg(c, [c[0] - h - 40, c[1] + s / 2 + 22], "blanco", false, 2.4),
    txt([c[0] + 12, c[1] - s - 30], "Z", "blanco", 18, "start"), txt([c[0] + h + 46, c[1] + s / 2 + 30], "X", "blanco", 18, "start"), txt([c[0] - h - 46, c[1] + s / 2 + 30], "Y", "blanco", 18, "end"),
  ];
  // caballera
  const f0: Pt = [380, 330];
  const l = 100;
  const prof = (k: number): Pt => [f0[0] + k * 0.707 * (l / 2) * 1.0, f0[1] - k * 0.707 * (l / 2) * 1.0];
  const dx = prof(1)[0] - f0[0];
  const dy = prof(1)[1] - f0[1];
  const front: Pt[] = [f0, [f0[0] + l, f0[1]], [f0[0] + l, f0[1] - l], [f0[0], f0[1] - l]];
  const back: Pt[] = front.map((p) => [p[0] + dx, p[1] + dy]);
  const cab: Item[] = [
    poli(back, "naranja", 0.08), ...front.map((p, i) => seg(p, back[i]!, "naranja", false, 2)), poli(front, "naranja", 0.28),
  ];
  return {
    label: "Sistema axonométrico (isométrico) y perspectiva caballera: ejes, ángulos y reducción de las aristas",
    pasos: [
      {
        solo: true,
        texto: "El **axonométrico** proyecta el cuerpo **ortogonalmente** sobre un **triedro trirrectángulo** (tres planos perpendiculares) y, después, el cuerpo con sus tres proyecciones sobre un plano distinto.",
        items: [
          poli([[210, 250], [330, 190], [450, 250], [330, 310]], "gris", 0.16), poli([[210, 250], [330, 190], [330, 60], [210, 120]], "gris", 0.1), poli([[330, 190], [450, 250], [450, 120], [330, 60]], "gris", 0.1),
          seg([330, 190], [330, 60], "blanco", false, 2.6), seg([330, 190], [210, 250], "blanco", false, 2.6), seg([330, 190], [450, 250], "blanco", false, 2.6),
          txt([340, 54], "Z", "blanco", 18, "start"), txt([196, 268], "Y", "blanco", 18, "end"), txt([462, 268], "X", "blanco", 18, "start"),
        ],
      },
      {
        solo: true,
        texto: "Si los tres ejes forman **120°** entre sí y las tres aristas se reducen igual, es el **isométrico**, el que más se usa por ser el más rápido. Con dos ángulos iguales es **dimétrico**; con los tres distintos, **trimétrico**.",
        items: [...iso, ...ejes, arc(c, 38, 90, 210, "amarillo", 2), arc(c, 38, 210, 330, "amarillo", 2), arc(c, 38, -30, 90, "amarillo", 2), txt([c[0] + h + 40, c[1] - 40], "ejes a 120°", "amarillo", 18, "start")],
      },
      {
        solo: true,
        texto: "La **perspectiva caballera** es el único sistema que usa la proyección paralela **oblicua**. La cara **paralela al cuadro** se dibuja **sin deformar**; las aristas en profundidad van a 45° y se **reducen** (por ejemplo, a la mitad).",
        items: [...cab, seg(f0, [f0[0] + 70, f0[1]], "blanco", false, 1.2), arc(f0, 46, 0, 45, "amarillo", 2), txt([f0[0] + 56, f0[1] - 14], "45°", "amarillo", 16, "start"), txt([f0[0] + l / 2, f0[1] + 24], "tamaño real", "naranja", 17), txt([f0[0] + l + dx / 2 + 14, f0[1] + dy / 2 + 14], "reducida", "naranja", 17, "start")],
      },
    ],
  };
};

/* ───────────── Perspectiva cónica ───────────── */

const conica = (): Diagrama => {
  const Vp: P3D = [200, 130, -110];
  const cuadroZ = 100;
  const Q: P3D[] = [[130, 60, 300], [330, 60, 300], [330, 230, 300], [130, 230, 300]];
  const sobreCuadro = (p: P3D): P3D => {
    const t = (cuadroZ - Vp[2]) / (p[2] - Vp[2]);
    return [Vp[0] + (p[0] - Vp[0]) * t, Vp[1] + (p[1] - Vp[1]) * t, cuadroZ];
  };
  const horiz = 195;
  const F: Pt = [310, horiz];
  return {
    label: "Perspectiva cónica: punto de vista, cuadro, punto de fuga y cubo en perspectiva frontal",
    pasos: [
      {
        solo: true,
        texto: "Se proyecta el cuerpo sobre un plano, el **cuadro**, desde un **punto de vista** $V$ que hace de ojo: cada punto se proyecta por el rayo que lo une con $V$. Es la perspectiva más **real**.",
        items: [
          poli(planoV(40, 360, 0, 260, cuadroZ), "gris", 0.14), txt(P3(52, 240, cuadroZ), "cuadro", "gris", 19, "start"),
          poli(Q.map(V3), "azul", 0.1, true),
          ...Q.map((p) => seg(V3(Vp), V3(p), "rojo", true, 1.6)),
          poli(Q.map((p) => V3(sobreCuadro(p))), "naranja", 0.24),
          pt(V3(Vp), "V", "rojo", -14, -8),
        ],
      },
      {
        solo: true,
        texto: "Las rectas **paralelas** del espacio que no son paralelas al cuadro **convergen** en un **punto de fuga**: parecen unirse en el horizonte, a la altura del ojo. Todas las paralelas entre sí comparten el mismo punto de fuga.",
        items: [
          seg([20, horiz], [600, horiz], "gris", false, 2), txt([30, horiz - 8], "horizonte", "gris", 17, "start"),
          pt(F, "F", "morado", 12, -10), txt([F[0] + 18, F[1] + 26], "punto de fuga", "morado", 17, "start"),
          ...[60, 190, 430, 560].map((x) => seg([x, 350], F, "morado", false, 2.4)),
        ],
      },
      {
        solo: true,
        texto: "En una **perspectiva frontal** de un cubo, la cara delantera se ve en verdadera forma y las aristas en profundidad **se dirigen al punto de fuga**: lo lejano se ve más **pequeño**.",
        items: (() => {
          const fr: Pt[] = [[150, 300], [310, 300], [310, 140], [150, 140]];
          const t = 0.42;
          const bk = fr.map((p) => [p[0] + (F[0] - p[0]) * t, p[1] + (F[1] - p[1]) * t] as Pt);
          return [
            seg([20, horiz], [600, horiz], "gris", false, 2), pt(F, "F", "morado", 12, -10),
            poli(bk, "morado", 0.08), ...fr.map((p, i) => seg(p, bk[i]!, "morado", false, 2)), poli(fr, "morado", 0.26),
            ...fr.map((p) => lin([p, F], "morado", true, 1.2)),
          ];
        })(),
      },
    ],
  };
};

export const DIAGRAMAS_SISTEMAS: Record<string, Diagrama> = {
  "d11-proyecciones": proyecciones(),
  "d11-sistemas": sistemas(),
  "d11-diedrico-taller": diedricoTaller(),
  "d11-axo-caballera": axoCaballera(),
  "d11-conica": conica(),
};

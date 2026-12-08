import type { Construccion, Nota, Op, P } from "./construcciones-datos";

/**
 * Tema 16 (normalización): construcción del perfil izquierdo a partir del alzado y la planta (Fig. 3 del libro).
 * La pieza es la de los dibujos del tema (`d16-*`): base de 120 × 70 × 30 y, detrás, un bloque de 30 de fondo que llega a 75.
 * Lápices: líneas de proyección y recta a 45° finas; el perfil, resultado, en grueso (`lados`).
 */

export const ETIQUETAS_NORMALIZACION: Record<string, string> = {
  nvL: "L", nvT: "T", nvO: "O", nvA: "A", nvB: "",
  nvZ1: "1″", nvZ2: "2″", nvZ3: "3″", nvP1: "1′", nvP2: "2′", nvP3: "3′",
  nvM1: "m₁", nvM2: "m₂", nvM3: "m₃", nvV1: "", nvV2: "", nvV3: "", nvV4: "", nvV5: "", nvV6: "",
  _a1: "", _a2: "", _a3: "", _a4: "", _p1: "", _p2: "", _p3: "", _p4: "",
};

function lista() {
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  const marca = (p: string) => ops.push({ k: "marca", p });
  return { ops, notas, add, marca };
}

/** Coordenadas del dibujo de taller (como en `d16-vistas-abatimiento`): LT en y = 200 y la charnela OA en x = 340. */
function perfilCon45(): Construccion {
  const lt = 200;
  const oa = 340;
  const x0 = 100;
  const x1 = 220;
  const [top, paso, base] = [85, 130, 160];
  const [pA, pP, pD] = [270, 300, 340]; // planta: atrás, escalón, delante
  const xp = (y: number) => oa + (y - lt); // la recta a 45° lleva cada distancia a LT a la misma distancia a OA
  const pts: Record<string, P> = {
    nvL: [40, lt], nvT: [560, lt], nvO: [oa, lt], nvA: [oa, 40], nvB: [oa, 360],
    _a1: [x0, top], _a2: [x1, top], _a3: [x1, base], _a4: [x0, base],
    _p1: [x0, pA], _p2: [x1, pA], _p3: [x1, pD], _p4: [x0, pD],
    nvZ1: [x1, top], nvZ2: [x1, paso], nvZ3: [x1, base],
    nvP1: [x1, pA], nvP2: [x1, pP], nvP3: [x1, pD],
    nvM1: [xp(pA), pA], nvM2: [xp(pP), pP], nvM3: [xp(pD), pD],
    nvV1: [xp(pA), top], nvV2: [xp(pP), top], nvV3: [xp(pP), paso], nvV6: [xp(pD), paso], nvV5: [xp(pD), base], nvV4: [xp(pA), base],
    _e1: [x0, paso], _e2: [x1, paso], _e3: [x0, pP], _e4: [x1, pP],
  };
  const LT: [string, string] = ["nvL", "nvT"];
  const { ops, notas, add, marca } = lista();
  add({ k: "angulo", v: "nvO", base: 0, obj: 45, signo: -1, largo: 190 }, { title: "Recta a 45°", text: "Por $O$, el punto donde se cortan $LT$ y la charnela $OA$, se traza con la escuadra de 45° una recta hacia abajo y a la derecha. Servirá para pasar el **fondo** de la planta al perfil.", fact: "45°" });
  add({ k: "paralelas", recta: LT, marcas: ["nvP1"], cortes: ["nvM1"] }, { title: "La cara de atrás, desde la planta", text: "Por $1'$, el punto de la planta más cercano a $LT$ (la cara de **atrás** de la pieza), se traza la paralela a $LT$ hasta la recta a 45°.", fact: "Paralela" });
  marca("nvM1");
  add({ k: "paralelas", recta: LT, marcas: ["nvP2"], cortes: ["nvM2"] }, { title: "El escalón", text: "Por $2'$, donde la planta muestra el borde del bloque alto, otra paralela a $LT$ hasta la recta a 45°.", fact: "Paralela" });
  marca("nvM2");
  add({ k: "paralelas", recta: LT, marcas: ["nvP3"], cortes: ["nvM3"] }, { title: "La cara de delante", text: "Por $3'$, la cara de **delante** (la más alejada de $LT$), la última paralela hasta la recta a 45°.", fact: "Paralela" });
  marca("nvM3");
  add({ k: "perp", recta: LT, punto: "nvM1", traza: ["nvM1", "nvV1"] }, { title: "Subir al perfil: atrás", text: "Desde el corte con la recta a 45° se sube una **perpendicular a LT**: el fondo medido desde $LT$ en la planta queda medido desde $OA$ en el perfil. Esta es la cara de atrás.", fact: "90°" });
  add({ k: "perp", recta: LT, punto: "nvM2", traza: ["nvM2", "nvV2"] }, { title: "Subir al perfil: escalón", text: "Lo mismo desde el segundo corte: es la cara delantera del bloque alto.", fact: "90°" });
  add({ k: "perp", recta: LT, punto: "nvM3", traza: ["nvM3", "nvV6"] }, { title: "Subir al perfil: delante", text: "Y desde el tercero, la cara de delante de la base.", fact: "90°" });
  add({ k: "paralelas", recta: LT, marcas: ["nvZ1"], cortes: ["nvV2"] }, { title: "La altura total, desde el alzado", text: "Ahora las **alturas**, que el perfil comparte con el alzado. Por $1''$, lo más alto de la pieza, se traza la paralela a $LT$: corta a las dos primeras verticales.", fact: "Paralela" });
  marca("nvV1"); marca("nvV2");
  add({ k: "paralelas", recta: LT, marcas: ["nvZ2"], cortes: ["nvV6"] }, { title: "La altura del escalón", text: "Por $2''$, la altura de la base, otra paralela: corta a la vertical del escalón y a la de delante.", fact: "Paralela" });
  marca("nvV3"); marca("nvV6");
  add({ k: "paralelas", recta: LT, marcas: ["nvZ3"], cortes: ["nvV5"] }, { title: "La base", text: "Por $3''$, la base de la pieza: corta a la vertical de atrás y a la de delante.", fact: "Paralela" });
  marca("nvV4"); marca("nvV5");
  add({ k: "lados", pts: ["nvV1", "nvV2", "nvV3", "nvV6", "nvV5", "nvV4"] }, { title: "El perfil izquierdo", text: "Se unen los seis puntos y se repasa el contorno en **trazo grueso**: el perfil muestra la **L** de la pieza, alta detrás y baja delante. Las líneas de proyección y la recta a 45° quedan finas." });
  return {
    titulo: "Perfil izquierdo a partir del alzado y la planta",
    intro: "Se conocen el **alzado** y la **planta** de una pieza, dibujados en el sistema europeo, y se quiere su **perfil izquierdo**, a la derecha del alzado. Las **alturas** se llevan del alzado con paralelas a $LT$; el **fondo**, de la planta, con una recta a 45° desde $O$.",
    pts,
    dados: ["nvO", "nvL", "nvT", "nvA", "nvZ1", "nvZ2", "nvZ3", "nvP1", "nvP2", "nvP3"],
    rotulos: { nvM1: [8, -4], nvM2: [8, -4], nvM3: [8, -4], nvZ1: [6, -6], nvZ2: [6, -6], nvZ3: [6, 16], nvP1: [6, -6], nvP2: [6, -6], nvP3: [6, 16], nvO: [-16, 16], nvA: [8, 4], nvL: [-4, -8], nvT: [-6, -8] },
    datos: [],
    base: [["nvL", "nvT"], ["nvA", "nvB"], ["_a1", "_a2"], ["_a2", "_a3"], ["_a3", "_a4"], ["_a4", "_a1"], ["_e1", "_e2"], ["_p1", "_p2"], ["_p2", "_p3"], ["_p3", "_p4"], ["_p4", "_p1"], ["_e3", "_e4"]],
    suave: [["nvL", "nvT"], ["nvA", "nvB"]],
    radioMin: 30,
    escala: 0.8,
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_NORMALIZACION = {
  "vistas-perfil-45": perfilCon45(),
} satisfies Record<string, Construccion>;

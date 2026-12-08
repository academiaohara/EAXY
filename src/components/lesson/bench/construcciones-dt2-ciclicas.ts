import type { Construccion, Nota, Op, P } from "./construcciones-datos";

/**
 * Dibujo Técnico 2º Bachillerato, tema 6 del libro (Donostiarra): curvas técnicas. Cicloide por puntos (Fig. 1) y
 * envolvente de la circunferencia (Fig. 5). Lápices: construcción fina; la curva, en grueso.
 */

const SUB = ["₀", "₁", "₂", "₃", "₄", "₅", "₆", "₇", "₈"];

export const ETIQUETAS_DT2_CICLICAS: Record<string, string> = {
  cyO: "O", cyP0: "P", cyb1: "", cyb2: "", cyG: "",
  ...Object.fromEntries(Array.from({ length: 7 }, (_, i) => [`cyD${i + 1}`, String(i + 1)])),
  ...Object.fromEntries(Array.from({ length: 8 }, (_, i) => [`cyO${i + 1}`, `O${SUB[i + 1]}`])),
  ...Object.fromEntries(Array.from({ length: 8 }, (_, i) => [`cyP${i + 1}`, `P${SUB[i + 1]}`])),
  evO: "O", evD0: "T",
  ...Object.fromEntries(Array.from({ length: 5 }, (_, i) => [`evD${i + 1}`, String(i + 1)])),
  ...Object.fromEntries(Array.from({ length: 6 }, (_, i) => [`evP${i + 1}`, `P${SUB[i + 1]}`])),
  ...Object.fromEntries(Array.from({ length: 7 }, (_, i) => [`evq${i}`, ""])),
};

function cicloide(): Construccion {
  const r = 68, x0 = 125, yb = 340;
  const L = 2 * Math.PI * r;
  const yc = yb - r;
  const O: P = [x0, yc];
  const th = (i: number) => (i * Math.PI) / 4;
  const pts: Record<string, P> = { cyO: O, cyP0: [x0, yb], cyb1: [x0 - 50, yb], cyb2: [x0 + L + 50, yb], cyG: [x0 + L + 40, yc - r] };
  const rotulos: Record<string, [number, number]> = { cyO: [-18, 4], cyP0: [-6, 20] };
  for (let i = 1; i <= 7; i += 1) {
    const d: P = [O[0] + r * Math.sin(th(i)), O[1] + r * Math.cos(th(i))];
    pts[`cyD${i}`] = d;
    rotulos[`cyD${i}`] = [(d[0] - O[0]) * 0.28 - 4, (d[1] - O[1]) * 0.28 + 5];
  }
  for (let i = 1; i <= 8; i += 1) {
    const c: P = [x0 + r * th(i), yc];
    pts[`cyO${i}`] = c;
    rotulos[`cyO${i}`] = [-8, 18];
    pts[`cyP${i}`] = [c[0] - r * Math.sin(th(i)), c[1] + r * Math.cos(th(i))];
    rotulos[`cyP${i}`] = i === 8 ? [-6, 20] : [-6, -10];
  }
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  add({ k: "recta", a: "cyD7", b: "cyD1", hasta: "cyP7" }, { title: "Paralelas por las divisiones", text: "La base ya está rectificada ($2\\pi r$ en ocho partes) y los centros $O_1…O_8$ marcados. Por cada pareja de divisiones de la ruleta a la misma altura, $1$ y $7$, se traza la paralela a la base." });
  add({ k: "recta", a: "cyD6", b: "cyD2", hasta: "cyP6" });
  add({ k: "recta", a: "cyD5", b: "cyD3", hasta: "cyP5" }, { title: "Tres paralelas", text: "Lo mismo por $2$ y $6$ y por $3$ y $5$. La paralela por $4$ ya está: es la tangente por arriba." });
  add({ k: "medir", de: "cyO", a: "cyP0" }, { title: "El radio", text: "Se toma con el compás el radio $r$ de la ruleta." });
  for (let i = 1; i <= 8; i += 1) {
    const par = i <= 4 ? i : 8 - i;
    add({ k: "arco", c: `cyO${i}`, hacia: `cyP${i}`, ang: [-14, 14] }, i === 1 ? { title: "Primer punto", text: "Con centro en $O_1$, un arco que corta a la paralela por la división $1$: es $P_1$, donde está $P$ cuando la ruleta ha rodado una parte." } : i === 2 ? { title: "Los demás puntos", text: `Con centro en cada $O_i$, el arco corta a la paralela de su división (la ${par}, aquí). Al pasar de la mitad, las divisiones se repiten: $O_5$ va con la 3, $O_6$ con la 2…` } : undefined);
    add({ k: "marca", p: `cyP${i}` });
  }
  add({ k: "curvaPuntos", pts: ["cyP0", ...Array.from({ length: 8 }, (_, i) => `cyP${i + 1}`)] }, { title: "La cicloide", text: "Se unen los puntos con una curva suave, en trazo grueso: una **arcada** de la cicloide, de altura $2r$ y anchura $2\\pi r$.", fact: "Curva por los puntos" });
  return {
    titulo: "Cicloide por puntos",
    intro: "La ruleta de centro $O$ rueda sobre la base. Se busca la trayectoria del punto $P$ durante una vuelta, con la ruleta dividida en **ocho** partes.",
    pts,
    rotulos,
    dados: ["cyO", "cyP0", "cyb1", "cyb2", ...Array.from({ length: 7 }, (_, i) => `cyD${i + 1}`), ...Array.from({ length: 8 }, (_, i) => `cyO${i + 1}`)],
    datos: [],
    base: [["cyb1", "cyb2"], ["cyO", "cyO8"], ["cyD4", "cyG"]],
    suave: [["cyO", "cyO8"], ["cyD4", "cyG"]],
    circulos: [{ c: "cyO", r }],
    ops,
    notas,
  };
}

function envolvente(): Construccion {
  const r = 30;
  const O: P = [390, 150];
  const L = 2 * Math.PI * r;
  const t = (i: number) => (i * Math.PI) / 3;
  const D = (i: number): P => [O[0] + r * Math.cos(t(i)), O[1] - r * Math.sin(t(i))];
  const pts: Record<string, P> = { evO: O };
  const rotulos: Record<string, [number, number]> = { evO: [-6, 18], evD0: [8, 14] };
  for (let i = 0; i <= 5; i += 1) {
    pts[`evD${i}`] = D(i);
    if (i > 0) rotulos[`evD${i}`] = [(D(i)[0] - O[0]) * 0.5 - 4, (D(i)[1] - O[1]) * 0.5 + 5];
  }
  for (let i = 1; i <= 6; i += 1) {
    const d = D(i % 6);
    const p: P = [d[0] + r * t(i) * Math.sin(t(i)), d[1] + r * t(i) * Math.cos(t(i))];
    pts[`evP${i}`] = p;
    const n = Math.hypot(p[0] - O[0], p[1] - O[1]);
    rotulos[`evP${i}`] = [((p[0] - O[0]) / n) * 18 - 6, ((p[1] - O[1]) / n) * 18 + 6];
  }
  for (let i = 0; i <= 6; i += 1) pts[`evq${i}`] = [24 + (i * L) / 6, 40];
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  for (let i = 1; i <= 6; i += 1) {
    const d = `evD${i % 6}`;
    add({ k: "perp", recta: ["evO", d], punto: d, traza: [d, `evP${i}`] }, i === 1 ? { title: "Tangente en la división 1", text: "La tangente en $1$ es perpendicular al radio $O1$. Sobre ella se llevará el arco desenrollado.", fact: "90°" } : i === 6 ? { title: "Vuelta completa", text: "En la sexta división se vuelve a $T$: la tangente en $T$ recibe la longitud entera $2\\pi r$." } : undefined);
    add({ k: "medir", de: "evq0", a: `evq${i}` }, i === 1 ? { title: "Arco rectificado", text: "La longitud de la circunferencia, $2\\pi r$, está rectificada arriba y dividida en seis. Se toma **una** parte." } : i === 2 ? { title: "Dos partes", text: "Para la división $2$, dos partes; para la $3$, tres; y así sucesivamente." } : undefined);
    add({ k: "arco", c: d, hacia: `evP${i}`, ang: [-12, 12] });
    add({ k: "marca", p: `evP${i}` }, i === 1 ? { title: "Primer punto", text: "El arco corta a la tangente en $P_1$: el extremo del hilo cuando se ha desenrollado una sexta parte." } : undefined);
  }
  add({ k: "curvaPuntos", pts: ["evD0", ...Array.from({ length: 6 }, (_, i) => `evP${i + 1}`)] }, { title: "La envolvente", text: "La curva suave por $T, P_1…P_6$ es la **envolvente** de la circunferencia: el perfil de los dientes de la mayoría de los engranajes.", fact: "Curva por los puntos" });
  return {
    titulo: "Envolvente de la circunferencia",
    intro: "Se busca la curva que describe el extremo $T$ de un hilo que se desenrolla de la circunferencia de centro $O$. La circunferencia está dividida en **seis** partes y su longitud, rectificada arriba.",
    pts,
    rotulos,
    dados: ["evO", ...Array.from({ length: 6 }, (_, i) => `evD${i}`), ...Array.from({ length: 7 }, (_, i) => `evq${i}`)],
    datos: [{ a: "evq0", b: "evq6", nombre: "2πr", color: "ambar" }],
    base: Array.from({ length: 6 }, (_, i) => ["evO", `evD${i}`] as [string, string]),
    suave: Array.from({ length: 6 }, (_, i) => ["evO", `evD${i}`] as [string, string]),
    circulos: [{ c: "evO", r }],
    radioMin: 26,
    radioMax: 230,
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_DT2_CICLICAS = {
  "cicloide-puntos": cicloide(),
  "envolvente-circunferencia": envolvente(),
} satisfies Record<string, Construccion>;

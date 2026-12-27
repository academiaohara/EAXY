/** Expresión Gráfica; Tema 4: vistas y perspectiva. Piezas, láminas y correcciones de los retos. */
import { definirLamina } from "./lamina-datos";
import { cilindro, mas, pieza, prisma, taladro } from "./pieza";
import { bloque, piezaDe, type Solido3 } from "./isometrica-datos";

export const LEVEL = "Expresión Gráfica; Tema 4";

// ── Lección 1: cada vista en su sitio ───────────────────────────────────

export const S1: Solido3 = {
  mas: [bloque(0, 60, 0, 40, 0, 10), { eje: "x", pts: [[10, 10], [40, 10], [40, 35], [25, 35]], desde: 0, hasta: 15 }],
  menos: [bloque(40, 60, 0, 15, 0, 10)],
};
export const P1 = piezaDe("Apoyo con cuña", S1);
/** La del ejemplo de la teoría: escalón y ventana. */
export const S1T: Solido3 = {
  mas: [bloque(0, 70, 0, 40, 0, 15), bloque(0, 25, 0, 40, 15, 45)],
  menos: [bloque(45, 70, 0, 20, 5, 15)],
};
export const P1T = piezaDe("Escalón con rebaje", S1T);

export type Sitio = "arriba" | "abajo" | "izq" | "der";
export const SITIOS: { id: Sitio; nombre: string }[] = [
  { id: "arriba", nombre: "encima del alzado" }, { id: "abajo", nombre: "debajo del alzado" },
  { id: "izq", nombre: "a la izquierda del alzado" }, { id: "der", nombre: "a la derecha del alzado" },
];
export const TARJETAS = [
  { id: "A", vista: "perfilDerecho" }, { id: "B", vista: "planta" }, { id: "C", vista: "inferior" }, { id: "D", vista: "perfil" },
] as const;
export const SOL1: Record<Sitio, string> = { arriba: "C", abajo: "B", izq: "A", der: "D" };
export type Colocadas = Partial<Record<Sitio, string>>;
export function check1(s: Colocadas): { ok: boolean; message: string } {
  if (SITIOS.some((x) => !s[x.id])) return { ok: false, message: "Quedan sitios vacíos: en este reto se usan las cuatro vistas." };
  const mal = SITIOS.filter((x) => s[x.id] !== SOL1[x.id]);
  if (!mal.length) return { ok: true, message: "Primer diedro: lo que se ve desde arriba va abajo, y lo que se ve desde la izquierda va a la derecha." };
  if (s.der === "A" && s.izq === "D") return { ok: false, message: "Has cambiado los perfiles: así sería tercer diedro. La vista desde la izquierda va a la derecha." };
  if (s.abajo === "C" && s.arriba === "B") return { ok: false, message: "La planta va debajo del alzado, aunque se mire desde arriba." };
  return { ok: false, message: `No encaja la vista que has puesto ${mal[0]!.nombre}. Compara sus medidas y el lado donde quedan el rebaje y la cuña.` };
}

// ── Lección 2: la planta, mirando la pieza ──────────────────────────────

export const S2T: Solido3 = {
  mas: [bloque(0, 80, 0, 45, 0, 12), { eje: "y", pts: [[0, 12], [28, 12], [28, 50], [14, 50]], desde: 0, hasta: 45 }],
  agujeros: [{ eje: "z", c: [58, 22], r: 10, desde: 0, hasta: 12 }],
  menos: [bloque(28, 40, 0, 45, 0, 5)],
};
export const P2T = piezaDe("Escuadra con ranura", S2T);
export const S2: Solido3 = {
  mas: [bloque(0, 60, 0, 40, 0, 10), bloque(0, 15, 0, 40, 10, 35)],
  menos: [bloque(20, 30, 0, 40, 0, 5), bloque(35, 55, 0, 15, 0, 10)],
  agujeros: [{ eje: "z", c: [45, 30], r: 5, desde: 0, hasta: 10 }],
};
export const P2 = piezaDe("Soporte con ranura", S2);
export const L2 = definirLamina({
  modelo: P2, vistas: ["alzado", "planta"], trabajo: "planta", tareas: ["trazar"], rejilla: 5,
  bien: "Planta completa: contorno, rebaje, agujero, las dos ocultas de la ranura de abajo y los ejes.",
});
export const S2P: Solido3 = {
  mas: [bloque(0, 90, 0, 50, 0, 10), { eje: "y", pts: [[0, 10], [40, 10], [40, 45], [20, 45]], desde: 30, hasta: 50 }],
  menos: [bloque(60, 90, 15, 35, 0, 10)],
  agujeros: [{ eje: "y", c: [30, 28], r: 7, desde: 30, hasta: 50 }],
};
export const P2P = piezaDe("Apoyo inclinado", S2P);

// ── Lección 3: la tercera vista ─────────────────────────────────────────

export const S3T: Solido3 = {
  mas: [bloque(0, 70, 0, 50, 0, 12), bloque(0, 25, 20, 50, 12, 45)],
  menos: [bloque(45, 70, 0, 25, 0, 12)],
};
export const P3T = piezaDe("Peana en L", S3T);
export const S3: Solido3 = {
  mas: [{ eje: "x", pts: [[0, 0], [50, 0], [50, 40], [35, 40], [15, 20], [0, 20]], desde: 0, hasta: 60 }],
  menos: [bloque(20, 40, 30, 50, 25, 40)],
};
export const P3 = piezaDe("Cuña ranurada", S3);
export const L3 = definirLamina({
  modelo: P3, vistas: ["alzado", "planta", "perfil"], trabajo: "perfil", tareas: ["trazar"], rejilla: 5, ejes: false,
  bien: "Ese es el perfil: la rampa baja hacia delante, que aquí queda a la derecha, y la ranura se ve a trazos.",
});
export const S3P: Solido3 = {
  mas: [{ eje: "x", pts: [[0, 0], [60, 0], [60, 45], [40, 45], [40, 25], [0, 15]], desde: 0, hasta: 70 }],
  menos: [bloque(0, 20, 20, 60, 10, 45)],
};
export const P3P = piezaDe("Tope con rampa", S3P);

// ── Lección 4: perspectivas ─────────────────────────────────────────────

/** Pieza de la teoría: un bloque con un agujero en la cara de delante. */
export const S4T: Solido3 = { mas: [bloque(0, 60, 0, 40, 0, 40)] };
export const S4A: Solido3 = { mas: [bloque(0, 60, 0, 40, 0, 12)] };
export const S4B: Solido3 = { mas: [...S4A.mas, bloque(0, 60, 28, 40, 12, 45)] };
export const S4C: Solido3 = { mas: S4B.mas, agujeros: [{ eje: "y", c: [30, 28], r: 11, desde: 28, hasta: 40 }] };
export const P4C = piezaDe("Escuadra taladrada", S4C);
/** La del reto, sin el agujero: la elipse se elige aparte. */
export const S4R: Solido3 = { mas: [bloque(0, 50, 0, 40, 0, 10), bloque(0, 50, 30, 40, 10, 40)] };
export const RETO4 = {
  solido: S4R, g: 10, agujero: { c: [30, 30, 25] as const, r: 10 },
  /** Las dos aristas de abajo, ya puestas: fijan dónde va el dibujo en la trama. */
  dadas: [[0, 0, 5, 5], [0, 0, -4, 4]] as [number, number, number, number][],
  bien: "Isométrica completa: aristas paralelas a los tres ejes y la elipse tumbada en la cara de delante.",
};
export const P4R = piezaDe("Escuadra", { ...S4R, agujeros: [{ eje: "y", c: [30, 25], r: 10, desde: 30, hasta: 40 }] });

// ── Lección 5: escala ───────────────────────────────────────────────────

export const ESCALAS = [
  { t: "1:10", f: 0.1 }, { t: "1:5", f: 0.2 }, { t: "1:2", f: 0.5 }, { t: "1:1", f: 1 }, { t: "2:1", f: 2 },
] as const;
/** La placa del reto, en mm reales, y el hueco libre de un A4 apaisado. */
export const PLACA = { ancho: 440, alto: 240 } as const;
export const HUECO = { ancho: 250, alto: 140 } as const;
export const cabe = (k: number) => PLACA.ancho * ESCALAS[k]!.f <= HUECO.ancho && PLACA.alto * ESCALAS[k]!.f <= HUECO.alto;
export const R5 = { inicial: 0, objetivo: 2 } as const;
export function check5(k: number): { ok: boolean; message: string } {
  const e = ESCALAS[k]!;
  if (k === R5.objetivo) return { ok: true, message: "1:2: la placa ocupa 220 × 120 mm. Cabe y se lee bien; las cotas siguen diciendo 440 y 240." };
  if (!cabe(k)) return { ok: false, message: `A ${e.t} la placa mide ${PLACA.ancho * e.f} × ${PLACA.alto * e.f} mm y se sale del hueco de ${HUECO.ancho} × ${HUECO.alto}.` };
  return { ok: false, message: `A ${e.t} cabe, pero queda pequeña. Se elige la mayor escala normalizada que quepa.` };
}

// ── Ejercicios ──────────────────────────────────────────────────────────

/** 1. Soporte escalonado. */
export const E1: Solido3 = {
  mas: [bloque(0, 80, 0, 50, 0, 12), { eje: "y", pts: [[0, 12], [30, 12], [30, 45], [15, 45]], desde: 25, hasta: 50 }],
  agujeros: [{ eje: "z", c: [58, 25], r: 8, desde: 0, hasta: 12 }],
};
/** 2. Peana con muñón horizontal. */
export const P_E2 = pieza("Peana con muñón", [
  mas(prisma("y", [[0, 0], [100, 0], [90, 12], [10, 12]], 0, 50)),
  mas(prisma("y", [[25, 12], [75, 12], [66, 45], [34, 45]], 30, 44)),
  mas(cilindro("y", [50, 45], 36, 10, 46)),
  taladro("y", [50, 45], 16, 10, 46),
]);
/** 3. Pared inclinada con ventana y taco taladrado. */
export const E3: Solido3 = {
  mas: [bloque(0, 90, 0, 50, 0, 10), { eje: "y", pts: [[0, 10], [30, 10], [30, 50], [18, 50]], desde: 0, hasta: 50 }, bloque(60, 90, 10, 40, 10, 25)],
  menos: [bloque(-5, 40, 15, 35, 20, 35)],
  agujeros: [{ eje: "z", c: [75, 25], r: 7, desde: 0, hasta: 25 }],
};
/** 4. Bloque con rampa y ranura: falta el perfil. */
export const E4: Solido3 = {
  mas: [{ eje: "x", pts: [[0, 0], [55, 0], [55, 45], [35, 45], [35, 25], [15, 12], [0, 12]], desde: 0, hasta: 70 }],
  menos: [bloque(25, 45, 25, 60, 30, 50)],
};
/** 5 y 6. Escuadra con chaflán y agujero, para las dos perspectivas. */
export const E5A: Solido3 = { mas: [bloque(0, 70, 0, 45, 0, 12)] };
export const E5B: Solido3 = { mas: [...E5A.mas, { eje: "y", pts: [[0, 12], [45, 12], [45, 36], [27, 48], [0, 48]], desde: 33, hasta: 45 }] };
export const E5: Solido3 = { mas: E5B.mas, agujeros: [{ eje: "y", c: [22, 30], r: 10, desde: 33, hasta: 45 }] };
export const COEF6 = 0.6;
/** 7. Palanca para averiguar la escala (cotas reales). */
export const P_E7 = pieza("Palanca", [
  mas(prisma("z", [[0, -18], [180, -32], [180, 32], [0, 18]], 0, 16)),
  mas(cilindro("z", [0, 0], 40, 0, 24)),
  mas(cilindro("z", [180, 0], 80, 0, 40)),
  taladro("z", [0, 0], 20, 0, 24),
  taladro("z", [180, 0], 46, 0, 40),
]);
export const DATOS7 = { cota: 180, medido: 60, largo: 240, util: 180 } as const;
/** 8. Biela con brazo. */
export const P_E8 = pieza("Biela con brazo", [
  mas(prisma("z", [[0, -16], [140, -30], [140, 30], [0, 16]], 0, 18)),
  mas(cilindro("z", [0, 0], 36, 0, 28)),
  mas(cilindro("z", [140, 0], 70, 0, 45)),
  mas(cilindro("z", [140, 0], 54, 45, 60)),
  taladro("z", [0, 0], 18, 0, 28),
  taladro("z", [140, 0], 36, 0, 60),
]);
export const DATOS8 = { cota: 140, medido: 70, largo: 18 + 140 + 35, alto: 60, fondo: 70, util: 180 } as const;

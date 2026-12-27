/**
 * Fundamentos de Informática; Tema 5 (El ordenador: hardware y redes): corrección de los retos de las 8 lecciones. El
 * programa de la lección 2 se ejecuta de verdad y las redes de la 8 se comparan con la máscara, bit a bit.
 */
import { py, valor, type Bit, type Check } from "./tema1";
import { renglones } from "./tema4";

export const LEVEL_5 = "Fundamentos de Informática; Tema 5";
export const NADA = "—";
/** Siguiente valor de una lista, dando la vuelta al llegar al final. */
export const siguiente = <V>(lista: readonly V[], v: V): V => lista[(lista.indexOf(v) + 1) % lista.length]!;

// ── 1. El esquema de Von Neumann ─────────────────────────────────────────
export const PARTES_1 = [NADA, "Memoria principal", "Unidad de control", "Unidad de E/S", "ALU", "Periféricos"] as const;
/** Huecos: los dos de la CPU, la memoria, la entrada/salida y lo de fuera. */
export const PISTAS_1 = ["coordina todo", "hace las cuentas", "programas y datos", "conecta con fuera", "teclado, pantalla"] as const;
export const SOLUCION_1 = ["Unidad de control", "ALU", "Memoria principal", "Unidad de E/S", "Periféricos"] as const;
export function checkR1(h: readonly string[]): Check {
  if (h.includes(NADA)) return { ok: false, message: "Quedan huecos vacíos: pulsa cada uno hasta que salga su nombre." };
  if (h[0] === "ALU" && h[1] === "Unidad de control") return { ok: false, message: "Esas dos van en la CPU, pero al revés: la ALU hace las cuentas y la unidad de control coordina." };
  const mal = SOLUCION_1.findIndex((v, k) => v !== h[k]);
  if (mal < 0) return { ok: true, message: "Eso es: CPU, memoria, entrada/salida y periféricos, unidos por los buses. Es el esquema que pide el examen." };
  return { ok: false, message: `Revisa el hueco «${PISTAS_1[mal]}»: ahí no va ${h[mal] === "ALU" ? "la ALU" : h[mal]!.toLowerCase().replace("e/s", "E/S")}.` };
}

// ── 2. Un programa de tres instrucciones ─────────────────────────────────
export const OPS_2 = ["CARGA", "SUMA", "RESTA", "GUARDA"] as const;
export const DIRS_2 = [4, 5, 6] as const;
export type Instr = { op: (typeof OPS_2)[number]; dir: number };
export const DATOS_2: Readonly<Record<number, number>> = { 4: 12, 5: 5, 6: 0 };
export const INICIAL_2: Instr[] = [{ op: "CARGA", dir: 4 }, { op: "CARGA", dir: 4 }, { op: "CARGA", dir: 4 }];
/** Ejecuta el programa: el registro A empieza en 0. */
export function ejecuta(prog: readonly Instr[]) {
  const mem: Record<number, number> = { ...DATOS_2 };
  let a = 0;
  for (const { op, dir } of prog) {
    if (op === "CARGA") a = mem[dir]!;
    else if (op === "SUMA") a += mem[dir]!;
    else if (op === "RESTA") a -= mem[dir]!;
    else mem[dir] = a;
  }
  return { a, mem };
}
export function checkR2(prog: readonly Instr[]): Check {
  const { a, mem } = ejecuta(prog);
  if (mem[6] === 7) return { ok: true, message: "Eso es: la CPU lee cada instrucción, la ejecuta y pasa a la siguiente. En la posición 6 queda 12 − 5 = 7." };
  if (!prog.some((i) => i.op === "GUARDA" && i.dir === 6)) return { ok: false, message: `Al terminar, el registro vale ${String(a).replace("-", "−")}, pero nadie lo guarda en la posición 6.` };
  if (mem[6] === -7) return { ok: false, message: "Sale 5 − 12 = −7: están cambiados los dos datos." };
  return { ok: false, message: `En la posición 6 queda ${String(mem[6]).replace("-", "−")}, y se pide 12 − 5. Sigue el registro instrucción a instrucción.` };
}

// ── 3. Capacidad de una memoria ──────────────────────────────────────────
export const LINEAS_3 = [8, 9, 10, 11, 12, 13] as const;
export const PALABRAS_3 = [8, 16, 32] as const;
export type R3 = { lineas: number; palabra: number };
export const INICIAL_3: R3 = { lineas: 8, palabra: 8 };
export const bytes3 = (s: R3) => (2 ** s.lineas * s.palabra) / 8;
/** Capacidad para rótulos: en KB si pasa de 1024 bytes. */
export const capacidad = (b: number) => (b >= 1024 ? `${b / 1024} KB` : `${b} bytes`);
export function checkR3(s: R3): Check {
  if (s.palabra !== 16) return { ok: false, message: `Ahora cada posición guarda ${s.palabra} bits, y se piden 2 bytes: 16 bits.` };
  if (s.lineas === 12) return { ok: false, message: "Con 12 líneas hay 4096 posiciones, pero cada una ocupa 2 bytes: salen 8 KB." };
  if (bytes3(s) === 4096) return { ok: true, message: "Eso es: 2048 posiciones de 2 bytes son 4096 bytes, es decir, 4 KB." };
  return { ok: false, message: `Ahora caben ${capacidad(bytes3(s))}: ${bytes3(s) < 4096 ? "faltan líneas" : "sobran líneas"}. Cada línea más duplica las posiciones.` };
}

// ── 4. Los tres buses ────────────────────────────────────────────────────
export type R4 = { dir: Bit[]; dato: Bit[]; orden: "leer" | "escribir" };
export const INICIAL_4: R4 = { dir: [0, 0, 0], dato: [0, 0, 0, 0], orden: "leer" };
export const OBJETIVO_4 = { dir: 6, dato: 13 } as const;
export function checkR4(s: R4): Check {
  const dir = valor(s.dir);
  const dato = valor(s.dato);
  if (dir === OBJETIVO_4.dato || dato === OBJETIVO_4.dir) return { ok: false, message: "Parece que están cambiados: el 6 es la dirección y el 13, el dato." };
  if (dir !== OBJETIVO_4.dir) return { ok: false, message: `El bus de direcciones señala la posición ${dir}, y tiene que señalar la 6.` };
  if (dato !== OBJETIVO_4.dato) return { ok: false, message: `La dirección está bien. En el bus de datos va el ${dato}, y tiene que ir el 13.` };
  if (s.orden === "leer") return { ok: false, message: "La dirección y el dato están bien, pero la orden es leer: la memoria no guardaría nada." };
  return { ok: true, message: "Eso es: direcciones dice dónde, datos dice qué y control dice qué hacer." };
}

// ── 5. De la más rápida a la más lenta ───────────────────────────────────
export const MEMORIAS_5 = ["Registros", "Caché", "RAM", "SSD", "Disco duro"] as const;
/** `orden[k]`: memoria de la fila k; `borra[m]`: si se ha marcado que la memoria m se borra al apagar. */
export type R5 = { orden: number[]; borra: boolean[] };
export const INICIAL_5: R5 = { orden: [4, 2, 0, 3, 1], borra: [false, false, false, false, false] };
export function checkR5(s: R5): Check {
  const mal = s.orden.findIndex((m, k) => k > 0 && m < s.orden[k - 1]!);
  if (mal > 0) return { ok: false, message: `Revisa el orden: ${MEMORIAS_5[s.orden[mal]!]} es más rápida que ${MEMORIAS_5[s.orden[mal - 1]!]}, y está debajo.` };
  const m = s.borra.findIndex((v, k) => v !== k < 3);
  if (m >= 0) return { ok: false, message: m < 3 ? `El orden está bien. ${MEMORIAS_5[m]} necesita corriente para guardar los datos: al apagar, se borra.` : `El orden está bien, pero ${MEMORIAS_5[m]} conserva los datos sin corriente: por eso se guardan ahí los ficheros.` };
  return { ok: true, message: "Eso es: las tres de arriba son rápidas y volátiles; las dos de abajo, lentas y permanentes." };
}

// ── 6. Entrada, salida, las dos o ninguna ────────────────────────────────
export const CLASES_6 = ["?", "entrada", "salida", "entrada/salida", "no periférico"] as const;
export const APARATOS_6 = [
  { n: "Teclado", t: "teclado", c: "entrada", pista: "manda lo que escribes hacia la memoria." },
  { n: "Impresora", t: "impresora", c: "salida", pista: "recibe datos de la memoria para ponerlos en papel." },
  { n: "Pantalla táctil", t: "tactil", c: "entrada/salida", pista: "muestra imágenes y también detecta el dedo." },
  { n: "Placa base", t: "placa", c: "no periférico", pista: "es donde se conecta todo lo demás." },
  { n: "Micrófono", t: "microfono", c: "entrada", pista: "manda el sonido hacia la memoria." },
  { n: "Altavoz", t: "altavoz", c: "salida", pista: "recibe el sonido desde la memoria." },
  { n: "Disco duro", t: "hdd", c: "entrada/salida", pista: "en él se lee y se escribe." },
  { n: "Memoria RAM", t: "ram", c: "no periférico", pista: "es la memoria principal, una parte del propio ordenador." },
] as const;
export function checkR6(c: readonly string[]): Check {
  if (c.includes("?")) return { ok: false, message: "Queda algún aparato sin clasificar: púlsalo hasta que salga su clase." };
  const mal = APARATOS_6.findIndex((a, k) => a.c !== c[k]);
  if (mal >= 0) return { ok: false, message: `Revisa ${APARATOS_6[mal]!.n}: ${APARATOS_6[mal]!.pista}` };
  return { ok: true, message: "Eso es: se mira hacia dónde van los datos, vistos desde la memoria del ordenador." };
}

// ── 7. Qué aparato va en cada sitio ──────────────────────────────────────
export const EQUIPOS_7 = [NADA, "router", "switch", "punto de acceso"] as const;
/** Huecos: sala con cables, sala sin cables y salida a Internet. */
export const SOLUCION_7 = ["switch", "punto de acceso", "router"] as const;
export function checkR7(e: readonly string[]): Check {
  if (e.includes(NADA)) return { ok: false, message: "Falta algún aparato: pulsa cada hueco hasta que salga el que toca." };
  if (e[2] !== "router") return { ok: false, message: "Para salir a Internet hay que pasar de una red a otra: eso lo hace el router." };
  if (e[0] !== "switch") return { ok: false, message: "La sala 1 tiene ordenadores cercanos, con cable y en la misma red: los une un switch." };
  if (e[1] !== "punto de acceso") return { ok: false, message: "Los portátiles de la sala 2 no llevan cable: necesitan un punto de acceso que les dé WiFi." };
  return { ok: true, message: "Eso es: switch y punto de acceso dentro de la red local, y router para salir de ella." };
}

// ── 8. Configurar la red de un ordenador ─────────────────────────────────
export const CAMPOS_8 = [
  { n: "Dirección IP", v: [NADA, "192.168.1.259", "192.168.1.20", "192.168.2.35", "192.168.1.35"] },
  { n: "Máscara", v: [NADA, "192.168.1.0", "255.255.255.0"] },
  { n: "Puerta de enlace", v: [NADA, "8.8.8.8", "192.168.1.20", "192.168.1.1"] },
  { n: "Servidor DNS", v: [NADA, "192.168.1.20", "255.255.255.0", "8.8.8.8"] },
] as const;
export const SOLUCION_8 = ["192.168.1.35", "255.255.255.0", "192.168.1.1", "8.8.8.8"] as const;
export const numeros = (ip: string) => ip.split(".").map(Number);
export const ipValida = (ip: string) => /^\d+(\.\d+){3}$/.test(ip) && numeros(ip).every((v) => v <= 255);
/** Dirección de la red: la IP y la máscara, unidas bit a bit con un and. */
export const red = (ip: string, mascara: string) => numeros(ip).map((v, k) => v & numeros(mascara)[k]!).join(".");
export function checkR8(c: readonly string[]): Check {
  if (c.includes(NADA)) return { ok: false, message: "Faltan datos: para conectarse hacen falta los cuatro." };
  if (!ipValida(c[0]!)) return { ok: false, message: "Esa IP no existe: ninguno de sus números puede pasar de 255." };
  if (c[1] !== "255.255.255.0") return { ok: false, message: "Eso es la dirección de la red, no la máscara. Usa la misma máscara que el otro ordenador." };
  if (c[0] === "192.168.1.20") return { ok: false, message: "Esa IP ya la tiene el otro ordenador, y dos equipos de la misma red no pueden compartirla." };
  if (red(c[0]!, c[1]!) !== red("192.168.1.1", c[1]!)) return { ok: false, message: "Con esa máscara, 192.168.2.35 está en otra red: los tres primeros números tienen que ser los del router." };
  if (c[2] !== "192.168.1.1") return { ok: false, message: "La puerta de enlace es la IP del router, porque por él se sale de la red." };
  if (c[3] !== "8.8.8.8") return { ok: false, message: "Falta quien traduzca los nombres: la IP del servidor DNS está en el dibujo." };
  return { ok: true, message: "Eso es: dirección propia y libre, misma red que el router, y un DNS al que preguntar los nombres." };
}

export { py, renglones, valor };

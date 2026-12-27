/**
 * Fundamentos de Informática; Tema 4 (Bases de datos): corrección de los retos de las 8 lecciones y las dos formas de
 * escribir una tabla en una fórmula. Las reglas y las consultas se corrigen aplicándolas de verdad a unos datos.
 */
import { py, type Check } from "./tema1";

export const LEVEL_4 = "Fundamentos de Informática; Tema 4";

/** Texto dentro de una fórmula, en renglones aparte. */
export const renglones = (...lines: string[]) => `\\begin{array}{l}${lines.map((l) => (l.startsWith("  ") ? `\\qquad ${py(l.trim())}` : py(l))).join("\\\\")}\\end{array}`;

/**
 * Tabla escrita en una línea: «Pedidos (IdPedido PK; Fecha; IdCliente FK)». Los campos, en corto: «*» es PK y «#» es FK.
 * Si es larga, sigue en otro renglón.
 */
export function tablaTxt(nombre: string, ...campos: string[]): string[] {
  const partes = campos.map((c) => (c.startsWith("*") ? `${c.slice(1)} PK` : c.startsWith("#") ? `${c.slice(1)} FK` : c));
  const out: string[] = [];
  let linea = `${nombre} (`;
  partes.forEach((p, k) => {
    const trozo = p + (k === partes.length - 1 ? ")" : "; ");
    if ((linea + trozo).length > 44 && k > 0) {
      out.push(linea.trimEnd());
      linea = `  ${trozo}`;
    } else linea += trozo;
  });
  return [...out, linea];
}
export const tabla4 = (nombre: string, ...campos: string[]) => renglones(...tablaTxt(nombre, ...campos));
/** Varias tablas, una debajo de otra: cada una es [nombre, ...campos]. */
export const tablas4 = (...tablas: [string, ...string[]][]) => renglones(...tablas.flatMap(([n, ...campos]) => tablaTxt(n, ...campos)));

const NADA = "—";

// ── 1. Repartir los campos en tablas ─────────────────────────────────────
export const TABLAS_1 = ["Clientes", "Productos", "Pedidos"] as const;
export const CAMPOS_1 = ["Cliente", "Precio", "Fecha", "Teléfono", "Producto", "Enviado"] as const;
export const SOLUCION_1 = [0, 1, 2, 0, 1, 2] as const;
/** `f[k]`: tabla del campo k, o −1 si sigue sin colocar. */
export function checkR1(f: readonly number[]): Check {
  if (f.includes(-1)) return { ok: false, message: "Quedan campos sin colocar: pulsa cada uno hasta que caiga en su tabla." };
  const mal = SOLUCION_1.findIndex((v, k) => v !== f[k]);
  if (mal < 0) return { ok: true, message: "Eso es: cada dato está con aquello que describe, y se guarda una sola vez." };
  const pistas = [
    "es el nombre de una persona.",
    "no depende de quién compra: es el mismo para todos los clientes.",
    "cambia con cada compra, aunque el cliente sea el mismo.",
    "es de la persona. En otra tabla se repetiría en cada compra.",
    "es el nombre de lo que se vende.",
    "un mismo cliente puede tener un pedido enviado y otro sin enviar.",
  ];
  return { ok: false, message: `Revisa ${CAMPOS_1[mal]}: ${pistas[mal]}` };
}

// ── 2. Filas que el gestor rechaza ───────────────────────────────────────
export const CLIENTES_2 = [["1", "Luis"], ["2", "Pepa"], ["3", "Luis"]] as const;
/** IdPedido, IdCliente. Se guardan en este orden. */
export const PEDIDOS_2 = [["101", "1"], ["102", "3"], ["101", "2"], ["", "1"], ["103", "7"], ["104", "1"]] as const;
/** Por qué se rechaza una fila, o cadena vacía si se guarda. */
export function rechazo2(k: number): string {
  const [id, cli] = PEDIDOS_2[k]!;
  if (id === "") return "no tiene clave principal.";
  if (PEDIDOS_2.slice(0, k).some((f) => f[0] === id)) return `la clave ${id} ya está usada.`;
  if (!CLIENTES_2.some((c) => c[0] === cli)) return `el cliente ${cli} no existe en Clientes.`;
  return "";
}
export function checkR2(sel: readonly number[]): Check {
  if (sel.length === 0) return { ok: false, message: "No hay ninguna fila marcada, y tres no se pueden guardar." };
  const sobra = sel.find((k) => rechazo2(k) === "");
  if (sobra !== undefined) return { ok: false, message: `La fila ${sobra + 1} sí se guarda: su clave es nueva y el cliente ${PEDIDOS_2[sobra]![1]} existe. Que el cliente se repita no importa.` };
  const falta = PEDIDOS_2.findIndex((_, k) => rechazo2(k) !== "" && !sel.includes(k));
  if (falta >= 0) return { ok: false, message: "Las marcadas están bien, pero falta alguna. Mira la clave principal y, después, si el cliente existe." };
  return { ok: true, message: "Eso es: una clave repetida, una vacía y un cliente que no existe." };
}

// ── 3. Relaciones 1:n en cadena ──────────────────────────────────────────
export const CLAVES_3 = [NADA, "IdPaís", "IdCiudad", "IdHotel"] as const;
export type R3 = { ext: string[]; fk: string[] };
export const INICIAL_3: R3 = { ext: ["1", "1", "1", "1"], fk: [NADA, NADA, NADA] };
export const SOLUCION_3: R3 = { ext: ["1", "n", "1", "n"], fk: [NADA, "IdPaís", "IdCiudad"] };
export function checkR3(s: R3): Check {
  const malos = [
    "Un país tiene varias ciudades, pero una ciudad está en un solo país: revisa la primera relación.",
    "Una ciudad tiene varios hoteles, pero un hotel está en una sola ciudad: revisa la segunda relación.",
  ];
  for (const k of [0, 1]) if (s.ext[2 * k] !== "1" || s.ext[2 * k + 1] !== "n") return { ok: false, message: malos[k]! };
  if (s.fk[0] !== NADA) return { ok: false, message: "En Países no va ninguna clave ajena: un país tendría que guardar muchas ciudades en un solo campo." };
  if (s.fk[1] !== "IdPaís") return { ok: false, message: "Ciudades está en el lado n: tiene que guardar la clave de su país." };
  if (s.fk[2] !== "IdCiudad") return { ok: false, message: "Hoteles guarda la clave de su ciudad. El país ya se sabe a través de ella." };
  return { ok: true, message: "Eso es: la clave ajena va siempre en el lado n y apunta al lado 1." };
}

// ── 4. Tabla intermedia ──────────────────────────────────────────────────
export const CAMPOS_4 = [NADA, "IdAlumno", "IdAsignatura", "Nota", "Nombre"] as const;
export type R4 = { ext: string[]; campos: string[] };
export const INICIAL_4: R4 = { ext: ["1", "1", "1", "1"], campos: [NADA, NADA, NADA] };
export const SOLUCION_4: R4 = { ext: ["1", "n", "n", "1"], campos: ["IdAlumno", "IdAsignatura", "Nota"] };
export function checkR4(s: R4): Check {
  if (s.campos.includes("Nombre")) return { ok: false, message: "El nombre ya está en su tabla. Aquí se repetiría en cada matrícula." };
  if (!s.campos.includes("IdAlumno") || !s.campos.includes("IdAsignatura")) return { ok: false, message: "Matrículas une las dos tablas: necesita la clave de las dos." };
  if (!s.campos.includes("Nota")) return { ok: false, message: "Falta un sitio para la nota: depende del alumno y de la asignatura a la vez." };
  if (s.ext.join("") !== SOLUCION_4.ext.join("")) return { ok: false, message: "Los campos están bien. Revisa los extremos: un alumno tiene varias matrículas, y cada matrícula es de un solo alumno. Con las asignaturas pasa igual." };
  return { ok: true, message: "Eso es: la n:m se parte en dos relaciones 1:n, y la tabla de en medio está en el lado n de las dos." };
}

// ── 5. Diagrama entidad-relación ─────────────────────────────────────────
export type R5 = { ext: string[]; tabla: boolean[] };
export const INICIAL_5: R5 = { ext: ["1", "1", "1", "1", "1", "1"], tabla: [false, false, false] };
/** Extremos por parejas: Directores-Películas, Películas-Salas y Cines-Salas. */
export const SOLUCION_5: R5 = { ext: ["1", "n", "n", "m", "1", "n"], tabla: [false, true, false] };
export const muchos5 = (k: number) => (k === 3 ? "m" : "n");
export function checkR5(s: R5): Check {
  const pistas = [
    "un director puede dirigir varias películas, y cada una tiene un solo director.",
    "una película se proyecta en varias salas, y en una sala se proyectan varias películas.",
    "un cine tiene varias salas, y cada sala es de un solo cine.",
  ];
  const nombres = ["dirige", "proyecta", "tiene"];
  for (const k of [0, 1, 2])
    if (s.ext[2 * k] !== SOLUCION_5.ext[2 * k] || s.ext[2 * k + 1] !== SOLUCION_5.ext[2 * k + 1]) return { ok: false, message: `Revisa «${nombres[k]}»: ${pistas[k]}` };
  if (!s.tabla[1]) return { ok: false, message: "Los extremos están bien. Falta marcar el rombo que se convierte en una tabla: el de la relación n:m." };
  if (s.tabla[0] || s.tabla[2]) return { ok: false, message: "Una relación 1:n no necesita tabla: basta una clave ajena en el lado n." };
  return { ok: true, message: "Eso es: cuatro tablas por las entidades y una más, por «proyecta». Cinco en total." };
}

// ── 6. Reglas de validación ──────────────────────────────────────────────
export const FICHAS_6 = [[">", ">="], ["O", "Y"], ["<", "<="], ["No", "Sí"], ["No", "Sí"]] as const;
export const PRUEBAS_6 = [0, 1, 120, 200, 201] as const;
export const pasa6 = (f: readonly number[], v: number) => {
  const a = f[0] === 1 ? v >= 1 : v > 1;
  const b = f[2] === 1 ? v <= 200 : v < 200;
  return f[1] === 1 ? a && b : a || b;
};
export function checkR6(f: readonly number[]): Check {
  if (f[1] === 0) return { ok: false, message: "Con O basta cumplir una de las dos, y eso lo hace cualquier número: la regla no filtra nada." };
  const mal = PRUEBAS_6.find((v) => pasa6(f, v) !== (v >= 1 && v <= 200));
  if (mal !== undefined) return { ok: false, message: `El ${mal} tiene que valer, y la regla lo rechaza: el enunciado dice «ambos incluidos».` };
  if (f[3] === 0) return { ok: false, message: "La regla está bien. Si el dorsal es obligatorio, no se puede dejar vacío: mira «Requerido»." };
  if (f[4] === 0) return { ok: false, message: "Tal como está, dos corredores podrían llevar el mismo dorsal: mira «Sin duplicados»." };
  return { ok: true, message: "Eso es: la regla limita los valores, Requerido impide el vacío y Sin duplicados, la repetición." };
}

// ── 7. Consultas: criterios ──────────────────────────────────────────────
export type Juguete = { nombre: string; stock: number; precio: number };
export const JUGUETES: readonly Juguete[] = [
  { nombre: "Peonza", stock: 80, precio: 3 },
  { nombre: "Puzle", stock: 150, precio: 12 },
  { nombre: "Cometa", stock: 200, precio: 9 },
  { nombre: "Robot", stock: 260, precio: 40 },
  { nombre: "Yoyó", stock: 100, precio: 5 },
];
export const CRIT_STOCK = ["", ">100", ">100 Y <=200", ">100 O <=200"] as const;
export const CRIT_PRECIO = ["", "<5", "<=5"] as const;
/** Criterios de la rejilla: [stock fila 1, precio fila 1, stock fila 2, precio fila 2], como posiciones de las listas. */
export type Rejilla7 = readonly number[];
const cumpleStock = (c: number, v: number) => (c === 0 ? true : c === 1 ? v > 100 : c === 2 ? v > 100 && v <= 200 : v > 100 || v <= 200);
const cumplePrecio = (c: number, v: number) => (c === 0 ? true : c === 1 ? v < 5 : v <= 5);
/** Los criterios de una misma fila se unen con Y; las filas, con O. Una fila en blanco no cuenta. */
export function sale7(r: Rejilla7, j: Pick<Juguete, "stock" | "precio">): boolean {
  const filas = [[r[0]!, r[1]!], [r[2]!, r[3]!]].filter(([s, p]) => s !== 0 || p !== 0);
  return filas.length === 0 || filas.some(([s, p]) => cumpleStock(s!, j.stock) && cumplePrecio(p!, j.precio));
}
const TODOS_7 = [50, 100, 101, 200, 201].flatMap((stock) => [4, 5, 9].map((precio) => ({ stock, precio })));
export function checkR7(r: Rejilla7): Check {
  if (r.every((c) => c === 0)) return { ok: false, message: "La rejilla está vacía: sin criterios salen todos los juguetes." };
  const pedido = (j: { stock: number; precio: number }) => (j.stock > 100 && j.stock <= 200) || j.precio < 5;
  if (TODOS_7.every((j) => sale7(r, j) === pedido(j))) return { ok: true, message: "Eso es: las dos condiciones van en filas distintas, porque basta con cumplir una." };
  if (r.includes(3) && (r[0] === 3 || r[2] === 3)) return { ok: false, message: "«>100 O <=200» lo cumple cualquier número: para un intervalo hace falta Y." };
  if ((r[0] === 2 && r[1] === 1) || (r[2] === 2 && r[3] === 1)) return { ok: false, message: "En la misma fila se piden las dos cosas a la vez. El enunciado dice «o bien»: una de ellas va en la otra fila." };
  if (r[1] === 2 || r[3] === 2) return { ok: false, message: "«Menor que 5» no incluye el 5." };
  return { ok: false, message: "Aún no sale lo que se pide. Hacen falta dos condiciones: el intervalo del stock y el precio." };
}

// ── 8. El problema completo ──────────────────────────────────────────────
export const CAMPOS_8 = [NADA, "IdMonitor", "IdClase", "IdSocio", "Fecha"] as const;
/** Huecos: Monitores, Clases, Socios y los tres de Reservas. */
export const INICIAL_8 = [NADA, NADA, NADA, NADA, NADA, NADA] as const;
export const SOLUCION_8 = [NADA, "IdMonitor", NADA, "IdClase", "IdSocio", "Fecha"] as const;
export function checkR8(f: readonly string[]): Check {
  if (f[0] !== NADA) return { ok: false, message: "Un monitor da varias clases: en Monitores no cabe ninguna clave ajena." };
  if (f[1] !== "IdMonitor") return { ok: false, message: "Cada clase la da un solo monitor: Clases está en el lado n y guarda su clave." };
  if (f[2] !== NADA) return { ok: false, message: "Un socio reserva varias clases: eso no cabe en un campo de Socios. Va en Reservas." };
  const res = f.slice(3);
  if (res.includes("IdMonitor")) return { ok: false, message: "El monitor ya se sabe a través de la clase: en Reservas estaría repetido." };
  if (!res.includes("IdClase") || !res.includes("IdSocio")) return { ok: false, message: "Reservas une socios y clases: necesita las dos claves." };
  if (!res.includes("Fecha")) return { ok: false, message: "Falta la fecha: es de cada reserva, no del socio ni de la clase." };
  return { ok: true, message: "Eso es: una clave ajena para la 1:n y una tabla con dos claves ajenas para la n:m." };
}

export { py };

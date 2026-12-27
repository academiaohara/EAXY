/**
 * Empresa; Tema 6 (Marketing): datos y corrección de los retos de las 7 lecciones. El precio de la 5 se comprueba
 * calculando el beneficio de todos los precios posibles, no comparando con una respuesta escrita.
 */
import type { Check } from "../uni-inf/tema1";
import { renglones, siguiente } from "../uni-inf/tema5";

// ── 1. Marketing estratégico u operativo ─────────────────────────────────
/** Lado de cada tarjeta: 0 sin colocar, 1 estratégico, 2 operativo. */
export const LADOS_1 = ["sin colocar", "estratégico", "operativo"] as const;
export const TAREAS_1 = [
  { t: "Estudiar a los rivales", c: 1, pista: "todavía se está analizando el mercado." },
  { t: "Fijar el precio", c: 2, pista: "el precio es una de las cuatro decisiones del marketing mix." },
  { t: "Lanzar un 2x1", c: 2, pista: "es una promoción, y la comunicación forma parte del mix." },
  { t: "Encuestar a los clientes", c: 1, pista: "sirve para averiguar qué necesitan, antes de decidir nada." },
  { t: "Elegir el segmento", c: 1, pista: "a quién dirigirse se decide antes que el producto, el precio o la tienda." },
  { t: "Abrir una tienda web", c: 2, pista: "es una decisión sobre cómo llega el producto: distribución." },
] as const;
export function checkR1(l: readonly number[]): Check {
  if (l.includes(0)) return { ok: false, message: "Quedan tareas en el centro: púlsalas hasta llevarlas a un lado." };
  const mal = TAREAS_1.findIndex((t, k) => t.c !== l[k]);
  if (mal >= 0) return { ok: false, message: `Revisa «${TAREAS_1[mal]!.t}»: ${TAREAS_1[mal]!.pista}` };
  return { ok: true, message: "Eso es: primero se analiza el mercado y se elige a quién vender; después se decide el marketing mix." };
}

// ── 2. Las fases de una encuesta ─────────────────────────────────────────
export const FASES_2 = ["Delimitar la población", "Calcular el tamaño de la muestra", "Elegir a quién preguntar", "Diseñar el cuestionario", "Hacer las entrevistas", "Tabular e informar"] as const;
export const INICIAL_2 = [3, 1, 4, 0, 5, 2];
export function checkR2(o: readonly number[]): Check {
  const p = (f: number) => o.indexOf(f);
  if (p(0) !== 0) return { ok: false, message: "Lo primero es saber de quién se quiere hablar: la población." };
  if (p(1) > p(2)) return { ok: false, message: "Antes de elegir a las personas hay que saber cuántas hacen falta." };
  if (p(5) !== 5) return { ok: false, message: "El informe se escribe cuando ya están todas las respuestas: va al final." };
  if (p(3) > p(4)) return { ok: false, message: "No se puede salir a entrevistar sin tener el cuestionario." };
  if (p(2) > p(4)) return { ok: false, message: "Antes de entrevistar hay que saber a quién." };
  if (p(3) < p(2)) return { ok: false, message: "Casi: en el esquema de clase, primero se cierra la muestra y después se diseña el cuestionario." };
  return { ok: true, message: "Eso es: población, muestra, personas, cuestionario, trabajo de campo e informe." };
}

// ── 3. Mapa de posicionamiento ───────────────────────────────────────────
/** Coordenadas del mapa: precio y calidad, de 0 a 10. */
export type Punto6 = { p: number; c: number };
export type Rival = Punto6 & { n: string };
export const RIVALES_3: readonly Rival[] = [{ n: "A", p: 2, c: 2 }, { n: "B", p: 8, c: 8 }, { n: "C", p: 8, c: 3 }];
/** Centro de cada grupo de clientes. El último no tiene ninguna marca cerca. */
export const GRUPOS_3: readonly Punto6[] = [{ p: 2, c: 2 }, { p: 8, c: 8 }, { p: 4, c: 7 }];
export const INICIAL_3: Punto6 = { p: 6, c: 5 };
const lejos = (a: Punto6, b: Punto6) => Math.hypot(a.p - b.p, a.c - b.c);
export function checkR3(s: Punto6): Check {
  const cerca = RIVALES_3.find((r) => lejos(r, s) <= 1.5);
  if (cerca?.n === "C") return { ok: false, message: "Ahí está la marca C: precio alto y poca calidad. No hay clientes que busquen eso." };
  if (cerca) return { ok: false, message: `En ese sitio hay clientes, pero ya los atiende la marca ${cerca.n}. Busca un grupo sin marca.` };
  if (lejos(GRUPOS_3[2]!, s) > 1.5) return { ok: false, message: "Ahí no hay marcas, pero tampoco clientes. Un hueco solo sirve si alguien lo quiere." };
  return { ok: true, message: "Eso es: bastante calidad a un precio contenido. Hay clientes que lo piden y nadie se lo ofrece." };
}

// ── 4. Ciclo de vida ─────────────────────────────────────────────────────
export const FASES_4 = ["introducción", "crecimiento", "madurez", "declive"] as const;
/** Ventas y beneficio de un producto a lo largo de su vida: cada fase ocupa dos unidades de tiempo. */
export const ventas4 = (x: number) => 8 / (1 + Math.exp(-1.8 * (x - 2.9))) / (1 + Math.exp(1.1 * (x - 7.6)));
export const beneficio4 = (x: number) => 0.55 * ventas4(x) - 1.1 * Math.exp(-((x - 1.1) ** 2) / 0.9);
export const fase4 = (x: number) => Math.min(3, Math.floor(x / 2));
export const PRODUCTOS_4 = [
  { n: "A", t: ["Las ventas se disparan", "y ya deja beneficio"], f: 1, pista: "crece deprisa: la curva tiene que estar subiendo con fuerza." },
  { n: "B", t: ["Recién lanzado:", "vende poco y pierde"], f: 0, pista: "acaba de salir: está al principio de la curva." },
  { n: "C", t: ["Cada año vende menos:", "hay algo mejor"], f: 3, pista: "las ventas bajan: está al final de la curva." },
  { n: "D", t: ["Vende mucho y estable,", "con muchos rivales"], f: 2, pista: "ni sube ni baja: está en lo alto de la curva." },
] as const;
export const INICIAL_4 = [6.5, 4.5, 2.5, 0.5];
export function checkR4(x: readonly number[]): Check {
  const borde = x.findIndex((v) => v === 2 || v === 4 || v === 6);
  if (borde >= 0) return { ok: false, message: `El producto ${PRODUCTOS_4[borde]!.n} está justo entre dos fases: decídete por una.` };
  const mal = PRODUCTOS_4.findIndex((p, k) => fase4(x[k]!) !== p.f);
  if (mal >= 0) return { ok: false, message: `El producto ${PRODUCTOS_4[mal]!.n} no está en ${FASES_4[fase4(x[mal]!)]}: ${PRODUCTOS_4[mal]!.pista}` };
  return { ok: true, message: "Eso es: introducción, crecimiento, madurez y declive. Se reconocen por cómo van las ventas y el beneficio." };
}

// ── 5. El precio que deja más beneficio ──────────────────────────────────
export const COSTE_5 = 10;
/** Lo máximo que pagaría cada cliente, en euros. */
export const MAXIMOS_5 = [28, 26, 20, 20, 20, 16, 14, 12] as const;
export const INICIAL_5 = 12;
export const compran5 = (p: number) => MAXIMOS_5.filter((m) => m >= p).length;
export const beneficio5 = (p: number) => (p - COSTE_5) * compran5(p);
export function checkR5(p: number): Check {
  const b = String(beneficio5(p)).replace("-", "−");
  if (p <= COSTE_5) return { ok: false, message: `A ${p} € no se gana nada con cada venta: el coste es de ${COSTE_5} €. Ese es el suelo.` };
  if (compran5(p) === 0) return { ok: false, message: "A ese precio no compra nadie: has pasado el techo de todos los clientes." };
  const mejor = Math.max(...Array.from({ length: 30 }, (_, k) => beneficio5(k + 1)));
  if (beneficio5(p) === mejor) return { ok: true, message: `Eso es: ${compran5(p)} clientes por ${p - COSTE_5} € de margen son ${b} €. Más caro se van tres clientes; más barato se gana menos en cada venta.` };
  if (compran5(p + 1) === compran5(p)) return { ok: false, message: `Ganas ${b} €. Puedes subir un poco el precio sin perder a ningún cliente.` };
  return { ok: false, message: `Ganas ${b} €: ${compran5(p)} clientes por ${p - COSTE_5} € de margen. Prueba el precio máximo de otro cliente.` };
}

// ── 6. Canal y cobertura ─────────────────────────────────────────────────
export const CANALES_6 = ["?", "directo", "corto", "largo"] as const;
export const COBERTURAS_6 = ["?", "intensiva", "selectiva", "exclusiva"] as const;
export const PRODUCTOS_6 = [
  { n: "Agua", t: "Agua: un mayorista la reparte a todos los bares y tiendas", canal: "largo", cob: "intensiva", pc: "entre la fábrica y el cliente están el mayorista y la tienda.", pk: "se quiere que esté en todas partes." },
  { n: "Reloj de lujo", t: "Reloj de lujo: la fábrica lo sirve a una joyería por ciudad", canal: "corto", cob: "exclusiva", pc: "solo hay una empresa en medio, la joyería.", pk: "hay un único punto de venta en cada ciudad." },
  { n: "Muebles", t: "Muebles: la marca los vende en unas pocas tiendas suyas", canal: "directo", cob: "selectiva", pc: "las tiendas son de la propia marca: no hay ninguna otra empresa en medio.", pk: "son pocas tiendas, pero más de una." },
] as const;
/** Dos valores por producto: canal y cobertura. */
export function checkR6(v: readonly string[]): Check {
  if (v.includes("?")) return { ok: false, message: "Falta algún canal o alguna cobertura: pulsa cada recuadro hasta que salga el que toca." };
  for (const [k, p] of PRODUCTOS_6.entries()) {
    if (v[2 * k] !== p.canal) return { ok: false, message: `Revisa el canal de «${p.n}»: ${p.pc}` };
    if (v[2 * k + 1] !== p.cob) return { ok: false, message: `Revisa la cobertura de «${p.n}»: ${p.pk}` };
  }
  return { ok: true, message: "Eso es: el canal cuenta las empresas que hay en medio; la cobertura, los puntos de venta." };
}

// ── 7. Las herramientas de comunicación en una matriz ────────────────────
/** Cuadrantes: fila (un sentido, dos sentidos) × columna (corto, largo plazo). */
export const CUADRANTES_7 = ["un sentido; corto plazo", "un sentido; largo plazo", "dos sentidos; corto plazo", "dos sentidos; largo plazo"] as const;
export const ACCIONES_7 = [
  { t: "Anuncio de marca", c: 1, pista: "es publicidad: el público no contesta, y se busca cambiar su actitud poco a poco." },
  { t: "2x1 esta semana", c: 0, pista: "es una promoción: un incentivo que caduca, sin diálogo." },
  { t: "Comercial a domicilio", c: 2, pista: "es fuerza de ventas: habla con el cliente para cerrar la venta." },
  { t: "Puertas abiertas", c: 3, pista: "son relaciones públicas: hay trato con la gente, y lo que se busca es confianza." },
  { t: "Muestra gratis", c: 0, pista: "es una promoción: anima a comprar ya." },
  { t: "Vendedora en tienda", c: 2, pista: "es fuerza de ventas: escucha, responde y busca vender en ese momento." },
] as const;
export function checkR7(l: readonly number[]): Check {
  if (l.includes(-1)) return { ok: false, message: "Quedan acciones sin colocar: pulsa una y después su cuadrante." };
  const mal = ACCIONES_7.findIndex((a, k) => a.c !== l[k]);
  if (mal >= 0) return { ok: false, message: `Revisa «${ACCIONES_7[mal]!.t}»: ${ACCIONES_7[mal]!.pista}` };
  return { ok: true, message: "Eso es: promoción, publicidad, fuerza de ventas y relaciones públicas ocupan un cuadrante cada una." };
}

export { renglones, siguiente };

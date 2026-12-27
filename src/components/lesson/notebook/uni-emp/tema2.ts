/**
 * Empresa; Tema 2 (La empresa y sus tipos): datos y corrección de los retos de las 6 lecciones. Las cifras legales son las
 * vigentes: Ley de Sociedades de Capital (sociedad limitada desde 1 €, tras la Ley 18/2022), Ley 44/2015 de sociedades
 * laborales, Ley 27/1999 de cooperativas y Recomendación 2003/361/CE para el tamaño.
 */
import type { Check } from "../uni-inf/tema1";
import { renglones } from "../uni-inf/tema4";

export const NADA = "—";
/** Euros para rótulos: espacio de miles desde 5 cifras. */
export const eur = (v: number) => `${v >= 10000 ? String(v).replace(/\B(?=(\d{3})+$)/g, " ") : v} €`;

// ── Cifras legales ───────────────────────────────────────────────────────
export const MIN_SA = 60000;
export const DESEMBOLSO_SA = 0.25;
export const MIN_SL = 1;
export const UMBRAL_SL = 3000;
export const RESERVA_SL = 0.2;

// ── 1. Hacia dónde va cada flujo ─────────────────────────────────────────
export const SENTIDOS = [NADA, "entra", "sale"] as const;
export const FLUJOS_1 = [
  { n: "harina", de: "molino", s: "entra", pista: "el molino se la vende a la panadería." },
  { n: "pago", de: "molino", s: "sale", pista: "la panadería paga la harina que compró." },
  { n: "préstamo", de: "banco", s: "entra", pista: "el banco le presta dinero a la panadería." },
  { n: "pan", de: "clientes", s: "sale", pista: "es lo que la panadería vende." },
  { n: "cobro", de: "clientes", s: "entra", pista: "los clientes pagan el pan." },
  { n: "sueldos", de: "plantilla", s: "sale", pista: "la panadería paga a quien trabaja en ella." },
] as const;
export function checkR1(s: readonly string[]): Check {
  if (s.includes(NADA)) return { ok: false, message: "Queda algún flujo sin sentido: púlsalo hasta que salga su flecha." };
  const mal = FLUJOS_1.findIndex((f, k) => f.s !== s[k]);
  if (mal >= 0) return { ok: false, message: `Revisa «${FLUJOS_1[mal]!.n}»: ${FLUJOS_1[mal]!.pista}` };
  return { ok: true, message: "Eso es: por cada cosa que entra sale un pago, y por cada venta entra un cobro. El dinero va al revés que los bienes." };
}

// ── 2. Grupos de interés ─────────────────────────────────────────────────
export const LADOS = [NADA, "interno", "externo"] as const;
export const GRUPOS_2 = [
  { n: "Accionistas", t: "monedas", l: "interno", pista: "son los dueños: han puesto el capital." },
  { n: "Clientes", t: "carrito", l: "externo", pista: "compran, pero no forman parte de la empresa." },
  { n: "Directivos", t: "directivo", l: "interno", pista: "la dirigen desde dentro." },
  { n: "Proveedores", t: "camion", l: "externo", pista: "son otras empresas que le venden." },
  { n: "Empleados", t: "operario", l: "interno", pista: "trabajan en ella." },
  { n: "Vecinos", t: "casa", l: "externo", pista: "les llega el ruido y el tráfico, pero no trabajan en ella." },
  { n: "Ayuntamiento", t: "estado", l: "externo", pista: "da permisos y cobra impuestos desde fuera." },
] as const;
export function checkR2(l: readonly string[]): Check {
  const mal = GRUPOS_2.findIndex((g, k) => g.l !== l[k]);
  if (mal < 0) return { ok: true, message: "Eso es: tres grupos internos y cuatro externos. Una empresa responsable los tiene en cuenta a todos." };
  const g = GRUPOS_2[mal]!;
  if (l[mal] === NADA) return { ok: false, message: `${g.n}: también es un grupo de interés. Pulsa hasta decir si es interno o externo.` };
  return { ok: false, message: `Revisa ${g.n}: ${g.pista}` };
}

// ── 3. Tamaño, sector y propiedad ────────────────────────────────────────
export const LIMITES = [
  { n: "Micro", e: 10, f: 2, b: 2 },
  { n: "Pequeña", e: 50, f: 10, b: 10 },
  { n: "Mediana", e: 250, f: 50, b: 43 },
] as const;
/** Tamaño según empleados (menos de) y, además, facturación o balance en millones (hasta). */
export const tamano = (e: number, f: number, b: number): string => LIMITES.find((l) => e < l.e && (f <= l.f || b <= l.b))?.n ?? "Grande";
export const SECTORES_3 = ["primario", "secundario", "terciario"] as const;
export const EMPLEADOS_3 = [400, 6, 40, 130] as const;
export const BALANCES_3 = [55, 20, 38] as const;
export const ESTADO_3 = [0, 30, 100] as const;
export const FACTURA_3 = 60;
export type R3 = { s: number; e: number; b: number; p: number };
export const INICIAL_3: R3 = { s: 0, e: 0, b: 0, p: 0 };
export function checkR3(r: R3): Check {
  const [e, b, p] = [EMPLEADOS_3[r.e]!, BALANCES_3[r.b]!, ESTADO_3[r.p]!];
  if (r.s !== 1) return { ok: false, message: `Fabricar muebles es transformar materias primas, y eso no es el sector ${SECTORES_3[r.s]}.` };
  if (e >= 250) return { ok: false, message: `Con ${e} empleados es grande, sea cual sea su balance: el límite está en menos de 250.` };
  const t = tamano(e, FACTURA_3, b);
  if (t !== "Mediana") return { ok: false, message: `Factura ${FACTURA_3} millones, más de 50. Para ser mediana necesita un balance de 43 millones o menos, y tiene ${b}.` };
  if (p === 0) return { ok: false, message: "El tamaño y el sector están bien, pero todo el capital es privado: así no es mixta." };
  if (p === 100) return { ok: false, message: "El tamaño y el sector están bien, pero todo el capital es del Estado: así es pública." };
  return { ok: true, message: `Eso es: menos de 250 empleados y balance de ${b} millones. Que facture 60 no importa, porque basta con cumplir uno de los dos límites.` };
}

// ── 4. Qué bienes responden de las deudas ────────────────────────────────
export const BIENES_4 = [
  { n: "Máquinas", t: "maquina", empresa: true },
  { n: "Caja", t: "monedas", empresa: true },
  { n: "Casa", t: "casa", empresa: false },
  { n: "Ahorros", t: "billetes", empresa: false },
] as const;
/** Ocho casillas: las cuatro de la empresaria individual y las cuatro de la SL. `true`: responde de las deudas. */
export const INICIAL_4: boolean[] = Array(8).fill(false);
export const SOLUCION_4 = [true, true, true, true, true, true, false, false] as const;
export function checkR4(r: readonly boolean[]): Check {
  const mal = SOLUCION_4.findIndex((v, k) => v !== r[k]);
  if (mal < 0) return { ok: true, message: "Eso es: la empresaria individual responde con todo lo suyo; en la SL, las deudas se quedan en la sociedad." };
  const b = BIENES_4[mal % 4]!;
  if (b.empresa) return { ok: false, message: `${b.n}: son bienes del negocio, y los bienes del negocio responden siempre.` };
  if (mal < 4) return { ok: false, message: `${b.n}, empresaria individual: ella y su negocio son la misma persona ante la ley. ¿Con qué responde?` };
  return { ok: false, message: `${b.n}, SL: es de la socia, no de la sociedad. Su capital ya pasa de 3000 €, así que no pone nada más.` };
}

// ── 5. Constituir una SA con lo mínimo ───────────────────────────────────
export const BLOQUE_5 = 5000;
export const N_5 = 20;
export type R5 = { c: number; d: number };
export const INICIAL_5: R5 = { c: 0, d: 0 };
export function checkR5({ c, d }: R5): Check {
  const C = c * BLOQUE_5;
  const D = d * BLOQUE_5;
  if (C < MIN_SA) return { ok: false, message: `El capital es de ${eur(C)}, y no llega al mínimo de una SA.` };
  if (C > MIN_SA) return { ok: false, message: `Con ${eur(C)} se puede, pero se pide lo mínimo: quita capital.` };
  if (D < C * DESEMBOLSO_SA) return { ok: false, message: `El capital está bien. Hay ${eur(D)} pagados, y hace falta la cuarta parte de ${eur(C)}.` };
  if (D > C * DESEMBOLSO_SA) return { ok: false, message: `El capital está bien. Con ${eur(D)} pagados se puede, pero se pide lo mínimo: basta la cuarta parte.` };
  return { ok: true, message: "Eso es: 60 000 € de capital y 15 000 € pagados al firmar. Los otros 45 000 € los deben los socios a la sociedad." };
}

// ── 6. Una forma para cada proyecto ──────────────────────────────────────
export const FORMAS_6 = ["Cooperativa", "SA", "Empresario individual", "Sociedad laboral", "SL"] as const;
export const PROYECTOS_6 = [
  { n: "Fotógrafa que empieza sola,", m: "con pocos trámites", f: 2, pista: "va sola y quiere lo más sencillo: no necesita una sociedad." },
  { n: "Dos amigas con 2000 €", m: "que no arriesgan su casa", f: 4, pista: "quieren responsabilidad limitada, y 2000 € no llegan para una SA." },
  { n: "Cadena de gimnasios", m: "que saldrá a bolsa", f: 1, pista: "en bolsa se compran y venden acciones, y solo una de estas formas tiene acciones siempre." },
  { n: "Plantilla fija que compra su taller", m: "y vota según su capital", f: 3, pista: "la mayoría del capital es de los trabajadores, pero el voto depende de las acciones." },
  { n: "Veinte agricultores que venden", m: "juntos; un voto cada uno", f: 0, pista: "un socio, un voto: el capital de cada uno no cuenta." },
] as const;
export function checkR6(p: readonly number[]): Check {
  if (p.includes(-1)) return { ok: false, message: "Quedan proyectos sin unir: pulsa un proyecto y después su forma jurídica." };
  const mal = PROYECTOS_6.findIndex((q, k) => q.f !== p[k]);
  if (mal >= 0) return { ok: false, message: `Revisa el proyecto ${mal + 1}: ${PROYECTOS_6[mal]!.pista}` };
  return { ok: true, message: "Eso es: se mira cuántos son, qué arriesgan, cuánto dinero tienen y cómo quieren votar." };
}

export { renglones };
export type { Check };

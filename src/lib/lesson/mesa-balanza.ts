/**
 * Lógica de la mesa de la balanza (paso `mesa` con `kind: "balanza"`): el alumno quita cajas `x` y bolitas de los platos.
 * La balanza solo «sabe» cuánto pesa cada lado; la regla de hacer lo mismo en los dos platos la descubre el alumno al verla
 * inclinarse. Aquí solo hay funciones puras; el dibujo está en `MesaBalanza.tsx`.
 */

export type PlatoMesa = { cajas: number; bolas: number };
export type EstadoBalanza = { izq: PlatoMesa; der: PlatoMesa };
export type RetoBalanza = { a: number; b: number; c: number };

export function estadoInicial(r: RetoBalanza): EstadoBalanza {
  return { izq: { cajas: r.a, bolas: r.b }, der: { cajas: 0, bolas: r.c } };
}

/** Peso de la caja (la solución). */
export function pesoCaja(r: RetoBalanza): number {
  return (r.c - r.b) / r.a;
}

export function peso(p: PlatoMesa, x: number): number {
  return p.cajas * x + p.bolas;
}

export function equilibrada(e: EstadoBalanza, x: number): boolean {
  return Math.abs(peso(e.izq, x) - peso(e.der, x)) < 1e-9;
}

/** Resuelta: una sola caja en un plato, nada más con ella, y en equilibrio. */
export function resuelta(e: EstadoBalanza, x: number): boolean {
  const sola = (p: PlatoMesa, otro: PlatoMesa) => p.cajas === 1 && p.bolas === 0 && otro.cajas === 0;
  return equilibrada(e, x) && (sola(e.izq, e.der) || sola(e.der, e.izq));
}

export type Quitar = { estado: EstadoBalanza } | { estado: null; aviso: string };

/** Quita un objeto de un plato. Solo se impide lo que deja la balanza sin nada que averiguar. */
export function quitar(e: EstadoBalanza, lado: "izq" | "der", tipo: "caja" | "bola"): Quitar {
  const p = e[lado];
  if (tipo === "caja") {
    if (p.cajas === 0) return { estado: null, aviso: "En ese plato no quedan cajas." };
    if (e.izq.cajas + e.der.cajas === 1) {
      return { estado: null, aviso: "Esa es la última caja: si la quitas, ya no queda nada que averiguar." };
    }
    return { estado: { ...e, [lado]: { ...p, cajas: p.cajas - 1 } } };
  }
  if (p.bolas === 0) return { estado: null, aviso: "En ese plato no quedan bolitas." };
  return { estado: { ...e, [lado]: { ...p, bolas: p.bolas - 1 } } };
}

function lado(p: PlatoMesa): string {
  const caja = p.cajas === 0 ? "" : p.cajas === 1 ? "x" : `${p.cajas}x`;
  if (caja && p.bolas) return `${caja} + ${p.bolas}`;
  return caja || String(p.bolas);
}

/** Lo que dice la balanza ahora mismo, escrito como ecuación (LaTeX sin delimitadores). */
export function ecuacion(e: EstadoBalanza, x: number): string {
  return `${lado(e.izq)} ${equilibrada(e, x) ? "=" : "\\neq"} ${lado(e.der)}`;
}

/** Hacia dónde está inclinada: el plato que baja, o `null` si está equilibrada. */
export function platoQueBaja(e: EstadoBalanza, x: number): "izq" | "der" | null {
  const d = peso(e.izq, x) - peso(e.der, x);
  if (Math.abs(d) < 1e-9) return null;
  return d > 0 ? "izq" : "der";
}

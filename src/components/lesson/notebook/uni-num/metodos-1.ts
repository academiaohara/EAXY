/**
 * Métodos Numéricos; Tema 1: redondeo a k cifras y errores. Sin React.
 * Por qué se calcula con aproximaciones: muchos problemas no tienen solución simbólica (no hay fórmula general para
 * las ecuaciones de grado 5 o más, e^(−x²) no tiene primitiva elemental).
 */

/** Redondea a `k` cifras significativas; con un 5 en la primera cifra que se quita, hacia arriba en valor absoluto. */
export function redondear(x: number, k: number): number {
  if (x === 0) return 0;
  const abs = Math.abs(x);
  let e = Math.floor(Math.log10(abs));
  if (abs / 10 ** e >= 10) e += 1;
  if (abs / 10 ** e < 1) e -= 1;
  // El margen compensa que 106,05 se guarde en binario como 106,04999…
  const cifras = Math.floor(abs / 10 ** (e - k + 1) + 0.5 + 1e-7);
  return Math.sign(x) * Number((cifras * 10 ** (e - k + 1)).toPrecision(k + 1));
}

export const errorAbs = (x: number, aprox: number) => Math.abs(x - aprox);
export const errorRel = (x: number, aprox: number) => Math.abs(x - aprox) / Math.abs(x);

/** Cota del error de un cociente de datos positivos: se comparan los dos extremos del intervalo con a/b. */
export function cotaCociente(a: number, b: number, da: number, db: number) {
  const min = (a - da) / (b + db);
  const max = (a + da) / (b - db);
  const e = Math.max(a / b - min, max - a / b);
  return { min, max, e, rel: e / min };
}

/** Suma de izquierda a derecha redondeando cada resultado a `k` cifras. */
export function sumar(datos: readonly number[], k: number): number {
  return datos.slice(1).reduce((s, x) => redondear(s + x, k), redondear(datos[0]!, k));
}

/** Horner con `k` cifras: coeficientes de mayor a menor grado. Devuelve cada b y, al final, el valor. */
export function horner(coef: readonly number[], x: number, k: number): number[] {
  const alfa = redondear(x, k);
  const pasos = [redondear(coef[0]!, k)];
  for (const a of coef.slice(1)) {
    const prod = redondear(alfa * pasos[pasos.length - 1]!, k);
    pasos.push(redondear(a + prod, k));
  }
  return pasos;
}

/** Raíces reales de x² + bx + c sin cancelación: una con los signos sumando y la otra con x₁x₂ = c. */
export function raicesEstables(b: number, c: number): [number, number] {
  const grande = (-b - Math.sign(b || 1) * Math.sqrt(b * b - 4 * c)) / 2;
  return [grande, c / grande];
}

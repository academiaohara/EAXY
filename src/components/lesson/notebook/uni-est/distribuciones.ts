/**
 * Estadística: distribuciones de probabilidad (sin React). Cada continua da su densidad `f`, su acumulada `F` y la inversa
 * `inv`; cada discreta, su masa `P` y su acumulada `F`. Precisión mejor que 4 decimales (comprobada contra tablas en el test).
 * Notación: `normal(mu, sigma)` con la desviación, `exponencial(lambda)` con media 1/λ, `weibull(k, lambda)` forma y escala.
 */

export type Continua = {
  /** Densidad. */
  f: (x: number) => number;
  /** Acumulada, P(X ≤ x). */
  F: (x: number) => number;
  /** Inversa de la acumulada: el valor que deja a su izquierda un área p. */
  inv: (p: number) => number;
  /** Tramo del eje que se dibuja. */
  rango: readonly [number, number];
  /** Marcas del eje; sin ellas, automáticas. */
  marcas?: readonly number[];
};

export type Discreta = {
  P: (k: number) => number;
  /** P(X ≤ k). */
  F: (k: number) => number;
  media: number;
  sigma: number;
};

const LANCZOS = [
  676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012,
  9.9843695780195716e-6, 1.5056327351493116e-7,
] as const;

/** Logaritmo de la función gamma, para x > 0. */
export function lnGamma(x: number): number {
  if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - lnGamma(1 - x);
  const y = x - 1;
  const t = y + 7.5;
  const s = LANCZOS.reduce((acc, c, i) => acc + c / (y + i + 1), 0.99999999999980993);
  return 0.5 * Math.log(2 * Math.PI) + (y + 0.5) * Math.log(t) - t + Math.log(s);
}

/** Gamma incompleta regularizada P(a, x). */
function gammaP(a: number, x: number): number {
  if (x <= 0) return 0;
  const factor = Math.exp(-x + a * Math.log(x) - lnGamma(a));
  if (x < a + 1) {
    let term = 1 / a;
    let sum = term;
    for (let k = 1; k < 1000 && Math.abs(term) > sum * 1e-15; k += 1) {
      term *= x / (a + k);
      sum += term;
    }
    return sum * factor;
  }
  let b = x + 1 - a;
  let c = 1e300;
  let d = 1 / b;
  let h = d;
  for (let i = 1; i < 1000; i += 1) {
    const an = -i * (i - a);
    b += 2;
    d = 1 / (an * d + b || 1e-300);
    c = b + an / c || 1e-300;
    h *= d * c;
    if (Math.abs(d * c - 1) < 1e-15) break;
  }
  return 1 - factor * h;
}

/** Beta incompleta regularizada I_x(a, b). */
function betaI(a: number, b: number, x: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  if (x > (a + 1) / (a + b + 2)) return 1 - betaI(b, a, 1 - x);
  let c = 1;
  let d = 1 / (1 - ((a + b) * x) / (a + 1) || 1e-300);
  let h = d;
  for (let m = 1; m < 1000; m += 1) {
    const par = (m * (b - m) * x) / ((a + 2 * m - 1) * (a + 2 * m));
    d = 1 / (1 + par * d || 1e-300);
    c = 1 + par / c || 1e-300;
    h *= d * c;
    const impar = (-(a + m) * (a + b + m) * x) / ((a + 2 * m) * (a + 2 * m + 1));
    d = 1 / (1 + impar * d || 1e-300);
    c = 1 + impar / c || 1e-300;
    h *= d * c;
    if (Math.abs(d * c - 1) < 1e-15) break;
  }
  return (Math.exp(lnGamma(a + b) - lnGamma(a) - lnGamma(b) + a * Math.log(x) + b * Math.log(1 - x)) * h) / a;
}

/** Inversa por bisección: ensancha el tramo hasta encerrar p y lo parte por la mitad. */
function invertir(F: (x: number) => number, lo: number, hi: number, abierto: boolean) {
  return (p: number): number => {
    if (p <= 0) return abierto ? -Infinity : lo;
    if (p >= 1) return Infinity;
    let a = lo;
    let b = hi;
    while (abierto && F(a) > p) a *= 2;
    while (F(b) < p) b *= 2;
    for (let i = 0; i < 200 && b - a > 1e-13 * Math.max(1, Math.abs(b)); i += 1) {
      const m = (a + b) / 2;
      if (F(m) < p) a = m;
      else b = m;
    }
    return (a + b) / 2;
  };
}

/** Acumulada de la N(0; 1). */
export const Phi = (z: number): number => (z >= 0 ? 0.5 + gammaP(0.5, (z * z) / 2) / 2 : 0.5 - gammaP(0.5, (z * z) / 2) / 2);
const invPhi = invertir(Phi, -8, 8, true);

export const normal = (mu = 0, sigma = 1): Continua => ({
  f: (x) => Math.exp(-((x - mu) ** 2) / (2 * sigma ** 2)) / (sigma * Math.sqrt(2 * Math.PI)),
  F: (x) => Phi((x - mu) / sigma),
  inv: (p) => mu + sigma * invPhi(p),
  rango: [mu - 3.7 * sigma, mu + 3.7 * sigma],
  marcas: [-3, -2, -1, 0, 1, 2, 3].map((k) => Number((mu + k * sigma).toFixed(6))),
});

/** t de Student con `gl` grados de libertad. */
export function tStudent(gl: number): Continua {
  const c = Math.exp(lnGamma((gl + 1) / 2) - lnGamma(gl / 2)) / Math.sqrt(gl * Math.PI);
  const F = (x: number) => {
    const cola = betaI(gl / 2, 0.5, gl / (gl + x * x)) / 2;
    return x >= 0 ? 1 - cola : cola;
  };
  return { f: (x) => c * (1 + (x * x) / gl) ** (-(gl + 1) / 2), F, inv: invertir(F, -10, 10, true), rango: [-4.2, 4.2], marcas: [-4, -3, -2, -1, 0, 1, 2, 3, 4] };
}

/** Chi cuadrado con `gl` grados de libertad. */
export function chi2(gl: number): Continua {
  const F = (x: number) => gammaP(gl / 2, x / 2);
  const inv = invertir(F, 0, 10, false);
  const f = (x: number) => {
    if (x < 0) return 0;
    if (x === 0) return gl < 2 ? Infinity : gl === 2 ? 0.5 : 0;
    return Math.exp((gl / 2 - 1) * Math.log(x) - x / 2 - (gl / 2) * Math.log(2) - lnGamma(gl / 2));
  };
  return { f, F, inv, rango: [0, inv(0.997)] };
}

/** F de Fisher con `g1` (numerador) y `g2` (denominador) grados de libertad. */
export function fisher(g1: number, g2: number): Continua {
  const F = (x: number) => (x <= 0 ? 0 : betaI(g1 / 2, g2 / 2, (g1 * x) / (g1 * x + g2)));
  const inv = invertir(F, 0, 10, false);
  const f = (x: number) => {
    if (x < 0) return 0;
    if (x === 0) return g1 < 2 ? Infinity : g1 === 2 ? 1 : 0;
    const lnB = lnGamma(g1 / 2) + lnGamma(g2 / 2) - lnGamma((g1 + g2) / 2);
    return Math.exp((g1 / 2) * Math.log(g1 / g2) + (g1 / 2 - 1) * Math.log(x) - ((g1 + g2) / 2) * Math.log(1 + (g1 * x) / g2) - lnB);
  };
  return { f, F, inv, rango: [0, inv(0.99)] };
}

/** Weibull de forma `k` y escala `lambda`: F(x) = 1 − e^(−(x/λ)^k). */
export const weibull = (k: number, lambda: number): Continua => {
  const inv = (p: number) => lambda * (-Math.log(1 - p)) ** (1 / k);
  return {
    f: (x) => (x < 0 ? 0 : (k / lambda) * (x / lambda) ** (k - 1) * Math.exp(-((x / lambda) ** k))),
    F: (x) => (x <= 0 ? 0 : 1 - Math.exp(-((x / lambda) ** k))),
    inv,
    rango: [0, inv(0.995)],
  };
};

/** Exponencial de parámetro λ (media 1/λ). */
export const exponencial = (lambda: number): Continua => weibull(1, 1 / lambda);

/** Combinatorio n sobre k. */
export const comb = (n: number, k: number): number => {
  let c = 1;
  for (let i = 1; i <= Math.min(k, n - k); i += 1) c = (c * (n - i + 1)) / i;
  return k < 0 || k > n ? 0 : Math.round(c);
};

const acumular = (P: (k: number) => number) => (k: number) => {
  let s = 0;
  for (let i = 0; i <= Math.floor(k); i += 1) s += P(i);
  return Math.min(1, s);
};

export const binomial = (n: number, p: number): Discreta => {
  const P = (k: number) => {
    if (!Number.isInteger(k) || k < 0 || k > n) return 0;
    if (p <= 0 || p >= 1) return k === (p <= 0 ? 0 : n) ? 1 : 0;
    return Math.exp(lnGamma(n + 1) - lnGamma(k + 1) - lnGamma(n - k + 1) + k * Math.log(p) + (n - k) * Math.log(1 - p));
  };
  return { P, F: acumular(P), media: n * p, sigma: Math.sqrt(n * p * (1 - p)) };
};

export const poisson = (lambda: number): Discreta => {
  const P = (k: number) => (!Number.isInteger(k) || k < 0 ? 0 : Math.exp(k * Math.log(lambda) - lambda - lnGamma(k + 1)));
  return { P, F: acumular(P), media: lambda, sigma: Math.sqrt(lambda) };
};

/** Zona sombreada de una curva: una cola, el centro o las dos colas. */
export type Zona =
  | { tipo: "izquierda"; x: number }
  | { tipo: "derecha"; x: number }
  | { tipo: "centro"; a: number; b: number }
  | { tipo: "colas"; a: number; b: number };

export function probabilidad(d: Continua, z: Zona): number {
  if (z.tipo === "izquierda") return d.F(z.x);
  if (z.tipo === "derecha") return 1 - d.F(z.x);
  const centro = d.F(z.b) - d.F(z.a);
  return z.tipo === "centro" ? centro : 1 - centro;
}

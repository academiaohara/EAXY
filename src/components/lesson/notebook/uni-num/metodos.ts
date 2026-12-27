/** Métodos Numéricos; Tema 2: ecuaciones no lineales. Cada método devuelve todas sus filas, sin redondear. */
export type Fn = (x: number) => number;

const FINO = "\u2212";
/** Número redondeado a `d` decimales, sin ceros de más, con coma y signo menos tipográfico: para dibujos y tablas. */
export const num = (v: number, d = 4) => {
  const r = Number(v.toFixed(d));
  return (r === 0 ? "0" : String(Number.isInteger(r) ? r : Number(r.toFixed(d)).toFixed(d).replace(/0+$/, ""))).replace(".", ",").replace("-", FINO);
};
/** El mismo número en TeX: `1{,}5124`. */
export const numTex = (v: number, d = 4) => num(v, d).replace(",", "{,}").replace(FINO, "-");

export type FilaIntervalo = {
  n: number;
  a: number;
  b: number;
  fa: number;
  fb: number;
  /** El punto nuevo, x_n: punto medio (bisección) o corte de la cuerda (regula falsi). */
  c: number;
  fc: number;
  /** Mitad del intervalo [a, b] de esta fila; en bisección es (b₀ − a₀)/2ⁿ. */
  cota: number;
};

function encerrar(f: Fn, a0: number, b0: number, pasos: number, nuevo: (a: number, b: number, fa: number, fb: number) => number): FilaIntervalo[] {
  const filas: FilaIntervalo[] = [];
  let a = a0;
  let b = b0;
  for (let n = 1; n <= pasos; n += 1) {
    const fa = f(a);
    const fb = f(b);
    const c = nuevo(a, b, fa, fb);
    const fc = f(c);
    filas.push({ n, a, b, fa, fb, c, fc, cota: (b - a) / 2 });
    if (fc === 0) break;
    if (fa * fc < 0) b = c;
    else a = c;
  }
  return filas;
}
/** Bisección en [a, b]: x₁ es el primer punto medio. Se para antes si acierta la raíz. */
export const biseccion = (f: Fn, a: number, b: number, pasos: number) => encerrar(f, a, b, pasos, (p, s) => (p + s) / 2);
/** Regula falsi: x_n es el corte con el eje de la cuerda de a a b, y se conserva el cambio de signo. */
export const regulaFalsi = (f: Fn, a: number, b: number, pasos: number) =>
  encerrar(f, a, b, pasos, (p, s, fp, fs) => p - (fp * (s - p)) / (fs - fp));

export type FilaPunto = {
  n: number;
  x: number;
  /** |x_n − x_{n−1}|; null en las semillas. */
  dif: number | null;
  /** dif / |x_{n−1}|; null en las semillas. */
  rel: number | null;
};
const fila = (n: number, x: number, prev?: number): FilaPunto => ({
  n,
  x,
  dif: prev === undefined ? null : Math.abs(x - prev),
  rel: prev === undefined || prev === 0 ? null : Math.abs((x - prev) / prev),
});

/** x_n = g(x_{n−1}); filas 0 a `pasos`. */
export function puntoFijo(g: Fn, x0: number, pasos: number): FilaPunto[] {
  const filas = [fila(0, x0)];
  for (let n = 1; n <= pasos; n += 1) filas.push(fila(n, g(filas[n - 1]!.x), filas[n - 1]!.x));
  return filas;
}

export type FilaNewton = FilaPunto & { fx: number; dfx: number };
/** Newton; filas 0 a `pasos`. Se detiene si la derivada se anula. */
export function newton(f: Fn, df: Fn, x0: number, pasos: number): FilaNewton[] {
  const filas: FilaNewton[] = [{ ...fila(0, x0), fx: f(x0), dfx: df(x0) }];
  for (let n = 1; n <= pasos; n += 1) {
    const p = filas[n - 1]!;
    if (p.dfx === 0) break;
    const x = p.x - p.fx / p.dfx;
    filas.push({ ...fila(n, x, p.x), fx: f(x), dfx: df(x) });
  }
  return filas;
}

export type FilaSecante = FilaPunto & { fx: number };
/** Secante; filas 0 y 1 (las semillas) y `pasos` iteraciones más. */
export function secante(f: Fn, x0: number, x1: number, pasos: number): FilaSecante[] {
  const filas: FilaSecante[] = [{ ...fila(0, x0), fx: f(x0) }, { ...fila(1, x1), fx: f(x1) }];
  for (let n = 2; n <= pasos + 1; n += 1) {
    const p = filas[n - 2]!;
    const s = filas[n - 1]!;
    if (s.fx === p.fx) break;
    const x = s.x - (s.fx * (s.x - p.x)) / (s.fx - p.fx);
    filas.push({ ...fila(n, x, s.x), fx: f(x) });
  }
  return filas;
}

/** Primera n en que el salto (o el salto relativo) baja de la tolerancia; −1 si no llega. */
export const parada = (filas: readonly FilaPunto[], tol: number, criterio: "dif" | "rel" = "dif") =>
  filas.find((p) => p[criterio] !== null && p[criterio]! < tol)?.n ?? -1;

/** Menor n con (b − a)/2ⁿ < tol. */
export const iteracionesBiseccion = (a: number, b: number, tol: number) => Math.max(0, Math.floor(Math.log2((b - a) / tol)) + 1);
/** Cota a priori de punto fijo: Lⁿ/(1 − L)·|x₁ − x₀|. */
export const cotaPuntoFijo = (L: number, salto: number, n: number) => (L ** n / (1 - L)) * salto;
/** Menor n con Lⁿ/(1 − L)·|x₁ − x₀| < tol. */
export const iteracionesPuntoFijo = (L: number, salto: number, tol: number) =>
  Math.max(0, Math.floor(Math.log((tol * (1 - L)) / salto) / Math.log(L)) + 1);
/** Cota del siguiente error de Newton: M₂/(2·m₁)·e², con M₂ = máx|f″| y m₁ = mín|f′|. */
export const cotaNewton = (M2: number, m1: number, e: number) => (M2 / (2 * m1)) * e * e;

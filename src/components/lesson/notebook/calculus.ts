import { byId, tangent } from "@/components/lesson/anim/deriv";

export type DerivativeState = { a: number; b: number; slope: number };
export type IntegralState = {
  a: number;
  b: number;
  t: number;
  c: number;
  partition: number[];
};
export type ConstructionCheck = { ok: boolean; message: string };

export const INITIAL_DERIVATIVE: DerivativeState = { a: 1, b: 2, slope: 0 };
export const INITIAL_INTEGRAL: IntegralState = {
  a: -2,
  b: 2,
  t: 1.5,
  c: 0,
  partition: [0, 0.25, 0.5, 0.75, 1],
};
export const MAX_RECTANGLES = 64;

const object = (value: unknown): Record<string, unknown> =>
  value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};

export function boundedNumber(
  value: unknown,
  fallback: number,
  min: number,
  max: number,
): number {
  return typeof value === "number" && Number.isFinite(value)
    ? Math.max(min, Math.min(max, value))
    : fallback;
}

export const snap = (value: number, min = -2.5, max = 2.5, step = 0.05) =>
  Number(
    Math.max(min, Math.min(max, Math.round(value / step) * step)).toFixed(6),
  );

/** A nonzero increment must never be printed as 0 in the difference quotient. */
export function formatCalculusNumber(value: number): {
  plain: string;
  tex: string;
} {
  if (!Number.isFinite(value))
    return { plain: "no definido", tex: String.raw`\text{no definido}` };
  if (value === 0) return { plain: "0", tex: "0" };
  if (Math.abs(value) < 0.001 || Math.abs(value) >= 1e6) {
    const [mantissa, exponent] = value.toExponential(6).split("e");
    const coefficient = Number(mantissa).toLocaleString("es-ES", {
      maximumSignificantDigits: 7,
      useGrouping: false,
    });
    return {
      plain: `${coefficient.replace("-", "−")} × 10^${Number(exponent)}`,
      tex: String.raw`${coefficient.replace(",", "{,}")}\cdot10^{${Number(exponent)}}`,
    };
  }
  const text = value.toLocaleString("es-ES", {
    maximumSignificantDigits: 7,
    useGrouping: false,
  });
  return { plain: text.replace("-", "−"), tex: text.replace(",", "{,}") };
}

export function approachSecantPoint(a: number, b: number): number {
  return a === b
    ? boundedNumber(a + (a > 2 ? -0.5 : 0.5), a, -2.5, 2.5)
    : a + (b - a) / 2;
}

export function validateDerivativeState(value: unknown): DerivativeState {
  const s = object(value);
  return {
    a: boundedNumber(s.a, INITIAL_DERIVATIVE.a, -2.5, 2.5),
    b: boundedNumber(s.b, INITIAL_DERIVATIVE.b, -2.5, 2.5),
    slope: boundedNumber(s.slope, INITIAL_DERIVATIVE.slope, -5, 5),
  };
}

function validPartition(value: unknown): number[] {
  if (
    !Array.isArray(value) ||
    value.length < 2 ||
    value.length > MAX_RECTANGLES + 1
  )
    return [...INITIAL_INTEGRAL.partition];
  if (value[0] !== 0 || value.at(-1) !== 1)
    return [...INITIAL_INTEGRAL.partition];
  if (
    !value.every(
      (n, i) =>
        typeof n === "number" &&
        Number.isFinite(n) &&
        n >= 0 &&
        n <= 1 &&
        (i === 0 || n - value[i - 1] >= 1e-6),
    )
  ) {
    return [...INITIAL_INTEGRAL.partition];
  }
  return [...value] as number[];
}

export function validateIntegralState(value: unknown): IntegralState {
  const s = object(value);
  return {
    a: boundedNumber(s.a, INITIAL_INTEGRAL.a, -2.5, 2.5),
    b: boundedNumber(s.b, INITIAL_INTEGRAL.b, -2.5, 2.5),
    t: boundedNumber(s.t, INITIAL_INTEGRAL.t, -2.5, 2.5),
    c: boundedNumber(s.c, INITIAL_INTEGRAL.c, -3, 3),
    partition: validPartition(s.partition),
  };
}

const square = byId("x2");

/** On x², the factored secant a+b remains stable even when the points nearly coincide. */
export function derivativeSample(a: number, b: number) {
  const fa = square.f(a);
  const fb = square.f(b);
  return {
    a,
    b,
    fa,
    fb,
    dx: b - a,
    dy: (b - a) * (a + b),
    secant: a === b ? null : a + b,
    tangent: tangent(square, a).m,
  };
}

export function checkDerivativeChallenge(slope: number): ConstructionCheck {
  const ok = Number.isFinite(slope) && Math.abs(slope - 2) <= 0.08;
  return {
    ok,
    message: ok
      ? "La recta construida tiene pendiente aproximadamente 2. En P=(1,1), el límite del cociente incremental es 2: la recta coincide con la tangente y=2x−1."
      : "La recta pasa por P, pero su pendiente aún no coincide con la tasa instantánea. Acerca Q a P en la hoja anterior y compara el cociente incremental; ajusta la inclinación y vuelve a comprobar.",
  };
}

export const integrand = (x: number) => x * x - 1;
export const primitive = (x: number) => x ** 3 / 3 - x;
export const integralValue = (a: number, b: number) =>
  primitive(b) - primitive(a);

/** Split at every zero, then add the absolute contribution of each sign interval. */
export function geometricArea(a: number, b: number): number {
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const cuts = [lo, ...[-1, 1].filter((x) => x > lo && x < hi), hi];
  return cuts
    .slice(1)
    .reduce((total, x, i) => total + Math.abs(integralValue(cuts[i]!, x)), 0);
}

/** Midpoint rectangles use signed widths, so reversing bounds reverses the estimate. */
export function riemannEstimate(
  a: number,
  b: number,
  partition: number[],
): number {
  return partition.slice(1).reduce((sum, end, i) => {
    const start = partition[i]!;
    const width = (b - a) * (end - start);
    return sum + integrand(a + ((b - a) * (start + end)) / 2) * width;
  }, 0);
}

export function refinePartition(partition: number[], index: number): number[] {
  if (
    !Number.isInteger(index) ||
    index < 0 ||
    index >= partition.length - 1 ||
    partition.length > MAX_RECTANGLES
  )
    return [...partition];
  const start = partition[index]!;
  const end = partition[index + 1]!;
  if (end - start < 2e-6) return [...partition];
  return [
    ...partition.slice(0, index + 1),
    (start + end) / 2,
    ...partition.slice(index + 1),
  ];
}

export function refineAll(partition: number[]): number[] {
  let remaining = MAX_RECTANGLES - (partition.length - 1);
  return partition.flatMap((start, i) => {
    const end = partition[i + 1];
    if (end !== undefined && remaining > 0 && end - start >= 2e-6) {
      remaining -= 1;
      return [start, (start + end) / 2];
    }
    return [start];
  });
}

export function checkIntegralChallenge(
  a: number,
  b: number,
  partition: number[],
): ConstructionCheck {
  if (!Number.isFinite(a) || !Number.isFinite(b) || a >= b) {
    return {
      ok: false,
      message:
        "Construye un intervalo de izquierda a derecha con anchura positiva; dos límites iguales no encierran una región.",
    };
  }
  if (!(a >= 0 && a < 1 && b > 1)) {
    return {
      ok: false,
      message:
        "El reto necesita una región negativa y otra positiva alrededor de x=1: coloca a entre 0 y 1, y b a la derecha de 1.",
    };
  }
  if (integralValue(a, b) >= -1e-10) {
    return {
      ok: false,
      message:
        "Ya aparecen ambos signos. Ahora haz que la contribución negativa sea mayor que la positiva: reduce la región de la derecha o amplía la de la izquierda.",
    };
  }
  const error = Math.abs(
    riemannEstimate(a, b, partition) - integralValue(a, b),
  );
  if (!Number.isFinite(error) || error > 0.025) {
    return {
      ok: false,
      message:
        "El balance es negativo, pero la aproximación aún tiene demasiado error. Subdivide los rectángulos más anchos o refina todos hasta que el error sea como máximo 0,025.",
    };
  }
  return {
    ok: true,
    message:
      "Construcción conseguida: el intervalo contiene regiones de ambos signos, predomina la negativa y el error es menor o igual que 0,025. La integral es negativa; el área geométrica suma las dos regiones y sigue siendo positiva.",
  };
}

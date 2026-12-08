/**
 * Suma o resta de dos fracciones hecha por el alumno línea a línea (paso `fraction_work`): denominador común → fracciones
 * equivalentes → operar numeradores → simplificar. Aquí va la lógica pura: qué etapas hay y cómo se revisa cada una.
 */

export type FractionWorkParams = { a: number; b: number; c: number; d: number; op: "+" | "-" };

export type EtapaFraccion = "denominador" | "equivalentes" | "numeradores" | "simplificar";

export type CampoFraccion = "m" | "n1" | "n2" | "res" | "sn" | "sd";

export const CAMPOS_ETAPA: Record<EtapaFraccion, CampoFraccion[]> = {
  denominador: ["m"],
  equivalentes: ["n1", "n2"],
  numeradores: ["res"],
  simplificar: ["sn", "sd"],
};

export type PlanFraccion = {
  /** Denominador común con el que se trabaja (el que eligió el alumno, o el m.c.m.). */
  m: number;
  mcm: number;
  k1: number;
  k2: number;
  n1: number;
  n2: number;
  res: number;
  /** Máximo común divisor del resultado y `m`: si es mayor que 1, hay etapa de simplificar. */
  g: number;
  sn: number;
  sd: number;
  etapas: EtapaFraccion[];
};

export type RevisionEtapa = { ok: true } | { ok: false; mal: CampoFraccion[]; pista: string };

function mcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) [x, y] = [y, x % y];
  return x;
}

export function mcmDe(b: number, d: number): number {
  return (b * d) / (mcd(b, d) || 1);
}

/** ¿Vale `m` como denominador común? Cualquier múltiplo de los dos, no solo el m.c.m. */
export function esDenominadorComun(p: FractionWorkParams, m: number): boolean {
  return Number.isInteger(m) && m > 0 && m <= 9999 && m % p.b === 0 && m % p.d === 0;
}

export function planFraccion(p: FractionWorkParams, elegido?: number | null): PlanFraccion {
  const mcm = mcmDe(p.b, p.d);
  const m = elegido && esDenominadorComun(p, elegido) ? elegido : mcm;
  const k1 = m / p.b;
  const k2 = m / p.d;
  const n1 = p.a * k1;
  const n2 = p.c * k2;
  const res = p.op === "+" ? n1 + n2 : n1 - n2;
  const g = mcd(res, m) || 1;
  const etapas: EtapaFraccion[] = ["denominador", "equivalentes", "numeradores"];
  if (g > 1) etapas.push("simplificar");
  return { m, mcm, k1, k2, n1, n2, res, g, sn: res / g, sd: m / g, etapas };
}

/** Valor correcto de cada casilla. */
export function respuestasFraccion(plan: PlanFraccion): Record<CampoFraccion, number> {
  return { m: plan.m, n1: plan.n1, n2: plan.n2, res: plan.res, sn: plan.sn, sd: plan.sd };
}

function entero(texto: string | undefined): number | null {
  const t = (texto ?? "").trim().replace("−", "-");
  return /^-?\d+$/.test(t) ? Number(t) : null;
}

export function revisarEtapa(
  p: FractionWorkParams,
  plan: PlanFraccion,
  etapa: EtapaFraccion,
  valores: Partial<Record<CampoFraccion, string>>,
): RevisionEtapa {
  const operar = p.op === "+" ? "suma" : "resta";
  const signo = p.op === "+" ? "+" : "-";

  if (etapa === "denominador") {
    const m = entero(valores.m);
    if (m !== null && esDenominadorComun(p, m)) return { ok: true };
    let pista = `Busca un número que esté en la tabla del $${p.b}$ **y** en la del $${p.d}$.`;
    if (m === null || m <= 0) pista = `Escribe un número: un múltiplo de $${p.b}$ y de $${p.d}$.`;
    else if (p.b !== p.d && m === p.b + p.d) pista = `Los denominadores **no se suman**. Busca un número que esté en la tabla del $${p.b}$ y en la del $${p.d}$.`;
    else if (m % p.b !== 0 && m % p.d !== 0) pista = `$${m}$ no es múltiplo de $${p.b}$ ni de $${p.d}$. Repasa las dos tablas hasta encontrar un número que salga en ambas.`;
    else if (m % p.b !== 0) pista = `$${m}$ es múltiplo de $${p.d}$, pero no de $${p.b}$. Tiene que serlo de los dos.`;
    else if (m % p.d !== 0) pista = `$${m}$ es múltiplo de $${p.b}$, pero no de $${p.d}$. Tiene que serlo de los dos.`;
    return { ok: false, mal: ["m"], pista };
  }

  if (etapa === "equivalentes") {
    const mal: CampoFraccion[] = [];
    if (entero(valores.n1) !== plan.n1) mal.push("n1");
    if (entero(valores.n2) !== plan.n2) mal.push("n2");
    if (mal.length === 0) return { ok: true };
    const primera = mal[0] === "n1";
    const [num, den, k] = primera ? [p.a, p.b, plan.k1] : [p.c, p.d, plan.k2];
    const copiado = entero(primera ? valores.n1 : valores.n2) === num && k !== 1;
    const pista = copiado
      ? `Si solo cambias el denominador, la fracción ya no vale lo mismo. De $${den}$ a $${plan.m}$ se multiplica por $${k}$: haz lo mismo arriba.`
      : `En la ${primera ? "primera" : "segunda"}: $${plan.m} : ${den} = ${k}$, así que el denominador se ha multiplicado por $${k}$. Multiplica también el numerador: $${num} \\cdot ${k}$.`;
    return { ok: false, mal, pista };
  }

  if (etapa === "numeradores") {
    const v = entero(valores.res);
    if (v === plan.res) return { ok: true };
    const otra = p.op === "+" ? plan.n1 - plan.n2 : plan.n1 + plan.n2;
    const pista =
      v !== null && v === otra && otra !== plan.res
        ? `Fíjate en el signo: aquí se **${operar}**. Calcula $${plan.n1} ${signo} ${plan.n2}$.`
        : `Solo se operan los numeradores; el $${plan.m}$ de abajo no se toca. Calcula $${plan.n1} ${signo} ${plan.n2}$.`;
    return { ok: false, mal: ["res"], pista };
  }

  const sn = entero(valores.sn);
  const sd = entero(valores.sd);
  if (sn === plan.sn && sd === plan.sd) return { ok: true };
  if (sn !== null && sd !== null && sd > 0 && sn * plan.sd === plan.sn * sd) {
    const resto = mcd(sn, sd);
    return {
      ok: false,
      mal: ["sn", "sd"],
      pista:
        resto > 1
          ? `Vale lo mismo, pero todavía se puede simplificar: $${sn}$ y $${sd}$ se dividen los dos entre $${resto}$.`
          : `Escribe el signo en el numerador y deja el denominador positivo.`,
    };
  }
  const mal: CampoFraccion[] = [];
  if (sn !== plan.sn) mal.push("sn");
  if (sd !== plan.sd) mal.push("sd");
  return {
    ok: false,
    mal,
    pista: `Busca un número que divida a $${Math.abs(plan.res)}$ y a $${plan.m}$ a la vez, y divide **los dos** entre él.`,
  };
}

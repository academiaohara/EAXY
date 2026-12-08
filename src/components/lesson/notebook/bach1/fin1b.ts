/**
 * CCSS I · 02 Matemática financiera (n1b-115 a n1b-121). Sin gemela en
 * 1.º Bachillerato de Ciencias. Correcciones sin React.
 */

import { es } from "./algebra";

export { es };
export type Check = { ok: boolean; message: string };

/** n1b-115 · 200 € suben un 10 % y luego bajan un 10 %: 220 € y 198 €. */
export function checkIPC(y1: number, y2: number): Check {
  if (y1 === 220 && y2 === 198) return { ok: true, message: "Conseguido: 200 · 1,1 = 220 y 220 · 0,9 = 198. Los índices se multiplican: 1,1 · 0,9 = 0,99, una bajada del 1 %, no 0 %." };
  if (y1 !== 220) return { ok: false, message: `Tras subir un 10 %, el precio es 200 · 1,1, no ${es(y1)} €.` };
  if (y2 === 200) return { ok: false, message: "Bajar un 10 % no deshace subir un 10 %: el 10 % se calcula ahora sobre 220." };
  return { ok: false, message: `Tras bajar un 10 %, el precio es 220 · 0,9, no ${es(y2)} €.` };
}

/** n1b-116 · 1 000 € al 5 % simple: 50 € al año. 300 € en 6 años. */
export function checkSimple(t: number): Check {
  if (t === 6) return { ok: true, message: "Conseguido: I = 1 000 · 0,05 · t = 50t, y 50 · 6 = 300 €. En el interés simple cada año produce lo mismo." };
  return { ok: false, message: `En ${es(t)} años el interés es 50 · ${es(t)} = ${es(50 * t)} €, no 300 €.` };
}

/** n1b-117 · 18 € que suben un 5 % al año se duplican por primera vez a los 15 años. */
export const precio117 = (t: number) => 18 * 1.05 ** t;
export function checkDuplica(t: number): Check {
  if (t === 15) return { ok: true, message: `Conseguido: 18 · 1,05¹⁴ ≈ ${es(precio117(14))} € todavía no llega a 36, y 18 · 1,05¹⁵ ≈ ${es(precio117(15))} € sí. t = log 2 / log 1,05 ≈ 14,2.` };
  if (t < 15) return { ok: false, message: `A los ${es(t)} años el precio es ${es(precio117(t))} €: todavía no ha llegado a 36 €.` };
  return { ok: false, message: `A los ${es(t)} años ya se ha duplicado, pero no es el primer año en que pasa.` };
}

/** n1b-118 · Aportación a al principio de cada año, 10 años al 4 %: el capital supera 12 000 € con a = 1 000 (múltiplos de 100). */
export const capital118 = (a: number) => (a * 1.04 * (1.04 ** 10 - 1)) / 0.04;
export function checkAportacion(a: number): Check {
  if (a === 1000) return { ok: true, message: `Conseguido: con 1 000 € al año se reúnen ${es(capital118(1000), 0)} €, y con 900 € solo ${es(capital118(900), 0)} €. Se aportan 10 000 €; el resto son intereses.` };
  if (capital118(a) < 12000) return { ok: false, message: `Con ${es(a)} € al año se reúnen ${es(capital118(a), 0)} €: no llega a 12 000 €.` };
  return { ok: false, message: `Con ${es(a)} € sí se llega, pero se busca la aportación más pequeña (en múltiplos de 100 €).` };
}

/** n1b-119 · Rédito nominal mensual (en centésimas de %) con la misma TAE que un 3 % anual: 2,96 %. */
export const tae = (nominalPct: number, n: number) => ((1 + nominalPct / 100 / n) ** n - 1) * 100;
export function checkTAE(h: number): Check {
  const t = tae(h / 100, 12);
  if (h === 296) return { ok: true, message: `Conseguido: (1 + 0,0296/12)¹² − 1 ≈ ${es(t, 3)} %. Un 2,96 % nominal mensual rinde como un 3 % con un solo pago anual.` };
  if (t < 2.995) return { ok: false, message: `Con ${es(h / 100)} % nominal mensual, la TAE es ${es(t, 3)} %: todavía rinde menos que la cuenta A.` };
  return { ok: false, message: `Con ${es(h / 100)} % la TAE es ${es(t, 3)} %: ya pasa del 3 %. Busca el nominal más bajo que iguala la cuenta A.` };
}

/** n1b-120 · Deuda de 10 000 € al 5 %, 5 cuotas anuales al final de cada año: la menor cuota múltiplo de 50 € que la cancela es 2 350 €. */
export const saldo120 = (a: number) => {
  const out = [10000];
  for (let k = 1; k <= 5; k++) out.push(out[k - 1]! * 1.05 - a);
  return out;
};
export function checkCuota(a: number): Check {
  const end = saldo120(a)[5]!;
  if (a === 2350) return { ok: true, message: `Conseguido: con 2 350 € al año la deuda queda saldada (sobran ${es(-end, 0)} €). La cuota exacta sería 10 000 · 0,05 · 1,05⁵ / (1,05⁵ − 1) ≈ 2 309,75 €.` };
  if (end > 0) return { ok: false, message: `Con ${es(a)} € al año, tras 5 cuotas aún se deben ${es(end, 0)} €.` };
  return { ok: false, message: `Con ${es(a)} € la deuda se salda, pero sobran ${es(-end, 0)} €: busca la cuota más pequeña (en múltiplos de 50 €).` };
}

/** n1b-121 · Rédito entero mínimo para duplicar un capital en 12 años con interés compuesto: 6 %. */
export function checkTasa(r: number): Check {
  const f = (1 + r / 100) ** 12;
  if (r === 6) return { ok: true, message: `Conseguido: 1,06¹² ≈ ${es(f, 3)} ≥ 2 y 1,05¹² ≈ ${es(1.05 ** 12, 3)} < 2. No depende del capital, solo del rédito.` };
  if (f < 2) return { ok: false, message: `Al ${es(r)} %, en 12 años el capital se multiplica por ${es(f, 3)}: no llega a duplicarse.` };
  return { ok: false, message: `Al ${es(r)} % se duplica, pero se busca el rédito más bajo.` };
}

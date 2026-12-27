/** Elementos normalizados como piezas (sin React). Milímetros; son dibujos simplificados, no tablas de catálogo. */
import { cilindro, esfera, mas, menos, pieza, prisma, revolucion, roscaExterior, type Pieza, type V2 } from "./pieza";

const red = (v: number) => Math.round(v * 1000) / 1000;

const hexagono = (c: V2, e: number, giro: number): V2[] =>
  [0, 1, 2, 3, 4, 5].map((k) => {
    const a = ((giro + 60 * k) * Math.PI) / 180;
    return [red(c[0] + (e / 2) * Math.cos(a)), red(c[1] + (e / 2) * Math.sin(a))];
  });

/** Tornillo de cabeza hexagonal. `cara` = apoyo de la cabeza; `sentido` = hacia dónde va la caña. */
export function tornillo(o: { eje: "x" | "z"; centro: V2; cara: number; M: number; L: number; sentido: 1 | -1; rosca?: number }): Pieza {
  const { eje, centro, cara, M, L, sentido } = o;
  const k = 0.7 * M;
  const fin = cara + sentido * L;
  const ini = fin - sentido * (o.rosca ?? Math.min(L, 2 * M));
  return pieza(`Tornillo M${M}`, [
    mas(prisma(eje, hexagono(centro, 1.8 * M, eje === "z" ? 0 : 90), Math.min(cara, cara - sentido * k), Math.max(cara, cara - sentido * k))),
    mas(cilindro(eje, centro, M, Math.min(cara, ini), Math.max(cara, ini))),
    roscaExterior(eje, centro, M, Math.min(ini, fin), Math.max(ini, fin)),
  ], { entera: true });
}

/** Tuerca hexagonal de eje x. */
export function tuerca(x0: number, M: number): Pieza {
  return pieza(`Tuerca M${M}`, [
    mas(prisma("x", hexagono([0, 0], 1.8 * M, 90), x0, x0 + 0.8 * M)),
    menos(cilindro("x", [0, 0], M, x0, x0 + 0.8 * M)),
  ], { entera: true });
}

/** Anillo plano de eje x: arandela o anillo elástico. No se raya. */
export function arandela(x0: number, d: number, D: number, e: number, nombre = "Arandela"): Pieza {
  return pieza(nombre, [revolucion({ exterior: [[x0, D], [x0 + e, D]], interior: [[x0, d], [x0 + e, d]] })], { entera: true });
}

/** Rodamiento rígido de bolas: aro exterior, aro interior y las dos bolas que corta el plano. */
export function rodamiento(x0: number, d: number, D: number, B: number): Pieza[] {
  const Dm = (d + D) / 2;
  const bola = red((D - d) * 0.28);
  const a = red((B - bola) / 2);
  const g = red(bola * 0.6);
  return [
    pieza("Aro exterior", [revolucion({
      exterior: [[x0, D], [x0 + B, D]],
      interior: [[x0, Dm + g], [x0 + a, Dm + g], [x0 + a, Dm + bola], [x0 + B - a, Dm + bola], [x0 + B - a, Dm + g], [x0 + B, Dm + g]],
    })]),
    pieza("Aro interior", [revolucion({
      exterior: [[x0, Dm - g], [x0 + a, Dm - g], [x0 + a, Dm - bola], [x0 + B - a, Dm - bola], [x0 + B - a, Dm - g], [x0 + B, Dm - g]],
      interior: [[x0, d], [x0 + B, d]],
    })]),
    pieza("Bola", [mas(esfera([x0 + B / 2, 0, Dm / 2], bola))], { entera: true }),
    pieza("Bola", [mas(esfera([x0 + B / 2, 0, -Dm / 2], bola))], { entera: true }),
  ];
}

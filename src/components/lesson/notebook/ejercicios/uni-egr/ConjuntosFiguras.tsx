"use client";

import { CAL } from "../../uni-calc/dibujo";
import { Ajuste } from "../../uni-egr/conjunto";
import { Rotulo, TINTA } from "../../uni-egr/linea";
import { caja, cilindro, corteTotal, mas, menos, nervio, pieza, revolucion, roscado, taladro, taladroCiego, taladrosEnCirculo, roscaExterior } from "../../uni-egr/pieza";
import { AA, ISO, UNION, rueda } from "../../uni-egr/tema7";
import { Montado, Primitiva, Tensor } from "../../uni-egr/tema7-piezas";
import { Traza, Vistas, type CotaDe } from "../../uni-egr/vistas";
import type { ExerciseFigure } from "../ExerciseSheet";

export const tensor: ExerciseFigure = ({ beat }) => <Tensor solo={[[], [0], [1], [2], [3], [4, 5]][beat] ?? []} />;

// ── Agujero ciego M8 ──
const BLOQUE8 = pieza("Bloque", [mas(caja(-16, 16, -12, 12, 0, 28))]);
const BROCA8 = pieza("Bloque", [mas(caja(-16, 16, -12, 12, 0, 28)), taladroCiego("z", [0, 0], 6.75, 28, 8)]);
export const HEMBRA8 = pieza("Bloque", [mas(caja(-16, 16, -12, 12, 0, 28)), roscado("z", [0, 0], 8, 28, 12, 8, true)]);
const COTAS8: readonly CotaDe[] = [
  { vista: "alzado", t: "h", de: [-4, 28], a: [4, 28], lado: "arriba", texto: "M8" },
  { vista: "alzado", t: "v", de: [-16, 12], a: [-16, 28], lado: "izq" },
  { vista: "alzado", t: "v", de: [-16, 8], a: [-16, 28], lado: "izq", nivel: 2 },
];
export const ciego: ExerciseFigure = ({ beat }) => (
  <Vistas modelo={beat === 0 ? BLOQUE8 : beat === 1 ? BROCA8 : HEMBRA8} vistas={["alzado", "planta"]} cortes={[AA]} titulo={false}
    capas={{ rayado: beat >= 3 }} cotas={beat >= 4 ? COTAS8 : []} margen={[90, 44]} label="Agujero ciego roscado M8" />
);

// ── Largo del tornillo ──
const COTAS_UNION: readonly CotaDe[] = [
  { vista: "alzado", t: "v", de: [-24, 30], a: [-24, 42], lado: "izq" },
  { vista: "alzado", t: "v", de: [-24, 42], a: [-10, 44], lado: "izq" },
  { vista: "alzado", t: "v", de: [24, 14], a: [24, 30], lado: "der" },
  { vista: "alzado", t: "v", de: [24, 14], a: [24, 44], lado: "der", nivel: 2 },
];
export const union: ExerciseFigure = ({ beat }) => (
  <Vistas modelo={UNION} vistas={["alzado"]} cortes={[AA]} titulo={false} cotas={COTAS_UNION.slice(0, beat >= 4 ? 4 : beat)} margen={[110, 36]} label="Unión de chapa y base con un tornillo" />
);

export const montaje: ExerciseFigure = ({ beat }) => <Montado marcas={6} tono={[[], [2, 3, 4, 5], [6], [8], [7]][beat] ?? [7]} />;

// ── Tapa de cilindro ──
const TAPA_C = pieza("Tapa", [
  revolucion({ exterior: [[0, 96], [14, 96], [14, 76], [20, 76]], interior: [[0, 36], [8, 36], [8, 22], [20, 22]] }),
  taladrosEnCirculo("x", [0, 0], { n: 4, D: 86, d: 7, desde: 0, hasta: 14, giro: 90 }),
]);
const CILINDRO = [
  TAPA_C,
  pieza("Camisa", [revolucion({ exterior: [[14, 92], [70, 92]], interior: [[14, 76], [70, 76]] })]),
  pieza("Vástago", [mas(cilindro("x", [0, 0], 22, -16, 82))], { entera: true }),
];
const COTAS_TAPA: readonly CotaDe[] = [
  { vista: "alzado", t: "v", de: [0, -18], a: [0, 18], lado: "izq", pre: "Ø" },
  { vista: "alzado", t: "v", de: [0, -48], a: [0, 48], lado: "izq", nivel: 2, pre: "Ø" },
  { vista: "alzado", t: "v", de: [20, -11], a: [20, 11], lado: "der", texto: "Ø22 H7" },
  { vista: "alzado", t: "v", de: [20, -38], a: [20, 38], lado: "der", nivel: 2, texto: "Ø76 h6" },
  { vista: "alzado", t: "h", de: [0, -48], a: [14, -48], lado: "abajo" },
  { vista: "alzado", t: "h", de: [0, -48], a: [20, -38], lado: "abajo", nivel: 2 },
  { vista: "alzado", t: "h", de: [0, 48], a: [8, 18], lado: "arriba" },
  { vista: "perfil", t: "diam", c: [43, 0], r: 3.5, ang: -50, texto: "4 × Ø7" },
  { vista: "perfil", t: "diam", c: [0, 0], r: 43, ang: 45, largo: 36 },
];
export const tapa: ExerciseFigure = ({ beat }) =>
  beat <= 1 ? (
    <Vistas modelo={CILINDRO} vistas={["alzado"]} cortes={[AA]} titulo={false} label="Extremo de un cilindro neumático en corte" tono={(z) => (beat === 1 && z.pz === 0 ? CAL.pTint : undefined)} />
  ) : (
    <Vistas modelo={TAPA_C} vistas={beat >= 4 ? ["alzado", "perfil"] : ["alzado"]} cortes={beat >= 3 ? [AA] : []} titulo={false}
      cotas={beat >= 5 ? COTAS_TAPA : []} h={360} label="Despiece de la tapa" />
  );

// ── Rueda dentada m = 3, z = 20 ──
const R6 = rueda(3, 20);
const RUEDA6 = pieza("Rueda", [
  nervio(cilindro("x", [0, 0], R6.de, 10, 28)),
  revolucion({ exterior: [[0, 34], [10, 34], [10, R6.df], [28, R6.df]], interior: [[0, 20], [28, 20]] }),
  menos(caja(0, 28, -3, 3, 0, 12.8)),
]);
export const rueda6: ExerciseFigure = ({ beat }) => {
  if (beat <= 3) {
    const k = 3.6;
    const c = (d: number, color: string, dash: string | undefined, texto: string, dy: number) => (
      <g>
        <circle cx={180} cy={165} r={Math.round((d / 2) * k)} fill="none" stroke={color} strokeWidth={2.4} strokeDasharray={dash} />
        <line x1={180} y1={165 - Math.round((d / 2) * k)} x2={338} y2={dy} stroke={color} strokeWidth={1} />
        <Rotulo x={344} y={dy + 5} anchor="start" size={16} color={color}>{texto}</Rotulo>
      </g>
    );
    return (
      <svg viewBox="0 0 480 320" role="img" aria-label="Los tres diámetros de la rueda dentada" className="nb-graph" style={{ flex: 1, minHeight: 0, background: TINTA.papel, borderRadius: 14 }}>
        <path d="M50 165 H310 M180 35 V295" stroke={CAL.ink} strokeWidth={0.8} strokeDasharray="12 3 2 3" fill="none" />
        {beat === 0 && <Rotulo x={360} y={165} size={18}>m = 3; z = 20</Rotulo>}
        {beat >= 1 && c(R6.dp, CAL.ink, "12 3 2 3", "primitivo 60", 70)}
        {beat >= 2 && c(R6.de, CAL.f, undefined, "exterior 66", 40)}
        {beat >= 3 && c(R6.df, CAL.g, "3 3", "fondo 52,5", 110)}
      </svg>
    );
  }
  return (
    <Vistas modelo={RUEDA6} vistas={beat >= 5 ? ["alzado", "perfil"] : ["alzado"]} cortes={[AA]} titulo={false} w={560} h={380} margen={beat >= 5 ? [100, 70] : [70, 50]} label="Rueda dentada en corte"
      cotas={beat >= 5 ? [
        { vista: "alzado", t: "v", de: [28, -33], a: [28, 33], lado: "der", pre: "Ø" },
        { vista: "alzado", t: "v", de: [0, -10], a: [0, 10], lado: "izq", texto: "Ø20 H7" },
        { vista: "alzado", t: "v", de: [0, -10], a: [0, 12.8], lado: "izq", nivel: 2 },
        { vista: "alzado", t: "v", de: [0, -17], a: [0, 17], lado: "izq", nivel: 3, pre: "Ø" },
        { vista: "alzado", t: "h", de: [0, -17], a: [10, -33], lado: "abajo" },
        { vista: "alzado", t: "h", de: [0, -17], a: [28, -33], lado: "abajo", nivel: 2 },
        { vista: "perfil", t: "h", de: [-3, 12.8], a: [3, 12.8], en: 21 },
      ] : []}>
      {(m) => <Primitiva m={m} dp={R6.dp} x={[7, 31]} />}
    </Vistas>
  );
};

// ── Eje con entrecaras ──
const EJE7 = pieza("Eje", [
  roscaExterior("x", [0, 0], 16, 0, 24), mas(cilindro("x", [0, 0], 22, 24, 40)), menos(caja(24, 40, -12, 12, 8.5, 12)), menos(caja(24, 40, -12, 12, -12, -8.5)),
  mas(cilindro("x", [0, 0], 24, 40, 132)), mas(cilindro("x", [0, 0], 18, 132, 154)), roscaExterior("x", [0, 0], 14, 154, 182),
]);
const ENTRECARAS = corteTotal("perfil", 32);
const TROZO = pieza("Entrecaras", [mas(cilindro("x", [0, 0], 22, 24, 40)), menos(caja(24, 40, -12, 12, 8.5, 12)), menos(caja(24, 40, -12, 12, -12, -8.5))]);
/** `n` = primera fila libre bajo el eje: con la traza del corte puesta, las cotas bajan una. */
const largos = (n: number): readonly CotaDe[] => [
  { vista: "alzado", t: "h", de: [0, -8], a: [24, -8.5], lado: "abajo", nivel: n }, { vista: "alzado", t: "h", de: [40, -12], a: [132, -12], lado: "abajo", nivel: n },
  { vista: "alzado", t: "h", de: [132, -12], a: [154, -9], lado: "abajo", nivel: n }, { vista: "alzado", t: "h", de: [154, -9], a: [182, -7], lado: "abajo", nivel: n },
  { vista: "alzado", t: "h", de: [0, -8], a: [182, -7], lado: "abajo", nivel: n + 1 },
];
const DIAMS: readonly CotaDe[] = [
  { vista: "alzado", t: "v", de: [0, -8], a: [0, 8], lado: "izq", texto: "M16" }, { vista: "alzado", t: "v", de: [182, -7], a: [182, 7], lado: "der", texto: "M14" },
  { vista: "alzado", t: "h", de: [40, 12], a: [132, 12], lado: "arriba", texto: "Ø24 h6" }, { vista: "alzado", t: "h", de: [132, 9], a: [154, 9], lado: "arriba", texto: "Ø18 h6" },
];
export const eje7: ExerciseFigure = ({ beat }) =>
  beat === 3 ? (
    <Vistas modelo={TROZO} vistas={["perfil"]} cortes={[ENTRECARAS]} label="Sección A-A del entrecaras" margen={[90, 70]}
      cotas={[{ vista: "perfil", t: "v", de: [-6.98, -8.5], a: [-6.98, 8.5], lado: "izq" }, { vista: "perfil", t: "h", de: [-11, 0], a: [11, 0], lado: "abajo", pre: "Ø" }]} />
  ) : (
    <Vistas modelo={EJE7} vistas={["alzado"]} w={560} h={300} margen={[56, 100]} label="Alzado del eje"
      cotas={beat < 2 ? [] : beat < 4 ? largos(1) : [...largos(2), ...DIAMS]}>
      {(m) => (beat >= 4 ? <Traza modelo={EJE7} corte={ENTRECARAS} montaje={m} en="alzado" /> : null)}
    </Vistas>
  );

// ── Base con dos roscas ──
const MORD8 = pieza("Base", [
  mas(caja(0, 80, 0, 44, 0, 10)), mas(caja(0, 16, 0, 44, 10, 34)),
  roscado("x", [11, 24], 5, 16, 6, 3, true), roscado("x", [33, 24], 5, 16, 6, 3, true),
  taladro("z", [48, 11], 9, 0, 10), taladro("z", [48, 33], 9, 0, 10),
]);
const C8 = corteTotal("alzado", 11);
export const base8: ExerciseFigure = ({ beat }) => (
  <Vistas modelo={MORD8} vistas={["alzado", "planta"]} cortes={beat >= 2 ? [C8] : []} w={560} h={beat >= 4 ? 460 : 380} margen={beat >= 4 ? [120, 92] : [80, 60]} hueco={70} label="Base de mordaza"
    cotas={beat >= 4 ? [
      { vista: "alzado", t: "v", de: [80, 0], a: [80, 10], lado: "der" }, { vista: "alzado", t: "v", de: [0, 0], a: [0, 34], lado: "izq" },
      { vista: "alzado", t: "diam", c: [16, 24], r: 0.1, ang: 35, largo: 44, texto: "2 × M5" }, { vista: "alzado", t: "v", de: [80, 0], a: [16, 24], lado: "der", nivel: 2 },
      { vista: "alzado", t: "h", de: [6, 26.5], a: [16, 34], lado: "arriba" }, { vista: "alzado", t: "h", de: [3, 26], a: [16, 34], lado: "arriba", nivel: 2 },
      { vista: "alzado", t: "h", de: [0, 34], a: [16, 34], lado: "arriba", nivel: 3 },
      { vista: "planta", t: "h", de: [0, 0], a: [48, 11], lado: "abajo" }, { vista: "planta", t: "h", de: [0, 0], a: [80, 0], lado: "abajo", nivel: 2 },
      { vista: "planta", t: "v", de: [48, 11], a: [48, 33], lado: "der" }, { vista: "planta", t: "v", de: [80, 0], a: [48, 11], lado: "der" },
      { vista: "planta", t: "diam", c: [48, 33], r: 4.5, ang: 55, largo: 34, texto: "2 × Ø9" }, { vista: "planta", t: "v", de: [0, 0], a: [0, 44], lado: "izq" },
    ] : []} />
);

export const ajuste20: ExerciseFigure = () => (
  <Ajuste titulo="Ø20 F8/h6" label="Zonas de tolerancia F8 y h6" agujero={{ nombre: "agujero F8", ...ISO.F8 }} eje={{ nombre: "eje h6", ...ISO.h6 }} />
);

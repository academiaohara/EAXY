import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookKey } from "@/components/lesson/notebook/state";
import type { ExerciseSpec } from "@/components/lesson/notebook/ejercicios/ExerciseSheet";
import { exerciseSetFor } from "@/components/lesson/notebook/ejercicios/registry";
import { splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import Ensayos, { ENSAYOS_T2B_EJERCICIOS, curvaAluminio } from "@/components/lesson/notebook/ejercicios/tec2b/EnsayosEjercicios";
import Aleaciones, { ALEACIONES_T2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/tec2b/AleacionesEjercicios";
import NoFerreos, { NOFERREOS_T2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/tec2b/NoFerreosEjercicios";
import Tratamientos, { TRATAMIENTOS_T2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/tec2b/TratamientosEjercicios";
import Principios, { PRINCIPIOS_T2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/tec2b/PrincipiosEjercicios";
import Termicos, { TERMICOS_T2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/tec2b/TermicosEjercicios";
import Electricos, { ELECTRICOS_T2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/tec2b/ElectricosEjercicios";
import Neumatica, { NEUMATICA_T2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/tec2b/NeumaticaEjercicios";
import Hidraulica, { HIDRAULICA_T2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/tec2b/HidraulicaEjercicios";
import Automaticos, { AUTOMATICOS_T2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/tec2b/AutomaticosEjercicios";
import Componentes, { COMPONENTES_T2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/tec2b/ComponentesEjercicios";
import Boole, { BOOLE_T2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/tec2b/BooleEjercicios";
import Secuenciales, { SECUENCIALES_T2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/tec2b/SecuencialesEjercicios";
import Ordenador, { ORDENADOR_T2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/tec2b/OrdenadorEjercicios";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const SETS: [string, string, ComponentType, ExerciseSpec[]][] = [
  ["estructura-materiales-ensayos", "t2b-ensayos", Ensayos, ENSAYOS_T2B_EJERCICIOS],
  ["aleaciones-diagramas-equilibrio", "t2b-aleaciones", Aleaciones, ALEACIONES_T2B_EJERCICIOS],
  ["materiales-no-ferreos-reciclaje", "t2b-noferreos", NoFerreos, NOFERREOS_T2B_EJERCICIOS],
  ["tratamientos-termicos-corrosion", "t2b-tratamientos", Tratamientos, TRATAMIENTOS_T2B_EJERCICIOS],
  ["principios-generales-maquinas", "t2b-principios", Principios, PRINCIPIOS_T2B_EJERCICIOS],
  ["motores-termicos-circuitos-frigorificos", "t2b-termicos", Termicos, TERMICOS_T2B_EJERCICIOS],
  ["magnetismo-motores-electricos", "t2b-electricos", Electricos, ELECTRICOS_T2B_EJERCICIOS],
  ["automatizacion-neumatica", "t2b-neumatica", Neumatica, NEUMATICA_T2B_EJERCICIOS],
  ["automatismos-oleohidraulicos", "t2b-hidraulica", Hidraulica, HIDRAULICA_T2B_EJERCICIOS],
  ["sistemas-automaticos", "t2b-automaticos", Automaticos, AUTOMATICOS_T2B_EJERCICIOS],
  ["componentes-sistema-control", "t2b-componentes", Componentes, COMPONENTES_T2B_EJERCICIOS],
  ["circuitos-combinacionales-boole", "t2b-boole", Boole, BOOLE_T2B_EJERCICIOS],
  ["circuitos-secuenciales-control-cableado", "t2b-secuenciales", Secuenciales, SECUENCIALES_T2B_EJERCICIOS],
  ["ordenador-microprocesador-automatas", "t2b-ordenador", Ordenador, ORDENADOR_T2B_EJERCICIOS],
];

/** Signos que la letra manuscrita no trae: en el texto a mano no pueden ir sueltos. */
const NO_HAND_GLYPH = /[≈≤≥≠⇒→⇔⁴⁵⁶⁷⁸⁹√′″]/;

describe("Ejercicios resueltos de Tecnología Industrial II", () => {
  it.each(SETS)("%s: registrado, con su recuento y por niveles", (moduleSlug, id, _set, exercises) => {
    const set = exerciseSetFor("tecnologia-industrial-2-bachillerato", moduleSlug);
    expect(set?.id).toBe(id);
    expect(set?.count).toBe(exercises.length);
    expect(exercises.length).toBeGreaterThanOrEqual(6);
    const levels = exercises.map((e) => e.level);
    expect(levels).toEqual([...levels].sort((a, b) => ["basico", "medio", "reto"].indexOf(a) - ["basico", "medio", "reto"].indexOf(b)));
  });

  it.each(SETS)("%s: notación del libro y texto a mano sin signos que no existan en la letra", (_m, _id, _set, exercises) => {
    for (const e of exercises) {
      const hand = [...e.steps.map((s) => s.say), e.answerTex ? "" : e.answer];
      for (const text of hand) {
        expect(text).not.toMatch(/\d\.\d/);
        expect(text).not.toMatch(NO_HAND_GLYPH);
      }
      for (const s of e.steps) if (s.tex) expect(splitHandMath(s.tex).length).toBeGreaterThan(0);
    }
  });

  it.each(SETS)("%s: cada ejercicio empieza sin solución y termina con su respuesta", (_m, id, Set, exercises) => {
    exercises.forEach((spec, page) => {
      localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
      render(<Set />);
      expect(screen.getByRole("heading", { level: 2, name: spec.title })).toBeTruthy();
      expect(screen.queryByTestId("exercise-steps")).toBeNull();
      expect(screen.queryByTestId("exercise-answer")).toBeNull();
      fireEvent.click(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!);
      expect(within(screen.getByTestId("exercise-steps")).getAllByRole("listitem")).toHaveLength(spec.steps.length);
      expect(screen.getByTestId("exercise-answer")).toBeTruthy();
      cleanup();
      localStorage.clear();
    });
  });

  it("ensayos: los resultados salen de los datos del enunciado", () => {
    const { PI, sqrt } = Math;
    expect((13.5 / 27) * 6.02).toBeCloseTo(3.01, 6);
    expect(60000 / 150).toBe(400);
    expect(Math.round((1.8543 * 30) / 0.4 ** 2)).toBe(348);
    expect(14000 / 100 / (0.5 / 250)).toBeCloseTo(70000, 6);
    expect(250 * 120).toBe(30000);
    expect(80 + (250 / 1e5) * 80).toBeCloseTo(80.2, 9);
    // Brinell: con la profundidad y la superficie redondeadas sale lo mismo que con la fórmula directa.
    const hb = (F: number, D: number, d: number) => (2 * F) / (PI * D * (D - sqrt(D * D - d * d)));
    expect(Math.round(hb(3000, 10, 4))).toBe(229);
    expect(Math.round(3000 / 13.1)).toBe(229);
    expect(hb(3000, 10, 4.26)).toBeCloseTo(200, -1);
    expect(2 * sqrt(0.477 * 9.523)).toBeCloseTo(4.26, 2);
    expect((20 * 9.8 * 0.5) / 0.8).toBeCloseTo(122.5, 9);
    const A2 = (12000 * 400) / (210000 * 0.3);
    expect(A2).toBeCloseTo(76.2, 1);
    expect(A2).toBeGreaterThan(12000 / 310);
    expect(sqrt((4 * A2) / PI)).toBeCloseTo(9.85, 2);
    expect((60000 / 210000) * (50 / 1600 + 60 / 400)).toBeCloseTo(0.052, 3);
    expect(Math.round((210000 * 0.45 / 300) * PI / 10) * 10).toBe(990);
    // La gráfica pasa por los puntos que se leen y no tiene saltos.
    expect(curvaAluminio(4)).toBe(280);
    expect(curvaAluminio(4.0001)).toBeCloseTo(280, 1);
    expect(curvaAluminio(9)).toBe(350);
    expect(Math.max(...Array.from({ length: 111 }, (_, i) => curvaAluminio(i / 10)))).toBe(350);
  });

  /** [lo que sale con los datos, lo que dice la solución, decimales]. */
  const { PI, sqrt, log, exp, hypot, atan, sin, round } = Math;
  const RESULTADOS: Record<string, [number, number, number][]> = {
    aleaciones: [
      [(100 * (0.9 * 640 + 397)) / 3600, 27, 0], [20 / 0.98, 20.4, 1], [20 / 0.58, 34.5, 1], [(220 * 4) / 11, 80, 6], [21 / 43, 0.488, 3],
      [0.89 / 6.67, 0.133, 3], [0.4 / 0.89, 0.449, 3], [0.551 * 90 + 0.449 * 200, 139, 0], [0.06 * 6.67, 0.4, 2],
    ],
    noferreos: [
      [(2.7 / 7.9) * 20, 6.8, 1], [690 / 7.9, 87, 0], [275 / 2.7, 102, 0], [5000 * 28, 140000, 0], [36e6 / 80000 / 365, 1.23, 2], [0.6 * 36000, 21600, 6],
      [0.028 / 0.017, 1.65, 2], [(0.028 / 0.017) * (2.7 / 8.9), 0.5, 2], [(8.5 * 600 * 0.4) / 3.45, 591.3, 1], [(7.9 * 60000 * 0.4) / 690, 275, 0], [(2.7 * 60000 * 0.4) / 275, 235.6, 1],
      [100000 / 62.5, 1600, 6], [(100000 - 350 * 10 - 150 * 200) / 100000, 0.665, 6], [4.5 / 7.9, 0.57, 2], [sqrt(7.9 / 4.5), 1.32, 2], [2.4 / 0.24, 10, 6],
    ],
    tratamientos: [
      [0.34 + 0.44, 0.78, 6], [-0.14 + (0.0592 / 2) * -5, -0.288, 6], [(7.13 * 80 * 2 * 96500) / (65.38 * 7200), 234, 0], [(102 * 2.7) / (2 * 27 * 4), 1.275, 6],
      [(40.3 * 1.74) / (24.3 * 3.58), 0.81, 2], [(4 / sqrt(2)) ** 3 / 4, 5.66, 2], [(4 / sqrt(3)) ** 3 / 2, 6.16, 2], [(4 / sqrt(3)) ** 3 / 2 / ((4 / sqrt(2)) ** 3 / 4) - 1, 0.088, 2],
      [((7.87 * 60) / 55.85 / 2) * 159.7, 675, 0], [675 / (5.3 * 20000), 0.0064, 4], [9 * 2500, 22500, 6],
    ],
    principios: [
      [2.3e5 / 98000, 2.35, 2], [0.4 * 80 * 9.8, 313.6, 6], [0.3 * 80 * 9.8 * 5, 1176, 6], [(200 * 9.8 * 0.5) / 0.8, 1225, 6], [1.5 * 9.8 * 80, 1176, 6], [2.5 / 0.98, 2.55, 2],
      [0.005 * (100 * PI) ** 2, 493, 0], [(100 * 20 + 50 * 44) / 150, 28, 6], [(150 * 4) / 12, 50, 6], [(0.9 * 600 * 625) / 18000, 18.75, 6], [73500 / ((2 * PI * 5000) / 60), 140, 0],
      [(50 * 40 * 4180) / 2000 / 60, 70, 0], [2000 / 230, 8.7, 1], [((0.95 * 90 * 735) / (1200 * 9.8 * sin(atan(0.15)))) * 3.6, 130, 0], [600 * log(3), 659, 0],
    ],
    termicos: [
      [30000 / 25, 1200, 6], [100 * 2 - 500, -300, 6], [1 - 1 / 8 ** (0.4 / 1.4), 0.448, 3], [PI * 16 * 9, 452.4, 1], [4 * PI * 16 * 9, 1810, 0], [(PI * 16 * 9) / 9, 50.3, 1], [1 - 10 ** -0.4, 0.602, 3],
      [(8 * 43000) / 3600, 95.6, 1], [(0.3 * 8 * 43000) / 3600, 28.7, 1], [(0.3 * 8 * 43000) / 3.6 / 735, 39, 0], [3600 / 0.35 / 43200, 0.238, 3], [1000 / 2.5, 400, 6],
      [250 / 6.5, 38.5, 1], [250 / 3.9, 64, 0], [100 + (200 * 45) / 268 - 90, 43.6, 1], [(0.27 * 393300) / 7200, 14.75, 2], [(0.95 * 0.27 * 393300) / 200, 504, 0], [37.5 / 137.5, 0.27, 2],
    ],
    electricos: [
      [(1.67e-27 * 2e6) / (1.6e-19 * 0.5), 0.042, 3], [0.8 * 20 * 0.25, 4, 6], [100 * 0.5 * 2 * 0.01, 1, 6], [(200 * 0.03) / 0.1, 60, 6], [230 * sqrt(2), 325, 0], [60 / 1500, 0.04, 6],
      [(2e-7 * 1e8 * 1.5) / 0.05, 600, 6], [240 - 10, 230, 6], [hypot(30, 40), 50, 6], [230 / 50, 4.6, 6], [hypot(6900, 6085), 9200, 0], [5000 / 0.9 / (sqrt(3) * 400 * 0.85), 9.4, 1],
      [8600 / 10250, 0.84, 2], [8600 / (50 * PI), 54.7, 1], [220 / 50 - 0.5, 3.9, 6], [sqrt(1 - 0.75 ** 2) / 0.75, 0.882, 3], [sqrt(1 - 0.95 ** 2) / 0.95, 0.329, 3],
      [(1e6 * 3816) / (314 * 230 ** 2), 230, 0], [5000 / (sqrt(3) * 230 * 0.8), 15.7, 1], [5000 / (3 * 230 * 0.8), 9, 0], [5000 / (sqrt(3) * 400 * 0.8), 9, 0],
    ],
    neumatica: [
      [70 * 20, 1400, 6], [7 * 200, 1400, 6], [PI * 800 * 0.06, 151, 0], [54 * PI * 16, 2714, 0], [54 * PI * (16 - 1.25 ** 2), 2449, 0], [(PI / 4) * (2 * 0.64 - 0.0625) * 5, 4.78, 2],
      [(PI / 4) * (2 * 0.64 - 0.0625) * 5 * 35, 167, 0], [10 * sqrt((4 * 1000) / (0.84 * 60 * PI)), 50.3, 1], [sqrt(16), 4, 6], [138 - 23 * 1.25, 109.25, 6],
    ],
    hidraulica: [
      [0.9 * 900, 810, 6], [(900 * 9.8 * 1.2) / 1e5, 0.106, 3], [240 * 50, 12000, 6], [3000 / 480, 6.25, 6], [(3000 * 20) / 40, 1500, 6], [10 * sqrt((4 * 19600) / (0.9 * 1200 * PI)), 48.1, 1],
      [500 / ((PI / 4) * 6.3 ** 2), 16, 0], [500 / ((PI / 4) * (6.3 ** 2 - 4.5 ** 2)), 32.7, 1], [30e5 / 8820, 340, 0], [30e5 / 9800, 306, 0], [(36 * 20) / 40, 18, 6],
      [sqrt(25 + 400), 20.6, 1], [80 * sqrt(5 / sqrt(425)), 39.4, 1], [0.0005 / (PI * 0.008 ** 2), 2.49, 2], [(0.04 * 1250 * (0.0005 / (PI * 0.008 ** 2)) ** 2) / 19.6, 15.8, 1], [139000 * 0.0005, 69.5, 6],
    ],
    automaticos: [[200 / 20, 10, 6], [200 / 4 - 1, 49, 6], [10 * (1 - exp(-1)), 6.3, 1], [(-2 + sqrt(36)) / 2, 2, 6], [4 * 5 + 50, 70, 6], [(5 * 4) / 1.8, 11.1, 1], [2 * (1 + 4 / 4), 4, 6]],
    componentes: [
      [3.2 / 0.05, 64, 6], [(340 * 0.012) / 2, 2.04, 6], [200 / 2 ** 16, 0.003, 3], [950 / 270, 3.52, 2], [270 / 256, 1.05, 2], [120 * (1 + 2 * (10500 / 50 / 210000)), 120.24, 6], [(60 * 10000) / 500, 1200, 6],
      [100 * (1 + 0.0039 * 80), 131.2, 6], [0.195 / 0.0039, 50, 6], [24500 / 9800, 2.5, 6], [PI * 2.5, 7.85, 2], [10 / 3, 3.33, 2], [300 * 0.015, 4.5, 6], [5 / 1024 / 0.015, 0.33, 2],
    ],
    boole: [
      [0b101101, 45, 0], [0b1001101, 77, 0], [0xe255, 57941, 0], [0b1110001001010101, 0xe255, 0], [0b10010 + 0b1001, 0b11011, 0], [0b110011 - 0b1011, 0b101000, 0],
    ],
    secuenciales: [[1000 / 8, 125, 6], [0b111100, 60, 0], [32768 / 2 ** 15, 1, 6], [(6 * 21) / 3, 42, 6]],
    ordenador: [
      [2 ** 16 / 1024, 64, 6], [(1024 * 768 * 3) / 1024 ** 2, 2.25, 6], [round((14 / 2.54) * 600), 3307, 0], [round((10 / 2.54) * 600), 2362, 0], [(3307 * 2362 * 3) / 1024 ** 2, 22.35, 2],
      [5120000 / 9600 / 60, 8.9, 1], [0.55 + 0.05, 0.6, 6], [0.55 + 5, 5.55, 6], [0.02 / 0.00025, 80, 6],
    ],
  };

  it.each(Object.entries(RESULTADOS))("%s: los resultados salen de los datos del enunciado", (_id, filas) => {
    for (const [sale, dice, dec] of filas) expect(sale).toBeCloseTo(dice, dec);
  });

  it("boole: cada función simplificada cumple su tabla", () => {
    for (let m = 0; m < 16; m += 1) {
      const [d, c, b, a] = [8, 4, 2, 1].map((w) => (m & w ? 1 : 0));
      const no = (v: number) => 1 - v;
      if (m <= 12) expect(c).toBe([4, 5, 6, 7, 12].includes(m) ? 1 : 0);
      if (d) continue;
      expect((c & b) | (no(b) & no(a))).toBe([0, 4, 6, 7].includes(m) ? 1 : 0);
      expect((c & b) | (c & a) | (b & a)).toBe([3, 5, 6, 7].includes(m) ? 1 : 0);
      expect(no(no(b & a) & no(c & c))).toBe((b & a) | c);
      expect(no(no(b | a) | c)).toBe((b | a) & no(c));
      expect(no(no(a) | b) | (a & b)).toBe(a);
      expect(2 * ((b & a) | (c & (a ^ b))) + (a ^ b ^ c)).toBe(a + b + c);
    }
  });
});

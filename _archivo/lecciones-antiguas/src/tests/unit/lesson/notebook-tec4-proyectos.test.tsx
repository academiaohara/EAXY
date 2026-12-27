import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L01, { build, checkSpec } from "@/components/lesson/notebook/tec4/L01Pliego";
import L02, { checkLamp } from "@/components/lesson/notebook/tec4/L02Licencias";
import L03, { checkSheet, type Sheet } from "@/components/lesson/notebook/tec4/L03Plano";
import L04, { checkPlan, schedule, spent } from "@/components/lesson/notebook/tec4/L04CaminoCritico";
import L05, { breakEven, checkDeal, profitOf } from "@/components/lesson/notebook/tec4/L05Viabilidad";
import L06, { addTrial, checkLog, KEEP, type Trial } from "@/components/lesson/notebook/tec4/L06Ensayos";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug]. */
const LESSONS = [
  ["tec4-01", L01, 4, "analisis-necesidades-especificaciones-4eso"],
  ["tec4-02", L02, 4, "investigacion-normas-propiedad-4eso"],
  ["tec4-03", L03, 4, "croquis-planos-modelado-4eso"],
  ["tec4-04", L04, 4, "planificacion-pert-camino-critico-4eso"],
  ["tec4-05", L05, 4, "gestion-costes-viabilidad-4eso"],
  ["tec4-06", L06, 4, "ensayos-evaluacion-documentacion-4eso"],
] as const;

const press = (name: RegExp | string) => fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
/** Todas las combinaciones de índices con esos tamaños. */
const combos = (...sizes: number[]): number[][] => sizes.reduce<number[][]>((acc, size) => acc.flatMap((c) => Array.from({ length: size }, (_, k) => [...c, k])), [[]]);

describe("Tecnología 4.º ESO; 01 Proyectos de ingeniería", () => {
  it("las seis lecciones del tema abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("pliego: la fábrica hace lo más barato que lo cumple", () => {
    const s = ([reach, hours, mass, price]: number[]) => ({ reach, hours, mass, price });
    expect(combos(3, 3, 4, 3).filter((x) => checkSpec(s(x)).ok).map((x) => x.join(""))).toEqual(["1111", "1112", "1121", "1122"]);
    expect(build(s([1, 1, 3, 2]))).toMatchObject({ light: false, mass: 190 });
    expect(checkSpec(s([0, 0, 3, 2])).message).toMatch(/alumbra a 40 m/);
    expect(checkSpec(s([1, 0, 3, 2])).message).toMatch(/se apaga a las 2,5 h/);
    expect(checkSpec(s([1, 1, 3, 2])).message).toMatch(/pesa 190 g/);
    expect(checkSpec(s([2, 1, 3, 2])).message).toMatch(/no puede hacerla/);
  });

  it("lámpara: patente, licencias, citas y seguridad", () => {
    const l = ([arm, shade, code, label, plug]: number[]) => ({ arm, shade, code, label, plug });
    expect(combos(3, 3, 2, 3, 2).filter((x) => checkLamp(l(x)).ok).map((x) => x.join(""))).toEqual(["11111", "11121", "12121"]);
    expect(checkLamp(l([0, 1, 1, 1, 1])).message).toMatch(/hasta 2032/);
    expect(checkLamp(l([1, 0, 1, 1, 1])).message).toMatch(/no comercial/);
    expect(checkLamp(l([1, 1, 0, 1, 1])).message).toMatch(/no trae licencia/);
    expect(checkLamp(l([1, 1, 1, 0, 1])).message).toMatch(/citar a sus autores/);
    expect(checkLamp(l([1, 2, 1, 1, 1])).message).toMatch(/compartir igual/);
    expect(checkLamp(l([2, 1, 1, 1, 1])).message).toMatch(/se cae/);
    expect(checkLamp(l([1, 1, 1, 1, 0])).message).toMatch(/marcado CE/);
  });

  it("plano: cabe, se lee, vistas en su sitio y cota real", () => {
    const p = (x: number[]): Sheet => ({ paper: x[0], turn: x[1], scale: x[2], planBelow: x[3] === 1, sideRight: x[4] === 1, real: x[5] === 1 });
    expect(combos(2, 2, 3, 2, 2, 2).filter((x) => checkSheet(p(x)).ok).map((x) => x.join(""))).toEqual(["011111", "101111", "111111"]);
    expect(checkSheet(p([1, 1, 0, 1, 1, 1])).message).toMatch(/412 × 292 mm y en el papel hay 400 × 277/);
    expect(checkSheet(p([0, 0, 2, 1, 1, 1])).message).toMatch(/queda en 2 mm/);
    expect(checkSheet(p([0, 1, 1, 0, 1, 1])).message).toMatch(/planta está encima/);
    expect(checkSheet(p([0, 1, 1, 1, 0, 1])).message).toMatch(/se dibuja a la derecha/);
    expect(checkSheet(p([0, 1, 1, 1, 1, 0])).message).toMatch(/La cota dice 120/);
  });

  it("planificación: camino crítico, holgura y precio", () => {
    const all = combos(2, 2, 3, 3, 2, 1);
    const valid = all.filter((x) => checkPlan(x).ok);
    expect(valid).toHaveLength(8);
    expect(valid.every((x) => schedule(x).total === 10 && spent(x) <= 160)).toBe(true);
    expect(schedule([0, 0, 0, 0, 0, 0])).toMatchObject({ total: 13, slack: [0, 0, 0, 1, 0, 0] });
    expect(checkPlan([0, 0, 0, 0, 0, 0]).message).toMatch(/dura 13 días/);
    expect(checkPlan([0, 0, 0, 2, 0, 0]).message).toMatch(/la electrónica, que tiene holgura/);
    expect(checkPlan([0, 1, 0, 0, 0, 0]).message).toMatch(/los dos caminos son críticos/);
    expect(checkPlan([1, 1, 2, 2, 1, 0]).message).toMatch(/cuestan 270 €/);
  });

  it("viabilidad: equilibrio, demanda y beneficio", () => {
    const d = ([method, offer, units]: number[]) => ({ method, offer, units });
    expect(combos(3, 4, 4).filter((x) => checkDeal(d(x)).ok).map((x) => x.join(""))).toEqual(["021", "112", "121"]);
    expect(profitOf(d([1, 1, 2]))).toBe(1900);
    expect(breakEven(d([1, 1, 2]))).toBe(89);
    expect(checkDeal(d([2, 1, 2])).message).toMatch(/Hacen falta 480 ventas/);
    expect(checkDeal(d([1, 2, 3])).message).toMatch(/200 unidades se quedan en el almacén/);
    expect(checkDeal(d([1, 1, 1])).message).toMatch(/clientes sin comprar/);
    expect(checkDeal(d([1, 0, 3])).message).toMatch(/Cada unidad deja 5 €/);
  });

  it("gancho: repeticiones, resistencia, masa y un solo cambio", () => {
    const t = ([lay, thick, fill, reps]: number[]): Trial => ({ lay, thick, fill, reps });
    const base = t([0, 0, 0, 1]);
    const flat = t([1, 0, 0, 1]);
    expect(combos(2, 2, 2).filter((x) => checkLog([base, flat, t([...x, 1])]).ok).map((x) => x.join(""))).toEqual(["101", "110"]);
    expect(checkLog([t([1, 0, 0, 0])]).message).toMatch(/Aguanta 40,8 N, pero solo has probado un gancho/);
    expect(checkLog([flat]).message).toMatch(/rompe a 36,2 N/);
    expect(checkLog([flat, t([1, 1, 1, 1])]).message).toMatch(/pesa 25 g/);
    expect(checkLog([base, t([1, 1, 0, 1])]).message).toMatch(/has cambiado varias cosas/);
    expect(checkLog([t([1, 0, 0, 0]), t([1, 1, 0, 1])]).ok).toBe(false);
    expect(addTrial([base], base)).toHaveLength(1);
    expect(addTrial([base, flat, base, flat], base)).toHaveLength(KEEP);
  });

  it("las soluciones de ejemplo pasan el corrector", () => {
    const at = (id: string) => (solutions as unknown as Record<string, never>)[id] as never;
    expect(checkSpec(at("tec4-01")).ok).toBe(true);
    expect(checkLamp(at("tec4-02")).ok).toBe(true);
    expect(checkSheet(at("tec4-03")).ok).toBe(true);
    expect(checkPlan((at("tec4-04") as { cuts: number[] }).cuts).ok).toBe(true);
    expect(checkDeal(at("tec4-05")).ok).toBe(true);
    expect(checkLog((at("tec4-06") as { log: Trial[] }).log).ok).toBe(true);
  });

  it.each(LESSONS)("%s: cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", (id, Lesson, pages) => {
    for (let page = 0; page < pages; page += 1) {
      openAt(id, page);
      const { container } = render(<Lesson />);
      const heading = screen.getByRole("heading", { level: 2 }).textContent ?? "";
      expect(screen.getByRole("button", { name: new RegExp(`^Hoja ${page + 1}: `) })).toHaveAccessibleName(`Hoja ${page + 1}: ${heading}`);
      for (let k = 0; k < 6; k += 1) {
        expect(container.querySelector(".nb-graph")?.innerHTML).not.toMatch(/NaN|undefined|Infinity|&nbsp;/);
        const next = screen.queryByRole("button", { name: "Paso siguiente" });
        if (!next || next.hasAttribute("disabled")) break;
        fireEvent.click(next);
      }
      cleanup();
    }
  });

  it("ningún reto se aprueba sin mover el dibujo ni pide teclear un valor", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      openAt(id, pages - 1);
      const { container } = render(<Lesson />);
      expect(screen.queryByRole("textbox")).toBeNull();
      expect(screen.queryByRole("slider")).toBeNull();
      expect(check()).toBe("false");
      expect(container.querySelector(".nb-graph")?.innerHTML).not.toMatch(/NaN|undefined|Infinity/);
      cleanup();
      localStorage.clear();
    }
  });

  it("los retos se montan y prueban con el teclado", () => {
    const play = (id: string, Lesson: () => React.ReactNode, page: number, names: (string | RegExp)[]) => {
      openAt(id, page);
      render(<Lesson />);
      names.forEach(press);
      expect(check()).toBe("true");
      cleanup();
    };
    play("tec4-01", L01, 3, ["alcance mínimo 50 m", "duración mínima 4 h", "masa máxima 170 g"]);
    play("tec4-02", L02, 3, ["brazo: patente 2001", "pantalla: CC BY-SA", "programa: licencia MIT", "etiqueta: y CC BY-SA", "cargador: marcado CE"]);
    play("tec4-03", L03, 3, ["posición: horizontal", "escala 1:2", /^planta encima/, /^perfil izquierdo a la izquierda/, "cota: medida real"]);
    play("tec4-04", L04, 3, [/^compra/, /^estructura/, /^electrónica/, /^montaje/]);
    play("tec4-05", L05, 3, ["fabricar con corte láser", "vender a 18 €", "fabricar 200 unidades"]);
  });

  it("el gancho se arregla ensayando varias veces", () => {
    openAt("tec4-06", 3);
    render(<L06 />);
    press("ensayar 3 ganchos");
    press("imprimir: tumbado");
    expect(check()).toBe("false");
    press("relleno: 60 %");
    expect(check()).toBe("true");
  });
});

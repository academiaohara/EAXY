import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L31, { checkEthene, otherAngle } from "@/components/lesson/notebook/fq1b/L31Carbono";
import L32, { checkHydrocarbon, hydrocarbonName } from "@/components/lesson/notebook/fq1b/L32Nomenclatura";
import L33, { checkKetone, oxyName } from "@/components/lesson/notebook/fq1b/L33Oxigenadas";
import L34, { checkAmine, derivativeName } from "@/components/lesson/notebook/fq1b/L34Nitrogenadas";
import L35, { checkIsomer } from "@/components/lesson/notebook/fq1b/L35Isomeria";
import { TEMA8_FQ1B_READY_SRCS } from "@/components/lesson/notebook/fq1b/tema8-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq1b-31", L31],
  ["fq1b-32", L32],
  ["fq1b-33", L33],
  ["fq1b-34", L34],
  ["fq1b-35", L35],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Física y Química 1.º Bachillerato; 08 Química orgánica", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("carbono-cadenas-fb1")).toBe("fq1b-31");
    expect(notebookTopicForLesson("hidrocarburos-nomenclatura-fb1")).toBe("fq1b-32");
    expect(notebookTopicForLesson("grupos-funcionales-oxigenados-fb1")).toBe("fq1b-33");
    expect(notebookTopicForLesson("funciones-nitrogenadas-halogenadas-fb1")).toBe("fq1b-34");
    expect(notebookTopicForLesson("isomeria-aplicaciones-fb1")).toBe("fq1b-35");
  });

  it("nombres y ángulos", () => {
    expect(otherAngle(120)).toBe(120);
    expect(hydrocarbonName(5, 2, 4)).toBe("4-metilpent-2-eno");
    expect(hydrocarbonName(5, 3, 2)).toBe("4-metilpent-2-eno");
    expect(hydrocarbonName(6, 4, 0)).toBe("hex-2-eno");
    expect(hydrocarbonName(4, 0, 3)).toBe("2-metilbutano");
    expect(hydrocarbonName(4, 1, 3)).toBe("3-metilbut-1-eno");
    expect(hydrocarbonName(5, 0, 1)).toBeNull();
    expect(oxyName(0, 3, 2)).toEqual({ name: "propan-2-ol" });
    expect(oxyName(0, 2, 1)).toEqual({ name: "etanol" });
    expect(oxyName(1, 2, 2)).toEqual({ name: "etanal" });
    expect(oxyName(2, 3, 2)).toEqual({ name: "propanona" });
    expect(oxyName(2, 5, 3)).toEqual({ name: "pentan-3-ona" });
    expect(oxyName(3, 2, 1)).toEqual({ name: "ácido etanoico" });
    expect("error" in oxyName(2, 4, 1)).toBe(true);
    expect(derivativeName(2, 3)).toBe("butan-2-amina");
    expect(derivativeName(0, 4)).toBe("1-clorobutano");
  });

  it("los retos del tema", () => {
    expect(checkEthene(120).ok).toBe(true);
    expect(checkEthene(110).message).toMatch(/125°/);
    expect(checkHydrocarbon(5, 2, 4).ok).toBe(true);
    expect(checkHydrocarbon(5, 0, 5).message).toMatch(/extremo/);
    expect(checkHydrocarbon(5, 2, 0).message).toMatch(/pent-2-eno/);
    expect(checkKetone(2, 5, 3).ok).toBe(true);
    expect(checkKetone(1, 5, 3).message).toMatch(/cetona/);
    expect(checkAmine(2, 2).ok).toBe(true);
    expect(checkAmine(2, 3).ok).toBe(true);
    expect(checkAmine(0, 2).message).toMatch(/halogenado/);
    expect(checkIsomer(3).ok).toBe(true);
    expect(checkIsomer(4).message).toMatch(/28 °C/);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson] of LESSONS) {
      for (let page = 0; page < 3; page += 1) {
        openAt(id, page);
        render(<Lesson />);
        const heading = screen.getByRole("heading", { level: 2 }).textContent ?? "";
        expect(screen.getByRole("button", { name: new RegExp(`^Hoja ${page + 1}: `) })).toHaveAccessibleName(`Hoja ${page + 1}: ${heading}`);
        for (let k = 0; k < 6; k += 1) {
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        cleanup();
      }
    }
  });

  it("ningún reto se aprueba sin mover el dibujo", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 2);
      render(<Lesson />);
      expect(check()).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });

  it("ninguna hoja de práctica tiene campos de texto para responder", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 2);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      cleanup();
      localStorage.clear();
    }
  });

  it("las imágenes PNG reutilizadas existen en public/ y pesan menos de 150 KB", () => {
    for (const src of Object.values(TEMA8_FQ1B_READY_SRCS)) {
      const file = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      expect(existsSync(file)).toBe(true);
      expect(statSync(file).size).toBeLessThan(150 * 1024);
    }
  });

  it("los gráficos SVG no contienen NaN ni Infinity en ningún paso", () => {
    const geomAttrs = ["d", "x1", "y1", "x2", "y2", "points", "cx", "cy", "r", "width", "height"];
    for (const [id, Lesson] of LESSONS) {
      for (let page = 0; page < 3; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        for (let k = 0; k < 6; k += 1) {
          for (const el of container.querySelectorAll("svg *")) {
            for (const attr of geomAttrs) {
              const val = el.getAttribute(attr);
              if (val !== null) expect(val).not.toMatch(/NaN|Infinity/);
            }
          }
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        cleanup();
      }
    }
  });

  it("el eteno y el alqueno ramificado se resuelven con el teclado", () => {
    openAt("fq1b-31", 2);
    render(<L31 />);
    press(control(/^ángulo H–C–H: /), "ArrowRight", 7);
    press(control(/^ángulo H–C–H: /), "ArrowLeft");
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-32", 2);
    render(<L32 />);
    press(control(/^carbonos: /), "ArrowRight");
    press(control(/^doble enlace: /), "ArrowRight", 2);
    press(control(/^metilo: /), "ArrowRight", 5);
    press(control(/^metilo: /), "ArrowLeft");
    expect(check()).toBe("true");
  });

  it("la cetona, la amina y el isómero se resuelven con el teclado", () => {
    openAt("fq1b-33", 2);
    render(<L33 />);
    press(control(/^función: /), "Enter", 2);
    press(control(/^carbonos: /), "ArrowRight", 2);
    press(control(/^posición: /), "ArrowRight", 2);
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-34", 2);
    render(<L34 />);
    press(control(/^grupo: /), "Enter", 2);
    press(control(/^carbono: /), "ArrowRight");
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-35", 2);
    render(<L35 />);
    press(control(/^cadena principal: /), "ArrowLeft", 3);
    press(control(/^cadena principal: /), "ArrowRight");
    press(control(/^cadena principal: /), "ArrowLeft");
    expect(check()).toBe("true");
  });
});

import { statSync } from "node:fs";
import { join } from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L01, { checkChloride, notation } from "@/components/lesson/notebook/fq1b/L01Particulas";
import L02, { checkBohr, photonEV, wavelengthNm } from "@/components/lesson/notebook/fq1b/L02Bohr";
import L03, { checkOrbital, invalidReason, orbitalsIn, shellCapacity } from "@/components/lesson/notebook/fq1b/L03Cuantico";
import L04, { checkChromium } from "@/components/lesson/notebook/fq1b/L04Configuracion";
import { TEMA1_FQ1B_READY_SRCS } from "@/components/lesson/notebook/fq1b/tema1-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq1b-01", L01],
  ["fq1b-02", L02],
  ["fq1b-03", L03],
  ["fq1b-04", L04],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};

describe("Física y Química 1.º Bachillerato; 01 Estructura atómica", () => {
  it("las cuatro lecciones del tema abren su libreta", () => {
    const slugs = ["modelos-atomicos-particulas", "espectros-modelo-bohr", "modelo-mecanocuantico", "configuracion-electronica"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fb1`)).toBe(`fq1b-0${i + 1}`));
  });

  it("cálculos del tema", () => {
    expect(notation(17, 18, 18)).toBe("³⁵Cl⁻");
    expect(notation(12, 12, 10)).toBe("²⁴Mg²⁺");
    expect(photonEV(2)).toBeCloseTo(1.889, 3);
    expect(Math.round(wavelengthNm(photonEV(2)))).toBe(656);
    expect(invalidReason(2, 2, 0)).toMatch(/l no puede valer 2/);
    expect(invalidReason(3, 1, -2)).toMatch(/m_l no puede valer −2/);
    expect(invalidReason(3, 2, -2)).toBeNull();
    expect(orbitalsIn(2)).toBe(5);
    expect(shellCapacity(3)).toBe(18);
  });

  it("los retos del tema", () => {
    expect(checkChloride(17, 18, 18).ok).toBe(true);
    expect(checkChloride(16, 18, 18).message).toMatch(/azufre/);
    expect(checkChloride(17, 20, 18).message).toMatch(/= 37/);
    expect(checkChloride(17, 18, 17).message).toMatch(/= 0\./);
    expect(checkBohr(2).ok).toBe(true);
    expect(checkBohr(1).message).toMatch(/≈\s12,09 eV/);
    expect(checkBohr(4).message).toMatch(/absorber/);
    expect(checkOrbital(3, 2, -2).ok).toBe(true);
    expect(checkOrbital(3, 2, 1).message).toMatch(/no es el más bajo/);
    expect(checkOrbital(4, 2, -2).message).toMatch(/orbital 4d/);
    expect(checkChromium({ "4s": 1, "3d": 5, "4p": 0 }).ok).toBe(true);
    expect(checkChromium({ "4s": 2, "3d": 4, "4p": 0 }).message).toMatch(/excepción/);
    expect(checkChromium({ "4s": 2, "3d": 3, "4p": 0 }).message).toMatch(/5 electrones/);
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
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status").getAttribute("data-correct")).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });

  it("el ion cloruro se construye con el teclado", () => {
    openAt("fq1b-01", 2);
    render(<L01 />);
    for (const name of ["Protones", "Neutrones", "Electrones"]) {
      press(screen.getByRole("button", { name: name + " más 5" }), "Enter", 3);
    }
    press(screen.getByRole("button", { name: "Protones más 1" }), "Enter", 2);
    press(screen.getByRole("button", { name: "Protones menos 1" }), "Enter");
    press(screen.getByRole("button", { name: "Neutrones más 1" }), "Enter", 3);
    press(screen.getByRole("button", { name: "Electrones más 1" }), "Enter", 2);
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("el salto y el orbital se eligen con el teclado y pulsando sobre el diagrama", () => {
    openAt("fq1b-02", 2);
    render(<L02 />);
    press(screen.getByRole("button", { name: "Elegir nivel n = 2" }), "Enter");
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
    cleanup();
    localStorage.clear();

    openAt("fq1b-02", 2);
    render(<L02 />);
    fireEvent.click(screen.getByRole("button", { name: "Elegir nivel n = 2" }));
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
    cleanup();

    openAt("fq1b-03", 2);
    render(<L03 />);
    press(screen.getByRole("button", { name: "Elegir n = 3" }), "Enter");
    press(screen.getByRole("button", { name: "Elegir d · l = 2" }), "Enter");
    press(screen.getByRole("button", { name: "Elegir m_l = −2" }), "Enter");
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
    cleanup();
    localStorage.clear();

    openAt("fq1b-03", 2);
    render(<L03 />);
    press(screen.getByRole("button", { name: "Elegir n = 3" }), "Enter");
    press(screen.getByRole("button", { name: "Elegir d · l = 2" }), "Enter");
    fireEvent.click(screen.getByRole("button", { name: "Elegir m_l = −2" }));
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("los orbitales del cromo se llenan con el teclado", () => {
    openAt("fq1b-04", 2);
    render(<L04 />);
    press(screen.getByRole("button", { name: /^Subnivel 4s/ }), "Enter");
    press(screen.getByRole("button", { name: /^Subnivel 4s/ }), "Enter");
    press(screen.getByRole("button", { name: "Retirar electrón de 4s" }), "Enter");
    for (let k = 0; k < 5; k += 1) press(screen.getByRole("button", { name: /^Subnivel 3d/ }), "Enter");
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("sin cuadros de texto en la página de reto", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 2);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      cleanup();
      localStorage.clear();
    }
  });

  it("los PNG reutilizados existen en public y pesan menos de 150 KB", () => {
    for (const src of Object.values(TEMA1_FQ1B_READY_SRCS)) {
      const abs = join(process.cwd(), "public", src.replace(/^\//, ""));
      const stat = statSync(abs);
      expect(stat.isFile()).toBe(true);
      expect(stat.size).toBeGreaterThan(0);
      expect(stat.size).toBeLessThan(150 * 1024);
    }
  });

  it("geometría SVG libre de NaN e Infinity en todas las hojas", () => {
    const attrs = ["d", "x1", "y1", "x2", "y2", "points"] as const;
    for (const [id, Lesson] of LESSONS) {
      for (let page = 0; page < 3; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        for (const el of Array.from(container.querySelectorAll("svg *"))) {
          for (const attr of attrs) {
            const v = el.getAttribute(attr);
            if (v !== null) expect(v).not.toMatch(/NaN|Infinity/);
          }
        }
        cleanup();
      }
    }
  });
});

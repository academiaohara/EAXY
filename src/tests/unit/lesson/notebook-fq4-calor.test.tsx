import fs from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L47, { checkMix, mixTemp } from "@/components/lesson/notebook/fq4/L47Equilibrio";
import L48, { checkKettle, heatTo } from "@/components/lesson/notebook/fq4/L48CalorEspecifico";
import L49, { checkJoint, expansion } from "@/components/lesson/notebook/fq4/L49Dilatacion";
import L50, { carnot, checkCarnot } from "@/components/lesson/notebook/fq4/L50MaquinasTermicas";
import { TEMA11_FQ4_READY_SRCS } from "@/components/lesson/notebook/fq4/tema11-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq4-47", L47],
  ["fq4-48", L48],
  ["fq4-49", L49],
  ["fq4-50", L50],
] as const;

describe("Física y Química 4.º ESO; 11 Calor y energía térmica", () => {
  it("las cuatro lecciones del tema abren su libreta", () => {
    const slugs = ["temperatura-equilibrio-termico", "calor-especifico-cambios-estado", "transmision-dilatacion", "maquinas-termicas-ahorro"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq4`)).toBe(`fq4-${47 + i}`));
  });

  it("cálculos del tema", () => {
    expect(mixTemp(1)).toBe(50);
    expect(mixTemp(2)).toBe(40);
    expect(heatTo(70)).toBe(209);
    expect(heatTo(20)).toBe(0);
    expect(expansion()).toBe(60);
    expect(carnot(300)).toBe(50);
    expect(carnot(450)).toBe(25);
  });

  it("los retos del tema", () => {
    expect(checkMix(2).ok).toBe(true);
    expect(checkMix(0.5).message).toMatch(/=\s60 °C/);
    expect(checkMix(3).message).toMatch(/=\s35 °C/);
    expect(checkKettle(70).ok).toBe(true);
    expect(checkKettle(50).message).toMatch(/=\s125,4 kJ/);
    expect(checkJoint(60).ok).toBe(true);
    expect(checkJoint(40).message).toMatch(/choca/);
    expect(checkJoint(80).message).toMatch(/ranura de 20 mm/);
    expect(checkCarnot(300).ok).toBe(true);
    expect(checkCarnot(400).message).toMatch(/≈\s33,33 %/);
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

  it("la junta se ajusta con el teclado en los dos sentidos", () => {
    openAt("fq4-49", 2);
    render(<L49 />);
    const scale = screen.getByRole("button", { name: /^junta: / });
    for (let k = 0; k < 5; k += 1) fireEvent.keyDown(scale, { key: "ArrowRight" });
    fireEvent.keyDown(scale, { key: "ArrowLeft" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("se vierte agua fría en una muestra nueva", () => {
    openAt("fq4-47", 2);
    render(<L47 />);
    const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    click("Verter 1 kg de agua fría");
    click("Nueva muestra");
    click("Verter 0,5 kg de agua fría");
    click("Verter 1 kg de agua fría");
    click("Verter 0,5 kg de agua fría");
    click("Comprobar construcción");
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
    click("Nueva muestra");
    click("Comprobar construcción");
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("false");
  });

  it("el hervidor permite renovar el agua y combinar tandas", () => {
    openAt("fq4-48", 2);
    render(<L48 />);
    const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    click("Aportar 83,6 kJ");
    click("Renovar agua");
    click("Aportar 83,6 kJ");
    click("Aportar 83,6 kJ");
    click("Aportar 20,9 kJ");
    click("Aportar 20,9 kJ");
    click("Comprobar construcción");
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
    click("Aportar 20,9 kJ");
    click("Comprobar construcción");
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("false");
  });

  it("el termostato regula el reparto de energía", () => {
    openAt("fq4-50", 2);
    render(<L50 />);
    const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    click("Foco frío a 300 K");
    click("Comprobar construcción");
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
    click("Foco frío a 350 K");
    click("Comprobar construcción");
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("false");
  });

  it("ninguna hoja de reto usa cuadros de texto", () => {
    for (const [id, Comp] of LESSONS) {
      openAt(id, 2);
      render(<Comp />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      cleanup();
    }
  });

  it("los PNG reutilizados de tema11 existen en public y pesan menos de 150 KB", () => {
    for (const src of Object.values(TEMA11_FQ4_READY_SRCS)) {
      const full = path.join(process.cwd(), "public", src.replace(/^\/+/, ""));
      expect(fs.existsSync(full)).toBe(true);
      expect(fs.statSync(full).size).toBeLessThan(150 * 1024);
    }
  });

  it("ningún SVG genera NaN o Infinity en su geometría", () => {
    for (const [id, Comp] of LESSONS) {
      for (const page of [0, 1, 2]) {
        openAt(id, page);
        const { container } = render(<Comp />);
        for (const el of container.querySelectorAll("svg [d], svg [x1], svg [y1], svg [x2], svg [y2], svg [points]")) {
          for (const attr of ["d", "x1", "y1", "x2", "y2", "points"]) {
            const val = el.getAttribute(attr);
            if (val !== null) expect(val).not.toMatch(/NaN|Infinity/);
          }
        }
        cleanup();
      }
    }
  });
});

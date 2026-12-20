import fs from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L42, { checkAngle, work } from "@/components/lesson/notebook/fq4/L42Trabajo";
import L43, { checkHeight, kinetic, potential } from "@/components/lesson/notebook/fq4/L43EcEp";
import L44, { checkPush, finalSpeed } from "@/components/lesson/notebook/fq4/L44TeoremaEnergia";
import L45, { checkFall, kineticAt, speedAt } from "@/components/lesson/notebook/fq4/L45Conservacion";
import L46, { checkEnergy, efficiency } from "@/components/lesson/notebook/fq4/L46Rendimiento";
import { TEMA10_FQ4_READY_SRCS } from "@/components/lesson/notebook/fq4/tema10-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq4-42", L42],
  ["fq4-43", L43],
  ["fq4-44", L44],
  ["fq4-45", L45],
  ["fq4-46", L46],
] as const;

describe("Física y Química 4.º ESO; 10 Trabajo, energía y potencia", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    const slugs = ["trabajo-potencia", "energia-cinetica-potencial", "teorema-trabajo-energia", "conservacion-energia-mecanica", "rendimiento"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq4`)).toBe(`fq4-${42 + i}`));
  });

  it("cálculos del tema", () => {
    expect(work(0)).toBe(1000);
    expect(work(60)).toBe(500);
    expect(work(90)).toBe(0);
    expect(work(180)).toBe(-1000);
    expect(kinetic(2, 10)).toBe(100);
    expect(potential(2, 5)).toBe(100);
    expect(finalSpeed(20)).toBe(10);
    expect(kineticAt(15)).toBe(50);
    expect(speedAt(0)).toBe(20);
    expect(efficiency(4000)).toBe(75);
  });

  it("los retos del tema", () => {
    expect(checkAngle(60).ok).toBe(true);
    expect(checkAngle(45).message).toMatch(/≈\s707,11 J/);
    expect(checkHeight(5).ok).toBe(true);
    expect(checkHeight(3).message).toMatch(/= 60 J/);
    expect(checkPush(20).ok).toBe(true);
    expect(checkPush(10).message).toMatch(/≈\s7,07 m\/s/);
    expect(checkFall(15).ok).toBe(true);
    expect(checkFall(10).message).toMatch(/≈\s14,14 m\/s/);
    expect(checkEnergy(4000).ok).toBe(true);
    expect(checkEnergy(6000).message).toMatch(/=\s50 %/);
    expect(checkEnergy(2000).message).toMatch(/ninguna máquina/);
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

  it("el sensor de caída se baja y se sube con el teclado", () => {
    openAt("fq4-45", 2);
    render(<L45 />);
    const sensor = screen.getByRole("button", { name: /^Sensor a / });
    for (let k = 0; k < 6; k += 1) fireEvent.keyDown(sensor, { key: "ArrowDown" });
    fireEvent.keyDown(sensor, { key: "ArrowUp" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("se gira la cuerda hasta que el trabajo se reduce a la mitad", () => {
    openAt("fq4-42", 2);
    render(<L42 />);
    for (let i = 0; i < 4; i++) fireEvent.keyDown(screen.getByRole("button", { name: /^Cuerda a/ }), { key: "ArrowUp" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("la bola se eleva hasta igualar las energías", () => {
    openAt("fq4-43", 2);
    render(<L43 />);
    for (let i = 0; i < 3; i++) fireEvent.keyDown(screen.getByRole("button", { name: /^Bola en reposo/ }), { key: "ArrowUp" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("se puede detener el carrito y combinar propulsores", () => {
    openAt("fq4-44", 2);
    render(<L44 />);
    const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    click("Retirar 5 N");
    click("Comprobar construcción");
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("false");
    click("Acoplar 10 N");
    click("Acoplar 10 N");
    click("Comprobar construcción");
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("las baterías se pueden desconectar y volver a conectar", () => {
    openAt("fq4-46", 2);
    render(<L46 />);
    const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    click("Desconectar batería 1");
    click("Desconectar batería 3");
    click("Desconectar batería 7");
    click("Desconectar batería 9");
    click("Desconectar batería 10");
    click("Conectar batería 7");
    click("Comprobar construcción");
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
    click("Desconectar batería 2");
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

  it("los PNG reutilizados de tema10 existen en public y pesan menos de 150 KB", () => {
    for (const src of Object.values(TEMA10_FQ4_READY_SRCS)) {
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

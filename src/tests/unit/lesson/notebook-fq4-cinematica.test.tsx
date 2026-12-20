import fs from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L28, { checkWalk, displacement, pathLength } from "@/components/lesson/notebook/fq4/L28Posicion";
import L29, { checkMeeting, posB, timeA } from "@/components/lesson/notebook/fq4/L29Encuentro";
import L30, { checkThrow, maxHeight, riseTime } from "@/components/lesson/notebook/fq4/L30CaidaLibre";
import L31, { checkCarousel, omegaPi, speedPi } from "@/components/lesson/notebook/fq4/L31Circular";
import L32, { brakingDistance, checkObstacle, reactionDistance, stoppingDistance } from "@/components/lesson/notebook/fq4/L32SeguridadVial";
import { TEMA7_FQ4_READY_SRCS } from "@/components/lesson/notebook/fq4/tema7-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq4-28", L28],
  ["fq4-29", L29],
  ["fq4-30", L30],
  ["fq4-31", L31],
  ["fq4-32", L32],
] as const;

describe("Física y Química 4.º ESO; 07 Cinemática", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    const slugs = ["posicion-velocidad-aceleracion", "mru-mrua", "caida-libre-tiro-vertical", "movimiento-circular-uniforme", "graficas-seguridad-vial"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq4`)).toBe(`fq4-${28 + i}`));
  });

  it("cálculos del tema", () => {
    expect(pathLength(3, 4)).toBe(7);
    expect(displacement(3, 4)).toBe(5);
    expect(timeA(200)).toBe(10);
    expect(posB(10)).toBe(200);
    expect(maxHeight(20)).toBe(20);
    expect(riseTime(20)).toBe(2);
    expect(omegaPi(4)).toBe(0.5);
    expect(speedPi(4)).toBe(1);
    expect(reactionDistance()).toBe(20);
    expect(brakingDistance()).toBe(40);
    expect(stoppingDistance()).toBe(60);
  });

  it("los retos del tema", () => {
    expect(checkWalk(3, 4).ok).toBe(true);
    expect(checkWalk(4, 3).ok).toBe(true);
    expect(checkWalk(6, 0).message).toMatch(/= 6 m/);
    expect(checkWalk(5, 2).message).toMatch(/≈ 5,39 m/);
    expect(checkMeeting(200).ok).toBe(true);
    expect(checkMeeting(100).message).toMatch(/5 s.*250 m/);
    expect(checkThrow(20).ok).toBe(true);
    expect(checkThrow(10).message).toMatch(/se queda corta/);
    expect(checkThrow(30).message).toMatch(/45 m/);
    expect(checkCarousel(4).ok).toBe(true);
    expect(checkCarousel(2).message).toMatch(/= 2π m\/s/);
    expect(checkCarousel(8).message).toMatch(/0,5π/);
    expect(checkObstacle(60).ok).toBe(true);
    expect(checkObstacle(50).message).toMatch(/choca/);
    expect(checkObstacle(80).message).toMatch(/mínima/);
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

  it("el punto B se mueve con el teclado en las dos direcciones", () => {
    openAt("fq4-28", 2);
    render(<L28 />);
    const b = () => screen.getByRole("button", { name: /^B: / });
    fireEvent.keyDown(b(), { key: "ArrowLeft" });
    fireEvent.keyDown(b(), { key: "ArrowLeft" });
    fireEvent.keyDown(b(), { key: "ArrowUp" });
    fireEvent.keyDown(b(), { key: "ArrowUp" });
    fireEvent.keyDown(b(), { key: "ArrowUp" });
    fireEvent.keyDown(b(), { key: "ArrowUp" });
    fireEvent.keyDown(b(), { key: "ArrowLeft" });
    expect(b()).toHaveAccessibleName("B: 3 m al este, 4 m al norte");
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("la bandera permite repetir el encuentro", () => {
    openAt("fq4-29", 2);
    render(<L29 />);
    const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    click("Bandera en 200 m");
    click("Comprobar construcción");
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
    click("Bandera en 150 m");
    click("Comprobar construcción");
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("false");
  });

  it("otro lanzamiento cambia la altura alcanzada", () => {
    openAt("fq4-30", 2);
    render(<L30 />);
    const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    click("Lanzar a 20 m/s");
    click("Comprobar construcción");
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
    click("Lanzar a 25 m/s");
    click("Comprobar construcción");
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("false");
  });

  it("el periodo ajusta la velocidad del asiento", () => {
    openAt("fq4-31", 2);
    render(<L31 />);
    fireEvent.click(screen.getByRole("button", { name: "Vuelta en 4 s" }));
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("el cono se puede colocar en el punto de detención", () => {
    openAt("fq4-32", 2);
    render(<L32 />);
    for (let i = 0; i < 3; i++) {
      fireEvent.keyDown(screen.getByRole("button", { name: /^Cono a / }), { key: "ArrowRight" });
    }
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("ninguna hoja de reto usa cuadros de texto", () => {
    for (const [id, Comp] of LESSONS) {
      openAt(id, 2);
      render(<Comp />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      cleanup();
    }
  });

  it("los PNG reutilizados de tema7 existen en public y pesan menos de 150 KB", () => {
    for (const src of Object.values(TEMA7_FQ4_READY_SRCS)) {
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

import fs from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L17, { checkBalloon, idealVolume, molesOf, volumeCN } from "@/components/lesson/notebook/fq4/L17MolGases";
import L18, { checkMagnesium, mgoFrom } from "@/components/lesson/notebook/fq4/L18Estequiometria";
import L19, { checkMixture, mix } from "@/components/lesson/notebook/fq4/L19Limitante";
import L20, { COMBUSTION, checkEthene } from "@/components/lesson/notebook/fq4/L20Combustion";
import L21, { checkTitration, medium } from "@/components/lesson/notebook/fq4/L21Neutralizacion";
import L22, { charges, checkSilver } from "@/components/lesson/notebook/fq4/L22Redox";
import { TEMA5_FQ4_READY_SRCS } from "@/components/lesson/notebook/fq4/tema5-sketches";
import { balanceStatus } from "@/components/lesson/notebook/interactivos/Reaccion";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq4-17", L17],
  ["fq4-18", L18],
  ["fq4-19", L19],
  ["fq4-20", L20],
  ["fq4-21", L21],
  ["fq4-22", L22],
] as const;

describe("Física y Química 4.º ESO; 05 Reacciones químicas", () => {
  it("las seis lecciones del tema abren su libreta", () => {
    const slugs = ["mol-masa-molar-gases", "estequiometria", "reactivo-limitante-rendimiento", "tipos-reacciones-combustion", "acidos-bases-neutralizacion", "oxidacion-reduccion"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq4`)).toBe(`fq4-${17 + i}`));
  });

  it("cálculos del tema", () => {
    expect(molesOf(16, 32)).toBe(0.5);
    expect(volumeCN(0.5)).toBe(11.2);
    expect(idealVolume(1, 300)).toBe(24.6);
    expect(mgoFrom(48)).toBe(80);
    expect(mix(6)).toEqual({ water: 6, leftH2: 0, leftO2: 0 });
    expect(mix(4)).toEqual({ water: 4, leftH2: 0, leftO2: 1 });
    expect(mix(8).leftH2).toBe(2);
    expect(balanceStatus(COMBUSTION, { C2H4: 1, O2: 3, CO2: 2, H2O: 2 }).balanced).toBe(true);
    expect(medium(20)).toBe("neutra");
    expect(medium(15)).toBe("acida");
    expect(medium(25)).toBe("basica");
    expect(charges(2)).toEqual({ left: 2, right: 2 });
  });

  it("los retos del tema", () => {
    expect(checkBalloon(2).ok).toBe(true);
    expect(checkBalloon(5).message).toMatch(/28 L.*1,25 mol.*40 g/);
    expect(checkMagnesium(48).ok).toBe(true);
    expect(checkMagnesium(24).message).toMatch(/1 mol.*40 g/);
    expect(checkMixture(6).ok).toBe(true);
    expect(checkMixture(2).message).toMatch(/H₂ es el limitante.*sobran 2 mol de O₂/);
    expect(checkMixture(8).message).toMatch(/limitante es el O₂.*sobran 2 mol de H₂/);
    expect(checkEthene({ C2H4: 1, O2: 3, CO2: 2, H2O: 2 }).ok).toBe(true);
    expect(checkEthene({ C2H4: 2, O2: 6, CO2: 4, H2O: 4 }).ok).toBe(false);
    expect(checkEthene({ C2H4: 1, O2: 1, CO2: 1, H2O: 1 }).message).toMatch(/C a la izquierda/);
    expect(checkTitration(20).ok).toBe(true);
    expect(checkTitration(10).message).toMatch(/amarillo/);
    expect(checkTitration(30).message).toMatch(/azul/);
    expect(checkSilver(2).ok).toBe(true);
    expect(checkSilver(1).message).toMatch(/sin dueño/);
    expect(checkSilver(3).message).toMatch(/\+3 a la izquierda/);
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

  it("permite corregir las cantidades en la bomba, la balanza y la mezcla", () => {
    const click = (name:string) => fireEvent.click(screen.getByRole("button", { name }));
    const verify = () => {
      click("Comprobar construcción");
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
      cleanup();
    };
    openAt("fq4-17", 2);
    render(<L17 />);
    for (let i=0;i<3;i++) click("Bombear oxígeno");
    click("Liberar una dosis");
    verify();
    openAt("fq4-18", 2);
    render(<L18 />);
    for (const n of [3,4,5]) click(`Pesar pieza ${n} de magnesio`);
    click("Retirar pieza 5");
    verify();
    openAt("fq4-19", 2);
    render(<L19 />);
    click("Añadir un mol de hidrógeno");
    expect(screen.getByText("50%")).toBeInTheDocument();
    for(let i=0;i<4;i++) click("Añadir un mol de hidrógeno");
    click("Retirar hidrógeno 7");
    verify();
  });

  it("el triángulo necesita las tres condiciones", () => {
    openAt("fq4-20", 0);
    render(<L20 />);
    for (const factor of ["Calor","Oxígeno","Combustible"]) {
      fireEvent.click(screen.getByRole("button", { name: "Quitar "+factor }));
      expect(screen.getByText("Sin llama")).toBeInTheDocument();
      fireEvent.click(screen.getByRole("button", { name: "Reponer "+factor }));
      expect(screen.queryByText("Sin llama")).toBeNull();
    }
  });

  it("la llave de la bureta permite volver a empezar y llegar al punto neutro", () => {
    openAt("fq4-21", 2);
    render(<L21 />);
    const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    click("Añadir 5 mL de NaOH");
    click("Reiniciar valoración");
    for (let i = 0; i < 4; i++) click("Añadir 5 mL de NaOH");
    click("Comprobar construcción");
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });

  it("se retiran los iones plata sobrantes", () => {
    openAt("fq4-22", 2);
    render(<L22 />);
    const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    click("Añadir ion plata 2");
    click("Añadir ion plata 3");
    click("Retirar ion plata 3");
    click("Comprobar construcción");
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });

  it("la combustión del eteno se ajusta pulsando el banco", () => {
    openAt("fq4-20", 2);
    render(<L20 />);
    const add = (label: string) => fireEvent.click(screen.getByRole("button", { name: `Añadir una molécula de ${label}` }));
    add("O₂");
    add("O₂");
    add("CO₂");
    add("H₂O");
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("los retos no usan cuadros de texto para teclear respuestas", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 2);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      cleanup();
      localStorage.clear();
    }
  });

  it("los PNG reutilizados existen en public/ y pesan menos de 150 KB", () => {
    for (const src of TEMA5_FQ4_READY_SRCS) {
      const filePath = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      expect(fs.existsSync(filePath), `Falta el PNG ${src}`).toBe(true);
      const { size } = fs.statSync(filePath);
      expect(size).toBeGreaterThan(0);
      expect(size).toBeLessThan(150 * 1024);
    }
  });

  it("las geometrías SVG de todas las hojas carecen de NaN o Infinity", () => {
    for (const [id, Lesson] of LESSONS) {
      for (let page = 0; page < 3; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        for (let k = 0; k < 6; k += 1) {
          for (const el of container.querySelectorAll("path, line, polygon, polyline")) {
            for (const attr of ["d", "x1", "y1", "x2", "y2", "points"]) {
              const v = el.getAttribute(attr);
              if (v !== null) {
                expect(v).not.toMatch(/NaN|Infinity/);
              }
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
});

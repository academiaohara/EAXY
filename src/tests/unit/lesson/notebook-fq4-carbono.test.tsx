import fs from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L23, { checkEthene } from "@/components/lesson/notebook/fq4/L23Carbono";
import L24, { chainFormula, chainName, checkButene } from "@/components/lesson/notebook/fq4/L24Hidrocarburos";
import L25, { checkEthanol, hasOH } from "@/components/lesson/notebook/fq4/L25Grupos";
import L26, { checkKerosene, vaporized } from "@/components/lesson/notebook/fq4/L26Petroleo";
import L27, { chainMass, checkChain } from "@/components/lesson/notebook/fq4/L27Polimeros";
import { TEMA6_FQ4_READY_SRCS } from "@/components/lesson/notebook/fq4/tema6-sketches";
import { template } from "@/components/lesson/notebook/interactivos/Moleculas";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq4-23", L23],
  ["fq4-24", L24],
  ["fq4-25", L25],
  ["fq4-26", L26],
  ["fq4-27", L27],
] as const;

const ETHENE = template(
  [["C", 0, 0], ["C", 40, 0], ["H", -30, -20], ["H", -30, 20], ["H", 70, -20], ["H", 70, 20]],
  [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]],
);
const ETHANE_LIKE = template(
  [["C", 0, 0], ["C", 40, 0], ["H", -30, -20], ["H", -30, 20], ["H", 70, -20], ["H", 70, 20]],
  [[0, 1, 1], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]],
);
// Etanol: C0–C1–O2–H3, con H en los carbonos.
const ETHANOL = template(
  [["C", 0, 0], ["C", 40, 0], ["O", 80, 0], ["H", 110, 0], ["H", -30, 0], ["H", 0, -30], ["H", 0, 30], ["H", 40, -30], ["H", 40, 30]],
  [[0, 1, 1], [1, 2, 1], [2, 3, 1], [0, 4, 1], [0, 5, 1], [0, 6, 1], [1, 7, 1], [1, 8, 1]],
);
// Dimetiléter: C0–O1–C2.
const ETHER = template(
  [["C", 0, 0], ["O", 40, 0], ["C", 80, 0], ["H", -30, 0], ["H", 0, -30], ["H", 0, 30], ["H", 110, 0], ["H", 80, -30], ["H", 80, 30]],
  [[0, 1, 1], [1, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1], [2, 6, 1], [2, 7, 1], [2, 8, 1]],
);

describe("Física y Química 4.º ESO; 06 Química del carbono", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    const slugs = ["el-carbono-y-sus-enlaces", "hidrocarburos", "grupos-funcionales", "combustibles-fosiles-petroleo", "polimeros-biomoleculas"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq4`)).toBe(`fq4-${23 + i}`));
  });

  it("cálculos del tema", () => {
    expect(chainName(4, 2)).toBe("but-2-eno");
    expect(chainName(4, 3)).toBe("but-1-eno");
    expect(chainName(3, 1)).toBe("propeno");
    expect(chainName(1, 0)).toBe("metano");
    expect(chainFormula(4, 2)).toBe("C₄H₈");
    expect(chainFormula(1, 0)).toBe("CH₄");
    expect(hasOH(ETHANOL)).toBe(true);
    expect(hasOH(ETHER)).toBe(false);
    expect(vaporized(200)).toEqual(["gases", "gasolina", "queroseno"]);
    expect(chainMass(10)).toBe(280);
  });

  it("los retos del tema", () => {
    expect(checkEthene(ETHENE).ok).toBe(true);
    expect(checkEthene(ETHANE_LIKE).message).toMatch(/falta 1 enlace/);
    expect(checkButene(4, 2).ok).toBe(true);
    expect(checkButene(4, 1).message).toMatch(/but-1-eno/);
    expect(checkButene(4, 0).message).toMatch(/butano/);
    expect(checkButene(5, 2).message).toMatch(/4 carbonos/);
    expect(checkEthanol(ETHANOL).ok).toBe(true);
    expect(checkEthanol(ETHER).message).toMatch(/dimetiléter/);
    expect(checkKerosene(200).ok).toBe(true);
    expect(checkKerosene(150).message).toMatch(/aún no hierve/);
    expect(checkKerosene(250).message).toMatch(/gasóleo/);
    expect(checkChain(10).ok).toBe(true);
    expect(checkChain(3).message).toMatch(/84 u/);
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

  it("se puede duplicar y retirar un enlace directamente en la cadena", () => {
    openAt("fq4-24", 2);
    render(<L24 />);
    const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    click("Añadir carbono");
    click("Enlace 2 con 3");
    click("Comprobar construcción");
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
    click("Enlace 2 con 3");
    click("Comprobar construcción");
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
  });

  it("el eteno se construye pulsando en la mesa", () => {
    openAt("fq4-23", 2);
    render(<L23 />);
    const put = (el: string) => fireEvent.click(screen.getByRole("button", { name: `Poner un átomo de ${el} en la mesa` }));
    ["C", "C", "H", "H", "H", "H"].forEach(put);
    const atoms = () => screen.getAllByRole("button", { name: /^Átomo de/ });
    const join = (a: number, b: number) => {
      fireEvent.click(atoms()[a]);
      fireEvent.click(atoms()[b]);
    };
    join(0, 1);
    join(0, 1);
    join(0, 2);
    join(0, 3);
    join(1, 4);
    join(1, 5);
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("cada quemador se puede apagar por separado", () => {
    openAt("fq4-26", 2);
    render(<L26 />);
    const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    click("Quemador 8 · encender");
    click("Quemador 5 · encender");
    click("Comprobar construcción");
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
    click("Quemador 8 · apagar");
    click("Comprobar construcción");
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("false");
  });

  it("se pueden combinar unidades y cortar el último eslabón", () => {
    openAt("fq4-27", 2);
    render(<L27 />);
    const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    click("Incorporar 3 de etileno");
    click("Incorporar 3 de etileno");
    click("Incorporar 1 de etileno");
    click("Comprobar construcción");
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
    click("Cortar un eslabón");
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

  it("los PNG reutilizados de tema6 existen en public y pesan menos de 150 KB", () => {
    for (const src of Object.values(TEMA6_FQ4_READY_SRCS)) {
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

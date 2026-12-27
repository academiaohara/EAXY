import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L66, { checkEmail } from "@/components/lesson/notebook/tec1/L66Comunicacion";
import L67, { checkPlate, margin } from "@/components/lesson/notebook/tec1/L67Cad2d";
import L68, { checkPiece, mass, volume } from "@/components/lesson/notebook/tec1/L68Cad3d";
import L69, { capacity, checkSlide } from "@/components/lesson/notebook/tec1/L69Documentar";
import L70, { boundary, checkClassifier } from "@/components/lesson/notebook/tec1/L70AppsIa";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas]. */
const LESSONS = [
  ["tec1-66", L66, 3],
  ["tec1-67", L67, 3],
  ["tec1-68", L68, 4],
  ["tec1-69", L69, 4],
  ["tec1-70", L70, 4],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp | string) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Tecnología 1.º ESO; 10 Comunicación y difusión de ideas", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("comunicacion-tecnica-netiqueta")).toBe("tec1-66");
    expect(notebookTopicForLesson("cad-2d-iniciacion")).toBe("tec1-67");
    expect(notebookTopicForLesson("cad-3d-extrusion")).toBe("tec1-68");
    expect(notebookTopicForLesson("documentacion-multimedia-difusion")).toBe("tec1-69");
    expect(notebookTopicForLesson("aplicaciones-inteligencia-artificial")).toBe("tec1-70");
  });

  it("cálculos del tema", () => {
    expect(margin(5, 3, 25)).toBe(10);
    expect(margin(3, 2, 15)).toBe(27.5);
    expect(volume(4, 10)).toBe(160);
    expect(mass(4, 10, 1)).toBe(432);
    expect(mass(3, 6, 0)).toBe(66.96);
    expect(capacity(28)).toBe(32);
    expect(capacity(32)).toBe(28);
    expect(boundary(Array(8).fill(true)).at).toBe(11.25);
    expect(boundary([false, false, true, true, true, false, false, false]).at).toBe(10);
  });

  it("los retos del tema", () => {
    expect(checkEmail([2, 2, 2]).ok).toBe(true);
    expect(checkEmail([1, 2, 2]).message).toMatch(/^Asunto: «ayuda»/);
    expect(checkEmail([2, 2, 1]).message).toMatch(/no se puede responder/);
    expect(checkPlate(5, 3, 25).ok).toBe(true);
    expect(checkPlate(5, 3, 20).message).toMatch(/se pueden separar más: .* 15 mm/);
    expect(checkPlate(5, 3, 30).message).toMatch(/a 0 mm del borde/);
    expect(checkPlate(3, 2, 25).message).toMatch(/3 · 2 = 6 agujeros/);
    expect(checkPiece(4, 10, 1).ok).toBe(true);
    expect(checkPiece(4, 10, 0).message).toMatch(/= 198,4 g de PLA: le faltan 233,6 g/);
    expect(checkPiece(5, 12, 1).message).toMatch(/le sobran/);
    expect(checkSlide(28, 1, 2).ok).toBe(true);
    expect(checkSlide(24, 1, 2).message).toMatch(/al menos 28 pt/);
    expect(checkSlide(32, 1, 2).message).toMatch(/caben 28 palabras y el texto tiene 30/);
    expect(checkSlide(28, 0, 2).message).toMatch(/tiene 150/);
    expect(checkSlide(28, 1, 1).message).toMatch(/gris medio/);
    expect(checkClassifier([true, true, true, false, false, false, false, false]).message).toMatch(/lo llama todo manzana/);
    expect(checkClassifier(Array(8).fill(true)).message).toMatch(/frontera en 11,25 cm: el plátano de 11 cm sale como manzana/);
    expect(checkClassifier([false, false, false, true, true, false, false, false]).ok).toBe(true);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      for (let page = 0; page < pages; page += 1) {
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
    for (const [id, Lesson, pages] of LESSONS) {
      openAt(id, pages - 1);
      render(<Lesson />);
      expect(check()).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });

  it("los retos se resuelven con el teclado", () => {
    openAt("tec1-66", 2);
    render(<L66 />);
    for (const name of [/^asunto: /, /^saludo: /, /^pregunta: /]) press(control(name), "Enter", 2);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-67", 2);
    render(<L67 />);
    press(control(/^columnas: /), "ArrowRight", 2);
    press(control(/^filas: /), "ArrowRight", 1);
    press(control(/^paso: /), "ArrowRight", 2);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-68", 3);
    render(<L68 />);
    press(control(/^material: /), "Enter");
    press(control(/^lado: /), "ArrowRight", 1);
    press(control(/^altura: /), "ArrowRight", 4);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-69", 3);
    render(<L69 />);
    press(control(/^texto: /), "Enter");
    press(control(/^color: /), "Enter", 2);
    press(control(/^letra: /), "ArrowRight", 3);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-70", 3);
    render(<L70 />);
    for (const name of [/^manzana de 6 cm/, /^manzana de 7 cm/, /^manzana de 10 cm/, /^plátano de 11 cm/]) press(control(name), "Enter");
    expect(check()).toBe("true");
  });

  it("ningún reto usa campos de texto (solo manipulación del dibujo)", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      openAt(id, pages - 1);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox").length).toBe(0);
      cleanup();
      localStorage.clear();
    }
  });

  it("exploraciones interactivas en hojas de explicación", () => {
    openAt("tec1-66", 1);
    render(<L66 />);
    const shoutBtn = control("Simular tono en mayúsculas");
    expect(shoutBtn.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(shoutBtn);
    expect(shoutBtn.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText("se lee como un grito")).toBeTruthy();
    cleanup();
    localStorage.clear();

    openAt("tec1-67", 1);
    render(<L67 />);
    fireEvent.click(screen.getByRole("button", { name: "Paso siguiente" }));
    const dimLayerBtn = control("Capa cotas");
    expect(dimLayerBtn.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(dimLayerBtn);
    expect(dimLayerBtn.getAttribute("aria-pressed")).toBe("false");
    cleanup();
    localStorage.clear();

    openAt("tec1-69", 2);
    render(<L69 />);
    fireEvent.click(screen.getByRole("button", { name: "Paso siguiente" }));
    const readerBtn = control("Simular lector de pantalla");
    expect(readerBtn.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(readerBtn);
    expect(readerBtn.getAttribute("aria-pressed")).toBe("true");
    cleanup();
    localStorage.clear();

    openAt("tec1-70", 0);
    render(<L70 />);
    expect(screen.getByText("0")).toBeTruthy();
    fireEvent.click(control("Probar botón de la app"));
    expect(screen.getByText("1")).toBeTruthy();
  });

  it("todos los controles interactivos de los retos bloquean la navegación del lector", () => {
    const controlsByLesson: Array<[string, (typeof LESSONS)[number][1], number, Array<RegExp | string>]> = [
      ["tec1-66", L66, 2, [/^asunto: /, /^saludo: /, /^pregunta: /]],
      ["tec1-67", L67, 2, [/^columnas: /, /^filas: /, /^paso: /]],
      ["tec1-68", L68, 3, [/^material: /, /^lado: /, /^altura: /]],
      ["tec1-69", L69, 3, [/^texto: /, /^color: /, /^letra: /]],
      ["tec1-70", L70, 3, [/^manzana de 6 cm/, /^plátano de 11 cm/]],
    ];
    for (const [id, Lesson, page, patterns] of controlsByLesson) {
      openAt(id, page);
      render(<Lesson />);
      for (const pat of patterns) {
        expect(control(pat).getAttribute("data-notebook-interactive")).toBe("true");
      }
      cleanup();
      localStorage.clear();
    }
  });

  it("ningún trazado SVG contiene NaN o Infinity", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      for (let page = 0; page < pages; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        for (let k = 0; k < 6; k += 1) {
          container.querySelectorAll("path").forEach((el) => {
            const d = el.getAttribute("d") ?? "";
            expect(d).not.toMatch(/NaN|Infinity/);
          });
          container.querySelectorAll("polygon").forEach((el) => {
            const pts = el.getAttribute("points") ?? "";
            expect(pts).not.toMatch(/NaN|Infinity/);
          });
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        cleanup();
      }
    }
  });
});

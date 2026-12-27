import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L59, { checkLayers } from "@/components/lesson/notebook/tec1/L59Dispositivos";
import L60, { checkUsb, used } from "@/components/lesson/notebook/tec1/L60Almacenamiento";
import L61, { checkDownload, seconds } from "@/components/lesson/notebook/tec1/L61Comunicacion";
import L62, { checkSearch, shown } from "@/components/lesson/notebook/tec1/L62Busqueda";
import L63, { YEAR, alphabet, checkPassword, crackSeconds, describe as describeTime } from "@/components/lesson/notebook/tec1/L63Contrasenas";
import L64 from "@/components/lesson/notebook/tec1/L64Seguridad";
import L65, { checkLicense, license } from "@/components/lesson/notebook/tec1/L65Bienestar";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas]. */
const LESSONS = [
  ["tec1-59", L59, 3],
  ["tec1-60", L60, 4],
  ["tec1-61", L61, 3],
  ["tec1-62", L62, 3],
  ["tec1-63", L63, 3],
  ["tec1-64", L64, 3],
  ["tec1-65", L65, 4],
] as const;
const EXPLAIN_ONLY = [LESSONS[5]];
const WITH_RETO = LESSONS.filter((l) => l !== LESSONS[5]);

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp | string) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Tecnología 1.º ESO; 09 Digitalización del entorno personal", () => {
  it("las siete lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("dispositivos-hardware-software")).toBe("tec1-59");
    expect(notebookTopicForLesson("sistema-operativo-almacenamiento-copias")).toBe("tec1-60");
    expect(notebookTopicForLesson("comunicacion-digital-transmision-datos")).toBe("tec1-61");
    expect(notebookTopicForLesson("busqueda-informacion-fuentes-fiables")).toBe("tec1-62");
    expect(notebookTopicForLesson("cuentas-contrasenas-datos-personales")).toBe("tec1-63");
    expect(notebookTopicForLesson("seguridad-red-amenazas-proteccion")).toBe("tec1-64");
    expect(notebookTopicForLesson("bienestar-digital-propiedad-intelectual")).toBe("tec1-65");
  });

  it("cálculos del tema", () => {
    expect(used(50)).toBe(8000);
    expect(seconds(600, 100)).toBe(48);
    expect(seconds(100, 80)).toBe(10);
    expect(shown([true, true, true]).map((r) => r.title)).toEqual(["Informe: la energía solar en España", "Apuntes de energía solar fotovoltaica"]);
    expect(shown([true, true, false])).toHaveLength(3);
    expect(alphabet([true, true, true, true])).toBe(94);
    expect(crackSeconds([true, false, false, false], 12)).toBeGreaterThan(YEAR);
    expect(crackSeconds([true, false, false, false], 11)).toBeLessThan(YEAR);
    expect(describeTime(26 ** 6 / 1e9)).toBe("≈\u00A00,3 s");
    expect(describeTime(3600)).toBe("=\u00A01 hora");
    expect(describeTime(3 * YEAR)).toBe("=\u00A03 años");
    expect(license(false, 1)).toBe("CC BY-NC-SA");
    expect(license(true, 2)).toBe("CC BY-ND");
  });

  it("los retos del tema", () => {
    expect(checkLayers([0, 1, 2]).ok).toBe(true);
    expect(checkLayers([1, 2, 0]).message).toMatch(/Abajo está aplicaciones/);
    expect(checkLayers([1, 0, 2]).message).toMatch(/sistema operativo/);
    expect(checkUsb(50).ok).toBe(true);
    expect(checkUsb(60).message).toMatch(/No\scabe:\s.*\s=\s9000\sMB/);
    expect(checkUsb(10).message).toMatch(/quedan 4000 MB libres/);
    expect(checkDownload(3).ok).toBe(true);
    expect(checkDownload(2).message).toMatch(/600\s·\s8\s÷\s50\s=\s96\ss,\smás\sde\sun\sminuto/);
    expect(checkDownload(4).message).toMatch(/hay una conexión más lenta/);
    expect(checkSearch([true, true, true]).ok).toBe(true);
    expect(checkSearch([true, true, false]).message).toMatch(/«Blog: mi casa con energía solar» no es un documento PDF/);
    expect(checkSearch([false, true, true]).message).toMatch(/no habla de «energía solar»/);
    expect(checkSearch([true, false, true]).message).toMatch(/es publicidad/);
    expect(checkPassword([true, false, false, false], 12).ok).toBe(true);
    expect(checkPassword([true, false, false, false], 6).message).toMatch(/26 elevado a 6 .* Menos de un año/);
    expect(checkLicense(false, 1).ok).toBe(true);
    expect(checkLicense(true, 1).message).toMatch(/ganar dinero/);
    expect(checkLicense(false, 0).message).toMatch(/no obliga a compartir/);
    expect(checkLicense(false, 2).message).toMatch(/prohíbe modificarla/);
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

  it("las lecciones de explicación no llevan reto", () => {
    for (const [id, Lesson, pages] of EXPLAIN_ONLY) {
      for (let page = 0; page < pages; page += 1) {
        openAt(id, page);
        render(<Lesson />);
        expect(screen.queryByRole("button", { name: "Comprobar construcción" })).toBeNull();
        cleanup();
      }
    }
  });

  it("ningún reto se aprueba sin mover el dibujo", () => {
    for (const [id, Lesson, pages] of WITH_RETO) {
      openAt(id, pages - 1);
      render(<Lesson />);
      expect(check()).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });

  it("los retos se resuelven con el teclado", () => {
    openAt("tec1-59", 2);
    render(<L59 />);
    press(control(/^capa 3: /), "Enter");
    press(control(/^capa 2: /), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-60", 3);
    render(<L60 />);
    press(control(/^vídeo: /), "ArrowRight", 8);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-61", 2);
    render(<L61 />);
    press(control(/^conexión: /), "Enter", 3);
    expect(control("conexión: fibra básica, 100 Mb/s")).toBeTruthy();
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-62", 2);
    render(<L62 />);
    for (const name of [/^frase exacta: /, /^excluir oferta: /, /^solo PDF: /]) press(control(name), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-63", 2);
    render(<L63 />);
    press(control(/^longitud: /), "ArrowRight", 6);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-65", 3);
    render(<L65 />);
    press(control(/^uso comercial: /), "Enter");
    press(control(/^modificar: /), "Enter");
    expect(check()).toBe("true");
  });

  it("ninguna página de reto contiene campos textbox", () => {
    for (const [id, Lesson, pages] of WITH_RETO) {
      openAt(id, pages - 1);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      cleanup();
    }
  });

  it("las exploraciones interactivas de L59 y L64 responden y actualizan su estado", () => {
    openAt("tec1-59", 1);
    render(<L59 />);
    fireEvent.click(screen.getByRole("button", { name: "Ir al paso 2" }));
    const ramBtn = screen.getByRole("button", { name: "Simular corte de corriente en RAM y disco" });
    expect(ramBtn.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(ramBtn);
    expect(ramBtn.getAttribute("aria-pressed")).toBe("false");
    expect(screen.getByText("RAM: trabajo activo")).toBeTruthy();
    cleanup();

    openAt("tec1-64", 1);
    render(<L64 />);
    fireEvent.click(screen.getByRole("button", { name: "Ir al paso 3" }));
    const linkBtn = screen.getByRole("button", { name: "Mostrar u ocultar el enlace real al pasar el ratón" });
    expect(linkBtn.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(linkBtn);
    expect(linkBtn.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText(/roba-claves\.top/)).toBeTruthy();
  });

  it("ningún path ni polygon del Tema 09 contiene NaN ni Infinity", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      for (let page = 0; page < pages; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        for (const el of container.querySelectorAll("path, polygon")) {
          const d = el.getAttribute("d") ?? "";
          const points = el.getAttribute("points") ?? "";
          expect(`${d} ${points}`).not.toMatch(/NaN|Infinity/);
        }
        cleanup();
      }
    }
  });
});

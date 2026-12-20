import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L28, { checkLevel, intensityFromLevel, levelAt } from "@/components/lesson/notebook/fis2b/L28NivelSonoro";
import L29, { checkTimbre, composite } from "@/components/lesson/notebook/fis2b/L29Timbre";
import L30, { checkDoppler, heard } from "@/components/lesson/notebook/fis2b/L30Doppler";
import L31 from "@/components/lesson/notebook/fis2b/L31AplicacionesSonido";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { getInteractiveLessonContext } from "@/content";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fis2b-28", L28, 3],
  ["fis2b-29", L29, 3],
  ["fis2b-30", L30, 3],
  ["fis2b-31", L31, 2],
] as const;

const SLUGS = ["intensidad-nivel-sonoro-f2b", "tono-timbre-f2b", "efecto-doppler-f2b", "aplicaciones-contaminacion-acustica-f2b"];

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Física 2.º Bachillerato; 6 El sonido", () => {
  it("las cuatro lecciones están en el curso y abren su libreta", () => {
    SLUGS.forEach((slug, i) => {
      expect(notebookTopicForLesson(slug)).toBe(LESSONS[i][0]);
      const context = getInteractiveLessonContext(slug);
      expect(context?.course.slug).toBe("fisica-2-bachillerato");
      expect(context?.module.slug).toBe("el-sonido");
    });
  });

  it("cálculos del tema", () => {
    expect(levelAt(1)).toBe(80);
    expect(levelAt(10)).toBe(60);
    expect(intensityFromLevel(60)).toBeCloseTo(1e-6, 12);
    expect(composite(0.5, 0.25, Math.PI / 2)).toBeCloseTo(0.75, 9);
    expect(heard(0, 1)).toBe(640);
    expect(heard(20, 1)).toBe(680);
    expect(heard(20, -1)).toBeCloseTo(604.444, 3);
  });

  it("los retos del tema", () => {
    expect(checkLevel(10).ok).toBe(true);
    expect(checkLevel(5).message).toMatch(/aléjate/);
    expect(checkLevel(15).message).toMatch(/acércate/);
    expect(checkTimbre(0.5, 0.25).ok).toBe(true);
    expect(checkTimbre(0.25, 0.25).message).toMatch(/2\.º armónico pesa poco/);
    expect(checkTimbre(0.5, 0.75).message).toMatch(/3\.º armónico pesa demasiado/);
    expect(checkDoppler(20, 1).ok).toBe(true);
    expect(checkDoppler(20, -1).message).toMatch(/acercarse/);
    expect(checkDoppler(10, 1).message).toMatch(/más deprisa/);
    expect(checkDoppler(30, 1).message).toMatch(/más despacio/);
    expect(checkDoppler(0, 1).message).toMatch(/640 Hz/);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson, sheets] of LESSONS) {
      for (let page = 0; page < sheets; page += 1) {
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

  it("ningún reto se aprueba sin mover el dibujo y la lección de aplicaciones no lleva reto", () => {
    for (const [id, Lesson] of LESSONS.slice(0, 3)) {
      openAt(id, 2);
      render(<Lesson />);
      expect(check()).toBe("false");
      cleanup();
      localStorage.clear();
    }
    openAt("fis2b-31", 1);
    render(<L31 />);
    expect(screen.queryByRole("button", { name: "Comprobar construcción" })).toBeNull();
  });

  it("nivel sonoro: alejarse hasta 10 m", () => {
    openAt("fis2b-28", 2);
    render(<L28 />);
    press(control(/^distancia: /), "ArrowRight", 9);
    expect(check()).toBe("true");
  });

  it("timbre: sumar los armónicos 2 y 3", () => {
    openAt("fis2b-29", 2);
    render(<L29 />);
    press(control(/^2\.º armónico: /), "ArrowRight", 2);
    expect(check()).toBe("false");
    press(control(/^3\.º armónico: /), "ArrowRight", 1);
    expect(check()).toBe("true");
  });

  it("Doppler: sentido y velocidad", () => {
    openAt("fis2b-30", 2);
    render(<L30 />);
    press(control(/^velocidad: /), "ArrowRight", 4);
    expect(check()).toBe("false");
    press(control(/^sentido: /), "Enter");
    expect(control(/^sentido: /)).toHaveAccessibleName("sentido: se acerca");
    expect(check()).toBe("true");
  });
});

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L47, { checkSystemSpecs } from "@/components/lesson/notebook/tec2/L47HardwareSoftware";
import L48, { checkFilePaths } from "@/components/lesson/notebook/tec2/L48ArchivosRutas";
import L49, { checkSpreadsheet } from "@/components/lesson/notebook/tec2/L49HojaCalculo";
import L50, { checkMediaConfig } from "@/components/lesson/notebook/tec2/L50BusquedaContenidos";
import L51, { checkBackupPlan } from "@/components/lesson/notebook/tec2/L51NubeCopias";
import L52, { checkDigitalShield } from "@/components/lesson/notebook/tec2/L52SeguridadPrivacidad";
import L53, { annualCo2, checkLifecyclePlan } from "@/components/lesson/notebook/tec2/L53CicloVida";
import L54, { checkEfficiencyPlan } from "@/components/lesson/notebook/tec2/L54EficienciaEtiqueta";
import L55, { checkCircularPlan } from "@/components/lesson/notebook/tec2/L55EconomiaCircular";
import L56, { checkUniversalAccess, rampSlopePct } from "@/components/lesson/notebook/tec2/L56DisenoUniversal";
import L57, { checkDigitalResponsibility } from "@/components/lesson/notebook/tec2/L57ResponsabilidadHuella";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["tec2-47", L47, 4],
  ["tec2-48", L48, 4],
  ["tec2-49", L49, 4],
  ["tec2-50", L50, 4],
  ["tec2-51", L51, 4],
  ["tec2-52", L52, 4],
  ["tec2-53", L53, 4],
  ["tec2-54", L54, 4],
  ["tec2-55", L55, 4],
  ["tec2-56", L56, 4],
  ["tec2-57", L57, 4],
] as const;

const control = (name: RegExp | string) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Tecnología 2.º ESO; 07 Digitalización y 08 Tecnología sostenible", () => {
  it("las once lecciones están registradas y abren su libreta", () => {
    expect(notebookTopicForLesson("hardware-software-recursos-2eso")).toBe("tec2-47");
    expect(notebookTopicForLesson("archivos-carpetas-rutas-2eso")).toBe("tec2-48");
    expect(notebookTopicForLesson("hoja-calculo-formulas-2eso")).toBe("tec2-49");
    expect(notebookTopicForLesson("busqueda-creacion-contenidos-2eso")).toBe("tec2-50");
    expect(notebookTopicForLesson("nube-almacenamiento-copias-2eso")).toBe("tec2-51");
    expect(notebookTopicForLesson("seguridad-privacidad-bienestar-2eso")).toBe("tec2-52");
    expect(notebookTopicForLesson("ciclo-vida-producto-impacto-2eso")).toBe("tec2-53");
    expect(notebookTopicForLesson("eficiencia-energetica-etiqueta-2eso")).toBe("tec2-54");
    expect(notebookTopicForLesson("fabricacion-reciclaje-economia-circular-2eso")).toBe("tec2-55");
    expect(notebookTopicForLesson("diseno-accesible-universal-2eso")).toBe("tec2-56");
    expect(notebookTopicForLesson("responsabilidad-tecnologica-huella-digital-2eso")).toBe("tec2-57");
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
  });

  it("cálculos y retos de ambos temas", () => {
    expect(annualCo2(1)).toBe(15);
    expect(rampSlopePct(1)).toBe(7.5);

    expect(checkSystemSpecs(1, true, true).ok).toBe(true);
    expect(checkFilePaths(2, 1, true).ok).toBe(true);
    expect(checkSpreadsheet(2, 1, true).ok).toBe(true);
    expect(checkMediaConfig(1, 1, true).ok).toBe(true);
    expect(checkBackupPlan(true, true, 1).ok).toBe(true);
    expect(checkDigitalShield(true, true, true, 1).ok).toBe(true);
    expect(checkLifecyclePlan(1, true, true).ok).toBe(true);
    expect(checkLifecyclePlan(2, true, true).ok).toBe(true);
    expect(checkEfficiencyPlan(true, true, 1).ok).toBe(true);
    expect(checkCircularPlan(2, 1, true).ok).toBe(true);
    expect(checkUniversalAccess(1, true, true).ok).toBe(true);
    expect(checkUniversalAccess(2, true, true).ok).toBe(true);
    expect(checkDigitalResponsibility(1, true, true).ok).toBe(true);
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

  it("ningún reto se aprueba sin mover el dibujo, ni usa textbox, ni genera NaN en SVG", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      openAt(id, pages - 1);
      const { container } = render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      for (const el of container.querySelectorAll("svg *")) {
        for (const attr of Array.from(el.attributes)) {
          expect(attr.value).not.toMatch(/NaN|Infinity/);
        }
      }
      expect(check()).toBe("false");
      cleanup();
    }
  });

  it("cada reto se resuelve manipulando sus controles SVG interactivos", () => {
    openAt("tec2-47", 3);
    render(<L47 />);
    fireEvent.click(control(/Cambiar equivalencia en MB/));
    fireEvent.click(control(/Cambiar comportamiento de la memoria RAM/));
    fireEvent.click(control(/Cambiar clasificación del sistema operativo/));
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-48", 3);
    render(<L48 />);
    fireEvent.click(control(/Cambiar ruta relativa/));
    fireEvent.click(control(/Cambiar ruta relativa/));
    fireEvent.click(control(/Cambiar estilo de nombre/));
    fireEvent.click(control(/Cambiar forma de cambiar formato/));
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-49", 3);
    render(<L49 />);
    fireEvent.click(control(/Cambiar fórmula de suma/));
    fireEvent.click(control(/Cambiar fórmula de suma/));
    fireEvent.click(control(/Cambiar referencia de IVA/));
    fireEvent.click(control(/Añadir o quitar el signo igual/));
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-50", 3);
    render(<L50 />);
    fireEvent.click(control(/Cambiar formato del logotipo/));
    fireEvent.click(control(/Cambiar tamaño JPEG/));
    fireEvent.click(control(/Cambiar tipo de compresión de PNG/));
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-51", 3);
    render(<L51 />);
    fireEvent.click(control(/Activar regla 3-2-1/));
    fireEvent.click(control(/Cambiar comportamiento de sincronización/));
    fireEvent.click(control(/Cambiar conversión de 20 Mbps/));
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-52", 3);
    render(<L52 />);
    fireEvent.click(control(/Activar o desactivar verificación/));
    fireEvent.click(control(/Cambiar política de contraseñas/));
    fireEvent.click(control(/Cambiar respuesta ante correo/));
    fireEvent.click(control(/Cambiar horas de ocio/));
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-53", 3);
    render(<L53 />);
    fireEvent.click(control(/Cambiar años de uso/));
    fireEvent.click(control(/Cambiar decisión ante batería/));
    fireEvent.click(control(/Cambiar destino al final/));
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-54", 3);
    render(<L54 />);
    fireEvent.click(control(/Cambiar clase energética/));
    fireEvent.click(control(/Cambiar clasificación de LED/));
    fireEvent.click(control(/Cambiar ahorro anual/));
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-55", 3);
    render(<L55 />);
    fireEvent.click(control(/Cambiar primera prioridad 3R/));
    fireEvent.click(control(/Cambiar primera prioridad 3R/));
    fireEvent.click(control(/Cambiar porcentaje bien gestionado/));
    fireEvent.click(control(/Cambiar enfoque de diseño/));
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-56", 3);
    render(<L56 />);
    fireEvent.click(control(/Cambiar longitud de rampa/));
    fireEvent.click(control(/Cambiar tipo de entrada/));
    fireEvent.click(control(/Cambiar modalidad de señalización/));
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-57", 3);
    render(<L57 />);
    fireEvent.click(control(/Cambiar energía de 180 GB/));
    fireEvent.click(control(/Cambiar destino de residuo electrónico/));
    fireEvent.click(control(/Cambiar hábito de consumo de vídeo/));
    expect(check()).toBe("true");
    cleanup();
  });
});

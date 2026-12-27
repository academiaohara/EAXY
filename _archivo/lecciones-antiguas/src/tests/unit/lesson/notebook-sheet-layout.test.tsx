import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Notebook } from "@/components/lesson/notebook/notebook";
import {
  LAYOUT_STORAGE_KEY,
  clampBox,
  readLayoutState,
  writeLayout,
} from "@/components/lesson/notebook/sheet-layout";

/* jsdom no calcula posiciones: la hoja mide 1000 × 600. */
function rectFor(el: Element): DOMRect {
  const width = el.classList.contains("nb-sheet") ? 1000 : 0;
  const height = el.classList.contains("nb-sheet") ? 600 : 0;
  return { left: 0, top: 0, width, height, right: width, bottom: height, x: 0, y: 0 } as DOMRect;
}

function Lesson() {
  return (
    <Notebook
      lessonId="disposicion"
      title="Prueba"
      level="Bach"
      pages={["Dos columnas", "Cómo se calcula"]}
      onReset={() => {}}
    >
      {(page) =>
        page === 0 ? (
          <div className="nb-columns">
            <div>Texto</div>
            <div>Dibujo</div>
          </div>
        ) : (
          <div className="nb-columns">
            <div>Texto</div>
            <ol className="nb-worked">
              <li>Paso</li>
            </ol>
          </div>
        )
      }
    </Notebook>
  );
}

const settle = () => act(() => new Promise((resolve) => setTimeout(resolve, 300)));
const sheet = () => document.querySelector<HTMLElement>(".nb-sheet")!;

beforeEach(() => {
  localStorage.clear();
  writeLayout("normal");
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
    return rectFor(this);
  });
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("disposición de la hoja de la libreta", () => {
  it("pone los botones en una hoja de texto + dibujo, con «normal» marcado", async () => {
    render(<Lesson />);
    await settle();
    expect(screen.getByTestId("notebook-layouts")).toBeInTheDocument();
    expect(screen.getByTestId("notebook-layout-normal")).toHaveAttribute("aria-pressed", "true");
    expect(sheet()).not.toHaveAttribute("data-layout");
  });

  it("elegir una disposición la aplica a la hoja y la guarda para todas las libretas", async () => {
    render(<Lesson />);
    await settle();
    fireEvent.click(screen.getByTestId("notebook-layout-solo-texto"));
    expect(sheet()).toHaveAttribute("data-layout", "solo-texto");
    expect(localStorage.getItem(LAYOUT_STORAGE_KEY)).toBe("solo-texto");
    expect(screen.getByTestId("notebook-layout-solo-texto")).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByTestId("notebook-layout-normal"));
    expect(sheet()).not.toHaveAttribute("data-layout");
    expect(localStorage.getItem(LAYOUT_STORAGE_KEY)).toBeNull();
  });

  it("la disposición guardada vale en las demás hojas, y en «Cómo se calcula» no hay botones", async () => {
    localStorage.setItem(LAYOUT_STORAGE_KEY, "texto");
    render(<Lesson />);
    await settle();
    expect(sheet()).toHaveAttribute("data-layout", "texto");
    fireEvent.keyDown(window, { key: "ArrowRight" });
    await settle();
    expect(sheet()).toHaveAttribute("aria-label", "Hoja 2: Cómo se calcula");
    expect(sheet()).toHaveAttribute("data-layout", "texto");
    expect(screen.queryByTestId("notebook-layouts")).toBeNull();
  });

  it("en ventana flotante el dibujo se coloca dentro de la hoja, se mueve, se minimiza y se devuelve", async () => {
    render(<Lesson />);
    await settle();
    fireEvent.click(screen.getByTestId("notebook-layout-flotante"));
    expect(sheet()).toHaveAttribute("data-layout", "flotante");
    const x = parseFloat(sheet().style.getPropertyValue("--nb-fx"));
    const w = parseFloat(sheet().style.getPropertyValue("--nb-fw"));
    expect(w).toBeCloseTo(460);
    expect(x + w).toBeLessThanOrEqual(1000);

    const bar = screen.getByTestId("notebook-float-bar");
    // jsdom no siempre trae PointerEvent: un MouseEvent con el tipo y el `pointerId` que lee la barra.
    const pointer = (type: string, clientX: number, clientY: number) => {
      const event = new MouseEvent(type, { bubbles: true, clientX, clientY, button: 0 });
      Object.defineProperty(event, "pointerId", { value: 1 });
      fireEvent(bar, event);
    };
    pointer("pointerdown", x + 50, 80);
    pointer("pointermove", x - 5000, 80);
    pointer("pointerup", x - 5000, 80);
    expect(sheet().style.getPropertyValue("--nb-fx")).toBe("8px");

    fireEvent.click(screen.getByRole("button", { name: "Minimizar el dibujo" }));
    expect(sheet()).toHaveAttribute("data-float-minimized");
    fireEvent.click(screen.getByTestId("notebook-float-restore"));
    expect(sheet()).not.toHaveAttribute("data-layout");
    expect(screen.queryByTestId("notebook-float-bar")).toBeNull();
  });

  it("la ventana flotante se maximiza a todo el sitio libre y vuelve a su tamaño", async () => {
    render(<Lesson />);
    await settle();
    fireEvent.click(screen.getByTestId("notebook-layout-flotante"));
    const before = ["--nb-fx", "--nb-fy", "--nb-fw", "--nb-fh"].map((v) => sheet().style.getPropertyValue(v));

    fireEvent.click(screen.getByTestId("notebook-float-maximize"));
    // Hoja de 1000 × 600 en jsdom (sin botones ni barra medibles): 8 px de margen y la barra de 28 px arriba.
    expect(sheet().style.getPropertyValue("--nb-fx")).toBe("8px");
    expect(sheet().style.getPropertyValue("--nb-fy")).toBe("36px");
    expect(sheet().style.getPropertyValue("--nb-fw")).toBe("984px");
    expect(sheet().style.getPropertyValue("--nb-fh")).toBe("556px");
    expect(screen.getByRole("button", { name: "Reducir la ventana del dibujo" })).toBeInTheDocument();

    // Maximizada no se arrastra.
    const bar = screen.getByTestId("notebook-float-bar");
    const pointer = (type: string, clientX: number) => {
      const event = new MouseEvent(type, { bubbles: true, clientX, clientY: 20, button: 0 });
      Object.defineProperty(event, "pointerId", { value: 1 });
      fireEvent(bar, event);
    };
    pointer("pointerdown", 100);
    pointer("pointermove", 400);
    expect(sheet().style.getPropertyValue("--nb-fx")).toBe("8px");

    fireEvent.click(screen.getByTestId("notebook-float-maximize"));
    expect(["--nb-fx", "--nb-fy", "--nb-fw", "--nb-fh"].map((v) => sheet().style.getPropertyValue(v))).toEqual(before);

    // Doble clic en la barra también maximiza.
    fireEvent.doubleClick(screen.getByTestId("notebook-float-bar"));
    expect(sheet().style.getPropertyValue("--nb-fw")).toBe("984px");
    // Al devolverlo a su columna y volver a abrirlo, sale con su tamaño de antes, no maximizado.
    fireEvent.click(screen.getByTestId("notebook-float-restore"));
    fireEvent.click(screen.getByTestId("notebook-layout-flotante"));
    expect(sheet().style.getPropertyValue("--nb-fw")).toBe(before[2]);
  });

  it("descarta valores raros guardados y mantiene la ventana dentro de la hoja", () => {
    localStorage.setItem(LAYOUT_STORAGE_KEY, "de-lado");
    expect(readLayoutState().layout).toBe("normal");
    expect(clampBox({ x: 900, y: -50, w: 5000, h: 10 }, { width: 1000, height: 600 })).toEqual({
      x: 8,
      y: 36,
      w: 984,
      h: 140,
    });
    // Con los botones de disposición abajo en 70 px, la barra de la ventana (28 px) empieza por debajo de ellos.
    expect(clampBox({ x: 100, y: 0, w: 400, h: 300 }, { width: 1000, height: 600, top: 70 })).toEqual({
      x: 100,
      y: 106,
      w: 400,
      h: 300,
    });
    // Y si se pide más alto del que cabe entre los botones y la barra de abajo, se acorta.
    expect(clampBox({ x: 100, y: 0, w: 400, h: 900 }, { width: 1000, height: 600, top: 70 }).h).toBe(486);
  });
});

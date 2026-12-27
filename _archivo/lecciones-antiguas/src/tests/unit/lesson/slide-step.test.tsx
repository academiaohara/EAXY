import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { AnimPlayer } from "@/components/lesson/anim/AnimPlayer";
import { LessonStepControlProvider } from "@/components/lesson/LessonStepControlContext";
import { SlideStepView } from "@/components/lesson/slide/SlideStepView";
import { composedSlide, region } from "@/lib/lesson/slide-layout";
import type { SlideArrange, SlideBlock, SlideStep } from "@/lib/lesson/types";

const ALL_BLOCKS: SlideBlock[] = [
  { kind: "text", text: "Un **párrafo** normal." },
  { kind: "definition", text: "Una **definición**." },
  { kind: "rule", title: "Regla", text: "Texto", formula: "a + b = b + a" },
  { kind: "example", lines: [{ math: "2 + 3 = 5", note: "nota" }] },
  { kind: "warning", text: "Cuidado." },
  {
    kind: "compare",
    left: { title: "Izquierda", text: "a" },
    right: { title: "Derecha", math: ["x = 1"] },
  },
  { kind: "steps", items: ["uno", "dos"] },
  { kind: "facts", items: [{ tex: "I", label: "uno" }] },
  { kind: "formula", tex: "24 = 6 \\cdot 4" },
  { kind: "relations", items: [{ left: "24", relation: "es múltiplo de", right: "6" }] },
];

type ClassicSlide = Extract<SlideStep, { regions?: undefined }>;

function slide(partial: Partial<ClassicSlide> = {}): SlideStep {
  return {
    id: "demo",
    type: "slide",
    title: "Demo",
    blocks: ALL_BLOCKS,
    ...partial,
  };
}

function renderSlide(step: SlideStep, lessonArrange?: SlideArrange) {
  return render(
    <LessonStepControlProvider>
      <SlideStepView step={step} theme="board" onContinue={vi.fn()} lessonArrange={lessonArrange} />
    </LessonStepControlProvider>,
  );
}

/** Diapositiva piloto compuesta: texto, columnas estrecha | ancha, fórmula a todo el ancho y tres columnas iguales. */
const PILOT = composedSlide({
  id: "piloto",
  title: "Piloto de composición",
  regions: [
    region.stack({ kind: "definition", text: "Primero, la **idea**." }),
    region.columns([
      { width: "narrow", blocks: [{ kind: "text", text: "Columna estrecha" }] },
      { width: "wide", blocks: [{ kind: "anim", scene: "romano-resta" }] },
    ]),
    region.full({ kind: "formula", tex: "a^2 + b^2 = c^2" }),
    region.columns(
      [
        { blocks: [{ kind: "text", text: "Uno" }] },
        { blocks: [{ kind: "text", text: "Dos" }] },
        { blocks: [{ kind: "text", text: "Tres" }] },
      ],
      "center",
    ),
  ],
});

describe("SlideStepView", () => {
  // Estas pruebas cubren la maquetación clásica; la hoja de libreta (por defecto) se desactiva como con `?pizarra=0`.
  beforeEach(() => window.sessionStorage.setItem("eaxy-pizarra", "0"));
  afterEach(() => window.sessionStorage.removeItem("eaxy-pizarra"));

  it("pinta cada tipo de bloque con su forma propia", () => {
    const { container } = renderSlide(slide());
    for (const kind of ["text", "definition", "rule", "example", "warning", "compare", "steps", "facts", "formula", "relations"]) {
      expect(container.querySelector(`[data-slide-block="${kind}"]`), kind).not.toBeNull();
    }
  });

  it("con visual coloca texto y animación en columnas distintas", () => {
    renderSlide(
      slide({
        blocks: [{ kind: "text", text: "hola" }],
        visual: { kind: "anim", scene: "romano-resta" },
      }),
    );
    expect(screen.getByTestId("lesson-slide")).toHaveAttribute("data-arrange", "split");
    expect(screen.getByTestId("lesson-slide-visual")).toContainElement(screen.getByTestId("lesson-anim"));
    expect(screen.getByTestId("lesson-slide-text")).not.toContainElement(screen.getByTestId("lesson-anim"));
  });

  it("sin visual usa una sola columna", () => {
    renderSlide(slide());
    expect(screen.getByTestId("lesson-slide")).toHaveAttribute("data-arrange", "stack");
  });

  it("los arrange clásicos siguen igual: visual-top y visual-left ponen la visual delante del texto", () => {
    for (const arrange of ["split", "visual-left", "visual-top", "text-top", "stack"] as const) {
      const { unmount } = renderSlide(
        slide({ blocks: [{ kind: "text", text: "hola" }], visual: { kind: "anim", scene: "romano-resta" }, arrange }),
      );
      const root = screen.getByTestId("lesson-slide");
      expect(root).toHaveAttribute("data-arrange", arrange);
      const visualFirst = arrange === "visual-top" || arrange === "visual-left";
      const [first] = Array.from(root.children);
      expect(first).toHaveAttribute("data-testid", visualFirst ? "lesson-slide-visual" : "lesson-slide-text");
      unmount();
    }
  });

  it("la colocación de la lección se aplica a las diapositivas con visual que no dicen la suya", () => {
    const withVisual = slide({ blocks: [{ kind: "text", text: "a" }], visual: { kind: "anim", scene: "romano-resta" } });
    const { unmount } = renderSlide(withVisual, "text-top");
    expect(screen.getByTestId("lesson-slide")).toHaveAttribute("data-arrange", "text-top");
    unmount();
    // La del paso gana a la de la lección.
    const own = renderSlide({ ...withVisual, arrange: "visual-left" } as SlideStep, "text-top");
    expect(screen.getByTestId("lesson-slide")).toHaveAttribute("data-arrange", "visual-left");
    own.unmount();
    // Sin visual no hay nada que colocar: sigue en una columna.
    renderSlide(slide({ blocks: [{ kind: "text", text: "b" }] }), "text-top");
    expect(screen.getByTestId("lesson-slide")).toHaveAttribute("data-arrange", "stack");
  });
});

describe("SlideStepView compuesta (regions)", () => {
  beforeEach(() => window.sessionStorage.setItem("eaxy-pizarra", "0"));
  afterEach(() => window.sessionStorage.removeItem("eaxy-pizarra"));

  it("pinta las regiones en el orden declarado y los bloques en el de lectura", () => {
    const { container } = renderSlide(PILOT, "text-top");
    const root = screen.getByTestId("lesson-slide");
    expect(root).toHaveAttribute("data-arrange", "regions");
    const kinds = Array.from(root.children).map((el) => el.getAttribute("data-slide-region"));
    expect(kinds).toEqual(["stack", "columns", "full", "columns"]);
    // Orden del DOM = orden de lectura: idea, columna estrecha, animación, fórmula, uno, dos, tres.
    const order = Array.from(container.querySelectorAll("[data-slide-block], [data-testid='lesson-anim']")).map(
      (el) => el.getAttribute("data-slide-block") ?? "anim",
    );
    expect(order).toEqual(["definition", "text", "anim", "formula", "text", "text", "text"]);
    expect(root).toHaveTextContent(/Columna estrecha[\s\S]*Uno[\s\S]*Dos[\s\S]*Tres/);
  });

  it("las columnas usan anchos predefinidos y se apilan por debajo de lg sin reordenarse", () => {
    const { container } = renderSlide(PILOT);
    const [twoCols, threeCols] = Array.from(container.querySelectorAll<HTMLElement>("[data-slide-region='columns']"));
    expect(twoCols.style.getPropertyValue("--slide-columns")).toBe("minmax(0, 4fr) minmax(0, 7fr)");
    expect(threeCols.style.getPropertyValue("--slide-columns")).toBe(
      "minmax(0, 5fr) minmax(0, 5fr) minmax(0, 5fr)",
    );
    // Una sola columna por defecto; la rejilla de columnas solo entra desde lg (≥ 1024 px). Nada de order/max-*.
    for (const el of [twoCols, threeCols]) {
      expect(el.className).toContain("grid-cols-1");
      expect(el.className).toContain("lg:[grid-template-columns:var(--slide-columns)]");
      expect(el.className).not.toMatch(/(^|\s)(order-|max-(sm|md|lg):)/);
    }
    expect(threeCols.className).toContain("lg:items-center");
    expect(Array.from(twoCols.children).map((c) => c.getAttribute("data-slide-column"))).toEqual(["narrow", "wide"]);
    expect(container.querySelector("[data-slide-region='full']")?.className).not.toContain("max-w-");
    expect(container.querySelector("[data-slide-region='stack']")?.className).toContain("max-w-[52rem]");
  });

  it("la composición del paso gana a la colocación de la lección", () => {
    renderSlide(PILOT, "visual-top");
    expect(screen.getByTestId("lesson-slide")).toHaveAttribute("data-arrange", "regions");
  });
});

describe("AnimPlayer", () => {
  const captions = ["uno", "dos", "tres"];

  it("avanza y retrocede paso a paso y se detiene al interactuar", () => {
    render(
      <AnimPlayer
        label="demo"
        captions={captions}
        autoplay={false}
        render={(beat) => <span data-testid="canvas">{beat}</span>}
      />,
    );
    expect(screen.getByTestId("lesson-anim-caption")).toHaveTextContent("uno");
    fireEvent.click(screen.getByRole("button", { name: "Avanzar un paso" }));
    expect(screen.getByTestId("lesson-anim-caption")).toHaveTextContent("dos");
    expect(screen.getByTestId("canvas")).toHaveTextContent("1");
    fireEvent.click(screen.getByRole("button", { name: "Retroceder un paso" }));
    expect(screen.getByTestId("lesson-anim-caption")).toHaveTextContent("uno");
  });

  it("reproduce sola y en el último paso ofrece reiniciar", () => {
    vi.useFakeTimers();
    render(
      <AnimPlayer label="demo" captions={captions} beatMs={100} render={() => <span />} />,
    );
    expect(screen.getByTestId("lesson-anim-caption")).toHaveTextContent("uno");
    // Cada paso programa el siguiente temporizador tras renderizar.
    act(() => {
      vi.advanceTimersByTime(100);
    });
    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(screen.getByTestId("lesson-anim-caption")).toHaveTextContent("tres");
    fireEvent.click(screen.getByRole("button", { name: "Reiniciar animación" }));
    expect(screen.getByTestId("lesson-anim-caption")).toHaveTextContent("uno");
    vi.useRealTimers();
  });
});

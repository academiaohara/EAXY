import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SlideTool } from "@/components/lesson/slide/SlideTool";

describe("simulación del plano inclinado", () => {
  afterEach(() => vi.restoreAllMocks());

  it("anima el bloque con el delta de tiempo y permite pausarlo", () => {
    const frames: FrameRequestCallback[] = [];
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
      frames.push(callback);
      return frames.length;
    });
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => undefined);

    render(
      <SlideTool
        block={{
          kind: "tool",
          tool: "fq4-plano-inclinado-explorador",
          params: { a: 10, b: 30, c: 0.2 },
        }}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Iniciar" }));
    expect(screen.getByTestId("plano-inclinado-estado")).toHaveTextContent("En movimiento");

    act(() => frames.shift()?.(0));
    act(() => frames.shift()?.(50));
    expect(screen.getByText("0,16 m/s")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Pausar" }));
    expect(screen.getByTestId("plano-inclinado-estado")).toHaveTextContent("Listo para deslizar");
  });
});

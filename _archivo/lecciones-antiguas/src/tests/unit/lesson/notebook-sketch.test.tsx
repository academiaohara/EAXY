import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Sketch } from "@/components/lesson/notebook/primitives";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Sketch en libreta", () => {
  it("muestra el fallback vectorial cuando el PNG aún no existe, con pointerEvents='none', opacity y rotate", () => {
    const { container } = render(
      <svg viewBox="0 0 200 200">
        <Sketch
          src="/lesson/notebook/test/no-existe-1.png"
          x={100}
          y={80}
          w={40}
          h={30}
          opacity={0.75}
          rotate={15}
          fallback={<circle data-testid="reserva" cx={100} cy={80} r={12} />}
        />
      </svg>,
    );

    expect(screen.getByTestId("reserva")).toBeInTheDocument();
    const group = container.querySelector("g[pointer-events='none']");
    expect(group).not.toBeNull();
    expect(group).toHaveAttribute("opacity", "0.75");
    expect(group).toHaveAttribute("transform", "rotate(15 100 80)");
    expect(container.querySelector("image")).toBeNull();
  });

  it("cambia a <image> centrado cuando el PNG carga correctamente", () => {
    const instances: { src: string; onload?: (() => void) | null }[] = [];
    vi.stubGlobal(
      "Image",
      class MockImage {
        onload: (() => void) | null = null;
        onerror: (() => void) | null = null;
        private _src = "";
        constructor() {
          instances.push(this);
        }
        get src() {
          return this._src;
        }
        set src(value: string) {
          this._src = value;
        }
      },
    );

    const src = "/lesson/notebook/test/cargado-2.png";
    const { container } = render(
      <svg viewBox="0 0 200 200">
        <Sketch
          src={src}
          x={100}
          y={80}
          w={40}
          h={30}
          fallback={<circle data-testid="reserva-2" cx={100} cy={80} r={12} />}
        />
      </svg>,
    );

    expect(screen.getByTestId("reserva-2")).toBeInTheDocument();
    expect(instances).toHaveLength(1);
    expect(instances[0]!.src).toBe(src);

    act(() => {
      instances[0]!.onload?.();
    });

    expect(screen.queryByTestId("reserva-2")).toBeNull();
    const img = container.querySelector(`image[data-sketch="${src}"]`);
    expect(img).not.toBeNull();
    expect(img).toHaveAttribute("href", src);
    expect(img).toHaveAttribute("x", "80");
    expect(img).toHaveAttribute("y", "65");
    expect(img).toHaveAttribute("width", "40");
    expect(img).toHaveAttribute("height", "30");
  });
});

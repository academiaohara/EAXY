import {
  act,
  fireEvent,
  render,
  renderHook,
  screen,
  cleanup,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Notebook } from "@/components/lesson/notebook/notebook";
import {
  DraggablePoint,
  EditableNumber,
} from "@/components/lesson/notebook/primitives";
import { useNotebookState } from "@/components/lesson/notebook/state";

const initial = { x: 2 };
const validate = (raw: unknown) => ({
  x: Math.min(8, Math.max(0, Number((raw as typeof initial)?.x) || 0)),
});

beforeEach(() => localStorage.clear());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("notebook construction persistence", () => {
  it("restores construction edits after unmount and guards corrupt saved data", () => {
    const first = renderHook(() => useNotebookState("test", initial, validate));
    act(() => first.result.current[1]({ x: 6 }));
    first.unmount();
    const second = renderHook(() =>
      useNotebookState("test", initial, validate),
    );
    expect(second.result.current[0].x).toBe(6);
    second.unmount();
    localStorage.setItem("eaxy:notebook:v1:test", "{broken");
    const corrupt = renderHook(() =>
      useNotebookState("test", initial, validate),
    );
    expect(corrupt.result.current[0]).toEqual(initial);
  });

  it("retains edits in memory when browser storage is unavailable", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    const hook = renderHook(() =>
      useNotebookState("private", initial, validate),
    );
    act(() => hook.result.current[1]((state) => ({ x: state.x + 1 })));
    expect(hook.result.current[0].x).toBe(3);
  });
});

describe("notebook reading", () => {
  function Reader() {
    return (
      <Notebook
        lessonId="reader"
        title="Prueba"
        level="ESO"
        pages={["Explora", "Comprende", "Practica"]}
        onReset={() => {}}
      >
        {(page) => (
          <div>
            <h2>{["Explora", "Comprende", "Practica"][page]}</h2>
            <input aria-label="Dato" />
          </div>
        )}
      </Notebook>
    );
  }

  it("navigates by arrow keys, preserves page and ignores input keys", () => {
    const first = render(<Reader />);
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(
      screen.getByRole("heading", { name: "Comprende" }),
    ).toBeInTheDocument();
    fireEvent.keyDown(screen.getByLabelText("Dato"), { key: "ArrowRight" });
    expect(
      screen.getByRole("heading", { name: "Comprende" }),
    ).toBeInTheDocument();
    first.unmount();
    render(<Reader />);
    expect(
      screen.getByRole("heading", { name: "Comprende" }),
    ).toBeInTheDocument();
  });

  it("allows direct page access and prevents going beyond the last sheet", () => {
    render(<Reader />);
    fireEvent.click(screen.getByRole("button", { name: /^Hoja 3:/ }));
    expect(
      screen.getByRole("heading", { name: "Practica" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Hoja siguiente" })).toBeNull();
    expect(screen.getByRole("link", { name: "Finalizar" })).toHaveAttribute("href", "/aprender/cuaderno");
  });

  it("hides bottom pagination when there is a single sheet and omits the space key hint", () => {
    render(
      <Notebook
        lessonId="single"
        title="Suelto"
        level="ESO"
        pages={[{ title: "Única hoja", beats: 3 }]}
        onReset={() => {}}
      >
        {(_page, beat) => <p>Paso {beat}</p>}
      </Notebook>,
    );
    expect(screen.queryByRole("navigation", { name: "Hojas del cuaderno" })).toBeNull();
    expect(screen.queryByText(/espacio/i)).toBeNull();
    expect(screen.getByRole("group", { name: "Explicación paso a paso" })).toBeInTheDocument();
  });

  it("allows hiding side pagination dots while keeping normal notebooks paginated", () => {
    const { rerender } = render(
      <Notebook
        lessonId="hidden-dots"
        title="Sin puntos"
        level="ESO"
        pages={["Uno", "Dos"]}
        hidePagination
        onReset={() => {}}
      >
        {(page) => <p>Hoja {page + 1}</p>}
      </Notebook>,
    );
    expect(screen.queryByRole("navigation", { name: "Hojas del cuaderno" })).toBeNull();
    rerender(
      <Notebook
        lessonId="visible-dots"
        title="Con puntos"
        level="ESO"
        pages={["Uno", "Dos"]}
        onReset={() => {}}
      >
        {(page) => <p>Hoja {page + 1}</p>}
      </Notebook>,
    );
    expect(screen.getByRole("navigation", { name: "Hojas del cuaderno" })).toBeInTheDocument();
  });

  it("opens the tutor panel without a backdrop shadow over the sheet", () => {
    render(
      <Notebook
        lessonId="tutor-open"
        title="Tutor"
        level="ESO"
        pages={[{ title: "Única hoja" }]}
        onReset={() => {}}
      >
        {() => <p>Contenido</p>}
      </Notebook>,
    );
    fireEvent.click(screen.getByTestId("lesson-tutor-button"));
    expect(screen.getByTestId("tutor-panel")).toBeInTheDocument();
    expect(screen.queryByTestId("tutor-panel-backdrop")).toBeNull();
  });
});

describe("direct math controls", () => {
  it("accepts Spanish decimals and rejects nonfinite or out-of-bounds exact values", () => {
    const change = vi.fn();
    render(
      <EditableNumber
        label="Cateto"
        value={3}
        min={1}
        max={10}
        onChange={change}
      />,
    );
    const input = screen.getByLabelText("Cateto");
    fireEvent.change(input, { target: { value: "4,5" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(change).toHaveBeenLastCalledWith(4.5);
    fireEvent.change(input, { target: { value: "Infinity" } });
    fireEvent.blur(input);
    expect(change).toHaveBeenCalledTimes(1);
    fireEvent.change(input, { target: { value: "99" } });
    fireEvent.blur(input);
    expect(change).toHaveBeenCalledTimes(1);
  });

  it("moves a graphical point by keyboard without page navigation", () => {
    const move = vi.fn();
    render(
      <svg>
        <DraggablePoint x={100} y={80} label="Punto P" onMove={move} />
      </svg>,
    );
    fireEvent.keyDown(screen.getByRole("button", { name: "Punto P" }), {
      key: "ArrowRight",
    });
    expect(move).toHaveBeenCalledWith(101, 80);
  });
});

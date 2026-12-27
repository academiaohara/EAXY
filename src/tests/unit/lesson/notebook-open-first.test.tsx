import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { Notebook } from "@/components/lesson/notebook/notebook";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const KEY = notebookKey("reading:prueba-abrir");
const saved = () => JSON.parse(localStorage.getItem(KEY) ?? "{}") as { page?: number; visited?: number[] };

function Lesson() {
  return (
    <Notebook lessonId="prueba-abrir" title="Prueba" level="Prueba" pages={["Primera", "Segunda", "Tercera"]} onReset={() => {}}>
      {(page) => <p>Contenido de la hoja {page + 1}</p>}
    </Notebook>
  );
}

const tick = () => act(() => new Promise((resolve) => setTimeout(resolve, 5)));

describe("la libreta se abre siempre por la primera hoja", () => {
  it("al salir de la lección la hoja guardada vuelve a la primera, sin perder las vistas", async () => {
    const view = render(<Lesson />);
    fireEvent.click(screen.getByRole("button", { name: /Hoja 3/ }));
    expect(saved().page).toBe(2);
    view.unmount();
    await tick();
    expect(saved().page).toBe(0);
    expect(saved().visited).toEqual(expect.arrayContaining([0, 2]));

    render(<Lesson />);
    expect(screen.getByText("Contenido de la hoja 1")).toBeTruthy();
  });

  it("quien la abre en una hoja concreta a propósito sigue pudiendo hacerlo", () => {
    localStorage.setItem(KEY, JSON.stringify({ page: 1, visited: [1] }));
    render(<Lesson />);
    expect(screen.getByText("Contenido de la hoja 2")).toBeTruthy();
  });

  it("al recargar o cerrar la pestaña (pagehide) también vuelve a la primera", () => {
    render(<Lesson />);
    fireEvent.click(screen.getByRole("button", { name: /Hoja 2/ }));
    window.dispatchEvent(new Event("pagehide"));
    expect(saved().page).toBe(0);
  });
});

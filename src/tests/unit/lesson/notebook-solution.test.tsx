import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it } from "vitest";
import Oxisales from "@/components/lesson/notebook/fq1b/L15Oxisales";
import Secant from "@/components/lesson/notebook/derivadas-1bach/L01TasaMedia";
import Density from "@/components/lesson/notebook/fq2/L06Densidad";
import { SolutionProvider } from "@/components/lesson/notebook/solution";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

function open(id: string, page: number) {
  localStorage.setItem(
    notebookKey("reading:" + id),
    JSON.stringify({ page, visited: [page] }),
  );
}

function press(name: string | RegExp) {
  fireEvent.click(screen.getByRole("button", { name }));
}

it("separa el subíndice interior del exterior en Ca(HCO₃)₃", () => {
  open("fq1b-15", 2);
  render(<Oxisales />);
  press(/^catión:/);
  press(/^anión:/);
  press(/^1 ion HCO/);
  press(/^2 iones HCO/);
  const formula = screen.getByRole("img", { name: "Ca(HCO₃)₃" });
  const spans = Array.from(formula.querySelectorAll("tspan"));
  expect(spans.map((el) => el.textContent)).toEqual(["3", ")", "3"]);
  expect(spans[0].getAttribute("dy")).toBe(spans[2].getAttribute("dy"));
  expect(spans[1].getAttribute("data-script-reset")).toBe("true");
});

it("muestra la fórmula con subíndices sin sustituir el intento ni dar la hoja por hecha", () => {
  open("fq1b-15", 2);
  render(
    <SolutionProvider>
      <Oxisales />
    </SolutionProvider>,
  );
  press(/^catión:/);
  press("Comprobar construcción");
  const saved = localStorage.getItem(notebookKey("fq1b-15"));
  expect(saved).toBeTruthy();
  expect(screen.getByRole("status").getAttribute("data-correct")).toBe("false");
  press("Resolver");
  const formula = screen.getByRole("img", { name: "Ca(HCO₃)₂" });
  expect(
    Array.from(
      formula.querySelectorAll('[data-script="sub"]'),
      (el) => el.textContent,
    ),
  ).toEqual(["3", "2"]);
  expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  expect(
    screen.getByRole("button", { name: /^Hoja 3:/ }).hasAttribute("data-done"),
  ).toBe(false);
  expect(localStorage.getItem(notebookKey("fq1b-15"))).toBe(saved);
  press("Volver a mi intento");
  expect(screen.getByRole("status").getAttribute("data-correct")).toBe("false");
  expect(screen.queryByRole("img", { name: "Ca(HCO₃)₂" })).toBeNull();
});

it("cambia de reto sin arrastrar la solución de la otra hoja", () => {
  open("fq2-06", 4);
  render(
    <SolutionProvider>
      <Density />
    </SolutionProvider>,
  );
  press("Resolver");
  expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  press(/^Hoja 6:/);
  expect(screen.queryByRole("status")).toBeNull();
  press("Resolver");
  expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  expect(localStorage.getItem(notebookKey("fq2-06:lab"))).toBeNull();
});

it("permite construir la secante en [1, 3] sin usar la solución", () => {
  open("d1b-01", 3);
  render(
    <SolutionProvider>
      <Secant />
    </SolutionProvider>,
  );
  for (const name of ["A", "B"]) {
    const point = screen.getByRole("button", { name });
    for (let i = 0; i < (name === "A" ? 4 : 6); i++)
      fireEvent.keyDown(point, { key: "ArrowRight" });
  }
  press("Comprobar construcción");
  expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
});

it("cambia «Resolver» por «Reiniciar» al conseguir el reto y lo deja como al principio", () => {
  open("d1b-01", 3);
  render(
    <SolutionProvider>
      <Secant />
    </SolutionProvider>,
  );
  expect(screen.queryByRole("button", { name: "Reiniciar" })).toBeNull();
  for (const name of ["A", "B"]) {
    const point = screen.getByRole("button", { name });
    for (let i = 0; i < (name === "A" ? 4 : 6); i++)
      fireEvent.keyDown(point, { key: "ArrowRight" });
  }
  press("Comprobar construcción");
  expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  expect(screen.queryByRole("button", { name: "Resolver" })).toBeNull();
  press("Reiniciar");
  expect(screen.queryByRole("status")).toBeNull();
  expect(screen.getByRole("button", { name: "Resolver" })).toBeTruthy();
});

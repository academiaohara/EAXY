import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { NotebookDoubtView, notebookDoubtToBoard } from "@/components/tutor/notebook-doubt-view";
import { L01_DOUBTS } from "@/components/lesson/notebook/uni-me/tema1-dudas";

const doubt = {
  id: "444",
  label: "¿De dónde sale el factor $4{,}44$?",
  message: "Viene de pasar de valor máximo a valor eficaz.",
  detail: ["Derivamos el flujo senoidal.", "Dividimos entre $\\sqrt{2}$."],
};

describe("dudas de lección en la pizarra", () => {
  it("convierte cada párrafo en un paso y la primera frase en la respuesta", () => {
    const board = notebookDoubtToBoard(doubt);
    expect(board.question).toBe(doubt.label);
    expect(board.steps.map((s) => s.say)).toEqual(doubt.detail);
    expect(board.result.say).toBe(doubt.message);
  });

  it("abre la pizarra con la hoja, la pregunta con su fórmula y se cierra con Escape", () => {
    const onClose = vi.fn();
    const { baseElement } = render(<NotebookDoubtView doubt={doubt} pageLabel="Hoja 1; Flujo" onClose={onClose} />);
    expect(screen.getByTestId("notebook-doubt")).toBeTruthy();
    expect(screen.getByText("Hoja 1; Flujo")).toBeTruthy();
    expect(baseElement.querySelector(".tz-question-text .katex")).not.toBeNull();
    fireEvent.click(screen.getByTestId("doubt-show-all"));
    expect(screen.getByTestId("doubt-result").textContent).toContain("valor eficaz");
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("dibuja todas las dudas del Tema 1 de Máquinas sin romperse", () => {
    for (const page of L01_DOUBTS)
      for (const item of page) {
        const { unmount } = render(<NotebookDoubtView doubt={item} pageLabel="Hoja" onClose={() => {}} />);
        fireEvent.click(screen.getByTestId("doubt-show-all"));
        expect(screen.getByTestId("doubt-result")).toBeTruthy();
        unmount();
      }
  });
});

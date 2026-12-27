import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { UNIVERSITY_MY_SUBJECTS_KEY } from "@/components/university/my-subjects-storage";
import { UniversityCatalog } from "@/components/university/university-catalog";
import { UniversityMySubjects } from "@/components/university/university-my-subjects";
import { LOCAL_PROGRESS_STORAGE_KEY } from "@/lib/local-progress/types";

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  cleanup();
});

describe("illi university; Catálogo y Mis asignaturas", () => {
  it("permite añadir y quitar una asignatura desde el catálogo y la guarda en localStorage", () => {
    render(<UniversityCatalog />);

    const toggle = screen.getByTestId("university-toggle-maquinas-electricas");
    expect(toggle).toHaveAttribute("aria-pressed", "false");
    expect(toggle).toHaveTextContent("Añadir a Mis asignaturas");

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-pressed", "true");
    expect(toggle).toHaveTextContent("En Mis asignaturas");
    expect(JSON.parse(window.localStorage.getItem(UNIVERSITY_MY_SUBJECTS_KEY)!)).toEqual(["maquinas-electricas"]);

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-pressed", "false");
    expect(window.localStorage.getItem(UNIVERSITY_MY_SUBJECTS_KEY)).toBeNull();
  });

  it("muestra estado vacío con alta rápida y después el progreso de la asignatura añadida", () => {
    window.localStorage.setItem(
      LOCAL_PROGRESS_STORAGE_KEY,
      JSON.stringify({
        version: 1,
        lessons: {
          "university:me1-01": "completed",
        },
        exercises: {},
      }),
    );

    render(<UniversityMySubjects />);
    expect(screen.getByTestId("university-my-subjects-empty")).toBeInTheDocument();

    fireEvent.click(screen.getByTestId("university-quick-add-maquinas-electricas"));
    const row = screen.getByTestId("university-my-subject-maquinas-electricas");
    expect(row).toBeInTheDocument();
    expect(row).toHaveTextContent("Máquinas Eléctricas");
    expect(row).toHaveTextContent("1 / 35");

    fireEvent.click(screen.getByTestId("university-remove-maquinas-electricas"));
    expect(screen.getByTestId("university-my-subjects-empty")).toBeInTheDocument();
  });

  it("busca en el catálogo por asignatura, tema o lección sin tener en cuenta las tildes", () => {
    render(<UniversityCatalog />);
    const search = screen.getByTestId("university-catalog-search");

    fireEvent.change(search, { target: { value: "ferranti" } });
    const row = screen.getByTestId("university-catalog-maquinas-electricas");
    expect(row).toHaveTextContent("Coincide en:");
    expect(row).toHaveTextContent("Caída de tensión y efecto Ferranti");

    fireEvent.change(search, { target: { value: "maquinas" } });
    expect(screen.getByTestId("university-catalog-maquinas-electricas")).toBeInTheDocument();

    fireEvent.change(search, { target: { value: "termodinámica cuántica" } });
    expect(screen.queryByTestId("university-catalog-maquinas-electricas")).toBeNull();
    expect(screen.getByTestId("university-catalog-empty")).toBeInTheDocument();
  });
});

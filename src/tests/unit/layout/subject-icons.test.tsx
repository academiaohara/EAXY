import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  SUBJECT_ICONS,
  UNIVERSITY_SUBJECT_ICONS,
  UniversitySubjectIcon,
  getUniversitySubjectIcon,
} from "@/components/layout/subject-icons";
import { UNIVERSITY_SUBJECTS } from "@/content/university/catalog";
import { SUBJECTS } from "@/lib/navigation/subjects";

const VECTOR_SELECTOR = "path, circle, ellipse, rect, polygon, line, polyline";

describe("subject-icons", () => {
  it("dibuja un SVG 24x24 con geometría propia para cada materia de school", () => {
    for (const subject of SUBJECTS) {
      const Icon = SUBJECT_ICONS[subject.key];
      expect(Icon).toBeDefined();

      const { container } = render(<Icon className="size-6" aria-hidden />);
      const svg = container.querySelector("svg");
      expect(svg).not.toBeNull();
      expect(svg).toHaveAttribute("viewBox", "0 0 24 24");
      expect(svg).toHaveClass("size-6");
      expect(svg?.querySelectorAll(VECTOR_SELECTOR).length).toBeGreaterThan(0);
    }
  });

  it("dibuja un símbolo personalizado para cada asignatura de university", () => {
    for (const subject of UNIVERSITY_SUBJECTS) {
      const registered = UNIVERSITY_SUBJECT_ICONS[subject.slug];
      expect(registered).toBeDefined();

      const Icon = getUniversitySubjectIcon(subject.slug);
      expect(Icon).toBe(registered);

      const { container } = render(<Icon className="size-6" aria-hidden />);
      const svg = container.querySelector("svg");
      expect(svg).not.toBeNull();
      expect(svg).toHaveAttribute("viewBox", "0 0 24 24");
      expect(svg).toHaveClass("size-6");
      expect(svg?.querySelectorAll(VECTOR_SELECTOR).length).toBeGreaterThan(0);
    }
  });

  it("devuelve un icono de reserva válido para asignaturas universitarias sin símbolo propio", () => {
    const FallbackIcon = getUniversitySubjectIcon("asignatura-nueva");
    const { container } = render(<FallbackIcon className="size-5" aria-hidden />);
    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg).toHaveClass("size-5");
  });

  it("renderiza UniversitySubjectIcon con el símbolo de la asignatura o la reserva", () => {
    const { container } = render(<UniversitySubjectIcon slug="maquinas-electricas" className="size-6" aria-hidden />);
    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg).toHaveAttribute("viewBox", "0 0 24 24");
    expect(svg).toHaveClass("size-6");
    expect(svg?.querySelectorAll(VECTOR_SELECTOR).length).toBeGreaterThan(0);

    const { container: fallbackContainer } = render(
      <UniversitySubjectIcon slug="asignatura-nueva" className="size-5" aria-hidden />,
    );
    expect(fallbackContainer.querySelector("svg")).toHaveClass("size-5");
  });
});

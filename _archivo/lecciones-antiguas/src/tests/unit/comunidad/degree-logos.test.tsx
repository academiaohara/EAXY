import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import ComunidadPage from "@/app/comunidad/page";
import { DEGREE_LOGOS, DegreeLogo, getDegreeLogo } from "@/components/comunidad/degree-logos";
import { APUNTES_DEGREES } from "@/content/comunidad/apuntes";

const VECTOR_SELECTOR = "path, circle, ellipse, rect, polygon, line, polyline";

afterEach(cleanup);

describe("degree-logos", () => {
  it("dibuja un SVG 24x24 propio y distinto para cada grado de /comunidad", () => {
    const rendered = new Set<string>();

    for (const degree of APUNTES_DEGREES) {
      const registered = DEGREE_LOGOS[degree.slug];
      expect(registered, degree.slug).toBeDefined();
      expect(getDegreeLogo(degree.slug)).toBe(registered);

      const { container, unmount } = render(<DegreeLogo slug={degree.slug} className="size-6" aria-hidden />);
      const svg = container.querySelector("svg");
      expect(svg).not.toBeNull();
      expect(svg).toHaveAttribute("viewBox", "0 0 24 24");
      expect(svg).toHaveClass("size-6");
      expect(svg?.querySelectorAll(VECTOR_SELECTOR).length).toBeGreaterThan(0);
      expect(container.innerHTML).not.toMatch(/NaN|Infinity/);

      rendered.add(svg!.innerHTML);
      unmount();
    }

    expect(rendered.size).toBe(APUNTES_DEGREES.length);
  });

  it("devuelve un icono de reserva válido para titulaciones sin logotipo propio", () => {
    const FallbackIcon = getDegreeLogo("grado-nuevo");
    const { container } = render(<FallbackIcon className="size-6" aria-hidden />);
    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg).toHaveClass("size-6");

    const { container: wrapperContainer } = render(<DegreeLogo slug="grado-nuevo" className="size-6" aria-hidden />);
    expect(wrapperContainer.querySelector("svg")).toHaveClass("size-6");
  });

  it("renderiza cada tarjeta de /comunidad con su logotipo SVG 24x24", () => {
    const { getByTestId } = render(<ComunidadPage />);

    for (const degree of APUNTES_DEGREES) {
      const card = getByTestId(`comunidad-grado-${degree.slug}`);
      const svgs = card.querySelectorAll('svg[viewBox="0 0 24 24"]');
      const customBadgeSvg = card.querySelector('span[aria-hidden] > svg[viewBox="0 0 24 24"]');
      expect(svgs.length).toBeGreaterThan(0);
      expect(customBadgeSvg).not.toBeNull();
      expect(customBadgeSvg).toHaveClass("size-6");
      expect(customBadgeSvg?.querySelectorAll(VECTOR_SELECTOR).length).toBeGreaterThan(0);
    }
  });
});

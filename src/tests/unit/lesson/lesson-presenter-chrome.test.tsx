import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { fireEvent } from "@testing-library/react";
import { useLessonPresenterChrome } from "@/components/lesson/LessonPresenterChrome";

function ChromeHarness({
  feedback,
  onNext,
}: {
  feedback: "correct" | null;
  onNext: () => void;
}) {
  const { overlays } = useLessonPresenterChrome({
    closeHref: "/aprender",
    stepTitle: "Paso",
    steps: [{ id: "s1", title: "Uno" }],
    currentStepIndex: 0,
    completedSteps: [false],
    visitedSteps: [true],
    onGoToStep: vi.fn(),
    canBack: false,
    onBack: vi.fn(),
    control: null,
    footerCenter: null,
    presenterNav: null,
    feedback,
    isLastStep: false,
    onNext,
    stepHelpAvailable: false,
    onOpenHelp: vi.fn(),
  });

  return <div>{overlays}</div>;
}

describe("useLessonPresenterChrome", () => {
  it("la flecha avanzar dispara onNext cuando hay feedback", () => {
    const onNext = vi.fn();
    render(<ChromeHarness feedback="correct" onNext={onNext} />);

    fireEvent.click(screen.getByTestId("lesson-presenter-forward"));
    expect(onNext).toHaveBeenCalledTimes(1);
  });

  it("marco libreta: cabecera con volver y título, paginación con puntos que llevan a cada paso", () => {
    const onGoToStep = vi.fn();
    const onClick = vi.fn();
    function LibretaHarness() {
      const { header, overlays, footer } = useLessonPresenterChrome({
        look: "libreta",
        lessonTitle: "El punto en diédrico",
        backLabel: "Sistema diédrico",
        closeHref: "/aprender",
        stepTitle: "Paso",
        steps: [
          { id: "s1", title: "Uno" },
          { id: "s2", title: "Dos" },
        ],
        currentStepIndex: 1,
        completedSteps: [true, false],
        visitedSteps: [true, true],
        onGoToStep,
        canBack: true,
        onBack: vi.fn(),
        control: { label: "Continuar", onClick },
        footerCenter: null,
        presenterNav: null,
        feedback: null,
        isLastStep: false,
        onNext: vi.fn(),
        stepHelpAvailable: false,
        onOpenHelp: vi.fn(),
      });
      return (
        <div>
          {header}
          {overlays}
          {footer}
        </div>
      );
    }
    render(<LibretaHarness />);

    expect(screen.getByTestId("lesson-exit-link").textContent).toContain("Sistema diédrico");
    expect(screen.getByRole("heading", { name: "El punto en diédrico" })).toBeTruthy();
    expect(screen.getByTestId("lesson-step-title").textContent).toContain("2 de 2");
    expect(screen.getByTestId("lesson-slide-thumb-1").getAttribute("data-done")).toBe("true");

    fireEvent.click(screen.getByTestId("lesson-slide-thumb-1"));
    expect(onGoToStep).toHaveBeenCalledWith(0);
    fireEvent.click(screen.getByTestId("lesson-presenter-forward"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ExamQuiz, TopicQuiz, type QuizItem } from "@/components/university/test-quiz";
import { UNIVERSITY_SUBJECTS } from "@/content/university/catalog";
import { EXAM_SIZE, universitySubjectTest, universityTopicTest } from "@/content/university/tests";

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

const TEST_SUBJECTS = UNIVERSITY_SUBJECTS.filter((s) => s.theoryExam === "test");

const item = (k: number): QuizItem => ({
  id: `q${k}`,
  q: `Pregunta ${k}`,
  options: [`a${k}`, `b${k}`, `c${k}`, `d${k}`],
  answer: 2,
  steps: [{ say: `Porque ${k}`, tex: "x = 1" }, { say: "Y por eso" }],
});

describe("University; test por tema y simulacro", () => {
  it("solo las asignaturas que se examinan con test tienen test y simulacro", () => {
    for (const s of UNIVERSITY_SUBJECTS) {
      const hasTest = universitySubjectTest(s.slug).length > 0;
      expect(hasTest, s.slug).toBe(s.theoryExam === "test");
    }
    expect(UNIVERSITY_SUBJECTS.find((s) => s.slug === "planificacion-produccion")?.theoryExam).toBe("ninguna");
  });

  it.each(TEST_SUBJECTS.map((s) => [s.slug, s] as const))("%s: cada tema tiene preguntas bien formadas que apuntan a una lección suya", (_, subject) => {
    const ids = new Set<string>();
    for (const topic of subject.topics) {
      const questions = universityTopicTest(subject.slug, topic.slug);
      expect(questions.length, topic.slug).toBeGreaterThanOrEqual(12);
      const slugs = new Set(topic.lessons.map((l) => l.slug));
      for (const q of questions) {
        expect(ids.has(q.id), q.id).toBe(false);
        ids.add(q.id);
        expect(slugs.has(q.lesson), `${q.id} → ${q.lesson}`).toBe(true);
        expect(new Set(q.options).size, q.id).toBe(4);
        expect(q.answer).toBeGreaterThanOrEqual(0);
        expect(q.answer).toBeLessThanOrEqual(3);
        expect(q.steps.length, q.id).toBeGreaterThanOrEqual(2);
        for (const step of q.steps) expect(step.say.length, q.id).toBeGreaterThan(8);
      }
      // La respuesta correcta no está siempre en el mismo sitio.
      expect(new Set(questions.map((q) => q.answer)).size, topic.slug).toBeGreaterThanOrEqual(3);
    }
    expect(universitySubjectTest(subject.slug).length).toBe(ids.size);
  });

  const next = () => fireEvent.click(screen.getByRole("button", { name: "Hoja siguiente" }));

  it("el test del tema va en la pizarra: marca la buena y la mala, explica por pasos y deja repetir las falladas", () => {
    render(<TopicQuiz id="t" title="Test; Prueba" items={[item(1), item(2)]} />);
    fireEvent.click(screen.getByRole("button", { name: /c1/ }));
    expect(screen.getByRole("button", { name: /c1/ })).toHaveAttribute("data-state", "right");
    const explanation = screen.getByTestId("quiz-explanation");
    expect(explanation.textContent).toContain("Paso 1. Porque 1");
    expect(explanation.textContent).toContain("Paso 2. Y por eso");
    expect(explanation.textContent).not.toMatch(/¡Bien!|era la/);
    expect(screen.queryByRole("link", { name: /Repasar/ })).toBeNull();
    next();
    fireEvent.click(screen.getByRole("button", { name: /a2/ }));
    expect(screen.getByRole("button", { name: /a2/ })).toHaveAttribute("data-state", "wrong");
    expect(screen.getByRole("button", { name: /c2/ })).toHaveAttribute("data-state", "right");
    next();
    expect(screen.getByTestId("quiz-summary").textContent).toContain("1 de 2");
    // El mapa de preguntas lleva a cada una.
    expect(screen.getByRole("button", { name: "Pregunta 1: bien" })).toHaveAttribute("data-state", "right");
    fireEvent.click(screen.getByRole("button", { name: "Pregunta 2: fallada" }));
    expect(screen.getByRole("heading", { name: "Pregunta 2" })).toBeInTheDocument();
    next();
    fireEvent.click(screen.getByRole("button", { name: "Repetir las falladas" }));
    expect(screen.getByText("Pregunta 2")).toBeInTheDocument();
    next();
    expect(screen.getByTestId("quiz-summary").textContent).toContain("0 de 1");
  });

  it("el test se reinicia desde la propia hoja, con confirmación", () => {
    render(<TopicQuiz id="t-reset" title="Test; Prueba" items={[item(1), item(2)]} />);
    fireEvent.click(screen.getByRole("button", { name: /c1/ }));
    expect(screen.getByText("Contestadas 1 de 2")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reiniciar el test" }));
    fireEvent.click(screen.getByRole("button", { name: /pulsa otra vez/ }));
    expect(screen.getByText("Contestadas 0 de 2")).toBeInTheDocument();
    expect(screen.queryByTestId("quiz-explanation")).toBeNull();
  });

  it("cada paso tiene su «¿por qué?», que abre la duda en otra pizarra", () => {
    const withDoubt: QuizItem = {
      ...item(1),
      doubts: [
        {
          at: 2,
          doubts: [
            {
              id: "d-prueba",
              question: "¿Por qué sale eso?",
              steps: [{ say: "Miramos el paso uno." }, { say: "Sacamos la cuenta." }],
              result: { say: "Sale así." },
            },
          ],
        },
      ],
    };
    render(<TopicQuiz id="t-doubt" title="Test; Prueba" items={[withDoubt]} />);
    fireEvent.click(screen.getByRole("button", { name: /c1/ }));
    const marks = screen.getAllByTestId("exercise-doubts");
    expect(marks).toHaveLength(1);
    expect(marks[0]!.closest("li")!.textContent).toContain("Paso 2.");
    fireEvent.click(screen.getByRole("button", { name: /Dudas sobre esta parte/ }));
    fireEvent.click(screen.getByRole("button", { name: "¿Por qué sale eso?" }));
    const board = screen.getByTestId("exercise-doubt");
    expect(board.textContent).toContain("¿Por qué sale eso?");
    // Se abre ya escrita, sin animación: no hay botón para saltarla.
    expect(screen.queryByTestId("doubt-show-all")).toBeNull();
    expect(board.textContent).toContain("Sacamos la cuenta.");
    expect(board.textContent).toContain("Sale así.");
    fireEvent.click(screen.getByTestId("exercise-doubt-back"));
    expect(screen.queryByTestId("exercise-doubt")).toBeNull();
    expect(screen.getByTestId("quiz-explanation")).toBeInTheDocument();
  });

  it("un paso puede llevar su dibujo a mano", () => {
    const drawn: QuizItem = { ...item(1), steps: [{ say: "Se satura el núcleo", figure: "curva-saturacion" }, { say: "Y por eso" }] };
    render(<TopicQuiz id="t-fig" title="Test; Prueba" items={[drawn]} />);
    fireEvent.click(screen.getByRole("button", { name: /c1/ }));
    const figure = screen.getByTestId("quiz-figure");
    expect(figure).toHaveAttribute("data-figure", "curva-saturacion");
    expect(figure.closest("li")!.textContent).toContain("Paso 1.");
  });

  it("al corregir, cada opción que no vale tiene un «¿por qué no?» que se despliega", () => {
    const why: QuizItem = { ...item(1), optionWhy: ["No es a1", "No es b1", null, "No es d1"] };
    render(<TopicQuiz id="t-why" title="Test; Prueba" items={[why]} />);
    expect(screen.queryByTestId("quiz-why")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /b1/ }));
    const marks = screen.getAllByTestId("quiz-why");
    expect(marks).toHaveLength(3);
    expect(screen.queryByTestId("quiz-why-text")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Por qué no es la d)" }));
    expect(screen.getByTestId("quiz-why-text").textContent).toContain("No es d1");
    fireEvent.click(screen.getByRole("button", { name: "Por qué no es la a)" }));
    expect(screen.getAllByTestId("quiz-why-text")).toHaveLength(1);
    expect(screen.getByTestId("quiz-why-text").textContent).toContain("No es a1");
  });

  it("el test se puede abrir en una pregunta concreta", () => {
    render(<TopicQuiz id="t-start" title="Test; Prueba" items={[item(1), item(2), item(3)]} start={2} />);
    expect(screen.getByRole("heading", { name: "Pregunta 3" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /c3/ })).toBeInTheDocument();
  });

  it("no muestra puntos de navegación a la derecha y ofrece ir al resumen con recuento en directo", () => {
    render(<TopicQuiz id="t-nav" title="Test; Prueba" items={[item(1), item(2), item(3)]} />);
    expect(screen.queryByRole("navigation", { name: "Hojas del cuaderno" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /c1/ }));
    expect(screen.getByText("1 bien")).toBeInTheDocument();
    expect(screen.getByText("0 falladas")).toBeInTheDocument();
    next();
    fireEvent.click(screen.getByRole("button", { name: /a2/ }));
    expect(screen.getByText("1 bien")).toBeInTheDocument();
    expect(screen.getByText("1 fallada")).toBeInTheDocument();

    fireEvent.click(screen.getByTestId("quiz-go-summary"));
    expect(screen.getByTestId("quiz-summary")).toBeInTheDocument();
    expect(screen.queryByTestId("quiz-go-summary")).toBeNull();
  });

  it("el test se puede abrir directamente en el resumen", () => {
    render(<TopicQuiz id="t-resumen" title="Test; Prueba" items={[item(1), item(2)]} start={2} />);
    expect(screen.getByTestId("quiz-summary")).toBeInTheDocument();
    expect(screen.queryByTestId("quiz-go-summary")).toBeNull();
  });

  it("al repetir falladas conserva allAnswers de las acertadas y las borra al reiniciar", () => {
    render(<TopicQuiz id="t-keep" title="Test; Prueba" items={[item(1), item(2)]} />);
    fireEvent.click(screen.getByRole("button", { name: /c1/ }));
    next();
    fireEvent.click(screen.getByRole("button", { name: /a2/ }));
    fireEvent.click(screen.getByTestId("quiz-go-summary"));
    fireEvent.click(screen.getByRole("button", { name: "Repetir las falladas" }));
    const saved = JSON.parse(window.localStorage.getItem("eaxy:notebook:v1:quiz:t-keep")!);
    expect(saved.only).toEqual(["q2"]);
    expect(saved.allAnswers).toEqual({ q1: 2, q2: 0 });
    fireEvent.click(screen.getByRole("button", { name: "Volver al test completo" }));
    fireEvent.click(screen.getByRole("button", { name: /pulsa otra vez/ }));
    const resetSaved = JSON.parse(window.localStorage.getItem("eaxy:notebook:v1:quiz:t-keep")!);
    expect(resetSaved.allAnswers).toEqual({});
  });

  it("el simulacro saca 20 preguntas, una por hoja, y al corregir cuenta aciertos, fallos y en blanco, sin nota", () => {
    const items = Array.from({ length: 30 }, (_, k) => item(k));
    render(<ExamQuiz id="e" title="Simulacro de test" items={items} />);
    expect(screen.queryByRole("navigation", { name: "Hojas del cuaderno" })).toBeNull();
    expect(screen.getByTestId("quiz-go-summary")).toHaveTextContent("Resumen y corregir");
    const answer = (pattern: RegExp) => {
      const option = screen.getAllByRole("button").find((b) => b.classList.contains("qz-option") && pattern.test(b.textContent ?? ""))!;
      fireEvent.click(option);
    };
    // Bien las dos primeras (la correcta es la «c…») y mal la tercera.
    answer(/c\d+$/);
    next();
    answer(/c\d+$/);
    next();
    answer(/a\d+$/);
    fireEvent.click(screen.getByTestId("quiz-go-summary"));
    expect(screen.getByTestId("exam-correct").textContent).toContain(`Contestadas 3 de ${EXAM_SIZE}`);
    expect(screen.getByTestId("exam-correct").textContent).not.toMatch(/suma|resta|punto/);
    fireEvent.click(screen.getByRole("button", { name: "Corregir" }));
    const score = screen.getByTestId("exam-score").textContent;
    expect(screen.getByRole("heading", { name: "Resultado del simulacro" })).toBeInTheDocument();
    expect(score).toContain("2 de 20");
    expect(score).not.toMatch(/nota|punto|sobre 10|[+−]\d/i);
    expect(score).toContain("2 aciertos");
    expect(score).toContain("1 fallo");
    expect(score).toContain("17 en blanco");
  });

  it("el simulacro reparte las preguntas por igual entre los temas", () => {
    const items = Array.from({ length: 5 }, (_, t) =>
      Array.from({ length: t === 0 ? 30 : 6 }, (_, k) => ({ ...item(t * 100 + k), topicLabel: `Tema ${t + 1}` })),
    ).flat();
    render(<ExamQuiz id="reparto" title="Simulacro de test" items={items} />);
    const key = Object.keys(window.localStorage).find((k) => k.includes("exam:reparto"))!;
    const ids: string[] = JSON.parse(window.localStorage.getItem(key)!).ids;
    expect(ids).toHaveLength(20);
    const perTopic = [0, 1, 2, 3, 4].map((t) => ids.filter((x) => Math.floor(Number(x.slice(1)) / 100) === t).length);
    expect(perTopic).toEqual([4, 4, 4, 4, 4]);
  });
});

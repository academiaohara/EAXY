import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { notebookKey } from "@/components/lesson/notebook/state";
import {
  UniversitySubjectWorkspace,
  type WorkspaceTopic,
} from "@/components/university/subject-workspace";

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

const TEST_ID = "uni-test:maquinas-electricas:tema-1";

function buildTopic(): WorkspaceTopic {
  return {
    slug: "tema-1",
    number: 1,
    title: "Transformadores",
    term: 1,
    summary: "Resumen del tema",
    lessons: [
      {
        slug: "flujo-tension-espiras",
        title: "Flujo, tensión y espiras",
        summary: "Relación entre tensión y flujo.",
        href: "/universidad/maquinas-electricas/tema-1/flujo-tension-espiras",
        progressId: "uni-me-l01",
      },
    ],
    exercises: 0,
    exercisesHref: null,
    exerciseList: [],
    testCount: 3,
    testHref: "/universidad/maquinas-electricas/tema-1/test",
    testId: TEST_ID,
    questions: [
      {
        id: "q1",
        answer: 2,
        q: "Un transformador tiene $\\varepsilon_{cc} = 6\\,\\%$ y factor $\\cos\\varphi = 0{,}8$ con un enunciado suficientemente largo como para comprobar que no se recorta en dos líneas al mostrarse en la lista de práctica.",
        lessonTitle: "Flujo, tensión y espiras",
        href: "/universidad/maquinas-electricas/tema-1/test?pregunta=1",
      },
      {
        id: "q2",
        answer: 1,
        q: "¿Por qué el núcleo es ferromagnético?",
        lessonTitle: "Flujo, tensión y espiras",
        href: "/universidad/maquinas-electricas/tema-1/test?pregunta=2",
      },
      {
        id: "q3",
        answer: 0,
        q: "¿Qué ocurre en vacío?",
        lessonTitle: "Flujo, tensión y espiras",
        href: "/universidad/maquinas-electricas/tema-1/test?pregunta=3",
      },
    ],
  };
}

describe("UniversitySubjectWorkspace; lista de preguntas de test", () => {
  it("renderiza fórmulas LaTeX con KaTeX y muestra el enunciado completo sin recortar", () => {
    render(
      <UniversitySubjectWorkspace
        topics={[buildTopic()]}
        initialTopic="tema-1"
        initialMode="practica"
      />,
    );

    const card1 = screen.getByTestId("university-question-1");
    expect(card1.querySelector(".katex")).not.toBeNull();
    expect(card1.querySelector(".katex-html")?.textContent).not.toContain("\\varepsilon");
    expect(card1.textContent).not.toContain("$");
    expect(card1.textContent).toContain("al mostrarse en la lista de práctica.");
    expect(card1.querySelector(".line-clamp-2")).toBeNull();
    expect(card1).toHaveAttribute("data-state", "unanswered");
    expect(screen.queryByTestId("university-test-summary-1")).toBeNull();
  });

  it("refleja el estado acertada / fallada en las tarjetas y muestra el resumen cuando hay respuestas", () => {
    window.localStorage.setItem(
      notebookKey(`quiz:${TEST_ID}`),
      JSON.stringify({
        round: 0,
        only: null,
        answers: { q1: 2, q2: 0 },
        allAnswers: { q1: 2, q2: 0 },
      }),
    );

    render(
      <UniversitySubjectWorkspace
        topics={[buildTopic()]}
        initialTopic="tema-1"
        initialMode="practica"
      />,
    );

    const card1 = screen.getByTestId("university-question-1");
    const card2 = screen.getByTestId("university-question-2");
    const card3 = screen.getByTestId("university-question-3");

    expect(card1).toHaveAttribute("data-state", "right");
    expect(card1.textContent).toContain("Acertada");
    expect(card2).toHaveAttribute("data-state", "wrong");
    expect(card2.textContent).toContain("Fallada");
    expect(card3).toHaveAttribute("data-state", "unanswered");

    expect(screen.getByText("1 acertada")).toBeInTheDocument();
    expect(screen.getByText("1 fallada")).toBeInTheDocument();
    expect(screen.getByTestId("university-test-summary-1")).toHaveAttribute(
      "href",
      "/universidad/maquinas-electricas/tema-1/test?resumen=1",
    );
  });

  it("soporta formato antiguo :0, mantiene acertadas en vuelta de falladas y limpia tras reiniciar", () => {
    const legacyKey = notebookKey(`quiz:${TEST_ID}:0`);
    window.localStorage.setItem(legacyKey, JSON.stringify({ answers: { q1: 2 } }));

    render(
      <UniversitySubjectWorkspace
        topics={[buildTopic()]}
        initialTopic="tema-1"
        initialMode="practica"
      />,
    );

    expect(screen.getByTestId("university-question-1")).toHaveAttribute("data-state", "right");

    const primaryKey = notebookKey(`quiz:${TEST_ID}`);
    act(() => {
      window.localStorage.setItem(
        primaryKey,
        JSON.stringify({
          round: 1,
          only: ["q2"],
          answers: {},
          allAnswers: { q1: 2, q2: 0 },
        }),
      );
      window.dispatchEvent(new StorageEvent("storage", { key: primaryKey }));
    });

    expect(screen.getByTestId("university-question-1")).toHaveAttribute("data-state", "right");
    expect(screen.getByTestId("university-question-2")).toHaveAttribute("data-state", "wrong");

    act(() => {
      window.localStorage.setItem(
        primaryKey,
        JSON.stringify({
          round: 2,
          only: null,
          answers: {},
          allAnswers: {},
        }),
      );
      window.dispatchEvent(new StorageEvent("storage", { key: primaryKey }));
    });

    expect(screen.getByTestId("university-question-1")).toHaveAttribute("data-state", "unanswered");
    expect(screen.getByTestId("university-question-2")).toHaveAttribute("data-state", "unanswered");
    expect(screen.queryByTestId("university-test-summary-1")).toBeNull();
  });

  it("permite cambiar al tab de test desde la vista de ejercicios", () => {
    const topic = buildTopic();
    topic.exercises = 1;
    topic.exercisesHref = "/universidad/maquinas-electricas/tema-1/ejercicios";
    topic.exerciseList = [
      {
        title: "Ejercicio 1",
        level: "basico",
        lessonTitle: "Flujo, tensión y espiras",
        lesson: 1,
        source: null,
        kind: null,
        href: "/universidad/maquinas-electricas/tema-1/ejercicios/1",
      },
    ];

    render(
      <UniversitySubjectWorkspace
        topics={[topic]}
        initialTopic="tema-1"
        initialMode="practica"
      />,
    );

    fireEvent.click(screen.getByTestId("university-practice-test"));
    expect(screen.getByTestId("university-question-1")).toBeInTheDocument();
  });
});

import { describe, expect, it } from "vitest";
import { getCourseBySlug } from "@/content";
import { buildReviewSession, getReviewTopics } from "@/lib/review/review-session";
import { isQuizStep } from "@/lib/lesson/types";

describe("buildReviewSession", () => {
  const course = getCourseBySlug("matematicas-1-eso")!;
  const topics = getReviewTopics(course).filter((topic) => topic.questionCount > 0);

  it("lista los temas con sus preguntas de repaso", () => {
    expect(topics.length).toBeGreaterThan(3);
  });

  it("solo usa preguntas, sin repetir ids, y respeta el número pedido", () => {
    const session = buildReviewSession({
      courseSlug: course.slug,
      topicSlugs: topics.slice(0, 3).map((topic) => topic.slug),
      count: 12,
      seed: 42,
    })!;
    expect(session.lesson.steps).toHaveLength(12);
    expect(session.lesson.steps.every((step) => isQuizStep(step) && step.type !== "explore")).toBe(true);
    const ids = session.lesson.steps.map((step) => step.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("es estable con la misma semilla y cambia con otra", () => {
    const request = { courseSlug: course.slug, topicSlugs: [topics[2].slug, topics[3].slug], count: 10 };
    const a = buildReviewSession({ ...request, seed: 7 })!.lesson.steps.map((step) => step.id);
    const b = buildReviewSession({ ...request, seed: 7 })!.lesson.steps.map((step) => step.id);
    const c = buildReviewSession({ ...request, seed: 8 })!.lesson.steps.map((step) => step.id);
    expect(a).toEqual(b);
    expect(a).not.toEqual(c);
  });

  it("devuelve null si el curso o los temas no existen", () => {
    expect(buildReviewSession({ courseSlug: "nada", topicSlugs: ["x"], count: 5, seed: 1 })).toBeNull();
    expect(buildReviewSession({ courseSlug: course.slug, topicSlugs: [], count: 5, seed: 1 })).toBeNull();
  });
});

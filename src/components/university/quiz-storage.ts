"use client";

import { useMemo, useSyncExternalStore } from "react";
import { notebookKey } from "@/components/lesson/notebook/state";

export type QuizRound = {
  round: number;
  /** Ids de las preguntas de esta vuelta (las falladas) o null para el test completo. */
  only: string[] | null;
  answers: Record<string, number>;
  /**
   * Última respuesta conocida de cada pregunta en el test completo (se conserva al repetir falladas para
   * mantener el estado de las acertadas en la lista exterior).
   */
  allAnswers?: Record<string, number>;
};

export const EMPTY_ROUND: QuizRound = {
  round: 0,
  only: null,
  answers: {},
  allAnswers: {},
};

export type QuestionStatus = "right" | "wrong" | "unanswered";

const noSubscribe = () => () => {};

function parseAnswers(
  raw: unknown,
  validIds?: Set<string>,
): Record<string, number> {
  const answers: Record<string, number> = {};
  if (raw && typeof raw === "object") {
    for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
      if ((!validIds || validIds.has(k)) && typeof v === "number") {
        answers[k] = v;
      }
    }
  }
  return answers;
}

export function readQuizRound(raw: unknown, validIds?: Set<string>): QuizRound {
  const saved = raw as Partial<QuizRound> | null;
  const only = Array.isArray(saved?.only)
    ? saved.only.filter(
        (x): x is string =>
          typeof x === "string" && (!validIds || validIds.has(x)),
      )
    : null;
  const answers = parseAnswers(saved?.answers, validIds);
  const hasAllAnswers =
    saved?.allAnswers !== undefined &&
    saved.allAnswers !== null &&
    typeof saved.allAnswers === "object";
  const allAnswers = hasAllAnswers
    ? parseAnswers(saved.allAnswers, validIds)
    : { ...answers };
  return {
    round: Number(saved?.round) || 0,
    only: only && only.length > 0 ? only : null,
    answers,
    allAnswers,
  };
}

/** Respuestas guardadas con el formato anterior (una clave por vuelta): se recogen las de la primera. */
export function readLegacyQuizRound(id: string): unknown {
  try {
    const old = window.localStorage.getItem(notebookKey(`quiz:${id}:0`));
    return old
      ? {
          round: 0,
          only: null,
          answers: (JSON.parse(old) as { answers?: unknown }).answers,
        }
      : null;
  } catch {
    return null;
  }
}

export function readStoredQuizRound(
  id: string,
  validIds?: Set<string>,
): QuizRound {
  try {
    const primaryKey = notebookKey(`quiz:${id}`);
    const raw = window.localStorage.getItem(primaryKey);
    if (raw !== null) {
      return readQuizRound(JSON.parse(raw), validIds);
    }
    const legacy = readLegacyQuizRound(id);
    if (legacy !== null) {
      return readQuizRound(legacy, validIds);
    }
  } catch {
    /* Sin almacenamiento o JSON inválido: se parte de cero. */
  }
  return EMPTY_ROUND;
}

export function questionStatus(
  round: QuizRound,
  id: string,
  answer: number,
): QuestionStatus {
  const chosen = round.answers[id] ?? round.allAnswers?.[id];
  if (typeof chosen !== "number") return "unanswered";
  return chosen === answer ? "right" : "wrong";
}

function createQuizRoundStore(testId: string | null) {
  if (!testId) {
    return {
      read: () => EMPTY_ROUND,
      server: () => EMPTY_ROUND,
      subscribe: noSubscribe,
    };
  }
  const primaryKey = notebookKey(`quiz:${testId}`);
  const legacyKey = notebookKey(`quiz:${testId}:0`);
  let snapshot: QuizRound = EMPTY_ROUND;
  let lastPrimary: string | null | undefined;
  let lastLegacy: string | null | undefined;

  const read = (): QuizRound => {
    try {
      const primary = window.localStorage.getItem(primaryKey);
      const legacy = primary === null ? window.localStorage.getItem(legacyKey) : null;
      if (primary !== lastPrimary || legacy !== lastLegacy) {
        lastPrimary = primary;
        lastLegacy = legacy;
        if (primary !== null) {
          snapshot = readQuizRound(JSON.parse(primary));
        } else if (legacy !== null) {
          const parsed = JSON.parse(legacy) as { answers?: unknown };
          snapshot = readQuizRound({
            round: 0,
            only: null,
            answers: parsed?.answers,
          });
        } else {
          snapshot = EMPTY_ROUND;
        }
      }
    } catch {
      snapshot = EMPTY_ROUND;
    }
    return snapshot;
  };

  const subscribe = (listener: () => void) => {
    const onStorage = (event: StorageEvent) => {
      if (
        event.key === primaryKey ||
        event.key === legacyKey ||
        event.key === null
      ) {
        listener();
      }
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") listener();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("focus", listener);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", listener);
      document.removeEventListener("visibilitychange", onVisible);
    };
  };

  return {
    read,
    server: () => EMPTY_ROUND,
    subscribe,
  };
}

/** Lee en directo el estado guardado del test de un tema (con soporte para la clave antigua `:0`). */
export function useTopicQuizRound(testId: string | null): QuizRound {
  const store = useMemo(() => createQuizRoundStore(testId), [testId]);
  return useSyncExternalStore(store.subscribe, store.read, store.server);
}

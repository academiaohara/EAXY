"use client";

import Link from "next/link";
import { useState } from "react";
import { ExerciseRenderer } from "@/components/exercises/exercise-renderer";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { ExerciseType } from "@/lib/exercise-engine/types";
import {
  APRENDER_HOME_HREF,
  stripLessonNumber,
} from "@/lib/navigation/learning-trail";

type ExercisePracticeProps = {
  exerciseId: string;
  type: ExerciseType;
  content: unknown;
  lessonId: string | null;
  lessonTitle: string | null;
};

export function ExercisePractice({
  exerciseId,
  type,
  content,
  lessonId,
  lessonTitle,
}: ExercisePracticeProps) {
  const [lessonCompleted, setLessonCompleted] = useState(false);

  return (
    <div
      className="mx-auto flex w-full max-w-4xl flex-col gap-8"
      data-testid="exercise-practice"
    >
      <header className="space-y-4">
        <Breadcrumbs
          items={[
            { label: "Mi curso", href: APRENDER_HOME_HREF },
            ...(lessonId && lessonTitle
              ? [
                  {
                    label: stripLessonNumber(lessonTitle),
                    href: `/aprender/leccion/${lessonId}`,
                  },
                ]
              : []),
            { label: "Ejercicio" },
          ]}
        />
        <div className="rounded-[2rem] bg-night-sky p-8 text-white shadow-[0_24px_64px_-44px_rgb(18_26_61/0.75)]">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-sky">
            Zona de práctica
          </p>
          <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight">
            Practicar
          </h1>
        </div>
      </header>

      {lessonCompleted ? (
        <Card
          className="border-cobalt-tint bg-cobalt-tint/30 p-4"
          data-testid="lesson-completed-banner"
        >
          <p className="font-medium">¡Lección completada!</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Has resuelto correctamente todos los ejercicios de esta lección.
          </p>
          {lessonId ? (
            <Button
              className="mt-4"
              variant="outline"
              nativeButton={false}
              render={<Link href={`/aprender/leccion/${lessonId}`} />}
            >
              Volver a la lección
            </Button>
          ) : null}
        </Card>
      ) : null}

      <Card className="rounded-[1.5rem] p-6">
        <ExerciseRenderer
          exerciseId={exerciseId}
          type={type}
          content={content}
          onAttemptResult={(result) => {
            if (result.lessonCompleted) {
              setLessonCompleted(true);
            }
          }}
        />
      </Card>
    </div>
  );
}

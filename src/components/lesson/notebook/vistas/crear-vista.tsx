"use client";

import type { ComponentType } from "react";
import { SolutionProvider } from "../solution";

/** Vista de las lecciones de una asignatura: solo conoce sus propias piezas. */
export function crearVista(piezas: Record<string, ComponentType>) {
  return function VistaAsignatura({ topic }: { topic: string }) {
    const Lesson = piezas[topic];
    if (!Lesson) return null;
    return (
      <SolutionProvider key={topic}>
        <Lesson />
      </SolutionProvider>
    );
  };
}

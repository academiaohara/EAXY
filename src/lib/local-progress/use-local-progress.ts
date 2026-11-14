"use client";

import { useSyncExternalStore } from "react";
import { readLocalProgress } from "@/lib/local-progress/storage";
import {
  LOCAL_PROGRESS_STORAGE_KEY,
  type LocalProgressStore,
} from "@/lib/local-progress/types";

const VACIO: LocalProgressStore = { version: 1, lessons: {}, exercises: {} };

// `useSyncExternalStore` exige la misma referencia mientras no cambie el dato: se guarda la última lectura junto a su texto crudo.
let crudoPrevio: string | null | undefined;
let lecturaPrevia: LocalProgressStore = VACIO;

function leer(): LocalProgressStore {
  let crudo: string | null = null;
  try {
    crudo = window.localStorage.getItem(LOCAL_PROGRESS_STORAGE_KEY);
  } catch {
    return VACIO;
  }
  if (crudo !== crudoPrevio) {
    crudoPrevio = crudo;
    lecturaPrevia = readLocalProgress();
  }
  return lecturaPrevia;
}

function suscribir(avisar: () => void): () => void {
  window.addEventListener("eaxy-local-progress-updated", avisar);
  window.addEventListener("storage", avisar);
  return () => {
    window.removeEventListener("eaxy-local-progress-updated", avisar);
    window.removeEventListener("storage", avisar);
  };
}

/**
 * Progreso guardado en el navegador. En el servidor y durante la hidratación devuelve el progreso vacío (lo mismo que pintó el
 * servidor) y justo después el real: así el HTML coincide y no hay error de hidratación.
 */
export function useLocalProgress(): LocalProgressStore {
  return useSyncExternalStore(suscribir, leer, () => VACIO);
}

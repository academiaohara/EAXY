"use client";

import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";

const CLAVE_CUADERNO = "eaxy-cuaderno";
const CLAVE_PIZARRA = "eaxy-pizarra";

export function esCursoMatematicas(courseSlug?: string | null): boolean {
  return Boolean(courseSlug && /^matematicas-/.test(courseSlug));
}

type CuadernoContextValue = {
  courseSlug?: string;
  force?: boolean;
};

const CuadernoContext = createContext<CuadernoContextValue>({});

export function CuadernoProvider({
  courseSlug,
  force,
  children,
}: {
  courseSlug?: string;
  force?: boolean;
  children: ReactNode;
}) {
  return (
    <CuadernoContext.Provider value={{ courseSlug, force }}>
      {children}
    </CuadernoContext.Provider>
  );
}

function leerOverrideCliente(): boolean | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("cuaderno") ?? params.get("pizarra");
    if (q === "0") {
      window.sessionStorage.setItem(CLAVE_CUADERNO, "0");
      return false;
    }
    if (q === "1") {
      window.sessionStorage.setItem(CLAVE_CUADERNO, "1");
      return true;
    }
    const stored =
      window.sessionStorage.getItem(CLAVE_CUADERNO) ??
      window.sessionStorage.getItem(CLAVE_PIZARRA);
    if (stored === "0") return false;
    if (stored === "1") return true;
    return null;
  } catch {
    return null;
  }
}

function esRutaMatematicas(): boolean {
  try {
    return /\/curso\/matematicas-/.test(window.location.pathname);
  } catch {
    return false;
  }
}

const subscribeNoop = () => () => {};

/**
 * Indica si el paso actual usa el sistema «Cuaderno de Matemáticas» (hoja cuadriculada con tinta nativa,
 * maquetación en dos columnas sin scroll y práctica guiada paso a paso).
 *
 * Por defecto solo se activa en cursos `matematicas-*`; Dibujo Técnico, Física y Tecnología conservan
 * sus formatos propios. Se puede forzar en pruebas con `<CuadernoProvider force>` o en navegador con
 * `?cuaderno=1` / `?cuaderno=0` (también admite el alias `?pizarra=1` / `?pizarra=0`).
 */
export function useCuaderno(): boolean {
  const { courseSlug, force } = useContext(CuadernoContext);
  const clientValue = useSyncExternalStore(
    subscribeNoop,
    () => {
      if (force !== undefined) return force;
      const override = leerOverrideCliente();
      if (override !== null) return override;
      if (courseSlug !== undefined) return esCursoMatematicas(courseSlug);
      return esRutaMatematicas();
    },
    () => (force !== undefined ? force : esCursoMatematicas(courseSlug)),
  );
  return clientValue;
}

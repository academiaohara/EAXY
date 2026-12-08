import type { ReactNode } from "react";
import { DESKTOP_MIN_WIDTH_PX } from "@/lib/layout/desktop-only";

type DesktopOnlyGateProps = {
  children: ReactNode;
};

/**
 * Oculta la aplicación en viewports estrechos (móvil/tablet pequeña).
 * Solo escritorio: ver AGENTS.md y `.cursor/rules/desktop-only.mdc`.
 */
export function DesktopOnlyGate({ children }: DesktopOnlyGateProps) {
  return (
    <>
      <div
        role="alert"
        aria-live="polite"
        className="bg-night-sky fixed inset-0 z-[100] flex flex-col items-center justify-center gap-5 px-8 text-center text-white md:hidden"
        data-testid="desktop-only-blocker"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/illi.svg" alt="illi education" className="h-16 w-auto" />
        <p className="font-brand text-3xl font-medium tracking-tight">Solo ordenador</p>
        <p className="max-w-md text-base text-white/65">
          illi no está disponible en móvil ni en pantallas pequeñas. Abre la web en un ordenador o
          amplía la ventana del navegador (mínimo {DESKTOP_MIN_WIDTH_PX}px de ancho).
        </p>
      </div>
      <div className="hidden min-h-full flex-col md:flex">{children}</div>
    </>
  );
}

import type { ReactNode } from "react";
import { BrandLogo } from "@/components/layout/brand-logo";
import { OrbitMark } from "@/components/marketing/orbit-mark";

type AuthShellProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function AuthShell({ title, description, children }: AuthShellProps) {
  return (
    <main className="campus-motion grid min-h-dvh flex-1 grid-cols-[minmax(0,1fr)_minmax(26rem,0.86fr)] bg-paper">
      <section className="bg-night-sky relative isolate flex min-h-full flex-col overflow-hidden p-12 text-white lg:p-16">
        <div className="ohara-stars pointer-events-none absolute inset-0 -z-10" aria-hidden />
        <OrbitMark className="pointer-events-none absolute -bottom-56 -right-56 -z-10 w-[44rem] opacity-70" />

        <BrandLogo className="w-fit" tone="dark" section="general" height={56} />

        <div className="my-auto max-w-xl space-y-6 py-16">
          <p className="font-brand text-5xl font-medium leading-[1.05] tracking-[-0.02em] lg:text-6xl">
            Aprende con calma.{" "}
            <em className="text-brand-gradient font-normal">Avanza con intención.</em>
          </p>
          <p className="max-w-md text-lg leading-relaxed text-white/60">
            Tu espacio para entender, practicar y ver cómo todo empieza a encajar.
          </p>
        </div>

        <p className="font-brand text-sm italic tracking-wide text-white/45">
          Matemáticas · Física · Tecnología · Dibujo técnico
        </p>
      </section>

      <section
        className="flex min-h-full items-center justify-center bg-white px-12 py-16"
        role="region"
        aria-labelledby="auth-shell-title"
      >
        <div className="w-full max-w-md">
          <header className="mb-9 space-y-3">
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.2em] text-indigo-brand">
              illi school
            </p>
            <h1
              id="auth-shell-title"
              className="font-brand text-[2.75rem] font-medium leading-tight tracking-[-0.02em] text-ink"
            >
              {title}
            </h1>
            <p className="leading-relaxed text-ink-muted">{description}</p>
          </header>
          {children}
        </div>
      </section>
    </main>
  );
}

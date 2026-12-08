import Link from "next/link";
import { LogOutIcon } from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";
import { Button } from "@/components/ui/button";
import { UniversityNav, type UniversityNavItem } from "@/components/university/university-nav";
import { UNIVERSITY_SUBJECTS, universityHref } from "@/content/university/catalog";
import { signOut } from "@/lib/auth/adult-actions";
import { getSessionUser } from "@/lib/auth/session";

const NAV_ITEMS: UniversityNavItem[] = [
  { key: "inicio", label: "Asignaturas", href: "/universidad" },
  ...UNIVERSITY_SUBJECTS.map((subject) => ({
    key: subject.slug,
    label: subject.title,
    href: universityHref(subject.slug),
  })),
];

/**
 * Marco de illi university: la misma cabecera blanca con menú en pastilla que School.
 * Dentro de una libreta (lección o ejercicios) la cabecera se oculta, como en School.
 */
export async function UniversityShell({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();

  return (
    <div
      className="campus-motion flex min-h-dvh flex-col bg-app-glow [&:has([data-testid=interactive-lesson-layout])_[data-app-chrome]]:hidden"
      data-testid="university-shell"
    >
      <div className="sticky top-0 z-30" data-app-chrome>
        <header className="border-b border-border/80 bg-white/80 backdrop-blur-xl">
          <div className="mx-auto grid h-16 w-full max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-6 lg:px-8">
            <BrandLogo className="justify-self-start" section="university" />
            <UniversityNav items={NAV_ITEMS} />
            <div className="flex items-center justify-self-end gap-2">
              {user ? (
                <form action={signOut}>
                  <Button type="submit" variant="ghost" size="sm" className="text-ink-muted" aria-label="Cerrar sesión">
                    <LogOutIcon aria-hidden />
                    <span className="hidden sm:inline">Salir</span>
                  </Button>
                </form>
              ) : (
                <>
                  <Button variant="ghost" size="sm" nativeButton={false} render={<Link href="/login" />}>
                    Entrar
                  </Button>
                  <Button
                    size="sm"
                    nativeButton={false}
                    className="hidden rounded-full bg-university px-4 text-white hover:bg-university/90 lg:inline-flex"
                    render={<Link href="/registro" />}
                  >
                    Crear cuenta
                  </Button>
                </>
              )}
            </div>
          </div>
        </header>
      </div>
      <main className="flex min-h-0 flex-1 flex-col">{children}</main>
    </div>
  );
}

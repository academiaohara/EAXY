import { ACCOUNT_ACCESS_ENABLED } from "@/lib/auth/access";
import Link from "next/link";
import { LogOutIcon } from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";
import { AppSwitcher } from "@/components/layout/app-switcher";
import { Button } from "@/components/ui/button";
import { UNIVERSITY_NAV_ITEMS, UniversityNav } from "@/components/university/university-nav";
import { signOut } from "@/lib/auth/adult-actions";
import { getSessionUser } from "@/lib/auth/session";
import { cn } from "@/lib/utils";

/**
 * Cabecera de illi university: en el Inicio va sobre el cielo rojo nocturno (`tone="dark"`);
 * dentro de Mis asignaturas, Catálogo, Perfil y las asignaturas, oscura y maciza (`solid`) sobre el papel claro.
 */
export async function UniversityHeader({
  tone = "light",
  solid = false,
}: {
  tone?: "light" | "dark";
  /** En las páginas interiores la barra oscura va maciza (con su propio cielo), no translúcida sobre la portada. */
  solid?: boolean;
}) {
  const user = await getSessionUser();
  const dark = tone === "dark";

  return (
    <header
      className={cn(
        "sticky top-0 z-30",
        dark
          ? solid
            ? "bg-night-bar-university isolate border-b border-white/[0.06]"
            : "border-b border-white/[0.07] bg-[#14040a]/70 backdrop-blur-xl"
          : "border-b border-ink/[0.08] bg-[#f8f7f5]/85 backdrop-blur-xl",
      )}
    >
      {solid ? <div className="ohara-stars pointer-events-none absolute inset-0 -z-10 opacity-40" aria-hidden /> : null}
      <div className="mx-auto grid h-16 w-full max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-6 lg:px-8">
        <BrandLogo className="justify-self-start" tone={tone} section="university" />
        <UniversityNav items={UNIVERSITY_NAV_ITEMS} tone={tone} />
        <div className="flex items-center justify-self-end gap-2">
          <AppSwitcher tone={tone} />
          {user ? (
            <form action={signOut}>
              <Button
                type="submit"
                variant="ghost"
                size="sm"
                className={dark ? "text-white/75 hover:bg-white/10 hover:text-white" : "text-ink-muted"}
                aria-label="Cerrar sesión"
              >
                <LogOutIcon aria-hidden />
                <span className="hidden sm:inline">Salir</span>
              </Button>
            </form>
          ) : ACCOUNT_ACCESS_ENABLED ? (
            <>
              <Button
                variant="ghost"
                size="sm"
                className={dark ? "text-white/75 hover:bg-white/10 hover:text-white" : undefined}
                nativeButton={false}
                render={<Link href="/login" />}
              >
                Entrar
              </Button>
              <Button
                size="sm"
                nativeButton={false}
                className={cn(
                  "hidden rounded-full px-4 lg:inline-flex",
                  dark ? "bg-white text-[#7a0020] hover:bg-[#ffe9e6]" : "bg-university text-white hover:bg-university/90",
                )}
                render={<Link href="/registro" />}
              >
                Crear cuenta
              </Button>
            </>
          ) : null}
        </div>
      </div>
    </header>
  );
}

/**
 * Marco interior de illi university: barra oscura como en el Inicio y fondo de papel claro.
 * Dentro de una libreta (lección o ejercicios) la cabecera se oculta, como en School.
 */
export async function UniversityShell({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="campus-motion bg-paper-wash-university flex min-h-dvh flex-col [&:has([data-testid=interactive-lesson-layout])_[data-app-chrome]]:hidden"
      data-testid="university-shell"
    >
      <div className="sticky top-0 z-30" data-app-chrome>
        <UniversityHeader tone="dark" solid />
      </div>
      <main className="flex min-h-0 flex-1 flex-col">{children}</main>
    </div>
  );
}

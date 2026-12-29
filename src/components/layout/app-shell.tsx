import { ACCOUNT_ACCESS_ENABLED } from "@/lib/auth/access";
import Link from "next/link";
import { LogOutIcon, UserRoundIcon } from "lucide-react";
import { AppNav } from "@/components/layout/app-nav";
import { AppSwitcher } from "@/components/layout/app-switcher";
import { BrandLogo } from "@/components/layout/brand-logo";
import { SearchCommand } from "@/components/search/search-command";
import { GuestProgressBanner } from "@/components/layout/guest-progress-banner";
import { signOut } from "@/lib/auth/adult-actions";
import { getSessionUser } from "@/lib/auth/session";
import { Button } from "@/components/ui/button";

type AppShellProps = {
  children: React.ReactNode;
};

function initials(name: string): string {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "?"
  );
}

export async function AppShell({ children }: AppShellProps) {
  const user = await getSessionUser();
  const isGuest = !user;

  const appChromeHeight = "4rem";

  return (
    <div
      className="campus-motion bg-paper-wash flex min-h-dvh flex-col [&:has([data-testid=interactive-lesson-layout])]:[--app-chrome-h:0px] [&:has([data-testid=interactive-lesson-layout])_[data-app-chrome]]:hidden"
      style={{ "--app-chrome-h": appChromeHeight } as React.CSSProperties}
    >
      <div className="sticky top-0 z-30" data-app-chrome>
        <header className="bg-night-bar relative isolate border-b border-white/[0.06] text-white">
          <div className="ohara-stars pointer-events-none absolute inset-0 -z-10 opacity-40" aria-hidden />
          <div className="mx-auto grid h-16 w-full max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-6 lg:px-8">
            <BrandLogo className="justify-self-start" tone="dark" />

            <AppNav tone="dark" />

            <div className="flex items-center justify-self-end gap-2 sm:gap-3">
              <SearchCommand tone="dark" />
              <AppSwitcher tone="dark" />
              {user ? (
                <>
                  <Link
                    href="/perfil"
                    data-testid="app-profile-link"
                    aria-label="Tu perfil y progreso"
                    className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 outline-none transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/50 lg:pr-3"
                  >
                    <span
                      className="flex size-8 items-center justify-center rounded-full bg-brand-gradient text-xs font-bold text-white shadow-sm ring-2 ring-white/20"
                      aria-hidden
                    >
                      {initials(user.displayName)}
                    </span>
                      <span className="hidden text-sm font-medium text-white/85 xl:block">{user.displayName}</span>
                  </Link>
                  <form action={signOut}>
                    <Button
                      type="submit"
                      variant="ghost"
                      size="sm"
                      className="text-white/75 hover:bg-white/10 hover:text-white"
                      aria-label="Cerrar sesión"
                    >
                      <LogOutIcon aria-hidden />
                      <span className="hidden sm:inline">Salir</span>
                    </Button>
                  </form>
                </>
              ) : (
                <>
                  <Link
                    href="/perfil"
                    data-testid="app-profile-link"
                    aria-label="Mi progreso"
                    title="Mi progreso"
                    className="flex size-8 items-center justify-center rounded-full text-white/70 outline-none transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white/50"
                  >
                    <UserRoundIcon className="size-[18px]" aria-hidden />
                  </Link>
                  {ACCOUNT_ACCESS_ENABLED ? (
                    <>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-white/75 hover:bg-white/10 hover:text-white"
                        nativeButton={false}
                        render={<Link href="/login" />}
                      >
                        Entrar
                      </Button>
                      <Button
                        size="sm"
                        variant="brand"
                        nativeButton={false}
                        className="hidden rounded-full px-4 lg:inline-flex"
                        render={<Link href="/registro" />}
                      >
                        Crear cuenta
                      </Button>
                    </>
                  ) : null}
                </>
              )}
            </div>
          </div>
        </header>
      </div>

      <main className="flex min-h-0 flex-1 flex-col overflow-hidden [&:has([data-testid=interactive-lesson-layout])]:pb-0">
        {children}
      </main>

      {isGuest && ACCOUNT_ACCESS_ENABLED ? (
        <div className="sticky bottom-0 z-30" data-app-chrome>
          <GuestProgressBanner />
        </div>
      ) : null}
    </div>
  );
}

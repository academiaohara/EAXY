import { ACCOUNT_ACCESS_ENABLED } from "@/lib/auth/access";
import Link from "next/link";
import { AppNav } from "@/components/layout/app-nav";
import { AppSwitcher } from "@/components/layout/app-switcher";
import { BrandLogo } from "@/components/layout/brand-logo";
import { SearchCommand } from "@/components/search/search-command";
import { signOut } from "@/lib/auth/adult-actions";
import { getSessionUser } from "@/lib/auth/session";
import { Button } from "@/components/ui/button";
import type { BrandSection } from "@/lib/brand/illi";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  variant?: "marketing" | "minimal";
  /** «dark» se integra en un hero nocturno (fondo bg-night-sky). */
  tone?: "light" | "dark";
  /** Logotipo de la sección: general (portada) o instituto. */
  section?: BrandSection;
};

export async function SiteHeader({
  variant = "marketing",
  tone = "light",
  section = "school",
}: SiteHeaderProps) {
  const user = await getSessionUser();
  const dark = tone === "dark";

  return (
    <header
      className={cn(
        "sticky top-0 z-30 backdrop-blur-xl",
        dark
          ? "border-b border-white/[0.07] bg-night/70"
          : "border-b border-border/80 bg-white/80",
      )}
    >
      <div className="mx-auto grid h-[4.25rem] w-full max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-6 lg:px-8">
        <BrandLogo className="justify-self-start" tone={tone} section={section} />

        {variant === "marketing" ? <AppNav tone={tone} /> : <span />}

        <div className="flex items-center justify-self-end gap-2">
          <SearchCommand tone={tone} />
          <AppSwitcher tone={tone} />
          {user ? (
            <>
              <form action={signOut}>
                <Button
                  type="submit"
                  variant="ghost"
                  size="sm"
                  className={dark ? "text-white/75 hover:bg-white/10 hover:text-white" : undefined}
                >
                  Salir
                </Button>
              </form>
              <Button
                size="sm"
                variant="brand"
                className="rounded-full px-4"
                nativeButton={false}
                render={<Link href="/aprender" />}
              >
                Ir a Mi curso
              </Button>
            </>
          ) : (
            <>
              {ACCOUNT_ACCESS_ENABLED ? (
                <Button
                  variant="ghost"
                  size="sm"
                  className={dark ? "text-white/75 hover:bg-white/10 hover:text-white" : undefined}
                  nativeButton={false}
                  render={<Link href="/login" />}
                >
                  Entrar
                </Button>
              ) : null}
              <Button
                size="sm"
                variant="brand"
                className="rounded-full px-4"
                nativeButton={false}
                render={<Link href="/aprender" />}
              >
                Empezar gratis
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

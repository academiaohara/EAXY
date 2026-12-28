"use client";

import { Popover } from "@base-ui/react/popover";
import { BookOpenIcon, GripIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SUNE_ENGLISH_URL } from "@/content/comunidad/apuntes";
import { BRAND_HOME, BRAND_LABELS, BRAND_LOGOS } from "@/lib/brand/illi";
import { cn } from "@/lib/utils";

const APPS = [
  { id: "school", name: BRAND_LABELS.school, detail: "ESO y Bachillerato", href: BRAND_HOME.school, logo: BRAND_LOGOS.school },
  { id: "university", name: BRAND_LABELS.university, detail: "Grado", href: BRAND_HOME.university, logo: BRAND_LOGOS.university },
  { id: "apuntes", name: "Banco de apuntes", detail: "EPI Gijón", href: "/comunidad", logo: null },
  { id: "sune", name: "Sune English", detail: "Inglés", href: SUNE_ENGLISH_URL, logo: "/brand/sune-english.svg" },
] as const;

/** Botón de la cabecera para saltar entre los programas: School, University, apuntes y Sune English. */
export function AppSwitcher({ tone = "light" }: { tone?: "light" | "dark" }) {
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger
        aria-label="Cambiar de programa"
        title="Cambiar de programa"
        data-testid="app-switcher"
        className={cn(
          "flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full outline-none transition-colors focus-visible:ring-2",
          tone === "dark"
            ? "text-white/70 hover:bg-white/10 hover:text-white focus-visible:ring-white/50"
            : "text-ink-muted hover:bg-ink/5 hover:text-ink focus-visible:ring-ink/30",
        )}
      >
        <GripIcon className="size-[18px]" aria-hidden />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner align="end" sideOffset={10} className="z-50">
          <Popover.Popup className="grid w-[19rem] grid-cols-2 gap-1 rounded-2xl border border-ink/10 bg-white p-2 text-ink shadow-xl outline-none">
            {APPS.map((app) => {
              const external = app.href.startsWith("http");
              const current = !external && (pathname === app.href || pathname.startsWith(`${app.href}/`));
              return (
                <Link
                  key={app.id}
                  href={app.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-current={current ? "page" : undefined}
                  data-testid={`app-switcher-${app.id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex flex-col items-center gap-1 rounded-xl px-2 py-3 text-center outline-none transition-colors hover:bg-ink/5 focus-visible:ring-2 focus-visible:ring-ink/30",
                    current && "bg-ink/[0.06]",
                  )}
                >
                  <span className="flex h-12 w-full items-center justify-center" aria-hidden>
                    {app.logo ? (
                      <Image src={app.logo} alt="" width={84} height={48} unoptimized className="h-12 w-[5.25rem] object-contain" />
                    ) : (
                      <span className="flex size-11 items-center justify-center rounded-xl bg-night text-white">
                        <BookOpenIcon className="size-5" />
                      </span>
                    )}
                  </span>
                  <span className="text-[13px] font-semibold leading-tight">{app.name}</span>
                  <span className="text-[11px] text-ink-muted">{app.detail}</span>
                </Link>
              );
            })}
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  APP_DESTINATIONS,
  getActiveAppDestination,
} from "@/lib/navigation/app-destinations";
import { cn } from "@/lib/utils";

type AppNavProps = {
  tone?: "light" | "dark";
};

export function AppNav({ tone = "light" }: AppNavProps) {
  const active = getActiveAppDestination(usePathname());
  const dark = tone === "dark";

  return (
    <nav
      className={cn(
        "flex items-center gap-0.5 justify-self-center rounded-full p-1 backdrop-blur",
        dark
          ? "border border-white/10 bg-white/[0.05]"
          : "border border-border bg-white/70 shadow-[0_10px_30px_-22px_rgb(18_26_61/0.5)]",
      )}
      aria-label="Navegación principal"
      data-testid="app-nav"
    >
      {APP_DESTINATIONS.map((destination) => {
        const isActive = active === destination.key;
        return (
          <Link
            key={destination.key}
            href={destination.href}
            aria-current={isActive ? "page" : undefined}
            data-testid={`app-nav-${destination.key}`}
            className={cn(
              "inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-semibold transition-all outline-none focus-visible:ring-2 focus-visible:ring-indigo-brand/50 lg:px-4 lg:text-sm",
              dark
                ? isActive
                  ? "bg-white text-night shadow-sm"
                  : "text-white/65 hover:bg-white/10 hover:text-white"
                : isActive
                  ? "bg-ink text-white shadow-sm"
                  : "text-ink-muted hover:bg-cobalt-tint hover:text-ink",
            )}
          >
            {destination.label}
          </Link>
        );
      })}
    </nav>
  );
}

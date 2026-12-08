export type AppDestinationKey = "inicio" | "aprender" | "explorar" | "repasar" | "progreso";

export type AppDestination = {
  key: AppDestinationKey;
  label: string;
  href: string;
};

export const APP_DESTINATIONS: readonly AppDestination[] = [
  { key: "inicio", label: "Inicio", href: "/school" },
  { key: "aprender", label: "Mi curso", href: "/aprender" },
  { key: "explorar", label: "Explorar", href: "/aprender/explorar" },
  { key: "repasar", label: "Repasar", href: "/repasar" },
  { key: "progreso", label: "Mi progreso", href: "/perfil" },
];

export function getActiveAppDestination(
  pathname: string | null | undefined,
): AppDestinationKey | null {
  if (!pathname) {
    return null;
  }
  if (pathname === "/school") {
    return "inicio";
  }
  if (pathname === "/aprender/explorar" || pathname.startsWith("/aprender/materia/")) {
    return "explorar";
  }
  if (pathname === "/aprender" || pathname.startsWith("/aprender/")) {
    return "aprender";
  }
  if (
    pathname === "/repasar" ||
    pathname.startsWith("/repasar/") ||
    pathname === "/practicar" ||
    pathname.startsWith("/practicar/")
  ) {
    return "repasar";
  }
  if (pathname === "/perfil" || pathname === "/progreso") {
    return "progreso";
  }
  return null;
}

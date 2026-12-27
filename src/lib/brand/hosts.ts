/**
 * Subdominios de illi education. Con `ILLI_ROOT_DOMAIN` (p. ej. «illi.com») el mismo proyecto sirve:
 *   illi.com             → portada de illi education
 *   school.illi.com      → illi school (su «/» es /school; el resto de rutas de School tal cual)
 *   university.illi.com  → illi university (su «/» es /universidad)
 * Las rutas de la casa (`/comunidad`) viven en el dominio raíz.
 * Sin la variable no hace nada (desarrollo y despliegues de vista previa).
 * Para probarlo en local: ILLI_ROOT_DOMAIN=localhost y abrir school.localhost:3000.
 */

export type HostSite = "root" | "school" | "university";

export type HostRoute =
  | { kind: "next" }
  | { kind: "rewrite"; pathname: string }
  | { kind: "redirect"; site: HostSite; pathname: string };

/** Rutas que sirven igual en cualquier subdominio: cuenta, API, ficheros y piezas de Next. */
const SHARED_PREFIXES = ["/login", "/registro", "/auth", "/api", "/brand", "/lesson", "/_next", "/preview"];

/** Rutas de illi education (dominio raíz), comunes a School y University. */
const ROOT_PREFIXES = ["/comunidad"];

const startsWithSegment = (pathname: string, prefix: string) =>
  pathname === prefix || pathname.startsWith(`${prefix}/`);

function isShared(pathname: string): boolean {
  if (SHARED_PREFIXES.some((prefix) => startsWithSegment(pathname, prefix))) return true;
  // Ficheros sueltos (favicon, robots.txt, sitemap.xml, imágenes…).
  return /\.[a-z0-9]+$/i.test(pathname);
}

/** Normaliza el dominio raíz: sin protocolo, sin puerto, sin «www.» y en minúsculas. */
export function normalizeRootDomain(value: string | null | undefined): string | null {
  const clean = value?.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "").replace(/:\d+$/, "").replace(/^www\./, "");
  return clean ? clean : null;
}

/** Qué parte de illi corresponde a un nombre de host (sin puerto). `null` si no es de este dominio. */
export function siteOfHost(hostname: string, rootDomain: string): HostSite | null {
  const host = hostname.toLowerCase().replace(/:\d+$/, "");
  if (host === rootDomain || host === `www.${rootDomain}`) return "root";
  if (host === `school.${rootDomain}`) return "school";
  if (host === `university.${rootDomain}`) return "university";
  return null;
}

/** Host completo (con puerto si lo había) de una parte de illi. */
export function hostOfSite(site: HostSite, rootDomain: string, port?: string): string {
  const name = site === "root" ? rootDomain : `${site}.${rootDomain}`;
  return port ? `${name}:${port}` : name;
}

/** Decide qué hacer con una petición según el subdominio y la ruta. */
export function resolveHostRoute(hostname: string, pathname: string, rootDomain: string | null): HostRoute {
  if (!rootDomain) return { kind: "next" };
  const site = siteOfHost(hostname, rootDomain);
  if (!site || isShared(pathname)) return { kind: "next" };

  const isUniversity = startsWithSegment(pathname, "/universidad");
  const isSchoolHome = startsWithSegment(pathname, "/school");
  const isRootPage = ROOT_PREFIXES.some((prefix) => startsWithSegment(pathname, prefix));

  if (isRootPage) return site === "root" ? { kind: "next" } : { kind: "redirect", site: "root", pathname };

  if (site === "root") {
    if (pathname === "/") return { kind: "next" };
    if (isUniversity) return { kind: "redirect", site: "university", pathname };
    if (isSchoolHome) return { kind: "redirect", site: "school", pathname: "/" };
    return { kind: "redirect", site: "school", pathname };
  }

  if (site === "school") {
    if (pathname === "/") return { kind: "rewrite", pathname: "/school" };
    if (isSchoolHome) return { kind: "redirect", site: "school", pathname: "/" };
    if (isUniversity) return { kind: "redirect", site: "university", pathname };
    return { kind: "next" };
  }

  // university
  if (pathname === "/") return { kind: "rewrite", pathname: "/universidad" };
  if (isUniversity) return { kind: "next" };
  if (isSchoolHome) return { kind: "redirect", site: "school", pathname: "/" };
  return { kind: "redirect", site: "school", pathname };
}

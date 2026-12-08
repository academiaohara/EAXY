import { NextResponse, type NextRequest } from "next/server";
import { hostOfSite, normalizeRootDomain, resolveHostRoute } from "@/lib/brand/hosts";

const LEARNING_PREFIXES = ["/aprender", "/practicar", "/progreso", "/perfil"];

function isLearningPath(pathname: string): boolean {
  return LEARNING_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

function isClassroomPath(pathname: string): boolean {
  return pathname === "/aulas" || pathname.startsWith("/aulas/");
}

function isStudentLoginPath(pathname: string): boolean {
  return pathname === "/entrar" || pathname.startsWith("/entrar/");
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Subdominios de illi (school. / university.): solo si ILLI_ROOT_DOMAIN está configurado.
  const rootDomain = normalizeRootDomain(process.env.ILLI_ROOT_DOMAIN);
  const host = request.headers.get("host") ?? request.nextUrl.host;
  const route = resolveHostRoute(host, pathname, rootDomain);
  if (route.kind === "rewrite") {
    const url = request.nextUrl.clone();
    url.pathname = route.pathname;
    return NextResponse.rewrite(url);
  }
  if (route.kind === "redirect" && rootDomain) {
    const url = request.nextUrl.clone();
    const port = host.match(/:(\d+)$/)?.[1];
    url.host = hostOfSite(route.site, rootDomain, port);
    url.pathname = route.pathname;
    return NextResponse.redirect(url);
  }

  if (isClassroomPath(pathname) || isStudentLoginPath(pathname)) {
    return NextResponse.redirect(new URL("/aprender", request.url));
  }

  if (isLearningPath(pathname)) {
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};

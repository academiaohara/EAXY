import { describe, expect, it } from "vitest";
import { hostOfSite, normalizeRootDomain, resolveHostRoute, siteOfHost } from "@/lib/brand/hosts";

const ROOT = "illi.com";

describe("subdominios de illi", () => {
  it("sin dominio raíz no toca nada", () => {
    expect(resolveHostRoute("localhost:3000", "/", null)).toEqual({ kind: "next" });
    expect(resolveHostRoute("school.illi.com", "/", null)).toEqual({ kind: "next" });
  });

  it("normaliza el dominio raíz", () => {
    expect(normalizeRootDomain(" https://www.Illi.com/ ")).toBe("illi.com");
    expect(normalizeRootDomain("localhost:3000")).toBe("localhost");
    expect(normalizeRootDomain("")).toBeNull();
  });

  it("reconoce cada parte por su host", () => {
    expect(siteOfHost("illi.com", ROOT)).toBe("root");
    expect(siteOfHost("www.illi.com", ROOT)).toBe("root");
    expect(siteOfHost("school.illi.com:443", ROOT)).toBe("school");
    expect(siteOfHost("university.illi.com", ROOT)).toBe("university");
    expect(siteOfHost("illi-preview.vercel.app", ROOT)).toBeNull();
    expect(hostOfSite("school", "localhost", "3000")).toBe("school.localhost:3000");
  });

  it("la raíz es la portada y reparte el resto", () => {
    expect(resolveHostRoute("illi.com", "/", ROOT)).toEqual({ kind: "next" });
    expect(resolveHostRoute("illi.com", "/school", ROOT)).toEqual({ kind: "redirect", site: "school", pathname: "/" });
    expect(resolveHostRoute("illi.com", "/aprender", ROOT)).toEqual({ kind: "redirect", site: "school", pathname: "/aprender" });
    expect(resolveHostRoute("illi.com", "/universidad/maquinas-electricas", ROOT)).toEqual({
      kind: "redirect",
      site: "university",
      pathname: "/universidad/maquinas-electricas",
    });
  });

  it("school sirve su portada en / y manda la universidad a su subdominio", () => {
    expect(resolveHostRoute("school.illi.com", "/", ROOT)).toEqual({ kind: "rewrite", pathname: "/school" });
    expect(resolveHostRoute("school.illi.com", "/school", ROOT)).toEqual({ kind: "redirect", site: "school", pathname: "/" });
    expect(resolveHostRoute("school.illi.com", "/aprender/explorar", ROOT)).toEqual({ kind: "next" });
    expect(resolveHostRoute("school.illi.com", "/universidad", ROOT)).toEqual({ kind: "redirect", site: "university", pathname: "/universidad" });
  });

  it("university sirve /universidad en / y manda School a su subdominio", () => {
    expect(resolveHostRoute("university.illi.com", "/", ROOT)).toEqual({ kind: "rewrite", pathname: "/universidad" });
    expect(resolveHostRoute("university.illi.com", "/universidad/maquinas-electricas/tema-1/test", ROOT)).toEqual({ kind: "next" });
    expect(resolveHostRoute("university.illi.com", "/aprender", ROOT)).toEqual({ kind: "redirect", site: "school", pathname: "/aprender" });
  });

  it("las rutas compartidas y los ficheros sirven en cualquier subdominio", () => {
    for (const host of ["illi.com", "school.illi.com", "university.illi.com"]) {
      expect(resolveHostRoute(host, "/login", ROOT)).toEqual({ kind: "next" });
      expect(resolveHostRoute(host, "/api/progress", ROOT)).toEqual({ kind: "next" });
      expect(resolveHostRoute(host, "/brand/illi.svg", ROOT)).toEqual({ kind: "next" });
      expect(resolveHostRoute(host, "/robots.txt", ROOT)).toEqual({ kind: "next" });
    }
  });

  it("/comunidad vive en el dominio raíz", () => {
    expect(resolveHostRoute("illi.com", "/comunidad", ROOT)).toEqual({ kind: "next" });
    expect(resolveHostRoute("school.illi.com", "/comunidad", ROOT)).toEqual({ kind: "redirect", site: "root", pathname: "/comunidad" });
    expect(resolveHostRoute("university.illi.com", "/comunidad", ROOT)).toEqual({ kind: "redirect", site: "root", pathname: "/comunidad" });
  });
});

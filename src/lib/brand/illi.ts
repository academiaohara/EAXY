/**
 * Identidad de marca illi.
 * illi education es la casa (portada en «/»); dentro, illi school (ESO y Bachillerato, azul, en /school)
 * e illi university (grado, rojo, en /universidad). Con dominio propio irán en subdominios:
 * school.<dominio> y university.<dominio>.
 * Las claves internas `eaxy-*` y las clases CSS `ohara-*` se mantienen a propósito.
 */
export const BRAND = {
  name: "illi education",
  school: "illi school",
  university: "illi university",
  tagline: "Ciencias para ESO y Bachillerato",
} as const;

/** Sección de la web: cada una lleva su logotipo. */
export type BrandSection = "general" | "school" | "university";

/** Logotipos por sección (sirven sobre fondo claro y oscuro). */
export const BRAND_LOGOS: Record<BrandSection, string> = {
  general: "/brand/illi.svg",
  school: "/brand/illi-school.svg",
  university: "/brand/illi-university.svg",
};

/** Nombre visible de cada sección. */
export const BRAND_LABELS: Record<BrandSection, string> = {
  general: BRAND.name,
  school: BRAND.school,
  university: BRAND.university,
};

/** Inicio de cada sección. */
export const BRAND_HOME: Record<BrandSection, string> = {
  general: "/",
  school: "/school",
  university: "/universidad",
};

/** Proporción del logotipo (ancho / alto) según el viewBox recortado de los SVG. */
export const BRAND_LOGO_RATIO = 60 / 40.5;

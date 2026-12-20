import { expect, test } from "@playwright/test";

test("la página principal carga correctamente", async ({ page }) => {
  await page.goto("/school");

  await expect(page).toHaveTitle(/illi/);
  await expect(
    page.getByRole("heading", { level: 1, name: /Las ciencias, por fin claras/ }),
  ).toBeVisible();
  await expect(page.getByTestId("school-home-mis-asignaturas")).toHaveAttribute(
    "href",
    "/aprender",
  );
  await expect(page.getByTestId("school-home-catalogo")).toHaveAttribute(
    "href",
    "/aprender/explorar",
  );
});

test("la cabecera de inicio enlaza a las secciones de la app", async ({
  page,
}) => {
  await page.goto("/school");

  await expect(page.getByTestId("app-nav-inicio")).toHaveAttribute("href", "/school");
  await expect(page.getByTestId("app-nav-inicio")).toHaveAttribute(
    "aria-current",
    "page",
  );
  await expect(page.getByTestId("app-nav-aprender")).toHaveAttribute(
    "href",
    "/aprender",
  );
  await expect(page.getByTestId("app-nav-explorar")).toHaveAttribute(
    "href",
    "/aprender/explorar",
  );
  await expect(page.getByTestId("app-nav-repasar")).toHaveAttribute(
    "href",
    "/repasar",
  );
  await expect(page.getByTestId("app-nav-progreso")).toHaveAttribute(
    "href",
    "/perfil",
  );
});

test("el logo de la app lleva a inicio", async ({ page }) => {
  await page.goto("/aprender");
  await page.getByRole("link", { name: "illi school, ir al inicio" }).click();

  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("enlaces de registro y login no devuelven 404", async ({ page }) => {
  await page.goto("/registro");
  await expect(
    page.getByRole("heading", { name: "Crear cuenta" }),
  ).toBeVisible();

  await page.goto("/login");
  await expect(
    page.getByRole("heading", { name: "Iniciar sesión" }),
  ).toBeVisible();
});

test("la portada de illi education reparte a school y university", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/illi education/);
  await expect(page.getByRole("link", { name: "Entrar en illi school" })).toHaveAttribute("href", "/school");
  await expect(page.getByRole("link", { name: "Entrar en illi university" })).toHaveAttribute("href", "/universidad");
});

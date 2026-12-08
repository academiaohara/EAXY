import { expect, test, type Page } from "@playwright/test";

const topics = ["pitagoras", "matrices", "derivadas", "integrales"];

const sheetTab = (page: Page, index: number) =>
  page.getByRole("button", { name: new RegExp(`^Hoja ${index + 1}:`) });

test("preserves the existing illi identity around the notebook pilots", async ({ page }, testInfo) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/illi school/);
  await expect(page.getByRole("link", { name: "illi education, ir al inicio", exact: true }).first()).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath("ohara-home-restored.png"), fullPage: false });
  await page.goto("/aprender/cuaderno");
  await expect(page).toHaveTitle(/illi school/);
  await expect(page.getByRole("link", { name: "illi school, ir al inicio", exact: true }).first()).toBeVisible();
});

for (const topic of topics) {
  test(`${topic}: every sheet renders as one readable paper with valid math`, async ({
    page,
  }, testInfo) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));
    await page.goto(`/aprender/cuaderno/${topic}`);
    await expect(page.getByTestId("notebook-reader")).toBeVisible();
    await expect(page.getByTestId("notebook-reader")).toHaveAttribute(
      "data-notebook-ready",
      "true",
    );
    const count = await page.locator(".nb-dot").count();
    expect(count).toBeGreaterThan(2);
    const heights: number[] = [];
    for (let index = 0; index < count; index++) {
      await sheetTab(page, index).click();
      const paper = page.locator(".nb-sheet");
      await expect(paper).toHaveCount(1);
      await expect(paper).toHaveAttribute(
        "aria-label",
        new RegExp(`^Hoja ${index + 1}:`),
      );
      await expect(paper.getByRole("heading").first()).toBeVisible();
      await expect(paper.locator(".katex-error")).toHaveCount(0);
      const dimensions = await paper.evaluate((element) => ({
        width: element.clientWidth,
        scrollWidth: element.scrollWidth,
        height: element.getBoundingClientRect().height,
      }));
      expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.width + 1);
      heights.push(Math.round(dimensions.height));
      await paper.screenshot({
        path: testInfo.outputPath(`${topic}-hoja-${index + 1}.png`),
        animations: "disabled",
      });
    }
    console.log(`${topic} sheet heights: ${heights.join(", ")}`);
    expect(pageErrors).toEqual([]);
  });
}

test("reader restores page, protects focused inputs and supports gestures", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto("/aprender/cuaderno/pitagoras");
  await expect(page.getByTestId("notebook-reader")).toHaveAttribute(
    "data-notebook-ready",
    "true",
  );
  const sheet = page.locator(".nb-sheet");
  await sheetTab(page, 1).click();
  await expect(sheet).toHaveAttribute("aria-label", /^Hoja 2:/);
  await page.reload();
  await expect(sheet).toHaveAttribute("aria-label", /^Hoja 2:/);
  await page.locator(".nb-page-heading").click();
  await page.keyboard.press("ArrowRight");
  await expect(sheet).toHaveAttribute("aria-label", /^Hoja 3:/);
  await sheetTab(page, 0).click();
  const input = page.locator(".nb-sheet input").first();
  await input.focus();
  await page.keyboard.press("ArrowRight");
  await expect(sheet).toHaveAttribute("aria-label", /^Hoja 1:/);
  await sheet.dispatchEvent("pointerdown", {
    pointerType: "touch",
    pointerId: 7,
    clientX: 400,
    clientY: 100,
  });
  await sheet.dispatchEvent("pointerup", {
    pointerType: "touch",
    pointerId: 7,
    clientX: 200,
    clientY: 105,
  });
  await expect(sheet).toHaveAttribute("aria-label", /^Hoja 2:/);
  await sheetTab(page, 0).click();
  const control = page.locator(".nb-number input").first();
  await control.dispatchEvent("pointerdown", {
    pointerType: "touch",
    pointerId: 8,
    clientX: 400,
    clientY: 100,
  });
  await control.dispatchEvent("pointerup", {
    pointerType: "touch",
    pointerId: 8,
    clientX: 200,
    clientY: 100,
  });
  await expect(sheet).toHaveAttribute("aria-label", /^Hoja 1:/);
  await page.setViewportSize({ width: 768, height: 900 });
  await expect(page.getByTestId("desktop-only-blocker")).toBeHidden();
});

test("derivadas: each sheet fills the screen without scrolling and explains step by step", async ({
  page,
}) => {
  await page.goto("/aprender/cuaderno/derivadas");
  await expect(page.getByTestId("notebook-reader")).toHaveAttribute(
    "data-notebook-ready",
    "true",
  );
  for (const size of [
    { width: 1366, height: 768 },
    { width: 1920, height: 1080 },
    { width: 1024, height: 768 },
    { width: 768, height: 1024 },
  ]) {
    await page.setViewportSize(size);
    for (let index = 0; index < 5; index++) {
      await sheetTab(page, index).click();
      const all = page
        .locator(".nb-beats")
        .getByRole("button", { name: "Ver todo", exact: true });
      if ((await all.count()) && (await all.isEnabled())) await all.click();
      const fit = await page.evaluate(() => {
        const content = document.querySelector(".nb-page-content")!;
        const sheet = document.querySelector(".nb-sheet")!.getBoundingClientRect();
        return {
          overflow: content.scrollHeight - content.clientHeight,
          inside: sheet.bottom <= window.innerHeight && sheet.right <= window.innerWidth,
        };
      });
      expect(fit, `${size.width}x${size.height} hoja ${index + 1}`).toEqual({
        overflow: 0,
        inside: true,
      });
    }
  }
  await page.setViewportSize({ width: 1366, height: 768 });
  await sheetTab(page, 1).click();
  await page.locator(".nb-page-heading").click();
  await expect(page.locator(".nb-beats-count")).toHaveText("4 / 4");
  await page.getByRole("button", { name: "Paso anterior" }).click();
  await page.getByRole("button", { name: "Paso anterior" }).click();
  await page.getByRole("button", { name: "Paso anterior" }).click();
  await expect(page.locator(".nb-beats-count")).toHaveText("1 / 4");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".nb-beats-count")).toHaveText("2 / 4");
  await page.keyboard.press("Space");
  await expect(page.locator(".nb-beats-count")).toHaveText("3 / 4", {
    timeout: 5000,
  });
});

test("construction follows real pointer dragging and survives navigation and reload", async ({
  page,
}) => {
  await page.goto("/aprender/cuaderno/pitagoras");
  await page.getByLabel("Cateto a", { exact: true }).fill("6");
  await page.getByLabel("Cateto a", { exact: true }).press("Enter");
  const handle = page.getByRole("button", { name: "A: cambia el cateto a" });
  const point = await handle.boundingBox();
  expect(point).not.toBeNull();
  await page.mouse.move(
    point!.x + point!.width / 2,
    point!.y + point!.height / 2,
  );
  await page.mouse.down();
  await page.mouse.move(
    point!.x + point!.width / 2 + 25,
    point!.y + point!.height / 2,
    { steps: 8 },
  );
  await page.mouse.up();
  const value = await page.getByLabel("Cateto a", { exact: true }).inputValue();
  expect(Number(value.replace(",", "."))).toBeGreaterThan(6);
  await sheetTab(page, 1).click();
  await sheetTab(page, 0).click();
  await expect(page.getByLabel("Cateto a", { exact: true })).toHaveValue(value);
  await page.reload();
  await expect(page.getByLabel("Cateto a", { exact: true })).toHaveValue(value);
  await page.getByRole("button", { name: "Restablecer", exact: true }).click();
  await expect(page.getByLabel("Cateto a", { exact: true })).toHaveValue("3");
});

test("every formula fits at the minimum desktop width", async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 768, height: 900 });
  const overflowing: string[] = [];
  for (const topic of topics) {
    await page.goto(`/aprender/cuaderno/${topic}`);
    await expect(page.getByTestId("notebook-reader")).toHaveAttribute(
      "data-notebook-ready",
      "true",
    );
    const count = await page.locator(".nb-dot").count();
    for (let index = 0; index < count; index++) {
      await sheetTab(page, index).click();
      await expect(page.locator(".nb-sheet")).toHaveAttribute(
        "aria-label",
        new RegExp(`^Hoja ${index + 1}:`),
      );
      const showAll = page
        .locator(".nb-sheet")
        .getByRole("button", { name: "Ver todo", exact: true });
      if (await showAll.count()) await showAll.click();
      const overflow = await page
        .locator(".nb-math")
        .evaluateAll((elements) =>
          elements
            .filter((element) => element.scrollWidth > element.clientWidth + 2)
            .map(
              (element) =>
                element.querySelector("annotation")?.textContent ?? "formula",
            ),
        );
      overflowing.push(
        ...overflow.map((tex) => `${topic} hoja ${index + 1}: ${tex}`),
      );
      await page.locator(".nb-sheet").screenshot({
        path: testInfo.outputPath(`${topic}-${index + 1}-768.png`),
        animations: "disabled",
      });
    }
  }
  expect(overflowing).toEqual([]);
});

test("a migrated course lesson opens the notebook full screen and back to its topic", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto(
    "/aprender/curso/matematicas-1-bachillerato/tema/derivadas/leccion/derivada-punto-1bach",
  );
  await expect(page.getByTestId("notebook-reader")).toHaveAttribute(
    "data-notebook-ready",
    "true",
  );
  // Sin la cabecera ni el aviso de la web: la lección ocupa la pantalla.
  await expect(page.locator("[data-app-chrome]").first()).toBeHidden();
  await expect(page.getByRole("heading", { name: "Derivada en un punto" })).toBeVisible();
  await page.getByRole("link", { name: /Derivadas/ }).first().click();
  await expect(page).toHaveURL(/\/tema\/derivadas$/);
  await expect(page.getByText("Cuaderno interactivo").first()).toBeVisible();
});

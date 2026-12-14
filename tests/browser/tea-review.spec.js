import { expect, test } from "@playwright/test";

test("anesthesiology review is searchable by syllabus point and topic", async ({
  page,
}, testInfo) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const response = await page.goto("/tea/roteiro-de-revisao/");
  expect(response.ok()).toBeTruthy();
  await expect(page).toHaveTitle(/Roteiro de revisão em Anestesiologia/);
  await expect(page.getByText(/Material de estudo do MD Strike/)).toBeVisible();
  await expect(page.getByRole("main").locator('a[href*="sbahq.org"]')).toHaveCount(0);
  await page.getByRole("link", { name: "Abrir roteiro de revisão" }).click();
  await expect(page).toHaveURL(/#tea\/revisao$/);
  const topics = page.locator("[data-tea-review-topic]:visible");
  await expect(topics).toHaveCount(43);
  await page.screenshot({ path: testInfo.outputPath("tea-revisao-desktop.png") });

  await page.setViewportSize({ width: 390, height: 844 });
  const search = page.getByRole("searchbox", { name: "Buscar por tema ou ponto" });
  await search.fill("P5");
  await expect(topics).toHaveText(/P5 · Via aérea/);
  await topics.locator("summary").click();
  await expect(topics.getByRole("link")).toHaveCount(0);
  expect(await page.locator("html").evaluate((html) => html.scrollWidth)).toBe(390);
  await page.screenshot({ path: testInfo.outputPath("tea-revisao-mobile.png") });
  const references = page.locator("details").filter({ hasText: "Referências técnicas" });
  const airwayReference = references.locator("a", { hasText: "DAS 2025" });
  await expect(airwayReference).toBeHidden();
  await references.locator("summary").click();
  await expect(airwayReference).toBeVisible();
  await references.locator("summary").click();

  await search.fill("hiperbarica");
  await expect(topics).toHaveText(/Medicina aeroespacial e hiperbárica/);
  await search.fill("sem correspondência");
  await expect(topics).toHaveCount(0);
  await expect(page.getByText("Nenhum tema encontrado.")).toBeVisible();
  await search.clear();
  await expect(topics).toHaveCount(43);

  await page.getByRole("link", { name: "Voltar ao mapa do TEA" }).click();
  await expect(page.getByRole("heading", { name: "Operação TEA" })).toBeVisible();
  await page.getByRole("link", { name: "Abrir roteiro de revisão" }).click();
  await expect(page).toHaveURL(/#tea\/revisao$/);

  await page.goto("/#maps");
  await page.getByRole("article").filter({
    has: page.getByRole("heading", { name: "Anestesiologia", exact: true }),
  }).getByRole("button", { name: "Explorar" }).click();
  await page.getByRole("dialog").getByRole("link", { name: "Abrir roteiro" }).click();
  await expect(page.getByRole("heading", { name: "Roteiro de revisão em Anestesiologia" })).toBeVisible();
  expect(errors).toEqual([]);
});

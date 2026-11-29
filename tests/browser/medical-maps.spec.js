import { expect, test } from "@playwright/test";
import { themes } from "../../assets/js/medical-quiz-content.js";

test("history and eponym maps provide sourced feedback and separate resumable rounds", async ({
  page,
}, testInfo) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#maps");
  const history = page.getByRole("link", {
    name: "Jogar História da Medicina",
  });
  const eponyms = page.getByRole("link", { name: "Jogar Epônimos" });
  await history.click();
  await expect(
    page.getByRole("heading", { name: themes["historia-medicina"].name }),
  ).toBeVisible();
  await expect(page.getByText("Questão 1 de 10")).toBeVisible();
  const prompt = page.locator("#coding-question");
  const historyPrompt = await prompt.textContent();
  const item = themes["historia-medicina"].questions.find(
    (question) => question.prompt === historyPrompt,
  );
  expect(item).toBeDefined();
  await page.getByRole("radio", { name: item.answer, exact: true }).check();
  await page.getByRole("button", { name: "Confirmar resposta" }).click();
  await expect(
    page.getByRole("heading", { name: "Você acertou" }),
  ).toBeFocused();
  await expect(
    page.getByRole("link", { name: item.source[0], exact: true }),
  ).toHaveAttribute("href", item.source[1]);

  await page.getByRole("link", { name: "Mapas", exact: true }).last().click();
  await eponyms.click();
  await expect(
    page.getByRole("heading", { name: themes.eponimos.name }),
  ).toBeVisible();
  await expect(page.getByText("Questão 1 de 10")).toBeVisible();
  const eponymPrompt = await prompt.textContent();
  const eponym = themes.eponimos.questions.find(
    (question) => question.prompt === eponymPrompt,
  );
  expect(eponym).toBeDefined();
  await page
    .getByRole("radio", { name: eponym.alternatives[0], exact: true })
    .check();
  await page.getByRole("button", { name: "Confirmar resposta" }).click();
  await expect(
    page.getByRole("heading", { name: "Confira a resposta" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: eponym.source[0], exact: true }),
  ).toHaveAttribute("href", eponym.source[1]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
  await page.screenshot({
    path: testInfo.outputPath("mapa-eponimos-mobile.png"),
  });

  await page.goto("/#maps/historia-medicina");
  await expect(prompt).toHaveText(historyPrompt);
  await expect(
    page.getByRole("heading", { name: "Você acertou" }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});

test("thematic study cards and quizzes share sources and keep independent progress", async ({
  page,
}, testInfo) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#study");
  await page.getByRole("link", { name: "Peptídeos", exact: true }).click();
  const cards = page.getByRole("region", { name: "Fichas de estudo" });
  const count = cards.getByRole("status");
  await expect(count).toHaveText("9 resultados");
  await cards
    .getByRole("combobox", { name: "Área" })
    .selectOption("Incretinas");
  const search = cards.getByRole("searchbox", { name: "Buscar termo" });
  await search.fill("glp1 endogeno");
  await expect(count).toHaveText("1 resultado");
  await cards.locator("summary").click();
  await expect(
    cards.getByRole("link", { name: "Kreymann et al.", exact: false }),
  ).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath("peptideos-mobile.png") });

  const prompt = page.locator("#coding-question");
  await page.getByRole("link", { name: "Treino", exact: true }).click();
  const peptidePrompt = await prompt.textContent();
  const peptide = themes.peptideos.questions.find(
    (item) => item.prompt === peptidePrompt,
  );
  await page.getByRole("radio", { name: peptide.answer, exact: true }).check();
  await page.getByRole("button", { name: "Confirmar resposta" }).click();
  await expect(
    page.getByRole("link", { name: peptide.source[0], exact: true }),
  ).toHaveAttribute("href", peptide.source[1]);

  await page.goBack();
  await expect(search).toHaveValue("glp1 endogeno");
  await expect(count).toHaveText("1 resultado");
  await expect(
    cards.getByRole("link", { name: "Kreymann et al.", exact: false }),
  ).toBeVisible();
  await cards.getByRole("link", { name: "Medicina da Obesidade" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Medicina da Obesidade",
  );
  await expect(count).toHaveText("8 resultados");
  await search.fill("pancreatite");
  await expect(count).toHaveText("1 resultado");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );

  await page.getByRole("link", { name: "Treino", exact: true }).click();
  const total = themes.obesidade.questions.length;
  for (let index = 0; index < total; index += 1) {
    await expect(
      page.getByText(`Questão ${index + 1} de ${total}`),
    ).toBeVisible();
    const text = await prompt.textContent();
    const item = themes.obesidade.questions.find(
      (question) => question.prompt === text,
    );
    const choice = index === 0 ? item.alternatives[0] : item.answer;
    await page.getByRole("radio", { name: choice, exact: true }).check();
    await page.getByRole("button", { name: "Confirmar resposta" }).click();
    await page
      .getByRole("button", {
        name: index + 1 === total ? "Ver resultado" : "Próxima questão",
      })
      .click();
  }
  await expect(
    page.getByRole("heading", { name: "Rodada concluída" }),
  ).toBeFocused();
  await expect(page.getByText("7/8", { exact: true })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Revise suas respostas" }),
  ).toBeVisible();
  await page.goto("/#maps/peptideos");
  await expect(prompt).toHaveText(peptidePrompt);
  await expect(
    page.getByRole("heading", { name: "Você acertou" }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});

test("eponym glossary expands the catalog and resumes a round saved before the update", async ({
  page,
}) => {
  const legacyQuestions = themes.eponimos.questions.slice(0, 10);
  const question = legacyQuestions[9];
  const items = legacyQuestions.map(({ id, answer, alternatives }) => ({
    id,
    options: [answer, ...alternatives],
    choice: answer,
  }));
  await page.addInitScript((savedItems) => {
    localStorage.setItem(
      "mdstrike_thematic_v1_guest",
      JSON.stringify({
        rounds: {
          eponimos: {
            cursor: 9,
            items: savedItems,
          },
        },
        records: {},
      }),
    );
  }, items);
  await page.goto("/#maps");
  await page.getByRole("link", { name: "Glossário de epônimos" }).click();
  const glossary = page.getByRole("region", { name: "Glossário" });
  const count = glossary.getByRole("status");
  await expect(count).toHaveText("18 resultados");
  await glossary.getByRole("combobox", { name: "Área" }).selectOption("Abdome");
  await expect(count).toHaveText("4 resultados");
  const search = glossary.getByRole("searchbox", { name: "Buscar termo" });
  await search.fill("meningite");
  await expect(count).toHaveText("0 resultados");
  await search.fill("descompressao");
  await expect(count).toHaveText("1 resultado");
  await glossary.locator("summary").click();
  await expect(
    glossary.getByRole("link", { name: "Diretriz sueca", exact: false }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Treino", exact: true }).click();
  await expect(page.locator("#coding-question")).toHaveText(question.prompt);
  await expect(
    page.getByRole("heading", { name: "Você acertou" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Ver resultado" }).click();
  await expect(page.getByText("10/10", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Nova rodada" }).click();
  await expect(page.getByText("Questão 1 de 10")).toBeVisible();
});

test("the calculator catalog filters by clinical area and handles selected units", async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#consulta/calculadoras");
  const search = page.getByRole("searchbox", { name: "Buscar calculadora" });
  const filter = page.getByRole("combobox", { name: "Área", exact: true });
  const count = page.locator("[data-resource-count]");
  await expect(count).toHaveText("20 resultados");
  await filter.selectOption("Renal");
  await expect(count).toHaveText("5 resultados");
  await search.fill("filtracao glomerular");
  await expect(count).toHaveText("1 resultado");

  const gfr = page.locator('[data-medical-calculator="ckd-epi-2021"]');
  await gfr.getByLabel("Idade (anos completos)").fill("55");
  await gfr.getByLabel("Creatinina sérica (mg/dL)").fill("0,7");
  await gfr.getByRole("button", { name: "Calcular" }).click();
  const sex = gfr.getByLabel("Sexo para a equação");
  await expect(sex).toHaveAttribute("aria-invalid", "true");
  await sex.selectOption("female");
  await gfr.getByRole("button", { name: "Calcular" }).click();
  await expect(gfr.locator("output")).toHaveText("102,1 mL/min/1,73 m²");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
  await page.screenshot({
    path: testInfo.outputPath("calculadora-renal-mobile.png"),
  });

  await filter.selectOption("Eletrólitos");
  await expect(count).toHaveText("0 resultados");
  await search.fill("ureia");
  const osmolality = page.locator('[data-medical-calculator="osmolalidade"]');
  await osmolality.getByLabel("Sódio sérico (mmol/L)").fill("140");
  await osmolality.getByLabel("Glicemia (mg/dL)").fill("90");
  await osmolality.getByLabel("Exame informado").selectOption("urea");
  await osmolality.getByLabel("Valor da ureia ou do BUN (mg/dL)").fill("59,92");
  await osmolality.getByRole("button", { name: "Calcular" }).click();
  await expect(osmolality.locator("output")).toHaveText("295 mOsm/kg");
  await osmolality.getByLabel("Exame informado").selectOption("bun");
  await expect(osmolality.locator("output")).toBeEmpty();

  await filter.selectOption("Respiratório");
  await search.fill("winter");
  await expect(count).toHaveText("1 resultado");
  const winter = page.locator('[data-medical-calculator="winter"]');
  await winter.getByLabel("Bicarbonato sérico (mmol/L)").fill("12,5");
  await winter.getByRole("button", { name: "Calcular" }).click();
  await expect(winter.locator("output")).toHaveText(
    "26,8 mmHg (faixa esperada de 24,8 a 28,8 mmHg)",
  );
  await winter.getByRole("button", { name: "Limpar" }).click();
  await expect(winter.locator("output")).toBeEmpty();
});

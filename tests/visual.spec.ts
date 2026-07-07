import { expect, test, type Page } from '@playwright/test';
import { LEVELS } from '../src/content/levels';

/** Responde correctamente la pregunta visible usando el contenido real. */
async function answerVisibleQuestion(page: Page): Promise<void> {
  const questionText = await page.locator('.lesson-body h2').innerText();
  const level = LEVELS[0];
  const question = level.quiz.find((q) => questionText.includes(q.question.slice(0, 40)));
  expect(question, `pregunta no encontrada: ${questionText}`).toBeTruthy();
  if (!question) return;
  await page.locator('.option').nth(question.correctIndex).click();
  await page.locator('#btn-check').click();
  await expect(page.locator('.verdict')).toContainText('CORRECTO');
  await page.locator('#btn-continue').click();
}

test('flujo completo: ruta → lección nivel 0 → aprobado → nodo 1 desbloqueado', async ({ page }) => {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.goto('/');

  // Ruta: 11 nodos, solo el 0 disponible.
  await expect(page.locator('.node')).toHaveCount(LEVELS.length);
  await expect(page.locator('.node.available')).toHaveCount(1);
  await expect(page.locator('.node.locked')).toHaveCount(LEVELS.length - 1);

  // Abrir briefing del nodo 0 y comenzar.
  await page.locator('[data-level="0"]').click();
  await expect(page.locator('.modal h2')).toContainText('MultiAgent Systems');
  await page.locator('#btn-begin').click();
  await page.waitForFunction(() => window.__TESINA_DIAGNOSTICS__?.screen === 'lesson');

  // Recorrer la lección: lecturas + preguntas (todas correctas).
  const level = LEVELS[0];
  const totalSteps = level.fragments.length + level.quiz.length;
  for (let step = 0; step < totalSteps; step++) {
    if (await page.locator('.options').count()) {
      await answerVisibleQuestion(page);
    } else {
      await expect(page.locator('.lesson-body h2')).toBeVisible();
      await page.locator('#btn-continue').click();
    }
  }

  // Resultado: superado, con habilidad desbloqueada.
  await expect(page.locator('.result-ring')).toContainText(`${level.quiz.length}/${level.quiz.length}`);
  await expect(page.locator('.skill-unlock')).toContainText(level.skillName);
  await page.locator('#btn-done').click();

  // De vuelta en la ruta: nodo 0 completado, nodo 1 desbloqueado.
  await expect(page.locator('.node.completed')).toHaveCount(1);
  await expect(page.locator('[data-level="1"]')).toBeVisible();

  // Glosario poblado tras la lección.
  await page.locator('[data-nav="glossary"]').click();
  await expect(page.locator('.gl-entry').first()).toBeVisible();

  // Progreso: XP acumulada y habilidad activa.
  await page.locator('[data-nav="progress"]').click();
  await expect(page.locator('.skill-row.on')).toHaveCount(1);

  const screenshot = await page.screenshot({ fullPage: true });
  await test.info().attach(`${test.info().project.name}-progreso`, {
    body: screenshot,
    contentType: 'image/png',
  });

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});

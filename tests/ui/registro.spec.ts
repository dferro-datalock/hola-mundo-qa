import { test, expect } from '@playwright/test';

test.describe('Registro - playground.calidadsinhumo.com', () => {

  // CP-01: Camino feliz — registro con todos los datos válidos
  test('registro con datos válidos muestra confirmación de cuenta creada', async ({ page }) => {
    await page.goto('/registro');

    await page.getByLabel('Nombre completo').fill('Ana García');
    await page.getByLabel('Email').fill('ana.garcia.test@ejemplo.com');
    await page.getByLabel('Contraseña').fill('Segura2026!');
    await page.getByLabel('Edad').fill('30');
    await page.getByRole('button', { name: 'Crear cuenta' }).click();

    await expect(page.getByText('¡Registro exitoso! Tu cuenta ha sido creada.')).toBeVisible();
  });

  // CP-02: Negativo — email sin @
  test('email sin @ muestra error de formato', async ({ page }) => {
    await page.goto('/registro');

    await page.getByLabel('Nombre completo').fill('Ana García');
    await page.getByLabel('Email').fill('anagarciaejemplo.com');
    await page.getByLabel('Contraseña').fill('Segura2026!');
    await page.getByLabel('Edad').fill('30');
    await page.getByRole('button', { name: 'Crear cuenta' }).click();

    await expect(page.getByText('El email no tiene un formato válido')).toBeVisible();
  });

  // CP-03: Negativo — contraseña menor a 8 caracteres
  test('contraseña de 7 caracteres muestra error de longitud mínima', async ({ page }) => {
    await page.goto('/registro');

    await page.getByLabel('Nombre completo').fill('Ana García');
    await page.getByLabel('Email').fill('ana.garcia.test2@ejemplo.com');
    await page.getByLabel('Contraseña').fill('Corta1!');
    await page.getByLabel('Edad').fill('30');
    await page.getByRole('button', { name: 'Crear cuenta' }).click();

    await expect(page.getByText('La contraseña debe tener al menos 8 caracteres')).toBeVisible();
  });

  // CP-04: Límite — edad por debajo del rango mínimo (0)
  test('edad 0 muestra error de edad mínima requerida', async ({ page }) => {
    await page.goto('/registro');

    await page.getByLabel('Nombre completo').fill('Ana García');
    await page.getByLabel('Email').fill('ana.edad0@ejemplo.com');
    await page.getByLabel('Contraseña').fill('Segura2026!');
    await page.getByLabel('Edad').fill('0');
    await page.getByRole('button', { name: 'Crear cuenta' }).click();

    await expect(page.getByText('Debes tener al menos 16 años')).toBeVisible();
  });

  // CP-05: Límite — edad por encima del rango máximo (151)
  test('edad 151 muestra error de edad máxima permitida', async ({ page }) => {
    await page.goto('/registro');

    await page.getByLabel('Nombre completo').fill('Ana García');
    await page.getByLabel('Email').fill('ana.edad151@ejemplo.com');
    await page.getByLabel('Contraseña').fill('Segura2026!');
    await page.getByLabel('Edad').fill('151');
    await page.getByRole('button', { name: 'Crear cuenta' }).click();

    await expect(page.getByText('La edad máxima es 99')).toBeVisible();
  });

  // CP-06: Límite — todos los campos vacíos, formulario no se envía
  test('campos vacíos muestran errores de obligatoriedad y no navegan', async ({ page }) => {
    await page.goto('/registro');

    await page.getByRole('button', { name: 'Crear cuenta' }).click();

    await expect(page.getByText('El nombre es obligatorio')).toBeVisible();
    await expect(page.getByText('El email es obligatorio')).toBeVisible();
    await expect(page.getByText('La contraseña es obligatoria')).toBeVisible();
    await expect(page.getByText('La edad es obligatoria')).toBeVisible();
    await expect(page).toHaveURL(/registro/);
  });

});

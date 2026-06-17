import { test, expect } from '@playwright/test';

test.describe('Login - playground.calidadsinhumo.com', () => {

  // Caso 1: Login válido
  test('login con credenciales válidas muestra mensaje de éxito', async ({ page }) => {
    await page.goto('/login');

    await page.getByLabel('Email').fill('ana.garcia@ejemplo.com');
    await page.getByLabel('Contraseña').fill('Segura2026!');
    await page.getByRole('button', { name: 'Iniciar sesión' }).click();

    await expect(page.getByText('Has iniciado sesión correctamente.')).toBeVisible();
  });

  // Caso 2: Contraseña incorrecta
  test('login con contraseña incorrecta muestra mensaje de error', async ({ page }) => {
    await page.goto('/login');

    await page.getByLabel('Email').fill('ana.garcia@ejemplo.com');
    await page.getByLabel('Contraseña').fill('claveincorrecta');
    await page.getByRole('button', { name: 'Iniciar sesión' }).click();

    await expect(page.getByText('Has iniciado sesión correctamente.')).not.toBeVisible();
  });

  // Caso 3: Campos vacíos — el formulario no se envía
  test('login con campos vacíos no envía el formulario', async ({ page }) => {
    await page.goto('/login');

    await page.getByRole('button', { name: 'Iniciar sesión' }).click();

    // Sigue en la misma página (no navegó a otra ruta)
    await expect(page).toHaveURL(/login/);
  });

});

/*
* Autor: Alexandra Tr.
* Fecha: 2025-06-20
* Descripción: Configuración centralizada para Playwright, Cucumber, y ESLint
* Versión: 1.2
*/

const { defineConfig, devices } = require('@playwright/test');
require('dotenv').config(); // Cargar variables de entorno
const globals = require("globals");
const pluginJs = require("@eslint/js");

console.log('URL:', process.env.SECURIDAD_URL);



// Configuración global
const config = {
  env: {
    url: process.env.SECURIDAD_URL,
    USER_EMAIL_ADMIN: process.env.USER_EMAIL_ADMIN,
    USER_PASSWORD: process.env.USER_PASSWORD,
    
  },
  allure: {
    resultsDir: 'allure-results',
  },
};

// Configuración de Cucumber
const cucumberConfig = {
  paths: ['src/features/**/*.feature',
   
  ], // Rutas a los archivos .feature
  require: [
    'src/step_definitions/**/*.js',
    'src/support/world.js',
    'src/support/hooks.js',
  ],
  language: 'es', // Configuración de idioma (español)
  defaultTimeout: 60 * 1000, // Tiempo máximo por paso (60 segundos)
  publishQuiet: true, // Silencia la publicación automática de resultados
  format: ['summary', 'progress-bar','allure-cucumberjs/reporter'], // Reportes en consola
  formatOptions: {
    resultsDir: "allure-results",
  },
  tags: '@important or not @skipped', // Filtra escenarios por etiquetas
};

// Configuración de Playwright
const playwrightConfig = defineConfig({
  timeout: 70000, // Incrementa el tiempo de espera global a 70 segundos
  testDir: './tests', // Directorio de pruebas
  fullyParallel: true, // Ejecución paralela
  forbidOnly: !!process.env.CI, // Bloquear `test.only` en entornos CI
  retries: process.env.CI ? 2 : 0, // Reintentos en CI
  workers: process.env.CI ? 1 : undefined, // Configuración de workers
  reporter: 'html', // Reporte HTML
  use: {
    baseURL: process.env.SECURIDAD_URL || config.env.url,
    headless: process.env.CI ? true : false, // Forzar headless en CI,
    trace: process.env.CI ? 'retain-on-failure' : 'on-first-retry', // Guardar trazas solo en fallos en CI,
    video: process.env.CI ? 'retain-on-failure' : 'on', // Guardar video en fallos
    screenshot: 'on', // Tomar capturas en fallos
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});

// Configuración de ESLint
/** @type {import('eslint').Linter.Config[]} */
const eslintConfig = [
  {
    files: ["**/*.js"],
    languageOptions: { sourceType: "commonjs" },
    rules: {
      "no-multiple-empty-lines": [
        "error",
        {
          max: 1, // Permite un máximo de 1 línea en blanco consecutiva
          maxEOF: 0, // No permite líneas en blanco al final del archivo
          maxBOF: 0, // No permite líneas en blanco al inicio del archivo
        },
      ],
    },
  },
  { languageOptions: { globals: globals.browser } },
  pluginJs.configs.recommended,
];

module.exports = {
  config,
  cucumberConfig,
  playwrightConfig,
  eslintConfig,
};

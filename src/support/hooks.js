/*
 * Autor: Alexandra Tr.
 * Fecha: 2025-06-20
 * Descripción: Ejecuta acciones antes o después de los escenarios de prueba
 * Versión: 1.0
 * */

const { browser } = require("./world");
const { Before, After, AfterAll } = require("@cucumber/cucumber");
const logger = require("../utils/logger");
const helper = require("../utils/helper");
const { allureRuntime } = require("../utils/allureHelper");
const fs = require("fs");
const path = require("path");
const SubscriberTask = require('../tasks/subscriber/subscriber_group/to_subscriber_group');

// Before: Preparación antes de cada escenario
Before({ timeout: 80000 }, async function (scenarioContext) {
  logger.info("Hook Before: Preparando el escenario...");
  await this.initPage();
  await this.initDatabase();

  const scenarioName = scenarioContext.pickle.name;
  const group = allureRuntime.startGroup(scenarioName);
  const test = group.startTest(scenarioName);

  test.fullName = scenarioName;
  test.historyId = scenarioName;
  test.stage = "running";

  this.allureTest = test;
});

// After: Limpieza después de cada escenario
After(async function (scenarioContext) {
  logger.info("Hook After: Limpiando recursos...");

  if (this.page && !this.page.isClosed()) {
    // Toma captura siempre
    const screenshotPath = path.resolve(`./allure-results/${Date.now()}-screenshot.png`);
    await this.page.screenshot({ path: screenshotPath, fullPage: true });
    
    

    // Adjunta al reporte
    if (this.allureTest) {
      const imgBuffer = fs.readFileSync(screenshotPath);
      this.allureTest.addAttachment("Pantalla final", imgBuffer, "image/png");

           
    }

    await this.page.close();
  }

  const result = scenarioContext.result;

  if (this.allureTest) {
    this.allureTest.status = result?.status || "broken";
    this.allureTest.stage = "finished";
    this.allureTest.endTest();
  }

  await this.closeDatabase();
});

// AfterAll: Limpieza global después de todas las pruebas
AfterAll(async function () {
  if (browser) {
    logger.info("[INFO] AfterAll: Closing browser instance...");
    await browser.close();
  }
});
Before({ tags: "@insertarDatos" }, async function () {
  helper.makeInput();
  helper.makeOutput();
});

/*
 * Autor: Alexandra Tr.
 * Fecha: 2025-06-20
 * Descripción: Contexto global compartido entre los pasos de un escenario,
 * permitiendo almacenar y acceder a datos o recursos necesarios durante la ejecución de las pruebas.
 * Versión: 1.0
 */

const { setWorldConstructor } = require("@cucumber/cucumber");
const { chromium, firefox } = require("playwright");
const DataBaseConnection = require("../bd/general/data_base_conections"); // Importa la clase de conexión BBDD
const logger = require("../utils/logger");
const { allureRuntime } = require("../utils/allureHelper");

let browser; // Variable global para el navegador

class CustomWorld {
  constructor() {
    this.page = null; // Página actual del navegador
    this.db = null; // Conexión a la base de datos
    this.allure = allureRuntime.startGroup("Test Scenario");
    this.sharedData = []; // Array para almacenar valores
  }

  // Inicializa el navegador y la página
  async initPage() {
    if (!browser) {
      logger.info("Starting browser instance...");
      browser = await chromium.launch({ headless: false }); // Cambia a `true` para modo headless
    }
    if (!this.page) {
      this.page = await browser.newPage();
    }
  }

  // Conexión a la base de datos
  async initDatabase() {
    logger.info("Initializing database connection...");
    try {
      this.db = new DataBaseConnection();
      await this.db.connect();
    } catch (error) {
      logger.error(`Error connecting to database: ${error.message}`);
      throw error;
    }
  }

  // Cierra la conexión a la base de datos
  async closeDatabase() {
    if (this.db) {
      logger.info("Closing database connection...");
      try {
        await this.db.closeConnection();
      } catch (error) {
        logger.error(`Error closing database connection: ${error.message}` );
      }
    }
  }
}

module.exports = { CustomWorld, browser };
setWorldConstructor(CustomWorld);

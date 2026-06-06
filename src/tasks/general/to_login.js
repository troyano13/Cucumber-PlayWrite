/*
 * Autor: Alexandra Tr.
 * Fecha: 2025-06-20
 * Descripción: clase contiene tareas relacionadas al login y navegación a la página de login.
 * Versión: 1.0
 * */
const LoginPage = require("../../ui_interface/general_ui/login_page"); //localizadores
const { Before } = require("@cucumber/cucumber");
require("dotenv").config(); // Carga las variables de entorno

Before(async function () {
  await this.initPage();
  this.loginTask = new LoginTask(this.page);
});

class LoginTask {
  constructor(page) {
    if (!page) throw new Error("Page instance is required");
    this.page = page;
    this.loginPage = new LoginPage(page); // Instancia de LoginPage
  }

  getUrlIdentifier() {
    if (!process.env.SECURIDAD_URL) {
      throw new Error("URL is not defined in the environment variables.");
    }
    this.finalUrl = `${process.env.SECURIDAD_URL}`;
  }

  async navigate() {
    this.getUrlIdentifier();
    if (this.finalUrl === "unknown") {
      throw new Error("Cannot navigate to an unknown URL.");
    }
    console.log(`Navigating to URL: ${this.finalUrl}`);
    await this.page.goto(this.finalUrl);
  }

  async perform(email, password) {
    await this.loginPage.emailField.fill(email); //Tecleando email
    await this.loginPage.passwordField.fill(password); //Tecleando contraseña
    await this.loginPage.loginButton.click(); //login
  }
}

module.exports = LoginTask;

/*
 * Autor: Alexandra Troyano.
 * Fecha: 2025-06-20
 * Descripción: Definiciones de pasos para los escenarios de crud de un producto.
 * Versión: 1.1
 */

const {  When, Then } = require("@cucumber/cucumber");
const { expect } = require("@playwright/test");
const HomeTask = require("../../tasks/home/to_home");

let response;


When(
  "solicito un producto inexistente",
  async function () {

    response = await HomeTask.getProductById(999999);

  }
);

Then(
  "la api debería responder con error",
  async function () {

    expect(response.status()).not.toBe(200);

  }
);
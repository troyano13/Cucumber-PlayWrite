/*
 * Autor: Alexandra Troyano.
 * Fecha: 2025-06-20
 * Descripción: Definiciones de pasos para los escenarios de crud de un producto.
 * Versión: 1.1
 */

const { Given, When, Then } = require("@cucumber/cucumber");
const { expect } = require("@playwright/test");
const HomeTask = require("../../tasks/home/to_home");

let response;
let responseBody;
let product;

When(
  "solicito todos los productos",
  { timeout: 20000 },
  async function () {

    response = await HomeTask.getAllProducts();
    responseBody = await response.json();

  }
);

Then(
  "el estado de la respuesta debería ser {int}",
  async function (statusCode) {

    expect(response.status()).toBe(statusCode);

  }
);

Then(
  "la lista de productos no debería estar vacía",
  async function () {

    expect(responseBody.length).toBeGreaterThan(0);

    product = responseBody[0];

    expect(product.id).toBeDefined();
    expect(product.title).toBeTruthy();
    expect(product.price).toBeGreaterThan(0);
    expect(product.category).toBeTruthy();

  }
);
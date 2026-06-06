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
  "elimino el producto con id {int}",
  async function (productId) {

    response = await HomeTask.deleteProduct(productId);

  }
);

Then(
  "el producto debería eliminarse correctamente",
  async function () {

    expect(response.status()).toBe(200);

  }
);
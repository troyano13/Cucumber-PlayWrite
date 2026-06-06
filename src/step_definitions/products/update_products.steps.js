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
let responseBody;
let product;

When(
  "actualizo el producto con id {int}",
  async function (productId) {

    const payload = {
      title: "Updated Product",
      price: 500
    };

    response = await HomeTask.updateProduct(productId, payload);
    responseBody = await response.json();

  }
);

Then(
  "el producto debe reflejar los cambios",
  async function () {

    expect(responseBody.title).toBe("Updated Product");
    expect(responseBody.price).toBe(500);

  }
);
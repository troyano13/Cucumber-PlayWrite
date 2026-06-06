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
  "solicito el producto con id {int}",
  async function (productId) {

    response = await HomeTask.getProductById(productId);
    responseBody = await response.json();

  }
);

Then(
  "el producto retornado debe tener id {int}",
  async function (productId) {

    expect(responseBody.id).toBe(productId);

  }
);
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
  "creo un producto con precio negativo",
  async function () {

    const payload = {
      title: "Invalid Product",
      price: -100,
      description: "invalid",
      image: "image.png",
      category: "electronics"
    };

    response = await HomeTask.createProduct(payload);

  }
);

Then(
  "la api debería rechazar el producto",
  async function () {

    expect(response.status()).not.toBe(200);

  }
);
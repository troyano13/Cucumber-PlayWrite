/*
 * Autor: Alexandra Troyano.
 * Fecha: 2025-06-20
 * Descripción: Definiciones de pasos para los escenarios de crud de un producto.
 * Versión: 1.1
 */

const { When, Then } = require("@cucumber/cucumber");
const { expect } = require("@playwright/test");
const HomeTask = require("../../tasks/home/to_home");

let response;
let responseBody;


When(
  "creo un nuevo producto",
  async function () {

    const payload = {
      title: "QA Product",
      price: 100,
      description: "Product created by automation",
      image: "image.png",
      category: "electronics"
    };

    response = await HomeTask.createProduct(payload);
    responseBody = await response.json();

  }
);

Then(
  "el producto debe ser creado correctamente",
  async function () {

    expect(response.status()).toBe(200);

    expect(responseBody.id).toBeDefined();
    expect(responseBody.title).toBe("QA Product");
    expect(responseBody.price).toBe(100);

  }
);
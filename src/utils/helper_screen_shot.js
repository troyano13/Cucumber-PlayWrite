/*
 * Autor: Alexandra Tr.
 * Fecha: 2026-06-20
 * Descripción: contiene funciones para poder ser llamado en los paso y se genere el el screen
 * Shop, junto con el log de los
 * */
const { ContentType } = require("allure-js-commons");
const { allureRuntime } = require("./allureHelper");

exports.attachScreenshot = async function (page, allureTest, title = "Screenshot") {
  const buffer = await page.screenshot({ fullPage: true });

  const fileName = allureRuntime.writeAttachment(
    buffer, // contenido directo
    ContentType.PNG
  );

  allureTest.addAttachment(title, fileName, ContentType.PNG);
};
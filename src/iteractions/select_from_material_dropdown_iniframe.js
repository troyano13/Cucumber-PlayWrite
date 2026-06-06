/*
 * Autor: Alexandra Troyano
 * Fecha: 2025-16-07

 * Descripción: Selecciona una opción desde un dropdown dentro de un iframe.
 *              Soporta múltiples listas como "Sitio", "Grupo", "Zona", etc., evitando interferencias.
 * Versión: 5.0
 */

async function selectFromMaterialDropdownInIframe(page, nombreDelCombobox, textoOpcion) {
  // Paso 1: Accede al iframe donde están los campos
  const frame = await page.frameLocator('iframe');

  // Paso 2: Abre el combobox usando su nombre accesible
  const combo = frame.getByRole('combobox', { name: nombreDelCombobox });
  await combo.locator('div').nth(2).click(); // este es el botón de despliegue

  // Paso 3: Espera que la opción esté visible y haz clic
  const opcion = frame.getByText(textoOpcion, { exact: true });
  await opcion.waitFor({ state: 'visible', timeout: 10000 });
  await opcion.click();
}
module.exports = {
  selectFromMaterialDropdownInIframe
};

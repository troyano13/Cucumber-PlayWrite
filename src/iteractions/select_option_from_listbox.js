/*
 * Autor: Alexandra Troyano
 * Fecha: 2025-16-07
 * Descripción: Función genérica para seleccionar una opción dentro de un desplegable (listbox) dentro de otra lista con scroll, 
 *              utilizada principalmente en el menú de suscriptores de ETC Parking.
 *              Permite reutilización en distintos selectores de tipo listbox que contienen muchas opciones.
 * Versión: 1.0
 */

async function selectOptionFromComboboxInIframe(page, campName, selectopcionAdd) {
  const frame = await page.frameLocator('iframe');

  // Abre el combobox por nombre accesible
  const combobox = frame.getByRole('combobox', { name: campName });
  await combobox.locator('div').nth(2).click();
  await page.waitForTimeout(300);

  // Selecciona la opción exacta
  const opcion = frame.getByText(selectopcionAdd, { exact: true });

  // Espera a que sea visible y haz clic
  await opcion.waitFor({ state: 'visible', timeout: 5000 });
  await opcion.click();
}

module.exports = {
  selectOptionFromComboboxInIframe
};

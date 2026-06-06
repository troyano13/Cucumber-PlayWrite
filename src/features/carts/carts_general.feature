
Feature: Gestión de Carritos
  
  Como usuario
  Quiero poder agregar productos al carrito
  Para poder comprarlos más tarde



  @smoke
  Scenario: Obtener carritos

    When solicito todos los carritos
    Then el estado de la respuesta debería ser 200
    And la lista de carritos no debería estar vacía


  @regression
  Scenario: Obtener carrito por id

    When solicito el carrito con id 1
    Then el estado de la respuesta debería ser 200


  @regression
  Scenario: Crear carrito

    When creo un carrito con productos
    Then el carrito debe ser creado correctamente


  @regression
  Scenario: Actualizar carrito

    When actualizo el carrito con id 1
    Then el carrito debe reflejar los cambios


  @regression
  Scenario: Eliminar carrito

    When elimino el carrito con id 1
    Then el carrito debería eliminarse correctamente


  @negative
  Scenario: Obtener carrito inexistente

    When solicito un carrito inexistente
    Then la api debería responder con error
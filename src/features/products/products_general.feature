
Feature: Gestión de Productos
  
  Como usuario
  Quiero poder gestionar productos
  Para mantener actualizado el catálogo de la aplicación


  @smoke
  Scenario: Obtener todos los productos

    When solicito todos los productos
    Then el estado de la respuesta debería ser 200
    And la lista de productos no debería estar vacía


  @regression
  Scenario: Obtener producto por id

    When solicito el producto con id 1
    Then el estado de la respuesta debería ser 200
    And el producto retornado debe tener id 1


  @negative
  Scenario: Obtener producto inexistente

    When solicito un producto inexistente
    Then la api debería responder con error


  @regression
  Scenario: Crear producto

    When creo un nuevo producto
    Then el producto debe ser creado correctamente


  @negative
  Scenario: Crear producto con precio negativo

    When creo un producto con precio negativo
    Then la api debería rechazar el producto


  @regression
  Scenario: Actualizar producto

    When actualizo el producto con id 1
    Then el producto debe reflejar los cambios


  @regression
  Scenario: Eliminar producto

    When elimino el producto con id 1
    Then el producto debería eliminarse correctamente
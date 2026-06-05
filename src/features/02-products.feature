Feature: Productos

  Scenario: Agregar producto al carrito
    Given que el usuario está en la página de login
    When inicia sesión con credenciales válidas
    And agrega el producto Backpack al carrito
    Then debería visualizar el carrito con 1 producto

Scenario: Visualizar producto en el carrito
    Given que el usuario está en la página de login
    When inicia sesión con credenciales válidas
    And agrega el producto Backpack al carrito
    And abre el carrito de compras
    Then debería visualizar el producto Sauce Labs Backpack
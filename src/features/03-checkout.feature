Feature: Checkout

  Scenario: Compra exitosa
    Given que el usuario está en la página de login
    When inicia sesión con credenciales válidas
    And agrega el producto Backpack al carrito
    And abre el carrito de compras
    And completa el checkout
    Then debería visualizar el mensaje de compra exitosa
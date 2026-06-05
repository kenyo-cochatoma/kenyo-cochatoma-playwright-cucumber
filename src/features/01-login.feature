Feature: Login SauceDemo

  Scenario: Login exitoso
    Given que el usuario está en la página de login
    When inicia sesión con credenciales válidas
    Then debería visualizar la página de productos

  Scenario: Login inválido

    Given que el usuario está en la página de login
    When inicia sesión con credenciales inválidas
    Then debería visualizar un mensaje de error


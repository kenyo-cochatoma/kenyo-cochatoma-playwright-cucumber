# Reto Automatización QA FrontEnd

## Descripción

Este proyecto corresponde a la automatización de pruebas funcionales para la aplicación Sauce Demo utilizando Playwright, Cucumber y TypeScript.

La solución fue desarrollada aplicando el patrón de diseño Page Object Model (POM), permitiendo separar la lógica de interacción con la interfaz de usuario de los escenarios de prueba definidos en Gherkin.

---

## Tecnologías Utilizadas

- Playwright
- Cucumber
- TypeScript
- Node.js

---

## Estructura del Proyecto

text src │ ├── features │   ├── 01-login.feature │   ├── 02-products.feature │   └── 03-checkout.feature │ ├── pages │   ├── LoginPage.ts │   ├── ProductsPage.ts │   ├── CartPage.ts │   └── CheckoutPage.ts │ ├── steps │   ├── login.steps.ts │   ├── products.steps.ts │   └── checkout.steps.ts │ └── support     ├── hooks.ts     └── world.ts 

---

## Instalación

Clonar el repositorio:

bash git clone <URL_DEL_REPOSITORIO> 

Ingresar al proyecto:

bash cd reto-playwright-cucumber 

Instalar dependencias:

bash npm install 

Instalar navegadores de Playwright:

bash npx playwright install 

---

## Ejecución de Pruebas

Ejecutar todos los escenarios automatizados:

bash npm test 

---

## Escenarios Automatizados

### Login

- Login exitoso utilizando el usuario standard_user.
- Validación de login inválido utilizando el usuario locked_out_user.

### Productos

- Agregar producto al carrito.
- Visualizar producto agregado en el carrito.

### Checkout

- Completar el proceso de compra.
- Validar el mensaje de confirmación de compra exitosa.

---

## Patrón de Diseño Utilizado

### Page Object Model (POM)

Se implementó el patrón Page Object Model para encapsular los elementos y acciones de cada página en clases independientes.

Páginas implementadas:

- LoginPage
- ProductsPage
- CartPage
- CheckoutPage

Este enfoque mejora la mantenibilidad, reutilización y legibilidad del código de automatización.

---

## Resultado Esperado

La ejecución de la suite debe finalizar correctamente mostrando un resultado similar a:

text 5 scenarios (5 passed) 29 steps (29 passed) 

---

## Autor

Kenyo Cochatoma
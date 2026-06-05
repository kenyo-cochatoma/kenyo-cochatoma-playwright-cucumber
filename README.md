# Kenyo Cochatoma - Playwright Cucumber Automation Challenge

## Descripción

Proyecto de automatización de pruebas funcionales para la aplicación Sauce Demo utilizando Playwright, Cucumber y TypeScript.

La solución implementa el patrón de diseño **Page Object Model (POM)** para mantener una separación clara entre los escenarios de prueba, la lógica de negocio y la interacción con la interfaz de usuario. Este enfoque es ampliamente utilizado en frameworks Playwright + Cucumber.  [oai_citation:0‡GitHub](https://github.com/thananauto/playwright-cucumber-ts?utm_source=chatgpt.com)

---

## Repositorio

```text
https://github.com/kenyo-cochatoma/kenyo-cochatoma-playwright-cucumber
```

---

## Tecnologías Utilizadas

- Playwright
- Cucumber
- TypeScript
- Node.js
- Page Object Model (POM)

---

## Aplicación Bajo Prueba

```text
https://www.saucedemo.com/
```

Usuarios utilizados:

| Usuario | Resultado esperado |
|----------|----------|
| standard_user | Login exitoso |
| locked_out_user | Login inválido |

---

## Estructura del Proyecto

```text
src
│
├── features
│   ├── 01-login.feature
│   ├── 02-products.feature
│   └── 03-checkout.feature
│
├── pages
│   ├── LoginPage.ts
│   ├── ProductsPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
│
├── steps
│   ├── login.steps.ts
│   ├── products.steps.ts
│   └── checkout.steps.ts
│
└── support
    ├── hooks.ts
    └── world.ts
```

---

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/kenyo-cochatoma/kenyo-cochatoma-playwright-cucumber.git
```

Ingresar al proyecto:

```bash
cd kenyo-cochatoma-playwright-cucumber
```

Instalar dependencias:

```bash
npm install
```

Instalar navegadores de Playwright:

```bash
npx playwright install
```

---

## Ejecución de Pruebas

Ejecutar todos los escenarios:

```bash
npm test
```

---

## Escenarios Automatizados

### Login

- Login exitoso con credenciales válidas.
- Validación de login inválido para usuario bloqueado.

### Productos

- Agregar producto al carrito.
- Visualizar producto agregado en el carrito.

### Checkout

- Completar el proceso de compra.
- Validar mensaje de compra exitosa.

---

## Patrón de Diseño Utilizado

### Page Object Model (POM)

Se implementó el patrón Page Object Model para encapsular los elementos y acciones de cada pantalla en clases independientes:

- LoginPage
- ProductsPage
- CartPage
- CheckoutPage

Beneficios:

- Reutilización de código.
- Mantenimiento simplificado.
- Separación entre lógica de negocio y automatización.
- Mayor legibilidad de los escenarios BDD.

---

## Ejecución Exitosa Esperada

```text
5 scenarios (5 passed)
29 steps (29 passed)
```

---

## Autor

**Kenyo Cochatoma**

QA Automation Engineer

Lima, Perú
import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

let loginPage: LoginPage;

Given(
  'que el usuario está en la página de login',
  async function () {

    loginPage = new LoginPage(this.page);

    await loginPage.navigate();

  }
);

When(
  'inicia sesión con credenciales válidas',
  async function () {

    await loginPage.login(
      'standard_user',
      'secret_sauce'
    );

  }
);

Then(
  'debería visualizar la página de productos',
  async function () {

    await expect(this.page).toHaveURL(/inventory/);

  }
);

When(
  'inicia sesión con credenciales inválidas',
  async function () {

    await loginPage.login(
      'locked_out_user',
      'secret_sauce'
    );

  }
);

Then(
  'debería visualizar un mensaje de error',
  async function () {

    const errorMessage = await loginPage.getErrorMessage();

    expect(errorMessage).toContain(
        'Sorry, this user has been locked out'
      );

  }
);
import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

import { CheckoutPage } from '../pages/CheckoutPage';

let checkoutPage: CheckoutPage;

When(
  'completa el checkout',
  async function () {

    checkoutPage = new CheckoutPage(this.page);

    await checkoutPage.startCheckout();
    await checkoutPage.fillCheckoutInformation();
    await checkoutPage.finishCheckout();

  }
);

Then(
  'debería visualizar el mensaje de compra exitosa',
  async function () {

    const confirmationMessage = await checkoutPage.getConfirmationMessage();

    expect(confirmationMessage).toBe('Thank you for your order!');

  }
);
import { Page } from '@playwright/test';

export class CheckoutPage {

  constructor(private page: Page) {}

    async startCheckout() {
    await this.page.locator('#checkout').click();
    }

    async fillCheckoutInformation() {
    await this.page.locator('#first-name').fill('Kenyo');
    await this.page.locator('#last-name').fill('Cochatoma');
    await this.page.locator('#postal-code').fill('15001');
    await this.page.locator('#continue').click();
    }

    async finishCheckout() {
  await this.page.locator('#finish').click();
    }

    async getConfirmationMessage() {
  return await this.page.locator('.complete-header').textContent();
    }

}
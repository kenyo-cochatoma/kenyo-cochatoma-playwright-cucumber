import { Page } from '@playwright/test';

export class ProductsPage {

  constructor(private page: Page) {}

  async addBackpackToCart() {

    await this.page.locator('#add-to-cart-sauce-labs-backpack').click();

  }

}
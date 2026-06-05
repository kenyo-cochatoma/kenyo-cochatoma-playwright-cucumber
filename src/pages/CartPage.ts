import { Page } from '@playwright/test';

export class CartPage {

  constructor(private page: Page) {}

  async openCart() {

    await this.page.locator('.shopping_cart_link').click();

  }

  async getProductName() {

    return await this.page.locator('.inventory_item_name').textContent();

  }

}
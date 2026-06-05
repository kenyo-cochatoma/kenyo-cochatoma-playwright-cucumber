import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { ProductsPage } from '../pages/ProductsPage';

let cartPage: CartPage;
let productsPage: ProductsPage;

When(
  'agrega el producto Backpack al carrito',
  async function () {

    productsPage =
      new ProductsPage(this.page);

    await productsPage.addBackpackToCart();

  }
);

Then(
  'debería visualizar el carrito con 1 producto',
  async function () {

    const cartBadge = this.page.locator('.shopping_cart_badge');

    await expect(cartBadge).toHaveText('1');

  }
);

When(
  'abre el carrito de compras',
  async function () {

    cartPage = new CartPage(this.page);
    await cartPage.openCart();

  }
);

Then(
  'debería visualizar el producto Sauce Labs Backpack',
  async function () {

    const productName =await cartPage.getProductName();
    expect(productName).toBe('Sauce Labs Backpack');

  }
);
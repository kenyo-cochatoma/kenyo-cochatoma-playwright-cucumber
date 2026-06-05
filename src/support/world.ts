import { IWorldOptions, setWorldConstructor } from '@cucumber/cucumber';
import { Page } from '@playwright/test';

export class CustomWorld {

  page!: Page;

  constructor(options: IWorldOptions) {}

}

setWorldConstructor(CustomWorld);
import { chromium } from "playwright";

export const browser = await chromium.launch({
  headless: true,
});

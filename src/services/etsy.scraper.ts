import { browser } from "../lib/browser.js";
import { ListingItem } from "../types/listing.types.js";
import { analyzeKeywords } from "./keyword.analyzer.js";
import { generateSeoTitle } from "./seo.generator.js";
import { prisma } from "../lib/prisma.js";

export const scrapeEtsy = async (keyword: string) => {
  const page = await browser.newPage({
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
  });

  await page.route("**/*", (route) => {
    const request = route.request();

    const resourceType = request.resourceType();

    if (
      resourceType === "image" ||
      resourceType === "font" ||
      resourceType === "stylesheet"
    ) {
      route.abort();
    } else {
      route.continue();
    }
  });

  const url = `https://www.etsy.com/search?q=${encodeURIComponent(keyword)}`;

  await page.goto(url, {
    waitUntil: "domcontentloaded",
    timeout: 30000,
  });

  await page.mouse.wheel(0, 4000);

  await page.waitForSelector("[data-search-results]", {
    timeout: 15000,
  });

  const products: ListingItem[] = await page.evaluate(() => {
    const data: any = [];

    const cards = document.querySelectorAll(
      "[data-search-results] .wt-grid__item-xs-6",
    );

    cards.forEach((card) => {
      const title =
        card.querySelector(".v2-listing-card__info h3")?.textContent?.trim() ||
        "";

      const link = card.querySelector("a")?.href || "";

      const shopName = card.querySelector(".shop-name")?.textContent;

      if (title) {
        data.push({
          title,
          link,
          shopName,
        });
      }
    });

    return data;
  });

  const topWords = analyzeKeywords(products);

  const generatedTitle = generateSeoTitle(topWords);

  await prisma.listing.createMany({
    data: products.map((item) => ({
      keyword,
      title: item.title,
      generatedTitle,
      shopName: item.shopName,
      price: item.price,
      reviewText: item.reviewText,
      listingUrl: item.link,
    })),
  });

  await page.close();

  return {
    total: products.length,
    generatedTitle,
    topWords,
    products,
  };
};

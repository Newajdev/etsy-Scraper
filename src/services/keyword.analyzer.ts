import { ListingItem } from "../types/listing.types.js";


export const analyzeKeywords = (products: ListingItem[]) => {
  const stopWords = [
    "the",
    "and",
    "for",
    "with",
    "gift",
    "tumbler",
    "oz",
    "custom",
    "personalized",
  ];

  const wordMap: Record<string, number> = {};

  products.forEach((product) => {
    const words = product.title
      .toLowerCase()
      .replace(/[^a-zA-Z0-9 ]/g, "")
      .split(" ");

    words.forEach((word) => {
      if (!word || stopWords.includes(word)) return;

      wordMap[word] = (wordMap[word] || 0) + 1;
    });
  });

  return Object.entries(wordMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([word, count]) => ({
      word,
      count,
    }));
};

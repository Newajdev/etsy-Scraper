export const generateSeoTitle = (
  topWords: { word: string; count: number }[],
) => {
  return topWords
    .slice(0, 15)
    .map((item) => item.word)
    .join(" ")
    .slice(0, 200);
};

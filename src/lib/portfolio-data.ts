import portfolio from "@/data/portfolio.json";

export type PortfolioLanguage = "en" | "fr" | "ar";

export function localize(
  value: Partial<Record<PortfolioLanguage, string>>,
  language: PortfolioLanguage
) {
  return value[language] || value.en || "";
}

export function portfolioAsset(path: string) {
  if (/^https?:\/\//i.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
}

export function projectImageStyle(imageHue: number) {
  return { filter: `saturate(1.7) hue-rotate(${imageHue}deg) contrast(1.05)` };
}

export default portfolio;
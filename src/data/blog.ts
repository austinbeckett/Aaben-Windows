export const categoryLabels: Record<string, string> = {
  "before-you-buy": "Before you buy",
  "energy-savings": "Energy savings",
  "home-improvements": "Home improvements",
  "health-and-safety": "Health and safety",
  "news-and-promotions": "News",
};
export const formatPostDate = (d: Date) =>
  d.toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

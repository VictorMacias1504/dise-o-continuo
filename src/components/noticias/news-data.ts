export type NewsItem = {
  id: string;
  category: string;
  kind: "research" | "book" | "journal";
  title: string;
  description: string;
  date: string;
  source: string;
  href?: string;
};

// All nine slots intentionally use placeholder copy for this design stage.
// Preserve the supplied Instagram URL for when real content is restored.
export const newsItems: NewsItem[] = Array.from({ length: 9 }, (_, index) => ({
  id: `news-${index + 1}`,
  category: "Lorem Ipsum",
  kind: index % 3 === 0 ? "research" : index % 3 === 1 ? "journal" : "book",
  title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  date: "Lorem Ipsum",
  source: "Lorem Ipsum",
  ...(index === 0 ? { href: "https://www.instagram.com/p/DfiGooPnVOB/?img_index=1" } : {}),
}));
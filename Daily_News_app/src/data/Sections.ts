import type { Article } from "../components/articles/ArticleCard";
import type { LayoutType } from "../components/layout/SectionLayout";
import img from "../assets/pexels-dnrgs-29065862.jpg";

interface Section {
  title: string;
  layout: LayoutType;
  articles: Article[];
  pill?: string;
}

export const sections: Section[] = [
  {
    title: "Latest Update",
    layout: "featured-left",
    articles: [
      {
        image: img,
        title: "Big Breaking Political News",
        category: "Politics",
        date: "Jan 1, 2025",
        excerpt: "This is a dummy excerpt for the featured article.",
      },
      {
        image: img,
        title: "Side Article One",
        date: "Jan 2, 2025",
      },
      {
        image: img,
        title: "Side Article Two",
        date: "Jan 3, 2025",
      },
      {
        image: img,
        title: "Side Article Three",
        date: "Jan 4, 2025",
      },
    ],
  },
  {
    title: "Latest Update",
    layout: "two-column",
    articles: [
      {
        image: img,
        title: "Big Breaking Political News",
        category: "Politics",
        date: "Jan 1, 2025",
        excerpt: "This is a dummy excerpt for the featured article.",
      },
      {
        image: img,
        title: "Side Article One",
        date: "Jan 2, 2025",
      },
      {
        image: img,
        title: "Side Article Two",
        date: "Jan 3, 2025",
      },
      {
        image: img,
        title: "Side Article Three",
        date: "Jan 4, 2025",
      },
    ],
  },
  {
    title: "Latest Update",
    layout: "grid",
    articles: [
      {
        image: img,
        title: "Big Breaking Political News",
        category: "Politics",
        date: "Jan 1, 2025",
        excerpt: "This is a dummy excerpt for the featured article.",
      },
      {
        image: img,
        title: "Side Article One",
        date: "Jan 2, 2025",
      },
      {
        image: img,
        title: "Side Article Two",
        date: "Jan 3, 2025",
      },
      {
        image: img,
        title: "Side Article Three",
        date: "Jan 4, 2025",
      },
    ],
  },
  {
    title: "Latest Update",
    layout: "sidebar",
    articles: [
      {
        image: img,
        title: "Big Breaking Political News",
        category: "Politics",
        date: "Jan 1, 2025",
        excerpt: "This is a dummy excerpt for the featured article.",
      },
      {
        image: img,
        title: "Side Article One",
        date: "Jan 2, 2025",
      },
      {
        image: img,
        title: "Side Article Two",
        date: "Jan 3, 2025",
      },
      {
        image: img,
        title: "Side Article Three",
        date: "Jan 4, 2025",
      },
    ],
  },
];

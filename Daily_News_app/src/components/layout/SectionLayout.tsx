import React from "react";
import ArticleCard from "../articles/ArticleCard";
import type { Article } from "../articles/ArticleCard";
import SectionHeader from "../common/SectionHeader";

export type LayoutType = "featured-left" | "grid" | "sidebar" | "two-column";

interface SectionLayoutProps {
  title: string;
  layout: LayoutType;
  articles: Article[];
  pill?: string;
}

const SectionLayout: React.FC<SectionLayoutProps> = ({
  title,
  layout,
  articles,
  pill,
}) => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-6 border-t border-gray-300">
      <SectionHeader title={title} pill={pill} />
      <div className="mt-4">
        {layout === "featured-left" && <FeaturedLeft articles={articles} />}
        {layout === "grid" && <Grid articles={articles} />}
        {layout === "sidebar" && <Sidebar articles={articles} />}
        {layout === "two-column" && <TwoColumn articles={articles} />}
      </div>
    </section>
  );
};

export default SectionLayout;

/* ---------------- Layout Implementations ---------------- */

const FeaturedLeft: React.FC<{ articles: Article[] }> = ({ articles }) => {
  const [first, ...rest] = articles;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        {first && <ArticleCard {...first} size="large" />}
      </div>
      <div className="space-y-4">
        {rest.map((a, i) => (
          <ArticleCard key={i} {...a} size="small" orientation="horizontal" />
        ))}
      </div>
    </div>
  );
};

const Grid: React.FC<{ articles: Article[] }> = ({ articles }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {articles.map((a, i) => (
      <ArticleCard key={i} {...a} size="medium" />
    ))}
  </div>
);

const Sidebar: React.FC<{ articles: Article[] }> = ({ articles }) => {
  const left = articles.slice(0, 3);
  const middle = articles.slice(3, 6);
  const right = articles[6];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="space-y-4">
        {left.map((a, i) => (
          <ArticleCard key={i} {...a} size="small" orientation="horizontal" />
        ))}
      </div>
      <div className="space-y-4">
        {middle.map((a, i) => (
          <ArticleCard key={i} {...a} size="small" orientation="horizontal" />
        ))}
      </div>
      <div>{right && <ArticleCard {...right} size="large" />}</div>
    </div>
  );
};

const TwoColumn: React.FC<{ articles: Article[] }> = ({ articles }) => {
  const [first, ...rest] = articles;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div>{first && <ArticleCard {...first} size="large" />}</div>
      <div className="space-y-4">
        {rest.map((a, i) => (
          <ArticleCard key={i} {...a} size="small" orientation="horizontal" />
        ))}
      </div>
    </div>
  );
};

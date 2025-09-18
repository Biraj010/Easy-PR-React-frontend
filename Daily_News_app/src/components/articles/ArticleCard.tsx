import React from "react";

export type ArticleSize = "small" | "medium" | "large";
export type Orientation = "vertical" | "horizontal";

export interface Article {
  image?: string;
  title: string;
  category?: string;
  date?: string;
  excerpt?: string;
}

interface ArticleCardProps extends Article {
  size?: ArticleSize;
  orientation?: Orientation;
}

const ArticleCard: React.FC<ArticleCardProps> = ({
  image,
  title,
  category,
  date,
  excerpt,
  size = "medium",
  orientation = "vertical",
}) => {
  const sizeImageClass: Record<ArticleSize, string> = {
    small: "w-28 h-20",
    medium: "w-full h-48",
    large: "w-full h-80",
  };

  const titleClass: Record<ArticleSize, string> = {
    small: "text-sm font-medium",
    medium: "text-lg font-bold",
    large: "text-2xl font-bold",
  };

  const containerClass =
    orientation === "horizontal" ? "flex gap-4 items-start" : "flex flex-col";

  return (
    <article className={`bg-white overflow-hidden ${containerClass}`}>
      <div
        className={`flex-shrink-0 ${
          orientation === "horizontal" ? "" : "w-full"
        }`}
      >
        {image ? (
          <img
            src={image}
            alt={title}
            className={`${sizeImageClass[size]} object-cover`}
          />
        ) : (
          <div className={`${sizeImageClass[size]} bg-gray-200`} />
        )}
      </div>

      <div className="p-3 flex-1">
        {category && (
          <p className="text-red-500 font-medium text-sm mb-1">{category}</p>
        )}
        <h3
          className={`${titleClass[size]} text-gray-900 leading-tight hover:text-blue-600 cursor-pointer`}
        >
          {title}
        </h3>
        {date && <p className="text-gray-500 text-xs mt-2">{date}</p>}
        {excerpt && <p className="text-gray-700 mt-2 text-sm">{excerpt}</p>}
      </div>
    </article>
  );
};

export default ArticleCard;

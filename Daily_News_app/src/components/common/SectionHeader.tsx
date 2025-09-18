import React from "react";

interface SectionHeaderProps {
  title: string;
  pill?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, pill }) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-4xl font-bold text-gray-900">{title}</h1>
      {pill && <span className="text-sm text-gray-500">{pill}</span>}
    </div>
  );
};

export default SectionHeader;

import React from "react";
import { sections } from "../data/Sections";
import SectionLayout from "../components/layout/SectionLayout";

const Home: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto p-4">
      <div className="space-y-12">
        {sections.map((section, idx) => (
          <SectionLayout key={idx} {...section} />
        ))}
      </div>
    </div>
  );
};

export default Home;

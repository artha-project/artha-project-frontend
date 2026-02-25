import React from "react";

const sections = [
  { name: "Quantitative Aptitude", score: 85 },
  { name: "Logical Reasoning", score: 90 },
  { name: "Analytical Ability", score: 88 },
  { name: "Verbal Ability", score: 72 },
  { name: "General Awareness", score: 68 },
];

const getColor = (score) => {
  if (score >= 85) return "bg-green-500";
  if (score >= 70) return "bg-yellow-400";
  return "bg-red-400";
};

function StrengthHeatMap() {
  return (
    <div className="space-y-4 mt-6">
      {sections.map((section, index) => (
        <div key={index}>
          <div className="flex justify-between mb-1">
            <span className="font-medium">{section.name}</span>
            <span className="font-semibold">{section.score} Percentile</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div
              className={`${getColor(section.score)} h-4 rounded-full`}
              style={{ width: `${section.score}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StrengthHeatMap;
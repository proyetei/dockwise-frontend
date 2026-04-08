"use client";

import { CategoryScore as CategoryScoreType } from "@/lib/api";
import { categoryColors, getScoreColor } from "@/lib/utils";

interface CategoryScoreProps {
  score: CategoryScoreType;
}

export default function CategoryScore({ score }: CategoryScoreProps) {
  const passPercentage = Math.round(
    (score.passCount / (score.passCount + score.violationCount)) * 100
  );

  return (
    <div
      className={`rounded-lg p-6 border border-gray-200 dark:border-gray-700 ${categoryColors[score.category as keyof typeof categoryColors]}`}
    >
      <h4 className="font-semibold text-lg">{score.category}</h4>
      <div className="mt-4 space-y-3">
        <div>
          <p className={`text-3xl font-bold ${getScoreColor(score.score)}`}>
            {score.score}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Score
          </p>
        </div>
        <div className="bg-gray-200 dark:bg-gray-600 rounded-full h-2 overflow-hidden">
          <div
            className="h-full bg-green-500 transition-all"
            style={{ width: `${passPercentage}%` }}
          ></div>
        </div>
        <p className="text-xs text-gray-600 dark:text-gray-400">
          {score.passCount} passed • {score.violationCount} violations
        </p>
      </div>
    </div>
  );
}
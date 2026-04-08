"use client";

import { AnalysisReport, RuleViolation, Severity, RuleCategory, getCategoryName } from "@/lib/api";
import { categoryBgColors } from "@/lib/utils";
import RuleCard from "./RuleCard";
import CategoryScore from "./CategoryScore";

interface AnalysisResultsProps {
  result: AnalysisReport;
}

export default function AnalysisResults({ result }: AnalysisResultsProps) {
  const criticalViolations = result.violations.filter((v) => v.severity === Severity.Critical);
  const warningViolations = result.violations.filter((v) => v.severity === Severity.Warning);

  return (
    <div className="space-y-8">
      {/* Overall Score */}
      <div className={`rounded-lg p-8 text-white bg-gradient-to-r ${categoryBgColors[result.scoreBreakdown.security >= 70 ? "Security" : "Performance"]}`}>
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1">
            <p className="text-sm font-medium opacity-90">Overall Score</p>
            <p className="text-6xl font-bold mt-4 mb-2">{result.overallScore}</p>
            <p className="text-sm opacity-75">
              Grade: <strong className="text-lg">{result.grade}</strong> • {result.violationSummary.total} violations
            </p>
          </div>
          <div className="flex-shrink-0">
            <svg
              className="w-32 h-32"
              viewBox="0 0 100 100"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle
                cx="50"
                cy="50"
                r="45"
                strokeDasharray={`${(result.overallScore / 100) * 283} 283`}
                className="transition-all"
              />
            </svg>
            <p className="text-xs opacity-75 text-center -mt-4">Score</p>
          </div>
        </div>
      </div>

      {/* Category Breakdown */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Category Breakdown
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {result.categoryScores.map((score) => (
            <CategoryScore key={score.category} score={score} />
          ))}
        </div>
      </div>

      {/* Violations Summary */}
      {(criticalViolations.length > 0 || warningViolations.length > 0) && (
        <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-600 p-4 rounded">
          <h3 className="font-semibold text-red-900 dark:text-red-200">
            ⚠️ {criticalViolations.length + warningViolations.length} Issues Found
          </h3>
          <p className="text-sm text-red-700 dark:text-red-300 mt-1">
            {criticalViolations.length} critical • {warningViolations.length} warnings
          </p>
        </div>
      )}

      {/* Violations by Category */}
      <div className="space-y-8">
        {Object.values(RuleCategory).map((category) => {
          const categoryViolations = result.violations.filter((v) => getCategoryName(v.category) === category);
          if (categoryViolations.length === 0) return null;

          return (
            <div key={category}>
              <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                {category} ({categoryViolations.length})
              </h3>
              <div className="space-y-3">
                {categoryViolations.map((violation, idx) => (
                  <RuleCard key={idx} violation={violation} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
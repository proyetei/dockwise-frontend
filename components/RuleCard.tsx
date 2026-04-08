"use client";

import { RuleViolation, Severity, getCategoryName } from "@/lib/api";
import { useState } from "react";
import { categoryBorderColors } from "@/lib/utils";

interface RuleCardProps {
  violation: RuleViolation;
}

export default function RuleCard({ violation }: RuleCardProps) {
  const [expanded, setExpanded] = useState(false);

  const severityColors: Record<number, string> = {
    3: "bg-red-100 text-red-800",
    2: "bg-yellow-100 text-yellow-800",
    1: "bg-blue-100 text-blue-800",
  };

  return (
    <div
      className={`border rounded-lg p-4 bg-white dark:bg-gray-800 transition-all ${categoryBorderColors[getCategoryName(violation.category) as keyof typeof categoryBorderColors]}`}
    >
      <div
        onClick={() => setExpanded(!expanded)}
        className="cursor-pointer flex items-center justify-between"
      >
        <div className="flex items-center gap-3 flex-1">
          <div>
            <span
              className={`inline-block px-2 py-1 text-xs font-semibold rounded ${severityColors[violation.severity]}`}
            >
              {Severity[violation.severity]}
            </span>
          </div>
          <div className="flex-1">
            <p className="font-semibold text-gray-900 dark:text-white">
              {violation.title}
            </p>
            {violation.message && (
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {violation.message}
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 ml-4">
          {violation.lineNumber > 0 && (
            <span className="text-xs text-gray-500 dark:text-gray-400">
              Line {violation.lineNumber}
            </span>
          )}
          <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
            {expanded ? "▼" : "▶"}
          </button>
        </div>
      </div>

      {expanded && violation.suggestion && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <p className="text-sm text-green-700 dark:text-green-400 font-mono bg-green-50 dark:bg-green-900/20 p-2 rounded">
            💡 {violation.suggestion}
          </p>
        </div>
      )}
    </div>
  );
}
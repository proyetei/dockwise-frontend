"use client";

import { useState } from "react";
import api from "@/lib/api";

interface GetFixedDockerfileProps {
  analysisId: string;
}

export default function GetFixedDockerfile({ analysisId }: GetFixedDockerfileProps) {
  const [fixedContent, setFixedContent] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetFix = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await api.getFixedDockerfile(analysisId);
      setFixedContent(result.fixedDockerfile);
    } catch {
      setError("Failed to generate fixed Dockerfile. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (!fixedContent) return;
    const blob = new Blob([fixedContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Dockerfile";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <button
        onClick={handleGetFix}
        disabled={isLoading}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
      >
        {isLoading ? "Generating fix..." : "Get Fixed Dockerfile"}
      </button>

      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-600 p-4 rounded">
          <p className="text-red-800 dark:text-red-200 text-sm">{error}</p>
        </div>
      )}

      {fixedContent && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 dark:text-white">Fixed Dockerfile</h3>
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 text-sm bg-green-600 hover:bg-green-700 text-white font-medium py-1.5 px-3 rounded-lg transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 16l-5-5h3V4h4v7h3l-5 5zm-7 2h14v2H5v-2z" />
              </svg>
              Download
            </button>
          </div>
          <pre className="w-full p-4 bg-gray-900 text-green-400 rounded-lg font-mono text-sm overflow-x-auto whitespace-pre-wrap border border-gray-700">
            {fixedContent}
          </pre>
        </div>
      )}
    </div>
  );
}

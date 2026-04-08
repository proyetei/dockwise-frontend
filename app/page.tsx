"use client";

import { useState } from "react";
import FileUploader from "@/components/FileUploader";
import AnalysisResults from "@/components/AnalysisResults";
import api, { AnalysisReport } from "@/lib/api";
import RecentDocuments from "@/components/RecentDocuments";

export default function Home() {
  const [result, setResult] = useState<AnalysisReport | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async (content: string, fileName: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const analysisResult = await api.analyzeDockerfile(content);
      setResult(analysisResult);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to analyze Dockerfile"
      );
      console.error("Analysis error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!result ? (
          <div className="space-y-8">
            {/* Hero Section */}
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-blue-200 mb-4">
                Stop shipping lazy Dockerfiles
              </h2>
              <p className="text-l text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Get actionable insights on security, performance, size, and
                maintainability. Dockwise runs 15 battle-tested rules against your Dockerfile, catching bloat, security gaps, and inefficiencies before they hit production.
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-600 p-4 rounded mb-6">
                <p className="text-red-800 dark:text-red-200">{error}</p>
              </div>
            )}

            {/* Upload Section */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
              <FileUploader onUpload={handleUpload} isLoading={isLoading} />
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
              {[
                {
                  title: "Security",
                  icon: "🔒",
                  description:
                    "Detect vulnerabilities and security best practices",
                },
                {
                  title: "Performance",
                  icon: "⚡",
                  description:
                    "Optimize image build times and runtime efficiency",
                },
                {
                  title: "Size",
                  icon: "📦",
                  description: "Reduce image size and storage overhead",
                },
                {
                  title: "Maintainability",
                  icon: "🔧",
                  description: "Follow Docker best practices and standards",
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700"
                >
                  <p className="text-4xl mb-3">{feature.icon}</p>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Back Button */}
            <button
              onClick={handleReset}
              className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium flex items-center gap-2"
            >
              ← Back to Upload
            </button>

            {/* Results */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
              <AnalysisResults result={result} />
            </div>
          </div>
        )}
      </div>
      <RecentDocuments />
    </div>
  );
}
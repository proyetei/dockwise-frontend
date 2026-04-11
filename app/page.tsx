"use client";

import { useState } from "react";
import FileUploader from "@/components/FileUploader";
import AnalysisResults from "@/components/AnalysisResults";
import api, { AnalysisReport } from "@/lib/api";
import RecentDocuments from "@/components/RecentDocuments";
import GetFixedDockerfile from "@/components/GetFixedDockerfile";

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
          <>
            {/* Hero Section */}
            <div className="text-center mb-12 mt-12 animate-fade-in">
              <h2 className="text-4xl font-bold bg-linear-to-r from-blue-300 to-pink-400 bg-clip-text text-transparent mb-4">
                Stop shipping lazy code.
              </h2>
              <p className="text-l text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mt-16 mb-16">
                A DevOps Toolbox for streamlining workflows and auditing config files (Dockerfile, JSON, Kubernetes YAML) evaluating against 30+ rules, returning per-line annotations and fixed files.
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="animate-fade-in bg-red-50 dark:bg-red-900/20 border-l-4 border-red-600 p-4 rounded mb-6">
                <p className="text-red-800 dark:text-red-200">{error}</p>
              </div>
            )}

            

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 mb-16">
              {[
                {
                  title: "Security",
                  icon: "🔒",
                  description:
                    "Catch risky patterns before they reach production such as running as root, using latest tags, exposing unnecessary ports, and missing image digest pinning.",
                  delay: "animation-delay-200",
                },
                {
                  title: "Performance",
                  icon: "⚡",
                  description:
                    "Speed up builds by identifying inefficient layer ordering, missing build caches, and suboptimal RUN instruction grouping that adds unnecessary rebuild time.",
                  delay: "animation-delay-300",
                },
                {
                  title: "Size",
                  icon: "📦",
                  description:
                    "Shrink your final image by flagging bloated base images, leftover package caches, unnecessary dev dependencies, and missed multi-stage build opportunities.",
                  delay: "animation-delay-400",
                },
                {
                  title: "Maintainability",
                  icon: "🔧",
                  description:
                    "Keep Dockerfiles readable and team-friendly. Enforcing pinned versions, consistent formatting, clear LABEL metadata, and well-structured COPY instructions.",
                  delay: "animation-delay-500",
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className={`animate-fade-in-up ${feature.delay} bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(96,165,250,0.5)] hover:border-blue-400`}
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
            {/* Upload Section */}
            <div className="animate-fade-in-up animation-delay-100 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
              <FileUploader onUpload={handleUpload} isLoading={isLoading} />
            </div>
            <RecentDocuments />
          </>
        ) : (
          <div className="space-y-8 animate-fade-in">
            {/* Back Button */}
            <button
              onClick={handleReset}
              className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium flex items-center gap-2"
            >
              ← Back to Upload
            </button>

            {/* Results */}
            <div className="animate-fade-in-up animation-delay-100 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
              <AnalysisResults result={result!} />
            </div>

            {/* Fix */}
            <div className="animate-fade-in-up animation-delay-200 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
              <GetFixedDockerfile analysisId={result!.id} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api, { AnalysisReport } from "@/lib/api";
import AnalysisResults from "@/components/AnalysisResults";

export default function ResultPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [result, setResult] = useState<AnalysisReport | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    params.then(({ id }) =>
      api.getAnalysisById(id)
        .then(setResult)
        .catch(() => setError(true))
    );
  }, [params]);

  if (error) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <p className="text-gray-400">Analysis not found.</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          onClick={() => router.back()}
          className="text-blue-400 hover:text-blue-300 font-medium flex items-center gap-2 mb-8"
        >
          ← Back
        </button>
        <div className="animate-fade-in-up animation-delay-100 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <AnalysisResults result={result} />
        </div>
      </div>
    </div>
  );
}

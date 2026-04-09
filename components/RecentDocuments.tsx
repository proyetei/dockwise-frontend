"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api, { auth, AnalysisReport } from "@/lib/api";

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function scoreColor(score: number): string {
  if (score >= 80) return "text-green-400 border-green-500/40 bg-green-500/10";
  if (score >= 60) return "text-yellow-400 border-yellow-500/40 bg-yellow-500/10";
  return "text-red-400 border-red-500/40 bg-red-500/10";
}

export default function RecentDocuments() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [docs, setDocs] = useState<AnalysisReport[]>([]);

  const syncAuth = () => {
    const loggedIn = auth.isLoggedIn();
    setIsLoggedIn(loggedIn);
    if (loggedIn) {
      api.getUserHistory(6).then(setDocs).catch(() => {});
    } else {
      setDocs([]);
    }
  };

  useEffect(() => {
    syncAuth();
    window.addEventListener("authchange", syncAuth);
    return () => window.removeEventListener("authchange", syncAuth);
  }, []);

  if (!isLoggedIn) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 p-12">
        <div className="bg-gray-900/60 border border-gray-700/50 rounded-xl p-6 text-center">
          <p className="text-gray-400 text-sm">
            Please login to store your dockerfiles and view your past dockerfiles
          </p>
        </div>
      </div>
    );
  }

  if (docs.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-gray-900/60 border border-gray-700/50 rounded-xl p-6 text-center">
          <p className="text-gray-400 text-sm">
            No past files, please upload Dockerfile now
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12">
      <div className="bg-gray-900/60 border border-gray-700/50 rounded-xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-white font-semibold text-lg">Recent Documents</h2>
          <button className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors">
            View All →
          </button>
        </div>x

        <div className="flex flex-wrap gap-4">
          {docs.map((doc) => (
            <Link
              key={doc.id}
              href={`/results/${doc.id}`}
              className="bg-gray-800/70 border border-gray-700/50 rounded-xl p-4 w-44 flex flex-col gap-2 hover:border-gray-600 transition-colors"
            >
              <div className="flex items-start justify-between">
                {/* File icon */}
                <div className="w-10 h-10 rounded-lg bg-pink-600/20 border border-pink-500/30 flex items-center justify-center text-pink-400">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                </div>

                {/* Score badge */}
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${scoreColor(doc.overallScore)}`}>
                  ★ {doc.overallScore}
                </span>
              </div>

              <div>
                <p className="text-white text-sm font-medium">Dockerfile</p>
                <p className="text-gray-500 text-xs flex items-center gap-1 mt-1">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  {timeAgo(doc.createdAt)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

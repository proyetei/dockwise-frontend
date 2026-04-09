export const categoryColors: Record<string, string> = {
  Security: "bg-red-50 text-red-900 border-red-200",
  Performance: "bg-orange-50 text-orange-900 border-orange-200",
  Size: "bg-blue-50 text-blue-900 border-blue-200",
  Maintainability: "bg-purple-50 text-purple-900 border-purple-200",
};

export const severityColors: Record<string, string> = {
  critical: "bg-red-100 text-red-800",
  high: "bg-orange-100 text-orange-800",
  medium: "bg-yellow-100 text-yellow-800",
  low: "bg-green-100 text-green-800",
};

export const categoryBorderColors: Record<string, string> = {
  Security: "border-l-4 border-red-600",
  Performance: "border-l-4 border-orange-600",
  Size: "border-l-4 border-blue-600",
  Maintainability: "border-l-4 border-purple-600",
};

export const categoryBgColors: Record<string, string> = {
  Security: "from-red-600 to-red-700",
  Performance: "from-orange-600 to-orange-700",
  Size: "from-blue-600 to-blue-700",
  Maintainability: "from-purple-600 to-purple-700",
};

export function getScoreColor(score: number): string {
  if (score >= 90) return "text-green-600";
  if (score >= 80) return "text-green-400";
  if (score >= 70) return "text-orange-400";
  return "text-red-600";
}

export function getScoreBgColor(score: number): string {
  if (score >= 80) return "bg-green-50";
  if (score >= 60) return "bg-yellow-50";
  if (score >= 40) return "bg-orange-50";
  return "bg-red-50";
}

export function getScoreBannerBg(score: number): string {
  if (score >= 90) return "bg-green-600";
  if (score >= 80) return "bg-green-400";
  if (score >= 70) return "bg-orange-400";
  return "bg-red-600";
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
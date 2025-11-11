"use client";

import { useState, useMemo } from "react";
import type React from "react";

const severityConfig = {
  critical: {
    bg: "bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/30 dark:to-red-900/20",
    border: "border-red-300 dark:border-red-800",
    badge: "bg-red-600 text-white dark:bg-red-700",
    icon: "🔥",
    pulse: "animate-pulse",
  },
  high: {
    bg: "bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/30 dark:to-orange-900/20",
    border: "border-orange-300 dark:border-orange-800",
    badge: "bg-orange-600 text-white dark:bg-orange-700",
    icon: "⚡",
    pulse: "",
  },
  medium: {
    bg: "bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/30 dark:to-yellow-900/20",
    border: "border-yellow-300 dark:border-yellow-800",
    badge: "bg-yellow-600 text-white dark:bg-yellow-700",
    icon: "⚠️",
    pulse: "",
  },
  low: {
    bg: "bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-900/20",
    border: "border-blue-300 dark:border-blue-800",
    badge: "bg-blue-600 text-white dark:bg-blue-700",
    icon: "ℹ️",
    pulse: "",
  },
};

export function PainPointCards({
  painPoints,
}: {
  painPoints: Array<{
    title: string;
    description: string;
    severity: "critical" | "high" | "medium" | "low";
    impact?: string;
  }>;
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedSeverity, setSelectedSeverity] = useState<
    "all" | "critical" | "high" | "medium" | "low"
  >("all");
  const [searchQuery, setSearchQuery] = useState("");

  const severityCounts = useMemo(() => {
    const counts = { critical: 0, high: 0, medium: 0, low: 0 };
    painPoints.forEach((pain) => {
      counts[pain.severity]++;
    });
    return counts;
  }, [painPoints]);

  const filteredPainPoints = useMemo(() => {
    let filtered = [...painPoints];

    if (selectedSeverity !== "all") {
      filtered = filtered.filter((p) => p.severity === selectedSeverity);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.impact?.toLowerCase().includes(query),
      );
    }

    const severityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
    return filtered.sort(
      (a, b) => severityOrder[a.severity] - severityOrder[b.severity],
    );
  }, [painPoints, selectedSeverity, searchQuery]);

  return (
    <div className="my-8">
      {/* Header with Filters */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-2xl font-bold text-gray-950 dark:text-white">
              Pain Point Statement Cards
            </h3>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              {filteredPainPoints.length} of {painPoints.length} pain points
              shown
            </p>
          </div>
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search pain points..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 pl-10 text-sm shadow-sm transition-all duration-200 focus:border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:border-white/10 dark:bg-gray-800 dark:text-white dark:focus:border-white/20 dark:focus:ring-white/10 sm:w-64"
            />
            <svg
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 transition-colors duration-200"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

        {/* Severity Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSelectedSeverity("all")}
            className={`rounded-lg border-2 px-4 py-2 text-sm font-semibold transition-all duration-200 ease-in-out ${
              selectedSeverity === "all"
                ? "border-gray-950 bg-gray-950 text-white shadow-lg dark:border-white dark:bg-white dark:text-gray-950"
                : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:shadow-md dark:border-white/10 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-white/20"
            }`}
          >
            All ({painPoints.length})
          </button>
          {Object.entries(severityConfig).map(([severity, config]) => (
            <button
              key={severity}
              onClick={() =>
                setSelectedSeverity(severity as typeof selectedSeverity)
              }
              className={`flex items-center gap-2 rounded-lg border-2 px-4 py-2 text-sm font-semibold capitalize transition-all duration-200 ease-in-out ${
                selectedSeverity === severity
                  ? "shadow-lg"
                  : "hover:shadow-md"
              }`}
              style={{
                backgroundColor:
                  selectedSeverity === severity
                    ? config.bg.includes("red")
                      ? "rgb(254 242 242)"
                      : config.bg.includes("orange")
                        ? "rgb(255 247 237)"
                        : config.bg.includes("yellow")
                          ? "rgb(254 252 232)"
                          : "rgb(239 246 255)"
                    : "white",
                borderColor:
                  selectedSeverity === severity
                    ? config.border.includes("red")
                      ? "rgb(252 165 165)"
                      : config.border.includes("orange")
                        ? "rgb(253 186 116)"
                        : config.border.includes("yellow")
                          ? "rgb(253 224 71)"
                          : "rgb(147 197 253)"
                    : "rgb(229 231 235)",
              }}
            >
              <span>{config.icon}</span>
              <span>{severity}</span>
              <span className="rounded-full bg-white px-2 py-0.5 text-xs font-bold shadow-sm transition-transform duration-200 dark:bg-gray-800">
                {severityCounts[severity as keyof typeof severityCounts]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Pain Point Cards Grid */}
      {filteredPainPoints.length === 0 ? (
        <div className="rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-12 text-center dark:border-gray-700 dark:bg-gray-800/50">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <p className="mt-4 text-sm font-medium text-gray-600 dark:text-gray-400">
            No pain points found matching your filters
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPainPoints.map((pain, index) => {
            const config = severityConfig[pain.severity];
            const isHovered = hoveredIndex === index;

            return (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-xl border-2 p-5 shadow-lg transition-all duration-300 ease-in-out ${
                  isHovered
                    ? "scale-[1.02] shadow-2xl ring-4 ring-gray-200 dark:ring-white/10"
                    : "hover:scale-[1.01] hover:shadow-xl"
                } ${config.bg} ${config.border}`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Header */}
                <div className="mb-3 flex items-start justify-between">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <span className="text-2xl flex-shrink-0 transition-transform duration-200 ease-in-out group-hover:scale-110">
                      {config.icon}
                    </span>
                    <h4 className="text-base font-bold text-gray-950 dark:text-white truncate">
                      {pain.title}
                    </h4>
                  </div>
                  <span
                    className={`flex-shrink-0 rounded-full px-2.5 py-1 text-xs font-bold uppercase tracking-wide shadow-md transition-all duration-200 ease-in-out ${
                      isHovered ? "scale-105" : ""
                    } ${config.badge} ${config.pulse}`}
                  >
                    {pain.severity}
                  </span>
                </div>

                {/* Description */}
                <p className="mb-3 text-sm leading-relaxed text-gray-700 dark:text-gray-300 line-clamp-3">
                  {pain.description}
                </p>

                {/* Impact */}
                {pain.impact && (
                  <div className="rounded-lg border border-white/50 bg-white/70 p-3 backdrop-blur-sm transition-all duration-200 dark:border-gray-700/50 dark:bg-gray-800/70">
                    <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                      <svg
                        className="h-3.5 w-3.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      Impact
                    </div>
                    <p className="text-xs leading-relaxed text-gray-700 dark:text-gray-300">
                      {pain.impact}
                    </p>
                  </div>
                )}

                {/* Decorative corner */}
                <div className="absolute right-0 top-0 h-24 w-24 overflow-hidden opacity-20">
                  <div
                    className={`absolute right-0 top-0 h-32 w-32 -translate-y-1/2 translate-x-1/2 rotate-45 rounded-full transition-transform duration-300 ease-in-out ${
                      isHovered ? "scale-110" : ""
                    } ${
                      pain.severity === "critical"
                        ? "bg-red-300 dark:bg-red-900"
                        : pain.severity === "high"
                          ? "bg-orange-300 dark:bg-orange-900"
                          : pain.severity === "medium"
                            ? "bg-yellow-300 dark:bg-yellow-900"
                            : "bg-blue-300 dark:bg-blue-900"
                    }`}
                  />
                </div>

                {/* Hover effect overlay */}
                {isHovered && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/30 to-transparent transition-opacity duration-200 dark:from-white/10" />
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

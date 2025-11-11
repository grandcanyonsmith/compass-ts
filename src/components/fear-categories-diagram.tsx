"use client";

import { useEffect, useState } from "react";
import type React from "react";

const fearIcons = {
  financial: (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
      <path
        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93c-1.71-.36-3.16-1.46-3.27-3.4h1.96c.1 1.05.82 1.87 2.65 1.87 1.96 0 2.4-.98 2.4-1.59 0-.83-.44-1.61-2.67-2.14-2.48-.6-4.18-1.62-4.18-3.67 0-1.72 1.39-2.84 3.11-3.21V4h2.67v1.95c1.86.45 2.79 1.86 2.85 3.39H14.3c-.05-1.11-.64-1.87-2.22-1.87-1.5 0-2.4.68-2.4 1.64 0 .84.65 1.39 2.67 1.91s4.18 1.39 4.18 3.91c-.01 1.83-1.38 2.83-3.12 3.16z"
        fill="currentColor"
      />
    </svg>
  ),
  identity: (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
      <path
        d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
        fill="currentColor"
      />
    </svg>
  ),
  time: (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
      <path
        d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"
        fill="currentColor"
      />
    </svg>
  ),
  relationship: (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
      <path
        d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A1.5 1.5 0 0018.54 7H17.5c-.8 0-1.54.5-1.85 1.26l-1.23 3.7c-.13.4-.52.66-.94.66h-.01c-.42 0-.81-.26-.94-.66L11.35 8.26C11.04 7.5 10.3 7 9.5 7H8.46c-.8 0-1.52.5-1.82 1.24L4.1 16H6.6v6h2v-6h2v6h2v-6h2v6h2zm-11.5-9.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5S8 9.17 8 10s.67 1.5 1.5 1.5zM5.5 6c1.11 0 2-.89 2-2s-.89-2-2-2-2 .89-2 2 .89 2 2 2zm-1 16v-7H2v7h2.5z"
        fill="currentColor"
      />
    </svg>
  ),
  control: (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
      <path
        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
        fill="currentColor"
      />
    </svg>
  ),
};

function getFearIcon(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes("financial") || lower.includes("money")) {
    return fearIcons.financial;
  }
  if (lower.includes("identity") || lower.includes("reputation")) {
    return fearIcons.identity;
  }
  if (lower.includes("time")) {
    return fearIcons.time;
  }
  if (lower.includes("relationship") || lower.includes("family")) {
    return fearIcons.relationship;
  }
  if (lower.includes("control")) {
    return fearIcons.control;
  }
  return fearIcons.financial;
}

const intensityColors = [
  "from-red-500 to-red-600",
  "from-orange-500 to-orange-600",
  "from-amber-500 to-amber-600",
  "from-yellow-500 to-yellow-600",
];

export function FearCategoriesDiagram({
  categories,
}: {
  categories: Array<{
    name: string;
    description: string;
    intensity: number;
    examples?: string[];
  }>;
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [sortBy, setSortBy] = useState<"intensity" | "name">("intensity");
  const maxIntensity = Math.max(...categories.map((c) => c.intensity), 10);
  const avgIntensity =
    categories.reduce((sum, c) => sum + c.intensity, 0) / categories.length;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const sortedCategories = [...categories].sort((a, b) => {
    if (sortBy === "intensity") {
      return b.intensity - a.intensity;
    }
    return a.name.localeCompare(b.name);
  });

  return (
    <div className="my-8 rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 via-white to-gray-50 p-6 shadow-xl dark:border-white/10 dark:from-gray-900 dark:via-gray-900 dark:to-gray-950">
      {/* Header with Stats */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-2xl font-bold text-gray-950 dark:text-white">
            Fear Categories
          </h3>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Understanding the intensity and impact of different fear types
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          {/* Summary Stats */}
          <div className="flex gap-3">
            <div className="rounded-lg bg-white px-3 py-2 shadow-md dark:bg-gray-800">
              <div className="text-xs font-medium text-gray-500 dark:text-gray-400">
                Avg Intensity
              </div>
              <div className="text-lg font-bold text-gray-950 dark:text-white">
                {avgIntensity.toFixed(1)}
              </div>
            </div>
            <div className="rounded-lg bg-white px-3 py-2 shadow-md dark:bg-gray-800">
              <div className="text-xs font-medium text-gray-500 dark:text-gray-400">
                Categories
              </div>
              <div className="text-lg font-bold text-gray-950 dark:text-white">
                {categories.length}
              </div>
            </div>
          </div>
          {/* Sort Toggle */}
          <div className="flex rounded-lg border border-gray-200 bg-white p-1 dark:border-white/10 dark:bg-gray-800">
            <button
              onClick={() => setSortBy("intensity")}
              className={`rounded px-3 py-1 text-xs font-medium transition-all duration-200 ease-in-out ${
                sortBy === "intensity"
                  ? "bg-gray-950 text-white shadow-sm dark:bg-white dark:text-gray-950"
                  : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
              }`}
            >
              Intensity
            </button>
            <button
              onClick={() => setSortBy("name")}
              className={`rounded px-3 py-1 text-xs font-medium transition-all duration-200 ease-in-out ${
                sortBy === "name"
                  ? "bg-gray-950 text-white shadow-sm dark:bg-white dark:text-gray-950"
                  : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
              }`}
            >
              Name
            </button>
          </div>
        </div>
      </div>

      {/* Visual Comparison Chart */}
      <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-gray-800/50">
        <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
          Intensity Comparison
        </div>
        <div className="flex items-end gap-2">
          {sortedCategories.map((category, index) => {
            const heightPercentage = (category.intensity / maxIntensity) * 100;
            const intensityLevel = Math.floor(
              (category.intensity / maxIntensity) * 4,
            );
            const colorClass = intensityColors[Math.min(intensityLevel, 3)];
            const isHovered = hoveredIndex === index;

            return (
              <div
                key={index}
                className="group flex-1"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="relative flex h-32 flex-col justify-end">
                  <div
                    className={`w-full rounded-t-lg bg-gradient-to-t ${colorClass} transition-all duration-500 ease-out ${
                      isHovered ? "opacity-100" : "opacity-80"
                    }`}
                    style={{
                      height: isMounted ? `${heightPercentage}%` : "0%",
                      transitionDelay: `${index * 0.05}s`,
                    }}
                  />
                  {isHovered && (
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-gray-950 px-2 py-1 text-xs font-bold text-white shadow-lg transition-opacity duration-200 dark:bg-white dark:text-gray-950">
                      {category.intensity}
                    </div>
                  )}
                </div>
                <div className="mt-2 text-center">
                  <div
                    className={`text-xs font-medium transition-colors duration-200 ${
                      isHovered
                        ? "text-gray-950 dark:text-white"
                        : "text-gray-600 dark:text-gray-400"
                    }`}
                  >
                    {category.name.split(" ")[0]}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Category Cards */}
      <div className="space-y-4">
        {sortedCategories.map((category, index) => {
          const widthPercentage = (category.intensity / maxIntensity) * 100;
          const isHovered = hoveredIndex === index;
          const icon = getFearIcon(category.name);
          const intensityLevel = Math.floor(
            (category.intensity / maxIntensity) * 4,
          );
          const colorClass = intensityColors[Math.min(intensityLevel, 3)];

          return (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-xl border-2 bg-white p-5 transition-all duration-300 ease-in-out ${
                isHovered
                  ? "scale-[1.01] border-gray-400 shadow-2xl dark:border-white/30"
                  : "border-gray-200 shadow-lg hover:border-gray-300 hover:shadow-xl dark:border-white/10 dark:bg-gray-900/50"
              }`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Header */}
              <div className="mb-3 flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${colorClass} text-white shadow-xl transition-all duration-300 ease-in-out ${
                      isHovered ? "scale-105 rotate-2 shadow-2xl" : ""
                    }`}
                  >
                    {icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-gray-950 dark:text-white">
                      {category.name}
                    </h4>
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                      {category.description}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <div className="rounded-full bg-gradient-to-br from-gray-100 to-gray-200 px-4 py-2 text-base font-bold text-gray-950 shadow-md transition-all duration-200 dark:from-gray-800 dark:to-gray-700 dark:text-white">
                    {category.intensity}/{maxIntensity}
                  </div>
                  <div className="mt-1 text-xs font-medium text-gray-500 dark:text-gray-400">
                    Intensity
                  </div>
                </div>
              </div>

              {/* Progress bar with percentage */}
              <div className="mb-4">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-medium text-gray-600 dark:text-gray-400">
                    Intensity Level
                  </span>
                  <span className="font-bold text-gray-950 dark:text-white">
                    {widthPercentage.toFixed(0)}%
                  </span>
                </div>
                <div className="h-4 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${colorClass} shadow-md transition-all duration-1000 ease-out`}
                    style={{
                      width: isMounted ? `${widthPercentage}%` : "0%",
                      transitionDelay: `${index * 0.1}s`,
                    }}
                  />
                </div>
              </div>

              {/* Examples */}
              {category.examples && category.examples.length > 0 && (
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isHovered ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="rounded-lg border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 dark:border-white/10 dark:from-gray-800/50 dark:to-gray-900/50">
                    <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                        />
                      </svg>
                      Common Examples
                    </div>
                    <ul className="space-y-2">
                      {category.examples.map((example, exampleIndex) => {
                        // Parse example text and quote (format: "Example — 'Quote'")
                        const parts = example.split(" — ");
                        const exampleText = parts[0];
                        const quote = parts[1] || null;

                        return (
                          <li
                            key={exampleIndex}
                            className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"
                          >
                            <span className="mt-0.5 flex-shrink-0 text-red-500 dark:text-red-400">
                              <svg
                                className="h-4 w-4"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            </span>
                            <span className="flex-1 leading-relaxed">
                              {exampleText}
                              {quote && (
                                <span className="ml-2 text-gray-500 dark:text-gray-400">
                                  — {quote}
                                </span>
                              )}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              )}

              {/* Decorative elements */}
              <div className="absolute right-0 top-0 h-32 w-32 overflow-hidden opacity-10">
                <div className="absolute right-0 top-0 h-40 w-40 -translate-y-1/2 translate-x-1/2 rotate-45 rounded-full bg-gradient-to-br from-red-200 via-orange-200 to-amber-200 dark:from-red-900 dark:via-orange-900 dark:to-amber-900" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

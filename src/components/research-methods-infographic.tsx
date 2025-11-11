"use client";

import { useState } from "react";
import type React from "react";

// Simple SVG icons for research methods
const ResearchIcons = {
  survey: (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  interview: (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  social: (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  data: (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  competitor: (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  report: (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

const methodColors = [
  "bg-blue-50 border-blue-200 text-blue-900 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-300",
  "bg-green-50 border-green-200 text-green-900 dark:bg-green-900/20 dark:border-green-800 dark:text-green-300",
  "bg-purple-50 border-purple-200 text-purple-900 dark:bg-purple-900/20 dark:border-purple-800 dark:text-purple-300",
  "bg-orange-50 border-orange-200 text-orange-900 dark:bg-orange-900/20 dark:border-orange-800 dark:text-orange-300",
  "bg-pink-50 border-pink-200 text-pink-900 dark:bg-pink-900/20 dark:border-pink-800 dark:text-pink-300",
  "bg-cyan-50 border-cyan-200 text-cyan-900 dark:bg-cyan-900/20 dark:border-cyan-800 dark:text-cyan-300",
];

function getMethodIcon(title: string) {
  const lower = title.toLowerCase();
  if (lower.includes("survey") || lower.includes("questionnaire")) {
    return ResearchIcons.survey;
  }
  if (lower.includes("interview") || lower.includes("focus")) {
    return ResearchIcons.interview;
  }
  if (lower.includes("social")) {
    return ResearchIcons.social;
  }
  if (lower.includes("data") || lower.includes("customer")) {
    return ResearchIcons.data;
  }
  if (lower.includes("competitor")) {
    return ResearchIcons.competitor;
  }
  if (lower.includes("report") || lower.includes("research")) {
    return ResearchIcons.report;
  }
  return ResearchIcons.data; // default
}

export function ResearchMethodsInfographic({
  methods,
}: {
  methods: Array<{
    title: string;
    description: string;
    steps?: string[];
  }>;
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="my-8 rounded-lg border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-6 shadow-sm dark:border-white/10 dark:from-gray-900 dark:to-gray-950">
      <h3 className="mb-6 text-xl font-semibold text-gray-950 dark:text-white">
        Research Methods
      </h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {methods.map((method, index) => {
          const colorClass = methodColors[index % methodColors.length];
          const isHovered = hoveredIndex === index;
          const icon = getMethodIcon(method.title);

          return (
            <div
              key={index}
              className={`group relative rounded-lg border p-5 transition-all duration-300 ${
                isHovered
                  ? "scale-105 shadow-lg"
                  : "shadow-sm hover:shadow-md"
              } ${colorClass}`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Number badge */}
              <div className="mb-3 flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-white text-base font-bold shadow-md transition-transform duration-300 group-hover:scale-110 dark:bg-gray-900">
                    {index + 1}
                  </div>
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-white/80 text-gray-700 transition-transform duration-300 group-hover:scale-110 dark:bg-gray-900/80 dark:text-gray-300">
                    {icon}
                  </div>
                </div>
              </div>

              {/* Title */}
              <h4 className="mb-2 text-base font-bold text-gray-950 dark:text-white">
                {method.title}
              </h4>

              {/* Description */}
              <p className="mb-4 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                {method.description}
              </p>

              {/* Steps */}
              {method.steps && method.steps.length > 0 && (
                <div className="space-y-2 border-t border-white/50 pt-3 dark:border-gray-700/50">
                  <div className="text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                    Steps:
                  </div>
                  <ul className="space-y-2">
                    {method.steps.map((step, stepIndex) => (
                      <li
                        key={stepIndex}
                        className="flex items-start gap-2 text-xs leading-relaxed text-gray-700 dark:text-gray-300"
                      >
                        <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-white text-xs font-semibold shadow-sm dark:bg-gray-900">
                          {stepIndex + 1}
                        </span>
                        <span className="flex-1">{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Decorative corner */}
              <div className="absolute right-0 top-0 h-16 w-16 overflow-hidden">
                <div className="absolute right-0 top-0 h-20 w-20 -translate-y-1/2 translate-x-1/2 rotate-45 rounded-full bg-white/20 dark:bg-gray-800/20" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

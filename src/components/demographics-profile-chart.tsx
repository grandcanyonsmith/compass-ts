"use client";

import { useState } from "react";
import type React from "react";

// SVG icons for demographic categories
const DemographicIcons = {
  age: (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.31-8.86c-1.77-.45-2.34-.94-2.34-1.67 0-.84.79-1.43 2.1-1.43 1.38 0 1.9.66 1.94 1.64h1.71c-.05-1.34-.87-2.57-2.49-2.97V5H10.9v1.69c-1.51.32-2.72 1.3-2.72 2.81 0 1.79 1.49 2.69 3.66 3.21 1.95.46 2.34 1.15 2.34 1.87 0 .53-.39 1.39-2.1 1.39-1.6 0-2.23-.72-2.32-1.64H8.04c.1 1.7 1.36 2.66 2.86 2.97V19h2.34v-1.67c1.52-.29 2.72-1.16 2.73-2.77-.01-2.2-1.9-2.96-3.66-3.42z"
        fill="currentColor"
      />
    </svg>
  ),
  gender: (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="9" r="2" stroke="currentColor" strokeWidth="2" />
      <circle cx="15" cy="9" r="2" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
  location: (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  occupation: (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M20 6h-2.18c.11-.31.18-.65.18-1a2.996 2.996 0 00-5.5-1.65l-.5.67-.5-.68C10.96 2.54 10 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm11 15H4v-2h16v2zm0-5H4V8h5.08L7 10.83 8.62 12 11 8.76l1-1.36 1 1.36L15.38 12 17 10.83 14.92 8H20v6z"
        fill="currentColor"
      />
    </svg>
  ),
  income: (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"
        fill="currentColor"
      />
    </svg>
  ),
  education: (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z"
        fill="currentColor"
      />
    </svg>
  ),
  familyStatus: (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A1.5 1.5 0 0018.54 7H17.5c-.8 0-1.54.5-1.85 1.26l-1.23 3.7c-.13.4-.52.66-.94.66h-.01c-.42 0-.81-.26-.94-.66L11.35 8.26C11.04 7.5 10.3 7 9.5 7H8.46c-.8 0-1.52.5-1.82 1.24L4.1 16H6.6v6h2v-6h2v6h2v-6h2v6h2zm-11.5-9.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5S8 9.17 8 10s.67 1.5 1.5 1.5zM5.5 6c1.11 0 2-.89 2-2s-.89-2-2-2-2 .89-2 2 .89 2 2 2zm-1 16v-7H2v7h2.5z"
        fill="currentColor"
      />
    </svg>
  ),
};

const demographicCategories = {
  personal: ["age", "gender", "familyStatus"],
  professional: ["occupation", "income", "education"],
  geographic: ["location"],
};

function getIcon(key: string) {
  return DemographicIcons[key as keyof typeof DemographicIcons] || null;
}

function getCategory(key: string): "personal" | "professional" | "geographic" {
  if (demographicCategories.personal.includes(key)) return "personal";
  if (demographicCategories.professional.includes(key)) return "professional";
  return "geographic";
}

export function DemographicsProfileChart({
  demographics,
}: {
  demographics: {
    age?: string;
    gender?: string;
    location?: string;
    occupation?: string;
    income?: string;
    education?: string;
    familyStatus?: string;
  };
}) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  const entries = Object.entries(demographics).filter(([_, value]) => value);

  // Group entries by category
  const grouped = {
    personal: entries.filter(([key]) =>
      demographicCategories.personal.includes(key),
    ),
    professional: entries.filter(([key]) =>
      demographicCategories.professional.includes(key),
    ),
    geographic: entries.filter(([key]) =>
      demographicCategories.geographic.includes(key),
    ),
  };

  return (
    <div className="my-8 rounded-lg border border-gray-200 bg-gradient-to-br from-white to-gray-50 p-6 shadow-sm dark:border-white/10 dark:from-gray-900 dark:to-gray-950">
      <h3 className="mb-6 text-xl font-semibold text-gray-950 dark:text-white">
        Demographics Profile Chart
      </h3>

      <div className="space-y-6">
        {/* Personal Demographics */}
        {grouped.personal.length > 0 && (
          <div>
            <div className="mb-3 flex items-center gap-2">
              <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Personal
              </h4>
              <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {grouped.personal.map(([key, value]) => {
                const icon = getIcon(key);
                const isHovered = hoveredKey === key;
                return (
                  <div
                    key={key}
                    className={`group relative overflow-hidden rounded-lg border bg-white p-4 transition-all duration-200 ${
                      isHovered
                        ? "scale-105 border-gray-300 shadow-md dark:border-white/20 dark:bg-gray-800"
                        : "border-gray-200 shadow-sm hover:border-gray-300 hover:shadow-md dark:border-white/10 dark:bg-gray-900/50 dark:hover:border-white/20"
                    }`}
                    onMouseEnter={() => setHoveredKey(key)}
                    onMouseLeave={() => setHoveredKey(null)}
                  >
                    <div className="mb-2 flex items-center gap-2">
                      {icon && (
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-600 transition-transform duration-200 group-hover:scale-110 dark:bg-blue-900/30 dark:text-blue-400">
                          {icon}
                        </div>
                      )}
                      <div className="text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                        {key.replace(/([A-Z])/g, " $1").trim()}
                      </div>
                    </div>
                    <div className="text-base font-semibold text-gray-950 dark:text-white">
                      {value}
                    </div>
                    {/* Decorative accent */}
                    <div className="absolute right-0 top-0 h-12 w-12 overflow-hidden">
                      <div className="absolute right-0 top-0 h-16 w-16 -translate-y-1/2 translate-x-1/2 rotate-45 rounded-full bg-blue-50 dark:bg-blue-900/10" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Professional Demographics */}
        {grouped.professional.length > 0 && (
          <div>
            <div className="mb-3 flex items-center gap-2">
              <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Professional
              </h4>
              <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {grouped.professional.map(([key, value]) => {
                const icon = getIcon(key);
                const isHovered = hoveredKey === key;
                return (
                  <div
                    key={key}
                    className={`group relative overflow-hidden rounded-lg border bg-white p-4 transition-all duration-200 ${
                      isHovered
                        ? "scale-105 border-gray-300 shadow-md dark:border-white/20 dark:bg-gray-800"
                        : "border-gray-200 shadow-sm hover:border-gray-300 hover:shadow-md dark:border-white/10 dark:bg-gray-900/50 dark:hover:border-white/20"
                    }`}
                    onMouseEnter={() => setHoveredKey(key)}
                    onMouseLeave={() => setHoveredKey(null)}
                  >
                    <div className="mb-2 flex items-center gap-2">
                      {icon && (
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100 text-green-600 transition-transform duration-200 group-hover:scale-110 dark:bg-green-900/30 dark:text-green-400">
                          {icon}
                        </div>
                      )}
                      <div className="text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                        {key.replace(/([A-Z])/g, " $1").trim()}
                      </div>
                    </div>
                    <div className="text-base font-semibold text-gray-950 dark:text-white">
                      {value}
                    </div>
                    {/* Decorative accent */}
                    <div className="absolute right-0 top-0 h-12 w-12 overflow-hidden">
                      <div className="absolute right-0 top-0 h-16 w-16 -translate-y-1/2 translate-x-1/2 rotate-45 rounded-full bg-green-50 dark:bg-green-900/10" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Geographic Demographics */}
        {grouped.geographic.length > 0 && (
          <div>
            <div className="mb-3 flex items-center gap-2">
              <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Geographic
              </h4>
              <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {grouped.geographic.map(([key, value]) => {
                const icon = getIcon(key);
                const isHovered = hoveredKey === key;
                return (
                  <div
                    key={key}
                    className={`group relative overflow-hidden rounded-lg border bg-white p-4 transition-all duration-200 ${
                      isHovered
                        ? "scale-105 border-gray-300 shadow-md dark:border-white/20 dark:bg-gray-800"
                        : "border-gray-200 shadow-sm hover:border-gray-300 hover:shadow-md dark:border-white/10 dark:bg-gray-900/50 dark:hover:border-white/20"
                    }`}
                    onMouseEnter={() => setHoveredKey(key)}
                    onMouseLeave={() => setHoveredKey(null)}
                  >
                    <div className="mb-2 flex items-center gap-2">
                      {icon && (
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100 text-purple-600 transition-transform duration-200 group-hover:scale-110 dark:bg-purple-900/30 dark:text-purple-400">
                          {icon}
                        </div>
                      )}
                      <div className="text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                        {key.replace(/([A-Z])/g, " $1").trim()}
                      </div>
                    </div>
                    <div className="text-base font-semibold text-gray-950 dark:text-white">
                      {value}
                    </div>
                    {/* Decorative accent */}
                    <div className="absolute right-0 top-0 h-12 w-12 overflow-hidden">
                      <div className="absolute right-0 top-0 h-16 w-16 -translate-y-1/2 translate-x-1/2 rotate-45 rounded-full bg-purple-50 dark:bg-purple-900/10" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

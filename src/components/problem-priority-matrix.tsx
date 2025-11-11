"use client";

import { useState, useEffect, useMemo } from "react";
import type React from "react";

const quadrantConfig = {
  "do-first": {
    label: "Do First",
    bg: "bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20",
    border: "border-red-300 dark:border-red-800",
    text: "text-red-900 dark:text-red-300",
    icon: "🚨",
    color: "#ef4444",
  },
  schedule: {
    label: "Schedule",
    bg: "bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20",
    border: "border-blue-300 dark:border-blue-800",
    text: "text-blue-900 dark:text-blue-300",
    icon: "📅",
    color: "#3b82f6",
  },
  delegate: {
    label: "Delegate",
    bg: "bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20",
    border: "border-yellow-300 dark:border-yellow-800",
    text: "text-yellow-900 dark:text-yellow-300",
    icon: "👥",
    color: "#eab308",
  },
  eliminate: {
    label: "Eliminate",
    bg: "bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900",
    border: "border-gray-300 dark:border-gray-700",
    text: "text-gray-700 dark:text-gray-400",
    icon: "❌",
    color: "#6b7280",
  },
};

function getQuadrant(urgency: number, importance: number) {
  if (importance >= 5 && urgency >= 5) return "do-first";
  if (importance >= 5 && urgency < 5) return "schedule";
  if (importance < 5 && urgency >= 5) return "delegate";
  return "eliminate";
}

export function ProblemPriorityMatrix({
  problems,
}: {
  problems: Array<{
    name: string;
    urgency: number;
    importance: number;
    description?: string;
  }>;
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedQuadrant, setSelectedQuadrant] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [selectedProblem, setSelectedProblem] = useState<number | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const gridSize = 400;
  const padding = 60;

  const quadrantStats = useMemo(() => {
    const stats = {
      "do-first": 0,
      schedule: 0,
      delegate: 0,
      eliminate: 0,
    };
    problems.forEach((problem) => {
      const quadrant = getQuadrant(problem.urgency, problem.importance);
      stats[quadrant as keyof typeof stats]++;
    });
    return stats;
  }, [problems]);

  const filteredProblems = useMemo(() => {
    if (!selectedQuadrant) return problems;
    return problems.filter(
      (p) => getQuadrant(p.urgency, p.importance) === selectedQuadrant,
    );
  }, [problems, selectedQuadrant]);

  return (
    <div className="my-8 rounded-xl border border-gray-200 bg-gradient-to-br from-white to-gray-50 p-6 shadow-xl dark:border-white/10 dark:from-gray-900 dark:to-gray-950">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-2xl font-bold text-gray-950 dark:text-white">
            Problem Priority Matrix
          </h3>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Visualize problem urgency vs. importance to prioritize effectively
          </p>
        </div>
        {/* Quadrant Stats */}
        <div className="flex flex-wrap gap-2">
          {Object.entries(quadrantConfig).map(([key, config]) => (
            <div
              key={key}
              className={`flex items-center gap-2 rounded-lg border-2 px-3 py-2 transition-all duration-200 ease-in-out ${
                selectedQuadrant === key
                  ? "shadow-lg"
                  : "opacity-75 hover:opacity-100"
              } ${config.bg} ${config.border}`}
              onClick={() =>
                setSelectedQuadrant(selectedQuadrant === key ? null : key)
              }
            >
              <span className="text-lg">{config.icon}</span>
              <div className="text-xs">
                <div className="font-bold">{config.label}</div>
                <div className="text-gray-600 dark:text-gray-400">
                  {quadrantStats[key as keyof typeof quadrantStats]} problems
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Matrix Visualization */}
      <div className="mb-8">
        <div className="relative mx-auto" style={{ width: gridSize, height: gridSize }}>
          <svg
            className="absolute inset-0"
            viewBox={`0 0 ${gridSize} ${gridSize}`}
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Grid lines */}
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
              <g key={i}>
                <line
                  x1={padding + (i * (gridSize - 2 * padding)) / 10}
                  y1={padding}
                  x2={padding + (i * (gridSize - 2 * padding)) / 10}
                  y2={gridSize - padding}
                  stroke="currentColor"
                  strokeWidth="0.5"
                  className="text-gray-200 dark:text-gray-800"
                />
                <line
                  x1={padding}
                  y1={padding + (i * (gridSize - 2 * padding)) / 10}
                  x2={gridSize - padding}
                  y2={padding + (i * (gridSize - 2 * padding)) / 10}
                  stroke="currentColor"
                  strokeWidth="0.5"
                  className="text-gray-200 dark:text-gray-800"
                />
              </g>
            ))}

            {/* Center lines */}
            <line
              x1={gridSize / 2}
              y1={padding}
              x2={gridSize / 2}
              y2={gridSize - padding}
              stroke="currentColor"
              strokeWidth="2"
              className="text-gray-400 dark:text-gray-600"
            />
            <line
              x1={padding}
              y1={gridSize / 2}
              x2={gridSize - padding}
              y2={gridSize / 2}
              stroke="currentColor"
              strokeWidth="2"
              className="text-gray-400 dark:text-gray-600"
            />

            {/* Problem points with smooth animation */}
            {problems.map((problem, index) => {
              const x =
                padding +
                ((problem.urgency - 1) / 9) * (gridSize - 2 * padding);
              const y =
                gridSize -
                padding -
                ((problem.importance - 1) / 9) * (gridSize - 2 * padding);
              const isHovered = hoveredIndex === index;
              const isSelected = selectedProblem === index;
              const quadrant = getQuadrant(problem.urgency, problem.importance);
              const quadrantData = quadrantConfig[quadrant as keyof typeof quadrantConfig];
              const shouldShow = !selectedQuadrant || quadrant === selectedQuadrant;

              return (
                <g key={index} opacity={shouldShow ? 1 : 0.2}>
                  {/* Connection line to center (on hover) */}
                  {isHovered && (
                    <line
                      x1={gridSize / 2}
                      y1={gridSize / 2}
                      x2={x}
                      y2={y}
                      stroke={quadrantData.color}
                      strokeWidth="1"
                      strokeDasharray="4,4"
                      opacity="0.3"
                      className="transition-opacity duration-200"
                    />
                  )}
                  {/* Problem point */}
                  <circle
                    cx={x}
                    cy={y}
                    r={isHovered || isSelected ? 14 : isMounted ? 8 : 0}
                    fill={quadrantData.color}
                    stroke="white"
                    strokeWidth={isHovered || isSelected ? "3" : "2"}
                    className="cursor-pointer transition-all duration-300 ease-in-out"
                    style={{
                      opacity: isMounted ? 1 : 0,
                      transitionDelay: `${index * 0.05}s`,
                    }}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onClick={() =>
                      setSelectedProblem(selectedProblem === index ? null : index)
                    }
                  />
                  {/* Label on hover/select */}
                  {(isHovered || isSelected) && (
                    <g className="transition-opacity duration-200">
                      <rect
                        x={x - 40}
                        y={y - 35}
                        width="80"
                        height="25"
                        rx="4"
                        fill={quadrantData.color}
                        opacity="0.9"
                      />
                      <text
                        x={x}
                        y={y - 18}
                        textAnchor="middle"
                        className="text-xs font-bold fill-white"
                      >
                        {problem.name.length > 12
                          ? problem.name.substring(0, 10) + "..."
                          : problem.name}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Quadrant labels */}
          <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 pointer-events-none">
            {Object.entries(quadrantConfig).map(([key, config], index) => {
              const positions = [
                { top: "top-0", left: "left-0" },
                { top: "top-0", left: "left-1/2" },
                { top: "top-1/2", left: "left-0" },
                { top: "top-1/2", left: "left-1/2" },
              ];
              const pos = positions[index];
              const isSelected = selectedQuadrant === key;

              return (
                <div
                  key={key}
                  className={`absolute ${pos.top} ${pos.left} p-4 pointer-events-auto`}
                  onMouseEnter={() => setSelectedQuadrant(key)}
                  onMouseLeave={() => !isSelected && setSelectedQuadrant(null)}
                >
                  <div
                    className={`rounded-lg border-2 p-3 transition-all duration-200 ease-in-out ${
                      isSelected
                        ? "scale-110 shadow-xl ring-4 ring-gray-200 dark:ring-white/10"
                        : "opacity-80 hover:opacity-100 hover:scale-105"
                    } ${config.bg} ${config.border}`}
                  >
                    <div className={`flex items-center gap-2 ${config.text}`}>
                      <span className="text-xl">{config.icon}</span>
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wide">
                          {config.label}
                        </div>
                        <div className="text-xs opacity-75">
                          {key === "do-first"
                            ? "High Importance & High Urgency"
                            : key === "schedule"
                              ? "High Importance & Low Urgency"
                              : key === "delegate"
                                ? "Low Importance & High Urgency"
                                : "Low Importance & Low Urgency"}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Axis labels */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs font-semibold text-gray-600 dark:text-gray-400">
            Urgency →
          </div>
          <div
            className="absolute left-2 top-1/2 -translate-y-1/2 -rotate-90 text-xs font-semibold text-gray-600 dark:text-gray-400"
            style={{ writingMode: "vertical-rl" }}
          >
            Importance ↑
          </div>
        </div>
      </div>

      {/* Problem List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
            Problem Details
          </h4>
          {selectedQuadrant && (
            <button
              onClick={() => setSelectedQuadrant(null)}
              className="text-xs text-gray-600 transition-colors duration-200 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white"
            >
              Clear filter
            </button>
          )}
        </div>
        {filteredProblems.map((problem, index) => {
          const quadrant = getQuadrant(problem.urgency, problem.importance);
          const quadrantData = quadrantConfig[quadrant as keyof typeof quadrantConfig];
          const isHovered = hoveredIndex === index;
          const isSelected = selectedProblem === index;

          return (
            <div
              key={index}
              className={`group flex items-center gap-4 rounded-lg border-2 p-4 transition-all duration-200 ease-in-out ${
                isHovered || isSelected
                  ? "scale-[1.01] shadow-xl ring-2 ring-gray-300 dark:ring-white/20"
                  : "hover:shadow-lg"
              } ${quadrantData.bg} ${quadrantData.border}`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() =>
                setSelectedProblem(selectedProblem === index ? null : index)
              }
            >
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-white text-xl shadow-md transition-transform duration-200 ease-in-out group-hover:scale-105 dark:bg-gray-800">
                {quadrantData.icon}
              </div>
              <div className="flex-1">
                <div className="mb-1 flex items-center gap-2">
                  <span className="font-bold text-gray-950 dark:text-white">
                    {problem.name}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold transition-all duration-200 ${quadrantData.text} ${quadrantData.bg}`}
                  >
                    {quadrantData.label}
                  </span>
                </div>
                <div className="mb-2 flex gap-4 text-xs text-gray-600 dark:text-gray-400">
                  <span>
                    <span className="font-semibold">Urgency:</span>{" "}
                    {problem.urgency}/10
                  </span>
                  <span>
                    <span className="font-semibold">Importance:</span>{" "}
                    {problem.importance}/10
                  </span>
                </div>
                {problem.description && (
                  <p className="text-xs leading-relaxed text-gray-700 dark:text-gray-300">
                    {problem.description}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

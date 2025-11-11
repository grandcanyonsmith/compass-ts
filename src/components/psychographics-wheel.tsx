"use client";

import { useEffect, useState } from "react";
import type React from "react";

const colors = [
  "rgb(59, 130, 246)", // blue
  "rgb(16, 185, 129)", // green
  "rgb(245, 158, 11)", // amber
  "rgb(239, 68, 68)", // red
  "rgb(139, 92, 246)", // purple
  "rgb(236, 72, 153)", // pink
  "rgb(14, 165, 233)", // cyan
  "rgb(251, 146, 60)", // orange
];

export function PsychographicsWheel({
  traits,
}: {
  traits: Array<{ label: string; value: number; description?: string }>;
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const maxValue = Math.max(...traits.map((t) => t.value), 10);
  const angleStep = (2 * Math.PI) / traits.length;
  const centerX = 100;
  const centerY = 100;
  const maxRadius = 80;

  // Trigger animation on mount
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Calculate points for polygon
  const points = traits.map((trait, index) => {
    const angle = index * angleStep - Math.PI / 2;
    const radius = (trait.value / maxValue) * maxRadius;
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);
    return { x, y, angle, radius, value: trait.value };
  });

  // Create polygon path
  const polygonPath = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ") + " Z";

  // Create gradient stops for filled area
  const gradientId = "psychographics-gradient";

  return (
    <div className="my-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-gray-900">
      <h3 className="mb-6 text-lg font-semibold text-gray-950 dark:text-white">
        Psychographics Personality Wheel
      </h3>
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <div className="relative h-64 w-64 flex-shrink-0 sm:h-80 sm:w-80">
          <svg
            viewBox="0 0 200 200"
            className="h-full w-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Gradient definition */}
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                {traits.map((_, index) => (
                  <stop
                    key={index}
                    offset={`${(index / traits.length) * 100}%`}
                    stopColor={colors[index % colors.length]}
                    stopOpacity="0.3"
                  />
                ))}
              </linearGradient>
            </defs>

            {/* Concentric circles for scale reference */}
            {[0.25, 0.5, 0.75, 1.0].map((scale) => (
              <circle
                key={scale}
                cx={centerX}
                cy={centerY}
                r={maxRadius * scale}
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                strokeDasharray={scale === 1 ? "0" : "2,2"}
                className="text-gray-200 dark:text-gray-800"
                style={{
                  opacity: isMounted ? 1 : 0,
                  transition: "opacity 0.5s ease-in-out",
                  transitionDelay: `${scale * 0.1}s`,
                }}
              />
            ))}

            {/* Filled polygon area */}
            <path
              d={polygonPath}
              fill={`url(#${gradientId})`}
              stroke="none"
              style={{
                opacity: isMounted ? 0.4 : 0,
                transition: "opacity 0.8s ease-in-out",
                transitionDelay: "0.2s",
              }}
            />

            {/* Trait lines and points */}
            {traits.map((trait, index) => {
              const point = points[index];
              const labelRadius = maxRadius + 15;
              const labelX = centerX + labelRadius * Math.cos(point.angle);
              const labelY = centerY + labelRadius * Math.sin(point.angle);
              const isHovered = hoveredIndex === index;
              const color = colors[index % colors.length];

              // Calculate text rotation for better readability
              let textRotation = (point.angle * 180) / Math.PI;
              if (textRotation > 90 && textRotation < 270) {
                textRotation += 180;
              }

              return (
                <g key={index}>
                  {/* Line from center to point */}
                  <line
                    x1={centerX}
                    y1={centerY}
                    x2={point.x}
                    y2={point.y}
                    stroke={color}
                    strokeWidth={isHovered ? "3" : "2"}
                    className="transition-all duration-200"
                    style={{
                      opacity: isMounted ? 1 : 0,
                      transition: `opacity 0.3s ease-in-out, stroke-width 0.2s`,
                      transitionDelay: `${index * 0.05}s`,
                    }}
                  />
                  {/* Point circle */}
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={isHovered ? "6" : "4"}
                    fill={color}
                    stroke="white"
                    strokeWidth="2"
                    className="transition-all duration-200 cursor-pointer"
                    style={{
                      opacity: isMounted ? 1 : 0,
                      transition: `opacity 0.3s ease-in-out, r 0.2s`,
                      transitionDelay: `${index * 0.05}s`,
                    }}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  />
                  {/* Label */}
                  <text
                    x={labelX}
                    y={labelY}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    transform={`rotate(${textRotation}, ${labelX}, ${labelY})`}
                    className="text-xs font-semibold transition-all duration-200 cursor-pointer"
                    fill={isHovered ? color : "currentColor"}
                    style={{
                      opacity: isMounted ? 1 : 0,
                      transition: `opacity 0.3s ease-in-out, fill 0.2s`,
                      transitionDelay: `${index * 0.05}s`,
                    }}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    {trait.label}
                  </text>
                </g>
              );
            })}

            {/* Center circle */}
            <circle
              cx={centerX}
              cy={centerY}
              r="3"
              fill="currentColor"
              className="text-gray-950 dark:text-white"
            />
          </svg>

          {/* Tooltip */}
          {hoveredIndex !== null && (
            <div
              className="absolute z-10 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm shadow-lg dark:border-white/10 dark:bg-gray-800"
              style={{
                left: `${centerX + (points[hoveredIndex].radius / maxRadius) * 100 + 10}%`,
                top: `${centerY + (points[hoveredIndex].radius / maxRadius) * 100 + 10}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <div className="font-semibold text-gray-950 dark:text-white">
                {traits[hoveredIndex].label}
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400">
                {traits[hoveredIndex].value}/{maxValue}
              </div>
              {traits[hoveredIndex].description && (
                <div className="mt-1 text-xs text-gray-600 dark:text-gray-400">
                  {traits[hoveredIndex].description}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Legend with progress bars */}
        <div className="flex-1 space-y-3">
          {traits.map((trait, index) => {
            const percentage = (trait.value / maxValue) * 100;
            const color = colors[index % colors.length];
            const isHovered = hoveredIndex === index;

            return (
              <div
                key={index}
                className={`rounded-lg border p-3 transition-all duration-200 ${
                  isHovered
                    ? "border-gray-300 bg-gray-50 dark:border-white/20 dark:bg-gray-800/50"
                    : "border-transparent bg-transparent"
                }`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="mb-2 flex items-center justify-between">
                  <span
                    className="text-sm font-semibold transition-colors duration-200"
                    style={{
                      color: isHovered ? color : undefined,
                    }}
                  >
                    {trait.label}
                  </span>
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {trait.value}/{maxValue}
                  </span>
                </div>
                {/* Progress bar */}
                <div className="mb-1 h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${isMounted ? percentage : 0}%`,
                      backgroundColor: color,
                      transitionDelay: `${index * 0.05}s`,
                    }}
                  />
                </div>
                {trait.description && (
                  <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
                    {trait.description}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

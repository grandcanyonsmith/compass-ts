import type React from "react";

export function ValuesWheel({
  values,
}: {
  values: Array<{
    name: string;
    description: string;
    importance: number; // 1-10
  }>;
}) {
  const maxImportance = Math.max(...values.map((v) => v.importance), 10);
  const angleStep = (2 * Math.PI) / values.length;

  return (
    <div className="my-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-gray-900">
      <h3 className="mb-6 text-lg font-semibold text-gray-950 dark:text-white">
        Values Circle/Wheel
      </h3>
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <div className="relative h-64 w-64 flex-shrink-0">
          <svg
            viewBox="0 0 200 200"
            className="h-full w-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            {values.map((value, index) => {
              const angle = index * angleStep - Math.PI / 2;
              const radius = (value.importance / maxImportance) * 80;
              const x = 100 + radius * Math.cos(angle);
              const y = 100 + radius * Math.sin(angle);
              const labelX = 100 + 95 * Math.cos(angle);
              const labelY = 100 + 95 * Math.sin(angle);

              return (
                <g key={index}>
                  <line
                    x1="100"
                    y1="100"
                    x2={x}
                    y2={y}
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-gray-300 dark:text-gray-700"
                  />
                  <circle
                    cx={x}
                    cy={y}
                    r="4"
                    fill="currentColor"
                    className="text-gray-950 dark:text-white"
                  />
                  <text
                    x={labelX}
                    y={labelY}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="text-xs font-medium text-gray-950 dark:text-white"
                  >
                    {value.name}
                  </text>
                </g>
              );
            })}
            <circle
              cx="100"
              cy="100"
              r="80"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-gray-200 dark:text-gray-800"
            />
          </svg>
        </div>
        <div className="flex-1 space-y-3">
          {values.map((value, index) => (
            <div key={index}>
              <div className="mb-1 flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-950 dark:text-white">
                  {value.name}
                </span>
                <span className="text-xs text-gray-600 dark:text-gray-400">
                  {value.importance}/{maxImportance}
                </span>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


import type React from "react";

export function TransformationRoadmap({
  stages,
}: {
  stages: Array<{
    name: string;
    description: string;
    duration?: string;
    outcomes?: string[];
  }>;
}) {
  return (
    <div className="my-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-gray-900">
      <h3 className="mb-6 text-lg font-semibold text-gray-950 dark:text-white">
        Transformation Journey Roadmap
      </h3>
      <div className="relative">
        {/* Connection line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-700" />
        <div className="space-y-6">
          {stages.map((stage, index) => (
            <div key={index} className="relative flex items-start gap-4">
              <div className="relative z-10 flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full border-4 border-white bg-gray-950 text-lg font-bold text-white shadow-lg dark:border-gray-900 dark:bg-white dark:text-gray-950">
                {index + 1}
              </div>
              <div className="flex-1 rounded-lg border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-gray-900">
                <div className="mb-2 flex items-center justify-between">
                  <h4 className="font-semibold text-gray-950 dark:text-white">
                    {stage.name}
                  </h4>
                  {stage.duration && (
                    <span className="text-xs text-gray-600 dark:text-gray-400">
                      {stage.duration}
                    </span>
                  )}
                </div>
                <p className="mb-3 text-sm text-gray-600 dark:text-gray-400">
                  {stage.description}
                </p>
                {stage.outcomes && stage.outcomes.length > 0 && (
                  <div>
                    <div className="mb-2 text-xs font-medium text-gray-700 dark:text-gray-300">
                      Outcomes:
                    </div>
                    <ul className="space-y-1">
                      {stage.outcomes.map((outcome, outcomeIndex) => (
                        <li
                          key={outcomeIndex}
                          className="text-xs text-gray-600 dark:text-gray-400"
                        >
                          • {outcome}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


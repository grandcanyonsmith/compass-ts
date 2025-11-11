import type React from "react";

export function ProblemToModuleStructure({
  mappings,
}: {
  mappings: Array<{
    problem: string;
    module: string;
    description?: string;
    order?: number;
  }>;
}) {
  return (
    <div className="my-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-gray-900">
      <h3 className="mb-6 text-lg font-semibold text-gray-950 dark:text-white">
        Problem-to-Module Structure
      </h3>
      <div className="space-y-4">
        {mappings
          .sort((a, b) => (a.order || 0) - (b.order || 0))
          .map((mapping, index) => (
            <div
              key={index}
              className="flex items-start gap-4 rounded-lg border border-gray-200 p-4 dark:border-white/10"
            >
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gray-950 text-sm font-semibold text-white dark:bg-white dark:text-gray-950">
                {mapping.order || index + 1}
              </div>
              <div className="flex-1">
                <div className="mb-1 flex items-center gap-2">
                  <span className="font-semibold text-gray-950 dark:text-white">
                    {mapping.problem}
                  </span>
                  <span className="text-gray-400">→</span>
                  <span className="font-medium text-gray-700 dark:text-gray-300">
                    {mapping.module}
                  </span>
                </div>
                {mapping.description && (
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {mapping.description}
                  </p>
                )}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}


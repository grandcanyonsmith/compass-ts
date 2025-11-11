import type React from "react";

export function DreamCategoriesVisualization({
  categories,
}: {
  categories: Array<{
    name: string;
    description: string;
    examples?: string[];
    priority?: number;
  }>;
}) {
  return (
    <div className="my-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-gray-900">
      <h3 className="mb-6 text-lg font-semibold text-gray-950 dark:text-white">
        Dream Categories
      </h3>
      <div className="grid gap-4 sm:grid-cols-2">
        {categories.map((category, index) => (
          <div
            key={index}
            className="rounded-lg border border-gray-200 p-4 dark:border-white/10"
          >
            <div className="mb-2 flex items-center justify-between">
              <h4 className="font-semibold text-gray-950 dark:text-white">
                {category.name}
              </h4>
              {category.priority !== undefined && (
                <span className="rounded-full bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                  Priority: {category.priority}
                </span>
              )}
            </div>
            <p className="mb-3 text-sm text-gray-600 dark:text-gray-400">
              {category.description}
            </p>
            {category.examples && category.examples.length > 0 && (
              <div>
                <div className="mb-1 text-xs font-medium text-gray-700 dark:text-gray-300">
                  Examples:
                </div>
                <ul className="space-y-1">
                  {category.examples.map((example, exampleIndex) => (
                    <li
                      key={exampleIndex}
                      className="text-xs text-gray-600 dark:text-gray-400"
                    >
                      • {example}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}


import type React from "react";

export function ValuesAlignmentFramework({
  alignments,
}: {
  alignments: Array<{
    value: string;
    courseAlignment: string;
    messaging: string;
    examples?: string[];
  }>;
}) {
  return (
    <div className="my-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-gray-900">
      <h3 className="mb-6 text-lg font-semibold text-gray-950 dark:text-white">
        Values Alignment Framework
      </h3>
      <div className="space-y-4">
        {alignments.map((alignment, index) => (
          <div
            key={index}
            className="rounded-lg border border-gray-200 p-4 dark:border-white/10"
          >
            <div className="mb-3">
              <h4 className="font-semibold text-gray-950 dark:text-white">
                {alignment.value}
              </h4>
            </div>
            <div className="mb-3">
              <div className="mb-1 text-xs font-medium text-gray-700 dark:text-gray-300">
                Course Alignment:
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {alignment.courseAlignment}
              </p>
            </div>
            <div className="mb-3">
              <div className="mb-1 text-xs font-medium text-gray-700 dark:text-gray-300">
                Messaging:
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {alignment.messaging}
              </p>
            </div>
            {alignment.examples && alignment.examples.length > 0 && (
              <div>
                <div className="mb-2 text-xs font-medium text-gray-700 dark:text-gray-300">
                  Examples:
                </div>
                <ul className="space-y-1">
                  {alignment.examples.map((example, exampleIndex) => (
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


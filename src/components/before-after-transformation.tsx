import type React from "react";

export function BeforeAfterTransformation({
  before,
  after,
  milestones,
}: {
  before: {
    state: string;
    characteristics: string[];
    emotions?: string[];
  };
  after: {
    state: string;
    characteristics: string[];
    emotions?: string[];
  };
  milestones?: Array<{
    name: string;
    description: string;
  }>;
}) {
  return (
    <div className="my-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-gray-900">
      <h3 className="mb-6 text-lg font-semibold text-gray-950 dark:text-white">
        Before/After Transformation
      </h3>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-lg border-2 border-red-200 bg-red-50 p-4 dark:border-red-900/30 dark:bg-red-900/10">
          <h4 className="mb-3 font-semibold text-red-900 dark:text-red-300">
            Before: {before.state}
          </h4>
          <div className="mb-3">
            <div className="mb-2 text-xs font-medium text-red-800 dark:text-red-400">
              Characteristics:
            </div>
            <ul className="space-y-1">
              {before.characteristics.map((char, index) => (
                <li
                  key={index}
                  className="text-sm text-red-700 dark:text-red-300"
                >
                  • {char}
                </li>
              ))}
            </ul>
          </div>
          {before.emotions && before.emotions.length > 0 && (
            <div>
              <div className="mb-2 text-xs font-medium text-red-800 dark:text-red-400">
                Emotions:
              </div>
              <div className="flex flex-wrap gap-2">
                {before.emotions.map((emotion, index) => (
                  <span
                    key={index}
                    className="rounded-full bg-red-200 px-2 py-1 text-xs text-red-800 dark:bg-red-900/30 dark:text-red-300"
                  >
                    {emotion}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="rounded-lg border-2 border-green-200 bg-green-50 p-4 dark:border-green-900/30 dark:bg-green-900/10">
          <h4 className="mb-3 font-semibold text-green-900 dark:text-green-300">
            After: {after.state}
          </h4>
          <div className="mb-3">
            <div className="mb-2 text-xs font-medium text-green-800 dark:text-green-400">
              Characteristics:
            </div>
            <ul className="space-y-1">
              {after.characteristics.map((char, index) => (
                <li
                  key={index}
                  className="text-sm text-green-700 dark:text-green-300"
                >
                  • {char}
                </li>
              ))}
            </ul>
          </div>
          {after.emotions && after.emotions.length > 0 && (
            <div>
              <div className="mb-2 text-xs font-medium text-green-800 dark:text-green-400">
                Emotions:
              </div>
              <div className="flex flex-wrap gap-2">
                {after.emotions.map((emotion, index) => (
                  <span
                    key={index}
                    className="rounded-full bg-green-200 px-2 py-1 text-xs text-green-800 dark:bg-green-900/30 dark:text-green-300"
                  >
                    {emotion}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      {milestones && milestones.length > 0 && (
        <div className="mt-6">
          <h4 className="mb-4 text-sm font-semibold text-gray-950 dark:text-white">
            Transformation Milestones
          </h4>
          <div className="space-y-2">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className="flex items-start gap-3 rounded border border-gray-200 p-3 dark:border-white/10"
              >
                <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gray-950 text-xs font-semibold text-white dark:bg-white dark:text-gray-950">
                  {index + 1}
                </div>
                <div>
                  <div className="font-medium text-gray-950 dark:text-white">
                    {milestone.name}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {milestone.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}


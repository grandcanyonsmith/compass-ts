import type React from "react";

export function MessagingToneGuide({
  tones,
}: {
  tones: Array<{
    tone: string;
    description: string;
    do: string[];
    dont: string[];
    examples?: string[];
  }>;
}) {
  return (
    <div className="my-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-gray-900">
      <h3 className="mb-6 text-lg font-semibold text-gray-950 dark:text-white">
        Messaging Tone Guide
      </h3>
      <div className="space-y-6">
        {tones.map((toneItem, index) => (
          <div
            key={index}
            className="rounded-lg border border-gray-200 p-4 dark:border-white/10"
          >
            <h4 className="mb-2 font-semibold text-gray-950 dark:text-white">
              {toneItem.tone}
            </h4>
            <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
              {toneItem.description}
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <div className="mb-2 text-xs font-semibold text-green-700 dark:text-green-400">
                  ✓ DO:
                </div>
                <ul className="space-y-1">
                  {toneItem.do.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="text-xs text-gray-600 dark:text-gray-400"
                    >
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="mb-2 text-xs font-semibold text-red-700 dark:text-red-400">
                  ✗ DON'T:
                </div>
                <ul className="space-y-1">
                  {toneItem.dont.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="text-xs text-gray-600 dark:text-gray-400"
                    >
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {toneItem.examples && toneItem.examples.length > 0 && (
              <div className="mt-4">
                <div className="mb-2 text-xs font-medium text-gray-700 dark:text-gray-300">
                  Examples:
                </div>
                <ul className="space-y-1">
                  {toneItem.examples.map((example, exampleIndex) => (
                    <li
                      key={exampleIndex}
                      className="text-xs italic text-gray-600 dark:text-gray-400"
                    >
                      "{example}"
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


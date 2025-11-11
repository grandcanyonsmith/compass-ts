import type React from "react";

export function BeliefSystemMap({
  beliefs,
}: {
  beliefs: Array<{
    belief: string;
    description: string;
    influence?: string[];
    examples?: string[];
  }>;
}) {
  return (
    <div className="my-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-gray-900">
      <h3 className="mb-6 text-lg font-semibold text-gray-950 dark:text-white">
        Belief System Map
      </h3>
      <div className="space-y-4">
        {beliefs.map((beliefItem, index) => (
          <div
            key={index}
            className="rounded-lg border border-gray-200 p-4 dark:border-white/10"
          >
            <h4 className="mb-2 font-semibold text-gray-950 dark:text-white">
              {beliefItem.belief}
            </h4>
            <p className="mb-3 text-sm text-gray-600 dark:text-gray-400">
              {beliefItem.description}
            </p>
            {beliefItem.influence && beliefItem.influence.length > 0 && (
              <div className="mb-3">
                <div className="mb-2 text-xs font-medium text-gray-700 dark:text-gray-300">
                  Influences:
                </div>
                <ul className="space-y-1">
                  {beliefItem.influence.map((inf, infIndex) => (
                    <li
                      key={infIndex}
                      className="text-xs text-gray-600 dark:text-gray-400"
                    >
                      • {inf}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {beliefItem.examples && beliefItem.examples.length > 0 && (
              <div>
                <div className="mb-2 text-xs font-medium text-gray-700 dark:text-gray-300">
                  Examples:
                </div>
                <ul className="space-y-1">
                  {beliefItem.examples.map((example, exampleIndex) => (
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


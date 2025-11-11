import type React from "react";

export function BeliefToCourseDesignMap({
  mappings,
}: {
  mappings: Array<{
    belief: string;
    courseDesign: string;
    module?: string;
    activities?: string[];
  }>;
}) {
  return (
    <div className="my-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-gray-900">
      <h3 className="mb-6 text-lg font-semibold text-gray-950 dark:text-white">
        Belief-to-Course-Design Map
      </h3>
      <div className="space-y-4">
        {mappings.map((mapping, index) => (
          <div
            key={index}
            className="rounded-lg border border-gray-200 p-4 dark:border-white/10"
          >
            <div className="mb-3 flex items-start gap-3">
              <div className="flex-1">
                <h4 className="mb-1 font-semibold text-gray-950 dark:text-white">
                  Belief: {mapping.belief}
                </h4>
                {mapping.module && (
                  <div className="mb-2 text-xs text-gray-600 dark:text-gray-400">
                    Module: <span className="font-medium">{mapping.module}</span>
                  </div>
                )}
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-medium">Course Design:</span>{" "}
                  {mapping.courseDesign}
                </p>
              </div>
            </div>
            {mapping.activities && mapping.activities.length > 0 && (
              <div>
                <div className="mb-2 text-xs font-medium text-gray-700 dark:text-gray-300">
                  Related Activities:
                </div>
                <ul className="space-y-1">
                  {mapping.activities.map((activity, activityIndex) => (
                    <li
                      key={activityIndex}
                      className="text-xs text-gray-600 dark:text-gray-400"
                    >
                      • {activity}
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


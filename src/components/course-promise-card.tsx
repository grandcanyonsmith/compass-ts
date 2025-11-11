import type React from "react";

export function CoursePromiseCard({
  promise,
  outcomes,
  guarantee,
}: {
  promise: string;
  outcomes: string[];
  guarantee?: string;
}) {
  return (
    <div className="my-8 rounded-lg border-2 border-gray-950 bg-white p-6 shadow-lg dark:border-white dark:bg-gray-900">
      <h3 className="mb-4 text-xl font-bold text-gray-950 dark:text-white">
        Course Promise
      </h3>
      <p className="mb-6 text-lg text-gray-700 dark:text-gray-300">
        {promise}
      </p>
      <div className="mb-6">
        <h4 className="mb-3 text-sm font-semibold text-gray-950 dark:text-white">
          Key Outcomes:
        </h4>
        <ul className="space-y-2">
          {outcomes.map((outcome, index) => (
            <li
              key={index}
              className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"
            >
              <span className="mt-1 flex-shrink-0 text-green-600 dark:text-green-400">
                ✓
              </span>
              <span>{outcome}</span>
            </li>
          ))}
        </ul>
      </div>
      {guarantee && (
        <div className="rounded-lg bg-gray-100 p-4 dark:bg-gray-800">
          <div className="text-sm font-semibold text-gray-950 dark:text-white">
            Our Guarantee:
          </div>
          <div className="mt-1 text-sm text-gray-700 dark:text-gray-300">
            {guarantee}
          </div>
        </div>
      )}
    </div>
  );
}


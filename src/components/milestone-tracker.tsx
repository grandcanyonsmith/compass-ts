import type React from "react";

export function MilestoneTracker({
  milestones,
  currentMilestone,
}: {
  milestones: Array<{
    id: string;
    name: string;
    completed?: boolean;
  }>;
  currentMilestone?: string;
}) {
  return (
    <div className="my-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-gray-900">
      <h3 className="mb-6 text-lg font-semibold text-gray-950 dark:text-white">
        Milestone Progress Tracker
      </h3>
      <div className="space-y-3">
        {milestones.map((milestone, index) => {
          const isCurrent = milestone.id === currentMilestone;
          const isCompleted = milestone.completed;
          const isUpcoming = !isCurrent && !isCompleted;

          return (
            <div
              key={milestone.id}
              className={`flex items-center gap-4 rounded-lg border p-3 ${
                isCurrent
                  ? "border-gray-950 bg-gray-100 dark:border-white dark:bg-gray-800"
                  : isCompleted
                    ? "border-green-300 bg-green-50 dark:border-green-800 dark:bg-green-900/20"
                    : "border-gray-200 bg-white dark:border-white/10 dark:bg-gray-900"
              }`}
            >
              <div
                className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full ${
                  isCompleted
                    ? "bg-green-600 text-white"
                    : isCurrent
                      ? "bg-gray-950 text-white dark:bg-white dark:text-gray-950"
                      : "bg-gray-200 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                }`}
              >
                {isCompleted ? (
                  <span className="text-sm">✓</span>
                ) : (
                  <span className="text-sm">{index + 1}</span>
                )}
              </div>
              <div className="flex-1">
                <div
                  className={`font-medium ${
                    isCurrent
                      ? "text-gray-950 dark:text-white"
                      : isCompleted
                        ? "text-green-900 dark:text-green-300"
                        : "text-gray-600 dark:text-gray-400"
                  }`}
                >
                  {milestone.name}
                </div>
              </div>
              {isCurrent && (
                <span className="rounded-full bg-gray-950 px-2 py-1 text-xs font-medium text-white dark:bg-white dark:text-gray-950">
                  Current
                </span>
              )}
              {isCompleted && (
                <span className="rounded-full bg-green-600 px-2 py-1 text-xs font-medium text-white">
                  Completed
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}


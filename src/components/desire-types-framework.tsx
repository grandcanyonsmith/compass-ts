import type React from "react";

export function DesireTypesFramework({
  types,
}: {
  types: Array<{
    type: string;
    description: string;
    characteristics?: string[];
  }>;
}) {
  return (
    <div className="my-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-gray-900">
      <h3 className="mb-6 text-lg font-semibold text-gray-950 dark:text-white">
        Desire Types Framework
      </h3>
      <div className="space-y-6">
        {types.map((desireType, index) => (
          <div
            key={index}
            className="rounded-lg border border-gray-200 p-4 dark:border-white/10"
          >
            <h4 className="mb-2 font-semibold text-gray-950 dark:text-white">
              {desireType.type}
            </h4>
            <p className="mb-3 text-sm text-gray-600 dark:text-gray-400">
              {desireType.description}
            </p>
            {desireType.characteristics &&
              desireType.characteristics.length > 0 && (
                <div>
                  <div className="mb-2 text-xs font-medium text-gray-700 dark:text-gray-300">
                    Key Characteristics:
                  </div>
                  <ul className="space-y-1">
                    {desireType.characteristics.map((char, charIndex) => (
                      <li
                        key={charIndex}
                        className="text-xs text-gray-600 dark:text-gray-400"
                      >
                        • {char}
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


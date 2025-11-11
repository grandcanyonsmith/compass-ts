import Image from "next/image";
import type React from "react";

export function AvatarCard({
  name,
  image,
  demographics,
  psychographics,
  goals,
  challenges,
}: {
  name: string;
  image?: string;
  demographics?: Record<string, string>;
  psychographics?: string[];
  goals?: string[];
  challenges?: string[];
}) {
  return (
    <div className="my-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-gray-900">
      <div className="mb-4 flex items-start gap-4">
        {image && (
          <div className="flex-shrink-0">
            <Image
              src={image}
              alt={name}
              width={120}
              height={120}
              className="rounded-lg object-cover"
            />
          </div>
        )}
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-950 dark:text-white">
            Student Avatar Card: {name}
          </h3>
        </div>
      </div>
      <div className="space-y-6">
        {demographics && Object.keys(demographics).length > 0 && (
          <div>
            <h4 className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
              Demographics
            </h4>
            <div className="grid gap-2 sm:grid-cols-2">
              {Object.entries(demographics).map(([key, value]) => (
                <div key={key}>
                  <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                    {key}:
                  </span>{" "}
                  <span className="text-sm text-gray-950 dark:text-white">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
        {psychographics && psychographics.length > 0 && (
          <div>
            <h4 className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
              Psychographics
            </h4>
            <ul className="space-y-1">
              {psychographics.map((trait, index) => (
                <li
                  key={index}
                  className="text-sm text-gray-950 dark:text-white"
                >
                  • {trait}
                </li>
              ))}
            </ul>
          </div>
        )}
        {goals && goals.length > 0 && (
          <div>
            <h4 className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
              Goals
            </h4>
            <ul className="space-y-1">
              {goals.map((goal, index) => (
                <li
                  key={index}
                  className="text-sm text-gray-950 dark:text-white"
                >
                  • {goal}
                </li>
              ))}
            </ul>
          </div>
        )}
        {challenges && challenges.length > 0 && (
          <div>
            <h4 className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
              Challenges
            </h4>
            <ul className="space-y-1">
              {challenges.map((challenge, index) => (
                <li
                  key={index}
                  className="text-sm text-gray-950 dark:text-white"
                >
                  • {challenge}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}


import { transformerColorizedBrackets } from "@shikijs/colorized-brackets";
import type { MDXComponents } from "mdx/types";
import Image from "next/image";
import React, { ReactNode } from "react";
import { createHighlighter, Highlighter } from "shiki";
import theme from "./src/app/syntax-theme.json";
import { AvatarCard } from "./src/components/avatar-card";
import { BeforeAfterTransformation } from "./src/components/before-after-transformation";
import { BeliefSystemMap } from "./src/components/belief-system-map";
import { BeliefToCourseDesignMap } from "./src/components/belief-to-course-design-map";
import { CoursePromiseCard } from "./src/components/course-promise-card";
import { DemographicsProfileChart } from "./src/components/demographics-profile-chart";
import { DesireTypesFramework } from "./src/components/desire-types-framework";
import { DreamCategoriesVisualization } from "./src/components/dream-categories-visualization";
import { FearCategoriesDiagram } from "./src/components/fear-categories-diagram";
import { MessagingToneGuide } from "./src/components/messaging-tone-guide";
import { MilestoneTracker } from "./src/components/milestone-tracker";
import { PainPointCards } from "./src/components/pain-point-cards";
import { ProblemPriorityMatrix } from "./src/components/problem-priority-matrix";
import { ProblemToModuleStructure } from "./src/components/problem-to-module-structure";
import { PsychographicsWheel } from "./src/components/psychographics-wheel";
import { ResearchMethodsInfographic } from "./src/components/research-methods-infographic";
import { TransformationRoadmap } from "./src/components/transformation-roadmap";
import { ValuesAlignmentFramework } from "./src/components/values-alignment-framework";
import { ValuesWheel } from "./src/components/values-wheel";

function getTextContent(node: ReactNode): string {
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (!node) return "";

  if (Array.isArray(node)) {
    return node.map(getTextContent).join("");
  }

  if (typeof node === "object" && "props" in node) {
    return getTextContent(
      (node as { props: { children: ReactNode } }).props.children,
    );
  }

  return "";
}

function generateId(text: string) {
  return text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

let highlighter: Highlighter | null = null;

async function getHighlighter() {
  if (!highlighter) {
    highlighter = await createHighlighter({
      langs: ["javascript", "css", "html", "typescript"],
      themes: [theme],
    });
  }
  return highlighter;
}

async function CodeBlock({ code, lang }: { code: string; lang: string }) {
  let out = (await getHighlighter()).codeToHtml(code, {
    lang,
    theme: theme.name,
    transformers: [
      transformerColorizedBrackets({
        themes: {
          "Tailwind CSS": [
            "var(--color-purple-200)",
            "var(--color-cyan-300)",
            "var(--color-blue-300)",
            "var(--color-emerald-300)",
            "var(--color-pink-300)",
            "var(--color-amber-200)",
          ],
        },
      }),
    ],
  });

  return <div dangerouslySetInnerHTML={{ __html: out }} />;
}

const IMAGE_DIMENSION_REGEX = /^[^|]+\|\d+x\d+$/;

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => {
      let id = generateId(getTextContent(children));
      return <h1 id={id}>{children}</h1>;
    },
    h2: ({ children }) => {
      let id = generateId(getTextContent(children));
      let text = getTextContent(children);
      let className = "";
      
      if (text.includes("Critical Pain")) {
        className = "pain-section-critical";
      } else if (text.includes("High Pain")) {
        className = "pain-section-high";
      } else if (text.includes("Medium Pain")) {
        className = "pain-section-medium";
      }
      
      return <h2 id={id} className={className}>{children}</h2>;
    },
    h3: ({ children }) => {
      let id = generateId(getTextContent(children));
      return <h3 id={id}>{children}</h3>;
    },
    h4: ({ children }) => {
      let id = generateId(getTextContent(children));
      return <h4 id={id}>{children}</h4>;
    },
    strong: ({ children }) => {
      let text = getTextContent(children);
      let className = "";
      
      if (text.includes("Critical Pain")) {
        className = "pain-badge-critical";
      } else if (text.includes("High Pain")) {
        className = "pain-badge-high";
      } else if (text.includes("Medium Pain")) {
        className = "pain-badge-medium";
      }
      
      return <strong className={className}>{children}</strong>;
    },
    img: ({ alt, ...props }) => {
      let schemePlaceholder = encodeURIComponent("{scheme}");
      let width, height;
      if (IMAGE_DIMENSION_REGEX.test(alt)) {
        [width, height] = alt.split("|")[1].split("x").map(Number);
        alt = alt.split("|")[0];
      }
      if (props.src.includes(schemePlaceholder)) {
        return (
          <>
            <Image
              {...props}
              alt={alt}
              width={width}
              height={height}
              src={props.src.replace(schemePlaceholder, "light")}
              className="dark:hidden"
            />
            <Image
              {...props}
              alt={alt}
              width={width}
              height={height}
              src={props.src.replace(schemePlaceholder, "dark")}
              className="not-dark:hidden"
            />
          </>
        );
      } else {
        return <Image {...props} alt={alt} width={width} height={height} />;
      }
    },
    async pre(props) {
      let child = React.Children.only(props.children);
      if (!child) return null;
      let { children: code, className } = child.props;
      let lang = className ? className.replace("language-", "") : "";

      return <CodeBlock code={code} lang={lang} />;
    },
    AvatarCard,
    BeforeAfterTransformation,
    BeliefSystemMap,
    BeliefToCourseDesignMap,
    CoursePromiseCard,
    DemographicsProfileChart,
    DesireTypesFramework,
    DreamCategoriesVisualization,
    FearCategoriesDiagram,
    MessagingToneGuide,
    MilestoneTracker,
    PainPointCards,
    ProblemPriorityMatrix,
    ProblemToModuleStructure,
    PsychographicsWheel,
    ResearchMethodsInfographic,
    TransformationRoadmap,
    ValuesAlignmentFramework,
    ValuesWheel,
    ...components,
  };
}

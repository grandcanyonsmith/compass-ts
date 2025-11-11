export type Module = {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
};

export type Lesson = {
  id: string;
  title: string;
  description: string;
  video: {
    thumbnail: string;
    duration: number;
    url: string;
  } | null;
};

export function getModules(): Module[] {
  return lessons;
}

export async function getLesson(
  slug: string,
): Promise<(Lesson & { module: Module; next: Lesson | null }) | null> {
  let module = lessons.find(({ lessons }) =>
    lessons.some(({ id }) => id === slug),
  );

  if (!module) {
    return null;
  }

  let index = module.lessons.findIndex(({ id }) => id === slug);

  return {
    ...module.lessons[index],
    module,
    next: index < module.lessons.length - 1 ? module.lessons[index + 1] : null,
  };
}

export async function getLessonContent(slug: string) {
  return (await import(`@/data/lessons/${slug}.mdx`)).default;
}

const lessons = [
  {
    id: "market",
    title: "MARKET",
    description:
      "Conduct comprehensive market research to develop a deep, multidimensional understanding of your target audience. This section provides professional frameworks and methodologies for identifying demographic characteristics, psychographic patterns, core values, belief systems, pain points, fears, and aspirational goals that drive decision-making and course engagement.",
    lessons: [
      {
        id: "market-demographics-psychographics",
        title: "Demographics & Psychographics",
        description:
          "Develop comprehensive audience profiles using professional research methodologies. Learn to identify quantitative demographic characteristics and qualitative psychographic patterns that reveal how your audience thinks, behaves, and makes decisions.",
        video: null,
      },
      {
        id: "market-values-beliefs",
        title: "Values & Beliefs",
        description:
          "Map the foundational values and belief systems that guide your audience's decisions. Master frameworks for identifying core principles, understanding belief influence on behavior, and designing course content that aligns with what matters most to your students.",
        video: null,
      },
      {
        id: "market-fears-pains-problems",
        title: "Fears, Pains & Problems",
        description:
          "Systematically identify, categorize, and prioritize the fears, pains, and problems your audience faces. Learn sophisticated frameworks for problem analysis, pain point quantification, and mapping problems to course solutions that drive transformation.",
        video: null,
      },
      {
        id: "market-dreams-desires",
        title: "Dreams & Desires",
        description:
          "Uncover and map your audience's deepest aspirations and desired outcomes. Master frameworks for identifying dream categories, creating transformation roadmaps, and designing course content that speaks directly to what students want to achieve and become.",
        video: null,
      },
    ],
  },
  {
    id: "category",
    title: "CATEGORY",
    description:
      "Define the specific solution or method you provide within that market",
    lessons: [
      {
        id: "category-offer-positioning",
        title: "Your Offer & Positioning",
        description:
          "Define your offer and create a positioning statement that shows how you fit within the category.",
        video: null,
      },
      {
        id: "category-competitors-influencers",
        title: "Competitors & Influencers",
        description:
          "Research and map out key competitors and influencers shaping your category.",
        video: null,
      },
    ],
  },
  {
    id: "niche",
    title: "NICHE",
    description:
      "Focus on a specific type of person with a specific problem you can solve",
    lessons: [
      {
        id: "niche-refined-demographics-psychographics",
        title: "Target Audience Profile",
        description:
          "Create a detailed demographic and psychographic profile document of your niche.",
        video: null,
      },
      {
        id: "niche-specific-fears-pains",
        title: "Specific Fears & Pains",
        description:
          "Research and document the specific fears and pains unique to your niche.",
        video: null,
      },
      {
        id: "niche-specific-dreams-desires",
        title: "Specific Dreams & Desires",
        description:
          "Map out the specific dreams and desires of your niche audience.",
        video: null,
      },
    ],
  },
  {
    id: "avatar",
    title: "AVATAR",
    description:
      "Create a complete profile of your ideal customer and their transformation journey",
    lessons: [
      {
        id: "avatar-story-connection",
        title: "Your Story & Connection",
        description:
          "Craft your personal story document that aligns with and resonates with your ideal customer.",
        video: null,
      },
      {
        id: "avatar-client-transformation",
        title: "The Transformation Journey",
        description:
          "Define and document the transformation your ideal customer experiences through your offer.",
        video: null,
      },
    ],
  },
  {
    id: "offer",
    title: "OFFER",
    description:
      "Design the package you sell: promise, outcome, delivery method, and pricing",
    lessons: [
      {
        id: "offer-core-value-proposition",
        title: "Value Proposition",
        description:
          "Develop your unique value proposition statement that articulates what makes your offer compelling.",
        video: null,
      },
      {
        id: "offer-pricing-strategy",
        title: "Pricing Strategy",
        description:
          "Create a pricing strategy document that aligns with your value proposition and market position.",
        video: null,
      },
      {
        id: "offer-unique-differentiator",
        title: "Your Unique Differentiator",
        description:
          "Identify and document what sets your offer apart from competitors.",
        video: null,
      },
      {
        id: "offer-handling-objections",
        title: "Handling Objections",
        description:
          "Develop a response guide for common objections your ideal customer might have.",
        video: null,
      },
    ],
  },
  {
    id: "brand",
    title: "BRAND",
    description:
      "Build your recognizable identity that signals who you're for and what you're known for",
    lessons: [
      {
        id: "brand-authority-credibility",
        title: "Authority & Credibility",
        description:
          "Build and document your authority and credibility strategy for your niche.",
        video: null,
      },
      {
        id: "brand-messaging",
        title: "Brand Messaging",
        description:
          "Develop your core brand messaging framework document that defines what you communicate.",
        video: null,
      },
      {
        id: "brand-communication-style",
        title: "Communication Style",
        description:
          "Define how you communicate with your audience across all channels and touchpoints.",
        video: null,
      },
      {
        id: "brand-style-guide-voice-tone",
        title: "Voice & Tone",
        description:
          "Create voice and tone guidelines document for your brand communications.",
        video: null,
      },
      {
        id: "brand-style-guide-color-palette",
        title: "Color Palette",
        description:
          "Develop your brand's color palette and usage guidelines document.",
        video: null,
      },
      {
        id: "brand-style-guide-typography",
        title: "Typography",
        description:
          "Define typography choices and create guidelines that reflect your brand identity.",
        video: null,
      },
      {
        id: "brand-style-guide-visual-style",
        title: "Visual Style",
        description:
          "Create visual style guidelines that define elements making your brand recognizable.",
        video: null,
      },
      {
        id: "brand-style-guide-logo-guidelines",
        title: "Logo Guidelines",
        description:
          "Develop guidelines document for logo usage, placement, and variations.",
        video: null,
      },
    ],
  },
];

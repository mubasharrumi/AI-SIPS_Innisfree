export interface MindMapModule {
  id: 'skin' | 'routine' | 'ingredient' | 'progress' | 'personalization';
  title: string;
  shortLabel: string;
  accent: string;
  summary: string;
  capabilities: string[];
  connectionNote: string;
}

export const MIND_MAP_MODULES: MindMapModule[] = [
  {
    id: 'skin',
    title: 'Skin Intelligence',
    shortLabel: 'Skin Profile',
    accent: '#153F2E',
    summary:
      'Organizes self-reported skin type, concerns, and optional assessment inputs into a clear personal skin profile.',
    capabilities: [
      'Skin concerns',
      'Skin type information',
      'Customer-provided skin information',
      'Optional skin assessment input',
      'Personalized skin profile',
    ],
    connectionNote:
      'Skin concerns and preferences inform Routine Intelligence and Personalization Intelligence.',
  },
  {
    id: 'routine',
    title: 'Routine Intelligence',
    shortLabel: 'Routine Planner',
    accent: '#286B4A',
    summary:
      'Maintains structured morning and evening sequences, tracks product changes, and supports daily consistency.',
    capabilities: [
      'Morning routine',
      'Evening routine',
      'Product sequence',
      'Routine memory',
      'Routine consistency',
    ],
    connectionNote:
      'Routine steps feed directly into Ingredient Intelligence for usage-order checks.',
  },
  {
    id: 'ingredient',
    title: 'Ingredient Intelligence',
    shortLabel: 'Ingredient Lab',
    accent: '#1F583E',
    summary:
      'Looks up ingredient details, highlights formulation considerations, and guides safe product layering.',
    capabilities: [
      'Ingredient identification',
      'Ingredient information',
      'Product compatibility',
      'Usage-order guidance',
      'Potential ingredient concerns',
    ],
    connectionNote:
      'Ingredient checks safeguard recommendations before products enter the daily routine.',
  },
  {
    id: 'progress',
    title: 'Progress Intelligence',
    shortLabel: 'Progress Journal',
    accent: '#2E6F50',
    summary:
      'Helps customers keep a visual and written skincare timeline using optional check-ins and consented photos.',
    capabilities: [
      'Skincare journal',
      'Customer check-ins',
      'Optional progress photos',
      'Progress timeline',
      'Routine tracking',
    ],
    connectionNote:
      'Progress check-ins provide customer-approved context for routine refinements over time.',
  },
  {
    id: 'personalization',
    title: 'Personalization Intelligence',
    shortLabel: 'Smart Guidance',
    accent: '#153F2E',
    summary:
      'Translates skin, routine, and feedback context into relevant product suggestions, swaps, and reminders.',
    capabilities: [
      'Personalized product suggestions',
      'Skincare recommendations',
      'Routine adjustments',
      'Product replacement suggestions',
      'Replenishment reminders',
    ],
    connectionNote:
      'Synthesizes insights across all four modules into clear, actionable guidance for the user.',
  },
];

export interface ThinkingStage {
  id: string;
  number: string;
  title: string;
  description: string;
  sampleSignal: string;
}

export const AI_THINKING_STAGES: ThinkingStage[] = [
  {
    id: 'input',
    number: '01',
    title: 'Customer Input',
    description:
      'Skin concerns, product preferences, current routine, optional photos, and skincare questions.',
    sampleSignal: '“My skin feels dry mostly after cleansing.”',
  },
  {
    id: 'understanding',
    number: '02',
    title: 'AI Understanding',
    description: 'Analyzes customer-provided information and identifies relevant skincare needs.',
    sampleSignal: 'Identifies post-cleanse tightness & cleanser/moisturizer review need.',
  },
  {
    id: 'knowledge',
    number: '03',
    title: 'Knowledge & Analysis',
    description:
      'Uses product information, ingredient knowledge, skincare guidance, and routine information.',
    sampleSignal: 'Cross-checks gentle amino cleansers & humectant layering.',
  },
  {
    id: 'personalization',
    number: '04',
    title: 'Personalized Intelligence',
    description:
      'Generates relevant routine suggestions, compatibility information, and product recommendations.',
    sampleSignal: 'Prepares gentle cleanser check + hydration routine sequence.',
  },
  {
    id: 'response',
    number: '05',
    title: 'AI Response',
    description: 'Presents understandable guidance through the AI-SIPS assistant.',
    sampleSignal: 'Surfaces conversational advice + actionable quick cards.',
  },
  {
    id: 'feedback',
    number: '06',
    title: 'Feedback & Learning',
    description:
      'Uses customer feedback and updated information to improve future personalization.',
    sampleSignal: 'Updates preferences with explicit user consent & validation.',
  },
];

export interface JourneyStep {
  step: number;
  title: string;
  description: string;
  screenHeading: string;
  screenDetail: string;
  badgeText: string;
}

export const CUSTOMER_JOURNEY: JourneyStep[] = [
  {
    step: 1,
    title: 'Discover',
    description: 'Customer opens AI-SIPS and provides skincare information.',
    screenHeading: 'Share Your Skin Context',
    screenDetail: 'Selects self-reported skin type, dryness concern, and texture preference.',
    badgeText: 'Skin Input · Opt-in',
  },
  {
    step: 2,
    title: 'Understand',
    description: 'AI-SIPS organizes the information into a personal skincare profile.',
    screenHeading: 'My Skin Profile Ready',
    screenDetail: 'Summarizes focus areas: post-cleanse hydration & mild barrier care.',
    badgeText: 'Skin Intelligence',
  },
  {
    step: 3,
    title: 'Plan',
    description: 'The assistant helps create a personalized AM/PM skincare routine.',
    screenHeading: 'AM / PM Routine Planner',
    screenDetail: '5-step morning protection & 4-step evening recovery sequence organized.',
    badgeText: 'Routine Intelligence',
  },
  {
    step: 4,
    title: 'Check',
    description: 'Customer checks product ingredients and usage information.',
    screenHeading: 'Ingredient Compatibility',
    screenDetail: 'Reviews Vitamin C + Niacinamide usage order & formulation instructions.',
    badgeText: 'Ingredient Lab',
  },
  {
    step: 5,
    title: 'Track',
    description: 'Customer records routine activity and optional progress updates.',
    screenHeading: '4-Week Progress Journal',
    screenDetail: 'Logs daily consistency and optional check-in notes with consent.',
    badgeText: 'Progress Tracking',
  },
  {
    step: 6,
    title: 'Improve',
    description:
      'AI-SIPS provides updated suggestions based on new information and customer feedback.',
    screenHeading: 'Adaptive Routine Guidance',
    screenDetail: 'Suggests lighter gel-cream swaps and timely usage reminders.',
    badgeText: 'Continuous Care',
  },
];

export const SYSTEM_WEB_CONNECTIONS = [
  {
    from: 'Skin Intelligence',
    to: 'Routine Intelligence',
    flow: 'Skin concerns inform routine suggestions.',
  },
  {
    from: 'Routine Intelligence',
    to: 'Ingredient Intelligence',
    flow: 'Routine information supports product usage guidance.',
  },
  {
    from: 'Ingredient Intelligence',
    to: 'Personalization Intelligence',
    flow: 'Ingredient information supports compatibility checks.',
  },
  {
    from: 'Progress Intelligence',
    to: 'Skin Intelligence',
    flow: 'Progress records help customers review their skincare journey.',
  },
  {
    from: 'Personalization Intelligence',
    to: 'Routine Intelligence',
    flow: 'Customer feedback helps refine future suggestions.',
  },
];

export const RESPONSIBLE_AI_PRINCIPLES = [
  {
    id: 'consent',
    title: 'Customer consent.',
    description: 'Customers explicitly choose what skin preferences and check-ins to share.',
  },
  {
    id: 'photos',
    title: 'Optional photo sharing.',
    description: 'Progress photos are never required and remain strictly opt-in.',
  },
  {
    id: 'privacy',
    title: 'Data privacy and security.',
    description: 'Personal skincare profiles are protected with scoped, secure data handling.',
  },
  {
    id: 'validated',
    title: 'Validated product and ingredient information.',
    description: 'Guidance references reviewed cosmetic formulation and usage instructions.',
  },
  {
    id: 'support',
    title: 'No medical diagnosis; human support when needed.',
    description:
      'Provides cosmetic routine assistance only, with clear handoff to skincare advisors.',
  },
];

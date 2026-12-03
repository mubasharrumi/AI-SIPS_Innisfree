export interface EcosystemStage {
  id: string;
  number: string;
  title: string;
  items: string[];
  sampleFlow: string;
}

export const ECOSYSTEM_STAGES: EcosystemStage[] = [
  {
    id: 'input',
    number: '01',
    title: 'Customer Input',
    items: [
      'Skin concerns',
      'Skin type (self-reported or assessed through an available tool)',
      'Current skincare routine',
      'Product preferences',
      'Optional progress photos',
    ],
    sampleFlow:
      'Sample input (Mina): Combination skin, focus on hydration & redness, lightweight texture preference, current 4-step evening routine.',
  },
  {
    id: 'intelligence',
    number: '02',
    title: 'AI Intelligence',
    items: [
      'Customer data analysis',
      'Routine understanding',
      'Ingredient compatibility checking',
      'Personalized recommendations',
      'Progress pattern analysis',
    ],
    sampleFlow:
      'Simulated reasoning: Maps existing cleanser and moisturizer against hydrating serums and flags formulation order considerations.',
  },
  {
    id: 'action',
    number: '03',
    title: 'Personalized Action',
    items: [
      'Recommended products',
      'AM/PM skincare routine',
      'Ingredient usage guidance',
      'Routine reminders',
      'Replenishment suggestions',
    ],
    sampleFlow:
      'Action output: Generates balanced AM (5-step) and PM (4-step) sequence with morning sunscreen reminder and serum usage timing.',
  },
  {
    id: 'feedback',
    number: '04',
    title: 'Continuous Feedback',
    items: [
      'Customer check-ins',
      'Routine updates',
      'Product feedback',
      'Optional progress photos',
    ],
    sampleFlow:
      'Feedback loop: Mina logs a Week 3 comfort check-in and swaps her toner; this feeds directly back into AI Intelligence.',
  },
  {
    id: 'crm',
    number: '05',
    title: 'Connected CRM',
    items: [
      'Customer preference profile',
      'Purchase history',
      'Consented interaction history',
      'Personalized communication',
      'Relevant offers and reminders',
    ],
    sampleFlow:
      'Consented CRM sync: Updates Mina’s unified profile across app, web, and in-store advisors for relevant, timely support.',
  },
];

export interface JourneyStep {
  step: number;
  label: string;
  title: string;
  description: string;
  screenTitle: string;
  screenSubtitle: string;
  screenHighlights: string[];
  screenAction: string;
}

export const MINA_JOURNEY: JourneyStep[] = [
  {
    step: 1,
    label: 'Discover',
    title: 'Mina shares her skin profile',
    description:
      'Mina opens the Innisfree AI-SIPS platform and enters her skincare concerns, hydration goals, and texture preferences.',
    screenTitle: 'Welcome, Mina',
    screenSubtitle: 'Skin Profile Setup · Simulated',
    screenHighlights: [
      'Skin type: Combination (self-reported)',
      'Primary focus: Hydration & soothing',
      'Texture preference: Lightweight gel-serum',
    ],
    screenAction: 'Profile saved to Routine Memory',
  },
  {
    step: 2,
    label: 'Personalize',
    title: 'A structured AM/PM routine takes shape',
    description:
      'AI-SIPS helps organize her daily routine and suggests relevant Innisfree botanical products tailored to her stated goals.',
    screenTitle: 'Your Routine Plan',
    screenSubtitle: 'Personalized AM / PM Flow',
    screenHighlights: [
      'AM: Cleanser · Toner · Green Tea Serum · Cream · SPF',
      'PM: Cleanser · Toner · Serum · Barrier Cream',
      'Suggested match: Green Tea Seed Hyaluronic Serum',
    ],
    screenAction: 'AM/PM sequence synced',
  },
  {
    step: 3,
    label: 'Check',
    title: 'Checking compatibility before adding a serum',
    description:
      'Mina uses the Ingredient Compatibility Checker before adding a new Vitamin C or Niacinamide serum to her lineup.',
    screenTitle: 'Compatibility Check',
    screenSubtitle: 'Cosmetic Guidance Only',
    screenHighlights: [
      'Selected: Vitamin C Serum + Niacinamide + Moisturizer',
      'Guidance: Review product instructions & layer light-to-rich',
      'Tip: Apply SPF daily in morning routine',
    ],
    screenAction: 'Usage order reviewed',
  },
  {
    step: 4,
    label: 'Track',
    title: 'Recording routine consistency and check-ins',
    description:
      'She records her daily routine check-ins and optional Week 1–4 progress notes to observe how her skin feels over time.',
    screenTitle: 'Progress Journal',
    screenSubtitle: 'Week 3 Check-in · Photos Optional',
    screenHighlights: [
      'Concern tracked: Cheek dryness & comfort',
      'Consistency: 6 of 7 days logged',
      'Note: Morning serum absorbs smoothly under SPF',
    ],
    screenAction: 'Check-in logged with consent',
  },
  {
    step: 5,
    label: 'Reconnect',
    title: 'Timely, opt-in replenishment reminder',
    description:
      'Based on her logged routine frequency, AI-SIPS sends an optional replenishment reminder when a product may be running low.',
    screenTitle: 'Replenishment Alert',
    screenSubtitle: 'Opt-in Notification',
    screenHighlights: [
      'Item: Green Tea Serum (estimated ~10 days left)',
      'Option A: Explore standard or refill bottle',
      'Option B: Snooze or adjust usage cadence',
    ],
    screenAction: 'Reminder acknowledged',
  },
  {
    step: 6,
    label: 'Retain',
    title: 'Consistent support across every touchpoint',
    description:
      'Innisfree uses consented customer insights to provide relevant communication and a more consistent customer experience.',
    screenTitle: 'Connected Experience',
    screenSubtitle: 'App · Web · Store Advisor',
    screenHighlights: [
      'Advisor sees saved routine (with consent)',
      'No repetitive skin-type questionnaires',
      'Relevant seasonal hydration tips via email',
    ],
    screenAction: 'Continuous relationship active',
  },
];

export interface FourRItem {
  id: 'customer' | 'product' | 'time' | 'channel';
  title: string;
  summary: string;
  detail: string;
  minaExample: string;
}

export const FOUR_R_ITEMS: FourRItem[] = [
  {
    id: 'customer',
    title: 'Right Customer',
    summary: 'Understand customer preferences and skincare concerns.',
    detail:
      'Combines consented profile inputs, routine logs, and communication preferences so every interaction feels personally relevant.',
    minaExample: 'Recognizes Mina prefers lightweight, fragrance-mild hydration care.',
  },
  {
    id: 'product',
    title: 'Right Product',
    summary: 'Recommend relevant products based on customer needs and preferences.',
    detail:
      'Matches product formulations and routine gaps against what the customer already owns to avoid redundant or conflicting picks.',
    minaExample: 'Suggests a gentle barrier moisturizer compatible with her current serum.',
  },
  {
    id: 'time',
    title: 'Right Time',
    summary: 'Send routine reminders and replenishment notifications when appropriate.',
    detail:
      'Estimates routine consumption windows and seasonal shifts instead of sending generic promotional blasts.',
    minaExample: 'Notifies Mina shortly before her Green Tea Serum is estimated to finish.',
  },
  {
    id: 'channel',
    title: 'Right Channel',
    summary: 'Connect with customers through their preferred communication channel.',
    detail:
      'Respects channel opt-ins across the Innisfree mobile app, website, email, and in-store customer service.',
    minaExample: 'Delivers gentle app notifications for routine nudges and monthly email digests.',
  },
];

export interface ArchitectureLayer {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 'touchpoints',
    title: 'Customer Touchpoints',
    subtitle: 'Where customers interact with Innisfree',
    items: ['Mobile App', 'Website', 'Customer Service'],
  },
  {
    id: 'data-input',
    title: 'Data Input',
    subtitle: 'Consented signals shared by the customer',
    items: [
      'Customer preferences',
      'Routine records',
      'Product interactions',
      'Purchase history',
      'Optional progress records',
    ],
  },
  {
    id: 'intelligence',
    title: 'AI-SIPS Intelligence Layer',
    subtitle: 'Proposed analytical & personalization capabilities',
    items: [
      'Personalization Engine',
      'Ingredient Knowledge Base',
      'Recommendation Engine',
      'Progress Analysis',
      'Replenishment Prediction',
    ],
  },
  {
    id: 'crm-cx',
    title: 'CRM & Customer Experience',
    subtitle: 'Coordinated, human-centered outcomes',
    items: [
      'Customer Profile',
      'Personalized Recommendations',
      'Notifications',
      'Customer Engagement',
    ],
  },
];

export const BUSINESS_BENEFITS = [
  {
    number: '01',
    title: 'Better Customer Experience',
    description: 'More relevant and personalized skincare guidance.',
    mechanism: 'Reduces guesswork by aligning product suggestions with the customer’s existing routine.',
  },
  {
    number: '02',
    title: 'Stronger Customer Retention',
    description: 'Continuous engagement beyond individual purchases.',
    mechanism: 'Transforms post-purchase usage into ongoing routine check-ins and support.',
  },
  {
    number: '03',
    title: 'Increased Repeat Purchases',
    description: 'Timely, optional replenishment recommendations.',
    mechanism: 'Helps customers restock core skincare staples right before running out.',
  },
  {
    number: '04',
    title: 'Smarter CRM',
    description: 'Better understanding of customer preferences and interactions.',
    mechanism: 'Unifies consented preferences across digital channels and beauty advisors.',
  },
];

export const TRUST_PRINCIPLES = [
  {
    id: 'consent',
    title: 'Customer consent',
    detail: 'Every profile field, photo upload, and reminder channel is strictly opt-in.',
  },
  {
    id: 'minimization',
    title: 'Data minimization',
    detail: 'Collects only skincare preferences needed to tailor guidance and routine support.',
  },
  {
    id: 'security',
    title: 'Secure data access',
    detail: 'Role-based access controls protect customer profiles across connected channels.',
  },
  {
    id: 'expert',
    title: 'Expert-reviewed ingredient information',
    detail: 'Compatibility guidance draws from validated, brand-reviewed formulation data.',
  },
  {
    id: 'human',
    title: 'Human support and no medical diagnosis',
    detail: 'Offers cosmetic guidance only, with clear pathways to human beauty advisors.',
  },
];

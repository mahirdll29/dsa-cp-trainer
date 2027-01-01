// Central plan definitions. Entitlement keys describe shipped Free functionality;
// Premium remains an empty, configurable list until its capabilities are decided.
export const PLAN_CATALOG = {
  FREE: {
    tier: "FREE",
    name: "AlgoVix Free",
    currency: "INR",
    price: 0,
    interval: "forever",
    featureKeys: [
      "judge-sync",
      "mastery-insights",
      "recommendations",
      "practice-and-ai-hints",
      "revision",
      "similar-problems",
      "contest-mode",
    ],
  },
  PREMIUM: {
    tier: "PREMIUM",
    name: "AlgoVix Premium",
    currency: "INR",
    price: 1000,
    interval: "year",
    featureKeys: [] as string[],
  },
} as const;

export type FeatureKey = (typeof PLAN_CATALOG)["FREE"]["featureKeys"][number];

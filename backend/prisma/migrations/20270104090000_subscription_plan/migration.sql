CREATE TYPE "PlanTier" AS ENUM ('FREE', 'PREMIUM');

CREATE TYPE "SubscriptionStatus" AS ENUM ('NONE', 'ACTIVE', 'CANCELED', 'EXPIRED');

ALTER TABLE "User"
  ADD COLUMN "planTier" "PlanTier" NOT NULL DEFAULT 'FREE',
  ADD COLUMN "subscriptionStatus" "SubscriptionStatus" NOT NULL DEFAULT 'NONE',
  ADD COLUMN "subscriptionStartedAt" TIMESTAMP(3),
  ADD COLUMN "subscriptionEndsAt" TIMESTAMP(3);

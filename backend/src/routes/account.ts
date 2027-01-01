import { Router } from "express";
import { asyncHandler } from "../lib/asyncHandler";
import { PLAN_CATALOG } from "../lib/plan-catalog";
import prisma from "../lib/prisma";
import { requireAuth } from "../middleware/requireAuth";

const router = Router();

router.get(
  "/plan",
  requireAuth,
  asyncHandler(async (req, res) => {
    if (!req.userId) return res.status(401).json({ error: "Not authenticated" });

    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      select: {
        planTier: true,
        subscriptionStatus: true,
        subscriptionStartedAt: true,
        subscriptionEndsAt: true,
      },
    });

    if (!user) return res.status(404).json({ error: "Account not found" });

    return res.json({
      accountPlan: {
        tier: user.planTier,
        status: user.subscriptionStatus,
        startedAt: user.subscriptionStartedAt,
        currentPeriodEndsAt: user.subscriptionEndsAt,
      },
      catalog: PLAN_CATALOG,
    });
  })
);

export default router;

import { Provider, SyncStatus } from "@prisma/client";
import prisma from "./prisma";
import { acquireSyncLock, completeSync, failSync } from "./syncLock";
import { syncCodeforcesUser } from "../providers/codeforces/sync";
import { syncLeetcodeUser } from "../providers/leetcode/sync";

export const AUTO_SYNC_INTERVAL_MS = 12 * 60 * 60 * 1000;
const AUTO_SYNC_SCAN_INTERVAL_MS = 5 * 60 * 1000;
const STALE_SYNC_MS = 5 * 60 * 1000;

let sweepRunning = false;

/** Sync due linked accounts sequentially to avoid bursting provider APIs. */
export async function runDueAccountSyncs(now = new Date()): Promise<void> {
  if (sweepRunning) return;
  sweepRunning = true;

  try {
    const dueBefore = new Date(now.getTime() - AUTO_SYNC_INTERVAL_MS);
    const staleSyncBefore = new Date(now.getTime() - STALE_SYNC_MS);
    const accounts = await prisma.linkedAccount.findMany({
      where: {
        OR: [
          { syncStatus: SyncStatus.PENDING },
          {
            syncStatus: { not: SyncStatus.SYNCING },
            updatedAt: { lte: dueBefore },
          },
          {
            syncStatus: SyncStatus.SYNCING,
            updatedAt: { lt: staleSyncBefore },
          },
        ],
      },
      orderBy: { updatedAt: "asc" },
      select: { id: true, userId: true, provider: true, handle: true },
    });

    for (const account of accounts) {
      if (!(await acquireSyncLock(account.id))) continue;

      try {
        if (account.provider === Provider.CODEFORCES) {
          await syncCodeforcesUser(account.userId, account.id, account.handle);
        } else {
          await syncLeetcodeUser(account.userId, account.handle);
        }
        await completeSync(account.id);
        console.info(`[auto-sync] ${account.provider} sync completed for account ${account.id}`);
      } catch (error) {
        try {
          await failSync(account.id);
        } catch (lockError) {
          console.error(`[auto-sync] couldn't release sync lock for account ${account.id}`, lockError);
        }
        console.error(`[auto-sync] ${account.provider} sync failed for account ${account.id}`, error);
      }
    }
  } finally {
    sweepRunning = false;
  }
}

export function startAutoSyncScheduler(): void {
  void runDueAccountSyncs().catch((error: unknown) => {
    console.error("[auto-sync] scheduled sweep failed", error);
  });

  const timer = setInterval(() => {
    void runDueAccountSyncs().catch((error: unknown) => {
      console.error("[auto-sync] scheduled sweep failed", error);
    });
  }, AUTO_SYNC_SCAN_INTERVAL_MS);
  timer.unref();
}

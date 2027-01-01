import { SyncStatus } from "@prisma/client";
import { describe, expect, it } from "vitest";
import { reportedSyncStatus } from "./syncLock";

const NOW = Date.parse("2026-03-02T10:00:00Z");
const minutesAgo = (minutes: number) => new Date(NOW - minutes * 60_000);

describe("reportedSyncStatus", () => {
  it("reports a running sync as running", () => {
    const account = { syncStatus: SyncStatus.SYNCING, updatedAt: minutesAgo(1) };
    expect(reportedSyncStatus(account, NOW)).toBe(SyncStatus.SYNCING);
  });

  it("reports a sync that died mid-import as failed, so the user can retry it", () => {
    // The process that would have written COMPLETED or FAILED is gone, so the row says
    // SYNCING forever and the panel keeps every button disabled.
    const account = { syncStatus: SyncStatus.SYNCING, updatedAt: minutesAgo(6) };
    expect(reportedSyncStatus(account, NOW)).toBe(SyncStatus.FAILED);
  });

  it("leaves every settled status alone however old it is", () => {
    for (const syncStatus of [
      SyncStatus.PENDING,
      SyncStatus.COMPLETED,
      SyncStatus.FAILED,
    ]) {
      const account = { syncStatus, updatedAt: minutesAgo(60 * 24) };
      expect(reportedSyncStatus(account, NOW)).toBe(syncStatus);
    }
  });
});

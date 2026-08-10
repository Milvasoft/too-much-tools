import { describe, expect, it } from "vitest";
import { cronToHangfire, cronToQuartz, describeCron } from "./logic";

describe("describeCron", () => {
  it("describes a standard 5-field expression", () => {
    const r = describeCron("*/5 * * * *");
    expect(r.error).toBeNull();
    expect(r.description?.toLowerCase()).toContain("every 5 minutes");
    expect(r.nextRuns.length).toBe(6);
  });

  it("returns ascending next runs", () => {
    const r = describeCron("0 * * * *");
    for (let i = 1; i < r.nextRuns.length; i++) {
      expect(r.nextRuns[i].getTime()).toBeGreaterThan(r.nextRuns[i - 1].getTime());
    }
  });

  it("reports an error for nonsense", () => {
    const r = describeCron("not a cron");
    expect(r.error).toBeTruthy();
  });

  it("handles empty input without error", () => {
    const r = describeCron("   ");
    expect(r.error).toBeNull();
    expect(r.description).toBeNull();
  });
});

describe("cron dialect conversion", () => {
  it("converts 5-field cron to Quartz with seconds and ?", () => {
    // every day at 09:00
    expect(cronToQuartz("0 9 * * *").value).toBe("0 0 9 * * ?");
  });

  it("shifts day-of-week numbering for Quartz", () => {
    // Unix Mon-Fri (1-5) → Quartz (2-6), and dom becomes ?
    expect(cronToQuartz("30 8 * * 1-5").value).toBe("0 30 8 ? * 2-6");
  });

  it("keeps Hangfire expression unchanged", () => {
    expect(cronToHangfire("*/5 * * * *").value).toBe("*/5 * * * *");
  });
});

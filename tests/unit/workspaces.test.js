import { beforeEach, describe, expect, it } from "vitest";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const source = await readFile(resolve(process.cwd(), "js/workspaces.js"), "utf8");
function boot() {
  document.body.innerHTML = '<div class="shell"></div>';
  localStorage.clear();
  window.eval(source);
  document.dispatchEvent(new Event("DOMContentLoaded"));
  return window.DecemberLab;
}

describe("December Lab browser store", () => {
  beforeEach(() => { document.body.innerHTML = ""; localStorage.clear(); });
  it("seeds all seven product workspaces and persists state", () => {
    const api = boot();
    const state = api.getState();
    expect(Object.keys(state.data)).toHaveLength(7);
    expect(state.data.spendwise.length).toBeGreaterThan(0);
    expect(JSON.parse(localStorage.getItem(api.storageKey)).data.gather).toHaveLength(1);
  });
  it("calculates Naira balance from income and expenses", () => {
    const api = boot();
    expect(api.metrics("spendwise")).toBe("₦78,500 balance");
  });
  it("calculates queue waiting count", () => {
    const api = boot();
    expect(api.metrics("queueless")).toBe("2 waiting"); const ticket = api.getState().data.queueless.find(item => item.number === 20); expect(api.queueEstimate(ticket)).toEqual({ position: 2, waitMinutes: 4 });
  });
  it("filters the directory by keyword and category", () => { const api = boot(); expect(api.filterDirectory("spendwise", "all")).toContain("spendwise"); expect(api.filterDirectory("", "community").sort()).toEqual(["civicpulse", "gather", "queueless"]); expect(api.filterDirectory("campaign", "work")).toContain("creatorhub"); });
  it("resets records to the seeded demo data", () => {
    const api = boot();
    const state = api.getState();
    state.data.gather.length = 0;
    api.reset();
    expect(api.getState().data.gather).toHaveLength(1);
  });
});

describe("December Lab backup validation", () => {
  it("accepts a complete export from the current workspace store", () => {
    const api = boot();
    const backup = { version: 1, ...api.getState() };
    const restored = api.validateBackup(backup);
    expect(Object.keys(restored.data)).toHaveLength(7);
    expect(restored.budgets.length).toBeGreaterThan(0);
    expect(restored.goals.length).toBeGreaterThan(0);
    expect(restored.counters).toEqual([true, true]);
  });
  it("rejects malformed records instead of importing them", () => {
    const api = boot();
    const backup = { version: 1, ...api.getState() };
    backup.data.spendwise[0].amount = -1;
    expect(() => api.validateBackup(backup)).toThrow("Invalid SpendWise records");
  });
  it("rejects backups with missing workspace collections", () => {
    const api = boot();
    const backup = { version: 1, ...api.getState() };
    delete backup.data.civicpulse;
    expect(() => api.validateBackup(backup)).toThrow("Invalid CivicPulse records");
  });
});

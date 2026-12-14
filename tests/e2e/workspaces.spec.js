import { test, expect } from "@playwright/test";
const routes = ["directory", "gather", "myyear", "spendwise", "creatorhub", "queueless", "skillforge", "civicpulse"];
test("Hub and seven workspaces load without browser errors", async ({ page }) => {
  const errors = []; page.on("pageerror", error => errors.push(error.message)); page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  for (const route of routes) { await page.goto("/", { waitUntil: "domcontentloaded" }); await page.evaluate(r => { location.hash = "#/" + r; }, route); await expect(page.locator("#ws-root")).toBeVisible(); if (route !== "directory") await expect(page.locator(".ws-main h1")).toBeVisible(); }
  expect(errors).toEqual([]);
});
for (const route of routes.slice(1)) {
  test(route + " creates and persists a record; theme and mobile layout work", async ({ page }) => {
    const errors = []; page.on("pageerror", error => errors.push(error.message)); page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
    await page.goto("/"); await page.evaluate(r => { location.hash = "#/" + r; }, route);
    const form = page.locator("form[data-form]");
    const textInput = form.locator('input[type="text"]').first();
    if (await textInput.count()) await textInput.fill("E2E sample record");
    const required = form.locator("input[required]");
    for (let i = 0; i < await required.count(); i++) { const input = required.nth(i); if (await input.getAttribute("type") !== "number" && await input.getAttribute("type") !== "date" && !(await input.inputValue())) await input.fill("Sample"); }
    const number = form.locator('input[type="number"]'); if (await number.count()) await number.fill("100");
    const date = form.locator('input[type="date"]'); if (await date.count()) await date.fill("2026-12-14");
    await expect(form.locator(".ws-submit")).toBeVisible(); await form.evaluate(node => node.requestSubmit());
    await expect(page.locator(".ws-record").first()).toContainText(/E2E sample record|Sample/);
    page.on("dialog", dialog => { const message = dialog.message(); dialog.accept(message.includes("Amount") ? "1250" : message.includes("date") || message.includes("Date") ? "2026-12-15" : message.includes("Stage") ? "Ready" : message.includes("Type") ? "expense" : message.includes("Status") ? "In review" : "Edited E2E record"); });
    await page.locator(".ws-record").first().locator('[data-do="edit"]').click();
    await expect(page.locator(".ws-record").first()).toContainText("Edited E2E record");
    await page.reload(); await page.evaluate(r => { location.hash = "#/" + r; }, route);
    await expect(page.locator(".ws-record").first()).toContainText("Edited E2E record");
    await page.locator('[data-do="theme"]').click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator(".ws-main")).toBeVisible();
    expect(errors).toEqual([]);
  });
}

import { expect, test } from "@playwright/test"

test("renders the starter homepage", async ({ page }) => {
  await page.goto("/")

  await expect(
    page.getByRole("heading", {
      name: "A clean baseline for production-minded Next.js apps.",
    })
  ).toBeVisible()
  await expect(page.getByRole("link", { name: "Next.js docs" })).toBeVisible()
  await expect(page.getByLabel("Theme")).toBeVisible()
})

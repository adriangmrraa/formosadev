import { expect, test } from "@playwright/test";

test("the homepage introduces Lapacho Lab between the hero and events", async ({
  page,
}) => {
  await page.goto("/");

  const hero = page.getByRole("heading", { level: 1 });
  const lab = page.getByRole("region", { name: "Lapacho Lab" });
  const events = page.getByRole("heading", { name: "Eventos", exact: true });

  await expect(hero).toBeVisible();
  await expect(lab.getByRole("heading", { name: "Lapacho Lab" })).toBeVisible();
  await expect(lab).toContainText("inglés o español técnico");
  await expect(lab).toContainText("agentes de IA");
  await expect(lab.getByRole("link", { name: "Conocé Lapacho Lab" })).toHaveAttribute(
    "href",
    "https://aprendenglish.vercel.app/sobre-lapacho",
  );
  await expect(events).toBeVisible();

  const homeSections = page.locator("main > section");
  await expect(homeSections.nth(1)).toHaveAttribute("id", "lapacho-lab");
  await expect(homeSections.nth(2)).toHaveAttribute("id", "evento");
});

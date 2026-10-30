import { expect, test } from "@playwright/test";

test("home page renders gallery and navigates to auth pages", async ({page}) =>
{
	await page.goto("/");
	await expect(page).toHaveTitle("Phloq");
	await expect(page.getByRole("heading", {level: 1})).toContainText("Explore the extraordinary.");
	await expect(page.locator("article")).toHaveCount(6);

	await page.getByRole("link", {name: "Log in"}).click();
	await expect(page).toHaveURL("/login");
	await expect(page.getByRole("heading", {name: "Welcome back."})).toBeVisible();

	await page.getByRole("link", {name: "Create account"}).click();
	await expect(page).toHaveURL("/register");
	await expect(page.getByRole("heading", {name: "Join the community."})).toBeVisible();
	await expect(page.getByRole("link", {name: "Create account"})).toHaveAttribute("aria-current", "page");
});

test("verify-2fa page links back to sign in", async ({page}) =>
{
	// Wait for hydration so Vue input handlers are attached.
	await page.goto("/verify-2fa", {waitUntil: "networkidle"});
	await expect(page.getByRole("button", {name: "Verify code"})).toBeDisabled();
	await page.getByLabel("Authentication code").fill("123456");
	await expect(page.getByRole("button", {name: "Verify code"})).toBeEnabled();

	await page.getByRole("link", {name: "← Back to sign in"}).click();
	await expect(page).toHaveURL("/login");
});



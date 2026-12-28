import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const phone = { width: 375, height: 800 };

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  for (const [path, heading, project] of [
    ["/", "Hi, I'm Marcelo.", "This portfolio"],
    ["/pt/", "Me chamo Marcelo.", "Este portfólio"],
  ]) {
    test(`${path} is the plain website`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveURL(path);
      await expect(page.locator("h1")).toContainText(heading);
      await expect(page.getByRole("heading", { name: "cblolz" })).toBeVisible();
      await expect(page.getByRole("heading", { name: project })).toBeVisible();
      await expect(page.locator("#contact-form")).toBeVisible();
      // The fake desktop needs JavaScript, so none of it is left.
      await expect(page.locator("[data-chrome]:visible")).toHaveCount(0);
      await expect(page.locator(".skipScene")).toBeHidden();

      const lastImage = page.locator("#projects img").last();
      await lastImage.scrollIntoViewIfNeeded();
      await expect(lastImage).toHaveJSProperty("complete", true);
      await expect(lastImage).not.toHaveJSProperty("naturalWidth", 0);
    });
  }
});

test.describe("3D scene", () => {
  test("a click zooms in, and Escape, the button or a click outside zoom out", async ({
    page,
  }) => {
    test.slow();
    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(/scene/);
    await expect(page.locator("main")).toBeHidden();

    const screen = page.frameLocator(".htmlScreen iframe");
    await expect(screen.locator("h1")).toBeVisible({ timeout: 30_000 });
    const zoomOut = page.locator(".zoomOut");
    // The laptop floats, so click inside its page rather than at a point on the canvas.
    const zoomIn = async () => {
      await screen.locator("h1").dispatchEvent("pointerdown");
      await expect(zoomOut).toBeVisible();
    };

    await expect(zoomOut).toBeHidden();
    await zoomIn();
    await zoomOut.click();
    await expect(zoomOut).toBeHidden();

    await zoomIn();
    await page.keyboard.press("Escape");
    await expect(zoomOut).toBeHidden();

    await zoomIn();
    await screen.locator("body").press("Escape");
    await expect(zoomOut).toBeHidden();

    await zoomIn();
    await page.locator(".r3f canvas").click({ position: { x: 5, y: 700 } });
    await expect(zoomOut).toBeHidden();
  });

  test("the laptop screen turns on with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.locator(".htmlScreen iframe")).toHaveCSS("opacity", "1", {
      timeout: 20_000,
    });
  });

  test("the skip link opens the plain site", async ({ page }) => {
    await page.goto("/pt/");
    await page.getByRole("link", { name: "Pular o 3D" }).click();
    await expect(page).toHaveURL("/pt/html/");
    await expect(page.locator("h1")).toBeVisible();
  });

  test("the plain site takes over when the scene fails to load", async ({
    page,
  }) => {
    await page.route("**/*.glb", (route) => route.abort());
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible({ timeout: 15_000 });
    await expect(page.locator("html")).not.toHaveClass(/scene/);
    await expect(page.locator("[aria-current]")).toHaveText("Home");
  });

  test("debug tools are not sent to visitors", async ({ page }) => {
    const scripts: string[] = [];
    page.on("request", (request) => scripts.push(request.url()));
    await page.goto("/");
    await expect(page.locator(".r3f canvas")).toBeVisible({ timeout: 15_000 });
    expect(scripts.filter((url) => url.includes("DebugExperience"))).toEqual([]);

    await page.evaluate(() => (location.hash = "debug"));
    await expect(page.getByText("Background", { exact: true })).toBeVisible({
      timeout: 15_000,
    });
  });
});

test("without WebGL, / is the plain site and never downloads the scene", async ({
  page,
}) => {
  const requests: string[] = [];
  page.on("request", (request) => requests.push(request.url()));
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator("h1")).toBeVisible();
  expect(requests.filter((url) => /Canvas|\.glb/.test(url))).toEqual([]);
});

test("phones get the plain site at / without React or the scene", async ({
  page,
}) => {
  const requests: string[] = [];
  page.on("request", (request) => requests.push(request.url()));
  await page.setViewportSize(phone);
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator("h1")).toBeVisible();
  expect(
    requests.filter((url) => /Canvas|ExperiencePage|\.glb/.test(url)),
  ).toEqual([]);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(phone.width);
});

test.describe("language", () => {
  test.use({ locale: "pt-BR", viewport: phone });

  test("Portuguese browsers open in Portuguese, and the choice is kept", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page).toHaveURL("/pt/");
    await page.getByRole("link", { name: "English" }).click();
    await expect(page).toHaveURL("/");
    await expect(page.locator("h1")).toContainText("Hi, I'm Marcelo.");
    await page.reload();
    await expect(page).toHaveURL("/");
  });
});

test("dark mode follows the system until the visitor chooses", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/html/");
  await expect(page.locator("main")).toHaveClass(/(^| )dark( |$)/);
  await page.locator("summary").click();
  await page.getByLabel("Dark mode").uncheck();
  await page.reload();
  await expect(page.locator("main")).not.toHaveClass(/(^| )dark( |$)/);
});

test("the red button hides the window and the dock brings it back", async ({
  page,
}) => {
  await page.goto("/html/");
  const portfolio = page.getByRole("article", { name: "Portfolio website" });
  await portfolio.locator("label[for=win-min]").click();
  await expect(portfolio).toHaveCSS("opacity", "0");
  await page.getByLabel("Show website").click({ force: true });
  await expect(portfolio).toHaveCSS("opacity", "1");
});

test("the contact form reports success and failure", async ({ page }) => {
  let status = 500;
  await page.route("https://formspree.io/**", (route) =>
    route.fulfill({ status, json: {} }),
  );
  await page.goto("/html/#contact");
  await page.getByLabel("Your email").fill("someone@example.com");
  await page.getByLabel("Your message").fill("Hi!");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.locator("#contact-status")).toContainText("wasn't sent");
  status = 200;
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.locator("#contact-status")).toContainText("was sent");
});

test.describe("search and sharing", () => {
  const site = "https://www.marcelo-schreiber.com";

  for (const [path, canonical] of [
    ["/", "/"],
    ["/en/", "/"],
    ["/html/", "/"],
    ["/en/html/", "/"],
    ["/pt/", "/pt/"],
    ["/pt/html/", "/pt/"],
  ]) {
    test(`${path} points to ${canonical}`, async ({ request }) => {
      const html = await (await request.get(path)).text();
      expect(html).toContain(`<link rel="canonical" href="${site}${canonical}"`);
      expect(html).toContain(`hreflang="pt" href="${site}/pt/"`);
      expect(html).toContain(`property="og:image" content="${site}/og.jpg"`);
    });
  }

  test("robots.txt, the sitemap, the preview image and the CVs exist", async ({
    request,
  }) => {
    for (const path of [
      "/robots.txt",
      "/sitemap.xml",
      "/og.jpg",
      "/marcelo-schreiber-CV-en-us.pdf",
      "/marcelo-schreiber-CV-pt-br.pdf",
    ])
      expect((await request.get(path)).status(), path).toBe(200);
  });
});

for (const path of ["/html/", "/pt/html/"])
  for (const colorScheme of ["light", "dark"] as const)
    test(`${path} has no accessibility violations in ${colorScheme}`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.goto(path);
      for (const id of ["home", "work", "projects", "about", "contact"]) {
        await page.locator(`#${id}`).evaluate((section) => section.scrollIntoView());
        const { violations } = await new AxeBuilder({ page })
          .include("main")
          .analyze();
        expect(
          violations.map(({ id, nodes }) => [id, nodes.map((n) => n.target)]),
        ).toEqual([]);
      }
    });

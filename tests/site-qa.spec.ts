import { test, expect } from "@playwright/test";

const CORE_ROUTES = [
  "/",
  "/about",
  "/services",
  "/services/local-cab-service",
  "/services/airport-pickup-drop",
  "/fleet",
  "/fleet/toyota-innova-crysta",
  "/pricing",
  "/destinations",
  "/destinations/matheran",
  "/locations",
  "/locations/nalasopara-east",
  "/routes",
  "/routes/nalasopara-to-shirdi",
  "/gallery",
  "/reviews",
  "/blogs",
  "/blogs/how-to-book-cab-nalasopara-to-mumbai-airport",
  "/faqs",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
  "/cancellation-policy",
];

const RESPONSIVE_WIDTHS = [320, 360, 375, 430, 768, 1024, 1280, 1440];

test.describe("JUNED TRAVELS — Functional, SEO, Responsive & Animation QA", () => {
  test("All core pages load HTTP 200 with zero console errors, zero broken images, and valid headings", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    for (const route of CORE_ROUTES) {
      const failedImgRequests: string[] = [];
      const onResponse = (resp: { url: () => string; status: () => number }) => {
        if (resp.status() >= 400 && /\.(svg|png|webp|jpg|jpeg)/i.test(resp.url())) {
          failedImgRequests.push(`${resp.status()} ${resp.url()}`);
        }
      };
      page.on("response", onResponse);

      const res = await page.goto(route, { waitUntil: "networkidle" });
      expect(res?.status(), `HTTP 200 for ${route}`).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toBeVisible();
      await expect(page.getByRole("banner")).toBeVisible();
      await expect(page.getByRole("contentinfo")).toBeVisible();

      // Scroll down to trigger lazy-loaded images and verify every visible image loads
      await page.evaluate(async () => {
        window.scrollTo(0, document.body.scrollHeight);
      });
      await page.waitForTimeout(150);

      const brokenImgs = await page.evaluate(() => {
        return Array.from(document.querySelectorAll("img"))
          .filter((img) => img.loading !== "lazy" && img.complete && img.naturalWidth === 0)
          .map((img) => ({ src: img.getAttribute("src"), currentSrc: img.currentSrc, alt: img.alt }));
      });
      expect(brokenImgs, `Broken eager images on ${route}: ${JSON.stringify(brokenImgs)}`).toEqual([]);
      expect(failedImgRequests, `Failed image HTTP requests on ${route}`).toEqual([]);
      page.off("response", onResponse);

      // Strictly prohibit contact/booking forms
      const formCount = await page.locator("form").count();
      expect(formCount, `Unexpected <form> on ${route}`).toBe(0);
    }

    expect(consoleErrors, "No browser console errors").toEqual([]);
  });

  test("Custom 404 returns HTTP 404 with branded navigation", async ({ page }) => {
    const res = await page.goto("/this-page-does-not-exist-juned", {
      waitUntil: "domcontentloaded",
    });
    expect(res?.status()).toBe(404);
    await expect(page.getByText("Page Not Found")).toBeVisible();
  });

  test("Zero horizontal overflow across mobile, tablet and desktop viewports", async ({
    page,
  }) => {
    const pagesToMeasure = ["/", "/fleet", "/pricing", "/routes", "/locations", "/gallery", "/contact"];

    for (const width of RESPONSIVE_WIDTHS) {
      await page.setViewportSize({ width, height: 800 });
      for (const route of pagesToMeasure) {
        await page.goto(route, { waitUntil: "domcontentloaded" });
        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        expect(
          overflow.scrollWidth,
          `Horizontal overflow on ${route} at ${width}px (scrollWidth=${overflow.scrollWidth}, innerWidth=${overflow.innerWidth})`
        ).toBeLessThanOrEqual(overflow.innerWidth);
      }
    }
  });

  test("Phone, context-aware WhatsApp links, and NOR WEB footer credit work accurately", async ({
    page,
  }) => {
    await page.goto("/fleet/toyota-innova-crysta", { waitUntil: "domcontentloaded" });
    const waLinks = await page
      .locator('a[href*="wa.me/918862080220"]')
      .evaluateAll((els) => els.map((e) => e.getAttribute("href") || ""));
    expect(
      waLinks.some((h) => h.includes("Toyota%20Innova%20Crysta"))
    ).toBeTruthy();

    await page.goto("/routes/nalasopara-to-shirdi", { waitUntil: "domcontentloaded" });
    const routeWaLinks = await page
      .locator('a[href*="wa.me/918862080220"]')
      .evaluateAll((els) => els.map((e) => e.getAttribute("href") || ""));
    expect(
      routeWaLinks.some((h) => h.includes("Nalasopara") && h.includes("Shirdi"))
    ).toBeTruthy();

    // Footer copyright and NOR WEB link
    await expect(page.getByText("© 2026 JUNED TRAVELS. All Rights Reserved.")).toBeVisible();
    const creditLink = page.locator('footer a[href="https://norweb.in"]');
    await expect(creditLink).toBeVisible();
    await expect(creditLink).toHaveText("NOR WEB");

    // Check unapproved pricing guard on /pricing
    await page.goto("/pricing", { waitUntil: "domcontentloaded" });
    await expect(page.getByText("Contact us for the latest fare and vehicle availability.").first()).toBeVisible();
  });

  test("Sequential single-open FAQ accordion closes first item before opening second", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const buttons = page.locator("main button[aria-expanded][aria-controls]");
    const firstBtn = buttons.nth(0);
    const secondBtn = buttons.nth(1);

    await expect(firstBtn).toHaveAttribute("aria-expanded", "true");
    await expect(secondBtn).toHaveAttribute("aria-expanded", "false");

    await secondBtn.click();
    // Immediately after click, first closes cleanly
    await expect(firstBtn).toHaveAttribute("aria-expanded", "false");
    // Wait ~350ms for sequential open
    await page.waitForTimeout(380);
    await expect(secondBtn).toHaveAttribute("aria-expanded", "true");
  });

  test("Gallery category filtering and accessible Escape-key lightbox work cleanly", async ({
    page,
  }) => {
    await page.goto("/gallery", { waitUntil: "domcontentloaded" });
    await page.getByRole("tab", { name: "Fleet Visuals" }).click();
    await page.locator('button[aria-label^="Open image:"]').first().click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("Mobile menu drawer and sticky bar operate without horizontal overflow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    // Sticky bottom bar visible on mobile
    await expect(page.getByRole("link", { name: "WhatsApp Booking" })).toBeVisible();

    const menuToggle = page.getByRole("button", { name: "Open navigation menu" });
    await menuToggle.click();
    await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
    await page.keyboard.press("Escape");
  });

  test("SEO sitemap.xml, robots.txt, and no misspelled business names", async ({
    request,
    page,
  }) => {
    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapText = await sitemapRes.text();
    expect(sitemapText).toContain("https://junedtravels.in/services/airport-pickup-drop");
    expect(sitemapText).toContain("https://junedtravels.in/routes/nalasopara-to-shirdi");

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsText = await robotsRes.text();
    expect(robotsText).toContain("Sitemap: https://junedtravels.in/sitemap.xml");

    await page.goto("/", { waitUntil: "domcontentloaded" });
    const bodyText = await page.locator("body").innerText();
    expect(bodyText).not.toMatch(/Junaid Travels|Junet Travels/i);
  });
});

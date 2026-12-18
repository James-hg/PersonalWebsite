const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({ baseURL: "http://127.0.0.1:3123" });
        const errors = [];
        const axe = require.resolve("axe-core/axe.min.js");
        page.on("pageerror", (error) => errors.push(error.message));
        await page.route("**/api/activity", (r) => r.fulfill({ json: { dates: [], recent: [] } }));
        for (const width of [320, 390, 768, 1440]) {
            await page.setViewportSize({ width, height: 900 });
            await page.goto("/");
            await page.locator(".computer").click();
            await page.getByRole("button", { name: "Neovim", exact: true }).click();
            await page.keyboard.press("v");
            await page.waitForSelector("html.keys-only");
            const before = page.url();
            await page.mouse.click(30, 30);
            assert.equal(page.url(), before);
            assert.equal(await page.locator("html").evaluate((el) => getComputedStyle(el).cursor), "none");
            await page.keyboard.press("Space");
            await page.keyboard.press("e");
            await page.locator(".files").waitFor();
            await page.keyboard.press("j");
            await page.keyboard.press("Enter");
            await page.waitForSelector("#work .filters button:focus");
            await page.keyboard.press("j");
            assert.equal(await page.locator(":focus").innerText(), "Apps");
            await page.keyboard.press("Space");
            await page.keyboard.press("s");
            await page.keyboard.press("f");
            await page.locator("dialog input").fill("quizzz");
            await page.keyboard.press("Enter");
            await page.waitForURL("**/quizzz");
            await page.keyboard.press("Shift+Tab");
            await page.waitForURL("http://127.0.0.1:3123/");
            await page.keyboard.press("Escape");
            await page.waitForSelector("html:not(.keys-only)");
            await page.getByRole("button", { name: "Hackathons" }).click();
            assert.equal(await page.locator("#work .project").count(), 3);
            await page.getByRole("button", { name: "Preview Pathfinder" }).click();
            await page.getByRole("dialog").waitFor();
            await page.keyboard.press("Escape");
            const toggle = page.getByRole("button", { name: "Toggle dark mode" });
            const beforeTheme = await toggle.getAttribute("aria-pressed");
            await toggle
                .locator(beforeTheme === "true" ? ".day" : ".night")
                .click({ position: { x: 26, y: 22 } });
            await page.waitForFunction(
                (old) =>
                    document.querySelector(".skySwitch").getAttribute("aria-pressed") !== old &&
                    !document.documentElement.classList.contains("sky-change"),
                beforeTheme,
            );
            const sun = await toggle.locator(".day").boundingBox();
            const moon = await toggle.locator(".night").boundingBox();
            assert.equal(sun.x < moon.x, beforeTheme === "true");
            assert.equal(sun.y < moon.y, beforeTheme === "true");
            await page.keyboard.press("v");
            await page.waitForSelector("html.keys-only");
            await page.keyboard.press("Escape");
            await page.waitForSelector("html:not(.keys-only)");
            assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
            await page.addScriptTag({ path: axe });
            const violations = await page.evaluate(async () =>
                (await window.axe.run()).violations.map((v) => ({
                    id: v.id,
                    impact: v.impact,
                    count: v.nodes.length,
                })),
            );
            console.log(width, violations);
            assert(!violations.some((v) => v.impact === "critical" || v.id === "label-content-name-mismatch"));
            const bytes = await page.evaluate(() =>
                performance.getEntriesByType("resource").reduce((total, r) => total + r.transferSize, 0),
            );
            console.log("Transferred resources", bytes);
            await page.screenshot({ path: "home-" + width + ".png", fullPage: true });
        }
        assert.deepEqual(errors, []);
    } finally {
        await browser.close();
    }
})().catch((e) => {
    console.error(e);
    process.exitCode = 1;
});

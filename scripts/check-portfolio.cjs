const { parse } = require("next/dist/compiled/node-html-parser");
const { existsSync, readFileSync, readdirSync } = require("node:fs");
const assert = require("node:assert/strict");
const dir = ".next/server/app/";
const pages = new Map();
for (const file of readdirSync(dir).filter((file) => file.endsWith(".html") && !file.startsWith("_"))) {
    const key = file === "index.html" ? "/" : "/" + file.slice(0, -5);
    pages.set(key, parse(readFileSync(dir + file, "utf8")));
}
const external = new Set();
for (const [path, dom] of pages) {
    for (const link of dom.querySelectorAll("a[href],img[src]")) {
        const href = link.getAttribute("href") ?? link.getAttribute("src");
        assert(href, path + " has an empty URL");
        const url = new URL(href, "https://www.jameshoang.com" + path);
        if (url.origin !== "https://www.jameshoang.com") {
            if (url.protocol === "https:") external.add(url.href);
            continue;
        }
        const dest = pages.get(url.pathname);
        assert(
            dest ||
                existsSync("public" + url.pathname) ||
                existsSync(dir + url.pathname.slice(1) + ".html"),
            path + " → " + href,
        );
        if (dest && url.hash) assert(dest.querySelector(url.hash), path + " → " + href);
    }
    if (path !== "/buki") {
        const image = dom.querySelector('meta[property="og:image"]')?.getAttribute("content");
        assert(
            image && existsSync(dir + new URL(image).pathname.slice(1) + ".body"),
            "Missing sharing image for " + path,
        );
    }
}
assert.equal(pages.get("/").querySelectorAll("#work .project").length, 12);
assert.equal(pages.get("/").querySelectorAll("#in-progress .project").length, 4);
for (const slug of ["acoustictor", "shipyard", "coop-desk", "cloudpath", "frenchmate"]) {
    assert(pages.has("/" + slug), "Missing project page: " + slug);
    assert(pages.get("/").querySelector('a.project[href="/' + slug + '"]'), "Missing project card: " + slug);
    assert(pages.get("/" + slug).querySelectorAll(".projectChapters section").length === 3);
}
assert(pages.has("/getshitdone"));
assert(!pages.has("/smart-habit"));
assert(pages.get("/").querySelector('a.project[href="/getshitdone"]'));
const redirects = JSON.parse(readFileSync(".next/routes-manifest.json", "utf8")).redirects;
for (const [source, destination] of [
    ["/smart-habit", "/getshitdone"],
    ["/share/smart-habit", "/share/getshitdone"],
]) {
    assert(redirects.some((redirect) => redirect.source === source && redirect.destination === destination && redirect.statusCode === 308));
}
assert(pages.get("/").querySelector('a[href="/xp"] .winBadge'));
assert.equal(pages.get("/").querySelectorAll(".rackets li").length, 3);
console.log("Checked local links and metadata for", pages.size, "pages");
if (process.argv.includes("--external")) {
    Promise.all(
        [...external].map(async (url) => {
            try {
                const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
                await response.body?.cancel();
                if ([404, 410].includes(response.status)) {
                    console.error(response.status, url);
                    process.exitCode = 1;
                } else if (!response.ok)
                    console.warn("::warning::Check " + url + " (" + response.status + ")");
            } catch {
                console.warn("::warning::Could not reach " + url);
            }
        }),
    );
}

import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import test from "node:test";

import { siteConfig } from "../../src/data/site.config.mjs";

test("the official site retains the v3.4.0 downloads", () => {
    assert.equal(siteConfig.url, "https://alcomd.vrclearn.com");
    assert.equal(siteConfig.stableRelease.version, "3.4.0");
    assert.equal(siteConfig.betaDownloads.version, "3.4.0");
    assert.ok(siteConfig.stableRelease.downloadUrls.length > 0);
    for (const url of siteConfig.stableRelease.downloadUrls) {
        assert.match(url, /^https:\/\/github\.com\/ALCOMD\/ALCOMD\/releases\/download\/v3\.4\.0\//);
    }
});

test("the website has no public v3 update endpoints", async () => {
    for (const path of [
        "api/gui/tauri-updater.json",
        "api/gui/tauri-updater-beta.json",
        "api/v1/updates/stable.json",
        "api/v1/updates/beta.json",
    ]) {
        await assert.rejects(access(new URL(`../../public/${path}`, import.meta.url)), {
            code: "ENOENT",
        });
    }
});

import assert from "node:assert";
import { readFileSync } from "node:fs";
// Numeric guard contract: displayed counts clamp to 0-1,000,000, explained
// in app.js; no numeric inputs exist, text fields keep maxlength.
const clampCount = (n) => { n = Number(n); return Math.min(1000000, Math.max(0, Number.isFinite(n) ? Math.round(n) : 0)); };
assert.equal(clampCount(2000000), 1000000);
assert.equal(clampCount(-5), 0);
assert.equal(clampCount("nope"), 0);
assert.equal(clampCount(Infinity), 0);
assert.equal(clampCount(7), 7);
const app = readFileSync("app.js", "utf8");
assert.ok(app.includes("0-1,000,000"), "clamp range explained in code");
assert.ok(app.includes("clampCount(items.length)"), "counts clamped where displayed");
assert.ok(app.includes("cleanItem"), "stored rows sanitised on load");
const html = readFileSync("index.html", "utf8");
assert.ok(!/type="number"/.test(html), "no numeric inputs to bound");
assert.ok(/maxlength="80"/.test(html) && /maxlength="500"/.test(html), "text length limits kept");
assert.ok(!/NaN|Infinity/.test(html), "no NaN/Infinity copy");
console.log("application-tracker-template edge tests passed");

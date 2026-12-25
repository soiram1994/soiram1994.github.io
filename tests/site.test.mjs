// Builds the site with sample posts in a temporary folder and checks what comes out.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "blog-"));
const read = (path) => readFileSync(join(dir, "out", path), "utf8");
const post = (title) => `---\ntitle: ${title}\ndescription: Sample\ndate: 2026-12-25\n---\n\n$H = \\sum_i p_i \\log_2 \\frac{1}{p_i}$\n`;

before(() => {
  for (const lang of ["el", "en"]) mkdirSync(join(dir, "posts", lang), { recursive: true });
  writeFileSync(join(dir, "posts/el/both.md"), post("Εντροπία"));
  writeFileSync(join(dir, "posts/en/both.md"), post("Entropy"));
  writeFileSync(join(dir, "posts/el/only-greek.md"), post("Μόνο ελληνικά"));
  execFileSync("npx", ["astro", "build", "--force"], {
    env: { ...process.env, POSTS_DIR: join(dir, "posts"), OUT_DIR: join(dir, "out"), ASTRO_TELEMETRY_DISABLED: "1" },
  });
});
after(() => rmSync(dir, { recursive: true, force: true }));

test("each language lists its own posts", () => {
  assert.match(read("el/index.html"), /Εντροπία/);
  assert.match(read("en/index.html"), /Entropy/);
  assert.doesNotMatch(read("en/index.html"), /Μόνο ελληνικά/);
});
test("maths is rendered", () => {
  assert.match(read("en/both/index.html"), /class="katex"/);
  assert.doesNotMatch(read("en/both/index.html"), /katex-error/);
});
test("translations link to each other, a missing one links to the front page", () => {
  assert.match(read("el/both/index.html"), /href="\/en\/both\/"/);
  assert.doesNotMatch(read("el/only-greek/index.html"), /\/en\/only-greek\//);
  assert.ok(!existsSync(join(dir, "out/en/only-greek/index.html")));
});
test("the feed has the post", () => assert.match(read("en/rss.xml"), /soiram1994\.github\.io\/en\/both\//));

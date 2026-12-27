import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "../..");
const read = (p) => readFileSync(join(root, p), "utf8");
const css = read("src/styles/shop.css").replace(/\/\*[\s\S]*?\*\//g, "");

/** Every selector list in the sheet, at rules opened up. */
function selectors(text) {
  return [...text.matchAll(/([^{}]+)\{/g)].map((m) => m[1].trim()).filter((s) => s && !s.startsWith("@"));
}

test("shop.css only styles .hb-shop or its own parts", () => {
  const own = /^\.hb-(pegs|hang|price|qty|levels|specs|band|title|heading)/;
  for (const list of selectors(css)) {
    // Brackets can hold brackets, so take them off from the inside out.
    let bare = list;
    while (/\([^()]*\)/.test(bare)) bare = bare.replace(/\([^()]*\)/g, "");
    const parts = bare.split(",").map((s) => s.trim()).filter(Boolean);
    for (const s of parts) assert.ok(/\.hb-shop/.test(s) || own.test(s), `not scoped: ${s}`);
  }
});

test("the base sheet does not know about shop mode", () => {
  assert.ok(!/hb-shop|Thrash/.test(read("src/styles/hackbuild.css")));
  assert.ok(!/hb-shop|Thrash/.test(read("src/styles/tokens.css")));
});

test("the paid font is named, never shipped", () => {
  const files = execFileSync("git", ["ls-files"], { cwd: root, encoding: "utf8" });
  assert.ok(!/thrash[^/]*\.(woff2?|ttf|otf)$/im.test(files));
  assert.ok(!/@font-face[^}]*Thrash/.test(css));
});

test("the link color does not reach a hang tag's name", () => {
  // .hb-shop a:not([class]) weighs 0,2,1, so the name rule needs both classes and has to come later.
  const link = css.indexOf(".hb-shop a:not([class])"), name = css.indexOf(".hb-shop .hb-hang-name a{");
  assert.ok(link >= 0 && name > link);
});

test("a ghost button is ink on paper, and never keeps the card fill or shadow", () => {
  const rule = /\.hb-shop \.hb-btn\.hb-btn-ghost\{([^}]*)\}/.exec(css)?.[1] ?? "";
  for (const want of ["background:transparent", "box-shadow:none", "color:var(--hb-ink)"]) assert.ok(rule.includes(want), want);
});

test("text on a paper card keeps its own color on the ink band", () => {
  const rule = /\.hb-shop \.hb-band :is\(\.hb-soft[^{]*\{ color:var\(--hb-paper-dim\) \}/.exec(css)?.[0] ?? "";
  for (const paper of [".hb-panel", ".hb-card", ".hb-media-card", ".hb-hang", ".hb-plaque"]) assert.ok(rule.includes(paper), paper);
});

test("footer links are paper, not the link pink", () => {
  const link = css.indexOf(".hb-shop a:not([class])"), foot = css.indexOf(".hb-shop .hb-footer-col a{");
  assert.ok(foot > link);
  assert.match(css.slice(foot, css.indexOf("}", foot)), /color:var\(--hb-paper\)/);
});

test("the track that is playing is ink on pink", () => {
  assert.match(css, /\.hb-shop \.hb-track\.is-on,[^{]*\{ color:var\(--hb-ink\) \}/);
});

test("what is in the nav's action slot stays in the bar at every width", () => {
  assert.match(read("src/components/HbNav.vue"), /v-if="\$slots\.action" class="hb-nav-action"/);
  assert.match(read("src/components/HbNav.vue"), /class="hb-nav" v-bind="\$attrs"/);
  const base = read("src/styles/hackbuild.css");
  assert.ok(!/\.hb-nav-action\{[^}]*display:none/.test(base));
});

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  NAV_ITEMS,
  PROJECT_CATEGORY_TABS,
  SKILL_CATEGORY_TABS,
} from "../constants/navigation.ts";
import {
  formatCategoryLabel,
  formatDateRange,
  getSafeExternalUrl,
} from "../utils/formatters.ts";

describe("Frontend Utilities & Constants", () => {
  it("getSafeExternalUrl allows http/https and blocks dangerous protocols", () => {
    assert.equal(
      getSafeExternalUrl("https://example.com/demo"),
      "https://example.com/demo"
    );
    assert.equal(
      getSafeExternalUrl("http://localhost:3000"),
      "http://localhost:3000/"
    );
    assert.equal(getSafeExternalUrl("javascript:alert(1)"), undefined);
    assert.equal(getSafeExternalUrl("data:text/html,<script>"), undefined);
    assert.equal(getSafeExternalUrl("ftp://example.com/file"), undefined);
    assert.equal(getSafeExternalUrl("not-a-url"), undefined);
    assert.equal(getSafeExternalUrl(""), undefined);
  });

  it("formatCategoryLabel maps known categories and falls back cleanly", () => {
    assert.equal(formatCategoryLabel("fullstack"), "Full Stack");
    assert.equal(formatCategoryLabel("nextjs"), "Next.js");
    assert.equal(formatCategoryLabel("mern"), "MERN Stack");
    assert.equal(formatCategoryLabel("custom"), "custom");
  });

  it("formatDateRange formats current and completed roles", () => {
    const current = formatDateRange("2023-03-01", null, true);
    assert.match(current, /2023 — Present$/);

    const past = formatDateRange("2020-06-01", "2023-02-01", false);
    assert.match(past, /2020 — .*2023/);
  });

  it("Navigation and category constants use clean App Router paths without hashes", () => {
    assert.deepEqual(
      NAV_ITEMS.map((item) => item.href),
      [
        "/",
        "/about",
        "/skills",
        "/projects",
        "/experience",
        "/services",
        "/contact",
      ]
    );
    assert.ok(PROJECT_CATEGORY_TABS.some((t) => t.value === "all"));
    assert.ok(SKILL_CATEGORY_TABS.some((t) => t.value === "frontend"));
  });
});

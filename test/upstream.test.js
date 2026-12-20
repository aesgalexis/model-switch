import test from "node:test";
import assert from "node:assert/strict";
import { buildUpstreamUrl } from "../src/upstream.js";

test("preserves the Codex backend base path", () => {
  const url = buildUpstreamUrl(
    "https://chatgpt.com/backend-api/codex",
    "/responses",
  );

  assert.equal(
    url.toString(),
    "https://chatgpt.com/backend-api/codex/responses",
  );
});

test("preserves request query parameters", () => {
  const url = buildUpstreamUrl(
    "https://chatgpt.com/backend-api/codex",
    "/v1/responses?foo=bar",
  );

  assert.equal(
    url.toString(),
    "https://chatgpt.com/backend-api/codex/v1/responses?foo=bar",
  );
});

test("never interprets a path segment as a new upstream origin", () => {
  for (const request of ["/https://example.invalid/collect", "/http:example.invalid", "/https:%2f%2fexample.invalid/collect"]) {
    const url = buildUpstreamUrl("https://chatgpt.com/backend-api/codex", request);
    assert.equal(url.origin, "https://chatgpt.com");
    assert.ok(url.pathname.startsWith("/backend-api/codex/"));
  }
});

test("supports a custom loopback upstream without allowing an origin escape", () => {
  const url = buildUpstreamUrl("http://127.0.0.1:8123/api", "/https://example.invalid/path?foo=bar");
  assert.equal(url.origin, "http://127.0.0.1:8123");
  assert.equal(url.pathname, "/api/https://example.invalid/path");
  assert.equal(url.search, "?foo=bar");
});

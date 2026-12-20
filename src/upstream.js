export function buildUpstreamUrl(upstreamBase, requestUrl = "/") {
  const base = new URL(upstreamBase.endsWith("/") ? upstreamBase : `${upstreamBase}/`);
  const incoming = new URL(requestUrl, "http://codex-switch.local");
  const relativePath = incoming.pathname.replace(/^\/+/, "");
  // Treat the incoming pathname as data, never as an absolute URL.
  const target = new URL(base);
  target.pathname = `${base.pathname}${relativePath}`;
  target.search = incoming.search;
  return target;
}

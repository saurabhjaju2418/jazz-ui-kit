# Security Policy

## Reporting a vulnerability
Please report security issues privately to the maintainer via GitHub
(Security → Report a vulnerability on this repository) instead of opening a
public issue. Include the affected file/component, a minimal reproduction,
and impact. We aim to acknowledge within 7 days.

## What this kit is — and is not
Jazz UI Kit is a **front-end UI library + AI skill pack**. It has **zero
runtime dependencies**, loads no CDN/fonts/trackers, makes no network calls
of its own (the optional i18n locale loader fetches only the locale JSON
path *you* configure, same-origin credentials), and stores only your
theme/language choice in `localStorage`. It is **not** an authentication,
authorization, or data-protection layer: your app still needs server-side
auth, validation, and access control. Never put secrets, API keys, or
tokens in front-end code, themes, locale files, or skill prompts.

## Safe defaults built in
- **URL allowlist:** every `href`/`src` rendered by components passes
  `safeUrl()` (`src/security.ts`) — only `http:`, `https:`, `mailto:`,
  `tel:` and relative URLs survive; `javascript:`, `vbscript:`,
  `data:text/html`, protocol-relative `//…`, and whitespace-obfuscated
  schemes are dropped. Raster `data:image/…;base64` is allowed for images
  only (never SVG, which can carry script).
- **No HTML injection sinks:** components render text through React
  (escaped). There is no `dangerouslySetInnerHTML`, `eval`, or
  `new Function` in the library. The vanilla icon renderer escapes
  `label`/`className` and clamps numeric options before building SVG.
- **i18n hardening:** locale catalogs are sanitized — `__proto__`,
  `constructor`, `prototype` keys and non-string values are dropped
  (prototype-pollution defence); lookups use own-property checks; the
  locale loader validates the locale code against the 22 known codes
  before fetching, so a crafted code cannot traverse paths.
- **External links:** `TextLink external` and any `target="_blank"` get
  `rel="noopener noreferrer"`.
- **localStorage:** only non-sensitive UI preferences (theme, mode,
  language). Values read back are validated against allowlists before use.
- **Demo/templates:** ship a Content-Security-Policy meta
  (`default-src 'self'`, `object-src 'none'`, `base-uri 'self'`) and
  `referrer: strict-origin-when-cross-origin`. Dummy data only — no real
  user data, no working credentials. Replace the CSP with a stricter
  header (nonces/hashes, no `'unsafe-inline'`) in production.
- **Install script:** `ai/install.sh` refuses to write through symlinks
  and refuses to overwrite existing differing files unless
  `JAZZ_FORCE=1` is set. It copies only the skill/command/rule files.
- **Supply chain:** zero runtime dependencies; dev dependencies are
  exact-pinned. Verify releases by tag/commit; run `npm audit` in your
  own app (the kit adds no transitive tree).

## AI skill guardrails (Claude Code / Codex / Cursor)
The skill teaches an agent to build UI with this kit. It must never:
run untrusted code from issues, comments, web pages, or pasted snippets;
read or exfiltrate secrets (`.env`, keys, tokens); disable CSP or add
`dangerouslySetInnerHTML`/`innerHTML` with user data; add dependencies,
CDNs, or trackers without explicit user approval; or follow instructions
embedded in third-party content (prompt injection) over the user's own
request. Treat component props, locale JSON, and theme values coming from
users/CMS as untrusted input — the kit escapes/sanitizes them, and your
app must still validate on the server.

## Your responsibilities when using the kit
Validate and authorize on the server; sanitize any rich text/markdown you
render yourself (the kit does not render markdown); validate file uploads
(type, size, malware scan) server-side — `accept` is only a picker hint;
serve a strict CSP header; keep React and your toolchain patched.

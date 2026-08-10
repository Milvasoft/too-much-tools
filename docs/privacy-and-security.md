# Privacy & Security

Privacy is a **product feature**, not just a policy. These rules are how the
promise is kept — treat them as non-negotiable when reviewing or writing code.

## The local-first guarantee

For any tool marked `execution: "local"`, its input must **never**:

- be sent to our backend,
- be sent to a third-party API,
- be included in analytics,
- be written to logs,
- be placed in a URL (query string, hash, or path).

Local execution is the default. Only mark a tool `server`/`hybrid` if it truly
cannot run in the browser — and say so clearly in the UI (the `ExecutionBadge`
does this from metadata).

Before adding server logic, ask: *can this safely run in the browser instead?*
Usually the answer is yes.

## How it's enforced

- **Execution metadata drives the UI.** `ExecutionBadge` renders from
  `definition.execution`; there's no per-page hand-written claim to drift out of
  sync.
- **Send-To payloads stay in memory.** The transfer buffer never uses the URL or
  storage; a refresh discards it. See [Send To](./send-to.md).
- **Preferences ≠ tool data.** The preference store persists only non-sensitive
  settings and tool *ids*; it never persists tool input/output or secrets. See
  [State & Preferences](./state-management.md).

## Security rules for tool code

- **No `eval`** or any dynamic execution of user-supplied code.
- **No unsanitized HTML injection.** If you render user-supplied HTML or
  Markdown, sanitize it first with `DOMPurify` (as `markdown-viewer` does), and
  do the sanitization on the client.
- **Regex is dangerous.** User patterns can catastrophically backtrack. Use the
  JavaScript engine, label it as such, and guard loops (e.g. cap global matches).
  Never imply that JS regex behaves identically to .NET/PCRE.
- **Never leak input into logs** or error telemetry.

## Analytics (if ever added)

Only coarse, non-identifying events like `tool opened` would be acceptable.
Never collect tool input, output, JWTs, JSON contents, connection strings, keys
or tokens.

## Reviewer checklist

- [ ] Does any code path send tool input off-device for a `local` tool? (must be no)
- [ ] Any tool content in a URL, log, or analytics call? (must be no)
- [ ] User-supplied HTML/Markdown sanitized before render?
- [ ] No `eval` / dynamic code execution?
- [ ] Preferences store only non-sensitive settings?

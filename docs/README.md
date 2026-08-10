# Too Much Tools — Documentation

Developer documentation for contributing to and self-hosting **Too Much Tools**,
a privacy-first, local-first collection of developer utilities.

If you just want to add a tool, jump straight to
[Creating a Tool](./creating-a-tool.md).

## Contents

### Getting started

- [Getting Started](./getting-started.md) — prerequisites, install, scripts, project layout.
- [Architecture](./architecture.md) — how the app is put together and why.

### Building tools

- [Creating a Tool](./creating-a-tool.md) — step-by-step guide (and the generator).
- [Tool SDK Reference](./tool-sdk-reference.md) — `ToolDefinition`, `ToolDataType`, execution modes, categories.
- [Send To & Tool Chaining](./send-to.md) — how compatible tools are computed and wired.
- [Web Workers](./web-workers.md) — offloading heavy work off the main thread.

### The platform

- [Design System](./design-system.md) — theme tokens, components, styling rules.
- [State & Preferences](./state-management.md) — the local preference store and transfer buffer.
- [Privacy & Security](./privacy-and-security.md) — the guarantees the product makes and how they're enforced.
- [Testing](./testing.md) — conventions and what to test.

### Operating

- [Self-Hosting](./self-hosting.md) — Docker and configuration.
- [Roadmap](./roadmap.md) — what's built and what's next.

## Core principles (read these first)

1. **Local by default.** If a tool can run in the browser, it must. Tool input
   never touches a backend, a third party, analytics, logs, or a URL.
2. **Logic is pure and separate from UI.** Transformation logic lives in
   `logic.ts` as pure functions; components only do state and rendering.
3. **Tools don't know about each other.** Navigation and compatibility flow
   through the registry and the type system.
4. **Small footprint.** Question every dependency and every abstraction — will it
   still make sense at 100+ tools?

See the root [CONTRIBUTING.md](../CONTRIBUTING.md) for the short version and the
pull-request checklist.

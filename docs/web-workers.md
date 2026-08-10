# Web Workers

Some tools receive large inputs — big JSON, large text diffs, CSV files, image
work, expensive regex. Running those on the main thread freezes the UI. The
`lib/worker` helpers let a tool offload its **pure logic** to a dedicated Web
Worker.

**Rule of thumb:** only use a worker when the input can be large. Spinning up a
worker for a few bytes is wasteful — keep tiny transforms on the main thread.

## The helpers

[`src/lib/worker/workerClient.ts`](../src/lib/worker/workerClient.ts) provides:

- `WorkerClient<Req, Res>` — a request/response wrapper around a `Worker` with
  promise-based `call()` and `terminate()`.
- `handleWorkerMessages<Req, Res>(handler)` — used **inside** the worker module
  to implement the message protocol.

## Wiring a worker into a tool

### 1. `worker.ts` — runs the pure logic off-thread

```ts
import { handleWorkerMessages } from "@/lib/worker/workerClient";
import { diffText, type DiffRequest, type DiffResult } from "./logic";

handleWorkerMessages<DiffRequest, DiffResult>((req) =>
  diffText(req.a, req.b, req.options),
);
```

The worker imports the same `logic.ts` the component uses — one implementation,
tested once.

### 2. In the component — call it above a threshold, with a fallback

```tsx
const WORKER_THRESHOLD = 40_000; // chars

const clientRef = useRef<WorkerClient<DiffRequest, DiffResult> | null>(null);
useEffect(() => () => clientRef.current?.terminate(), []); // clean up on unmount

useEffect(() => {
  const heavy = a.length + b.length > WORKER_THRESHOLD;
  if (heavy) {
    if (!clientRef.current) {
      const worker = new Worker(new URL("./worker.ts", import.meta.url));
      clientRef.current = new WorkerClient(worker);
    }
    clientRef.current
      .call({ a, b, options })
      .then(setResult)
      .catch(() => setResult(diffText(a, b, options))); // main-thread fallback
  } else {
    setResult(diffText(a, b, options)); // small input: just do it inline
  }
}, [a, b, options]);
```

`new Worker(new URL("./worker.ts", import.meta.url))` is the syntax Next.js
recognizes to bundle the worker. Always provide a main-thread fallback in case
worker creation fails.

## Reference implementation

See `src/tools/text-compare/` — it uses a worker for large diffs, falls back to
the main thread, and shares `logic.ts` between both paths.

## Why this shape

Because `logic.ts` is pure, it can run in three places unchanged: the component
(small inputs), a worker (large inputs), and unit tests. That's the payoff of
keeping logic out of React.

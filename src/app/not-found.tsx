import { AppLink as Link } from "@/components/util/AppLink";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md py-20 text-center">
      <p className="text-sm font-semibold text-accent">404</p>
      <h1 className="mt-2 text-xl font-semibold text-foreground">Tool not found</h1>
      <p className="mt-2 text-sm text-foreground-muted">
        That tool doesn’t exist (yet). Try searching from the homepage.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex h-9 items-center rounded-md border border-border bg-surface px-4 text-sm font-medium text-foreground hover:bg-surface-secondary"
      >
        Back to all tools
      </Link>
    </div>
  );
}

"use client"

export default function Error({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <main className="mx-auto flex min-h-svh max-w-lg flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="font-heading text-2xl font-semibold">
        Something went wrong
      </h1>
      <p className="text-muted-foreground text-sm">
        Please try again. If the problem continues, refresh the page.
      </p>
      <button
        className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-10 items-center justify-center rounded-md px-4 text-sm font-medium transition-colors"
        type="button"
        onClick={reset}
      >
        Try again
      </button>
    </main>
  )
}

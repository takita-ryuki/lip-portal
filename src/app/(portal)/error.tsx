"use client"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <h2 className="mb-2 text-2xl font-bold">エラーが発生しました</h2>
      <p className="mb-6 text-muted-foreground">
        {error.message || "予期しないエラーが発生しました"}
      </p>
      <button
        onClick={reset}
        className="rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        もう一度試す
      </button>
    </div>
  )
}

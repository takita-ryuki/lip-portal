import Link from "next/link"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center text-center">
      <h1 className="mb-2 text-6xl font-bold text-primary">404</h1>
      <h2 className="mb-2 text-xl font-medium">ページが見つかりません</h2>
      <p className="mb-6 text-muted-foreground">
        お探しのページは存在しないか、移動した可能性があります
      </p>
      <Link
        href="/dashboard"
        className="rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        ダッシュボードに戻る
      </Link>
    </div>
  )
}

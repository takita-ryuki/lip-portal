import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { History, Sparkles } from "lucide-react";
import Link from "next/link";
import { getContents } from "@/lib/db/queries/contents";
import { HistoryFilters } from "./history-filters";

const channelLabels: Record<string, string> = {
  x_post: "X投稿",
  note_short: "Note（短め）",
  note_long: "Note（しっかり）",
};

const statusLabels: Record<string, string> = {
  draft: "下書き",
  edited: "編集済み",
  copied: "コピー済み",
  published: "公開済み",
  archived: "アーカイブ",
};

export default async function HistoryPage({
  searchParams,
}: {
  searchParams: Promise<{ channel?: string; search?: string; page?: string }>;
}) {
  const params = await searchParams;
  const channel = params.channel as "x_post" | "note_short" | "note_long" | undefined;
  const search = params.search;
  const page = parseInt(params.page || "1", 10);
  const limit = 20;

  const contents = await getContents({
    channel,
    search,
    limit,
    offset: (page - 1) * limit,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">履歴</h1>
        <p className="text-muted-foreground">生成したコンテンツの一覧</p>
      </div>

      {/* フィルター */}
      <HistoryFilters currentChannel={channel} currentSearch={search} />

      {/* コンテンツ一覧 */}
      {contents.length === 0 ? (
        <Card>
          <CardContent>
            <div className="flex flex-col items-center justify-center py-12 text-center">
              {search || channel ? (
                <>
                  <History className="mb-4 h-12 w-12 text-muted-foreground/50" />
                  <h3 className="text-lg font-medium">
                    該当するコンテンツがありません
                  </h3>
                  <p className="mb-4 text-sm text-muted-foreground">
                    検索条件を変更してみてください
                  </p>
                </>
              ) : (
                <>
                  <Sparkles className="mb-4 h-12 w-12 text-muted-foreground/50" />
                  <h3 className="text-lg font-medium">
                    まだコンテンツがありません
                  </h3>
                  <p className="mb-4 text-sm text-muted-foreground">
                    コンテンツを生成すると、ここに表示されます
                  </p>
                  <Link
                    href="/content"
                    className="inline-flex items-center rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    新規生成
                  </Link>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {contents.map((content) => (
            <Link
              key={content.id}
              href={`/content/${content.id}`}
              className="block rounded-lg border bg-card p-4 transition-colors hover:bg-muted/50"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary">
                      {channelLabels[content.channel]}
                    </Badge>
                    <Badge variant="outline">
                      {statusLabels[content.status]}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {content.characterCount?.toLocaleString()}文字
                    </span>
                  </div>
                  <h3 className="mt-2 font-medium">{content.theme}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                    {content.body.slice(0, 120)}
                  </p>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {new Date(content.createdAt).toLocaleDateString("ja-JP", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>
            </Link>
          ))}

          {/* ページネーション */}
          {contents.length === limit && (
            <div className="flex justify-center gap-2 pt-4">
              {page > 1 && (
                <Link
                  href={{
                    pathname: "/content/history",
                    query: {
                      ...(channel && { channel }),
                      ...(search && { search }),
                      page: page - 1,
                    },
                  }}
                  className="rounded-lg border px-4 py-2 text-sm hover:bg-muted"
                >
                  前のページ
                </Link>
              )}
              <Link
                href={{
                  pathname: "/content/history",
                  query: {
                    ...(channel && { channel }),
                    ...(search && { search }),
                    page: page + 1,
                  },
                }}
                className="rounded-lg border px-4 py-2 text-sm hover:bg-muted"
              >
                次のページ
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

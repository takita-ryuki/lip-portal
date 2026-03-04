import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, FileText, TrendingUp, History } from "lucide-react";
import Link from "next/link";
import { getContentStats, getRecentContents } from "@/lib/db/queries/contents";

const channelLabels: Record<string, string> = {
  x_post: "X投稿",
  note_short: "Note（短め）",
  note_long: "Note（しっかり）",
};

export default async function DashboardPage() {
  const [stats, recentContents] = await Promise.all([
    getContentStats(),
    getRecentContents(5),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">ダッシュボード</h1>
        <p className="text-muted-foreground">コンテンツ生成の概要</p>
      </div>

      {/* 統計カード */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">今月の生成数</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.monthly}</div>
            <p className="text-xs text-muted-foreground">
              全{stats.total}件中
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">X投稿</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.xPosts}</div>
            <p className="text-xs text-muted-foreground">生成済みポスト</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Note記事</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.noteArticles}</div>
            <p className="text-xs text-muted-foreground">生成済み記事</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">コピー済み</CardTitle>
            <History className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.copied}</div>
            <p className="text-xs text-muted-foreground">投稿準備完了</p>
          </CardContent>
        </Card>
      </div>

      {/* 最近のコンテンツ */}
      <Card>
        <CardHeader>
          <CardTitle>最近の生成コンテンツ</CardTitle>
        </CardHeader>
        <CardContent>
          {recentContents.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Sparkles className="mb-4 h-12 w-12 text-muted-foreground/50" />
              <h3 className="text-lg font-medium">まだコンテンツがありません</h3>
              <p className="mb-4 text-sm text-muted-foreground">
                AIでX投稿やNote記事を生成してみましょう
              </p>
              <Link
                href="/content"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <Sparkles className="h-4 w-4" />
                新規生成
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentContents.map((content) => (
                <Link
                  key={content.id}
                  href={`/content/${content.id}`}
                  className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted/50"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {channelLabels[content.channel]}
                      </Badge>
                      <span className="truncate text-sm font-medium">
                        {content.theme}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs text-muted-foreground">
                      {content.body.slice(0, 80)}...
                    </p>
                  </div>
                  <span className="ml-4 shrink-0 text-xs text-muted-foreground">
                    {new Date(content.createdAt).toLocaleDateString("ja-JP")}
                  </span>
                </Link>
              ))}
              <div className="pt-2 text-center">
                <Link
                  href="/content/history"
                  className="text-sm text-primary hover:underline"
                >
                  すべての履歴を見る
                </Link>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

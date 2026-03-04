import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">設定</h1>
        <p className="text-muted-foreground">アプリの設定を管理します</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>プロフィール</CardTitle>
          <CardDescription>ユーザー情報の管理</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">名前</label>
            <input
              className="mt-1 w-full rounded-lg border border-input bg-background px-4 py-2 text-sm"
              defaultValue="瀧田隆希"
              readOnly
            />
          </div>
          <div>
            <label className="text-sm font-medium">メールアドレス</label>
            <input
              className="mt-1 w-full rounded-lg border border-input bg-background px-4 py-2 text-sm"
              defaultValue="takita@lip-inc.jp"
              readOnly
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>AI生成設定</CardTitle>
          <CardDescription>デフォルトの生成オプション</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">デフォルトチャネル</label>
            <select className="mt-1 w-full rounded-lg border border-input bg-background px-4 py-2 text-sm">
              <option value="x_post">X投稿</option>
              <option value="note_short">Note（短め）</option>
              <option value="note_long">Note（しっかり）</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium">ハッシュタグ</label>
            <select className="mt-1 w-full rounded-lg border border-input bg-background px-4 py-2 text-sm">
              <option value="true">自動で付ける</option>
              <option value="false">付けない</option>
            </select>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

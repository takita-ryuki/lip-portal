"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Markdown from "react-markdown";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

type Content = {
  id: string;
  channel: "x_post" | "note_short" | "note_long";
  status: "draft" | "edited" | "copied" | "published" | "archived";
  theme: string;
  title: string | null;
  body: string;
  bodyEdited: string | null;
  characterCount: number | null;
  createdAt: Date;
};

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

// X風プレビューコンポーネント
function XPreview({ body, createdAt }: { body: string; createdAt: Date }) {
  return (
    <div className="mx-auto max-w-[500px] rounded-xl border bg-background p-4">
      <div className="flex gap-3">
        {/* アバター */}
        <div className="h-10 w-10 shrink-0 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
          タキ
        </div>
        <div className="min-w-0 flex-1">
          {/* ヘッダー */}
          <div className="flex items-center gap-1 text-sm">
            <span className="font-bold">瀧田隆希｜LiP CEO</span>
            <span className="text-muted-foreground">@takita_lip</span>
            <span className="text-muted-foreground">·</span>
            <span className="text-muted-foreground">
              {new Date(createdAt).toLocaleDateString("ja-JP", {
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>
          {/* 本文 */}
          <div className="mt-1 whitespace-pre-wrap text-[15px] leading-relaxed">
            {body}
          </div>
          {/* アクションバー */}
          <div className="mt-3 flex justify-between text-muted-foreground">
            <span className="text-xs">💬 0</span>
            <span className="text-xs">🔁 0</span>
            <span className="text-xs">❤️ 0</span>
            <span className="text-xs">📊 0</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Note風プレビューコンポーネント
function NotePreview({ body }: { body: string }) {
  return (
    <div className="mx-auto max-w-[680px] rounded-xl border bg-background p-6 md:p-8">
      {/* Noteヘッダー */}
      <div className="mb-6 flex items-center gap-3 border-b pb-4">
        <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xs">
          タキ
        </div>
        <div>
          <p className="text-sm font-medium">瀧田隆希</p>
          <p className="text-xs text-muted-foreground">
            LiP CEO / キャリアアドバイザー
          </p>
        </div>
      </div>
      {/* 本文（Markdown） */}
      <article className="note-article">
        <Markdown>{body}</Markdown>
      </article>
    </div>
  );
}

export function ContentDetailClient({ content }: { content: Content }) {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [editedBody, setEditedBody] = useState(
    content.bodyEdited || content.body
  );

  const displayBody = isEditing ? editedBody : (content.bodyEdited || content.body);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(displayBody);
    await fetch(`/api/contents/${content.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "copied" }),
    });
    toast.success("クリップボードにコピーしました");
    router.refresh();
  };

  const handleSave = async () => {
    await fetch(`/api/contents/${content.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        bodyEdited: editedBody,
        status: "edited",
      }),
    });
    setIsEditing(false);
    toast.success("保存しました");
    router.refresh();
  };

  const isNote = content.channel !== "x_post";

  return (
    <div className="space-y-6">
      {/* ヘッダー */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">生成結果</h1>
          <p className="text-muted-foreground">{content.theme}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => router.push("/content")}>
            新規生成
          </Button>
          <Button variant="outline" onClick={() => router.push("/content/history")}>
            履歴
          </Button>
        </div>
      </div>

      {/* メタ情報 + アクション */}
      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">{channelLabels[content.channel]}</Badge>
          <Badge variant="outline">{statusLabels[content.status]}</Badge>
          <Badge variant="outline">
            {displayBody.length.toLocaleString()}文字
          </Badge>
          <Badge variant="outline">
            {new Date(content.createdAt).toLocaleDateString("ja-JP")}
          </Badge>
        </div>
        <div className="flex gap-2">
          {isEditing ? (
            <>
              <Button size="sm" onClick={handleSave}>
                保存
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setEditedBody(content.bodyEdited || content.body);
                  setIsEditing(false);
                }}
              >
                キャンセル
              </Button>
            </>
          ) : (
            <>
              <Button size="sm" variant="outline" onClick={() => setIsEditing(true)}>
                編集
              </Button>
              <Button size="sm" onClick={handleCopy}>
                コピー
              </Button>
            </>
          )}
        </div>
      </div>

      {/* タブ切り替え: プレビュー / テキスト / 編集 */}
      {isEditing ? (
        <Card>
          <CardHeader>
            <CardTitle>編集</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={editedBody}
              onChange={(e) => setEditedBody(e.target.value)}
              rows={content.channel === "x_post" ? 6 : 20}
              className="font-mono text-sm"
            />
            <p className="mt-2 text-xs text-muted-foreground">
              {editedBody.length.toLocaleString()}文字
            </p>
          </CardContent>
        </Card>
      ) : (
        <Tabs defaultValue="preview">
          <TabsList>
            <TabsTrigger value="preview">プレビュー</TabsTrigger>
            <TabsTrigger value="text">テキスト</TabsTrigger>
          </TabsList>
          <TabsContent value="preview" className="mt-4">
            {content.channel === "x_post" ? (
              <XPreview body={displayBody} createdAt={content.createdAt} />
            ) : (
              <NotePreview body={displayBody} />
            )}
          </TabsContent>
          <TabsContent value="text" className="mt-4">
            <Card>
              <CardContent className="pt-6">
                <div className="whitespace-pre-wrap text-sm leading-relaxed">
                  {displayBody}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}

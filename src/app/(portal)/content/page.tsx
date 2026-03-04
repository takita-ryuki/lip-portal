"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Channel = "x_post" | "note_short" | "note_long";

const channels = [
  {
    id: "x_post" as Channel,
    title: "X投稿",
    description: "140字以内のキャリアTips・気づき",
    emoji: "𝕏",
  },
  {
    id: "note_short" as Channel,
    title: "Note（短め）",
    description: "1,000〜2,000字のTips記事",
    emoji: "📝",
  },
  {
    id: "note_long" as Channel,
    title: "Note（しっかり）",
    description: "3,000〜5,000字のガイド記事",
    emoji: "📖",
  },
];

type GenerateState = "idle" | "generating" | "done" | "error";

export default function GeneratePage() {
  const router = useRouter();
  const [selectedChannel, setSelectedChannel] = useState<Channel | null>(null);
  const [theme, setTheme] = useState("");
  const [generatedText, setGeneratedText] = useState("");
  const [state, setState] = useState<GenerateState>("idle");
  const [contentId, setContentId] = useState<string | null>(null);
  const [stats, setStats] = useState<{
    characterCount: number;
    inputTokens: number;
    outputTokens: number;
    durationMs: number;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  const handleGenerate = useCallback(async () => {
    if (!selectedChannel || !theme.trim()) return;

    setState("generating");
    setGeneratedText("");
    setStats(null);
    setError(null);
    setContentId(null);

    try {
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ channel: selectedChannel, theme: theme.trim() }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "生成に失敗しました");
      }

      const reader = res.body?.getReader();
      if (!reader) throw new Error("ストリームの読み取りに失敗しました");

      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const data = JSON.parse(line.slice(6));

          if (data.type === "text") {
            setGeneratedText((prev) => prev + data.text);
            // 自動スクロール
            if (outputRef.current) {
              outputRef.current.scrollTop = outputRef.current.scrollHeight;
            }
          } else if (data.type === "done") {
            setState("done");
            setContentId(data.contentId);
            setStats({
              characterCount: data.characterCount,
              inputTokens: data.inputTokens,
              outputTokens: data.outputTokens,
              durationMs: data.durationMs,
            });
          } else if (data.type === "error") {
            throw new Error(data.error);
          }
        }
      }
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "生成に失敗しました");
    }
  }, [selectedChannel, theme]);

  const handleReset = () => {
    setState("idle");
    setGeneratedText("");
    setStats(null);
    setError(null);
    setContentId(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">新規生成</h1>
        <p className="text-muted-foreground">
          AIで瀧田トーンのコンテンツを生成します
        </p>
      </div>

      {/* チャネル選択 */}
      <div>
        <h2 className="mb-3 text-sm font-medium text-muted-foreground">
          チャネルを選択
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {channels.map((channel) => (
            <Card
              key={channel.id}
              className={cn(
                "cursor-pointer transition-all hover:border-primary",
                selectedChannel === channel.id &&
                  "border-primary bg-primary/5 ring-1 ring-primary"
              )}
              onClick={() => setSelectedChannel(channel.id)}
            >
              <CardHeader className="pb-3">
                <div className="text-3xl">{channel.emoji}</div>
                <CardTitle className="text-lg">{channel.title}</CardTitle>
                <CardDescription>{channel.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>

      {/* テーマ入力 */}
      <Card>
        <CardHeader>
          <CardTitle>テーマを入力</CardTitle>
          <CardDescription>
            書きたいテーマやキーワードを入力してください
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Textarea
              placeholder="例: SaaS営業からコンサルに転職するときの判断基準"
              rows={3}
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              disabled={state === "generating"}
            />
            <div className="flex items-center gap-3">
              <Button
                onClick={handleGenerate}
                disabled={
                  !selectedChannel || !theme.trim() || state === "generating"
                }
              >
                {state === "generating" ? (
                  <>
                    <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    生成中...
                  </>
                ) : (
                  "生成する"
                )}
              </Button>
              {(state === "done" || state === "error") && (
                <Button variant="outline" onClick={handleReset}>
                  リセット
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* エラー表示 */}
      {state === "error" && error && (
        <Card className="border-destructive">
          <CardContent className="pt-6">
            <p className="text-sm text-destructive">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* 生成結果 */}
      {(state === "generating" || state === "done") && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>生成結果</CardTitle>
              {state === "generating" && (
                <Badge variant="secondary">
                  <span className="mr-1.5 inline-block h-2 w-2 animate-pulse rounded-full bg-primary" />
                  生成中
                </Badge>
              )}
              {state === "done" && (
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
                  完了
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div
              ref={outputRef}
              className="max-h-[500px] overflow-y-auto rounded-lg border bg-muted/30 p-4"
            >
              <div className="whitespace-pre-wrap text-sm leading-relaxed">
                {generatedText || (
                  <span className="text-muted-foreground">
                    生成を開始しています...
                  </span>
                )}
                {state === "generating" && (
                  <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-foreground" />
                )}
              </div>
            </div>

            {/* 統計情報 */}
            {stats && (
              <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
                <span>{stats.characterCount.toLocaleString()}文字</span>
                <span>
                  入力: {stats.inputTokens.toLocaleString()} tokens
                </span>
                <span>
                  出力: {stats.outputTokens.toLocaleString()} tokens
                </span>
                <span>
                  {(stats.durationMs / 1000).toFixed(1)}秒
                </span>
              </div>
            )}

            {/* アクションボタン */}
            {state === "done" && contentId && (
              <div className="mt-4 flex gap-3">
                <Button
                  onClick={() => router.push(`/content/${contentId}`)}
                >
                  詳細を見る
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    navigator.clipboard.writeText(generatedText);
                  }}
                >
                  コピー
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

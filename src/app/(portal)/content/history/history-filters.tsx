"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const channels = [
  { id: "", label: "すべて" },
  { id: "x_post", label: "X投稿" },
  { id: "note_short", label: "Note（短め）" },
  { id: "note_long", label: "Note（しっかり）" },
];

export function HistoryFilters({
  currentChannel,
  currentSearch,
}: {
  currentChannel?: string;
  currentSearch?: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(currentSearch || "");

  const updateFilter = (channel?: string, searchText?: string) => {
    const params = new URLSearchParams();
    if (channel) params.set("channel", channel);
    if (searchText) params.set("search", searchText);
    router.push(`/content/history?${params.toString()}`);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateFilter(currentChannel, search || undefined);
  };

  return (
    <div className="space-y-4">
      {/* チャネルフィルター */}
      <div className="flex flex-wrap gap-2">
        {channels.map((ch) => (
          <Button
            key={ch.id}
            variant={
              (currentChannel || "") === ch.id ? "default" : "outline"
            }
            size="sm"
            onClick={() => updateFilter(ch.id || undefined, currentSearch)}
          >
            {ch.label}
          </Button>
        ))}
      </div>

      {/* 検索 */}
      <form onSubmit={handleSearch} className="flex gap-2">
        <Input
          placeholder="テーマや本文で検索..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-sm"
        />
        <Button type="submit" variant="outline" size="default">
          検索
        </Button>
        {currentSearch && (
          <Button
            type="button"
            variant="ghost"
            size="default"
            onClick={() => {
              setSearch("");
              updateFilter(currentChannel);
            }}
          >
            クリア
          </Button>
        )}
      </form>
    </div>
  );
}

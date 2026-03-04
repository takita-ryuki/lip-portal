import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileText } from "lucide-react";
import Link from "next/link";

const docTypes = [
  {
    id: "resume",
    title: "履歴書",
    description: "JIS規格の履歴書をフォーム入力で作成",
    emoji: "📄",
    href: "/documents/resume",
  },
  {
    id: "career",
    title: "職務経歴書",
    description: "企業ごとの経歴・スキルを整理した職務経歴書を作成",
    emoji: "📋",
    href: "/documents/career",
  },
];

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">書類作成</h1>
        <p className="text-muted-foreground">
          履歴書・職務経歴書をフォーム入力で作成し、PDF/Wordで出力
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {docTypes.map((doc) => (
          <Link key={doc.id} href={doc.href}>
            <Card className="cursor-pointer transition-colors hover:border-primary">
              <CardHeader>
                <div className="text-3xl">{doc.emoji}</div>
                <CardTitle>{doc.title}</CardTitle>
                <CardDescription>{doc.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>

      <Card>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <FileText className="mb-4 h-12 w-12 text-muted-foreground/50" />
            <h3 className="text-lg font-medium">Phase 2で完全実装予定</h3>
            <p className="text-sm text-muted-foreground">
              Document Creatorの機能を統合します
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

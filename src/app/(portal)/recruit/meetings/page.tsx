import { Card, CardContent } from "@/components/ui/card";
import { ClipboardList } from "lucide-react";

export default function MeetingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">面談ログ</h1>
        <p className="text-muted-foreground">
          Google Docsの面談記録をAI解析
        </p>
      </div>
      <Card>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <ClipboardList className="mb-4 h-12 w-12 text-muted-foreground/50" />
            <h3 className="text-lg font-medium">Phase 4で実装予定</h3>
            <p className="text-sm text-muted-foreground">
              面談ログを自動解析し、候補者データとして構造化します
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

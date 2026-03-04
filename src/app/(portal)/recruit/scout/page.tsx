import { Card, CardContent } from "@/components/ui/card";
import { MessageSquare } from "lucide-react";

export default function ScoutPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">スカウト生成</h1>
        <p className="text-muted-foreground">
          AIでスカウト文面を自動生成
        </p>
      </div>
      <Card>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <MessageSquare className="mb-4 h-12 w-12 text-muted-foreground/50" />
            <h3 className="text-lg font-medium">Phase 4で実装予定</h3>
            <p className="text-sm text-muted-foreground">
              ビズリーチ・LinkedIn向けのスカウト文面をAI生成します
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

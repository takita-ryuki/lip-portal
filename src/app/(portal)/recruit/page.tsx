import { Card, CardContent } from "@/components/ui/card";
import { Users } from "lucide-react";

export default function RecruitPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">候補者管理</h1>
        <p className="text-muted-foreground">
          採用候補者のパイプライン管理
        </p>
      </div>
      <Card>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Users className="mb-4 h-12 w-12 text-muted-foreground/50" />
            <h3 className="text-lg font-medium">Phase 3で実装予定</h3>
            <p className="text-sm text-muted-foreground">
              Kanbanボード / リスト表示で候補者を管理します
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

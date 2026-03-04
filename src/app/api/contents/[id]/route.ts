import { NextRequest } from "next/server";
import { updateContent } from "@/lib/db/mutations/contents";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();

    const updated = await updateContent(id, body);
    if (!updated) {
      return Response.json({ error: "コンテンツが見つかりません" }, { status: 404 });
    }

    return Response.json(updated);
  } catch {
    return Response.json({ error: "更新に失敗しました" }, { status: 500 });
  }
}

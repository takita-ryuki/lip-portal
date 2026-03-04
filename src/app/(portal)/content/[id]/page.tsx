import { notFound } from "next/navigation";
import { getContentById } from "@/lib/db/queries/contents";
import { ContentDetailClient } from "./content-detail-client";

export default async function ContentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const content = await getContentById(id);

  if (!content) {
    notFound();
  }

  return <ContentDetailClient content={content} />;
}

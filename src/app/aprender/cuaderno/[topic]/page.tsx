import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { NOTEBOOK_TOPICS, type NotebookTopicId } from "@/components/lesson/notebook/catalog";
import { NotebookTopicView } from "@/components/lesson/notebook/NotebookTopicView";

type Props = { params: Promise<{ topic: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic } = await params;
  const entry = NOTEBOOK_TOPICS.find((item) => item.id === topic);
  return {
    title: entry
      ? `${entry.title}, cuaderno matemático`
      : "Cuaderno matemático",
  };
}

export default async function NotebookTopicPage({ params }: Props) {
  const { topic } = await params;
  if (!NOTEBOOK_TOPICS.some((item) => item.id === topic)) notFound();
  return <NotebookTopicView topic={topic as NotebookTopicId} />;
}

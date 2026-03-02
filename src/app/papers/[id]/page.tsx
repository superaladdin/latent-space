import { notFound } from 'next/navigation';
import { papersMap, papers } from '@/data/papers';
import PaperDetailClient from './PaperDetailClient';

interface Props { params: Promise<{ id: string }> }

export async function generateStaticParams() {
  return papers.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const paper = papersMap.get(id);
  if (!paper) return {};
  return {
    title: `${paper.titleZh} — Latent Space`,
    description: paper.significance,
  };
}

export default async function PaperPage({ params }: Props) {
  const { id } = await params;
  const paper = papersMap.get(id);
  if (!paper) notFound();
  return <PaperDetailClient paperId={id} />;
}

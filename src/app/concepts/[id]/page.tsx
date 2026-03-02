import { notFound } from 'next/navigation';
import { concepts, conceptMap } from '@/data/concepts';
import ConceptPageWrapper from './ConceptPageWrapper';

interface Props { params: Promise<{ id: string }> }

export async function generateStaticParams() {
  return concepts.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const concept = conceptMap.get(id);
  if (!concept) return {};
  return {
    title: `${concept.nameZh} (${concept.nameEn}) — Latent Space`,
    description: concept.definition,
  };
}

export default async function ConceptPage({ params }: Props) {
  const { id } = await params;
  const concept = conceptMap.get(id);
  if (!concept) notFound();
  return <ConceptPageWrapper id={id} />;
}

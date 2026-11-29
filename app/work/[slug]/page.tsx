import { notFound } from "next/navigation";
import WorkGallery from "@/components/WorkGallery";
import { getContent, getWork } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const content = getContent();
  const work = getWork(content, slug);
  if (!work) notFound();

  return (
    <main className="page-wrapper reveal-page" data-namespace={work.type} id="main">
      <WorkGallery
        first={work.topName}
        second={work.bottomName}
        items={work.items}
        type={work.type}
      />
    </main>
  );
}

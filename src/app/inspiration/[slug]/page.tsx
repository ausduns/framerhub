import Link from "next/link";
import { notFound } from "next/navigation";
import { inspirations } from "@/lib/data";
import { ArrowLeft } from "lucide-react";

export async function generateStaticParams() {
  return inspirations.map((i) => ({ slug: i.id }));
}

export default async function InspirationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const inspiration = inspirations.find((i) => i.id === slug);
  if (!inspiration) notFound();

  return (
    <section className="py-16 md:py-24">
      <div className="container-main">
        <Link
          href="/inspiration"
          className="inline-flex items-center gap-2 text-sm text-text-secondary-light dark:text-text-secondary-dark hover:text-accent mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Inspiration
        </Link>
        <div className="max-w-3xl">
          <div className="aspect-video bg-gradient-to-br from-accent/15 to-purple-300/10 dark:from-accent-dark dark:to-purple-900/30 rounded-[20px] flex items-center justify-center mb-8">
            <span className="text-3xl font-bold font-heading text-accent/30 dark:text-accent/50 text-center px-4">
              {inspiration.title}
            </span>
          </div>
          <h1 className="text-[36px] md:text-[48px] font-bold font-heading text-text-primary-light dark:text-text-primary-dark mb-4">
            {inspiration.title}
          </h1>
          <p className="text-lg text-text-secondary-light dark:text-text-secondary-dark leading-relaxed">
            {inspiration.description}
          </p>
        </div>
      </div>
    </section>
  );
}

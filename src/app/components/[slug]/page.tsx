import Link from "next/link";
import { notFound } from "next/navigation";
import { componentsList } from "@/lib/data";
import { ArrowLeft } from "lucide-react";

export async function generateStaticParams() {
  return componentsList.map((c) => ({ slug: c.id }));
}

export default async function ComponentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const component = componentsList.find((c) => c.id === slug);
  if (!component) notFound();

  return (
    <section className="py-16 md:py-24">
      <div className="container-main">
        <Link
          href="/components"
          className="inline-flex items-center gap-2 text-sm text-text-secondary-light dark:text-text-secondary-dark hover:text-accent mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Components
        </Link>
        <div className="max-w-3xl">
          <div className="aspect-video bg-gradient-to-br from-accent/10 to-accent/5 dark:from-accent-dark dark:to-accent-dark/50 rounded-[20px] flex items-center justify-center mb-8">
            <span className="text-5xl font-bold font-heading text-accent/30 dark:text-accent/50">
              {component.title}
            </span>
          </div>
          <h1 className="text-[36px] md:text-[48px] font-bold font-heading text-text-primary-light dark:text-text-primary-dark mb-4">
            {component.title}
          </h1>
          <p className="text-lg text-text-secondary-light dark:text-text-secondary-dark leading-relaxed">
            {component.description}
          </p>
        </div>
      </div>
    </section>
  );
}

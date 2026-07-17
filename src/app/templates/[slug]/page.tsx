import Link from "next/link";
import { notFound } from "next/navigation";
import { templates } from "@/lib/data";
import { ArrowLeft } from "lucide-react";

export async function generateStaticParams() {
  return templates.map((t) => ({ slug: t.id }));
}

export default async function TemplateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const template = templates.find((t) => t.id === slug);
  if (!template) notFound();

  return (
    <section className="py-16 md:py-24">
      <div className="container-main">
        <Link
          href="/templates"
          className="inline-flex items-center gap-2 text-sm text-text-secondary-light dark:text-text-secondary-dark hover:text-accent mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Templates
        </Link>
        <div className="max-w-3xl">
          <div className="aspect-video rounded-[20px] overflow-hidden bg-accent-light dark:bg-accent-dark/50 mb-8">
            <img
              src={template.image}
              alt={template.title}
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-[36px] md:text-[48px] font-bold font-heading text-text-primary-light dark:text-text-primary-dark mb-4">
            {template.title}
          </h1>
          <p className="text-lg text-text-secondary-light dark:text-text-secondary-dark leading-relaxed">
            {template.description}
          </p>
        </div>
      </div>
    </section>
  );
}

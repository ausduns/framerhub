import Link from "next/link";
import { notFound } from "next/navigation";
import { tools } from "@/lib/data";
import { ArrowLeft } from "lucide-react";

export async function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.id }));
}

export default async function ToolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = tools.find((t) => t.id === slug);
  if (!tool) notFound();

  return (
    <section className="py-16 md:py-24">
      <div className="container-main">
        <Link
          href="/toolbox"
          className="inline-flex items-center gap-2 text-sm text-text-secondary-light dark:text-text-secondary-dark hover:text-accent mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Toolbox
        </Link>
        <div className="max-w-2xl">
          <div className="w-16 h-16 rounded-[20px] bg-accent/10 dark:bg-accent-dark flex items-center justify-center text-3xl mb-6">
            {tool.icon}
          </div>
          <span className="badge-custom mb-4 inline-block">{tool.category}</span>
          <h1 className="text-[36px] md:text-[48px] font-bold font-heading text-text-primary-light dark:text-text-primary-dark mb-4">
            {tool.title}
          </h1>
          <p className="text-lg text-text-secondary-light dark:text-text-secondary-dark leading-relaxed">
            {tool.description}
          </p>
        </div>
      </div>
    </section>
  );
}

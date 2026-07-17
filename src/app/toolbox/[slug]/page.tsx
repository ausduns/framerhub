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
          <div className="w-20 h-20 rounded-[20px] bg-accent-light dark:bg-accent-dark/50 flex items-center justify-center overflow-hidden mb-6">
            <img
              src={tool.image}
              alt={tool.title}
              className="w-full h-full object-contain p-3 dark:hidden"
            />
            <img
              src={tool.imageSecondary}
              alt={tool.title}
              className="w-full h-full object-contain p-3 hidden dark:block"
            />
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

import { SectionHeader } from "@/components/ui/section-header";
import { ToolCard } from "@/components/ui/tool-card";
import { tools } from "@/lib/data";

export default function ToolboxPage() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-main">
        <div className="text-center mb-12">
          <h1 className="text-[36px] md:text-[48px] font-bold font-heading text-text-primary-light dark:text-text-primary-dark mb-4">
            Ultimate Toolbox for Designers
          </h1>
          <p className="text-text-secondary-light dark:text-text-secondary-dark max-w-2xl mx-auto">
            Discover the best tools and resources to supercharge your design workflow.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </div>
    </section>
  );
}

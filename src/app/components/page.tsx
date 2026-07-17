import { SectionHeader } from "@/components/ui/section-header";
import { ComponentCard } from "@/components/ui/component-card";
import { componentsList } from "@/lib/data";

export default function ComponentsPage() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-main">
        <div className="text-center mb-12">
          <h1 className="text-[36px] md:text-[48px] font-bold font-heading text-text-primary-light dark:text-text-primary-dark mb-4">
            Premade Components
          </h1>
          <p className="text-text-secondary-light dark:text-text-secondary-dark max-w-2xl mx-auto">
            Ready-to-use Framer components designed to save you time and elevate your projects.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {componentsList.map((component) => (
            <ComponentCard key={component.id} component={component} />
          ))}
        </div>
      </div>
    </section>
  );
}

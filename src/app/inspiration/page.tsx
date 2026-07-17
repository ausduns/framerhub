import { SectionHeader } from "@/components/ui/section-header";
import { InspirationCard } from "@/components/ui/inspiration-card";
import { inspirations } from "@/lib/data";

export default function InspirationPage() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-main">
        <div className="text-center mb-12">
          <h1 className="text-[36px] md:text-[48px] font-bold font-heading text-text-primary-light dark:text-text-primary-dark mb-4">
            Get Inspired by Top Framer Designers
          </h1>
          <p className="text-text-secondary-light dark:text-text-secondary-dark max-w-2xl mx-auto">
            Explore stunning designs created by talented Framer designers from around the world.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {inspirations.map((inspiration) => (
            <InspirationCard key={inspiration.id} inspiration={inspiration} />
          ))}
        </div>
      </div>
    </section>
  );
}

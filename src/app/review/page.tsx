import { testimonials } from "@/lib/data";
import { Star } from "lucide-react";

export default function ReviewPage() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-main">
        <div className="text-center mb-12">
          <h1 className="text-[36px] md:text-[48px] font-bold font-heading text-text-primary-light dark:text-text-primary-dark mb-4">
            Over 3900+ Happy Customers
          </h1>
          <p className="text-text-secondary-light dark:text-text-secondary-dark max-w-2xl mx-auto mb-6">
            Our focus on innovation and user experience means our templates and components are
            designed to streamline workflows and elevate designs.
          </p>
          <div className="inline-flex items-center gap-2 badge-custom px-4 py-2">
            <span>Trusted by Over 1500+ Global Companies</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              className={`card-custom p-8 flex flex-col ${
                i === 2 ? "md:col-span-3 max-w-2xl mx-auto w-full" : ""
              }`}
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-text-secondary-light dark:text-text-secondary-dark leading-relaxed mb-6 flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/10 dark:bg-accent-dark flex items-center justify-center text-accent font-bold text-sm">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-sm text-text-primary-light dark:text-text-primary-dark">
                    {t.name}
                  </p>
                  <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                    {t.role}
                    {t.company ? `, ${t.company}` : ""}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

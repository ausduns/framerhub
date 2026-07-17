import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { changelogEntries } from "@/lib/data";

export default function ChangelogPage() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-main">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-[36px] md:text-[48px] font-bold font-heading text-text-primary-light dark:text-text-primary-dark mb-12 text-center">
            Changelog
          </h1>

          <div className="space-y-10">
            {changelogEntries.map((entry, index) => (
              <div key={index} className="card-custom p-8">
                <div className="flex items-center gap-4 mb-4">
                  <span className="badge-custom">{entry.postedDate}</span>
                  <h2 className="font-heading font-bold text-xl text-text-primary-light dark:text-text-primary-dark">
                    {entry.version} — {entry.date}
                  </h2>
                </div>
                <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-4 leading-relaxed">
                  {entry.intro}
                </p>
                <ul className="space-y-2 mb-4">
                  {entry.points.map((point, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-text-secondary-light dark:text-text-secondary-dark"
                    >
                      <span className="text-accent mt-1">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-4 leading-relaxed">
                  {entry.outro}
                </p>
                <Link
                  href={entry.link}
                  className="inline-flex items-center gap-1 text-sm section-link font-medium hover:gap-2 transition-all"
                >
                  View Full Update
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

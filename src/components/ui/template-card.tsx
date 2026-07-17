import Link from "next/link";
import type { Template } from "@/lib/types";

export function TemplateCard({ template }: { template: Template }) {
  return (
    <Link href={template.link} className="card-custom overflow-hidden flex flex-col">
      <div className="aspect-[4/3] bg-gradient-to-br from-accent/20 to-accent/5 dark:from-accent-dark dark:to-accent-dark/50 flex items-center justify-center">
        <span className="text-4xl font-bold font-heading text-accent/40 dark:text-accent/60">
          {template.title}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-heading font-bold text-base text-text-primary-light dark:text-text-primary-dark mb-1">
          {template.title}
        </h3>
        <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
          {template.description}
        </p>
      </div>
    </Link>
  );
}

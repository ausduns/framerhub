import Link from "next/link";
import type { Template } from "@/lib/types";

export function TemplateCard({ template }: { template: Template }) {
  return (
    <Link href={template.link} className="card-custom overflow-hidden flex flex-col group">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={template.image}
          alt={template.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="p-5">
        <h3 className="font-heading font-bold text-[18px] text-text-primary-light dark:text-text-primary-dark mb-1">
          {template.title}
        </h3>
        <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
          {template.description}
        </p>
      </div>
    </Link>
  );
}

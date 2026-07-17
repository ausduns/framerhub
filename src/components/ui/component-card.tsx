import Link from "next/link";
import type { Component as ComponentType } from "@/lib/types";

export function ComponentCard({ component }: { component: ComponentType }) {
  return (
    <Link href={component.link} className="card-custom overflow-hidden flex flex-col group">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={component.image}
          alt={component.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="p-5">
        <h3 className="font-heading font-bold text-[18px] text-text-primary-light dark:text-text-primary-dark mb-1">
          {component.title}
        </h3>
        <div className="flex items-center gap-2">
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
            {component.description}
          </p>
          <span className="ml-auto shrink-0 text-[11px] font-medium px-2.5 py-1 rounded-full bg-accent/10 dark:bg-accent-dark text-accent">
            {component.category}
          </span>
        </div>
      </div>
    </Link>
  );
}

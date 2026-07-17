import Link from "next/link";
import type { Component as ComponentType } from "@/lib/types";

export function ComponentCard({ component }: { component: ComponentType }) {
  return (
    <Link href={component.link} className="card-custom overflow-hidden flex flex-col">
      <div className="aspect-[4/3] bg-gradient-to-br from-accent/10 to-accent/5 dark:from-accent-dark dark:to-accent-dark/50 flex items-center justify-center">
        <span className="text-4xl font-bold font-heading text-accent/30 dark:text-accent/50">
          {component.title}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-heading font-bold text-base text-text-primary-light dark:text-text-primary-dark mb-1">
          {component.title}
        </h3>
        <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
          {component.description}
        </p>
      </div>
    </Link>
  );
}

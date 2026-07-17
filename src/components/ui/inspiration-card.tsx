import Link from "next/link";
import type { Inspiration } from "@/lib/types";

export function InspirationCard({ inspiration }: { inspiration: Inspiration }) {
  return (
    <Link href={inspiration.link} className="card-custom overflow-hidden flex flex-col">
      <div className="aspect-[4/3] bg-gradient-to-br from-accent/15 to-purple-300/10 dark:from-accent-dark dark:to-purple-900/30 flex items-center justify-center">
        <span className="text-xl font-bold font-heading text-accent/30 dark:text-accent/50 text-center px-4">
          {inspiration.title}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-heading font-bold text-base text-text-primary-light dark:text-text-primary-dark mb-1">
          {inspiration.title}
        </h3>
        <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
          {inspiration.description}
        </p>
      </div>
    </Link>
  );
}

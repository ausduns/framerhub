import Link from "next/link";
import type { Inspiration } from "@/lib/types";

export function InspirationCard({ inspiration }: { inspiration: Inspiration }) {
  return (
    <Link href={inspiration.link} className="card-custom overflow-hidden flex flex-col group">
      <div className="aspect-[4/3] overflow-hidden relative">
        <img
          src={inspiration.image}
          alt={inspiration.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-3 left-3">
          <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/90 dark:bg-black/60 text-text-primary-light dark:text-text-primary-dark backdrop-blur-sm">
            {inspiration.category}
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-heading font-bold text-[18px] text-text-primary-light dark:text-text-primary-dark mb-1">
          {inspiration.title}
        </h3>
        <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
          {inspiration.description}
        </p>
      </div>
    </Link>
  );
}

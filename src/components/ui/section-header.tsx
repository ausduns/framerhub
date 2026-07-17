import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SectionHeaderProps {
  title: string;
  browseAllHref?: string;
  browseAllLabel?: string;
  className?: string;
}

export function SectionHeader({
  title,
  browseAllHref,
  browseAllLabel = "Browse All",
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`flex items-center justify-between mb-10 ${className}`}>
      <h2 className="text-[32px] md:text-[42px] font-bold font-heading text-text-primary-light dark:text-text-primary-dark">
        {title}
      </h2>
      {browseAllHref && (
        <Link
          href={browseAllHref}
          className="section-link text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all"
        >
          {browseAllLabel}
          <ArrowRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}

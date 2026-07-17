import Link from "next/link";
import type { Tool } from "@/lib/types";

export function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Link href={tool.link} className="card-custom p-5 flex flex-col gap-3 group">
      <div className="w-full aspect-[1.6/1] rounded-[14px] bg-accent-light dark:bg-accent-dark/50 flex items-center justify-center overflow-hidden relative">
        <img
          src={tool.image}
          alt={tool.title}
          className="w-full h-full object-contain p-4 dark:hidden"
          loading="lazy"
        />
        <img
          src={tool.imageSecondary}
          alt={tool.title}
          className="w-full h-full object-contain p-4 hidden dark:block"
          loading="lazy"
        />
      </div>
      <div>
        <h3 className="font-heading font-bold text-[18px] text-text-primary-light dark:text-text-primary-dark mb-0.5">
          {tool.title}
        </h3>
        <div className="flex items-center gap-2">
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
            {tool.description}
          </p>
          <span className="ml-auto shrink-0 text-[11px] font-medium px-2.5 py-1 rounded-full bg-accent/10 dark:bg-accent-dark text-accent">
            {tool.category}
          </span>
        </div>
      </div>
    </Link>
  );
}

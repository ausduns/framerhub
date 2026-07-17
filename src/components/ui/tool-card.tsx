import Link from "next/link";
import type { Tool } from "@/lib/types";

export function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Link href={tool.link} className="card-custom p-6 flex flex-col gap-4">
      <div className="w-12 h-12 rounded-[14px] bg-accent/10 dark:bg-accent-dark flex items-center justify-center text-2xl">
        {tool.icon}
      </div>
      <div>
        <h3 className="font-heading font-bold text-base text-text-primary-light dark:text-text-primary-dark mb-1">
          {tool.title}
        </h3>
        <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark leading-relaxed">
          {tool.description}
        </p>
      </div>
      <div className="mt-auto">
        <span className="badge-custom">{tool.category}</span>
      </div>
    </Link>
  );
}

import type { FeatureCardStyles } from "../_styles";
import { cn } from "../../../lib/utils";
import Link from "next/link";
export type FeatureCardData = {
  description: string;
  title: string;
  description2: string;
  description3: string;
  description4: string;
  description5: string;
  description6: string;
  href: string;
};
/** A feature card. */
export default function FeatureCard({ d, styles }: { d: FeatureCardData; styles: FeatureCardStyles }) {
  return (
    <div className="w-full flex relative pb-15 justify-start items-start content-start shrink-0 gap-10 max-md:flex-col 2xl:gap-20 after:content-[''] after:block after:absolute after:inset-0">
      <div className="h-[1.4rem] flex sticky top-5 z-1 flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:h-[1.225rem] max-md:relative max-md:inset-0 2xl:h-[1.575rem]">
        <p className="h-full block text-color-002 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.375rem] max-md:text-sm max-md:leading-[1.25rem] 2xl:text-lg 2xl:leading-[1.5625rem]">
          {d.description}
        </p>
      </div>
      <div className={cn("flex relative flex-col justify-center items-start content-start grow shrink-0 basis-0 gap-7.5 overflow-hidden max-md:w-[316.3px] max-md:gap-[1.5625rem] max-md:grow-[initial] max-md:basis-[initial]", styles.className)}>
        <div className={cn("flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px]", styles.className2)}>
          <h2 className="block [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-4xl font-bold leading-[2.6875rem] max-md:text-[1.75rem] max-md:leading-[2.125rem] 2xl:text-[2.625rem] 2xl:leading-[3.125rem]" data-component="heading">
            {d.title}
          </h2>
        </div>
        <div className={cn("flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px]", styles.className3)}>
          <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] max-md:text-sm max-md:leading-[1.375rem]">
            {"Additionally, our new community-driven platform fosters collaboration and creativity, allowing users to share their own templates and inspire others. We've also expanded our reach with localization support, ensuring that our templates can be enjoyed by designers worldwide in their preferred languages. "}
          </p>
          <ul className="table text-color-003 [font-family:Inter,_'Inter_Placeholder',_sans-serif] text-base leading-[1.1875rem] text-left [list-style-type:disc] list-outside">
            <li className={cn("table-row text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] font-medium leading-[1.625rem] text-start [list-style-type:none] max-md:text-sm max-md:leading-[1.375rem] before:content-['•'] before:table-cell before:w-[1.5625rem] before:h-[1.6rem] before:pr-[8.3px] before:text-muted-foreground before:text-base before:font-medium before:leading-[1.625rem] max-md:before:w-[1.3625rem] max-md:before:pr-[7.3px] max-md:before:text-sm max-md:before:leading-[1.375rem]", styles.className4)}>
              <p className="block">
                {d.description2}
              </p>
            </li>
            <li className="table-row text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] font-medium leading-[1.625rem] text-start [list-style-type:none] max-md:text-sm max-md:leading-[1.375rem] before:content-['•'] before:table-cell before:w-[1.5625rem] before:h-[1.6rem] before:pr-[8.3px] before:text-muted-foreground before:text-base before:font-medium before:leading-[1.625rem] max-md:before:w-[1.3625rem] max-md:before:h-[2.8rem] max-md:before:pr-[7.3px] max-md:before:text-sm max-md:before:leading-[1.375rem] md:max-lg:before:h-[3.2rem]">
              <p className="block">
                {d.description3}
              </p>
            </li>
            <li className={cn("table-row text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] font-medium leading-[1.625rem] text-start [list-style-type:none] max-md:text-sm max-md:leading-[1.375rem] before:content-['•'] before:table-cell before:w-[1.5625rem] before:h-[1.6rem] before:pr-[8.3px] before:text-muted-foreground before:text-base before:font-medium before:leading-[1.625rem] max-md:before:w-[1.3625rem] max-md:before:h-[2.8rem] max-md:before:pr-[7.3px] max-md:before:text-sm max-md:before:leading-[1.375rem]", styles.className5)}>
              <p className="block">
                {d.description4}
              </p>
            </li>
            <li className="table-row text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] font-medium leading-[1.625rem] text-start [list-style-type:none] max-md:text-sm max-md:leading-[1.375rem] before:content-['•'] before:table-cell before:w-[1.5625rem] before:h-[1.6rem] before:pr-[8.3px] before:text-muted-foreground before:text-base before:font-medium before:leading-[1.625rem] max-md:before:w-[1.3625rem] max-md:before:h-[2.8rem] max-md:before:pr-[7.3px] max-md:before:text-sm max-md:before:leading-[1.375rem] md:max-lg:before:h-[3.2rem]">
              <p className="block">
                {d.description5}
              </p>
            </li>
            <li className={cn("table-row text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] font-medium leading-[1.625rem] text-start [list-style-type:none] max-md:text-sm max-md:leading-[1.375rem] before:content-['•'] before:table-cell before:w-[1.5625rem] before:h-[1.6rem] before:pr-[8.3px] before:text-muted-foreground before:text-base before:font-medium before:leading-[1.625rem] max-md:before:w-[1.3625rem] max-md:before:pr-[7.3px] max-md:before:text-sm max-md:before:leading-[1.375rem] md:max-lg:before:h-[3.2rem]", styles.className6)}>
              <p className="block">
                {d.description6}
              </p>
            </li>
          </ul>
          <p className="block mt-5 text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] max-md:text-sm max-md:leading-[1.375rem]">
            Furthermore, our commitment to customization continues to grow, with advanced design tools enabling you to tailor templates to your exact specifications. Join us on this journey of design evolution, where every update brings us closer to realizing your creative vision.
          </p>
        </div>
        <div className={cn("flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px]", styles.className7)}>
          <p className="block text-accent [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.375rem] max-md:text-sm max-md:leading-[1.25rem]">
            <Link className="inline text-color-001 underline cursor-pointer hover:border-accent hover:text-accent hover:outline-accent hover:[text-decoration-color:var(--accent)]" data-component="link" href={d.href}>
              {"View Full Update >"}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

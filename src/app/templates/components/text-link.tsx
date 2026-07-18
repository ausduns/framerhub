import type { TextLinkStyles } from "../_styles";
import { cn } from "../../../lib/utils";
import Link from "next/link";
export type TextLinkData = {
  href: string;
  description: string;
};
/** A text link. */
export default function TextLink({ d, styles }: { d: TextLinkData; styles: TextLinkStyles }) {
  return (
    <Link className={cn("flex relative flex-col justify-start items-start content-start shrink-0 text-primary cursor-pointer max-md:flex-wrap max-md:[flex-direction:initial]", styles.className)} data-component="link" href={d.href}>
      <div className={cn("block relative shrink-0", styles.className2)}>
        <div className={cn("flex relative py-2 px-3.5 rounded-[50px] justify-center items-center content-center gap-2.5 bg-surface-2 shadow-[var(--clr-0)_-4px_-4px_6px_0px_inset] after:content-[''] after:block after:absolute after:inset-0 after:h-[2.225rem] after:rounded-tl-[50px] max-md:after:h-[2.05rem]", styles.className3)}>
          <div className={cn("flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap", styles.className4)}>
            <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-sm font-medium leading-[1.25rem] max-md:leading-[1.0625rem] max-md:[font-size:inherit]">
              {d.description}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}

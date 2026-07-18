import type { TileStyles } from "../../_styles";
import { cn } from "../../../lib/utils";
import Link from "next/link";
export type TileData = {
  href: string;
  description: string;
};
/** A content tile. */
export default function Tile({ d, styles }: { d: TileData; styles: TileStyles }) {
  return (
    <div className={cn("block relative shrink-0", styles.className)}>
      <Link className="flex relative py-2 px-3.5 rounded-[50px] justify-center items-center content-center gap-2.5 text-primary shadow-[var(--clr-1)_-4px_-4px_6px_0px_inset] cursor-pointer" data-component="link" href={d.href}>
        <div className={cn("flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap", styles.className2)}>
          <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-sm font-medium leading-[1.25rem] max-md:leading-[1.0625rem] max-md:[font-size:inherit]">
            {d.description}
          </p>
        </div>
      </Link>
    </div>
  );
}

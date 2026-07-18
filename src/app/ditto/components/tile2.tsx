import type { Tile2Styles } from "../../_styles";
import { cn } from "../../../lib/utils";
export type Tile2Data = {
  description: string;
  description2: string;
};
/** A content tile. */
export default function Tile2({ d, styles }: { d: Tile2Data; styles: Tile2Styles }) {
  return (
    <div className="flex relative flex-col justify-center items-start content-start shrink-0 max-md:hidden">
      <div className={cn("flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:hidden", styles.className)}>
        <p className="block text-surface [font-family:Geist,_'Geist_Placeholder',_sans-serif] text-xl font-medium leading-7 max-md:hidden 2xl:text-[1.375rem] 2xl:leading-[1.9375rem]">
          {d.description}
        </p>
      </div>
      <div className={cn("flex relative opacity-90 flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:hidden", styles.className2)}>
        <p className="block text-surface [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] max-md:hidden">
          {d.description2}
        </p>
      </div>
    </div>
  );
}

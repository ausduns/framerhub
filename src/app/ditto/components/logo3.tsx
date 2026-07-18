import type { Logo3Styles } from "../../_styles";
import { cn } from "../../../lib/utils";
import Link from "next/link";
export type Logo3Data = {
  imgSrc: string;
  srcSet: string;
};
/** A logo. */
export default function Logo3({ d, styles }: { d: Logo3Data; styles: Logo3Styles }) {
  return (
    <Link className={cn("w-39.5 block relative rounded-[5px] shrink-0 overflow-hidden text-primary cursor-pointer max-md:hidden", styles.className)} data-component="link" href="/templates">
      <div className={cn("w-39.5 h-full block absolute top-0 rounded-[5px] max-md:hidden", styles.className2)}>
        <img className={cn("w-full block rounded-[5px] overflow-clip object-cover max-md:hidden", styles.className3)} data-component="image" alt="" sizes="158px" src={d.imgSrc} srcSet={d.srcSet} />
      </div>
    </Link>
  );
}

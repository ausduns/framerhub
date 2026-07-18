import type { Logo2Styles } from "../_styles";
import { cn } from "../../../lib/utils";
export type Logo2Data = {
  imgSrc: string;
  srcSet: string;
  ariahidden?: string;
  kind?: string;
};
/** A logo. */
export default function Logo2({ d, styles }: { d: Logo2Data; styles: Logo2Styles }) {
  return (
    <li className={cn("list-item", styles.className)} aria-hidden={Boolean(d.ariahidden)}>
      <div className={cn("w-20.5 h-[1.375rem] block relative shrink-0 overflow-hidden aspect-[3.72881/1]", styles.className2)}>
        <div className={cn("w-20.5 h-full block absolute top-0", styles.className3)}>
          <img className={cn("w-full h-5.5 block overflow-clip object-contain", styles.className4)} alt="" sizes="82px" src={d.imgSrc} srcSet={d.srcSet} data-component={d.kind} />
        </div>
      </div>
    </li>
  );
}

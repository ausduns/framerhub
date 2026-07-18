import type { LogoStyles } from "../_styles";
import { cn } from "../../../lib/utils";
export type LogoData = {
  imgSrc: string;
  srcSet: string;
  kind?: string;
  ariahidden?: string;
};
/** A logo. */
export default function Logo({ d, styles }: { d: LogoData; styles: LogoStyles }) {
  return (
    <li className="list-item" aria-hidden={Boolean(d.ariahidden)}>
      <div className="w-20.5 h-[1.375rem] block relative shrink-0 overflow-hidden aspect-[3.72881/1]">
        <div className={cn("w-20.5 h-full block absolute top-0", styles.className)}>
          <img className="w-full h-5.5 block overflow-clip object-contain" alt="" sizes="82px" src={d.imgSrc} srcSet={d.srcSet} data-component={d.kind} />
        </div>
      </div>
    </li>
  );
}

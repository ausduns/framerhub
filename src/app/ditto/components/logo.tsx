import type { LogoStyles } from "../../_styles";
import { cn } from "../../../lib/utils";
export type LogoData = {
  imgSrc: string;
};
/** A logo. */
export default function Logo({ d, styles }: { d: LogoData; styles: LogoStyles }) {
  return (
    <div className={cn("w-full h-12.5 block absolute z-1 shrink-0 overflow-hidden aspect-square shadow-[var(--clr-6)_-0.180656px_-0.180656px_0.255486px_-1.25px_inset,var(--clr-7)_-0.68656px_-0.68656px_0.970942px_-2.5px_inset,var(--clr-0)_-3px_-3px_4.24264px_-3.75px_inset] transform-[matrix3d(1,0,0,0,0,1,0,0,0,0,1,-0.000833333,0,0,0,1)] origin-[25px_25px] max-md:h-7.5 max-md:origin-[15px_15px] 2xl:h-[4.0625rem] 2xl:origin-[32.5px_32.5px]", styles.className)}>
      <div className="h-full block absolute top-0 inset-x-0">
        <img className="w-full h-12.5 block overflow-clip object-cover max-md:h-7.5 2xl:h-[4.0625rem]" data-component="image" alt="" src={d.imgSrc} />
      </div>
    </div>
  );
}

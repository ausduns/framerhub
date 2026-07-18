import type { MediaTileStyles } from "../_styles";
import { cn } from "../../../lib/utils";
import Link from "next/link";
export type MediaTileData = {
  href: string;
  alt: string;
  imgSrc: string;
  srcSet: string;
  description: string;
  description2: string;
};
/** A media tile. */
export default function MediaTile({ d, styles }: { d: MediaTileData; styles: MediaTileStyles }) {
  return (
    <div className="w-full flex relative justify-start items-center content-center [align-self:start] shrink-0 gap-10">
      <div className="contents min-w-0">
        <div className="w-[595.5px] block relative grow shrink-0 basis-0 max-md:w-[356.3px] md:max-lg:w-[352.3px] 2xl:w-[333.3px]">
          <Link className="flex relative pt-2.5 pb-5 px-2.5 rounded-[20px] flex-col justify-center items-center content-center gap-2.5 overflow-hidden text-primary bg-surface shadow-[var(--clr-0)_3px_3px_15px_0px] cursor-pointer after:content-[''] after:block after:absolute after:inset-0 after:rounded-tl-[20px]" data-component="link" href={d.href}>
            <div className="w-10 h-10 block absolute top-[2.8125rem] left-[510.5px] z-1 opacity-0 min-w-0 rounded-[50px] shrink-0 overflow-hidden aspect-square bg-surface shadow-[var(--clr-6)_4px_4px_10px_0px]">
              <div className="w-5.5 h-5.5 block absolute top-[0.5625rem] left-[0.5625rem] shrink-0">
                <div className="contents">
                  <svg className="w-auto h-5.5 inline overflow-hidden focus:outline-clr-12 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" fill="none" height="24" stroke="rgba(21, 21, 21, 0.8)" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="w-full h-75 block relative rounded-[15px] shrink-0">
              <div className="h-full block absolute top-0 inset-x-0 rounded-[15px]">
                <img className="w-full h-75 block rounded-[15px] overflow-clip object-cover object-[50%_0%]" data-component="image" alt={d.alt} sizes="calc(max(max((min(100vw * 0.95, 1340px) - 25px) / 2, 200px), 1px) - 20px)" src={d.imgSrc} srcSet={d.srcSet} />
              </div>
            </div>
            <div className="w-full flex relative px-[0.3125rem] flex-col justify-center items-start content-start shrink-0 gap-[0.3125rem]">
              <div className={cn("flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap", styles.className)}>
                <p className="block text-color-002 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-lg font-medium leading-[1.5625rem] max-md:text-base max-md:leading-[1.375rem] 2xl:text-xl 2xl:leading-7">
                  {d.description}
                </p>
              </div>
              <div className="w-[565.5px] flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[326.3px] md:max-lg:w-[322.3px] 2xl:w-[303.3px]">
                <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-sm font-medium leading-[1.25rem] max-md:leading-[1.0625rem] max-md:[font-size:inherit]">
                  {d.description2}
                </p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

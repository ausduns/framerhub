import type { MediaTileStyles } from "../../_styles";
import { cn } from "../../../lib/utils";
import Link from "next/link";
export type MediaTileData = {
  href: string;
  alt: string;
  imgSrc: string;
  srcSet: string;
  alt2: string;
  imgSrc2: string;
  description: string;
  description2: string;
  description3: string;
};
/** A media tile. */
export default function MediaTile({ d, styles }: { d: MediaTileData; styles: MediaTileStyles }) {
  return (
    <div className={cn("w-full flex relative flex-wrap justify-start items-start content-start [align-self:start] shrink-0 gap-10", styles.className)}>
      <div className="contents min-w-0">
        <div className="w-[37.0625rem] block relative grow shrink-0 basis-0 max-md:w-[356.3px] md:max-lg:w-[21.8625rem] 2xl:w-[312.5px]">
          <Link className={cn("flex relative pt-[0.3125rem] pb-5 px-[0.3125rem] rounded-[15px] flex-col justify-center items-center content-center gap-5 overflow-hidden text-primary bg-surface shadow-[var(--clr-0)_3px_3px_15px_0px] cursor-pointer after:content-[''] after:block after:absolute after:inset-0 after:rounded-tl-[15px]", styles.className2)} data-component="link" href={d.href}>
            <div className="w-full h-37.5 block relative rounded-xl shrink-0">
              <div className="h-full block absolute top-0 inset-x-0 rounded-xl">
                <img className="w-full h-37.5 block rounded-xl overflow-clip object-cover" data-component="image" alt={d.alt} sizes="calc(max((min(100vw * 0.95, 1340px) - 30px) / 2, 200px) - 10px)" src={d.imgSrc} srcSet={d.srcSet} />
              </div>
              <div className="w-[2.1875rem] h-[2.1875rem] block absolute top-7.5 left-129.5 z-1 opacity-0 rounded-[50px] shrink-0 overflow-hidden aspect-square bg-surface shadow-[var(--clr-8)_4px_4px_10px_0px]">
                <div className="w-5 h-5 block absolute top-[7.5px] left-[7.5px] shrink-0">
                  <div className="contents">
                    <svg className="w-auto h-5 inline overflow-hidden focus:outline-clr-22 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" fill="none" height="24" stroke="rgba(21, 21, 21, 0.8)" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-[36.4375rem] flex relative px-1.5 flex-col justify-center items-center content-center shrink-0 gap-2.5 max-md:w-[346.3px] md:max-lg:w-[21.2375rem] 2xl:w-[302.5px]">
              <div className="w-full flex relative justify-center items-center content-center shrink-0 gap-2.5">
                <div className="w-[1.5625rem] h-[1.5625rem] block relative rounded-[500px] shrink-0 overflow-hidden aspect-square">
                  <div className={cn("w-[1.5625rem] h-full block absolute top-0 rounded-[500px]", styles.className3)}>
                    <img className="w-full h-[1.5625rem] block rounded-[500px] overflow-clip object-cover" data-component="avatar" alt={d.alt2} sizes="25px" src={d.imgSrc2} />
                  </div>
                </div>
                <div className="w-[94%] flex relative justify-between items-center content-center grow shrink-0 basis-0 max-lg:w-[89.5%] 2xl:w-[88%]">
                  <div className={cn("flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap", styles.className4)}>
                    <p className="block text-color-001 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.375rem] max-md:text-sm max-md:leading-[1.25rem] 2xl:text-lg 2xl:leading-[1.5625rem]">
                      {d.description}
                    </p>
                  </div>
                  <div className={cn("flex relative py-[0.3125rem] px-2.5 rounded-[50px] justify-center items-center content-center shrink-0 gap-2.5 bg-surface-2 after:content-[''] after:block after:absolute after:inset-0 after:h-7 after:rounded-tl-[50px]", styles.className5)}>
                    <div className={cn("flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap", styles.className6)}>
                      <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] font-medium leading-4.5">
                        {d.description2}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-[35.6875rem] flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[334.3px] md:max-lg:w-[20.4875rem] 2xl:w-[290.5px]">
                <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-sm font-medium leading-[1.25rem] max-md:leading-[1.0625rem] max-md:[font-size:inherit]">
                  {d.description3}
                </p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

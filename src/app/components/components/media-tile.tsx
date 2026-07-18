import type { MediaTileStyles } from "../_styles";
import { cn } from "../../../lib/utils";
import Link from "next/link";
export type MediaTileData = {
  imgSrc: string;
  srcSet: string;
  description: string;
  href: string;
};
/** A media tile. */
export default function MediaTile({ d, styles }: { d: MediaTileData; styles: MediaTileStyles }) {
  return (
    <div className="w-full flex relative flex-wrap justify-start items-center content-center [align-self:start] shrink-0 gap-10">
      <div className="contents min-w-0">
        <div className="w-[595.5px] block relative grow shrink-0 basis-0 max-md:w-[356.3px] md:max-lg:w-[352.3px] 2xl:w-[333.3px]">
          <div className="flex relative pt-2.5 pb-5 px-2.5 rounded-[20px] flex-col justify-center items-center content-center gap-2.5 overflow-hidden bg-surface-2 shadow-[var(--clr-0)_3px_3px_15px_0px] after:content-[''] after:block after:absolute after:inset-0 after:h-69 after:rounded-tl-[20px]">
            <div className="w-full h-50 block relative rounded-[20px] shrink-0 after:content-[''] after:block after:absolute after:inset-0 after:h-50 after:rounded-tl-[20px]">
              <div className="h-full block absolute top-0 inset-x-0 rounded-[20px]">
                <img className="w-full h-50 block rounded-[20px] overflow-clip object-contain" data-component="image" alt="featured-img" sizes="calc(max((min(100vw * 0.95, 1340px) - 25px) / 2, 200px) - 20px)" src={d.imgSrc} srcSet={d.srcSet} />
              </div>
              <div className="w-[1.8125rem] h-[1.8125rem] block absolute top-2.5 right-2.5 shrink-0">
                <div className={cn("flex relative p-[0.4375rem] rounded-[50px] justify-center items-center content-center gap-2.5 overflow-hidden bg-foreground [backdrop-filter:blur(20px)]", styles.className)}>
                  <div className="basis-full shrink-0 h-[0.9375rem] block relative">
                    <div className="contents">
                      <svg className="w-auto h-[0.9375rem] inline-block shrink-0 overflow-hidden text-accent" data-component="icon" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" focusable="false" color="rgb(255, 234, 0)" fill="currentColor">
                        <g color="rgb(255, 234, 0)">
                          <path d="M213.85,125.46l-112,120a8,8,0,0,1-13.69-7l14.66-73.33L45.19,143.49a8,8,0,0,1-3-13l112-120a8,8,0,0,1,13.69,7L153.18,90.9l57.63,21.61a8,8,0,0,1,3,12.95Z" />
                        </g>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full flex relative px-2.5 justify-between items-center content-center shrink-0">
              <div className={cn("flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap", styles.className2)}>
                <p className="block text-color-002 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.375rem] max-md:text-sm max-md:leading-[1.25rem] 2xl:text-lg 2xl:leading-[1.5625rem]">
                  {d.description}
                </p>
              </div>
              <div className="flex relative justify-center items-center content-center shrink-0 gap-2.5">
                <Link className="w-9 h-9 block relative z-1 rounded-[50px] shrink-0 overflow-hidden aspect-square text-primary bg-surface cursor-pointer after:content-[''] after:block after:absolute after:inset-0 after:w-9 after:h-9 after:rounded-tl-[50px]" data-component="link" href={d.href}>
                  <div className="w-4.5 h-4.5 block absolute top-[0.5625rem] left-[0.5625rem] shrink-0">
                    <div className="contents">
                      <svg className="w-auto h-4.5 inline overflow-hidden focus:outline-clr-11 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" fill="none" height="24" stroke="rgba(21, 21, 21, 0.8)" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </div>
                  </div>
                </Link>
                <div className="w-9 h-9 block relative z-1 rounded-[50px] shrink-0 overflow-hidden aspect-square bg-surface cursor-pointer after:content-[''] after:block after:absolute after:inset-0 after:w-9 after:h-9 after:rounded-tl-[50px]" id="undefined-1vqiomd">
                  <div className="w-4.5 h-4.5 block absolute top-[0.5625rem] left-[0.5625rem] shrink-0">
                    <div className="contents">
                      <svg className="w-auto h-4.5 inline overflow-hidden focus:outline-clr-11 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" fill="none" height="24" stroke="rgba(21, 21, 21, 0.8)" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

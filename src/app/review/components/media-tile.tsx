import type { MediaTileStyles } from "../_styles";
import { cn } from "../../../lib/utils";
export type MediaTileData = {
  sizes: string;
  imgSrc: string;
  srcSet: string;
  description: string;
};
/** A media tile. */
export default function MediaTile({ d, styles }: { d: MediaTileData; styles: MediaTileStyles }) {
  return (
    <div className="contents min-w-0">
      <div className={cn("block relative [align-self:start] shrink-0", styles.className)}>
        <div className="flex relative flex-col justify-start items-center content-center gap-[1.5625rem]">
          <div className="w-full h-57.5 block relative rounded-[20px]">
            <div className="h-full block absolute top-0 inset-x-0 rounded-[20px]">
              <img className="w-full h-57.5 block rounded-[20px] overflow-clip object-cover" data-component="image" alt="" sizes={d.sizes} src={d.imgSrc} srcSet={d.srcSet} />
            </div>
          </div>
          <div className="flex relative flex-col justify-center items-start content-start gap-[0.9375rem]">
            <div className="w-32.5 h-[1.1875rem] block relative shrink-0" aria-hidden="true">
              <div className="block">
                <svg className="w-auto h-[1.1875rem] block overflow-hidden" data-component="image" height="100%" viewBox="0 0 130 19" width="100%" preserveAspectRatio="none" fill="currentColor">
                  <use href="#svg1857096781_981" />
                </svg>
              </div>
            </div>
            <div className={cn("flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px] 2xl:w-100", styles.className2)}>
              <p className="block text-muted [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] max-md:text-sm max-md:leading-[1.375rem]">
                {d.description}
              </p>
            </div>
            <div className="flex relative justify-start items-center content-center shrink-0 gap-4">
              <div className="w-[80.7px] flex relative flex-col justify-center shrink-0 whitespace-pre text-nowrap max-md:w-[4.4125rem] 2xl:w-[5.675rem]">
                <p className="block text-color-002 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.375rem] max-md:text-sm max-md:leading-[1.25rem] 2xl:text-lg 2xl:leading-[1.5625rem]">
                  Martin Saw
                </p>
              </div>
              <div className="w-[64.3px] flex relative opacity-80 flex-col justify-center shrink-0 whitespace-pre text-nowrap max-md:w-[55.1px]">
                <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-sm font-medium leading-[1.25rem] max-md:leading-[1.0625rem] max-md:[font-size:inherit]">
                  Framify.co
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

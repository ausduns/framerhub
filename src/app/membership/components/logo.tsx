import type { LogoStyles } from "../_styles";
import { cn } from "../../../lib/utils";
export type LogoData = {
  description: string;
};
/** A logo. */
export default function Logo({ d, styles }: { d: LogoData; styles: LogoStyles }) {
  return (
    <div className="flex relative justify-start items-center content-center shrink-0 gap-[0.3125rem]">
      <div className="w-5 h-5 block relative shrink-0">
        <div className="contents">
          <svg className="w-auto h-5 inline-block shrink-0 overflow-hidden text-color-003 focus:outline-clr-13 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" focusable="false" color="var(--token-322bafb3-8121-4ee2-bc03-88b736aeb081, rgb(203, 93, 255))" fill="currentColor">
            <g color="var(--token-322bafb3-8121-4ee2-bc03-88b736aeb081, rgb(203, 93, 255))">
              <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" />
            </g>
          </svg>
        </div>
      </div>
      <div className={cn("flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap", styles.className)}>
        <p className="block text-muted [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] max-md:text-sm max-md:leading-[1.375rem]">
          {d.description}
        </p>
      </div>
    </div>
  );
}

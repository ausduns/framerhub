import Icon5 from "../../svgs/svg-icon5";
import TextLink from "../components/text-link";
import { TextLink_styles } from "../_styles";
import { textLinkData as textLinkDataContent } from "../content";
/** Hero section — the page's lead block. */
export default function HeroSection({ textLinkData = textLinkDataContent } = {}) {
  return (
    <div className="w-304 flex relative p-5 rounded-[20px] flex-col justify-center items-center content-center shrink-0 gap-5 bg-surface-2 shadow-[var(--clr-0)_5px_5px_25px_0px] max-md:w-[356.3px] md:max-lg:w-192 2xl:w-62.5 after:content-[''] after:block after:absolute after:inset-0 after:rounded-tl-[20px]">
      <div className="w-full flex relative justify-start items-center content-center shrink-0 gap-2.5">
        <div className="w-[1.5625rem] h-px block relative shrink-0 overflow-hidden bg-color-003" />
        <div className="w-274 flex relative flex-col justify-start grow shrink-0 basis-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[236.3px] md:max-lg:w-[38.1rem] 2xl:w-32.5">
          <p className="block text-color-002 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.375rem] max-md:text-sm max-md:leading-[1.25rem] 2xl:text-lg 2xl:leading-[1.5625rem]">
            Sections
          </p>
        </div>
        <div className="w-[2.1875rem] h-[2.1875rem] block relative z-1 rounded-[50px] shrink-0 overflow-hidden bg-surface-2 shadow-[var(--clr-0)_4px_4px_10px_0px] cursor-pointer after:content-[''] after:block after:absolute after:inset-0 after:w-[2.1875rem] after:h-[2.1875rem] after:rounded-tl-[50px]">
          <div className="w-[2.1875rem] h-full block absolute top-0 left-0 shrink-0">
            <div className="h-full flex rounded-[10px] overflow-hidden">
              <button className="w-full h-[2.1875rem] flex justify-center items-center text-center" data-component="button" aria-label="Search Icon">
                <Icon5 />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full flex relative flex-wrap justify-start items-start content-start shrink-0 gap-1.5">
        {textLinkData.map((d, i) => <TextLink key={i} d={d} styles={TextLink_styles[i]} />)}
      </div>
    </div>
  );
}

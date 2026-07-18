import Icon6 from "../svgs/svg-icon6";
import MediaTile2 from "../ditto/components/media-tile2";
import { MediaTile2_styles } from "../_styles";
import { mediaTile2Data as mediaTile2DataContent } from "../content";
import Link from "next/link";
/** Gallery Showcase section. */
export default function GalleryShowcaseSection2({ mediaTile2Data = mediaTile2DataContent } = {}) {
  return (
    <section className="w-304 flex relative flex-col justify-start items-start content-start shrink-0 gap-7.5 max-md:w-[356.3px] md:max-lg:w-192 2xl:w-335">
      <div className="w-full flex relative justify-center items-center content-center shrink-0 gap-5 max-md:flex-col max-md:items-start max-md:content-start">
        <div className="w-[244.1px] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[199.7px] 2xl:w-[288.5px]">
          <h5 className="block [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-[1.375rem] font-bold leading-[1.9375rem] max-md:text-lg max-md:leading-[1.5625rem] 2xl:text-[1.625rem] 2xl:leading-[2.25rem]" data-component="heading">
            {"Our "}
            <span className="inline text-accent">
              {"Component "}
            </span>
            Library
          </h5>
        </div>
        <div className="w-[64%] h-px block relative grow shrink-0 basis-0 overflow-hidden bg-color-003 max-md:hidden md:max-lg:w-2/5" />
        <div className="w-[9.7rem] block relative shrink-0 max-md:w-[9.1125rem]">
          <Link className="flex relative pt-3 pb-[0.9375rem] px-[1.5625rem] rounded-[50px] justify-start items-center content-center gap-2.5 text-primary cursor-pointer after:content-[''] after:block after:absolute after:inset-0 after:h-[3.0875rem] after:rounded-tl-[50px] max-md:after:h-[2.9375rem]" data-component="link" href="/components">
            <div className="w-[4.7rem] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[4.1125rem]">
              <p className="block text-color-005 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.375rem] max-md:text-sm max-md:leading-[1.25rem]">
                Browse All
              </p>
            </div>
            <div className="w-5 h-5 block relative shrink-0">
              <div className="contents">
                <Icon6 />
              </div>
            </div>
          </Link>
        </div>
      </div>
      <div className="w-304 grid relative justify-center shrink-0 gap-[1.5625rem] [grid-auto-rows:minmax(0px,_1fr)] grid-cols-2 max-md:w-[356.3px] max-md:grid-cols-1 md:max-lg:w-192 2xl:w-335 2xl:grid-cols-4">
        {mediaTile2Data.map((d, i) => <MediaTile2 key={i} d={d} styles={MediaTile2_styles[i]} />)}
      </div>
    </section>
  );
}

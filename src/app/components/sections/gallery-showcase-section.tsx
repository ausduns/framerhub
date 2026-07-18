import MediaTile from "../components/media-tile";
import { MediaTile_styles } from "../_styles";
import { mediaTileData as mediaTileDataContent } from "../content";
/** Gallery Showcase section. */
export default function GalleryShowcaseSection({ mediaTileData = mediaTileDataContent } = {}) {
  return (
    <div className="w-304 flex relative flex-col justify-center items-start content-start shrink-0 gap-7.5 max-md:w-[356.3px] md:max-lg:w-192 2xl:w-262.5 2xl:flex-1">
      <div className="w-full flex relative justify-start items-center content-center shrink-0 gap-7.5 max-md:gap-2.5">
        <div className="w-[16.5rem] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[246.3px] max-md:flex-1 max-md:whitespace-pre-wrap max-md:[word-break:break-word] max-md:[overflow-wrap:break-word] max-md:[text-wrap:initial] 2xl:w-[19.0375rem]">
          <h4 className="block [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-[1.625rem] font-medium leading-[2.25rem] max-md:text-[1.375rem] max-md:leading-[1.9375rem] 2xl:text-3xl 2xl:leading-10.5" data-component="heading">
            {"Premade "}
            <span className="inline text-color-003">
              Components
            </span>
          </h4>
        </div>
        <div className="w-[76%] h-px block relative grow shrink-0 basis-0 overflow-hidden bg-clr-5 max-md:w-[28%] max-md:grow-[initial] max-md:basis-[initial] md:max-lg:w-[59.5%] 2xl:w-[68%]" />
      </div>
      <div className="w-304 grid relative pb-15 justify-center shrink-0 gap-[1.5625rem] [grid-auto-rows:minmax(0px,_1fr)] grid-cols-2 max-md:w-[356.3px] max-md:grid-cols-1 md:max-lg:w-192 2xl:w-262.5 2xl:grid-cols-3">
        {mediaTileData.map((d, i) => <MediaTile key={i} d={d} styles={MediaTile_styles[i]} />)}
      </div>
    </div>
  );
}

import MediaTile, { type MediaTileData } from "../components/media-tile";
import { MediaTile_styles } from "../_styles";
const MediaTile_data: MediaTileData[] = [
    { href: "/templates/framerx", alt: "framer-featured-image", imgSrc: "/assets/cloned/images/2f7572ea8f5b.jpg", srcSet: "/assets/cloned/images/b7eb62b64225.jpg 853w, /assets/cloned/images/2f7572ea8f5b.jpg 1200w", description: "FramerX", description2: "Multipurpose Framer Portfolio Theme. " },
    { href: "/templates/buzzy-ad", alt: "buzzyad-featured-image", imgSrc: "/assets/cloned/images/8714907300fb.jpg", srcSet: "/assets/cloned/images/facf924c73a6.jpg 853w, /assets/cloned/images/8714907300fb.jpg 1200w", description: "Buzzy Ad", description2: "Framer Advertising Agency Theme. " },
    { href: "/templates/secure-web", alt: "securenet-featured-image", imgSrc: "/assets/cloned/images/1fb3a0e234f6.jpg", srcSet: "/assets/cloned/images/4a3a7476a33a.jpg 853w, /assets/cloned/images/1fb3a0e234f6.jpg 1200w", description: "Secure Web", description2: "Multipurpose Framer Security Theme. " },
    { href: "/templates/marketify", alt: "marketify-featured-image", imgSrc: "/assets/cloned/images/e9a4cc0c38f1.png", srcSet: "/assets/cloned/images/e9a4cc0c38f1.png 600w", description: "Marketify", description2: "Multipurpose Framer Marketing Agency Theme. " },
    { href: "/templates/scriptify", alt: "scriptify-featured-image", imgSrc: "/assets/cloned/images/6636c1897d20.jpg", srcSet: "/assets/cloned/images/fe82a93ef2f0.jpg 853w, /assets/cloned/images/6636c1897d20.jpg 1200w", description: "Scriptify", description2: "Multipurpose Framer Writing Theme. " },
    { href: "/templates/templify", alt: "templify-featured-image", imgSrc: "/assets/cloned/images/d021a16d61f4.jpg", srcSet: "/assets/cloned/images/32e66d740855.jpg 853w, /assets/cloned/images/d021a16d61f4.jpg 1200w", description: "Templify", description2: "Multipurpose Framer Digital Store Theme. " }
];
/** Premium Framer Templates section. */
export default function PremiumFramerTemplatesSection({ mediaTileData = MediaTile_data } = {}) {
  return (
    <div className="w-304 flex relative flex-col justify-center items-start content-start shrink-0 gap-7.5 max-md:w-[356.3px] md:max-lg:w-192 2xl:w-262.5 2xl:flex-1">
      <div className="w-full flex relative justify-start items-center content-center shrink-0 gap-7.5 max-md:gap-2.5">
        <div className="w-[19.9625rem] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[246.3px] max-md:flex-1 max-md:whitespace-pre-wrap max-md:[word-break:break-word] max-md:[overflow-wrap:break-word] max-md:[text-wrap:initial] 2xl:w-[368.5px]">
          <h4 className="block [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-[1.625rem] font-medium leading-[2.25rem] max-md:text-[1.375rem] max-md:leading-[1.9375rem] 2xl:text-3xl 2xl:leading-10.5" data-component="heading">
            {"Premium "}
            <span className="inline text-accent">
              {"Framer "}
            </span>
            Templates
          </h4>
        </div>
        <div className="w-[71.5%] h-px block relative grow shrink-0 basis-0 overflow-hidden bg-clr-5 max-md:w-[28%] max-md:grow-[initial] max-md:basis-[initial] md:max-lg:w-[52%] 2xl:w-[62%]" />
      </div>
      <div className="w-304 grid relative justify-center shrink-0 gap-[1.5625rem] [grid-auto-rows:minmax(0px,_1fr)] grid-cols-2 grid-rows-3 max-md:w-[356.3px] max-md:grid-cols-1 max-md:grid-rows-6 md:max-lg:w-192 2xl:w-262.5 2xl:grid-cols-3 2xl:grid-rows-2">
        {mediaTileData.map((d, i) => <MediaTile key={i} d={d} styles={MediaTile_styles[i]} />)}
      </div>
    </div>
  );
}

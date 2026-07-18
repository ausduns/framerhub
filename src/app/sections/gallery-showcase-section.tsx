import Icon6 from "../svgs/svg-icon6";
import MediaTile, { type MediaTileData } from "../ditto/components/media-tile";
import { MediaTile_styles } from "../_styles";
import Link from "next/link";
const MediaTile_data: MediaTileData[] = [
    { href: "/toolbox/framerauth", alt: "framer", imgSrc: "/assets/cloned/images/80d87c0e2f44.png", srcSet: "/assets/cloned/images/4aec3b6b9048.png 512w, /assets/cloned/images/b74626dd9658.png 1024w, /assets/cloned/images/80d87c0e2f44.png 1366w", alt2: "framer-logo", imgSrc2: "/assets/cloned/images/d86ca44cda2f.png", description: "FramerAuth", description2: "Membership", description3: "Create Member-Only Content In Framer" },
    { href: "/toolbox/framer", alt: "framer", imgSrc: "/assets/cloned/images/7dcb71c0a3f0.png", srcSet: "/assets/cloned/images/746287a06a64.png 512w, /assets/cloned/images/172dec388408.png 1024w, /assets/cloned/images/7dcb71c0a3f0.png 1348w", alt2: "framer-logo", imgSrc2: "/assets/cloned/images/5a985121d591.png", description: "Framer", description2: "Website Builder", description3: "Framer is where teams design and publish stunning sites." },
    { href: "/toolbox/squarespace", alt: "squarespace", imgSrc: "/assets/cloned/images/66408b1f1557.png", srcSet: "/assets/cloned/images/53e6f064a506.png 512w, /assets/cloned/images/ba196fa49815.png 1024w, /assets/cloned/images/66408b1f1557.png 1347w", alt2: "squarespace-logo", imgSrc2: "/assets/cloned/images/08ac78f261a1.png", description: "Squarespace", description2: "Website Builder", description3: "Choose a website template and start your free trial today." },
    { href: "/toolbox/hubspot", alt: "hubspot", imgSrc: "/assets/cloned/images/d447b19838ef.png", srcSet: "/assets/cloned/images/1a0c70ce9f15.png 512w, /assets/cloned/images/530e64369a72.png 1024w, /assets/cloned/images/d447b19838ef.png 1348w", alt2: "hubspot-logo", imgSrc2: "/assets/cloned/images/6b9c4e2dfa23.png", description: "Hubspot", description2: "Marketing", description3: "HubSpot's CRM platform you need to grow your business." },
    { href: "/toolbox/wise", alt: "wise", imgSrc: "/assets/cloned/images/0432ea63f4ae.png", srcSet: "/assets/cloned/images/5d554241b8f2.png 512w, /assets/cloned/images/1e3e8285507e.png 1024w, /assets/cloned/images/0432ea63f4ae.png 1352w", alt2: "wise-logo", imgSrc2: "/assets/cloned/images/5851ebef0a99.png", description: "Wise", description2: "Payment", description3: "Send money to family, and pay bills big and small from the US." },
    { href: "/toolbox/mailchimp", alt: "mailchimp", imgSrc: "/assets/cloned/images/171a18270d8b.png", srcSet: "/assets/cloned/images/7dbbd7aeb6ad.png 512w, /assets/cloned/images/b5ffd874759a.png 1024w, /assets/cloned/images/171a18270d8b.png 1352w", alt2: "mailchimp-logo", imgSrc2: "/assets/cloned/images/aa5255fcbd3e.png", description: "Mailchimp", description2: "Marketing", description3: "Use real-time behavior data and AI to convert." },
    { href: "/toolbox/clickup", alt: "clickup", imgSrc: "/assets/cloned/images/3a0c0f4e1adf.png", srcSet: "/assets/cloned/images/8410fa04ac59.png 512w, /assets/cloned/images/471058da182f.png 1024w, /assets/cloned/images/3a0c0f4e1adf.png 1346w", alt2: "clickup-logo", imgSrc2: "/assets/cloned/images/d154c6e4c41e.png", description: "Clickup", description2: "Productivity", description3: "With ClickUp™, Manage Everything In One Platform." },
    { href: "/toolbox/intercom", alt: "intercom", imgSrc: "/assets/cloned/images/9a6c244865dc.png", srcSet: "/assets/cloned/images/32a5898930a1.png 512w, /assets/cloned/images/d966ce59f0f3.png 1024w, /assets/cloned/images/9a6c244865dc.png 1346w", alt2: "intercom-logo", imgSrc2: "/assets/cloned/images/455cc3425fdc.png", description: "Intercom", description2: "Support", description3: "Intercom is the complete AI-first customer service solution." }
];
/** Gallery Showcase section. */
export default function GalleryShowcaseSection({ mediaTileData = MediaTile_data } = {}) {
  return (
    <section className="w-304 flex relative flex-col justify-start items-start content-start shrink-0 gap-7.5 max-md:w-[356.3px] md:max-lg:w-192 2xl:w-335">
      <div className="w-full flex relative justify-center items-center content-center shrink-0 gap-5 max-md:flex-col max-md:items-start max-md:content-start">
        <div className="w-[231.5px] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[11.8375rem] 2xl:w-[273.5px]">
          <h5 className="block [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-[1.375rem] font-bold leading-[1.9375rem] max-md:text-lg max-md:leading-[1.5625rem] 2xl:text-[1.625rem] 2xl:leading-[2.25rem]" data-component="heading">
            {"Today's "}
            <span className="inline text-accent">
              {"Featured "}
            </span>
            Tools
          </h5>
        </div>
        <div className="w-[65%] h-px block relative grow shrink-0 basis-0 overflow-hidden bg-color-003 max-md:hidden md:max-lg:w-[41.5%]" />
        <div className="w-[9.7rem] block relative shrink-0 max-md:w-[9.1125rem]">
          <Link className="flex relative pt-3 pb-[0.9375rem] px-[1.5625rem] rounded-[50px] justify-start items-center content-center gap-2.5 text-primary cursor-pointer after:content-[''] after:block after:absolute after:inset-0 after:h-[3.0875rem] after:rounded-tl-[50px] max-md:after:h-[2.9375rem]" data-component="link" href="/toolbox">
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
      <div className="w-304 grid relative justify-center shrink-0 gap-7.5 [grid-auto-rows:minmax(0px,_1fr)] grid-cols-2 max-md:w-[356.3px] max-md:grid-cols-1 md:max-lg:w-192 2xl:w-335 2xl:grid-cols-4">
        {mediaTileData.map((d, i) => <MediaTile key={i} d={d} styles={MediaTile_styles[i]} />)}
      </div>
    </section>
  );
}

import MediaTile, { type MediaTileData } from "../components/media-tile";
import { MediaTile_styles } from "../_styles";
const MediaTile_data: MediaTileData[] = [
    { href: "/toolbox/framerauth", alt: "framer", imgSrc: "/assets/cloned/images/80d87c0e2f44.png", srcSet: "/assets/cloned/images/4aec3b6b9048.png 512w, /assets/cloned/images/b74626dd9658.png 1024w, /assets/cloned/images/80d87c0e2f44.png 1366w", alt2: "framer-logo", imgSrc2: "/assets/cloned/images/d86ca44cda2f.png", description: "FramerAuth", description2: "Membership", description3: "Create Member-Only Content In Framer" },
    { href: "/toolbox/framer", alt: "framer", imgSrc: "/assets/cloned/images/7dcb71c0a3f0.png", srcSet: "/assets/cloned/images/746287a06a64.png 512w, /assets/cloned/images/172dec388408.png 1024w, /assets/cloned/images/7dcb71c0a3f0.png 1348w", alt2: "framer-logo", imgSrc2: "/assets/cloned/images/5a985121d591.png", description: "Framer", description2: "Website Builder", description3: "Framer is where teams design and publish stunning sites." },
    { href: "/toolbox/squarespace", alt: "squarespace", imgSrc: "/assets/cloned/images/66408b1f1557.png", srcSet: "/assets/cloned/images/53e6f064a506.png 512w, /assets/cloned/images/ba196fa49815.png 1024w, /assets/cloned/images/66408b1f1557.png 1347w", alt2: "squarespace-logo", imgSrc2: "/assets/cloned/images/08ac78f261a1.png", description: "Squarespace", description2: "Website Builder", description3: "Choose a website template and start your free trial today." },
    { href: "/toolbox/hubspot", alt: "hubspot", imgSrc: "/assets/cloned/images/d447b19838ef.png", srcSet: "/assets/cloned/images/1a0c70ce9f15.png 512w, /assets/cloned/images/530e64369a72.png 1024w, /assets/cloned/images/d447b19838ef.png 1348w", alt2: "hubspot-logo", imgSrc2: "/assets/cloned/images/6b9c4e2dfa23.png", description: "Hubspot", description2: "Marketing", description3: "HubSpot's CRM platform you need to grow your business." },
    { href: "/toolbox/wise", alt: "wise", imgSrc: "/assets/cloned/images/0432ea63f4ae.png", srcSet: "/assets/cloned/images/5d554241b8f2.png 512w, /assets/cloned/images/1e3e8285507e.png 1024w, /assets/cloned/images/0432ea63f4ae.png 1352w", alt2: "wise-logo", imgSrc2: "/assets/cloned/images/5851ebef0a99.png", description: "Wise", description2: "Payment", description3: "Send money to family, and pay bills big and small from the US." },
    { href: "/toolbox/mailchimp", alt: "mailchimp", imgSrc: "/assets/cloned/images/171a18270d8b.png", srcSet: "/assets/cloned/images/7dbbd7aeb6ad.png 512w, /assets/cloned/images/b5ffd874759a.png 1024w, /assets/cloned/images/171a18270d8b.png 1352w", alt2: "mailchimp-logo", imgSrc2: "/assets/cloned/images/aa5255fcbd3e.png", description: "Mailchimp", description2: "Marketing", description3: "Use real-time behavior data and AI to convert." },
    { href: "/toolbox/clickup", alt: "clickup", imgSrc: "/assets/cloned/images/3a0c0f4e1adf.png", srcSet: "/assets/cloned/images/8410fa04ac59.png 512w, /assets/cloned/images/471058da182f.png 1024w, /assets/cloned/images/3a0c0f4e1adf.png 1346w", alt2: "clickup-logo", imgSrc2: "/assets/cloned/images/d154c6e4c41e.png", description: "Clickup", description2: "Productivity", description3: "With ClickUp™, Manage Everything In One Platform." },
    { href: "/toolbox/intercom", alt: "intercom", imgSrc: "/assets/cloned/images/9a6c244865dc.png", srcSet: "/assets/cloned/images/32a5898930a1.png 512w, /assets/cloned/images/d966ce59f0f3.png 1024w, /assets/cloned/images/9a6c244865dc.png 1346w", alt2: "intercom-logo", imgSrc2: "/assets/cloned/images/455cc3425fdc.png", description: "Intercom", description2: "Support", description3: "Intercom is the complete AI-first customer service solution." },
    { href: "/toolbox/slack", alt: "slack", imgSrc: "/assets/cloned/images/2cfa4bcf1916.png", srcSet: "/assets/cloned/images/2a314c9a5525.png 512w, /assets/cloned/images/76762dfa885e.png 1024w, /assets/cloned/images/2cfa4bcf1916.png 1348w", alt2: "slack-logo", imgSrc2: "/assets/cloned/images/8e27541efdec.png", description: "Slack", description2: "Collaboration", description3: "Slack is a new way to communicate with your team." },
    { href: "/toolbox/shopify", alt: "shopify", imgSrc: "/assets/cloned/images/d176f207ce7e.png", srcSet: "/assets/cloned/images/c1eed809c55a.png 512w, /assets/cloned/images/3e6d31228076.png 1024w, /assets/cloned/images/d176f207ce7e.png 1348w", alt2: "shopify-logo", imgSrc2: "/assets/cloned/images/7462dbf13fe1.png", description: "Shopify", description2: "Website Builder", description3: "Try Shopify free and start a business or grow an existing one." }
];
/** Gallery Showcase section. */
export default function GalleryShowcaseSection({ mediaTileData = MediaTile_data } = {}) {
  return (
    <div className="w-304 flex relative flex-col justify-center items-start content-start shrink-0 gap-7.5 max-md:w-[356.3px] md:max-lg:w-192 2xl:w-262.5 2xl:flex-1">
      <div className="w-full flex relative justify-start items-center content-center shrink-0 gap-7.5 max-md:gap-2.5">
        <div className="w-[358.9px] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[246.3px] max-md:flex-1 max-md:whitespace-pre-wrap max-md:[word-break:break-word] max-md:[overflow-wrap:break-word] max-md:[text-wrap:initial] 2xl:w-[25.875rem]">
          <h4 className="block [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-[1.625rem] font-medium leading-[2.25rem] max-md:text-[1.375rem] max-md:leading-[1.9375rem] 2xl:text-3xl 2xl:leading-10.5" data-component="heading">
            {"Ultimate "}
            <span className="inline text-accent">
              {"Toolbox "}
            </span>
            for Designers
          </h4>
        </div>
        <div className="w-[68%] h-px block relative grow shrink-0 basis-0 overflow-hidden bg-clr-5 max-md:w-[28%] max-md:grow-[initial] max-md:basis-[initial] md:max-lg:w-[46.5%] 2xl:w-[57.5%]" />
      </div>
      <div className="w-304 grid relative justify-center shrink-0 gap-7.5 [grid-auto-rows:minmax(0px,_1fr)] grid-cols-2 max-md:w-[356.3px] max-md:grid-cols-1 md:max-lg:w-192 2xl:w-262.5 2xl:grid-cols-3">
        {mediaTileData.map((d, i) => <MediaTile key={i} d={d} styles={MediaTile_styles[i]} />)}
      </div>
    </div>
  );
}

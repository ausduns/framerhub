import DittoMotion from "../ditto/DittoMotion";
import Icon from "../svgs/svg-icon";
import Tile, { type TileData } from "./components/tile";
import Icon2 from "../svgs/svg-icon2";
import Icon3 from "../svgs/svg-icon3";
import Icon4 from "../svgs/svg-icon4";
import Icon5 from "../svgs/svg-icon5";
import Logo, { type LogoData } from "./components/logo";
import MediaTile, { type MediaTileData } from "./components/media-tile";
import Tile2, { type Tile2Data } from "./components/tile2";
import Icon6 from "../svgs/svg-icon6";
import Icon7 from "../svgs/svg-icon7";
import { Tile_styles, Logo_styles } from "./_styles";
import Link from "next/link";

const Tile_data: TileData[] = [
    { href: "/", description: "Home" },
    { href: "/toolbox", description: "Toolbox" },
    { href: "/templates", description: "Templates" },
    { href: "/components", description: "Components" },
    { href: "/inspiration", description: "Inspiration" },
    { href: "/review", description: "Reviews" }
];
const Logo_data: LogoData[] = [
    { imgSrc: "/assets/cloned/images/e6b0684e19d9.png", srcSet: "/assets/cloned/images/ba78349d54ca.png 512w, /assets/cloned/images/e6b0684e19d9.png 792w" },
    { imgSrc: "/assets/cloned/images/2883894c7dc5.png", srcSet: "/assets/cloned/images/b172e39199f1.png 512w, /assets/cloned/images/2883894c7dc5.png 848w" },
    { imgSrc: "/assets/cloned/images/6c25452964f5.png", srcSet: "/assets/cloned/images/07cae19b5f0b.png 512w, /assets/cloned/images/6c25452964f5.png 780w" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/d71d7ba75000.png", srcSet: "/assets/cloned/images/bbddaf2ae19a.png 512w, /assets/cloned/images/d71d7ba75000.png 716w" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/f24c57f8d6e0.png", srcSet: "/assets/cloned/images/868ee329ba2e.png 512w, /assets/cloned/images/f24c57f8d6e0.png 699w" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/9a959a179135.png", srcSet: "/assets/cloned/images/0dc92d3aa9eb.png 512w, /assets/cloned/images/9a959a179135.png 740w" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/e6b0684e19d9.png", srcSet: "/assets/cloned/images/ba78349d54ca.png 512w, /assets/cloned/images/e6b0684e19d9.png 792w" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/2883894c7dc5.png", srcSet: "/assets/cloned/images/b172e39199f1.png 512w, /assets/cloned/images/2883894c7dc5.png 848w" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/6c25452964f5.png", srcSet: "/assets/cloned/images/07cae19b5f0b.png 512w, /assets/cloned/images/6c25452964f5.png 780w" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/d71d7ba75000.png", srcSet: "/assets/cloned/images/bbddaf2ae19a.png 512w, /assets/cloned/images/d71d7ba75000.png 716w" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/f24c57f8d6e0.png", srcSet: "/assets/cloned/images/868ee329ba2e.png 512w, /assets/cloned/images/f24c57f8d6e0.png 699w" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/9a959a179135.png", srcSet: "/assets/cloned/images/0dc92d3aa9eb.png 512w, /assets/cloned/images/9a959a179135.png 740w" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/e6b0684e19d9.png", srcSet: "/assets/cloned/images/ba78349d54ca.png 512w, /assets/cloned/images/e6b0684e19d9.png 792w", kind: "image" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/2883894c7dc5.png", srcSet: "/assets/cloned/images/b172e39199f1.png 512w, /assets/cloned/images/2883894c7dc5.png 848w", kind: "image" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/6c25452964f5.png", srcSet: "/assets/cloned/images/07cae19b5f0b.png 512w, /assets/cloned/images/6c25452964f5.png 780w", kind: "image" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/d71d7ba75000.png", srcSet: "/assets/cloned/images/bbddaf2ae19a.png 512w, /assets/cloned/images/d71d7ba75000.png 716w", kind: "image" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/f24c57f8d6e0.png", srcSet: "/assets/cloned/images/868ee329ba2e.png 512w, /assets/cloned/images/f24c57f8d6e0.png 699w", kind: "image" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/9a959a179135.png", srcSet: "/assets/cloned/images/0dc92d3aa9eb.png 512w, /assets/cloned/images/9a959a179135.png 740w", kind: "image" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/e6b0684e19d9.png", srcSet: "/assets/cloned/images/ba78349d54ca.png 512w, /assets/cloned/images/e6b0684e19d9.png 792w", kind: "image" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/2883894c7dc5.png", srcSet: "/assets/cloned/images/b172e39199f1.png 512w, /assets/cloned/images/2883894c7dc5.png 848w", kind: "image" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/6c25452964f5.png", srcSet: "/assets/cloned/images/07cae19b5f0b.png 512w, /assets/cloned/images/6c25452964f5.png 780w", kind: "image" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/d71d7ba75000.png", srcSet: "/assets/cloned/images/bbddaf2ae19a.png 512w, /assets/cloned/images/d71d7ba75000.png 716w", kind: "image" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/f24c57f8d6e0.png", srcSet: "/assets/cloned/images/868ee329ba2e.png 512w, /assets/cloned/images/f24c57f8d6e0.png 699w", kind: "image" }
];
const MediaTile_data: MediaTileData[] = [
    { description: "What website components do you offer for sale?" },
    { description: "How can I use the Premium Sites from FramerHub?" },
    { description: "How do I use Sections and Components from FramerHub?" },
    { description: "What payment methods does FramerHub accept?" },
    { description: "Is there a subscription plan for accessing FramerHub templates?" }
];
const Tile2_data: Tile2Data[] = [
    { href: "/", description: "Home" },
    { href: "/membership", description: "Membership" },
    { href: "/review", description: "Testimonials" },
    { href: "/support", description: "Get Support" }
];
const Tile2_data2: Tile2Data[] = [
    { href: "/toolbox", description: "Toolbox" },
    { href: "/components", description: "Components" },
    { href: "/templates", description: "PRO Templates" },
    { href: "/inspiration", description: "Design Inspiration" }
];
const Tile2_data3: Tile2Data[] = [
    { href: "/signin", description: "Sign In" },
    { href: "/signup", description: "Activate License" },
    { href: "/reset-password", description: "Reset Password" }
];

export default function Page() {
  return (
    <>
      <div className="block" id="main">
        <div className="h-[93rem] min-h-screen flex relative py-[1.5625rem] flex-col justify-start items-center content-center gap-15 overflow-hidden bg-background max-md:h-[131.6rem] md:max-lg:h-[105.0375rem] 2xl:h-[75.3875rem]">
          <div className="w-full max-w-335 block relative shrink-0">
            <div className="contents">
              <nav className="w-320 h-[5.35rem] flex relative max-w-full py-[0.9375rem] px-7.5 rounded-[500px] justify-between items-center content-center bg-surface shadow-[var(--clr-0)_0px_5px_20px_0px] max-md:w-[23.4375rem] max-lg:h-[4.8125rem] max-lg:pt-5 max-lg:pb-7.5 max-lg:px-[1.5625rem] max-lg:flex-col max-lg:justify-start max-lg:items-start max-lg:content-start max-lg:gap-[1.5625rem] max-lg:overflow-hidden md:max-lg:w-192 2xl:w-335 after:content-[''] after:block after:absolute after:inset-0 after:rounded-tl-[500px]" data-component="nav">
                <div className="w-[13%] flex relative justify-start items-center content-center shrink-0 gap-7.5 max-lg:w-full max-lg:justify-between max-lg:gap-[initial] 2xl:w-[14%]">
                  <div className="hidden max-lg:w-[2.1875rem] max-lg:h-[2.1875rem] max-lg:block max-lg:relative max-lg:shrink-0 max-lg:order-[1] max-lg:cursor-pointer">
                    <div className="hidden">
                      <Icon />
                    </div>
                  </div>
                  <Link className="flex relative justify-start items-center content-center shrink-0 gap-2.5 text-primary cursor-pointer" data-component="link" href="/">
                    <div className="w-8.5 h-8.5 block relative rounded-[50px] shrink-0 aspect-square">
                      <div className="w-8.5 h-full block absolute top-0 rounded-[50px]">
                        <img className="w-full h-8.5 block rounded-[50px] overflow-clip object-cover" data-component="avatar" alt="" sizes="34px" src="/assets/cloned/images/914929c8651f.jpg" srcSet="/assets/cloned/images/50b45dedbd58.jpg 512w, /assets/cloned/images/efd073600391.jpg 1024w, /assets/cloned/images/169369e49256.jpg 2048w, /assets/cloned/images/914929c8651f.jpg 4096w" />
                      </div>
                    </div>
                    <div className="flex relative justify-center items-center content-center shrink-0">
                      <div className="w-[72.5px] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[59.3px] 2xl:w-[5.35rem]">
                        <h5 className="block text-color-001 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-[1.375rem] font-bold leading-[1.9375rem] max-md:text-lg max-md:leading-[1.5625rem] 2xl:text-[1.625rem] 2xl:leading-[2.25rem]" data-component="heading">
                          Framer
                        </h5>
                      </div>
                      <div className="w-[2.675rem] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[2.1875rem] 2xl:w-[50.5px]">
                        <h5 className="block text-accent [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-[1.375rem] font-bold leading-[1.9375rem] max-md:text-lg max-md:leading-[1.5625rem] 2xl:text-[1.625rem] 2xl:leading-[2.25rem]" data-component="heading">
                          <span className="inline-block [background-clip:text] [-webkit-background-clip:text] [-webkit-text-fill-color:var(--clr-1)]" style={{ backgroundImage: "linear-gradient(301deg, var(--accent) 0%, var(--clr-2) 100%)" }}>
                            Hub
                          </span>
                        </h5>
                      </div>
                    </div>
                  </Link>
                </div>
                <div className="w-[45.5%] flex relative py-2.5 px-5 rounded-[50px] justify-start items-center content-center shrink-0 bg-surface shadow-[var(--clr-0)_3px_3px_10px_0px] max-lg:w-full max-lg:px-2.5 max-lg:rounded-[20px] max-lg:flex-wrap 2xl:w-[43.5%] after:content-[''] after:block after:absolute after:inset-0 after:rounded-tl-[50px] max-lg:after:rounded-tl-[20px]">
                  {Tile_data.map((d, i) => <Tile key={i} d={d} styles={Tile_styles[i]} />)}
                </div>
                <div className="flex relative justify-center items-center content-center shrink-0 gap-2.5">
                  <div className="w-[2.8125rem] h-[2.8125rem] block relative z-1 rounded-[50px] shrink-0 overflow-hidden bg-surface shadow-[var(--clr-3)_4px_4px_10px_0px] cursor-pointer after:content-[''] after:block after:absolute after:inset-0 after:w-[2.8125rem] after:h-[2.8125rem] after:rounded-tl-[50px]">
                    <div className="w-[2.8125rem] h-full block absolute top-0 left-0 shrink-0">
                      <div className="h-full flex rounded-[10px] overflow-hidden">
                        <button className="w-full h-[2.8125rem] flex justify-center items-center text-center" data-component="button" aria-label="Search Icon">
                          <Icon2 />
                        </button>
                      </div>
                    </div>
                  </div>
                  <Link className="w-[2.8125rem] h-[2.8125rem] block relative z-1 rounded-[50px] shrink-0 overflow-hidden text-primary bg-surface shadow-[var(--clr-3)_4px_4px_10px_0px] cursor-pointer max-lg:hidden after:content-[''] after:block after:absolute after:inset-0 after:w-[2.8125rem] after:h-[2.8125rem] after:rounded-tl-[50px] max-lg:after:hidden" data-component="link" href="/signin" id="undefined-7q5m5n">
                    <div className="w-5.5 h-5.5 block absolute top-[11.5px] left-[11.5px] shrink-0 max-lg:hidden">
                      <div className="contents max-lg:hidden">
                        <Icon3 />
                      </div>
                    </div>
                  </Link>
                  <div className="w-[205.3px] block relative shrink-0 max-lg:w-[156.3px]">
                    <Link className="flex relative py-3 px-5 rounded-[50px] justify-center items-center content-center gap-[0.9375rem] overflow-hidden text-primary shadow-[var(--clr-4)_-3px_-3px_8px_0px_inset,var(--clr-0)_3px_3px_20px_0px] cursor-pointer max-lg:py-2 max-lg:px-4.5 max-lg:gap-2.5" style={{ backgroundImage: "linear-gradient(106deg, var(--accent) 0%, var(--clr-2) 100%)" }} data-component="link" href="/membership">
                      <div className="w-[120.3px] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap max-lg:w-[90.3px]">
                        <p className="block text-surface [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.375rem] max-lg:leading-6 max-lg:[font-size:inherit]">
                          Get Membership
                        </p>
                      </div>
                      <div className="w-[18%] h-7.5 block relative z-1 rounded-[50px] shrink-0 overflow-hidden bg-surface shadow-[var(--clr-0)_4px_4px_10px_0px] max-lg:w-1/6 max-lg:h-5">
                        <div className="w-4.5 h-4.5 block absolute top-1.5 left-1.5 shrink-0 max-lg:w-3 max-lg:h-3 max-lg:top-1 max-lg:left-1">
                          <div className="contents">
                            <Icon4 />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              </nav>
            </div>
          </div>
          <div className="h-[min-content] min-h-screen contents relative min-w-0 py-[1.5625rem] flex-col justify-start items-center content-center gap-15 overflow-hidden bg-background">
            <main className="w-304 flex relative max-w-335 p-10 rounded-[20px] flex-col justify-start items-start content-start shrink-0 gap-15 overflow-hidden bg-surface shadow-[var(--clr-0)_4px_4px_20px_0px] max-md:w-[356.3px] max-md:py-7.5 max-md:px-5 md:max-lg:w-192 2xl:w-335 2xl:[flex-direction:initial] after:content-[''] after:block after:absolute after:inset-0 after:rounded-tl-[20px] grid-cols-1 2xl:grid-cols-2">
              <div className="w-284 flex relative flex-col justify-start items-start content-start shrink-0 gap-10 max-md:w-[316.3px] md:max-lg:w-[40.6rem] 2xl:w-167.5 2xl:flex-1">
                <div className="w-284 flex relative flex-col justify-start items-start content-start shrink-0 gap-[0.9375rem] max-md:w-[316.3px] md:max-lg:w-[40.6rem] 2xl:w-167.5">
                  <div className="w-284 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px] md:max-lg:w-[40.6rem] 2xl:w-167.5">
                    <h2 className="block [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-4xl font-bold leading-[2.6875rem] max-md:text-[1.75rem] max-md:leading-[2.125rem] 2xl:text-[2.625rem] 2xl:leading-[3.125rem]" data-component="heading">
                      Frequently Asked Questions
                    </h2>
                  </div>
                  <div className="w-284 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px] md:max-lg:w-[40.6rem] 2xl:w-167.5">
                    <p className="block text-clr-5 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base leading-[1.625rem] 2xl:text-lg 2xl:leading-[1.8125rem]">
                      With an emphasis on innovation and user experience, our templates and components are meticulously crafted to streamline.
                    </p>
                  </div>
                  <div className="contents min-w-0">
                    <div className="block relative shrink-0">
                      <Link className="h-13.5 flex relative py-3 px-5 rounded-[50px] justify-center items-center content-center gap-[0.9375rem] overflow-hidden text-primary shadow-[var(--clr-4)_-3px_-3px_8px_0px_inset,var(--clr-0)_3px_3px_20px_0px] cursor-pointer" style={{ backgroundImage: "linear-gradient(106deg, var(--accent) 0%, var(--clr-2) 100%)" }} data-component="link" href="/membership">
                        <div className="w-[119.9px] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[6.5625rem]">
                          <p className="block text-surface [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.375rem] max-md:text-sm max-md:leading-[1.25rem]">
                            Get Started Now
                          </p>
                        </div>
                        <div className="w-7.5 h-7.5 block relative z-1 rounded-[50px] shrink-0 overflow-hidden bg-surface shadow-[var(--clr-0)_4px_4px_10px_0px]">
                          <div className="w-4.5 h-4.5 block absolute top-1.5 left-1.5 shrink-0">
                            <div className="contents">
                              <Icon5 />
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="w-full flex relative flex-col justify-center items-start content-start shrink-0 gap-2.5 overflow-hidden">
                  <div className="w-[19.0125rem] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[266.1px]">
                    <p className="block text-clr-6 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] max-md:text-sm max-md:leading-[1.375rem]">
                      Trusted by Over 1500+ Global Companies
                    </p>
                  </div>
                  {/* @ts-expect-error name attr is ditto scroll anchor */}
                  <div className="w-284 h-12.5 block relative shrink-0 max-md:w-[316.3px] md:max-lg:w-[40.6rem] 2xl:w-167.5" name="Client Logo">
                    <section className="h-full flex max-w-full max-h-full items-center justify-items-center overflow-hidden" style={{ maskImage: "linear-gradient(to right, var(--clr-1) 0%, var(--foreground) 5%, var(--foreground) 95%, var(--clr-1) 100%)" }}>
                      <ul className="h-12.5 flex relative right-549 -left-549 max-w-full max-h-full items-center gap-10 justify-items-center [list-style-type:none] list-outside transform-[matrix(1,0,0,1,249.987,0)] max-md:right-183 max-md:-left-183 max-md:transform-[matrix(1,0,0,1,255.821,0)] md:max-lg:right-366 md:max-lg:-left-366 md:max-lg:transform-[matrix(1,0,0,1,254.99,0)] 2xl:right-366 2xl:-left-366 2xl:transform-[matrix(1,0,0,1,258.323,0)]" data-ditto-id="motion-ul">
                        {Logo_data.map((d, i) => <Logo key={i} d={d} styles={Logo_styles[i]} />)}
                      </ul>
                    </section>
                  </div>
                </div>
              </div>
              <div className="w-full flex relative flex-col justify-center items-center content-center shrink-0 gap-2.5 2xl:w-[42%]">
                {MediaTile_data.map((d, i) => <MediaTile key={i} d={d} />)}
              </div>
            </main>
          </div>
          <div className="w-full max-w-335 block relative shrink-0 order-[1002]">
            <div className="contents">
              <footer className="w-320 flex relative max-w-full p-12.5 rounded-[20px] flex-col justify-start items-start content-start gap-10 bg-surface shadow-[var(--clr-0)_4px_4px_30px_0px] max-md:w-[23.4375rem] max-md:p-[1.5625rem] md:max-lg:w-192 md:max-lg:p-10 2xl:w-335 after:content-[''] after:block after:absolute after:inset-0 after:rounded-tl-[20px]">
                <Link className="flex relative justify-start items-center content-center shrink-0 gap-2.5 text-primary cursor-pointer" data-component="link" href="/">
                  <div className="w-8.5 h-8.5 block relative rounded-[50px] shrink-0 aspect-square">
                    <div className="w-8.5 h-full block absolute top-0 rounded-[50px]">
                      <img className="w-full h-8.5 block rounded-[50px] overflow-clip object-cover" data-component="avatar" alt="" sizes="34px" src="/assets/cloned/images/914929c8651f.jpg" srcSet="/assets/cloned/images/50b45dedbd58.jpg 512w, /assets/cloned/images/efd073600391.jpg 1024w, /assets/cloned/images/169369e49256.jpg 2048w, /assets/cloned/images/914929c8651f.jpg 4096w" />
                    </div>
                  </div>
                  <div className="flex relative justify-center items-center content-center shrink-0">
                    <div className="w-[72.5px] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[59.3px] 2xl:w-[5.35rem]">
                      <h5 className="block text-color-001 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-[1.375rem] font-bold leading-[1.9375rem] max-md:text-lg max-md:leading-[1.5625rem] 2xl:text-[1.625rem] 2xl:leading-[2.25rem]" data-component="heading">
                        Framer
                      </h5>
                    </div>
                    <div className="w-[2.675rem] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[2.1875rem] 2xl:w-[50.5px]">
                      <h5 className="block text-accent [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-[1.375rem] font-bold leading-[1.9375rem] max-md:text-lg max-md:leading-[1.5625rem] 2xl:text-[1.625rem] 2xl:leading-[2.25rem]" data-component="heading">
                        <span className="inline-block [background-clip:text] [-webkit-background-clip:text] [-webkit-text-fill-color:var(--clr-1)]" style={{ backgroundImage: "linear-gradient(301deg, var(--accent) 0%, var(--clr-2) 100%)" }}>
                          Hub
                        </span>
                      </h5>
                    </div>
                  </div>
                </Link>
                <div className="w-full flex relative justify-start items-start content-start shrink-0 gap-2.5 max-lg:flex-col max-lg:flex-wrap max-lg:gap-10">
                  <div className="w-[62%] flex relative justify-center items-start content-start grow shrink-0 basis-0 gap-2.5 max-lg:w-full max-md:flex-col max-md:gap-10 max-lg:grow-[initial] max-lg:basis-[initial] 2xl:w-[64%]">
                    <div className="w-[237.7px] flex relative flex-col justify-start items-start content-start grow shrink-0 basis-0 gap-5 max-md:w-[20.3125rem] max-md:grow-[initial] max-md:basis-[initial] md:max-lg:w-[222.7px] 2xl:w-[257.7px]">
                      <div className="w-[237.7px] flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[20.3125rem] md:max-lg:w-[222.7px] 2xl:w-[257.7px]">
                        <p className="block text-color-002 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-xl font-medium leading-7 max-md:text-lg max-md:leading-[1.5625rem] 2xl:text-[1.375rem] 2xl:leading-[1.9375rem]">
                          Company
                        </p>
                      </div>
                      <div className="w-[237.7px] flex relative flex-col justify-start items-start content-start shrink-0 gap-1.5 max-md:w-[20.3125rem] md:max-lg:w-[222.7px] 2xl:w-[257.7px]">
                        {Tile2_data.map((d, i) => <Tile2 key={i} d={d} />)}
                      </div>
                    </div>
                    <div className="w-[237.7px] flex relative flex-col justify-start items-start content-start grow shrink-0 basis-0 gap-5 max-md:w-[20.3125rem] max-md:grow-[initial] max-md:basis-[initial] md:max-lg:w-[222.7px] 2xl:w-[257.7px]">
                      <div className="w-[237.7px] flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[20.3125rem] md:max-lg:w-[222.7px] 2xl:w-[257.7px]">
                        <p className="block text-color-002 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-xl font-medium leading-7 max-md:text-lg max-md:leading-[1.5625rem] 2xl:text-[1.375rem] 2xl:leading-[1.9375rem]">
                          Products
                        </p>
                      </div>
                      <div className="w-[237.7px] flex relative flex-col justify-start items-start content-start shrink-0 gap-1.5 max-md:w-[20.3125rem] md:max-lg:w-[222.7px] 2xl:w-[257.7px]">
                        {Tile2_data2.map((d, i) => <Tile2 key={i} d={d} />)}
                      </div>
                    </div>
                    <div className="w-[237.7px] flex relative flex-col justify-start items-start content-start grow shrink-0 basis-0 gap-5 max-md:w-[20.3125rem] max-md:grow-[initial] max-md:basis-[initial] md:max-lg:w-[222.7px] 2xl:w-[257.7px]">
                      <div className="w-[237.7px] flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[20.3125rem] md:max-lg:w-[222.7px] 2xl:w-[257.7px]">
                        <p className="block text-color-002 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-xl font-medium leading-7 max-md:text-lg max-md:leading-[1.5625rem] 2xl:text-[1.375rem] 2xl:leading-[1.9375rem]">
                          Account
                        </p>
                      </div>
                      <div className="w-[237.7px] flex relative flex-col justify-start items-start content-start shrink-0 gap-1.5 max-md:w-[20.3125rem] md:max-lg:w-[222.7px] 2xl:w-[257.7px]">
                        {Tile2_data3.map((d, i) => <Tile2 key={i} d={d} />)}
                      </div>
                    </div>
                  </div>
                  <div className="w-[27.3125rem] flex relative flex-col justify-start items-start content-start shrink-0 gap-5 max-md:w-[20.3125rem] md:max-lg:w-172">
                    <div className="w-[27.3125rem] flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[20.3125rem] md:max-lg:w-172">
                      <p className="block text-color-002 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-xl font-medium leading-7 max-md:text-lg max-md:leading-[1.5625rem] 2xl:text-[1.375rem] 2xl:leading-[1.9375rem]">
                        Subscribe To Our Weekly Newsletter To Get The Latest Design Updates
                      </p>
                    </div>
                    <div className="w-[27.3125rem] block relative shrink-0 max-md:w-[20.3125rem] md:max-lg:w-172">
                      <div className="flex relative justify-center items-center">
                        <form className="w-full flex relative text-surface">
                          <input className="w-auto h-15.5 block py-5 pr-45 pl-5 rounded-[50px] overflow-clip text-muted-foreground [font-family:Manrope,_'Manrope_Placeholder',_sans-serif] text-base leading-4 bg-clr-7 shadow-[var(--clr-8)_0px_0px_0px_1px_inset] cursor-text" data-ditto-id="style-input" data-component="input" name="email" placeholder="Type Your Email" type="email" defaultValue="" />
                          <div className="w-40 h-12 block absolute top-[0.4375rem] right-[0.4375rem] min-w-0">
                            <input className="w-full h-12 inline-block z-1 px-[1.5625rem] rounded-[43px] overflow-clip [font-family:Manrope,_'Manrope_Placeholder',_sans-serif] text-base leading-4 text-center whitespace-pre text-nowrap bg-accent cursor-pointer" data-component="button" type="submit" value="Subscribe Now" />
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-full h-px block relative shrink-0 overflow-hidden bg-clr-8" />
                <div className="w-full flex relative justify-between items-center content-center shrink-0 max-lg:flex-col max-lg:justify-start max-lg:items-start max-lg:content-start max-lg:gap-5">
                  <div className="flex relative justify-center items-center content-center shrink-0 gap-2.5">
                    <div className="w-[2.3625rem] flex relative opacity-80 flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[33.1px]">
                      <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] max-md:text-sm max-md:leading-[1.375rem]">
                        <Link className="inline text-color-001 cursor-pointer hover:border-accent hover:text-accent hover:outline-accent hover:[text-decoration-color:var(--accent)]" data-component="link" href="/faq">
                          FAQs
                        </Link>
                      </p>
                    </div>
                    <div className="w-[1.8125rem] h-1 block relative shrink-0" aria-hidden="true">
                      <div className="block">
                        <Icon6 />
                      </div>
                    </div>
                    <div className="w-[4.975rem] flex relative opacity-80 flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[69.7px]">
                      <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] max-md:text-sm max-md:leading-[1.375rem]">
                        <Link className="inline text-color-001 cursor-pointer hover:border-accent hover:text-accent hover:outline-accent hover:[text-decoration-color:var(--accent)]" data-component="link" href="/changelog">
                          Changelog
                        </Link>
                      </p>
                    </div>
                    <div className="w-[1.8125rem] h-1 block relative shrink-0" aria-hidden="true">
                      <div className="block">
                        <Icon6 />
                      </div>
                    </div>
                    <div className="w-[7.225rem] flex relative opacity-80 flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[6.325rem]">
                      <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] max-md:text-sm max-md:leading-[1.375rem]">
                        <Link className="inline text-color-001 cursor-pointer hover:border-accent hover:text-accent hover:outline-accent hover:[text-decoration-color:var(--accent)]" data-component="link" href="/license">
                          Product License
                        </Link>
                      </p>
                    </div>
                  </div>
                  <div className="w-[17.5125rem] flex relative opacity-80 flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[245.1px]">
                    <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] max-md:text-sm max-md:leading-[1.375rem]">
                      Copyright © 2024 - All Right Reserved
                    </p>
                  </div>
                </div>
              </footer>
            </div>
          </div>
        </div>
        <div className="block" id="template-overlay" />
      </div>
      <div className="w-0 h-0 block absolute top-200 left-0 z-0 overflow-hidden" aria-hidden="true" id="svg-templates">
        <Icon7 />
        {" "}
      </div>
      {" "}
      <DittoMotion spec={{"waapi":[{"anchor":"motion-ul","keyframes":[{"offset":null,"easing":"linear","composite":"auto","transform":"translateX(0px)","computedOffset":0},{"offset":null,"easing":"linear","composite":"auto","transform":"translateX(2196px)","computedOffset":1}],"duration":43920,"delay":0,"easing":"linear","iterations":-1,"direction":"normal","fill":"auto"}],"rotators":[],"reveals":[],"marquees":[{"anchor":"motion-ul","pxPerSec":49,"periodPx":1810}]}} />
    </>
  );
}

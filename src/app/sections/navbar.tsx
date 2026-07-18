import Icon from "../svgs/svg-icon";
import Tile from "../ditto/components/tile";
import Icon2 from "../svgs/svg-icon2";
import Icon3 from "../svgs/svg-icon3";
import Icon4 from "../svgs/svg-icon4";
import { Tile_styles } from "../_styles";
import { tileData as tileDataContent } from "../content";
import Link from "next/link";
/** Top navigation bar. */
export default function Navbar({ tileData = tileDataContent } = {}) {
  return (
    <div className="w-320 max-w-full flex relative justify-center shrink-0 max-md:w-[23.4375rem] md:max-lg:w-192 2xl:w-335">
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
                  <h5 className="block text-color-002 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-[1.375rem] font-bold leading-[1.9375rem] max-md:text-lg max-md:leading-[1.5625rem] 2xl:text-[1.625rem] 2xl:leading-[2.25rem]" data-component="heading">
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
            {tileData.map((d, i) => <Tile key={i} d={d} styles={Tile_styles[i]} />)}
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
  );
}

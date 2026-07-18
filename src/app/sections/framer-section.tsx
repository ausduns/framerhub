import Tile3 from "../ditto/components/tile3";
import Icon10 from "../svgs/svg-icon10";
import { tile3Data as tile3DataContent, tile3Data2 as tile3Data2Content, tile3Data3 as tile3Data3Content } from "../content";
import Link from "next/link";
/** Framer section. */
export default function FramerSection({ tile3Data = tile3DataContent, tile3Data2 = tile3Data2Content, tile3Data3 = tile3Data3Content } = {}) {
  return (
    <div className="w-320 max-w-full flex relative justify-center shrink-0 order-[1002] max-md:w-[23.4375rem] md:max-lg:w-192 2xl:w-335">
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
          <div className="w-full flex relative justify-start items-start content-start shrink-0 gap-2.5 max-lg:flex-col max-lg:flex-wrap max-lg:gap-10">
            <div className="w-[62%] flex relative justify-center items-start content-start grow shrink-0 basis-0 gap-2.5 max-lg:w-full max-md:flex-col max-md:gap-10 max-lg:grow-[initial] max-lg:basis-[initial] 2xl:w-[64%]">
              <div className="w-[237.7px] flex relative flex-col justify-start items-start content-start grow shrink-0 basis-0 gap-5 max-md:w-[20.3125rem] max-md:grow-[initial] max-md:basis-[initial] md:max-lg:w-[222.7px] 2xl:w-[257.7px]">
                <div className="w-[237.7px] flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[20.3125rem] md:max-lg:w-[222.7px] 2xl:w-[257.7px]">
                  <p className="block text-color-001 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-xl font-medium leading-7 max-md:text-lg max-md:leading-[1.5625rem] 2xl:text-[1.375rem] 2xl:leading-[1.9375rem]">
                    Company
                  </p>
                </div>
                <div className="w-[237.7px] flex relative flex-col justify-start items-start content-start shrink-0 gap-1.5 max-md:w-[20.3125rem] md:max-lg:w-[222.7px] 2xl:w-[257.7px]">
                  {tile3Data.map((d, i) => <Tile3 key={i} d={d} />)}
                </div>
              </div>
              <div className="w-[237.7px] flex relative flex-col justify-start items-start content-start grow shrink-0 basis-0 gap-5 max-md:w-[20.3125rem] max-md:grow-[initial] max-md:basis-[initial] md:max-lg:w-[222.7px] 2xl:w-[257.7px]">
                <div className="w-[237.7px] flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[20.3125rem] md:max-lg:w-[222.7px] 2xl:w-[257.7px]">
                  <p className="block text-color-001 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-xl font-medium leading-7 max-md:text-lg max-md:leading-[1.5625rem] 2xl:text-[1.375rem] 2xl:leading-[1.9375rem]">
                    Products
                  </p>
                </div>
                <div className="w-[237.7px] flex relative flex-col justify-start items-start content-start shrink-0 gap-1.5 max-md:w-[20.3125rem] md:max-lg:w-[222.7px] 2xl:w-[257.7px]">
                  {tile3Data2.map((d, i) => <Tile3 key={i} d={d} />)}
                </div>
              </div>
              <div className="w-[237.7px] flex relative flex-col justify-start items-start content-start grow shrink-0 basis-0 gap-5 max-md:w-[20.3125rem] max-md:grow-[initial] max-md:basis-[initial] md:max-lg:w-[222.7px] 2xl:w-[257.7px]">
                <div className="w-[237.7px] flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[20.3125rem] md:max-lg:w-[222.7px] 2xl:w-[257.7px]">
                  <p className="block text-color-001 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-xl font-medium leading-7 max-md:text-lg max-md:leading-[1.5625rem] 2xl:text-[1.375rem] 2xl:leading-[1.9375rem]">
                    Account
                  </p>
                </div>
                <div className="w-[237.7px] flex relative flex-col justify-start items-start content-start shrink-0 gap-1.5 max-md:w-[20.3125rem] md:max-lg:w-[222.7px] 2xl:w-[257.7px]">
                  {tile3Data3.map((d, i) => <Tile3 key={i} d={d} />)}
                </div>
              </div>
            </div>
            <div className="w-[27.3125rem] flex relative flex-col justify-start items-start content-start shrink-0 gap-5 max-md:w-[20.3125rem] md:max-lg:w-172">
              <div className="w-[27.3125rem] flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[20.3125rem] md:max-lg:w-172">
                <p className="block text-color-001 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-xl font-medium leading-7 max-md:text-lg max-md:leading-[1.5625rem] 2xl:text-[1.375rem] 2xl:leading-[1.9375rem]">
                  Subscribe To Our Weekly Newsletter To Get The Latest Design Updates
                </p>
              </div>
              <div className="w-[27.3125rem] block relative shrink-0 max-md:w-[20.3125rem] md:max-lg:w-172">
                <div className="flex relative justify-center items-center">
                  <form className="w-full flex relative text-surface">
                    <input className="w-auto h-15.5 block py-5 pr-45 pl-5 rounded-[50px] overflow-clip text-muted-foreground [font-family:Manrope,_'Manrope_Placeholder',_sans-serif] text-base leading-4 bg-surface-2 shadow-[var(--color-003)_0px_0px_0px_1px_inset] cursor-text" data-ditto-id="style-input" data-component="input" name="email" placeholder="Type Your Email" type="email" defaultValue="" />
                    <div className="w-40 h-12 block absolute top-[0.4375rem] right-[0.4375rem] min-w-0">
                      <input className="w-full h-12 inline-block z-1 px-[1.5625rem] rounded-[43px] overflow-clip [font-family:Manrope,_'Manrope_Placeholder',_sans-serif] text-base leading-4 text-center whitespace-pre text-nowrap bg-accent cursor-pointer" data-component="button" type="submit" value="Subscribe Now" />
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full h-px block relative shrink-0 overflow-hidden bg-color-003" />
          <div className="w-full flex relative justify-between items-center content-center shrink-0 max-lg:flex-col max-lg:justify-start max-lg:items-start max-lg:content-start max-lg:gap-5">
            <div className="flex relative justify-center items-center content-center shrink-0 gap-2.5">
              <div className="w-[2.3625rem] flex relative opacity-80 flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[33.1px]">
                <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] max-md:text-sm max-md:leading-[1.375rem]">
                  <Link className="inline text-color-002 cursor-pointer hover:border-accent hover:text-accent hover:outline-accent hover:[text-decoration-color:var(--accent)]" data-component="link" href="/faq">
                    FAQs
                  </Link>
                </p>
              </div>
              <div className="w-[1.8125rem] h-1 block relative shrink-0" aria-hidden="true">
                <div className="block">
                  <Icon10 />
                </div>
              </div>
              <div className="w-[4.975rem] flex relative opacity-80 flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[69.7px]">
                <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] max-md:text-sm max-md:leading-[1.375rem]">
                  <Link className="inline text-color-002 cursor-pointer hover:border-accent hover:text-accent hover:outline-accent hover:[text-decoration-color:var(--accent)]" data-component="link" href="/changelog">
                    Changelog
                  </Link>
                </p>
              </div>
              <div className="w-[1.8125rem] h-1 block relative shrink-0" aria-hidden="true">
                <div className="block">
                  <Icon10 />
                </div>
              </div>
              <div className="w-[7.225rem] flex relative opacity-80 flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[6.325rem]">
                <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] max-md:text-sm max-md:leading-[1.375rem]">
                  <Link className="inline text-color-002 cursor-pointer hover:border-accent hover:text-accent hover:outline-accent hover:[text-decoration-color:var(--accent)]" data-component="link" href="/license">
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
  );
}

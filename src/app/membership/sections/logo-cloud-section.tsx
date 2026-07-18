import Icon5 from "../../svgs/svg-icon5";
import Icon6 from "../../svgs/svg-icon6";
import Logo from "../components/logo";
import Icon7 from "../../svgs/svg-icon7";
import Logo2, { type Logo2Data } from "../components/logo2";
import { Logo_styles, Logo2_styles } from "../_styles";
import { logos as logosContent } from "../content";
const Logo2_data: Logo2Data[] = [
    { imgSrc: "/assets/cloned/images/f24c57f8d6e0.png", srcSet: "/assets/cloned/images/868ee329ba2e.png 512w, /assets/cloned/images/f24c57f8d6e0.png 699w" },
    { imgSrc: "/assets/cloned/images/9a959a179135.png", srcSet: "/assets/cloned/images/0dc92d3aa9eb.png 512w, /assets/cloned/images/9a959a179135.png 740w" },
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
    { ariahidden: "true", imgSrc: "/assets/cloned/images/e6b0684e19d9.png", srcSet: "/assets/cloned/images/ba78349d54ca.png 512w, /assets/cloned/images/e6b0684e19d9.png 792w" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/2883894c7dc5.png", srcSet: "/assets/cloned/images/b172e39199f1.png 512w, /assets/cloned/images/2883894c7dc5.png 848w" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/6c25452964f5.png", srcSet: "/assets/cloned/images/07cae19b5f0b.png 512w, /assets/cloned/images/6c25452964f5.png 780w", kind: "image" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/d71d7ba75000.png", srcSet: "/assets/cloned/images/bbddaf2ae19a.png 512w, /assets/cloned/images/d71d7ba75000.png 716w", kind: "image" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/f24c57f8d6e0.png", srcSet: "/assets/cloned/images/868ee329ba2e.png 512w, /assets/cloned/images/f24c57f8d6e0.png 699w", kind: "image" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/9a959a179135.png", srcSet: "/assets/cloned/images/0dc92d3aa9eb.png 512w, /assets/cloned/images/9a959a179135.png 740w", kind: "image" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/e6b0684e19d9.png", srcSet: "/assets/cloned/images/ba78349d54ca.png 512w, /assets/cloned/images/e6b0684e19d9.png 792w", kind: "image" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/2883894c7dc5.png", srcSet: "/assets/cloned/images/b172e39199f1.png 512w, /assets/cloned/images/2883894c7dc5.png 848w", kind: "image" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/6c25452964f5.png", srcSet: "/assets/cloned/images/07cae19b5f0b.png 512w, /assets/cloned/images/6c25452964f5.png 780w", kind: "image" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/d71d7ba75000.png", srcSet: "/assets/cloned/images/bbddaf2ae19a.png 512w, /assets/cloned/images/d71d7ba75000.png 716w", kind: "image" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/f24c57f8d6e0.png", srcSet: "/assets/cloned/images/868ee329ba2e.png 512w, /assets/cloned/images/f24c57f8d6e0.png 699w", kind: "image" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/9a959a179135.png", srcSet: "/assets/cloned/images/0dc92d3aa9eb.png 512w, /assets/cloned/images/9a959a179135.png 740w", kind: "image" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/e6b0684e19d9.png", srcSet: "/assets/cloned/images/ba78349d54ca.png 512w, /assets/cloned/images/e6b0684e19d9.png 792w", kind: "image" }
];
/** Logo Cloud section. */
export default function LogoCloudSection({ logos = logosContent, logo2Data = Logo2_data } = {}) {
  return (
    <div className="w-full flex relative flex-col justify-center items-center content-center shrink-0 gap-5 2xl:w-[42%]">
      <div className="contents min-w-0">
        <div className="w-full block relative shrink-0">
          <div className="flex relative flex-col justify-center items-center content-center gap-2.5 overflow-hidden">
            <div className="w-full block relative shrink-0">
              <div className="flex relative p-5 rounded-[15px] flex-col justify-start items-start content-start gap-5 overflow-hidden bg-surface cursor-pointer after:content-[''] after:block after:absolute after:inset-0 after:h-[6.1625rem] after:rounded-tl-[15px] max-md:after:h-[5.9375rem] 2xl:after:h-[6.3375rem]">
                <div className="w-full flex relative justify-start items-center content-center shrink-0 gap-5">
                  <div className="w-[3.4375rem] h-[3.4375rem] flex relative rounded-[75px] justify-center items-center content-center shrink-0 gap-[0.9375rem] bg-clr-5 shadow-[var(--clr-3)_0px_-4.5px_9px_0px_inset]" style={{ backgroundImage: "linear-gradient(146deg, var(--clr-5) 0%, var(--clr-5) 100%)" }}>
                    <div className="w-10 h-10 block relative shrink-0">
                      <div className="contents">
                        <Icon5 />
                      </div>
                    </div>
                  </div>
                  <div className="w-[63.8125rem] flex relative flex-col justify-center items-start content-start grow shrink-0 basis-0 gap-[0.3125rem] max-md:w-[201.3px] md:max-lg:w-[33.4125rem] 2xl:w-[25.9375rem]">
                    <div className="w-[63.8125rem] flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[201.3px] md:max-lg:w-[33.4125rem] 2xl:w-[25.9375rem]">
                      <p className="block text-color-002 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-xl font-medium leading-7 max-md:text-lg max-md:leading-[1.5625rem] 2xl:text-[1.375rem] 2xl:leading-[1.9375rem]">
                        Monthly
                      </p>
                    </div>
                    <div className="w-[63.8125rem] flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[201.3px] md:max-lg:w-[33.4125rem] 2xl:w-[25.9375rem]">
                      <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] max-md:text-sm max-md:leading-[1.375rem]">
                        $29 per month
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full block relative shrink-0">
              <div className="flex relative p-5 rounded-[15px] flex-col justify-start items-start content-start gap-5 overflow-hidden bg-surface cursor-pointer after:content-[''] after:block after:absolute after:inset-0 after:rounded-tl-[15px]">
                <div className="w-full flex relative justify-start items-center content-center shrink-0 gap-5">
                  <div className="w-[3.4375rem] h-[3.4375rem] flex relative rounded-[75px] justify-center items-center content-center shrink-0 gap-[0.9375rem] shadow-[var(--clr-3)_0px_-4.5px_9px_0px_inset]" style={{ backgroundImage: "linear-gradient(146deg, var(--accent) 0%, var(--color-003) 100%)" }}>
                    <div className="w-7.5 h-7.5 block relative shrink-0">
                      <div className="contents">
                        <Icon6 />
                      </div>
                    </div>
                  </div>
                  <div className="w-[63.8125rem] flex relative flex-col justify-center items-start content-start grow shrink-0 basis-0 gap-[0.3125rem] max-md:w-[201.3px] md:max-lg:w-[33.4125rem] 2xl:w-[25.9375rem]">
                    <div className="w-[63.8125rem] flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[201.3px] md:max-lg:w-[33.4125rem] 2xl:w-[25.9375rem]">
                      <p className="block text-color-002 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-xl font-medium leading-7 max-md:text-lg max-md:leading-[1.5625rem] 2xl:text-[1.375rem] 2xl:leading-[1.9375rem]">
                        Annual - 5 months FREE
                      </p>
                    </div>
                    <div className="w-[63.8125rem] flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[201.3px] md:max-lg:w-[33.4125rem] 2xl:w-[25.9375rem]">
                      <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] max-md:text-sm max-md:leading-[1.375rem]">
                        $199/year, thats $16.58/month
                      </p>
                    </div>
                    <div className="w-[6.55rem] h-[2.225rem] flex absolute top-0 right-0 z-1 min-w-0 py-[0.3125rem] px-[0.9375rem] rounded-[50px] justify-center items-center content-center shrink-0 gap-2.5 max-md:hidden" style={{ backgroundImage: "linear-gradient(124deg, var(--accent) 0%, var(--color-003) 100%)" }}>
                      <div className="w-[4.675rem] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:hidden">
                        <p className="block text-surface [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] text-center max-md:hidden">
                          Best Value
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-full h-px block relative shrink-0 overflow-hidden bg-clr-6" />
                <div className="w-full flex relative flex-wrap justify-start items-start content-start shrink-0 gap-2.5">
                  {logos.map((d, i) => <Logo key={i} d={d} styles={Logo_styles[i]} />)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="contents min-w-0">
        <div className="w-full block relative shrink-0">
          <a className="h-15 flex relative py-[0.9375rem] px-5 rounded-[15px] justify-center items-center content-center gap-[0.9375rem] overflow-hidden text-primary shadow-[var(--clr-3)_-3px_-3px_8px_0px_inset,var(--clr-0)_3px_3px_20px_0px] cursor-pointer" style={{ backgroundImage: "linear-gradient(106deg, var(--accent) 0%, var(--color-003) 100%)" }} data-component="link" href="https://framerhubb.lemonsqueezy.com/buy/a3365536-bbcb-4422-9760-c31de991038a" rel="noopener" target="_blank">
            <div className="w-[9.825rem] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[8.6rem]">
              <p className="block text-surface [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.375rem] max-md:text-sm max-md:leading-[1.25rem]">
                Get A 7-Day Free Trial
              </p>
            </div>
            <div className="w-7.5 h-7.5 block relative z-1 rounded-[50px] shrink-0 overflow-hidden bg-surface shadow-[var(--clr-0)_4px_4px_10px_0px]">
              <div className="w-4.5 h-4.5 block absolute top-1.5 left-1.5 shrink-0">
                <div className="contents">
                  <Icon7 />
                </div>
              </div>
            </div>
          </a>
        </div>
      </div>
      <div className="w-[19.0125rem] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[266.1px]">
        <p className="block text-muted [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] max-md:text-sm max-md:leading-[1.375rem]">
          Trusted by Over 1500+ Global Companies
        </p>
      </div>
      {/* @ts-expect-error name attr is ditto scroll anchor */}
      <div className="w-284 h-12.5 block relative shrink-0 max-md:w-[316.3px] md:max-lg:w-[40.6rem] 2xl:w-132.5" name="Client Logo">
        <section className="h-full flex max-w-full max-h-full items-center justify-items-center overflow-hidden" style={{ maskImage: "linear-gradient(to right, var(--clr-1) 0%, var(--foreground) 15%, var(--foreground) 85%, var(--clr-1) 100%)" }}>
          <ul className="h-full flex relative right-549 -left-549 max-w-full max-h-full items-center gap-10 justify-items-center [list-style-type:none] list-outside transform-[matrix(1,0,0,1,18.3316,0)] max-md:right-183 max-md:-left-183 max-md:transform-[matrix(1,0,0,1,20.0028,0)] md:max-lg:right-366 md:max-lg:-left-366 md:max-lg:transform-[matrix(1,0,0,1,20.0005,0)] 2xl:right-366 2xl:-left-366 2xl:transform-[matrix(1,0,0,1,258.324,0)]" data-ditto-id="motion-ul">
            {logo2Data.map((d, i) => <Logo2 key={i} d={d} styles={Logo2_styles[i]} />)}
          </ul>
        </section>
      </div>
    </div>
  );
}

import Logo, { type LogoData } from "../components/logo";
import Icon5 from "../../svgs/svg-icon5";
import Icon6 from "../../svgs/svg-icon6";
import Icon7 from "../../svgs/svg-icon7";
import { Logo_styles } from "../_styles";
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
/** Hero section — the page's lead block. */
export default function HeroSection({ logoData = Logo_data } = {}) {
  return (
    <div className="w-284 flex relative flex-col justify-start items-start content-start shrink-0 gap-7.5 max-md:w-[316.3px] max-md:gap-12.5 md:max-lg:w-[40.6rem] 2xl:w-142.5 2xl:flex-1 2xl:gap-12.5">
      <div className="w-284 flex relative flex-col justify-start items-start content-start shrink-0 gap-[0.9375rem] max-md:w-[316.3px] md:max-lg:w-[40.6rem] 2xl:w-142.5">
        <div className="w-284 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px] md:max-lg:w-[40.6rem] 2xl:w-142.5">
          <h2 className="block [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-4xl font-bold leading-[2.6875rem] max-md:text-[1.75rem] max-md:leading-[2.125rem] 2xl:text-[2.625rem] 2xl:leading-[3.125rem]" data-component="heading">
            Meet Fastest Support
          </h2>
        </div>
        <div className="w-284 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px] md:max-lg:w-[40.6rem] 2xl:w-142.5">
          <p className="block text-clr-5 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base leading-[1.625rem] 2xl:text-lg 2xl:leading-[1.8125rem]">
            Experience the convenience of seamless integration and stay ahead of the curve with our exclusive offerings.
          </p>
        </div>
      </div>
      <div className="w-full flex relative flex-col justify-center items-start content-start shrink-0 gap-2.5 overflow-hidden">
        <div className="w-[19.0125rem] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[266.1px]">
          <p className="block text-muted [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] max-md:text-sm max-md:leading-[1.375rem]">
            Trusted by Over 1500+ Global Companies
          </p>
        </div>
        {/* @ts-expect-error name attr is ditto scroll anchor */}
        <div className="w-284 h-12.5 block relative shrink-0 max-md:w-[316.3px] md:max-lg:w-[40.6rem] 2xl:w-142.5" name="Client Logo">
          <section className="h-full flex max-w-full max-h-full items-center justify-items-center overflow-hidden" style={{ maskImage: "linear-gradient(to right, var(--clr-1) 0%, var(--foreground) 5%, var(--foreground) 95%, var(--clr-1) 100%)" }}>
            <ul className="h-12.5 flex relative right-549 -left-549 max-w-full max-h-full items-center gap-10 justify-items-center [list-style-type:none] list-outside transform-[matrix(1,0,0,1,251.657,0)] max-md:right-183 max-md:-left-183 max-md:transform-[matrix(1,0,0,1,255.824,0)] md:max-lg:right-366 md:max-lg:-left-366 md:max-lg:transform-[matrix(1,0,0,1,257.49,0)] 2xl:right-366 2xl:-left-366 2xl:transform-[matrix(1,0,0,1,258.323,0)]" data-ditto-id="motion-ul">
              {logoData.map((d, i) => <Logo key={i} d={d} styles={Logo_styles[i]} />)}
            </ul>
          </section>
        </div>
      </div>
      <div className="w-full h-px block relative shrink-0 overflow-hidden bg-clr-6" />
      <div className="w-full flex relative justify-center items-center content-center shrink-0 gap-2.5 overflow-hidden max-md:flex-col max-md:items-start max-md:content-start max-md:gap-5">
        <div className="contents min-w-0">
          <div className="w-93 block relative grow shrink-0 basis-0 max-md:w-[316.3px] max-md:grow-[initial] max-md:basis-[initial] md:max-lg:w-[209.9px] 2xl:w-[183.3px]">
            <div className="flex relative flex-col justify-start items-start content-start gap-5">
              <div className="w-12.5 h-12.5 flex relative p-2.5 rounded-[50px] justify-center items-center content-center shrink-0 gap-2.5 shadow-[var(--clr-7)_-2px_-3px_6px_0px_inset]" style={{ backgroundImage: "linear-gradient(116.138deg, var(--clr-2) 0%, var(--accent) 100%)" }}>
                <div className="w-6.5 h-6.5 block relative shrink-0">
                  <div className="contents">
                    <Icon5 />
                  </div>
                </div>
              </div>
              <div className="w-93 flex relative flex-col justify-start items-start content-start shrink-0 gap-[0.3125rem] max-md:w-[316.3px] md:max-lg:w-[209.9px] 2xl:w-[183.3px]">
                <div className="w-93 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px] md:max-lg:w-[209.9px] 2xl:w-[183.3px]">
                  <p className="block text-muted [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] max-md:text-sm max-md:leading-[1.375rem]">
                    Office Hours
                  </p>
                </div>
                <div className="w-93 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px] md:max-lg:w-[209.9px] 2xl:w-[183.3px]">
                  <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-sm font-medium leading-[1.25rem] max-md:leading-[1.0625rem] max-md:[font-size:inherit]">
                    <a className="inline text-color-001 cursor-pointer hover:border-accent hover:text-accent hover:outline-accent hover:[text-decoration-color:var(--accent)]">
                      1522 Cohoe Ct, Kenai, Alaska 99611, USA
                    </a>
                  </p>
                </div>
                <div className="w-93 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px] md:max-lg:w-[209.9px] 2xl:w-[183.3px]">
                  <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-sm font-medium leading-[1.25rem] max-md:leading-[1.0625rem] max-md:[font-size:inherit]" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="contents min-w-0">
          <div className="w-93 block relative grow shrink-0 basis-0 max-md:w-[316.3px] max-md:grow-[initial] max-md:basis-[initial] md:max-lg:w-[209.9px] 2xl:w-[183.3px]">
            <div className="flex relative flex-col justify-start items-start content-start gap-5">
              <div className="w-12.5 h-12.5 flex relative p-2.5 rounded-[50px] justify-center items-center content-center shrink-0 gap-2.5 shadow-[var(--clr-7)_-2px_-3px_6px_0px_inset]" style={{ backgroundImage: "linear-gradient(116.138deg, var(--clr-2) 0%, var(--accent) 100%)" }}>
                <div className="w-6.5 h-6.5 block relative shrink-0">
                  <div className="contents">
                    <Icon6 />
                  </div>
                </div>
              </div>
              <div className="w-93 flex relative flex-col justify-start items-start content-start shrink-0 gap-[0.3125rem] max-md:w-[316.3px] md:max-lg:w-[209.9px] 2xl:w-[183.3px]">
                <div className="w-93 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px] md:max-lg:w-[209.9px] 2xl:w-[183.3px]">
                  <p className="block text-muted [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] max-md:text-sm max-md:leading-[1.375rem]">
                    Email Us
                  </p>
                </div>
                <div className="w-93 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px] md:max-lg:w-[209.9px] 2xl:w-[183.3px]">
                  <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-sm font-medium leading-[1.25rem] max-md:leading-[1.0625rem] max-md:[font-size:inherit]">
                    <a className="inline text-color-001 cursor-pointer hover:border-accent hover:text-accent hover:outline-accent hover:[text-decoration-color:var(--accent)]" data-component="link" href="mailto:info@company.com" rel="noopener">
                      help@company.com
                    </a>
                  </p>
                </div>
                <div className="w-93 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px] md:max-lg:w-[209.9px] 2xl:w-[183.3px]">
                  <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-sm font-medium leading-[1.25rem] max-md:leading-[1.0625rem] max-md:[font-size:inherit]">
                    <a className="inline text-color-001 cursor-pointer hover:border-accent hover:text-accent hover:outline-accent hover:[text-decoration-color:var(--accent)]" data-component="link" href="mailto:info@company.com" rel="noopener">
                      info@company.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="contents min-w-0">
          <div className="w-93 block relative grow shrink-0 basis-0 max-md:w-[316.3px] max-md:grow-[initial] max-md:basis-[initial] md:max-lg:w-[209.9px] 2xl:w-[183.3px]">
            <div className="flex relative flex-col justify-start items-start content-start gap-5">
              <div className="w-12.5 h-12.5 flex relative p-2.5 rounded-[50px] justify-center items-center content-center shrink-0 gap-2.5 shadow-[var(--clr-7)_-2px_-3px_6px_0px_inset]" style={{ backgroundImage: "linear-gradient(116.138deg, var(--clr-2) 0%, var(--accent) 100%)" }}>
                <div className="w-6.5 h-6.5 block relative shrink-0">
                  <div className="contents">
                    <Icon7 />
                  </div>
                </div>
              </div>
              <div className="w-93 flex relative flex-col justify-start items-start content-start shrink-0 gap-[0.3125rem] max-md:w-[316.3px] md:max-lg:w-[209.9px] 2xl:w-[183.3px]">
                <div className="w-93 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px] md:max-lg:w-[209.9px] 2xl:w-[183.3px]">
                  <p className="block text-muted [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] max-md:text-sm max-md:leading-[1.375rem]">
                    Call Us
                  </p>
                </div>
                <div className="w-93 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px] md:max-lg:w-[209.9px] 2xl:w-[183.3px]">
                  <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-sm font-medium leading-[1.25rem] max-md:leading-[1.0625rem] max-md:[font-size:inherit]">
                    <a className="inline text-color-001 cursor-pointer hover:border-accent hover:text-accent hover:outline-accent hover:[text-decoration-color:var(--accent)]" data-component="link" href="tel:+(907) 822-3177 " rel="noopener">
                      {"+(907) 822-3177 "}
                    </a>
                  </p>
                </div>
                <div className="w-93 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px] md:max-lg:w-[209.9px] 2xl:w-[183.3px]">
                  <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-sm font-medium leading-[1.25rem] max-md:leading-[1.0625rem] max-md:[font-size:inherit]">
                    <a className="inline text-color-001 cursor-pointer hover:border-accent hover:text-accent hover:outline-accent hover:[text-decoration-color:var(--accent)]" data-component="link" href="tel:+(907) 822-3177 " rel="noopener">
                      +(907) 262-2578
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

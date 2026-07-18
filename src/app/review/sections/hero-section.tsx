import Logo, { type LogoData } from "../components/logo";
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
    <div className="w-284 flex relative flex-col justify-start items-start content-start shrink-0 gap-10 max-md:w-[316.3px] md:max-lg:w-[40.6rem] 2xl:w-175">
      <div className="w-284 flex relative flex-col justify-start items-start content-start shrink-0 gap-[0.9375rem] max-md:w-[316.3px] md:max-lg:w-[40.6rem] 2xl:w-175">
        <div className="w-284 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px] md:max-lg:w-[40.6rem] 2xl:w-175">
          <h2 className="block [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-4xl font-bold leading-[2.6875rem] max-md:text-[1.75rem] max-md:leading-[2.125rem] 2xl:text-[2.625rem] 2xl:leading-[3.125rem]" data-component="heading">
            Over 3900+ Happy Customers
          </h2>
        </div>
        <div className="w-284 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px] md:max-lg:w-[40.6rem] 2xl:w-175">
          <p className="block text-clr-5 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base leading-[1.625rem] 2xl:text-lg 2xl:leading-[1.8125rem]">
            With an emphasis on innovation and user experience, our templates and components are meticulously crafted to streamline your workflow and elevate your designs to new heights.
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
        <div className="w-284 h-12.5 block relative shrink-0 max-md:w-[316.3px] md:max-lg:w-[40.6rem] 2xl:w-175" name="Client Logo">
          <section className="h-full flex max-w-full max-h-full items-center justify-items-center overflow-hidden" style={{ maskImage: "linear-gradient(to right, var(--clr-1) 0%, var(--foreground) 5%, var(--foreground) 95%, var(--clr-1) 100%)" }}>
            <ul className="h-12.5 flex relative right-549 -left-549 max-w-full max-h-full items-center gap-10 justify-items-center [list-style-type:none] list-outside transform-[matrix(1,0,0,1,254.985,0)] max-md:right-183 max-md:-left-183 max-md:transform-[matrix(1,0,0,1,256.655,0)] md:max-lg:right-366 md:max-lg:-left-366 md:max-lg:transform-[matrix(1,0,0,1,255.828,0)] 2xl:right-366 2xl:-left-366 2xl:transform-[matrix(1,0,0,1,254.152,0)]" data-ditto-id="motion-ul">
              {logoData.map((d, i) => <Logo key={i} d={d} styles={Logo_styles[i]} />)}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

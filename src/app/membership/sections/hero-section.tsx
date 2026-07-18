import Illustration from "../../svgs/svg-illustration";
import Illustration2 from "../../svgs/svg-illustration2";
/** Hero section — the page's lead block. */
export default function HeroSection() {
  return (
    <div className="w-284 flex relative flex-col justify-start items-start content-start shrink-0 gap-10 max-md:w-[316.3px] md:max-lg:w-[40.6rem] 2xl:w-167.5 2xl:flex-1">
      <div className="w-full flex relative flex-col justify-start items-start content-start shrink-0 gap-[0.9375rem]">
        <div className="w-[4.3125rem] h-[4.3125rem] block relative shrink-0" aria-hidden="true">
          <div className="block">
            <Illustration />
          </div>
        </div>
        <div className="w-284 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px] md:max-lg:w-[40.6rem] 2xl:w-167.5">
          <h2 className="block [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-4xl font-bold leading-[2.6875rem] max-md:text-[1.75rem] max-md:leading-[2.125rem] 2xl:text-[2.625rem] 2xl:leading-[3.125rem]" data-component="heading">
            Unlock All PRO Components
          </h2>
        </div>
        <div className="w-284 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px] md:max-lg:w-[40.6rem] 2xl:w-167.5">
          <p className="block text-clr-4 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base leading-[1.625rem] 2xl:text-lg 2xl:leading-[1.8125rem]">
            With an emphasis on innovation and user experience, our templates and components are meticulously crafted to streamline your workflow.
          </p>
        </div>
      </div>
      <div className="contents min-w-0">
        <div className="w-140 block relative shrink-0 max-md:w-[316.3px]">
          <div className="flex relative justify-start items-center content-center gap-[1.5625rem] max-md:flex-col">
            <div className="w-full h-57.5 block relative rounded-[20px] grow shrink-0 basis-0 max-md:grow-[initial] max-md:shrink-[initial] max-md:basis-[initial]">
              <div className="h-full block absolute top-0 inset-x-0 rounded-[20px]">
                <img className="w-full h-57.5 block rounded-[20px] overflow-clip object-cover" data-component="image" alt="" sizes="max((560px - 25px) / 2, 1px)" src="/assets/cloned/images/62ce23df44b4.jpg" srcSet="/assets/cloned/images/9a31ddf2aa52.jpg 512w, /assets/cloned/images/304933123785.jpg 1024w, /assets/cloned/images/6f5a8d7efb6d.jpg 2048w, /assets/cloned/images/62ce23df44b4.jpg 3648w" />
              </div>
            </div>
            <div className="flex relative flex-col justify-center items-start content-start grow shrink-0 basis-0 gap-[0.9375rem] max-md:grow-[initial] max-md:shrink-[initial] max-md:basis-[initial]">
              <div className="w-32.5 h-[1.1875rem] block relative shrink-0" aria-hidden="true">
                <div className="block">
                  <Illustration2 />
                </div>
              </div>
              <div className="w-[267.5px] flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px]">
                <p className="block text-muted [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] max-md:text-sm max-md:leading-[1.375rem]">
                  Whether I'm working on a personal project or collaborating with a team, FramerHub never disappoints. It's truly a designer's paradise!
                </p>
              </div>
              <div className="flex relative justify-start items-center content-center shrink-0 gap-4">
                <div className="w-[80.7px] flex relative flex-col justify-center shrink-0 whitespace-pre text-nowrap max-md:w-[4.4125rem] 2xl:w-[5.675rem]">
                  <p className="block text-color-002 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.375rem] max-md:text-sm max-md:leading-[1.25rem] 2xl:text-lg 2xl:leading-[1.5625rem]">
                    Martin Saw
                  </p>
                </div>
                <div className="w-[64.3px] flex relative opacity-80 flex-col justify-center shrink-0 whitespace-pre text-nowrap max-md:w-[55.1px]">
                  <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-sm font-medium leading-[1.25rem] max-md:leading-[1.0625rem] max-md:[font-size:inherit]">
                    Framify.co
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

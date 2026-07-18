import Icon5 from "../../svgs/svg-icon5";
import Illustration from "../../svgs/svg-illustration";
/** Framerhub Has Been section. */
export default function FramerhubHasBeenSection() {
  return (
    <div className="w-full flex relative flex-col justify-start items-center content-center shrink-0 gap-10 2xl:gap-15 2xl:[flex-direction:initial]">
      <div className="w-full flex relative flex-col justify-start items-start content-start shrink-0 gap-[1.5625rem] 2xl:w-[67.5%] 2xl:flex-1">
        <div className="w-17.5 h-17.5 flex relative p-2.5 rounded-[50px] justify-center items-center content-center shrink-0 gap-2.5 aspect-square shadow-[var(--clr-7)_-2px_-3px_6px_0px_inset]" style={{ backgroundImage: "linear-gradient(116.138deg, var(--clr-2), var(--accent))" }}>
          <div className="w-9 h-9 block relative shrink-0 transform-[matrix(-1,0,0,-1,0,0)] origin-[18px_18px]">
            <div className="contents">
              <Icon5 />
            </div>
          </div>
        </div>
        <div className="w-32.5 h-[1.1875rem] block relative shrink-0" aria-hidden="true">
          <div className="block">
            <Illustration />
          </div>
        </div>
        <div className="w-284 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px] md:max-lg:w-[40.6rem] 2xl:w-212.5">
          <h5 className="block [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-[1.375rem] font-bold leading-[1.9375rem] max-md:text-lg max-md:leading-[1.5625rem] 2xl:text-[1.625rem] 2xl:leading-[2.25rem]" data-component="heading">
            FramerHub has been an invaluable resource for me as a designer. The vast collection of Framer templates and components has saved me countless hours of work, allowing me to focus more on creativity and innovation. I highly recommend FramerHub to any designer looking to streamline their workflow and elevate their projects.
          </h5>
        </div>
      </div>
      <div className="contents min-w-0">
        <div className="w-284 flex relative pt-75 pb-7.5 px-7.5 rounded-[30px] flex-col justify-end items-center content-center shrink-0 gap-2.5 overflow-hidden max-md:w-[316.3px] md:max-lg:w-[40.6rem] 2xl:w-87.5 2xl:pt-7.5 2xl:self-stretch">
          <div className="w-284 h-full block absolute top-0 left-0 min-w-0 rounded-[30px] max-md:w-[316.3px] md:max-lg:w-[40.6rem] 2xl:w-87.5">
            <img className="w-full h-96.5 block rounded-[30px] overflow-clip object-cover object-[50.8%_28.9%] max-md:h-95 max-md:object-[50%_0%] 2xl:h-[20.0625rem] 2xl:object-[50%_0%]" data-component="image" alt="" sizes="calc(min(100vw * 0.95, 1340px) - 80px)" src="/assets/cloned/images/2aad1bdedaf8.jpg" srcSet="/assets/cloned/images/7fb569398969.jpg 682w, /assets/cloned/images/7b02319726d0.jpg 1365w, /assets/cloned/images/dbf9699e2c90.jpg 2730w, /assets/cloned/images/2aad1bdedaf8.jpg 3744w" />
          </div>
          <div className="w-269 flex relative flex-col justify-start items-start content-start shrink-0 gap-[0.3125rem] max-md:w-[256.3px] md:max-lg:w-[36.85rem] 2xl:w-72.5">
            <div className="w-269 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[256.3px] md:max-lg:w-[36.85rem] 2xl:w-72.5">
              <p className="block text-surface [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-lg font-medium leading-[1.5625rem] max-md:text-base max-md:leading-[1.375rem] 2xl:text-xl 2xl:leading-7">
                Benjamin
              </p>
            </div>
            <div className="w-269 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[256.3px] md:max-lg:w-[36.85rem] 2xl:w-72.5">
              <p className="block text-clr-8 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] max-md:text-sm max-md:leading-[1.375rem]">
                Website Designer
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

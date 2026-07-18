import Icon7 from "../svgs/svg-icon7";
import Icon8 from "../svgs/svg-icon8";
import Card3 from "../ditto/components/card3";
import { Card3_meta } from "../ditto-meta";
import { Card3_styles } from "../_styles";
import { cards3 as cardsContent } from "../content";
import Link from "next/link";
/** One Membership With section. */
export default function OneMembershipWithSection({ cards = cardsContent } = {}) {
  return (
    <section className="w-full h-178 flex relative pt-15 pr-15 pl-12.5 rounded-[30px] flex-col justify-start items-start content-start shrink-0 overflow-hidden transform-[matrix3d(1,0,0,0,0,1,0,0,0,0,1,-0.000833333,0,0,0,1)] origin-[608px_356px] max-md:h-175 max-md:p-7.5 max-md:origin-[178.125px_350px] md:max-lg:origin-[364.797px_356px] 2xl:h-[30.6rem] 2xl:py-25 2xl:px-17.5 2xl:origin-[670px_244.797px] after:content-[''] after:block after:absolute after:inset-0 after:rounded-tl-[30px]" style={{ backgroundImage: "linear-gradient(106deg, var(--accent) 0%, var(--clr-2) 100%)" }} id="hero-1">
      <div className="flex relative z-9 flex-col justify-center items-start content-start shrink-0 gap-[0.9375rem]">
        <div className="flex relative py-2.5 px-5 rounded-[50px] justify-center items-center content-center shrink-0 gap-2.5 overflow-hidden bg-clr-9 transform-[matrix3d(1,0,0,0,0,1,0,0,0,0,1,-0.000833333,0,0,0,1)] origin-[134.406px_22.7969px] max-md:origin-[121.977px_21.2031px]">
          <div className="w-5 h-5 block relative shrink-0">
            <div className="contents">
              <Icon7 />
            </div>
          </div>
          <div className="w-[12.425rem] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[10.875rem]">
            <p className="block text-surface-2 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] text-left max-md:text-sm max-md:leading-[1.375rem]">
              A Next Level Framer Library
            </p>
          </div>
        </div>
        <div className="w-125 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] transform-[matrix3d(1,0,0,0,0,1,0,0,0,0,1,-0.000833333,0,0,0,1)] origin-[250px_43.2031px] max-md:w-[296.3px] max-md:origin-[148.125px_33.5938px] 2xl:w-130 2xl:origin-[260px_50.4062px]">
          <h2 className="block text-surface [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-4xl font-bold leading-[2.6875rem] max-md:text-[1.75rem] max-md:leading-[2.125rem] 2xl:text-[2.625rem] 2xl:leading-[3.125rem]" data-component="heading">
            One Membership with Unlimited Access
          </h2>
        </div>
        <div className="w-125 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] transform-[matrix3d(1,0,0,0,0,1,0,0,0,0,1,-0.000833333,0,0,0,1)] origin-[250px_25.5938px] max-md:w-[296.3px] max-md:origin-[148.125px_33.6094px] 2xl:w-130 2xl:origin-[260px_25.5938px]">
          <p className="block text-surface-2 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] text-left max-md:text-sm max-md:leading-[1.375rem]">
            We pride ourselves on offering a diverse array of top-tier resources tailored to meet the dynamic needs of modern designers like you.
          </p>
        </div>
        <div className="w-[195.9px] block relative shrink-0 transform-[matrix3d(1,0,0,0,0,1,0,0,0,0,1,-0.000833333,0,0,0,1)] origin-[97.9453px_23.5px] max-md:w-[11.3125rem] max-md:origin-[90.4531px_23.5px]">
          <Link className="h-[2.9375rem] flex relative pt-2.5 pb-3 px-4.5 rounded-[50px] justify-center items-center content-center gap-[0.9375rem] overflow-hidden text-primary shadow-[var(--clr-4)_-3px_-3px_8px_0px_inset,var(--clr-0)_3px_3px_20px_0px] cursor-pointer" style={{ backgroundImage: "linear-gradient(90deg, var(--color-002) 0%, var(--clr-10) 100%)" }} data-component="link" href="/membership">
            <div className="w-[119.9px] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[6.5625rem]">
              <p className="block text-surface [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.375rem] max-md:text-sm max-md:leading-[1.25rem]">
                Get Started Now
              </p>
            </div>
            <div className="w-[1.5625rem] h-[1.5625rem] block relative z-1 rounded-[50px] shrink-0 overflow-hidden bg-surface shadow-[var(--clr-0)_4px_4px_10px_0px]">
              <div className="w-3.5 h-3.5 block absolute top-[5.5px] left-[5.5px] shrink-0">
                <div className="contents">
                  <Icon8 />
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>
      <div className="contents min-w-0">
        <div className="h-254 flex absolute top-[32.0375rem] -right-103.5 left-202.5 z-8 justify-center items-start content-start shrink-0 gap-5 transform-[matrix(0.898794,0.438371,-0.438371,0.898794,0,-508)] origin-[410px_508px] max-md:h-192 max-md:top-182 max-md:-right-[26.5625rem] max-md:left-[-38.7px] max-md:transform-[matrix(0.681998,0.731354,-0.731354,0.681998,0,-384)] max-md:origin-[410px_384px] md:max-lg:left-[20.225rem] 2xl:h-192 2xl:top-[269.3px] 2xl:-right-[7.8125rem] 2xl:left-[40.3125rem] 2xl:items-center 2xl:content-center 2xl:transform-[matrix(1,0,0,1,0,-384)] 2xl:origin-[410px_384px] grid-cols-1 2xl:grid-cols-2">
          {cards.map((d, i) => <Card3 key={i} d={d} meta={Card3_meta[i]} styles={Card3_styles[i]} />)}
        </div>
      </div>
    </section>
  );
}

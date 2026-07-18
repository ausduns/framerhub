import Link from "next/link";
export type Card2Data = {
  href: string;
  imgSrc: string;
  srcSet: string;
  description: string;
};
/** A card. */
export default function Card2({ d }: { d: Card2Data }) {
  return (
    <div className="w-full flex relative flex-wrap justify-start items-center content-center [align-self:start] shrink-0 gap-10">
      <div className="contents min-w-0">
        <div className="w-[595.5px] block relative grow shrink-0 basis-0 max-md:w-[356.3px] md:max-lg:w-[352.3px] 2xl:w-[316.3px]">
          <Link className="flex relative pt-2.5 pb-[0.9375rem] px-2.5 rounded-[20px] flex-col justify-center items-center content-center gap-2.5 overflow-hidden text-primary bg-surface shadow-[var(--clr-0)_3px_3px_15px_0px] cursor-pointer after:content-[''] after:block after:absolute after:inset-0 after:h-[16.0875rem] after:rounded-tl-[20px] max-md:after:h-[15.9125rem] 2xl:after:h-[16.2625rem]" data-component="link" href={d.href}>
            <div className="w-full h-50 block relative rounded-[20px] shrink-0">
              <div className="h-full block absolute top-0 inset-x-0 rounded-[20px]">
                <img className="w-full h-50 block rounded-[20px] overflow-clip object-cover" data-component="image" alt="featured-img" sizes="calc(max((min(100vw * 0.95, 1340px) - 25px) / 2, 200px) - 20px)" src={d.imgSrc} srcSet={d.srcSet} />
              </div>
              <div className="w-[2.1875rem] h-[2.1875rem] block absolute top-7.5 left-[510.5px] z-1 opacity-0 rounded-[50px] shrink-0 overflow-hidden aspect-square bg-surface-2 after:content-[''] after:block after:absolute after:inset-0 after:w-[2.1875rem] after:h-[2.1875rem] after:rounded-tl-[50px]">
                <div className="w-4.5 h-4.5 block absolute top-[8.5px] left-[8.5px] shrink-0">
                  <div className="contents">
                    <svg className="w-auto h-4.5 inline overflow-hidden focus:outline-clr-22 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" fill="none" height="24" stroke="rgba(21, 21, 21, 0.8)" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full flex relative px-2.5 justify-between items-center content-center shrink-0">
              <div className="w-[555.5px] flex relative flex-col justify-start grow shrink-0 basis-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px] md:max-lg:w-[312.3px] 2xl:w-[276.3px]">
                <p className="block text-color-001 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.375rem] max-md:text-sm max-md:leading-[1.25rem] 2xl:text-lg 2xl:leading-[1.5625rem]">
                  {d.description}
                </p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

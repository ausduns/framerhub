export type MediaTileData = {
  description: string;
};
/** A media tile. */
export default function MediaTile({ d }: { d: MediaTileData }) {
  return (
    <div className="contents min-w-0">
      <div className="w-full block relative shrink-0">
        <div className="flex relative p-5 rounded-[10px] flex-col justify-center items-start content-start gap-5 bg-background cursor-pointer after:content-[''] after:block after:absolute after:inset-0 after:rounded-tl-[10px]">
          <div className="w-full flex relative justify-start items-center content-center shrink-0 gap-5">
            <div className="w-[65.6875rem] flex relative flex-col justify-start grow shrink-0 basis-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[231.3px] md:max-lg:w-[35.2875rem] 2xl:w-[27.8125rem]">
              <p className="block text-color-002 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.375rem] max-md:text-sm max-md:leading-[1.25rem] 2xl:text-lg 2xl:leading-[1.5625rem]">
                {d.description}
              </p>
            </div>
            <div className="w-[1.5625rem] h-[1.5625rem] block relative shrink-0">
              <div className="contents">
                <svg className="w-auto h-[1.5625rem] inline overflow-hidden focus:outline-clr-14 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" fill="none" height="24" stroke="var(--token-c7b4806f-64e2-4921-ac45-46853e04999f, rgb(37, 37, 37))" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

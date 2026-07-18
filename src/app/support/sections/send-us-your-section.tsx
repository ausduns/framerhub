import Tile2, { type Tile2Data } from "../components/tile2";
import { Tile2_styles, Tile2_styles2 } from "../_styles";
const Tile2_data: Tile2Data[] = [
    { disabled: true, selected: true, value: "", text: "Select Product…" },
    { value: "sections", text: "Sections" },
    { value: "components", text: "Components" },
    { value: "websitekit", text: "Website Kits" },
    { value: "starterpages", text: "Starter Pages" },
    { value: "other", text: "Other (Please Specify)" }
];
const Tile2_data2: Tile2Data[] = [
    { disabled: true, selected: true, value: "", text: "Select Support Case…" },
    { value: "customization", text: "Customization" },
    { value: "installation", text: "Installation" },
    { value: "bugreport", text: "Report Issue" },
    { value: "presales", text: "Pre Sales Questions" },
    { value: "other", text: "Other (Please Specify)" }
];
/** Send Us Your section. */
export default function SendUsYourSection({ tile2Data = Tile2_data, tile2Data2 = Tile2_data2 } = {}) {
  return (
    <div className="w-284 flex relative p-7.5 rounded-[20px] flex-col justify-center items-center content-center shrink-0 gap-5 bg-background max-md:w-[316.3px] max-md:p-5 md:max-lg:w-[40.6rem] 2xl:w-157.5 2xl:flex-1 after:content-[''] after:block after:absolute after:inset-0 after:rounded-tl-[20px]">
      <div className="w-269 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[276.3px] md:max-lg:w-[36.85rem] 2xl:w-142.5">
        <h4 className="block [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-[1.625rem] font-medium leading-[2.25rem] max-md:text-[1.375rem] max-md:leading-[1.9375rem] 2xl:text-3xl 2xl:leading-10.5" data-component="heading">
          Send Us Your Query
        </h4>
      </div>
      <form className="w-269 flex relative p-[1.5625rem] rounded-[20px] flex-col justify-start items-start content-start shrink-0 gap-5 overflow-hidden bg-surface max-md:w-[276.3px] md:max-lg:w-[36.85rem] 2xl:w-142.5 after:content-[''] after:block after:absolute after:inset-0 after:rounded-tl-[20px]">
        <div className="w-full flex relative justify-center items-center content-center shrink-0 gap-5 overflow-hidden max-md:flex-col">
          <label className="w-[49%] flex relative flex-col justify-start items-start content-start grow shrink-0 basis-0 gap-2.5 cursor-default max-md:w-full max-md:grow-[initial] max-md:basis-[initial] md:max-lg:w-[48%] 2xl:w-[48%]">
            <div className="w-[72.7px] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap">
              <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-sm font-medium leading-[1.25rem]">
                Full Name *
              </p>
            </div>
            <div className="w-full h-10 block relative rounded-[10px] shrink-0 overflow-hidden bg-background after:content-[''] after:block after:absolute after:inset-0 after:h-10 after:rounded-tl-[10px]">
              <input className="w-full h-10 inline-block p-3 overflow-clip text-muted-foreground [font-family:Satoshi] text-sm leading-[1.0625rem] whitespace-nowrap text-nowrap cursor-text" data-ditto-id="style-input" data-component="input" name="Name" placeholder="Mark William" type="text" defaultValue="" />
            </div>
          </label>
          <label className="w-[49%] flex relative flex-col justify-start items-start content-start grow shrink-0 basis-0 gap-2.5 cursor-default max-md:w-full max-md:grow-[initial] max-md:basis-[initial] md:max-lg:w-[48%] 2xl:w-[48%]">
            <div className="w-[6.15rem] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap">
              <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-sm font-medium leading-[1.25rem]">
                Email Address *
              </p>
            </div>
            <div className="w-full h-10 block relative rounded-[10px] shrink-0 overflow-hidden bg-background after:content-[''] after:block after:absolute after:inset-0 after:h-10 after:rounded-tl-[10px]">
              <input className="w-full h-10 inline-block p-3 overflow-clip text-muted-foreground [font-family:Satoshi] text-sm leading-[1.0625rem] whitespace-nowrap text-nowrap cursor-text" data-ditto-id="style-input-2" data-component="input" name="Email" placeholder="name@company.com" type="email" defaultValue="" />
            </div>
          </label>
        </div>
        <div className="w-full flex relative justify-center items-center content-center shrink-0 gap-5 overflow-hidden max-md:flex-col">
          <label className="w-[49%] flex relative flex-col justify-start items-start content-start grow shrink-0 basis-0 gap-2.5 cursor-default max-md:w-full max-md:grow-[initial] max-md:basis-[initial] md:max-lg:w-[48%] 2xl:w-[48%]">
            <div className="w-[6.9125rem] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap">
              <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-sm font-medium leading-[1.25rem]">
                Related Product *
              </p>
            </div>
            <div className="w-full h-10 block relative pr-3 rounded-[10px] shrink-0 overflow-hidden bg-background before:content-[''] before:block before:absolute before:inset-y-0 before:right-0 before:left-[29.0625rem] before:w-4 before:h-4 before:py-3 before:pr-3 before:pl-2.5 before:bg-clr-8 before:[background-size:16px] before:[background-position:10px_50%] before:bg-no-repeat max-md:before:left-[188.3px] md:max-lg:before:left-[13.8625rem] 2xl:before:left-53 after:content-[''] after:block after:absolute after:inset-0 after:h-10 after:rounded-tl-[10px]">
              <select className="w-full h-10 inline-block p-3 items-center text-clr-8 [font-family:Satoshi] text-sm leading-[1.0625rem] whitespace-nowrap text-nowrap" data-component="select" name="Product">
                {tile2Data.map((d, i) => <Tile2 key={i} d={d} styles={Tile2_styles[i]} />)}
              </select>
            </div>
          </label>
          <label className="w-[49%] flex relative flex-col justify-start items-start content-start grow shrink-0 basis-0 gap-2.5 cursor-default max-md:w-full max-md:grow-[initial] max-md:basis-[initial] md:max-lg:w-[48%] 2xl:w-[48%]">
            <div className="w-[117.7px] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap">
              <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-sm font-medium leading-[1.25rem]">
                Need Help With? *
              </p>
            </div>
            <div className="w-full h-10 block relative pr-3 rounded-[10px] shrink-0 overflow-hidden bg-background before:content-[''] before:block before:absolute before:inset-y-0 before:right-0 before:left-[29.0625rem] before:w-4 before:h-4 before:py-3 before:pr-3 before:pl-2.5 before:bg-clr-8 before:[background-size:16px] before:[background-position:10px_50%] before:bg-no-repeat max-md:before:left-[188.3px] md:max-lg:before:left-[13.8625rem] 2xl:before:left-53 after:content-[''] after:block after:absolute after:inset-0 after:h-10 after:rounded-tl-[10px]">
              <select className="w-full h-10 inline-block p-3 items-center text-clr-8 [font-family:Satoshi] text-sm leading-[1.0625rem] whitespace-nowrap text-nowrap" data-component="select" name="Support Case">
                {tile2Data2.map((d, i) => <Tile2 key={i} d={d} styles={Tile2_styles2[i]} />)}
              </select>
            </div>
          </label>
        </div>
        <label className="w-full flex relative flex-col justify-start items-start content-start shrink-0 gap-2.5 cursor-default">
          <div className="w-[7.0375rem] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap">
            <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-sm font-medium leading-[1.25rem]">
              Subject (Optional)
            </p>
          </div>
          <div className="w-full h-10 block relative rounded-[10px] shrink-0 overflow-hidden bg-background after:content-[''] after:block after:absolute after:inset-0 after:h-10 after:rounded-tl-[10px]">
            <input className="w-full h-10 inline-block p-3 overflow-clip text-muted-foreground [font-family:Satoshi] text-sm leading-[1.0625rem] whitespace-nowrap text-nowrap cursor-text" data-ditto-id="style-input-3" data-component="input" name="Subject (Optional)" placeholder="Can I get to know more about Framify?" type="text" defaultValue="" />
          </div>
        </label>
        <label className="w-full flex relative flex-col justify-start items-start content-start shrink-0 gap-2.5 cursor-default">
          <div className="w-[4.075rem] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap">
            <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-sm font-medium leading-[1.25rem]">
              Message *
            </p>
          </div>
          <div className="w-full h-37.5 min-h-37.5 block relative rounded-[10px] shrink-0 overflow-hidden bg-background after:content-[''] after:block after:absolute after:inset-0 after:h-37.5 after:rounded-tl-[10px]">
            <textarea className="w-full h-37.5 min-h-37.5 flex p-3 overflow-x-hidden overflow-y-auto text-muted-foreground [font-family:Satoshi] text-sm leading-[1.0625rem] whitespace-break-spaces [overflow-wrap:break-word] cursor-text" data-ditto-id="style-textarea" data-component="textarea" name="Message" placeholder="Type Your Message..." />
          </div>
        </label>
        <div className="contents min-w-0">
          <div className="w-full h-10 block relative shrink-0">
            <button className="h-10 flex relative rounded-[10px] justify-center items-center content-center text-center cursor-pointer" style={{ backgroundImage: "linear-gradient(105deg, var(--accent) 0%, var(--clr-2) 100%)" }} data-component="button" type="submit">
              <div className="w-[50.5px] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap">
                <p className="block text-surface [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.1875rem] text-start">
                  Submit
                </p>
              </div>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

import DittoMotion from "../ditto/DittoMotion";
import Navbar from "../sections/navbar";
import HeroSection from "./sections/hero-section";
import SendUsYourSection from "./sections/send-us-your-section";
import FramerSection from "../sections/framer-section";
import Icon9 from "../svgs/svg-icon9";

export default function Page() {
  return (
    <>
      <div className="block" id="main">
        <div className="h-[1924.5px] min-h-screen flex relative py-[1.5625rem] flex-col justify-start items-center content-center gap-15 overflow-hidden bg-background max-md:h-[183.6rem] md:max-lg:h-[2117.1px] 2xl:h-[1470.1px]">
          <Navbar />
          <div className="h-[min-content] min-h-screen contents relative min-w-0 py-[1.5625rem] flex-col justify-start items-center content-center gap-15 overflow-hidden bg-background">
            <main className="w-304 flex relative max-w-335 p-10 rounded-[20px] flex-col justify-start items-start content-start shrink-0 gap-15 overflow-hidden bg-surface shadow-[var(--clr-0)_4px_4px_20px_0px] max-md:w-[356.3px] max-md:py-7.5 max-md:px-5 md:max-lg:w-192 2xl:w-335 2xl:[flex-direction:initial] after:content-[''] after:block after:absolute after:inset-0 after:rounded-tl-[20px] grid-cols-1 2xl:grid-cols-2">
              <HeroSection />
              <SendUsYourSection />
            </main>
          </div>
          <FramerSection />
        </div>
        <div className="block" id="template-overlay" />
      </div>
      {" "}
      <div className="w-0 h-0 block absolute top-200 left-0 z-0 overflow-hidden" aria-hidden="true" id="svg-templates">
        <Icon9 />
        {" "}
      </div>
      {" "}
      <DittoMotion spec={{"waapi":[{"anchor":"motion-ul","keyframes":[{"offset":null,"easing":"linear","composite":"auto","transform":"translateX(0px)","computedOffset":0},{"offset":null,"easing":"linear","composite":"auto","transform":"translateX(2196px)","computedOffset":1}],"duration":43920,"delay":0,"easing":"linear","iterations":-1,"direction":"normal","fill":"auto"}],"rotators":[],"reveals":[],"marquees":[{"anchor":"motion-ul","pxPerSec":49,"periodPx":1810}]}} />
    </>
  );
}

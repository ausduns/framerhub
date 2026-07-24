import DittoMotion from "../ditto/DittoMotion";
import Navbar from "../sections/navbar";
import HeroSection from "./sections/hero-section";
import FramerhubHasBeenSection from "./sections/framerhub-has-been-section";
import EasyToUseSection from "./sections/easy-to-use-section";
import FramerSection from "../sections/framer-section";
import Illustration2 from "../svgs/svg-illustration2";
import Illustration3 from "../svgs/svg-illustration3";
import Icon7 from "../svgs/svg-icon7";

export default function Page() {
  return (
    <>
      <div className="block" id="main">
        <div className="h-[2694.1px] min-h-screen flex relative py-[1.5625rem] flex-col justify-start items-center content-center gap-15 overflow-hidden bg-background max-md:h-[248.3125rem] md:max-lg:h-[3055.9px] 2xl:h-[126.65rem]">
          <Navbar />
          <div className="h-[min-content] min-h-screen contents relative min-w-0 py-[1.5625rem] flex-col justify-start items-center content-center gap-15 overflow-hidden bg-background">
            <main className="w-304 flex relative max-w-335 p-10 rounded-[20px] flex-col justify-start items-start content-start shrink-0 gap-15 overflow-hidden bg-surface shadow-[var(--clr-0)_4px_4px_20px_0px] max-md:w-[356.3px] max-md:py-7.5 max-md:px-5 md:max-lg:w-192 2xl:w-335 after:content-[''] after:block after:absolute after:inset-0 after:rounded-tl-[20px]">
              <HeroSection />
              <div className="w-full h-px block relative shrink-0 overflow-hidden bg-clr-6" />
              <FramerhubHasBeenSection />
              <EasyToUseSection />
            </main>
          </div>
          <FramerSection />
        </div>
        <div className="block" id="template-overlay" />
      </div>
      {" "}
      <div className="w-0 h-0 block absolute top-200 left-0 z-0 overflow-hidden" aria-hidden="true" id="svg-templates">
        <Illustration2 />
        {" "}
        <Illustration3 />
        {" "}
        <Icon7 />
        {" "}
      </div>
      {" "}
      <DittoMotion spec={{"waapi":[{"anchor":"motion-ul","keyframes":[{"offset":null,"easing":"linear","composite":"auto","transform":"translateX(0px)","computedOffset":0},{"offset":null,"easing":"linear","composite":"auto","transform":"translateX(2196px)","computedOffset":1}],"duration":43920,"delay":0,"easing":"linear","iterations":-1,"direction":"normal","fill":"auto"}],"rotators":[],"reveals":[],"marquees":[{"anchor":"motion-ul","pxPerSec":49,"periodPx":1810}]}} />
    </>
  );
}

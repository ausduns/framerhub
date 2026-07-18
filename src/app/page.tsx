import DittoMotion from "./ditto/DittoMotion";
import Navbar from "./sections/navbar";
import HeroSection from "./sections/hero-section";
import GalleryShowcaseSection from "./sections/gallery-showcase-section";
import FramerWebsiteTemplatesSection from "./sections/framer-website-templates-section";
import GalleryShowcaseSection2 from "./sections/gallery-showcase-section2";
import TopGetInspiredSection from "./sections/top-get-inspired-section";
import OneMembershipWithSection from "./sections/one-membership-with-section";
import FramerSection from "./sections/framer-section";
import Icon11 from "./svgs/svg-icon11";

export default function Page() {
  return (
    <>
      <div className="block" id="main">
        <div className="h-[461.375rem] min-h-screen flex relative py-[1.5625rem] flex-col justify-start items-center content-center gap-15 overflow-hidden bg-background max-md:h-[753.475rem] md:max-lg:h-[7627.3px] 2xl:h-[5104.1px]">
          <Navbar />
          <div className="h-[min-content] min-h-screen contents relative min-w-0 flex-col justify-start items-center content-center overflow-hidden bg-background">
            <main className="w-320 flex relative max-w-335 flex-col justify-start items-start content-start shrink-0 gap-25 max-md:w-[356.3px] md:max-lg:w-192 2xl:w-335">
              <HeroSection />
              <GalleryShowcaseSection />
              <div className="w-full h-px block relative shrink-0 overflow-hidden bg-color-003 max-md:hidden" />
              <FramerWebsiteTemplatesSection />
              <div className="w-full h-px block relative shrink-0 overflow-hidden bg-color-003 max-md:hidden" />
              <GalleryShowcaseSection2 />
              <div className="w-full h-px block relative shrink-0 overflow-hidden bg-color-003 max-md:hidden" />
              <TopGetInspiredSection />
              <OneMembershipWithSection />
            </main>
          </div>
          <FramerSection />
        </div>
        <div className="block" id="template-overlay" />
      </div>
      {" "}
      <div className="w-0 h-0 block absolute top-200 left-0 z-0 overflow-hidden" aria-hidden="true" id="svg-templates">
        <Icon11 />
        {" "}
      </div>
      {" "}
      <DittoMotion spec={{"waapi":[{"anchor":"motion-1","keyframes":[{"offset":null,"easing":"linear","composite":"auto","transform":"translateY(0px)","computedOffset":0},{"offset":null,"easing":"linear","composite":"auto","transform":"translateY(-4200px)","computedOffset":1}],"duration":84000,"delay":0,"easing":"linear","iterations":-1,"direction":"normal","fill":"auto"},{"anchor":"motion-2","keyframes":[{"offset":null,"easing":"linear","composite":"auto","transform":"translateY(0px)","computedOffset":0},{"offset":null,"easing":"linear","composite":"auto","transform":"translateY(2100px)","computedOffset":1}],"duration":42000,"delay":0,"easing":"linear","iterations":-1,"direction":"normal","fill":"auto"},{"anchor":"motion-3","keyframes":[{"offset":null,"easing":"linear","composite":"auto","transform":"translateY(0px)","computedOffset":0},{"offset":null,"easing":"linear","composite":"auto","transform":"translateY(-4200px)","computedOffset":1}],"duration":84000,"delay":0,"easing":"linear","iterations":-1,"direction":"normal","fill":"auto"},{"anchor":"motion-ul","keyframes":[{"offset":null,"easing":"linear","composite":"auto","transform":"translateX(0px)","computedOffset":0},{"offset":null,"easing":"linear","composite":"auto","transform":"translateX(-3360px)","computedOffset":1}],"duration":67200,"delay":0,"easing":"linear","iterations":-1,"direction":"normal","fill":"auto"}],"rotators":[],"reveals":[],"marquees":[{"anchor":"motion-ul","pxPerSec":-49,"periodPx":2510}]}} />
    </>
  );
}

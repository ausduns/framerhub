import Navbar from "../sections/navbar";
import HeroSection from "./sections/hero-section";
import PremiumFramerTemplatesSection from "./sections/premium-framer-templates-section";
import FramerSection from "../sections/framer-section";
import Icon7 from "../svgs/svg-icon7";

export default function Page() {
  return (
    <>
      <div className="block" id="main">
        <div className="h-[135.0625rem] min-h-screen flex relative py-[1.5625rem] flex-col justify-start items-center content-center gap-15 overflow-hidden bg-background max-md:h-[3927.7px] md:max-lg:h-[145.5rem] 2xl:h-[99.5rem]">
          <Navbar />
          <div className="h-[min-content] min-h-screen contents relative min-w-0 py-[1.5625rem] flex-col justify-start items-center content-center gap-15 overflow-hidden bg-background">
            <main className="w-304 flex relative max-w-335 flex-col justify-start items-start content-start shrink-0 gap-10 max-md:w-[356.3px] md:max-lg:w-192 2xl:w-335 2xl:[flex-direction:initial] grid-cols-1 2xl:grid-cols-2">
              <HeroSection />
              <PremiumFramerTemplatesSection />
            </main>
          </div>
          <FramerSection />
        </div>
        <div className="block" id="template-overlay" />
      </div>
      {" "}
      <div className="w-0 h-0 block absolute top-200 left-0 z-0 overflow-hidden" aria-hidden="true" id="svg-templates">
        <Icon7 />
        {" "}
      </div>
      {" "}
    </>
  );
}

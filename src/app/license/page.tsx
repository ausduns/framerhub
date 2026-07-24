import Navbar from "../sections/navbar";
import HeroSection from "./sections/hero-section";
import FramerSection from "../sections/framer-section";
import Icon6 from "../svgs/svg-icon6";

export default function Page() {
  return (
    <>
      <div className="block" id="main">
        <div className="h-[1676.7px] min-h-screen flex relative py-[1.5625rem] flex-col justify-start items-center content-center gap-15 overflow-hidden bg-background max-md:h-[166.9375rem] md:max-lg:h-518.5 2xl:h-[1691.5px]">
          <Navbar />
          <div className="h-[min-content] min-h-screen contents relative min-w-0 py-[1.5625rem] flex-col justify-start items-center content-center gap-15 overflow-hidden bg-background">
            <HeroSection />
          </div>
          <FramerSection />
        </div>
        <div className="block" id="template-overlay" />
      </div>
      {" "}
      <div className="w-0 h-0 block absolute top-200 left-0 z-0 overflow-hidden" aria-hidden="true" id="svg-templates">
        <Icon6 />
        {" "}
      </div>
      {" "}
    </>
  );
}

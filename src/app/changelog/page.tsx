import Navbar from "../sections/navbar";
import FramerSection from "../sections/framer-section";
import FeatureCard, { type FeatureCardData } from "./components/feature-card";
import Icon6 from "../svgs/svg-icon6";
import { FeatureCard_styles } from "./_styles";

const FeatureCard_data: FeatureCardData[] = [
    { description: "Jul 8, 2023", title: "Version 1.5 (July 2023)", description2: "Launched Template Place mobile app for convenient browsing and download on-the-go.", description3: "Introduced community-driven template sharing platform for user-generated content.", description4: "Implemented localization support for templates in multiple languages.", description5: "Enhanced template customization options with advanced design tools.", description6: "Collaborated with prominent design influencers to curate themed template collections.", href: "/changelog/version-1-5" },
    { description: "Jun 8, 2023", title: "Version 1.4 (June 2023)", description2: "Released a series of holiday-themed templates for festive design projects.", description3: "Introduced a subscription model for access to exclusive template bundles.", description4: "Enhanced search functionality with filters for faster template discovery.", description5: "Improved template previews with interactive demos showcasing key features.", description6: "Conducted comprehensive testing across multiple devices and platforms to ensure compatibility.", href: "/changelog/version-1-4" },
    { description: "May 8, 2023", title: "Version 1.3 (May 2023)", description2: "Collaborated with industry-leading designers to launch exclusive premium templates.", description3: "Added support for Framer Motion animations in select Framer templates.", description4: "Implemented responsive design features in Figma templates for better adaptability.", description5: "Enhanced preview functionality allowing users to visualize templates more effectively.", description6: "Integrated feedback system to gather user suggestions and prioritize future updates.", href: "/changelog/version-1-3" },
    { description: "Apr 8, 2023", title: "Version 1.2 (April 2023)", description2: "Introduced a brand new category of Framer X templates for advanced prototyping.", description3: "Expanded Figma component library with 20 new UI elements and design assets.", description4: "Implemented user-requested feature: customizable color schemes for templates.", description5: "Streamlined template organization for quicker navigation and browsing.", description6: "Optimized loading times for templates to improve overall user experience.", href: "/changelog/version-1-2" },
    { description: "Mar 8, 2023", title: "Version 1.1 (March 2023)", description2: "Added 10 new Figma templates catering to diverse design needs.", description3: "Improved compatibility with latest Framer versions for smoother integration.", description4: "Enhanced documentation and tutorials for easier usage and customization.", description5: "Addressed minor bug fixes reported by users for a more seamless experience.", description6: "Updated licensing terms to provide more flexibility for commercial use.", href: "/changelog/version-1-1" }
];

export default function Page() {
  return (
    <>
      <div className="block" id="main">
        <div className="h-[3476.5px] min-h-screen flex relative py-[1.5625rem] flex-col justify-start items-center content-center gap-15 overflow-hidden bg-background max-md:h-[5491.7px] md:max-lg:h-[296.5rem] 2xl:h-[220.3125rem]">
          <Navbar />
          <div className="h-[min-content] min-h-screen contents relative min-w-0 py-[1.5625rem] flex-col justify-start items-center content-center gap-20 bg-background">
            <main className="w-304 flex relative max-w-335 p-10 rounded-[20px] flex-col justify-start items-start content-start shrink-0 gap-12.5 bg-surface shadow-[var(--clr-0)_4px_4px_20px_0px] max-md:w-[356.3px] max-md:py-7.5 max-md:px-5 md:max-lg:w-192 2xl:w-335 after:content-[''] after:block after:absolute after:inset-0 after:rounded-tl-[20px]">
              <div className="w-315 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word]">
                <h2 className="block [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-4xl font-bold leading-[2.6875rem] max-md:text-[1.75rem] max-md:leading-[2.125rem] 2xl:text-[2.625rem] 2xl:leading-[3.125rem]" data-component="heading">
                  Changelog
                </h2>
              </div>
              <div className="w-315 h-px block relative shrink-0 overflow-hidden bg-clr-5" />
              <div className="w-284 flex relative flex-col justify-start items-center content-center shrink-0 gap-15 max-md:w-[316.3px] md:max-lg:w-[40.6rem] 2xl:w-315">
                {FeatureCard_data.map((d, i) => <FeatureCard key={i} d={d} styles={FeatureCard_styles[i]} />)}
              </div>
            </main>
          </div>
          <FramerSection />
        </div>
        <div className="block" id="template-overlay" />
      </div>
      <div className="w-0 h-0 block absolute top-200 left-0 z-0 overflow-hidden" aria-hidden="true" id="svg-templates">
        <Icon6 />
        {" "}
      </div>
      {" "}
    </>
  );
}

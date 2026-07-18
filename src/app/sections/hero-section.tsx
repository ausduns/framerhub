import Icon5 from "../svgs/svg-icon5";
import Logo from "../ditto/components/logo";
import Logo2, { type Logo2Data } from "../ditto/components/logo2";
import { Logo_styles } from "../_styles";
import { logos as logosContent } from "../content";
import Link from "next/link";
const Logo2_data: Logo2Data[] = [
    { kind: "link", kind2: "image", imgSrc: "/assets/cloned/images/c5452cc5d68a.jpg", srcSet: "/assets/cloned/images/d52e95b3fe06.jpg 853w, /assets/cloned/images/c5452cc5d68a.jpg 1200w" },
    { kind: "link", kind2: "image", imgSrc: "/assets/cloned/images/9b6072aae501.jpg", srcSet: "/assets/cloned/images/bbe759ab5458.jpg 853w, /assets/cloned/images/9b6072aae501.jpg 1200w" },
    { kind: "link", kind2: "image", imgSrc: "/assets/cloned/images/ba1aaf181901.png", srcSet: "/assets/cloned/images/d6e23868fe4c.png 853w, /assets/cloned/images/ba1aaf181901.png 1200w" },
    { kind: "link", kind2: "image", imgSrc: "/assets/cloned/images/0a657c192535.jpg", srcSet: "/assets/cloned/images/eeb698171928.jpg 853w, /assets/cloned/images/0a657c192535.jpg 1200w" },
    { kind: "link", kind2: "image", imgSrc: "/assets/cloned/images/17ab77ce4325.jpg", srcSet: "/assets/cloned/images/8e43a3341aa6.jpg 853w, /assets/cloned/images/2595e55fa202.jpg 1706w, /assets/cloned/images/17ab77ce4325.jpg 1800w" },
    { kind: "link", kind2: "image", imgSrc: "/assets/cloned/images/03a1747c4907.jpg", srcSet: "/assets/cloned/images/2ed8162d6c09.jpg 853w, /assets/cloned/images/03a1747c4907.jpg 1200w" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/c5452cc5d68a.jpg", srcSet: "/assets/cloned/images/d52e95b3fe06.jpg 853w, /assets/cloned/images/c5452cc5d68a.jpg 1200w" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/9b6072aae501.jpg", srcSet: "/assets/cloned/images/bbe759ab5458.jpg 853w, /assets/cloned/images/9b6072aae501.jpg 1200w" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/ba1aaf181901.png", srcSet: "/assets/cloned/images/d6e23868fe4c.png 853w, /assets/cloned/images/ba1aaf181901.png 1200w" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/0a657c192535.jpg", srcSet: "/assets/cloned/images/eeb698171928.jpg 853w, /assets/cloned/images/0a657c192535.jpg 1200w" },
    { ariahidden: "true", imgSrc: "/assets/cloned/images/17ab77ce4325.jpg", srcSet: "/assets/cloned/images/8e43a3341aa6.jpg 853w, /assets/cloned/images/2595e55fa202.jpg 1706w, /assets/cloned/images/17ab77ce4325.jpg 1800w" }
];
/** Hero section — the page's lead block. */
export default function HeroSection({ logos = logosContent, logo2Data = Logo2_data } = {}) {
  return (
    <section className="w-full flex relative pt-15 pb-90 rounded-[30px] flex-col justify-start items-center content-center shrink-0 overflow-hidden bg-surface transform-[matrix3d(1,0,0,0,0,1,0,0,0,0,1,-0.000833333,0,0,0,1)] origin-[608px_325.594px] max-md:pb-80 max-md:px-[1.5625rem] max-md:origin-[178.125px_301.609px] md:max-lg:origin-[364.797px_325.594px] 2xl:origin-[670px_337.594px] after:content-[''] after:block after:absolute after:inset-0 after:rounded-tl-[30px] grid-cols-1" id="hero">
      <div className="flex relative z-9 flex-col justify-center items-center content-center shrink-0 gap-[0.9375rem]">
        <div className="w-125 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] transform-[matrix3d(1,0,0,0,0,1,0,0,0,0,1,-0.000833333,0,0,0,1)] origin-[250px_48px] max-md:w-[306.3px] max-md:origin-[153.125px_36px] 2xl:w-130 2xl:origin-[260px_60px]">
          <h1 className="block [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-[2.5rem] font-bold leading-12 text-center max-md:text-3xl max-md:leading-9 2xl:text-[3.125rem] 2xl:leading-15" data-component="heading">
            {"The Ultimate "}
            <span className="inline text-accent">
              {"Framer "}
            </span>
            Template Library
          </h1>
        </div>
        <div className="w-125 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] transform-[matrix3d(1,0,0,0,0,1,0,0,0,0,1,-0.000833333,0,0,0,1)] origin-[250px_25.5938px] max-md:w-[306.3px] max-md:origin-[153.125px_33.6094px] 2xl:w-130 2xl:origin-[260px_25.5938px]">
          <p className="block text-clr-5 [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] text-center max-md:text-sm max-md:leading-[1.375rem]">
            We pride ourselves on offering a diverse array of top-tier resources tailored to meet the dynamic needs of modern designers like you.
          </p>
        </div>
        <div className="w-[247.9px] block relative shrink-0 transform-[matrix3d(1,0,0,0,0,1,0,0,0,0,1,-0.000833333,0,0,0,1)] origin-[123.945px_27px] max-md:w-[227.5px] max-md:origin-[113.766px_27px]">
          <Link className="h-13.5 flex relative py-3 px-5 rounded-[50px] justify-center items-center content-center gap-[0.9375rem] overflow-hidden text-primary shadow-[var(--clr-4)_-3px_-3px_8px_0px_inset,var(--clr-0)_3px_3px_20px_0px] cursor-pointer" style={{ backgroundImage: "linear-gradient(106deg, var(--accent) 0%, var(--clr-2) 100%)" }} data-component="link" href="/templates">
            <div className="w-[162.9px] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[142.5px]">
              <p className="block text-surface [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.375rem] max-md:text-sm max-md:leading-[1.25rem]">
                Explore Our Templates
              </p>
            </div>
            <div className="w-7.5 h-7.5 block relative z-1 rounded-[50px] shrink-0 overflow-hidden bg-surface shadow-[var(--clr-0)_4px_4px_10px_0px]">
              <div className="w-4.5 h-4.5 block absolute top-1.5 left-1.5 shrink-0">
                <div className="contents">
                  <Icon5 />
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>
      <div className="w-294 h-70 block absolute top-12.5 left-5 z-1 min-w-0 shrink-0 max-md:w-[326.3px] max-md:top-5 max-md:left-[0.9375rem] md:max-lg:w-[43.1rem] 2xl:w-282.5 2xl:left-[6.5625rem]">
        {logos.map((d, i) => <Logo key={i} d={d} styles={Logo_styles[i]} />)}
        <div className="contents">
          <div className="w-full h-12.5 block absolute top-35 left-5 z-1 shrink-0 overflow-hidden aspect-square shadow-[var(--clr-6)_-0.180656px_-0.180656px_0.255486px_-1.25px_inset,var(--clr-7)_-0.68656px_-0.68656px_0.970942px_-2.5px_inset,var(--clr-0)_-3px_-3px_4.24264px_-3.75px_inset] transform-[matrix3d(1,0,0,0,0,1,0,0,0,0.0208333,1,-0.000833333,0,-25,0,1)] origin-[25px_25px] max-md:h-7.5 max-md:top-[5.3125rem] max-md:left-0 max-md:transform-[matrix3d(1,0,0,0,0,1,0,0,0,0,1,-0.000833333,0,0,0,1)] max-md:origin-[15px_15px] 2xl:h-[4.0625rem] 2xl:left-40 2xl:transform-[matrix3d(1,0,0,0,0,1,0,0,0,0.0270833,1,-0.000833333,0,-32.5,0,1)] 2xl:origin-[32.5px_32.5px]">
            <div className="h-full block absolute top-0 inset-x-0">
              <img className="w-full h-12.5 block overflow-clip object-cover max-md:h-7.5 2xl:h-[4.0625rem]" data-component="image" alt="" src="/assets/cloned/images/1928322ea9ee.png" />
            </div>
          </div>
        </div>
        <div className="contents">
          <div className="w-full h-12.5 block absolute top-35 left-276.5 z-1 shrink-0 overflow-hidden aspect-square shadow-[var(--clr-6)_-0.180656px_-0.180656px_0.255486px_-1.25px_inset,var(--clr-7)_-0.68656px_-0.68656px_0.970942px_-2.5px_inset,var(--clr-0)_-3px_-3px_4.24264px_-3.75px_inset] transform-[matrix3d(1,0,0,0,0,1,0,0,0,0.0208333,1,-0.000833333,0,-25,0,1)] origin-[25px_25px] max-md:h-7.5 max-md:top-[11.5625rem] max-md:left-[276.3px] max-md:transform-[matrix3d(1,0,0,0,0,1,0,0,0,0,1,-0.000833333,0,0,0,1)] max-md:origin-[15px_15px] md:max-lg:left-[38.725rem] 2xl:h-[4.0625rem] 2xl:left-[56.5625rem] 2xl:transform-[matrix3d(1,0,0,0,0,1,0,0,0,0.0270833,1,-0.000833333,0,-32.5,0,1)] 2xl:origin-[32.5px_32.5px]">
            <div className="h-full block absolute top-0 inset-x-0">
              <img className="w-full h-12.5 block overflow-clip object-cover max-md:h-7.5 2xl:h-[4.0625rem]" data-component="image" alt="" src="/assets/cloned/images/947315f03fb8.png" />
            </div>
          </div>
        </div>
        <div className="w-full h-12.5 block absolute top-2.5 left-281.5 z-1 shrink-0 overflow-hidden aspect-square shadow-[var(--clr-6)_-0.180656px_-0.180656px_0.255486px_-1.25px_inset,var(--clr-7)_-0.68656px_-0.68656px_0.970942px_-2.5px_inset,var(--clr-0)_-3px_-3px_4.24264px_-3.75px_inset] transform-[matrix3d(1,0,0,0,0,1,0,0,0,0,1,-0.000833333,0,0,0,1)] origin-[25px_25px] max-md:h-7.5 max-md:top-0 max-md:left-[296.3px] max-md:origin-[15px_15px] md:max-lg:left-[39.975rem] 2xl:h-[4.0625rem] 2xl:top-0 2xl:left-[66.5625rem] 2xl:origin-[32.5px_32.5px]">
          <div className="h-full block absolute top-0 inset-x-0">
            <img className="w-full h-12.5 block overflow-clip object-cover max-md:h-7.5 2xl:h-[4.0625rem]" data-component="image" alt="" src="/assets/cloned/images/0c8f97ec04c5.png" />
          </div>
        </div>
      </div>
      <div className="w-314 h-87.5 block absolute -bottom-10 -left-5 z-9 min-w-0 shrink-0 max-md:w-[396.3px] max-md:-bottom-17.5 md:max-lg:w-[48.1rem] 2xl:w-345">
        <section className="flex max-w-full max-h-full p-2.5 items-center justify-items-center overflow-hidden">
          <ul className="flex relative max-w-full max-h-full items-center gap-5 justify-items-center [list-style-type:none] list-outside transform-[matrix(1,0,0,1,-253.322,0)] max-md:transform-[matrix(1,0,0,1,-249.153,0)] md:max-lg:transform-[matrix(1,0,0,1,-599.976,0)] 2xl:transform-[matrix(1,0,0,1,-1219.28,0)] grid-cols-3 lg:grid-cols-6 2xl:grid-cols-3" data-ditto-id="motion-ul">
            {logo2Data.map((d, i) => <Logo2 key={i} d={d} />)}
          </ul>
        </section>
      </div>
      <div className="w-163 h-[14.5625rem] block absolute bottom-17 z-1 opacity-30 min-w-0 rounded-[500px] shrink-0 overflow-hidden [filter:blur(65px)]" style={{ backgroundImage: "linear-gradient(108deg, var(--accent) 0%, var(--clr-2) 100%)" }} />
    </section>
  );
}

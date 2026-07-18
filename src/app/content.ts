// Semantic page content extracted from recognized recipe sections.

export type TileDataItem = {
  href: string;
  description: string;
};
export const tileData: TileDataItem[] = [
    { href: "/", description: "Home" },
    { href: "/toolbox", description: "Toolbox" },
    { href: "/templates", description: "Templates" },
    { href: "/components", description: "Components" },
    { href: "/inspiration", description: "Inspiration" },
    { href: "/review", description: "Reviews" }
];

export type LogosItem = {
  imgSrc: string;
};
export const logos: LogosItem[] = [
    { imgSrc: "/assets/cloned/images/292e051a175f.png" },
    { imgSrc: "/assets/cloned/images/cd1cd343c9e3.png" },
    { imgSrc: "/assets/cloned/images/d00ef9382b18.png" }
];

export type CardsItem = {
  href: string;
  alt: string;
  imgSrc: string;
  srcSet: string;
  description: string;
  description2: string;
};
export const cards: CardsItem[] = [
    { href: "/templates/framerx", alt: "framer-featured-image", imgSrc: "/assets/cloned/images/2f7572ea8f5b.jpg", srcSet: "/assets/cloned/images/b7eb62b64225.jpg 853w, /assets/cloned/images/2f7572ea8f5b.jpg 1200w", description: "FramerX", description2: "Multipurpose Framer Portfolio Theme. " },
    { href: "/templates/buzzy-ad", alt: "buzzyad-featured-image", imgSrc: "/assets/cloned/images/8714907300fb.jpg", srcSet: "/assets/cloned/images/facf924c73a6.jpg 853w, /assets/cloned/images/8714907300fb.jpg 1200w", description: "Buzzy Ad", description2: "Framer Advertising Agency Theme. " },
    { href: "/templates/secure-web", alt: "securenet-featured-image", imgSrc: "/assets/cloned/images/1fb3a0e234f6.jpg", srcSet: "/assets/cloned/images/4a3a7476a33a.jpg 853w, /assets/cloned/images/1fb3a0e234f6.jpg 1200w", description: "Secure Web", description2: "Multipurpose Framer Security Theme. " },
    { href: "/templates/marketify", alt: "marketify-featured-image", imgSrc: "/assets/cloned/images/e9a4cc0c38f1.png", srcSet: "/assets/cloned/images/e9a4cc0c38f1.png 600w", description: "Marketify", description2: "Multipurpose Framer Marketing Agency Theme. " }
];

export type MediaTile2DataItem = {
  imgSrc: string;
  srcSet: string;
  description: string;
  href: string;
};
export const mediaTile2Data: MediaTile2DataItem[] = [
    { imgSrc: "/assets/cloned/images/8fdb43e6c803.jpg", srcSet: "/assets/cloned/images/520aee4542c6.jpg 512w, /assets/cloned/images/439bb03f0534.jpg 1024w, /assets/cloned/images/8fdb43e6c803.jpg 1440w", description: "Testimonial v1", href: "/components/testimonial-v1" },
    { imgSrc: "/assets/cloned/images/ac9146b2879d.jpg", srcSet: "/assets/cloned/images/405a2d3c6188.jpg 512w, /assets/cloned/images/a2de495e43ab.jpg 1024w, /assets/cloned/images/ac9146b2879d.jpg 1440w", description: "Team v1", href: "/components/team-v1" },
    { imgSrc: "/assets/cloned/images/f692e39b711c.jpg", srcSet: "/assets/cloned/images/e0f4bcfaf369.jpg 512w, /assets/cloned/images/a901b7d6e565.jpg 1024w, /assets/cloned/images/f692e39b711c.jpg 1440w", description: "Pricing v1", href: "/components/pricing-v1" },
    { imgSrc: "/assets/cloned/images/91d04032af76.jpg", srcSet: "/assets/cloned/images/443d23357aee.jpg 512w, /assets/cloned/images/f6d0196d39a6.jpg 1024w, /assets/cloned/images/91d04032af76.jpg 1440w", description: "Service v1", href: "/components/service" },
    { imgSrc: "/assets/cloned/images/1df3927973b0.jpg", srcSet: "/assets/cloned/images/59fc2b4b8b0a.jpg 989w, /assets/cloned/images/1df3927973b0.jpg 1440w", description: "Portfolio v1", href: "/components/portfolio-v1" },
    { imgSrc: "/assets/cloned/images/156b519a84dd.jpg", srcSet: "/assets/cloned/images/87a491bb86a8.jpg 512w, /assets/cloned/images/db6d10cddb8d.jpg 1024w, /assets/cloned/images/156b519a84dd.jpg 1440w", description: "Footer v1", href: "/components/footer-v1" },
    { imgSrc: "/assets/cloned/images/a3f4c2a50812.jpg", srcSet: "/assets/cloned/images/80ee2fabb1f2.jpg 512w, /assets/cloned/images/46c01dabf4c5.jpg 1024w, /assets/cloned/images/a3f4c2a50812.jpg 1440w", description: "Feature v1", href: "/components/feature-v1" },
    { imgSrc: "/assets/cloned/images/af71990e2b73.jpg", srcSet: "/assets/cloned/images/90540473afe1.jpg 512w, /assets/cloned/images/f2f9965ae371.jpg 1024w, /assets/cloned/images/af71990e2b73.jpg 1440w", description: "FAQ v1", href: "/components/faq-v1" }
];

export type Cards2Item = {
  href: string;
  imgSrc: string;
  srcSet: string;
  description: string;
};
export const cards2: Cards2Item[] = [
    { href: "/inspiration/web-3-0-redesign", imgSrc: "/assets/cloned/images/96e383a6f99c.png", srcSet: "/assets/cloned/images/bfa8a96ea0e0.png 512w, /assets/cloned/images/780fa026386e.png 1024w, /assets/cloned/images/96e383a6f99c.png 1280w", description: "Web 3.0 Redesign" },
    { href: "/inspiration/celebrate-moment-app", imgSrc: "/assets/cloned/images/8ab8f372969b.png", srcSet: "/assets/cloned/images/b0aa2c5f5ea9.png 512w, /assets/cloned/images/8574fb533ef1.png 1024w, /assets/cloned/images/e7d6ff08191d.png 2048w, /assets/cloned/images/8ab8f372969b.png 2560w", description: "Celebrate Moment App" },
    { href: "/inspiration/heart-style", imgSrc: "/assets/cloned/images/04cf890ded7b.png", srcSet: "/assets/cloned/images/e9dfe0daaae2.png 512w, /assets/cloned/images/f691f13a1860.png 1024w, /assets/cloned/images/04cf890ded7b.png 1280w", description: "Heart Style" },
    { href: "/inspiration/lawlink-legal-branding-copy", imgSrc: "/assets/cloned/images/3c80427e3d0c.png", srcSet: "/assets/cloned/images/f946c36ce1b2.png 512w, /assets/cloned/images/906214417555.png 1024w, /assets/cloned/images/3c80427e3d0c.png 1280w", description: "Encountering Jesus Sermon" },
    { href: "/inspiration/lawlink-legal-branding", imgSrc: "/assets/cloned/images/bbb286c021c0.png", srcSet: "/assets/cloned/images/bb3dc0436722.png 512w, /assets/cloned/images/fda9a25e7bc8.png 1024w, /assets/cloned/images/bbb286c021c0.png 1280w", description: "Lawlink Legal Branding" },
    { href: "/inspiration/c-o-branding", imgSrc: "/assets/cloned/images/7e928c964e74.png", srcSet: "/assets/cloned/images/8bf5080bbb20.png 512w, /assets/cloned/images/3cfec013e642.png 1024w, /assets/cloned/images/7e928c964e74.png 1280w", description: "C+O Branding" },
    { href: "/inspiration/software-developer-agency-website", imgSrc: "/assets/cloned/images/79c9fb39c8cf.png", srcSet: "/assets/cloned/images/78996c5756b5.png 512w, /assets/cloned/images/b9a9782fb076.png 1024w, /assets/cloned/images/79c9fb39c8cf.png 1280w", description: "Software Developer Agency" },
    { href: "/inspiration/real-estate", imgSrc: "/assets/cloned/images/5570f8ad4fba.png", srcSet: "/assets/cloned/images/b09ac1030ccb.png 512w, /assets/cloned/images/69e988aebfed.png 1024w, /assets/cloned/images/5570f8ad4fba.png 1280w", description: "Real Estate" }
];

export type Cards3Item = {
  kind?: string;
  kind2?: string;
  imgSrc: string;
  srcSet: string;
  kind3?: string;
  kind4?: string;
  imgSrc2: string;
  srcSet2: string;
  kind5?: string;
  kind6?: string;
  imgSrc3: string;
  srcSet3: string;
  kind7?: string;
  kind8?: string;
  imgSrc4: string;
  srcSet4: string;
  kind9?: string;
  kind10?: string;
  imgSrc5: string;
  srcSet5: string;
  kind11?: string;
  kind12?: string;
  imgSrc6: string;
  srcSet6: string;
  imgSrc7: string;
  srcSet7: string;
  imgSrc8: string;
  srcSet8: string;
  imgSrc9: string;
  srcSet9: string;
  imgSrc10: string;
  srcSet10: string;
  imgSrc11: string;
  srcSet11: string;
  imgSrc12: string;
  srcSet12: string;
  imgSrc13: string;
  srcSet13: string;
  imgSrc14: string;
  srcSet14: string;
  imgSrc15: string;
  srcSet15: string;
  imgSrc16: string;
  srcSet16: string;
  imgSrc17: string;
  srcSet17: string;
  imgSrc18: string;
  srcSet18: string;
  kind13?: string;
  kind14?: string;
  kind15?: string;
  kind16?: string;
  kind17?: string;
  kind18?: string;
  kind19?: string;
  kind20?: string;
  kind21?: string;
  kind22?: string;
  kind23?: string;
  kind24?: string;
  kind25?: string;
  kind26?: string;
  kind27?: string;
  kind28?: string;
};
export const cards3: Cards3Item[] = [
    { kind: "link", kind2: "image", imgSrc: "/assets/cloned/images/c5452cc5d68a.jpg", srcSet: "/assets/cloned/images/d52e95b3fe06.jpg 853w, /assets/cloned/images/c5452cc5d68a.jpg 1200w", kind3: "link", kind4: "image", imgSrc2: "/assets/cloned/images/9b6072aae501.jpg", srcSet2: "/assets/cloned/images/bbe759ab5458.jpg 853w, /assets/cloned/images/9b6072aae501.jpg 1200w", kind5: "link", kind6: "image", imgSrc3: "/assets/cloned/images/ba1aaf181901.png", srcSet3: "/assets/cloned/images/d6e23868fe4c.png 853w, /assets/cloned/images/ba1aaf181901.png 1200w", kind7: "link", kind8: "image", imgSrc4: "/assets/cloned/images/0a657c192535.jpg", srcSet4: "/assets/cloned/images/eeb698171928.jpg 853w, /assets/cloned/images/0a657c192535.jpg 1200w", kind9: "link", kind10: "image", imgSrc5: "/assets/cloned/images/17ab77ce4325.jpg", srcSet5: "/assets/cloned/images/8e43a3341aa6.jpg 853w, /assets/cloned/images/2595e55fa202.jpg 1706w, /assets/cloned/images/17ab77ce4325.jpg 1800w", kind11: "link", kind12: "image", imgSrc6: "/assets/cloned/images/03a1747c4907.jpg", srcSet6: "/assets/cloned/images/2ed8162d6c09.jpg 853w, /assets/cloned/images/03a1747c4907.jpg 1200w", imgSrc7: "/assets/cloned/images/c5452cc5d68a.jpg", srcSet7: "/assets/cloned/images/d52e95b3fe06.jpg 853w, /assets/cloned/images/c5452cc5d68a.jpg 1200w", imgSrc8: "/assets/cloned/images/9b6072aae501.jpg", srcSet8: "/assets/cloned/images/bbe759ab5458.jpg 853w, /assets/cloned/images/9b6072aae501.jpg 1200w", imgSrc9: "/assets/cloned/images/ba1aaf181901.png", srcSet9: "/assets/cloned/images/d6e23868fe4c.png 853w, /assets/cloned/images/ba1aaf181901.png 1200w", imgSrc10: "/assets/cloned/images/0a657c192535.jpg", srcSet10: "/assets/cloned/images/eeb698171928.jpg 853w, /assets/cloned/images/0a657c192535.jpg 1200w", imgSrc11: "/assets/cloned/images/17ab77ce4325.jpg", srcSet11: "/assets/cloned/images/8e43a3341aa6.jpg 853w, /assets/cloned/images/2595e55fa202.jpg 1706w, /assets/cloned/images/17ab77ce4325.jpg 1800w", imgSrc12: "/assets/cloned/images/03a1747c4907.jpg", srcSet12: "/assets/cloned/images/2ed8162d6c09.jpg 853w, /assets/cloned/images/03a1747c4907.jpg 1200w", imgSrc13: "/assets/cloned/images/c5452cc5d68a.jpg", srcSet13: "/assets/cloned/images/d52e95b3fe06.jpg 853w, /assets/cloned/images/c5452cc5d68a.jpg 1200w", imgSrc14: "/assets/cloned/images/9b6072aae501.jpg", srcSet14: "/assets/cloned/images/bbe759ab5458.jpg 853w, /assets/cloned/images/9b6072aae501.jpg 1200w", imgSrc15: "/assets/cloned/images/ba1aaf181901.png", srcSet15: "/assets/cloned/images/d6e23868fe4c.png 853w, /assets/cloned/images/ba1aaf181901.png 1200w", imgSrc16: "/assets/cloned/images/0a657c192535.jpg", srcSet16: "/assets/cloned/images/eeb698171928.jpg 853w, /assets/cloned/images/0a657c192535.jpg 1200w", imgSrc17: "/assets/cloned/images/17ab77ce4325.jpg", srcSet17: "/assets/cloned/images/8e43a3341aa6.jpg 853w, /assets/cloned/images/2595e55fa202.jpg 1706w, /assets/cloned/images/17ab77ce4325.jpg 1800w", imgSrc18: "/assets/cloned/images/03a1747c4907.jpg", srcSet18: "/assets/cloned/images/2ed8162d6c09.jpg 853w, /assets/cloned/images/03a1747c4907.jpg 1200w" },
    { imgSrc: "/assets/cloned/images/ba1aaf181901.png", srcSet: "/assets/cloned/images/d6e23868fe4c.png 853w, /assets/cloned/images/ba1aaf181901.png 1200w", imgSrc2: "/assets/cloned/images/0a657c192535.jpg", srcSet2: "/assets/cloned/images/eeb698171928.jpg 853w, /assets/cloned/images/0a657c192535.jpg 1200w", imgSrc3: "/assets/cloned/images/03a1747c4907.jpg", srcSet3: "/assets/cloned/images/2ed8162d6c09.jpg 853w, /assets/cloned/images/03a1747c4907.jpg 1200w", imgSrc4: "/assets/cloned/images/c5452cc5d68a.jpg", srcSet4: "/assets/cloned/images/d52e95b3fe06.jpg 853w, /assets/cloned/images/c5452cc5d68a.jpg 1200w", imgSrc5: "/assets/cloned/images/17ab77ce4325.jpg", srcSet5: "/assets/cloned/images/8e43a3341aa6.jpg 853w, /assets/cloned/images/2595e55fa202.jpg 1706w, /assets/cloned/images/17ab77ce4325.jpg 1800w", imgSrc6: "/assets/cloned/images/9b6072aae501.jpg", srcSet6: "/assets/cloned/images/bbe759ab5458.jpg 853w, /assets/cloned/images/9b6072aae501.jpg 1200w", imgSrc7: "/assets/cloned/images/ba1aaf181901.png", srcSet7: "/assets/cloned/images/d6e23868fe4c.png 853w, /assets/cloned/images/ba1aaf181901.png 1200w", imgSrc8: "/assets/cloned/images/0a657c192535.jpg", srcSet8: "/assets/cloned/images/eeb698171928.jpg 853w, /assets/cloned/images/0a657c192535.jpg 1200w", imgSrc9: "/assets/cloned/images/03a1747c4907.jpg", srcSet9: "/assets/cloned/images/2ed8162d6c09.jpg 853w, /assets/cloned/images/03a1747c4907.jpg 1200w", kind13: "link", imgSrc10: "/assets/cloned/images/c5452cc5d68a.jpg", srcSet10: "/assets/cloned/images/d52e95b3fe06.jpg 853w, /assets/cloned/images/c5452cc5d68a.jpg 1200w", kind14: "image", kind15: "link", imgSrc11: "/assets/cloned/images/17ab77ce4325.jpg", srcSet11: "/assets/cloned/images/8e43a3341aa6.jpg 853w, /assets/cloned/images/2595e55fa202.jpg 1706w, /assets/cloned/images/17ab77ce4325.jpg 1800w", kind16: "image", kind17: "link", imgSrc12: "/assets/cloned/images/9b6072aae501.jpg", srcSet12: "/assets/cloned/images/bbe759ab5458.jpg 853w, /assets/cloned/images/9b6072aae501.jpg 1200w", kind18: "image", kind19: "link", imgSrc13: "/assets/cloned/images/ba1aaf181901.png", srcSet13: "/assets/cloned/images/d6e23868fe4c.png 853w, /assets/cloned/images/ba1aaf181901.png 1200w", kind20: "image", kind21: "link", imgSrc14: "/assets/cloned/images/0a657c192535.jpg", srcSet14: "/assets/cloned/images/eeb698171928.jpg 853w, /assets/cloned/images/0a657c192535.jpg 1200w", kind22: "image", kind23: "link", imgSrc15: "/assets/cloned/images/03a1747c4907.jpg", srcSet15: "/assets/cloned/images/2ed8162d6c09.jpg 853w, /assets/cloned/images/03a1747c4907.jpg 1200w", kind24: "image", kind25: "link", imgSrc16: "/assets/cloned/images/c5452cc5d68a.jpg", srcSet16: "/assets/cloned/images/d52e95b3fe06.jpg 853w, /assets/cloned/images/c5452cc5d68a.jpg 1200w", kind26: "image", kind27: "link", imgSrc17: "/assets/cloned/images/17ab77ce4325.jpg", srcSet17: "/assets/cloned/images/8e43a3341aa6.jpg 853w, /assets/cloned/images/2595e55fa202.jpg 1706w, /assets/cloned/images/17ab77ce4325.jpg 1800w", kind28: "image", imgSrc18: "/assets/cloned/images/9b6072aae501.jpg", srcSet18: "/assets/cloned/images/bbe759ab5458.jpg 853w, /assets/cloned/images/9b6072aae501.jpg 1200w" },
    { imgSrc: "/assets/cloned/images/03a1747c4907.jpg", srcSet: "/assets/cloned/images/2ed8162d6c09.jpg 853w, /assets/cloned/images/03a1747c4907.jpg 1200w", imgSrc2: "/assets/cloned/images/17ab77ce4325.jpg", srcSet2: "/assets/cloned/images/8e43a3341aa6.jpg 853w, /assets/cloned/images/2595e55fa202.jpg 1706w, /assets/cloned/images/17ab77ce4325.jpg 1800w", kind5: "link", kind6: "image", imgSrc3: "/assets/cloned/images/c5452cc5d68a.jpg", srcSet3: "/assets/cloned/images/d52e95b3fe06.jpg 853w, /assets/cloned/images/c5452cc5d68a.jpg 1200w", kind7: "link", kind8: "image", imgSrc4: "/assets/cloned/images/9b6072aae501.jpg", srcSet4: "/assets/cloned/images/bbe759ab5458.jpg 853w, /assets/cloned/images/9b6072aae501.jpg 1200w", kind9: "link", kind10: "image", imgSrc5: "/assets/cloned/images/ba1aaf181901.png", srcSet5: "/assets/cloned/images/d6e23868fe4c.png 853w, /assets/cloned/images/ba1aaf181901.png 1200w", kind11: "link", kind12: "image", imgSrc6: "/assets/cloned/images/0a657c192535.jpg", srcSet6: "/assets/cloned/images/eeb698171928.jpg 853w, /assets/cloned/images/0a657c192535.jpg 1200w", imgSrc7: "/assets/cloned/images/03a1747c4907.jpg", srcSet7: "/assets/cloned/images/2ed8162d6c09.jpg 853w, /assets/cloned/images/03a1747c4907.jpg 1200w", imgSrc8: "/assets/cloned/images/17ab77ce4325.jpg", srcSet8: "/assets/cloned/images/8e43a3341aa6.jpg 853w, /assets/cloned/images/2595e55fa202.jpg 1706w, /assets/cloned/images/17ab77ce4325.jpg 1800w", imgSrc9: "/assets/cloned/images/c5452cc5d68a.jpg", srcSet9: "/assets/cloned/images/d52e95b3fe06.jpg 853w, /assets/cloned/images/c5452cc5d68a.jpg 1200w", kind13: "link", imgSrc10: "/assets/cloned/images/9b6072aae501.jpg", srcSet10: "/assets/cloned/images/bbe759ab5458.jpg 853w, /assets/cloned/images/9b6072aae501.jpg 1200w", kind14: "image", kind15: "link", imgSrc11: "/assets/cloned/images/ba1aaf181901.png", srcSet11: "/assets/cloned/images/d6e23868fe4c.png 853w, /assets/cloned/images/ba1aaf181901.png 1200w", kind16: "image", kind17: "link", imgSrc12: "/assets/cloned/images/0a657c192535.jpg", srcSet12: "/assets/cloned/images/eeb698171928.jpg 853w, /assets/cloned/images/0a657c192535.jpg 1200w", kind18: "image", kind19: "link", imgSrc13: "/assets/cloned/images/03a1747c4907.jpg", srcSet13: "/assets/cloned/images/2ed8162d6c09.jpg 853w, /assets/cloned/images/03a1747c4907.jpg 1200w", kind20: "image", imgSrc14: "/assets/cloned/images/17ab77ce4325.jpg", srcSet14: "/assets/cloned/images/8e43a3341aa6.jpg 853w, /assets/cloned/images/2595e55fa202.jpg 1706w, /assets/cloned/images/17ab77ce4325.jpg 1800w", imgSrc15: "/assets/cloned/images/c5452cc5d68a.jpg", srcSet15: "/assets/cloned/images/d52e95b3fe06.jpg 853w, /assets/cloned/images/c5452cc5d68a.jpg 1200w", imgSrc16: "/assets/cloned/images/9b6072aae501.jpg", srcSet16: "/assets/cloned/images/bbe759ab5458.jpg 853w, /assets/cloned/images/9b6072aae501.jpg 1200w", imgSrc17: "/assets/cloned/images/ba1aaf181901.png", srcSet17: "/assets/cloned/images/d6e23868fe4c.png 853w, /assets/cloned/images/ba1aaf181901.png 1200w", imgSrc18: "/assets/cloned/images/0a657c192535.jpg", srcSet18: "/assets/cloned/images/eeb698171928.jpg 853w, /assets/cloned/images/0a657c192535.jpg 1200w" }
];

export type Logos2Item = {
  imgSrc: string;
  srcSet: string;
};
export const logos2: Logos2Item[] = [
    { imgSrc: "/assets/cloned/images/6af7f0f9bcbe.jpg", srcSet: "/assets/cloned/images/26baec73fc47.jpg 512w, /assets/cloned/images/41a1bec7d3f2.jpg 1024w, /assets/cloned/images/6af7f0f9bcbe.jpg 1366w" },
    { imgSrc: "/assets/cloned/images/47d4959de659.jpg", srcSet: "/assets/cloned/images/78f40e1b9c2d.jpg 512w, /assets/cloned/images/8350b8bdc3e4.jpg 1024w, /assets/cloned/images/47d4959de659.jpg 1366w" },
    { imgSrc: "/assets/cloned/images/4f183f0e0a82.jpg", srcSet: "/assets/cloned/images/a767fd9c930c.jpg 512w, /assets/cloned/images/9f0f7ae9da19.jpg 1024w, /assets/cloned/images/4f183f0e0a82.jpg 1365w" },
    { imgSrc: "/assets/cloned/images/825e25d25737.jpg", srcSet: "/assets/cloned/images/290553390499.jpg 512w, /assets/cloned/images/401152024618.jpg 1024w, /assets/cloned/images/825e25d25737.jpg 1365w" },
    { imgSrc: "/assets/cloned/images/05dcbced3565.jpg", srcSet: "/assets/cloned/images/3d9fef06510e.jpg 512w, /assets/cloned/images/f7bc77012219.jpg 1024w, /assets/cloned/images/05dcbced3565.jpg 1366w" }
];

export type Logos3Item = {
  imgSrc: string;
  srcSet: string;
};
export const logos3: Logos3Item[] = [
    { imgSrc: "/assets/cloned/images/8c86cc7e0fd6.jpg", srcSet: "/assets/cloned/images/f71464e7ea9b.jpg 512w, /assets/cloned/images/6d3be46d0dfc.jpg 1024w, /assets/cloned/images/8c86cc7e0fd6.jpg 1366w" },
    { imgSrc: "/assets/cloned/images/b5c967d41fd0.jpg", srcSet: "/assets/cloned/images/2083cc48b45a.jpg 512w, /assets/cloned/images/6ef4aab53d9a.jpg 1024w, /assets/cloned/images/b5c967d41fd0.jpg 1366w" },
    { imgSrc: "/assets/cloned/images/f516e0821691.jpg", srcSet: "/assets/cloned/images/f7746741d6b0.jpg 512w, /assets/cloned/images/0d0b9e5dfde9.jpg 1024w, /assets/cloned/images/f516e0821691.jpg 1365w" },
    { imgSrc: "/assets/cloned/images/29e5faabe25a.jpg", srcSet: "/assets/cloned/images/c933e21dcb64.jpg 512w, /assets/cloned/images/9fca585edde0.jpg 1024w, /assets/cloned/images/29e5faabe25a.jpg 1365w" },
    { imgSrc: "/assets/cloned/images/398cf8854cd2.jpg", srcSet: "/assets/cloned/images/463898e82220.jpg 512w, /assets/cloned/images/c11143a805e7.jpg 1024w, /assets/cloned/images/398cf8854cd2.jpg 1366w" }
];

export type Logos4Item = {
  imgSrc: string;
  srcSet: string;
};
export const logos4: Logos4Item[] = [
    { imgSrc: "/assets/cloned/images/825e25d25737.jpg", srcSet: "/assets/cloned/images/290553390499.jpg 512w, /assets/cloned/images/401152024618.jpg 1024w, /assets/cloned/images/825e25d25737.jpg 1365w" },
    { imgSrc: "/assets/cloned/images/4f183f0e0a82.jpg", srcSet: "/assets/cloned/images/a767fd9c930c.jpg 512w, /assets/cloned/images/9f0f7ae9da19.jpg 1024w, /assets/cloned/images/4f183f0e0a82.jpg 1365w" },
    { imgSrc: "/assets/cloned/images/05dcbced3565.jpg", srcSet: "/assets/cloned/images/3d9fef06510e.jpg 512w, /assets/cloned/images/f7bc77012219.jpg 1024w, /assets/cloned/images/05dcbced3565.jpg 1366w" }
];

export type Tile3DataItem = {
  href: string;
  description: string;
};
export const tile3Data: Tile3DataItem[] = [
    { href: "/", description: "Home" },
    { href: "/membership", description: "Membership" },
    { href: "/review", description: "Testimonials" },
    { href: "/support", description: "Get Support" }
];

export type Tile3Data2Item = {
  href: string;
  description: string;
};
export const tile3Data2: Tile3Data2Item[] = [
    { href: "/toolbox", description: "Toolbox" },
    { href: "/components", description: "Components" },
    { href: "/templates", description: "PRO Templates" },
    { href: "/inspiration", description: "Design Inspiration" }
];

export type Tile3Data3Item = {
  href: string;
  description: string;
};
export const tile3Data3: Tile3Data3Item[] = [
    { href: "/signin", description: "Sign In" },
    { href: "/signup", description: "Activate License" },
    { href: "/reset-password", description: "Reset Password" }
];


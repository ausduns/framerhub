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

export type TextLinkDataItem = {
  href: string;
  description: string;
};
export const textLinkData: TextLinkDataItem[] = [
    { href: "/hero", description: "Hero" },
    { href: "/service", description: "Service" },
    { href: "/feature", description: "Feature" },
    { href: "/testimonial", description: "Testimonial" },
    { href: "/about", description: "About" },
    { href: "/pricing", description: "Pricing" },
    { href: "/header", description: "Header" },
    { href: "/footer", description: "Footer" },
    { href: "/team", description: "Team" },
    { href: "/faq", description: "FAQ" },
    { href: "/portfolio", description: "Portfolio" }
];

export type MediaTileDataItem = {
  imgSrc: string;
  srcSet: string;
  description: string;
  href: string;
};
export const mediaTileData: MediaTileDataItem[] = [
    { imgSrc: "/assets/cloned/images/8fdb43e6c803.jpg", srcSet: "/assets/cloned/images/520aee4542c6.jpg 512w, /assets/cloned/images/439bb03f0534.jpg 1024w, /assets/cloned/images/8fdb43e6c803.jpg 1440w", description: "Testimonial v1", href: "/components/testimonial-v1" },
    { imgSrc: "/assets/cloned/images/ac9146b2879d.jpg", srcSet: "/assets/cloned/images/405a2d3c6188.jpg 512w, /assets/cloned/images/a2de495e43ab.jpg 1024w, /assets/cloned/images/ac9146b2879d.jpg 1440w", description: "Team v1", href: "/components/team-v1" },
    { imgSrc: "/assets/cloned/images/f692e39b711c.jpg", srcSet: "/assets/cloned/images/e0f4bcfaf369.jpg 512w, /assets/cloned/images/a901b7d6e565.jpg 1024w, /assets/cloned/images/f692e39b711c.jpg 1440w", description: "Pricing v1", href: "/components/pricing-v1" },
    { imgSrc: "/assets/cloned/images/91d04032af76.jpg", srcSet: "/assets/cloned/images/443d23357aee.jpg 512w, /assets/cloned/images/f6d0196d39a6.jpg 1024w, /assets/cloned/images/91d04032af76.jpg 1440w", description: "Service v1", href: "/components/service" },
    { imgSrc: "/assets/cloned/images/1df3927973b0.jpg", srcSet: "/assets/cloned/images/59fc2b4b8b0a.jpg 989w, /assets/cloned/images/1df3927973b0.jpg 1440w", description: "Portfolio v1", href: "/components/portfolio-v1" },
    { imgSrc: "/assets/cloned/images/156b519a84dd.jpg", srcSet: "/assets/cloned/images/87a491bb86a8.jpg 512w, /assets/cloned/images/db6d10cddb8d.jpg 1024w, /assets/cloned/images/156b519a84dd.jpg 1440w", description: "Footer v1", href: "/components/footer-v1" },
    { imgSrc: "/assets/cloned/images/a3f4c2a50812.jpg", srcSet: "/assets/cloned/images/80ee2fabb1f2.jpg 512w, /assets/cloned/images/46c01dabf4c5.jpg 1024w, /assets/cloned/images/a3f4c2a50812.jpg 1440w", description: "Feature v1", href: "/components/feature-v1" },
    { imgSrc: "/assets/cloned/images/af71990e2b73.jpg", srcSet: "/assets/cloned/images/90540473afe1.jpg 512w, /assets/cloned/images/f2f9965ae371.jpg 1024w, /assets/cloned/images/af71990e2b73.jpg 1440w", description: "FAQ v1", href: "/components/faq-v1" },
    { imgSrc: "/assets/cloned/images/c3702fd9ee00.jpg", srcSet: "/assets/cloned/images/852ca128ee21.jpg 512w, /assets/cloned/images/261663fe2504.jpg 1024w, /assets/cloned/images/c3702fd9ee00.jpg 1440w", description: "Contact v1", href: "/components/contact-v1" },
    { imgSrc: "/assets/cloned/images/a8c81435333c.jpg", srcSet: "/assets/cloned/images/b5400d12fef5.jpg 512w, /assets/cloned/images/41b1f5703ecd.jpg 1024w, /assets/cloned/images/a8c81435333c.jpg 1440w", description: "CTA v1", href: "/components/cta-v1" },
    { imgSrc: "/assets/cloned/images/4721fcdc88a7.jpg", srcSet: "/assets/cloned/images/60af9f7421cd.jpg 512w, /assets/cloned/images/b6b9df60185f.jpg 1024w, /assets/cloned/images/4721fcdc88a7.jpg 1440w", description: "About v1", href: "/components/about-v1" },
    { imgSrc: "/assets/cloned/images/56bf87c62d5f.jpg", srcSet: "/assets/cloned/images/1c9504c1a4eb.jpg 512w, /assets/cloned/images/e991f0b74457.jpg 1024w, /assets/cloned/images/56bf87c62d5f.jpg 1440w", description: "Hero v1", href: "/components/hero-v1" }
];

export type Tile2DataItem = {
  href: string;
  description: string;
};
export const tile2Data: Tile2DataItem[] = [
    { href: "/", description: "Home" },
    { href: "/membership", description: "Membership" },
    { href: "/review", description: "Testimonials" },
    { href: "/support", description: "Get Support" }
];

export type Tile2Data2Item = {
  href: string;
  description: string;
};
export const tile2Data2: Tile2Data2Item[] = [
    { href: "/toolbox", description: "Toolbox" },
    { href: "/components", description: "Components" },
    { href: "/templates", description: "PRO Templates" },
    { href: "/inspiration", description: "Design Inspiration" }
];

export type Tile2Data3Item = {
  href: string;
  description: string;
};
export const tile2Data3: Tile2Data3Item[] = [
    { href: "/signin", description: "Sign In" },
    { href: "/signup", description: "Activate License" },
    { href: "/reset-password", description: "Reset Password" }
];


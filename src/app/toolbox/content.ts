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
    { href: "/membership", description: "Membership" },
    { href: "/collaboration", description: "Collaboration" },
    { href: "/support", description: "Support" },
    { href: "/fonts", description: "Ecommerce" },
    { href: "/icons-illustration", description: "Payment" },
    { href: "/productivity", description: "Productivity" },
    { href: "/website-builder", description: "Website Builder" }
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


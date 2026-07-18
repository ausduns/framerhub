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


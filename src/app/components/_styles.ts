// Per-instance class overrides, merged onto each component's shared base classes with cn().

export type TileStyles = {
  className: string;
  className2: string;
};
export type TextLinkStyles = {
  className: string;
  className2: string;
  className3?: string;
  className4: string;
};
export type MediaTileStyles = {
  className2: string;
  className?: string;
};

export const Tile_styles: TileStyles[] = [
    { className: "w-[4.125rem] max-md:w-[60.5px]", className2: "w-[2.375rem] max-md:w-[32.5px]" },
    { className: "w-[77.3px] max-md:w-[70.3px]", className2: "w-[49.3px] max-md:w-[42.3px]" },
    { className: "w-[91.7px] max-md:w-[5.1625rem]", className2: "w-[63.7px] max-md:w-[3.4125rem]" },
    { className: "w-[6.85rem] max-md:w-[6.125rem]", className2: "w-[5.1rem] max-md:w-[4.375rem]" },
    { className: "w-[93.7px] max-md:w-[84.3px]", className2: "w-[65.7px] max-md:w-[56.3px]" },
    { className: "w-[4.9125rem] max-md:w-[4.4625rem]", className2: "w-[3.1625rem] max-md:w-[2.7125rem]" }
];
export const TextLink_styles: TextLinkStyles[] = [
    { className: "w-[58.7px] max-md:w-[54.3px]", className2: "w-[58.7px] max-md:w-[54.3px]", className3: "after:w-[58.7px] max-md:after:w-[54.3px]", className4: "w-[30.7px] max-md:w-[26.3px]" },
    { className: "w-[74.5px] max-md:w-[4.2375rem]", className2: "w-[74.5px] max-md:w-[4.2375rem]", className3: "after:w-[74.5px] max-md:after:w-[4.2375rem]", className4: "w-[46.5px] max-md:w-10" },
    { className: "w-[4.6875rem] max-md:w-[68.3px]", className2: "w-[4.6875rem] max-md:w-[68.3px]", className3: "after:w-[4.6875rem] max-md:after:w-[68.3px]", className4: "w-[2.9375rem] max-md:w-[40.3px]" },
    { className: "w-[98.5px] max-md:w-[88.5px]", className2: "w-[98.5px] max-md:w-[88.5px]", className4: "w-[70.5px] max-md:w-[60.5px]" },
    { className: "w-[4.125rem] max-md:w-[3.7875rem]", className2: "w-[4.125rem] max-md:w-[3.7875rem]", className3: "after:w-[4.125rem] max-md:after:w-[3.7875rem]", className4: "w-[2.375rem] max-md:w-[2.0375rem]" },
    { className: "w-[72.3px] max-md:w-[4.125rem]", className2: "w-[72.3px] max-md:w-[4.125rem]", className3: "after:w-[72.3px] max-md:after:w-[4.125rem]", className4: "w-[44.3px] max-md:w-[2.375rem]" },
    { className: "w-[74.3px] max-md:w-[4.225rem]", className2: "w-[74.3px] max-md:w-[4.225rem]", className3: "after:w-[74.3px] max-md:after:w-[4.225rem]", className4: "w-[46.3px] max-md:w-[2.475rem]" },
    { className: "w-[4.2875rem] max-md:w-[3.925rem]", className2: "w-[4.2875rem] max-md:w-[3.925rem]", className3: "after:w-[4.2875rem] max-md:after:w-[3.925rem]", className4: "w-[2.5375rem] max-md:w-[2.175rem]" },
    { className: "w-[3.8625rem] max-md:w-[3.5625rem]", className2: "w-[3.8625rem] max-md:w-[3.5625rem]", className3: "after:w-[3.8625rem] max-md:after:w-[3.5625rem]", className4: "w-[2.1125rem] max-md:w-[1.8125rem]" },
    { className: "w-[3.425rem] max-md:w-[3.1875rem]", className2: "w-[3.425rem] max-md:w-[3.1875rem]", className3: "after:w-[3.425rem] max-md:after:w-[3.1875rem]", className4: "w-[1.675rem] max-md:w-[1.4375rem]" },
    { className: "w-[5.1rem] max-md:w-[4.625rem]", className2: "w-[5.1rem] max-md:w-[4.625rem]", className3: "after:w-[5.1rem] max-md:after:w-[4.625rem]", className4: "w-[3.35rem] max-md:w-[2.875rem]" }
];
export const MediaTile_styles: MediaTileStyles[] = [
    { className2: "w-[6.1875rem] max-md:w-[5.4125rem] 2xl:w-[111.3px]" },
    { className2: "w-[3.5625rem] max-md:w-[49.9px] 2xl:w-16" },
    { className2: "w-[4.3125rem] max-md:w-[60.3px] 2xl:w-[77.5px]" },
    { className2: "w-[4.4625rem] max-md:w-[62.5px] 2xl:w-[80.3px]" },
    { className2: "w-[4.975rem] max-md:w-[4.35rem] 2xl:w-[89.5px]" },
    { className2: "w-[64.7px] max-md:w-[3.5375rem] 2xl:w-[4.55rem]" },
    { className2: "w-[4.5rem] max-md:w-[3.9375rem] 2xl:w-[5.0625rem]" },
    { className: "h-[1.8125rem] opacity-0", className2: "w-[3.0625rem] max-md:w-[42.9px] 2xl:w-[55.1px]" },
    { className: "h-[1.8125rem] opacity-0", className2: "w-[75.9px] max-md:w-[4.15rem] 2xl:w-[5.3375rem]" },
    { className: "h-[1.8125rem] opacity-0", className2: "w-12 max-md:w-[42.1px] 2xl:w-[3.3875rem]" },
    { className: "h-[1.8125rem] opacity-0", className2: "w-[3.8625rem] max-md:w-[3.375rem] 2xl:w-[69.5px]" },
    { className: "h-[1.8125rem] opacity-0", className2: "w-[53.5px] max-md:w-[2.925rem] 2xl:w-[60.1px]" }
];

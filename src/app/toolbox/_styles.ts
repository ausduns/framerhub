// Per-instance class overrides, merged onto each component's shared base classes with cn().

export type TileStyles = {
  className: string;
  className2: string;
};
export type TextLinkStyles = {
  className: string;
  className2: string;
  className4: string;
  className3?: string;
};
export type MediaTileStyles = {
  className?: string;
  className2?: string;
  className4: string;
  className5: string;
  className6: string;
  className3?: string;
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
    { className: "w-[6.675rem] max-md:w-[95.5px]", className2: "w-[6.675rem] max-md:w-[95.5px]", className4: "w-[4.925rem] max-md:w-[67.5px]" },
    { className: "w-[7.075rem] max-md:w-[6.3125rem]", className2: "w-[7.075rem] max-md:w-[6.3125rem]", className4: "w-[5.325rem] max-md:w-[4.5625rem]" },
    { className: "w-[4.925rem] max-md:w-[4.475rem]", className2: "w-[4.925rem] max-md:w-[4.475rem]", className3: "after:w-[4.925rem] max-md:after:w-[4.475rem]", className4: "w-[3.175rem] max-md:w-[2.725rem]" },
    { className: "w-[103.5px] max-md:w-[92.7px]", className2: "w-[103.5px] max-md:w-[92.7px]", className4: "w-[75.5px] max-md:w-[64.7px]" },
    { className: "w-[5.1875rem] max-md:w-[4.6875rem]", className2: "w-[5.1875rem] max-md:w-[4.6875rem]", className3: "after:w-[5.1875rem] max-md:after:w-[4.6875rem]", className4: "w-[3.4375rem] max-md:w-[2.9375rem]" },
    { className: "w-[6.4375rem] max-md:w-[5.7625rem]", className2: "w-[6.4375rem] max-md:w-[5.7625rem]", className4: "w-[4.6875rem] max-md:w-16" },
    { className: "w-[7.9375rem] max-md:w-[7.05rem]", className2: "w-[7.9375rem] max-md:w-[7.05rem]", className4: "w-[6.1875rem] max-md:w-[5.3rem]" }
];
export const MediaTile_styles: MediaTileStyles[] = [
    { className: "h-[15.7875rem] max-md:h-[16.6625rem] md:max-lg:h-[17.0125rem] 2xl:h-[17.0125rem]", className2: "after:h-[15.7875rem] max-md:after:h-[15.6125rem]", className4: "w-[5.2875rem] max-md:w-[4.625rem] 2xl:w-[5.95rem]", className5: "w-[87.5px] after:w-[87.5px]", className6: "w-[67.5px]" },
    { className: "h-[15.7875rem] max-md:h-[16.6625rem] md:max-lg:h-[17.0125rem] 2xl:h-[17.0125rem]", className3: "left-0", className4: "w-[50.9px] max-md:w-[44.5px] 2xl:w-[3.575rem]", className5: "w-[6.55rem] after:w-[6.55rem]", className6: "w-[5.3rem]" },
    { className: "h-[15.7875rem] max-md:h-[16.6625rem] md:max-lg:h-[17.0125rem] 2xl:h-[17.0125rem]", className4: "w-[93.3px] max-md:w-[5.1rem] 2xl:w-[6.5625rem]", className5: "w-[6.55rem] after:w-[6.55rem]", className6: "w-[5.3rem]" },
    { className: "h-[15.7875rem] max-md:h-[16.6625rem] md:max-lg:h-[17.0125rem] 2xl:h-[17.0125rem]", className4: "w-[61.3px] max-md:w-[3.35rem] 2xl:w-[4.3125rem]", className5: "w-[74.1px] after:w-[74.1px]", className6: "w-[54.1px]" },
    { className4: "w-[2.225rem] max-md:w-[1.95rem] 2xl:w-10", className5: "w-[4.1875rem] after:w-[4.1875rem]", className6: "w-[2.9375rem]" },
    { className: "h-[15.7875rem] max-md:h-[16.6625rem] md:max-lg:h-[17.0125rem] 2xl:h-[17.0125rem]", className2: "after:h-[15.7875rem] max-md:after:h-[15.6125rem]", className4: "w-[74.5px] max-md:w-[4.075rem] 2xl:w-[83.9px]", className5: "w-[74.1px] after:w-[74.1px]", className6: "w-[54.1px]" },
    { className: "h-[15.7875rem] max-md:h-[16.6625rem] md:max-lg:h-[17.0125rem] 2xl:h-[17.0125rem]", className4: "w-[3.4125rem] max-md:w-12 2xl:w-[3.8375rem]", className5: "w-[5.2625rem] after:w-[5.2625rem]", className6: "w-16" },
    { className: "h-[15.7875rem] max-md:h-[16.6625rem] md:max-lg:h-[17.0125rem] 2xl:h-[17.0125rem]", className4: "w-[4.025rem] max-md:w-[56.3px] 2xl:w-[4.525rem]", className5: "w-[3.975rem] after:w-[3.975rem]", className6: "w-[2.725rem]" },
    { className: "h-[15.7875rem] max-md:h-[16.6625rem] md:max-lg:h-[17.0125rem] 2xl:h-[17.0125rem]", className4: "w-[2.3875rem] max-md:w-[2.0875rem] 2xl:w-[2.6875rem]", className5: "w-[5.8125rem] after:w-[5.8125rem]", className6: "w-[4.5625rem]" },
    { className: "h-[15.7875rem] max-md:h-[16.6625rem] md:max-lg:h-[17.0125rem] 2xl:h-[17.0125rem]", className4: "w-[3.375rem] max-md:w-[47.3px] 2xl:w-[3.8rem]", className5: "w-[6.55rem] after:w-[6.55rem]", className6: "w-[5.3rem]" }
];

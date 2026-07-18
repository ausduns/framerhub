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
  className: string;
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
    { className: "w-[56.7px] max-md:w-[3.2875rem]", className2: "w-[56.7px] max-md:w-[3.2875rem]", className3: "after:w-[56.7px] max-md:after:w-[3.2875rem]", className4: "w-[28.7px] max-md:w-[1.5375rem]" },
    { className: "w-[57.3px] max-md:w-[53.1px]", className2: "w-[57.3px] max-md:w-[53.1px]", className3: "after:w-[57.3px] max-md:after:w-[53.1px]", className4: "w-[29.3px] max-md:w-[25.1px]" },
    { className: "w-[6.675rem] max-md:w-[95.5px]", className2: "w-[6.675rem] max-md:w-[95.5px]", className4: "w-[4.925rem] max-md:w-[67.5px]" },
    { className: "w-[5.1rem] max-md:w-[4.625rem]", className2: "w-[5.1rem] max-md:w-[4.625rem]", className3: "after:w-[5.1rem] max-md:after:w-[4.625rem]", className4: "w-[3.35rem] max-md:w-[2.875rem]" },
    { className: "w-[75.5px] max-md:w-[68.7px]", className2: "w-[75.5px] max-md:w-[68.7px]", className3: "after:w-[75.5px] max-md:after:w-[68.7px]", className4: "w-[47.5px] max-md:w-[40.7px]" },
    { className: "w-[5.15rem] max-md:w-[74.7px]", className2: "w-[5.15rem] max-md:w-[74.7px]", className3: "after:w-[5.15rem] max-md:after:w-[74.7px]", className4: "w-[3.4rem] max-md:w-[46.7px]" }
];
export const MediaTile_styles: MediaTileStyles[] = [
    { className: "w-[4.3rem] max-md:w-[3.825rem] 2xl:w-[76.5px]" },
    { className: "w-[4.65rem] max-md:w-[4.1375rem] 2xl:w-[82.7px]" },
    { className: "w-[98.5px] max-md:w-[87.5px] 2xl:w-[6.8375rem]" },
    { className: "w-[74.7px] max-md:w-[4.15rem] 2xl:w-[5.1875rem]" },
    { className: "w-[4.125rem] max-md:w-[58.7px] 2xl:w-[73.3px]" },
    { className: "w-[4.2375rem] max-md:w-[60.3px] 2xl:w-[75.3px]" }
];

// Per-instance Ditto metadata. Validation-only node ids stay in .clone/generated.
export type DittoNodeMeta = { anchor?: string };
export type DittoNodeMetaMap = Record<number, DittoNodeMeta | undefined>;

export const Card3_meta: DittoNodeMetaMap[] = [
    { 2: { anchor: "motion-1" } },
    { 2: { anchor: "motion-2" } },
    { 2: { anchor: "motion-3" } }
];

import Link from "next/link";
export type Tile2Data = {
  href: string;
  description: string;
};
/** A content tile. */
export default function Tile2({ d }: { d: Tile2Data }) {
  return (
    <div className="w-[237.7px] flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[20.3125rem] md:max-lg:w-[222.7px] 2xl:w-[257.7px]">
      <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] max-md:text-sm max-md:leading-[1.375rem]">
        <Link className="inline text-color-001 cursor-pointer hover:border-color-003 hover:text-color-003 hover:outline-color-003 hover:[text-decoration-color:var(--color-003)]" data-component="link" href={d.href}>
          {d.description}
        </Link>
      </p>
    </div>
  );
}

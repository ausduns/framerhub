import Link from "next/link";
export type Logo2Data = {
  kind?: string;
  kind2?: string;
  imgSrc: string;
  srcSet: string;
  ariahidden?: string;
};
/** A logo. */
export default function Logo2({ d }: { d: Logo2Data }) {
  return (
    <li className="list-item" aria-hidden={Boolean(d.ariahidden)}>
      <Link className="w-65 h-82.5 block relative rounded-[20px] shrink-0 overflow-hidden text-primary cursor-pointer" data-component={d.kind} href="/templates">
        <div className="w-65 h-full block absolute top-0 rounded-[20px]">
          <img className="w-full h-82.5 block rounded-[20px] overflow-clip object-cover" data-component={d.kind2} alt="" sizes="260px" src={d.imgSrc} srcSet={d.srcSet} />
        </div>
      </Link>
    </li>
  );
}

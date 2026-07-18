import MediaTile, { type MediaTileData } from "../components/media-tile";
import { MediaTile_styles } from "../_styles";
const MediaTile_data: MediaTileData[] = [
    { sizes: "max((min(100vw * 0.95, 1340px) - 110px) / 2, 200px)", imgSrc: "/assets/cloned/images/d76d5b1fcfbd.jpg", srcSet: "/assets/cloned/images/9e9d8ee1cd98.jpg 512w, /assets/cloned/images/29d88af1e5f5.jpg 1024w, /assets/cloned/images/c20863f1f347.jpg 2048w, /assets/cloned/images/0dd18b9cb7d0.jpg 4096w, /assets/cloned/images/d76d5b1fcfbd.jpg 4928w", description: "The easy-to-use interface and comprehensive documentation helped me quickly grasp the fundamentals of Framer and start creating stunning prototypes. I'm grateful for the supportive community and the wealth of resources available on FramerHub." },
    { sizes: "max((min(100vw * 0.95, 1340px) - 110px) / 2, 200px)", imgSrc: "/assets/cloned/images/b7c573ede469.jpg", srcSet: "/assets/cloned/images/3c2e1cc60bcf.jpg 512w, /assets/cloned/images/3a268e0055ca.jpg 1024w, /assets/cloned/images/e077d7e53016.jpg 2048w, /assets/cloned/images/57d117f1f33e.jpg 4096w, /assets/cloned/images/b7c573ede469.jpg 5184w", description: "FramerHub has become my go-to platform for finding inspiration and resources for my design projects. The quality of the templates and components available surpasses any other platform I've tried." },
    { sizes: "calc(max((min(100vw * 0.95, 1340px) - 110px) / 2, 200px) * 2 + 30px)", imgSrc: "/assets/cloned/images/ab8588a9c1c9.jpg", srcSet: "/assets/cloned/images/16e3bbc7cdde.jpg 512w, /assets/cloned/images/24d7d7e091e3.jpg 1024w, /assets/cloned/images/10d82fe6c46a.jpg 2048w, /assets/cloned/images/99963a9d6557.jpg 4096w, /assets/cloned/images/ab8588a9c1c9.jpg 6000w", description: "The frequent updates and new releases keep me coming back for more, and the customer support team is always responsive and helpful. FramerHub has helped me stay ahead of the curve in an ever-evolving industry." }
];
/** Easy To Use section. */
export default function EasyToUseSection({ mediaTileData = MediaTile_data } = {}) {
  return (
    <div className="grid relative justify-center shrink-0 gap-7.5 [grid-auto-rows:min-content] overflow-hidden grid-cols-2 max-md:grid-cols-1 2xl:grid-cols-3">
      {mediaTileData.map((d, i) => <MediaTile key={i} d={d} styles={MediaTile_styles[i]} />)}
    </div>
  );
}

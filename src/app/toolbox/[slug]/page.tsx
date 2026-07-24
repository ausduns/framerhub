import Link from "next/link";
import { notFound } from "next/navigation";
import { tools } from "@/lib/data";
import { ArrowLeft, ExternalLink, Check } from "lucide-react";
import Navbar from "../../sections/navbar";
import FramerSection from "../../sections/framer-section";

export async function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.id }));
}

export default async function ToolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = tools.find((t) => t.id === slug);
  if (!tool) notFound();

  const related = tools.filter((t) => t.id !== slug).slice(0, 3);

  return (
    <div className="min-h-screen flex relative py-[1.5625rem] flex-col justify-start items-center content-center gap-15 overflow-hidden bg-background">
      <Navbar />
      <main className="w-320 flex relative max-w-335 flex-col justify-start items-start content-start shrink-0 gap-10 max-md:w-[356.3px] md:max-lg:w-192 2xl:w-335">
        <Link
          href="/toolbox"
          className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark hover:text-accent transition-colors duration-200"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Toolbox
        </Link>

        {/* Hero card */}
        <div className="w-full flex relative p-5 rounded-[20px] flex-col justify-start items-start content-start gap-7.5 bg-surface shadow-[var(--clr-0)_5px_5px_25px_0px]">
          {/* Image */}
          <div className="w-full aspect-[2/1] relative rounded-[15px] overflow-hidden bg-accent-light dark:bg-accent-dark/20 flex items-center justify-center p-12">
            <img
              src={tool.image}
              alt={tool.title}
              className="w-24 h-24 object-contain dark:hidden"
            />
            <img
              src={tool.imageSecondary}
              alt={tool.title}
              className="w-24 h-24 object-contain hidden dark:block"
            />
          </div>

          <div className="w-full flex relative justify-between items-center content-center gap-5 max-md:flex-col max-md:items-start">
            <div className="flex relative flex-col justify-start items-start gap-2.5">
              <span className="inline-flex px-3.5 py-1 rounded-[50px] text-xs font-medium bg-accent-light dark:bg-accent-dark/20 text-accent">
                {tool.category}
              </span>
              <h1 className="text-[36px] md:text-[48px] font-bold font-heading text-text-primary-light dark:text-text-primary-dark leading-[1.1] max-md:text-[28px]">
                {tool.title}
              </h1>
              <p className="text-base text-text-secondary-light dark:text-text-secondary-dark leading-relaxed max-w-2xl">
                {tool.description}
              </p>
            </div>
          </div>
        </div>

        {/* Related tools */}
        {related.length > 0 && (
          <div className="w-full flex relative flex-col justify-start items-start content-start gap-7.5">
            <div className="w-full flex relative justify-start items-center content-center gap-7.5">
              <h4 className="text-[26px] font-medium font-heading text-text-primary-light dark:text-text-primary-dark shrink-0">
                More{" "}
                <span className="text-accent">Tools</span>
              </h4>
              <div className="w-full h-px block grow shrink-0 overflow-hidden bg-clr-5" />
            </div>
            <div className="w-full grid relative gap-5 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
              {related.map((t) => (
                <Link
                  key={t.id}
                  href={t.link}
                  className="flex relative p-2.5 rounded-[20px] flex-col justify-start items-start gap-2.5 bg-surface shadow-[var(--clr-0)_3px_3px_15px_0px] hover:shadow-[var(--clr-0)_6px_6px_25px_0px] transition-shadow duration-200 cursor-pointer group"
                >
                  <div className="w-full aspect-[1.6/1] relative rounded-[12px] overflow-hidden bg-accent-light dark:bg-accent-dark/10 flex items-center justify-center p-6">
                    <img
                      src={t.image}
                      alt={t.title}
                      className="w-12 h-12 object-contain dark:hidden"
                    />
                    <img
                      src={t.imageSecondary}
                      alt={t.title}
                      className="w-12 h-12 object-contain hidden dark:block"
                    />
                  </div>
                  <div className="flex relative flex-col justify-start items-start gap-0.5 px-1.5 pb-1.5">
                    <span className="text-xs font-medium text-accent">
                      {t.category}
                    </span>
                    <p className="text-base font-semibold text-text-primary-light dark:text-text-primary-dark">
                      {t.title}
                    </p>
                    <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                      {t.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>
      <FramerSection />
    </div>
  );
}

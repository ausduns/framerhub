import Link from "next/link";
import { notFound } from "next/navigation";
import { componentsList } from "@/lib/data";
import { ArrowLeft, ExternalLink, Check } from "lucide-react";
import Navbar from "../../sections/navbar";
import FramerSection from "../../sections/framer-section";

export async function generateStaticParams() {
  return componentsList.map((c) => ({ slug: c.id }));
}

export default async function ComponentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const component = componentsList.find((c) => c.id === slug);
  if (!component) notFound();

  const related = componentsList.filter((c) => c.id !== slug).slice(0, 3);

  return (
    <div className="min-h-screen flex relative py-[1.5625rem] flex-col justify-start items-center content-center gap-15 overflow-hidden bg-background">
      <Navbar />
      <main className="w-320 flex relative max-w-335 flex-col justify-start items-start content-start shrink-0 gap-10 max-md:w-[356.3px] md:max-lg:w-192 2xl:w-335">
        <Link
          href="/components"
          className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark hover:text-accent transition-colors duration-200"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Components
        </Link>

        {/* Hero card */}
        <div className="w-full flex relative p-5 rounded-[20px] flex-col justify-start items-start content-start gap-7.5 bg-surface shadow-[var(--clr-0)_5px_5px_25px_0px]">
          {/* Image */}
          <div className="w-full aspect-[2/1] relative rounded-[15px] overflow-hidden bg-accent-light dark:bg-accent-dark/20">
            <img
              src={component.image}
              alt={component.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="w-full flex relative justify-between items-center content-center gap-5 max-md:flex-col max-md:items-start">
            <div className="flex relative flex-col justify-start items-start gap-2.5">
              <span className="inline-flex px-3.5 py-1 rounded-[50px] text-xs font-medium bg-accent-light dark:bg-accent-dark/20 text-accent">
                {component.category}
              </span>
              <h1 className="text-[36px] md:text-[48px] font-bold font-heading text-text-primary-light dark:text-text-primary-dark leading-[1.1] max-md:text-[28px]">
                {component.title}
              </h1>
              <p className="text-base text-text-secondary-light dark:text-text-secondary-dark leading-relaxed max-w-2xl">
                {component.description}
              </p>
            </div>
          </div>
        </div>

        {/* Related components */}
        {related.length > 0 && (
          <div className="w-full flex relative flex-col justify-start items-start content-start gap-7.5">
            <div className="w-full flex relative justify-start items-center content-center gap-7.5">
              <h4 className="text-[26px] font-medium font-heading text-text-primary-light dark:text-text-primary-dark shrink-0">
                More{" "}
                <span className="text-accent">Components</span>
              </h4>
              <div className="w-full h-px block grow shrink-0 overflow-hidden bg-clr-5" />
            </div>
            <div className="w-full grid relative gap-5 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
              {related.map((c) => (
                <Link
                  key={c.id}
                  href={c.link}
                  className="flex relative p-2.5 rounded-[20px] flex-col justify-start items-start gap-2.5 bg-surface shadow-[var(--clr-0)_3px_3px_15px_0px] hover:shadow-[var(--clr-0)_6px_6px_25px_0px] transition-shadow duration-200 cursor-pointer group"
                >
                  <div className="w-full aspect-[1.6/1] relative rounded-[12px] overflow-hidden bg-accent-light dark:bg-accent-dark/10">
                    <img
                      src={c.image}
                      alt={c.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex relative flex-col justify-start items-start gap-0.5 px-1.5 pb-1.5">
                    <span className="text-xs font-medium text-accent">
                      {c.category}
                    </span>
                    <p className="text-base font-semibold text-text-primary-light dark:text-text-primary-dark">
                      {c.title}
                    </p>
                    <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                      {c.description}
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
